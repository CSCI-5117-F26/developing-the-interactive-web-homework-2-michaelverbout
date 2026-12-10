import { MONGO_MONGODB_URI } from '$app/env/private';
import { MongoClient } from 'mongodb';
import { attachDatabasePool } from '@vercel/functions';

export const mongo_client = new MongoClient(MONGO_MONGODB_URI);
attachDatabasePool(mongo_client);

export const db = mongo_client.db('mv-todo-db');
