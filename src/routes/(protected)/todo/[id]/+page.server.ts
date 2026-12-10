import { error, redirect } from '@sveltejs/kit';
import { db } from '#lib/mongo.js';
import { ObjectId } from 'mongodb';
import type { Todo } from '#lib/todo.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	if (!locals.user) {
		redirect(303, '/');
	}

	if (!ObjectId.isValid(params.id)) {
		error(404, 'To-do item not found');
	}

	const todo = await db.collection<Todo>('todos').findOne({
		_id: new ObjectId(params.id),
		user_id: locals.user.id
	});

	if (!todo) {
		error(404, 'To-do item not found');
	}

	return {
		todo: {
			id: todo._id.toString(),
			text: todo.text,
			done: todo.done
		}
	};
};
