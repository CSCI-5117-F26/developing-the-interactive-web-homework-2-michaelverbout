<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>{page.status} | MV Todo</title>
</svelte:head>

<div class="error-container is-flex is-align-items-center is-justify-content-center">
	<div class="box error-box has-text-centered">
		<h1 class="title is-1 mb-3">{page.status}</h1>

		{#if page.status === 404}
			<h2 class="title is-4 mb-3">Page Not Found</h2>
			<p>The requested page could not be found.</p>
		{:else}
			<h2 class="title is-4 mb-3">An Error Occurred</h2>
			<p>{page.error?.message}</p>
		{/if}

		<hr />

		<a class="button is-link is-fullwidth" href={resolve('/(protected)/todos')}>
			← Back to my to-dos
		</a>
	</div>
</div>

<style>
	.error-container {
		min-height: 80vh;
	}

	.error-box {
		width: 100%;
		max-width: 480px;
		padding: 2.5rem 1.5rem;
	}
</style>
