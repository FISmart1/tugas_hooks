import { useReducer, useState } from "react";

// Reducer function
function todoReducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return [...state, { id: Date.now(), text: action.text, done: false }];
    case "TOGGLE_TODO":
      return state.map((todo) =>
        todo.id === action.id ? { ...todo, done: !todo.done } : todo
      );
    case "REMOVE_TODO":
      return state.filter((todo) => todo.id !== action.id);
    default:
      return state;
  }
}

export function Welcome() {
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input.trim() !== "") {
      dispatch({ type: "ADD_TODO", text: input });
      setInput("");
    }
  };

  return (
    <div style={{ padding: "20px", border: "1px solid gray", borderRadius: "8px" }}>
      <h2>Todo List</h2>
      <input
        type="text"
        value={input}
        placeholder="Tambah todo..."
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleAdd}>Tambah</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id} style={{ textDecoration: todo.done ? "line-through" : "none" }}>
            {todo.text}
            <button onClick={() => dispatch({ type: "TOGGLE_TODO", id: todo.id })}>
              {todo.done ? "Batal" : "Selesai"}
            </button>
            <button onClick={() => dispatch({ type: "REMOVE_TODO", id: todo.id })}>
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
