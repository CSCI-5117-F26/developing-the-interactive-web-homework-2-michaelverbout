<svelte:head>
	<title>My To-Dos | MV Todo</title>
</svelte:head>

<h1>My To-Dos</h1>

<form method="POST" action="?/create">
	<label for="text">New to-do:</label>
	<input type="text" id="text" name="text" required />
	<button type="submit">Add</button>
</form>
