import { redirect } from '@sveltejs/kit';
import { db } from '#lib/mongo.js';
import { ObjectId } from 'mongodb';
import type { Todo } from '#lib/todo.js';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		redirect(303, '/');
	}

	const todos = await db
		.collection<Todo>('todos')
		.find({
			user_id: locals.user.id,
			done: false
		})
		.sort({ created_at: -1 })
		.toArray();

	return {
		todos: todos.map((todo) => ({
			id: todo._id.toString(),
			text: todo.text
		}))
	};
};

export const actions = {
	create: async ({ request, locals }) => {
		if (!locals.user) {
			redirect(303, '/');
		}

		const form_data = await request.formData();
		const text = form_data.get('text');

		if (typeof text !== 'string' || !text.trim()) {
			return;
		}

		await db.collection<Todo>('todos').insertOne({
			user_id: locals.user.id,
			text: text.trim(),
			done: false,
			created_at: new Date()
		});

		redirect(303, '/todos');
	},

	complete: async ({ request, locals }) => {
		if (!locals.user) {
			redirect(303, '/');
		}

		const form_data = await request.formData();
		const id = form_data.get('id');

		if (typeof id !== 'string' || !ObjectId.isValid(id)) {
			return;
		}

		await db.collection<Todo>('todos').updateOne(
			{
				_id: new ObjectId(id),
				user_id: locals.user.id
			},
			{
				$set: { done: true }
			}
		);

		redirect(303, '/todos');
	}
} satisfies Actions;
