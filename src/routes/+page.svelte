<script lang="ts">
	import { authClient } from '#lib/auth.client.js';

	async function login() {
		await authClient.signIn.social({
			provider: 'github',
			callbackURL: '/todos'
		});
	}
</script>

<svelte:head>
	<title>MV Todo</title>
</svelte:head>

<h1>MV Todo</h1>

<p>To-do items.</p>

<button onclick={login}>Log in with GitHub</button>
