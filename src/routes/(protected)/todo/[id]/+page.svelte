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

<form method="POST" action="?/save">
	<label for="text">To-do:</label>
	<textarea id="text" name="text" rows="6" required>{data.todo.text}</textarea>
	<button type="submit">Save</button>
</form>

{#if data.todo.done}
	<p>Status: Completed</p>
{:else}
	<p>Status: Not completed</p>

	<form method="POST" action="?/complete">
		<button type="submit">Mark done</button>
	</form>
{/if}
