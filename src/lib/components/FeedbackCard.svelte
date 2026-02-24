<script lang="ts">
	import type { Feedback } from '$lib/types';
	import StatusBadge from './StatusBadge.svelte';
	import ApprovalBadge from './ApprovalBadge.svelte';

	let {
		feedback,
		projectSlug
	}: {
		feedback: Feedback;
		projectSlug: string;
	} = $props();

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
</script>

<div class="card">
	<div class="card-top">
		<a href="/project/{projectSlug}/feedback/{feedback.id}" class="title">{feedback.title}</a>
		<div class="badges">
			<ApprovalBadge status={feedback.approval_status} />
			<StatusBadge status={feedback.status} />
		</div>
	</div>

	<p class="desc">{feedback.description.slice(0, 150)}{feedback.description.length > 150 ? '...' : ''}</p>

	<div class="card-bottom">
		<div class="tags">
			<span class="tag" style="color: {categoryColors[feedback.category] ?? '#6b7280'}">{feedback.category}</span>
			<span class="tag" style="color: {severityColors[feedback.severity] ?? '#6b7280'}">{feedback.severity}</span>
			<span class="time">{timeAgo(feedback.created_at)}</span>
		</div>

		<div class="actions">
			{#if feedback.pr_url}
				<a href={feedback.pr_url} target="_blank" rel="noopener" class="btn btn-ghost btn-sm">View PR</a>
			{/if}
		</div>
	</div>
</div>

<style>
	.card {
		background: var(--bg-card);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		padding: 1.25rem;
	}
	.card-top {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 0.75rem;
		margin-bottom: 0.5rem;
	}
	.title {
		font-weight: 600;
		color: var(--text-heading);
		font-size: 0.95rem;
	}
	.desc {
		font-size: 0.85rem;
		color: var(--text-muted);
		margin-bottom: 0.75rem;
		line-height: 1.5;
	}
	.card-bottom {
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	.tags {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}
	.tag {
		font-size: 0.75rem;
		font-weight: 500;
		text-transform: uppercase;
		letter-spacing: 0.03em;
	}
	.time {
		font-size: 0.75rem;
		color: var(--text-muted);
	}
	.actions {
		display: flex;
		gap: 0.5rem;
	}
</style>
