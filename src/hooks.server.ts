import { auth } from '#lib/auth.server.js';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { building } from '$app/env';
import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';

export const handle: Handle = async ({ event, resolve }) => {
	if (!building) {
		const session = await auth.api.getSession({
			headers: event.request.headers
		});

		if (session) {
			event.locals.session = session.session;
			event.locals.user = session.user;
		}

		if (event.route.id?.startsWith('/(protected)/') && !event.locals.user) {
			redirect(303, '/');
		}
	}

	return svelteKitHandler({ event, resolve, auth, building });
};
