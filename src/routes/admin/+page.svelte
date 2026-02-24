<script lang="ts">
	import StatusBadge from '$lib/components/StatusBadge.svelte';
	import ApprovalBadge from '$lib/components/ApprovalBadge.svelte';

	let { data } = $props();
	let actionLoading = $state<string | null>(null);
	let notesInput = $state<Record<string, string>>({});

	const tabs = $derived([
		{ key: 'awaiting', label: 'Awaiting Review', count: data.stats.awaiting },
		{ key: 'approved', label: 'Approved', count: data.stats.approved },
		{ key: 'processing', label: 'Processing', count: data.stats.processing },
		{ key: 'completed', label: 'Completed', count: data.stats.completed },
		{ key: 'rejected', label: 'Rejected', count: data.stats.rejected },
		{ key: 'all', label: 'All', count: null }
	]);

	async function handleReview(feedbackId: string, approvalStatus: 'approved' | 'rejected') {
		actionLoading = feedbackId;
		try {
			const res = await fetch(`/api/admin/review/${feedbackId}`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					approval_status: approvalStatus,
					admin_notes: notesInput[feedbackId] || null
				})
			});
			if (res.ok) {
				window.location.reload();
			} else {
				const err = await res.json();
				alert(err.error || 'Failed to review');
			}
		} catch {
			alert('Failed to submit review');
		} finally {
			actionLoading = null;
		}
	}

	async function handleProcess(feedbackId: string, projectSlug: string) {
		actionLoading = feedbackId;
		try {
			const res = await fetch(`/api/admin/process/${feedbackId}`, {
				method: 'POST'
			});
			if (res.ok) {
				window.location.reload();
			} else {
				const err = await res.json();
				alert(err.error || 'Failed to trigger processing');
			}
		} catch {
			alert('Failed to trigger processing');
		} finally {
			actionLoading = null;
		}
	}

	function timeAgo(dateStr: string): string {
		const diff = Date.now() - new Date(dateStr).getTime();
		const mins = Math.floor(diff / 60000);
		if (mins < 1) return 'just now';
		if (mins < 60) return `${mins}m ago`;
		const hrs = Math.floor(mins / 60);
		if (hrs < 24) return `${hrs}h ago`;
		const days = Math.floor(hrs / 24);
		return `${days}d ago`;
	}

	async function handleLogout() {
		await fetch('/api/admin/logout', { method: 'POST' });
		window.location.href = '/admin/login';
	}

	const categoryColors: Record<string, string> = {
		bug: '#ef4444',
		feature: '#3b82f6',
		improvement: '#eab308',
		question: '#8b5cf6'
	};

	const severityColors: Record<string, string> = {
		low: '#6b7280',
		medium: '#eab308',
		high: '#f97316',
		critical: '#ef4444'
	};
</script>

<svelte:head>
	<title>Admin Dashboard - Feedback Hub</title>
</svelte:head>

<div class="page">
	<div class="page-header">
		<div>
			<h1>Admin Dashboard</h1>
			<p class="subtitle">Review, approve, and process user feedback</p>
		</div>
		<button class="btn btn-ghost" onclick={handleLogout}>Log out</button>
	</div>

	<!-- Tabs -->
	<div class="tabs">
		{#each tabs as tab}
			<a
				href="/admin?tab={tab.key}"
				class="tab"
				class:active={data.tab === tab.key}
			>
				{tab.label}
				{#if tab.count !== null}
					<span class="tab-count">{tab.count}</span>
				{/if}
			</a>
		{/each}
	</div>

	<!-- Feedback list -->
	{#if data.feedback.length === 0}
		<div class="empty">No feedback items in this view.</div>
	{:else}
		<div class="feedback-list">
			{#each data.feedback as fb}
				<div class="admin-card">
					<div class="card-top">
						<div class="card-title-row">
							<a href="/project/{fb.project_slug}/feedback/{fb.id}" class="card-title">{fb.title}</a>
							<div class="badges">
								<ApprovalBadge status={fb.approval_status} />
								<StatusBadge status={fb.status} />
							</div>
						</div>
						<div class="card-meta">
							<span class="project-name">{fb.project_name}</span>
							<span class="tag" style="color: {categoryColors[fb.category] ?? '#6b7280'}">{fb.category}</span>
							<span class="tag" style="color: {severityColors[fb.severity] ?? '#6b7280'}">{fb.severity}</span>
							<span class="time">{timeAgo(fb.created_at)}</span>
						</div>
					</div>

					<p class="card-desc">{fb.description.slice(0, 200)}{fb.description.length > 200 ? '...' : ''}</p>

					{#if fb.admin_notes}
						<div class="admin-note">
							<strong>Admin notes:</strong> {fb.admin_notes}
						</div>
					{/if}

					<!-- Action bar -->
					<div class="card-actions">
						{#if fb.approval_status === 'awaiting_review'}
							<div class="notes-row">
								<input
									type="text"
									placeholder="Optional notes..."
									bind:value={notesInput[fb.id]}
									class="notes-input"
								/>
							</div>
							<div class="action-buttons">
								<button
									class="btn btn-approve btn-sm"
									onclick={() => handleReview(fb.id, 'approved')}
									disabled={actionLoading === fb.id}
								>
									Approve
								</button>
								<button
									class="btn btn-reject btn-sm"
									onclick={() => handleReview(fb.id, 'rejected')}
									disabled={actionLoading === fb.id}
								>
									Reject
								</button>
							</div>
						{:else if fb.approval_status === 'approved' && (fb.status === 'pending' || fb.status === 'failed')}
							<div class="action-buttons">
								<button
									class="btn btn-primary btn-sm"
									onclick={() => handleProcess(fb.id, fb.project_slug)}
									disabled={actionLoading === fb.id}
								>
									{actionLoading === fb.id ? 'Triggering...' : 'Process with Claude'}
								</button>
							</div>
						{:else if fb.pr_url}
							<a href={fb.pr_url} target="_blank" rel="noopener" class="btn btn-ghost btn-sm">View PR</a>
						{/if}
					</div>
				</div>
			{/each}
		</div>
	{/if}
</div>

<style>
	.page-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		margin-bottom: 1.5rem;
	}
	h1 {
		font-size: 1.75rem;
		font-weight: 700;
		color: var(--text-heading);
		margin-bottom: 0.25rem;
	}
	.subtitle {
		color: var(--text-muted);
		font-size: 0.95rem;
	}

	/* Tabs */
	.tabs {
		display: flex;
		gap: 0.25rem;
		border-bottom: 1px solid var(--border);
		margin-bottom: 1.5rem;
		overflow-x: auto;
	}
	.tab {
		padding: 0.6rem 1rem;
		font-size: 0.85rem;
		font-weight: 500;
		color: var(--text-muted);
		border-bottom: 2px solid transparent;
		text-decoration: none;
		white-space: nowrap;
		transition: color 0.15s, border-color 0.15s;
	}
	.tab:hover {
		color: var(--text);
		text-decoration: none;
	}
	.tab.active {
		color: var(--accent);
		border-bottom-color: var(--accent);
	}
	.tab-count {
		background: var(--bg-card);
		border: 1px solid var(--border);
		font-size: 0.7rem;
		padding: 0.1rem 0.4rem;
		border-radius: 9999px;
		margin-left: 0.3rem;
	}

	/* Cards */
	.feedback-list {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	.admin-card {
		background: var(--bg-card);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		padding: 1.25rem;
	}
	.card-top {
		margin-bottom: 0.5rem;
	}
	.card-title-row {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 0.75rem;
		margin-bottom: 0.35rem;
	}
	.card-title {
		font-weight: 600;
		color: var(--text-heading);
		font-size: 0.95rem;
	}
	.badges {
		display: flex;
		gap: 0.4rem;
		flex-shrink: 0;
	}
	.card-meta {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		flex-wrap: wrap;
	}
	.project-name {
		font-size: 0.8rem;
		color: var(--accent);
		font-weight: 500;
	}
	.tag {
		font-size: 0.72rem;
		font-weight: 500;
		text-transform: uppercase;
		letter-spacing: 0.03em;
	}
	.time {
		font-size: 0.75rem;
		color: var(--text-muted);
	}
	.card-desc {
		font-size: 0.85rem;
		color: var(--text-muted);
		line-height: 1.5;
		margin-bottom: 0.75rem;
	}
	.admin-note {
		font-size: 0.8rem;
		color: var(--text-muted);
		background: var(--bg);
		border: 1px solid var(--border);
		border-radius: var(--radius);
		padding: 0.5rem 0.7rem;
		margin-bottom: 0.75rem;
	}

	/* Actions */
	.card-actions {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		padding-top: 0.75rem;
		border-top: 1px solid var(--border);
	}
	.notes-row {
		width: 100%;
	}
	.notes-input {
		font-size: 0.85rem;
		padding: 0.45rem 0.7rem;
	}
	.action-buttons {
		display: flex;
		gap: 0.5rem;
	}
	.btn-approve {
		background: #16a34a;
		color: white;
	}
	.btn-approve:hover:not(:disabled) {
		background: #15803d;
	}
	.btn-reject {
		background: #dc2626;
		color: white;
	}
	.btn-reject:hover:not(:disabled) {
		background: #b91c1c;
	}

	.empty {
		color: var(--text-muted);
		font-size: 0.9rem;
		padding: 3rem;
		text-align: center;
		background: var(--bg-card);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
	}
</style>
