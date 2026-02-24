<script lang="ts">
	import FeedbackForm from '$lib/components/FeedbackForm.svelte';
	import FeedbackCard from '$lib/components/FeedbackCard.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>{data.project.name} - Feedback</title>
</svelte:head>

<div class="page">
	<div class="page-header">
		<a href="/" class="back">← Projects</a>
		<h1>{data.project.name}</h1>
		<p class="repo">{data.project.github_owner}/{data.project.github_repo}</p>
	</div>

	<section class="section">
		<h2>Submit Feedback</h2>
		<FeedbackForm projectSlug={data.project.slug} />
	</section>

	<section class="section">
		<h2>Feedback ({data.feedback.length})</h2>
		{#if data.feedback.length === 0}
			<p class="empty">No feedback submitted yet.</p>
		{:else}
			<div class="feedback-list">
				{#each data.feedback as fb}
					<FeedbackCard
						feedback={fb}
						projectSlug={data.project.slug}
					/>
				{/each}
			</div>
		{/if}
	</section>
</div>

<style>
	.page-header {
		margin-bottom: 2rem;
	}
	.back {
		font-size: 0.85rem;
		color: var(--text-muted);
		display: inline-block;
		margin-bottom: 0.5rem;
	}
	h1 {
		font-size: 1.75rem;
		font-weight: 700;
		color: var(--text-heading);
		margin-bottom: 0.25rem;
	}
	.repo {
		font-size: 0.85rem;
		color: var(--text-muted);
		font-family: var(--font-mono);
	}
	.section {
		margin-bottom: 2.5rem;
	}
	h2 {
		font-size: 1.15rem;
		font-weight: 600;
		color: var(--text-heading);
		margin-bottom: 1rem;
	}
	.feedback-list {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	.empty {
		color: var(--text-muted);
		font-size: 0.9rem;
		padding: 2rem;
		text-align: center;
		background: var(--bg-card);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
	}
</style>
