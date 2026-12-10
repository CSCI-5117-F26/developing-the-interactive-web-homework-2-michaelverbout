<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>To-Do | MV Todo</title>
</svelte:head>

<h1>To-Do</h1>

<a href={resolve('/(protected)/todos')}>Back to my to-dos</a>

<p>{data.todo.text}</p>

{#if data.todo.done}
	<p>Status: Completed</p>
{:else}
	<p>Status: Not completed</p>
{/if}
