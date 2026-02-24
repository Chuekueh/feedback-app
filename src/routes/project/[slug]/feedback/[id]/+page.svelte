<script lang="ts">
	import StatusBadge from '$lib/components/StatusBadge.svelte';
	import ApprovalBadge from '$lib/components/ApprovalBadge.svelte';

	let { data } = $props();

	function formatDate(dateStr: string): string {
		return new Date(dateStr).toLocaleString();
	}

	const categoryLabels: Record<string, string> = {
		bug: 'Bug Report',
		feature: 'Feature Request',
		improvement: 'Improvement',
		question: 'Question'
	};
</script>

<svelte:head>
	<title>{data.feedback.title} - {data.project.name}</title>
</svelte:head>

<div class="page">
	<a href="/project/{data.project.slug}" class="back">← {data.project.name}</a>

	<div class="header">
		<div class="header-left">
			<h1>{data.feedback.title}</h1>
			<div class="meta">
				<ApprovalBadge status={data.feedback.approval_status} />
				<StatusBadge status={data.feedback.status} />
				<span class="tag">{categoryLabels[data.feedback.category] ?? data.feedback.category}</span>
				<span class="severity {data.feedback.severity}">{data.feedback.severity}</span>
				<span class="date">Submitted {formatDate(data.feedback.created_at)}</span>
			</div>
		</div>
		<div class="header-actions">
			{#if data.feedback.pr_url}
				<a href={data.feedback.pr_url} target="_blank" rel="noopener" class="btn btn-primary">
					View Pull Request
				</a>
			{/if}
		</div>
	</div>

	<section class="section">
		<h2>Description</h2>
		<div class="content-box">
			<p>{data.feedback.description}</p>
		</div>
	</section>

	{#if data.feedback.claude_output}
		<section class="section">
			<h2>Claude's Response</h2>
			<div class="content-box claude-output">
				<pre>{data.feedback.claude_output}</pre>
			</div>
		</section>
	{/if}

	{#if data.feedback.error_message}
		<section class="section">
			<h2>Error</h2>
			<div class="content-box error-box">
				<pre>{data.feedback.error_message}</pre>
			</div>
		</section>
	{/if}

	{#if data.feedback.status === 'processing'}
		<section class="section">
			<div class="processing-box">
				<div class="spinner"></div>
				<p>Claude is processing this feedback...</p>
				<p class="hint">A GitHub Actions workflow is running. This may take a few minutes.</p>
			</div>
		</section>
	{/if}
</div>

<style>
	.back {
		font-size: 0.85rem;
		color: var(--text-muted);
		display: inline-block;
		margin-bottom: 1rem;
	}
	.header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 1rem;
		margin-bottom: 2rem;
		flex-wrap: wrap;
	}
	h1 {
		font-size: 1.5rem;
		font-weight: 700;
		color: var(--text-heading);
		margin-bottom: 0.5rem;
	}
	.meta {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		flex-wrap: wrap;
	}
	.tag {
		font-size: 0.8rem;
		color: var(--text-muted);
	}
	.severity {
		font-size: 0.75rem;
		font-weight: 500;
		text-transform: uppercase;
	}
	.severity.low { color: #6b7280; }
	.severity.medium { color: #eab308; }
	.severity.high { color: #f97316; }
	.severity.critical { color: #ef4444; }
	.date {
		font-size: 0.8rem;
		color: var(--text-muted);
	}
	.header-actions {
		display: flex;
		gap: 0.5rem;
	}
	.section {
		margin-bottom: 2rem;
	}
	h2 {
		font-size: 1rem;
		font-weight: 600;
		color: var(--text-heading);
		margin-bottom: 0.75rem;
	}
	.content-box {
		background: var(--bg-card);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		padding: 1.25rem;
	}
	.content-box p {
		white-space: pre-wrap;
		line-height: 1.7;
		font-size: 0.9rem;
	}
	.claude-output pre {
		white-space: pre-wrap;
		word-break: break-word;
		font-family: var(--font-mono);
		font-size: 0.85rem;
		line-height: 1.6;
	}
	.error-box {
		border-color: #450a0a;
		background: #1a0505;
	}
	.error-box pre {
		color: #f87171;
		white-space: pre-wrap;
		word-break: break-word;
		font-family: var(--font-mono);
		font-size: 0.85rem;
	}
	.processing-box {
		text-align: center;
		padding: 3rem 1rem;
		background: var(--bg-card);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
	}
	.processing-box p {
		color: var(--text);
		font-weight: 500;
		margin-top: 1rem;
	}
	.hint {
		font-size: 0.85rem;
		color: var(--text-muted) !important;
		font-weight: 400 !important;
		margin-top: 0.25rem !important;
	}
	.spinner {
		width: 2rem;
		height: 2rem;
		border: 3px solid var(--border);
		border-top-color: var(--accent);
		border-radius: 50%;
		animation: spin 0.8s linear infinite;
		margin: 0 auto;
	}
	@keyframes spin {
		to { transform: rotate(360deg); }
	}
</style>
