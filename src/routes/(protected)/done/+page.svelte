<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Completed To-Dos | MV Todo</title>
</svelte:head>

<h1>Completed To-Dos</h1>

<a href={resolve('/(protected)/todos')}>Back to my to-dos</a>

<ul>
	{#each data.todos as todo (todo.id)}
		<li><s>{todo.text}</s></li>
	{/each}
</ul>
