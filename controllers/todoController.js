let todos = [{ id: 0, title: 'Sample Todo', completed: false },
    { id: 1, title: 'Another Todo', completed: true },
    { id: 2, title: 'Third Todo', completed: false }];
let nextId = todos.length;

function getTodos(req, res) {
    res.json(todos);
}

function getTodoById(req, res) {
    const id = parseInt(req.params.id, 10);
    const todo = todos.find((item) => item.id === id);

    if (!todo) {
        return res.status(404).json({ error: 'Todo not found' });
    }

    res.json(todo);
}

function createTodo(req, res) {
    const { title, completed = false } = req.body;

    if (!title || typeof title !== 'string') {
        return res.status(400).json({ error: 'Title is required and must be a string' });
    }

    const newTodo = { id: nextId++, title, completed: Boolean(completed) };
    todos.push(newTodo);
    res.status(201).json(newTodo);
}

function updateTodo(req, res) {
    const id = parseInt(req.params.id, 10);
    const { title, completed } = req.body;
    const todoIndex = todos.findIndex((item) => item.id === id);

    if (todoIndex === -1) {
        return res.status(404).json({ error: 'Todo not found' });
    }

    if (title !== undefined) {
        if (typeof title !== 'string' || title.trim() === '') {
        return res.status(400).json({ error: 'Title must be a non-empty string' });
        }
        todos[todoIndex].title = title;
    }

    if (completed !== undefined) {
        todos[todoIndex].completed = Boolean(completed);
    }

    res.json(todos[todoIndex]);
}

function deleteTodo(req, res) {
    const id = parseInt(req.params.id, 10);
    const todoIndex = todos.findIndex((item) => item.id === id);

    if (todoIndex === -1) {
        return res.status(404).json({ error: 'Todo not found' });
    }

    const deleted = todos.splice(todoIndex, 1);
    res.json(deleted[0]);
}

module.exports = {
    getTodos,
    getTodoById,
    createTodo,
    updateTodo,
    deleteTodo,
};
