<script lang="ts">
	import { enhance } from '$app/forms';

	let { projectSlug }: { projectSlug: string } = $props();
	let submitting = $state(false);
</script>

<form
	method="POST"
	action="/project/{projectSlug}?/submit"
	use:enhance={() => {
		submitting = true;
		return async ({ update }) => {
			await update();
			submitting = false;
		};
	}}
	class="form"
>
	<div class="field">
		<label for="title">Title</label>
		<input id="title" name="title" type="text" required placeholder="Brief summary of the issue" />
	</div>

	<div class="field">
		<label for="description">Description</label>
		<textarea
			id="description"
			name="description"
			required
			placeholder="Describe the issue in detail. Include steps to reproduce, expected behavior, etc."
		></textarea>
	</div>

	<div class="row">
		<div class="field">
			<label for="category">Category</label>
			<select id="category" name="category" required>
				<option value="bug">Bug</option>
				<option value="feature">Feature Request</option>
				<option value="improvement">Improvement</option>
				<option value="question">Question</option>
			</select>
		</div>

		<div class="field">
			<label for="severity">Severity</label>
			<select id="severity" name="severity" required>
				<option value="low">Low</option>
				<option value="medium" selected>Medium</option>
				<option value="high">High</option>
				<option value="critical">Critical</option>
			</select>
		</div>
	</div>

	<button type="submit" class="btn btn-primary" disabled={submitting}>
		{submitting ? 'Submitting...' : 'Submit Feedback'}
	</button>
</form>

<style>
	.form {
		background: var(--bg-card);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		padding: 1.5rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
	.field {
		display: flex;
		flex-direction: column;
	}
	.row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1rem;
	}
</style>
