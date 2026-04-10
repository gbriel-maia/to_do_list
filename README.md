# To-Do List API

A simple RESTful to-do list API built with Node.js and Express.

## Features

- Create, read, update, and delete to-do items
- Uses an in-memory array as a simulated database
- Minimal setup with only Express as a dependency

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
3. Open the API at `http://localhost:3000`

## API Endpoints

- `GET /todos` — list all todos
- `GET /todos/:id` — get a todo by ID
- `POST /todos` — create a new todo
- `PUT /todos/:id` — update a todo
- `DELETE /todos/:id` — delete a todo

## Notes

- The data is stored in memory, so all todos are reset when the server restarts.
