import { useLocalStorage } from "./hooks/useLocalStorage";
import TodoList from "./TodoList";

import { use, useRef, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import View from "./View";

function App() {
    const [todos, setTodos] = useLocalStorage("mytodo", [
        { id: 1, text: 'Learn React Hooks', completed: false },
        { id: 2, text: 'Build a Todo App', completed: false },
        { id: 3, text: 'Deploy the App', completed: false },
    ]);
    const [newTodo, setNewTodo] = useState(""); // state for input field
    const inputRef = useRef(null);//add refernce to the input

    const toggleComplete = (id) => { setTodos(todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo)); };
    const deleteTodo = (id) => { setTodos(todos.filter(todo => todo.id !== id)) } //filter create new arry from the arry if the id is equal dont add it to the new arryb so in this case its remove it 
    const addTodo = () => {
        if (newTodo.trim() === "") return; // ignore empty input
        const newItem = {
            id: Date.now(), // simple unique id
            text: newTodo,
            completed: false,
        };
        setTodos([...todos, newItem]); // add new todo to state
        setNewTodo(""); // clear input

        inputRef.current.focus();    //  focus back on input
        inputRef.current.value = ""; // clear input using ref
    }


    return (
        <div>
        <Router>
            <Routes>
                <Route
                    path="/"
                    element={
                        <Home
                            todos={todos}
                            addTodo={addTodo}
                            toggleComplete={toggleComplete}
                            deleteTodo={deleteTodo}
                        />
                    }
                />
                <Route
                    path="/View"
                    element={
                        <View
                            todos={todos}
                            toggleComplete={toggleComplete}
                            deleteTodo={deleteTodo}
                        />
                    }
                />
            </Routes>
        </Router>
        </div>
    );

}

export default App;