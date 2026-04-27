import React from "react";

function Todo({ todos, deleteTask }) {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id} className="todo-row">
          <span>{todo.text}</span>
          <button
            className="delete-icon"
            onClick={() => deleteTask(todo.id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default Todo;