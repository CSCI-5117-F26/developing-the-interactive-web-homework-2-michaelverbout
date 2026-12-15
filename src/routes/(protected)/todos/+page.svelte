<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>My To-Dos | MV Todo</title>
</svelte:head>

<h1 class="title is-3">My To-Dos</h1>

<div class="tabs is-boxed is-fullwidth">
	<ul>
		<li class="is-active">
			<a href={resolve('/(protected)/todos')}>Active</a>
		</li>
		<li>
			<a href={resolve('/(protected)/done')}>Completed</a>
		</li>
	</ul>
</div>

<form class="box" method="POST" action="?/create">
	<label class="label" for="text">New to-do</label>

	<div class="field has-addons">
		<div class="control is-expanded">
			<input
				class="input"
				type="text"
				id="text"
				name="text"
				placeholder="Enter a new to-do..."
				required
			/>
		</div>

		<div class="control">
			<button class="button is-link" type="submit">Add</button>
		</div>
	</div>
</form>

<h2 class="title is-5">Active items</h2>

<ul>
	{#each data.todos as todo (todo.id)}
		<li class="box todo-item mb-3 is-flex is-align-items-center is-justify-content-space-between">
			<a
				class="todo-preview has-text-weight-medium mr-3"
				href={resolve('/(protected)/todo/[id]', { id: todo.id })}
			>
				{todo.text}
			</a>

			<form class="is-flex-shrink-0" method="POST" action="?/complete">
				<input type="hidden" name="id" value={todo.id} />
				<button class="button is-small complete-button" type="submit">Mark as done</button>
			</form>
		</li>
	{:else}
		<li class="box has-text-centered py-5">
			<p class="has-text-weight-medium">No to-dos currently ...</p>
			<p class="is-size-7 mt-2">Add a new one! I'm sure you can think of something.</p>
		</li>
	{/each}
</ul>
