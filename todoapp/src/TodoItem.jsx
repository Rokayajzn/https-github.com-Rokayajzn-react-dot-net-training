import React from "react";
import styled from "@emotion/styled";
const Button = styled.button`
  cursor: pointer;
  border: 1px solid #805e75ff;
  padding: 8px;
  min-width: 64px;

  background: #741355ff;

  transition: all 0.1s ease-in;

  &:hover {
    background: #af9a9bff;
    color: #ffffffff;
  }
`;

export default function TodoItem({ todo, onToggleComplete, onDelete }) {
  const { id, text, completed } = todo;

  return (
    <li>
      <input
        type="checkbox"
        checked={completed}
        onChange={() => onToggleComplete(id)}
      />
      <span style={{ textDecoration: completed ? "line-through" : "none" }}>
        {text}
      </span>
      <Button onClick={() => onDelete(id)}>Delete</Button>
    </li>
  );
}
