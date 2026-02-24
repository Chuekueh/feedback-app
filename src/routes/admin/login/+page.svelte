<script lang="ts">
	import { enhance } from '$app/forms';

	let { form } = $props();
	let loading = $state(false);
</script>

<svelte:head>
	<title>Admin Login - Feedback Hub</title>
</svelte:head>

<div class="login-page">
	<div class="login-card">
		<div class="login-header">
			<h1>Admin Login</h1>
			<p>Sign in to review and manage feedback</p>
		</div>

		{#if form?.error}
			<div class="error-msg">{form.error}</div>
		{/if}

		<form
			method="POST"
			use:enhance={() => {
				loading = true;
				return async ({ update }) => {
					await update();
					loading = false;
				};
			}}
		>
			<div class="field">
				<label for="password">Password</label>
				<input
					id="password"
					name="password"
					type="password"
					required
					placeholder="Enter admin password"
					autofocus
				/>
			</div>

			<button type="submit" class="btn btn-primary login-btn" disabled={loading}>
				{loading ? 'Signing in...' : 'Sign In'}
			</button>
		</form>
	</div>
</div>

<style>
	.login-page {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 60vh;
	}
	.login-card {
		background: var(--bg-card);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		padding: 2.5rem;
		width: 100%;
		max-width: 400px;
	}
	.login-header {
		margin-bottom: 1.5rem;
	}
	.login-header h1 {
		font-size: 1.35rem;
		font-weight: 700;
		color: var(--text-heading);
		margin-bottom: 0.25rem;
	}
	.login-header p {
		font-size: 0.875rem;
		color: var(--text-muted);
	}
	.error-msg {
		background: #450a0a;
		border: 1px solid #7f1d1d;
		color: #f87171;
		font-size: 0.85rem;
		padding: 0.6rem 0.8rem;
		border-radius: var(--radius);
		margin-bottom: 1rem;
	}
	.field {
		margin-bottom: 1.25rem;
	}
	.login-btn {
		width: 100%;
		justify-content: center;
		padding: 0.65rem;
	}
</style>
