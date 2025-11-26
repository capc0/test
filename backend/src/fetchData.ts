import axios from 'axios';
import { initDb } from './database';

export async function fetchAndStoreTodos() {
    const db = await initDb();
    const { data } = await axios.get('https://jsonplaceholder.typicode.com/todos?_limit=10');

    for (const todo of data) {
        await db.run(
            `INSERT OR REPLACE INTO todos (id, userId, title, completed) VALUES (?, ?, ?, ?)`,
            todo.id, todo.userId, todo.title, todo.completed
        );
    }
    console.log('Todos fetched and stored in SQLite.');
}
