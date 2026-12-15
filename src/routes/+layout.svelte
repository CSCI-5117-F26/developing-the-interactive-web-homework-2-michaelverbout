<script lang="ts">
	import 'bulma/css/bulma.min.css';
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<section class="section">
	<div class="app-container">
		{@render children()}
	</div>
</section>

<style>
	.app-container {
		max-width: 800px;
		margin: 0 auto;
	}
</style>
