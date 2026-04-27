import React, { useState } from "react";
import TodoForm from "./TodoForm";
import Todo from "./Todo";

function TodoList() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);

  const addTask = () => {
    if (!input.trim()) return;

    const newTask = {
      id: Date.now(),
      text: input
    };

    setTodos([...todos, newTask]);
    setInput("");
  };

  const deleteTask = (id) => {
    const updatedTasks = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTasks);
  };

  return (
    <div>
      <h1>TO-DO LIST APP</h1>
      <TodoForm input={input} setInput={setInput} addTask={addTask} />
      <Todo todos={todos} deleteTask={deleteTask} />
    </div>
  );
}

export default TodoList;