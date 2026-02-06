import styled from "@emotion/styled";

import { useState ,useRef} from "react";
import TodoList from "./TodoList";
import { Link } from "react-router-dom";
import View from "./View";

const FirstHeader = styled.h1`
  color: #502c41ff;
  font-family: Arial, sans-serif;
  margin-bottom: 10px;
`;
const Button = styled.button`
  cursor: pointer;
  border: 1px solid #805e75ff;
  padding: 8px;
  min-width: 64px;

  background: transparent;

  transition: all 0.1s ease-in;

  &:hover {
    background: #2a2c1aff;
    color: #ffffffff;
  }
`;

function Home({ todos, addTodo, toggleComplete, deleteTodo }) {
  const [newTodo, setNewTodo] = useState("");
  const inputRef = useRef(null);

  const handleAdd = () => {
    addTodo(newTodo);
    setNewTodo("");
    inputRef.current.value = "";
    inputRef.current.focus();
  };

  return (
    <div>
      <FirstHeader>Home - All Todos</FirstHeader>
      <Link to="/View">View Completed Todos</Link>

      <div>
        <input
          ref={inputRef}
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a new todo"
        />
        <Button onClick={handleAdd}>Add</Button>
      </div>

      <TodoList
        todos={todos}
        onToggleComplete={toggleComplete}
        onDelete={deleteTodo}
      />
    </div>
  );
}

export default Home;
