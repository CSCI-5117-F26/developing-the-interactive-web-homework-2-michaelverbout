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

<header>
	<button type="button" onclick={logout}>Log out</button>
</header>

{@render children()}
