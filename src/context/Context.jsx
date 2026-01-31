import { createContext, useEffect, useState } from "react";

const Context = createContext();

const TodoContext = ({ children }) => {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [
          { id: 1, title: "Go", isCompleted: false },
          { id: 2, title: "Return", isCompleted: true },
        ];
  });

useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
}, [todos])

  //   Create
  function createTodo(value) {
    const data = {
      id: todos.length + 1,
      title: value,
      isCompleted: false,
    };
    setTodos([...todos, data]);
  }
  //  Delete
  function deleteTodo(id) {
    const delIndex = todos.findIndex((item) => item.id == id);
    todos.splice(delIndex, 1);
    setTodos([...todos]);
  }

  // CheckBox

  function toggleTodo(id) {
    const updated = todos.map((todo) =>
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo,
    );
    setTodos(updated);
  }

  //  Edit/Update

  function updateTodo(id, newTitle) {
    const updated = todos.map((todo) =>
      todo.id === id ? { ...todo, title: newTitle } : todo,
    );
    setTodos(updated);
  }
  

  return (
    <Context.Provider
      value={{
        todos,
        setTodos,
        createTodo,
        deleteTodo,
        toggleTodo,
        updateTodo,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export { Context, TodoContext };
