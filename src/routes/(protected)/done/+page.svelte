<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Completed To-Dos | MV Todo</title>
</svelte:head>

<h1 class="title is-3">Completed To-Dos</h1>

<div class="tabs is-boxed is-fullwidth">
	<ul>
		<li>
			<a href={resolve('/(protected)/todos')}>Active</a>
		</li>
		<li class="is-active">
			<a href={resolve('/(protected)/done')}>Completed</a>
		</li>
	</ul>
</div>

<h2 class="title is-5">Completed items</h2>

<ul>
	{#each data.todos as todo (todo.id)}
		<li class="box mb-3 is-flex is-align-items-center is-justify-content-space-between">
			<a
				class="todo-preview has-text-weight-medium mr-3"
				href={resolve('/(protected)/todo/[id]', { id: todo.id })}
			>
				<s>{todo.text}</s>
			</a>

			<span class="tag is-success is-light is-flex-shrink-0">Completed</span>
		</li>
	{/each}
</ul>
