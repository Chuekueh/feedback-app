<script>
	import '../app.css';
	import Header from '$lib/components/Header.svelte';

	let { children } = $props();
</script>

<Header />
<main class="container">
	{@render children()}
</main>

<style>
	main {
		padding-top: 2rem;
		padding-bottom: 4rem;
	}
</style>
