import { Router } from 'express';
import { db } from './database';

const router = Router();

router.get('/todos', async (req, res) => {
    const todos = await db.all('SELECT * FROM todos');
    res.json(todos);
});

router.put('/todos/:id', async (req, res) => {
    const { id } = req.params;
    const { title, completed } = req.body;
    await db.run(`UPDATE todos SET title = ?, completed = ? WHERE id = ?`, title, completed, id);
    res.json({ id, title, completed });
});

export default router;
