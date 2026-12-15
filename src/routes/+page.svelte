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

<div class="splash-container is-flex is-align-items-center is-justify-content-center">
	<div class="box login-box has-text-centered">
		<h1 class="title is-2 mb-3">
			<span class="app-accent">✓</span> MV Todo
		</h1>

		<p class="subtitle is-6 mb-5">Because remembering is hard.</p>

		<hr />

		<button class="button is-link is-fullwidth" type="button" onclick={login}>
			Log in with GitHub
		</button>
	</div>
</div>

<style>
	.splash-container {
		min-height: 80vh;
	}

	.login-box {
		width: 100%;
		max-width: 420px;
		padding: 2.5rem 1.5rem;
	}
</style>
