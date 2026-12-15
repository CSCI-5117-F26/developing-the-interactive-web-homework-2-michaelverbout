<script lang="ts">
	import { authClient } from '#lib/auth.client.js';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();

	async function logout() {
		await authClient.signOut({
			fetchOptions: {
				onSuccess: async () => {
					await goto(resolve('/'), { refreshAll: true, replace: true });
				}
			}
		});
	}
</script>

<header class="is-flex is-justify-content-space-between is-align-items-center mb-5">
	<span class="title is-4 mb-0">MV Todo</span>

	<button class="button is-small" type="button" onclick={logout}>
		Log out
	</button>
</header>

<main>
	{@render children()}
</main>
