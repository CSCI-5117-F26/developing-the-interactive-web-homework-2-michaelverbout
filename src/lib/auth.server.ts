import { betterAuth } from 'better-auth';
import { db, mongo_client } from '#lib/mongo.js';
import { mongodbAdapter } from '@better-auth/mongo-adapter';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';
import {
	BETTER_AUTH_SECRET,
	BETTER_AUTH_URL,
	GITHUB_CLIENT_ID,
	GITHUB_CLIENT_SECRET
} from '$app/env/private';

export const auth = betterAuth({
	secret: BETTER_AUTH_SECRET,
	baseURL: BETTER_AUTH_URL,

	database: mongodbAdapter(db, {
		client: mongo_client
	}),

	advanced: {
		database: {
			joins: true
		}
	},

	socialProviders: {
		github: {
			clientId: GITHUB_CLIENT_ID,
			clientSecret: GITHUB_CLIENT_SECRET
		}
	},

	plugins: [sveltekitCookies(getRequestEvent)]
});
