<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>{page.status} | MV Todo</title>
</svelte:head>

{#if page.status === 404}
	<h1>404 - Page Not Found</h1>
	<p>The requested page could not be found.</p>
{:else}
	<h1>Error {page.status}</h1>
	<p>{page.error?.message}</p>
{/if}

<a href={resolve('/(protected)/todos')}>Back to my to-dos</a>
