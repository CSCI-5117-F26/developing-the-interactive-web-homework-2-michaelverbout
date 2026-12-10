import { error, redirect } from '@sveltejs/kit';
import { db } from '#lib/mongo.js';
import { ObjectId } from 'mongodb';
import type { Todo } from '#lib/todo.js';
import type { Actions, PageServerLoad } from './$types';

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

export const actions = {
	save: async ({ request, params, locals }) => {
		if (!locals.user) {
			redirect(303, '/');
		}

		if (!ObjectId.isValid(params.id)) {
			error(404, 'To-do item not found');
		}

		const form_data = await request.formData();
		const text = form_data.get('text');

		if (typeof text !== 'string' || !text.trim()) {
			return;
		}

		const result = await db.collection<Todo>('todos').updateOne(
			{
				_id: new ObjectId(params.id),
				user_id: locals.user.id
			},
			{
				$set: { text: text.trim() }
			}
		);

		if (result.matchedCount === 0) {
			error(404, 'To-do item not found');
		}

		redirect(303, `/todo/${params.id}`);
	},

	complete: async ({ params, locals }) => {
		if (!locals.user) {
			redirect(303, '/');
		}

		if (!ObjectId.isValid(params.id)) {
			error(404, 'To-do item not found');
		}

		const result = await db.collection<Todo>('todos').updateOne(
			{
				_id: new ObjectId(params.id),
				user_id: locals.user.id
			},
			{
				$set: { done: true }
			}
		);

		if (result.matchedCount === 0) {
			error(404, 'To-do item not found');
		}

		redirect(303, '/todos');
	}
} satisfies Actions;
