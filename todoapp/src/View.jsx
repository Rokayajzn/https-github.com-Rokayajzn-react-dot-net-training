import React from "react";
import { Link } from "react-router-dom";
import TodoList from "./TodoList";

function View({ todos=[], onToggleComplete, onDelete }) {
  const completedTodos = todos.filter((todo) => todo.completed);

  return (
    <>
      <div>
        <h1>View Page</h1>
        <p>This is the View Page!</p>
        <Link to="/">Go back Home</Link>
      </div>
        {completedTodos.length === 0 ? (
        <p>No completed todos yet!</p>
      ) : (
        <TodoList
          todos={completedTodos}
          onToggleComplete={onToggleComplete}
          onDelete={onDelete}
        />
      )}
  
  
    </>
  );
}

export default View;



