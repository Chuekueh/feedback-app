<script lang="ts">
	import type { Project } from '$lib/types';

	let { project, feedbackCount = 0 }: { project: Project; feedbackCount?: number } = $props();
</script>

<a href="/project/{project.slug}" class="card">
	<div class="card-header">
		<h3>{project.name}</h3>
		<span class="repo">{project.github_owner}/{project.github_repo}</span>
	</div>
	{#if project.description}
		<p class="desc">{project.description}</p>
	{/if}
	<div class="card-footer">
		<span class="count">{feedbackCount} feedback item{feedbackCount !== 1 ? 's' : ''}</span>
	</div>
</a>

<style>
	.card {
		display: block;
		background: var(--bg-card);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		padding: 1.25rem;
		transition:
			border-color 0.15s,
			background 0.15s;
		text-decoration: none;
		color: var(--text);
	}
	.card:hover {
		border-color: var(--border-focus);
		background: var(--bg-card-hover);
		text-decoration: none;
	}
	.card-header {
		margin-bottom: 0.5rem;
	}
	h3 {
		font-size: 1.05rem;
		font-weight: 600;
		color: var(--text-heading);
		margin-bottom: 0.25rem;
	}
	.repo {
		font-size: 0.8rem;
		color: var(--text-muted);
		font-family: var(--font-mono);
	}
	.desc {
		font-size: 0.875rem;
		color: var(--text-muted);
		margin-bottom: 0.75rem;
	}
	.card-footer {
		padding-top: 0.75rem;
		border-top: 1px solid var(--border);
	}
	.count {
		font-size: 0.8rem;
		color: var(--text-muted);
	}
</style>
