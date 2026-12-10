<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>My To-Dos | MV Todo</title>
</svelte:head>

<h1>My To-Dos</h1>

<a href={resolve('/(protected)/done')}>View completed to-dos</a>

<form method="POST" action="?/create">
	<label for="text">New to-do:</label>
	<input type="text" id="text" name="text" required />
	<button type="submit">Add</button>
</form>

<ul>
	{#each data.todos as todo (todo.id)}
		<li>
			<a href={resolve('/(protected)/todo/[id]', { id: todo.id })}>
				{todo.text}
			</a>

			<form method="POST" action="?/complete">
				<input type="hidden" name="id" value={todo.id} />
				<button type="submit">Mark as done</button>
			</form>
		</li>
	{/each}
</ul>
