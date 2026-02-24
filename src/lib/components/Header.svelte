<nav>
	<div class="container nav-inner">
		<a href="/" class="logo">Feedback Hub</a>
		<span class="subtitle">Submit issues, let Claude fix them</span>
		<a href="/admin" class="admin-link">Admin</a>
	</div>
</nav>

<style>
	nav {
		border-bottom: 1px solid var(--border);
		padding: 1rem 0;
	}
	.nav-inner {
		display: flex;
		align-items: center;
		gap: 1rem;
	}
	.logo {
		font-size: 1.1rem;
		font-weight: 600;
		color: var(--text-heading);
	}
	.logo:hover {
		text-decoration: none;
	}
	.subtitle {
		font-size: 0.8rem;
		color: var(--text-muted);
		flex: 1;
	}
	.admin-link {
		font-size: 0.8rem;
		color: var(--text-muted);
		border: 1px solid var(--border);
		padding: 0.3rem 0.7rem;
		border-radius: var(--radius);
		transition: color 0.15s, border-color 0.15s;
	}
	.admin-link:hover {
		color: var(--text);
		border-color: var(--text-muted);
		text-decoration: none;
	}
</style>
