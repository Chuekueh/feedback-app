<script lang="ts">
	import ProjectCard from '$lib/components/ProjectCard.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Feedback Hub</title>
</svelte:head>

<div class="page">
	<div class="page-header">
		<h1>Projects</h1>
		<p class="subtitle">Select a project to view or submit feedback</p>
	</div>

	{#if data.projects.length === 0}
		<div class="empty">
			<p>No projects configured yet.</p>
			<p class="hint">Add projects to the database to get started.</p>
		</div>
	{:else}
		<div class="grid">
			{#each data.projects as { project, feedbackCount }}
				<ProjectCard {project} {feedbackCount} />
			{/each}
		</div>
	{/if}
</div>

<style>
	.page-header {
		margin-bottom: 2rem;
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
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
		gap: 1rem;
	}
	.empty {
		text-align: center;
		padding: 4rem 1rem;
		color: var(--text-muted);
	}
	.hint {
		font-size: 0.85rem;
		margin-top: 0.5rem;
	}
</style>
