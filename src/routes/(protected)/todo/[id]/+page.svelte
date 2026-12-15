<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>To-Do | MV Todo</title>
</svelte:head>

<div class="is-flex is-justify-content-space-between is-align-items-center mb-4">
	<h1 class="title is-3 mb-0">To-Do Details</h1>

	{#if data.todo.done}
		<span class="tag completed-tag">Completed</span>
	{:else}
		<span class="tag">Active</span>
	{/if}
</div>

<p class="mb-4">
	<a href={resolve('/(protected)/todos')}>← Back to my to-dos</a>
</p>

<div class="box">
	<form id="edit-todo" method="POST" action="?/save">
		<div class="field">
			<label class="label" for="text">To-do</label>

			<div class="control">
				<textarea class="textarea" id="text" name="text" rows="6" required
					>{data.todo.text}</textarea
				>
			</div>
		</div>
	</form>

	<div class="is-flex is-justify-content-space-between is-align-items-center mt-4">
		<button class="button is-link" type="submit" form="edit-todo"> Save </button>

		{#if !data.todo.done}
			<form method="POST" action="?/complete">
				<button class="button complete-button" type="submit">Mark as done</button>
			</form>
		{/if}
	</div>
</div>
