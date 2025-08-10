import { useState, useEffect } from "react";
import useTodos from "./hooks/useTodos.js";
import InputBox from "./components/InputBox/InputBox";
import CheckBox from "./components/CheckBox/CheckBox";
import List from "./components/List/List";
import Footer from "./components/Footer/Footer.jsx";
import "./App.css";

function App() {
  // useState to keep track of the count of todos
  const [count, setCount] = useState(0);

  // useState to handle the input value for adding a new todo
  const [inputValue, setInputValue] = useState("");

  const [filter, setFilter] = useState("all");

  // use the useTodos hook to manage the todos
  const [todo, addTodo, toggleCompleteTodo, removeTodo, removeAllTodos] =
    useTodos();

  const filterTodos = todo.filter((t) => {
    if (filter === "complete") return t.complete;
    if (filter === "active") return !t.complete;
    return true;
  });

  useEffect(() => {
    setCount(todo.length);
  }, [todo.length]);

  const handleSubmit = () => {
    if (inputValue.trim() === "") return; 
    addTodo(inputValue);
    setInputValue(""); // clear
  };

  // functionality for the dark mode with local storage
  let lightmode = localStorage.getItem("lightmode");

  function enableLightmode() {
    document.body.classList.add("lightmode");
    localStorage.setItem("lightmode", "active");
  }
  function disableLightmode() {
    document.body.classList.remove("lightmode");
    localStorage.setItem("lightmode", null);
  }

  if (lightmode === "active") enableLightmode();

  function toggleTheme() {
    lightmode = localStorage.getItem("lightmode");
    lightmode !== "active" ? enableLightmode() : disableLightmode();
  }

  return (
    <div className="main">
      <div className="header">
        <h1 className="title">TODO</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26">
            <path
              fill="#FFF"
              fillRule="evenodd"
              d="M13 21a1 1 0 011 1v3a1 1 0 11-2 0v-3a1 1 0 011-1zm-5.657-2.343a1 1 0 010 1.414l-2.121 2.121a1 1 0 01-1.414-1.414l2.12-2.121a1 1 0 011.415 0zm12.728 0l2.121 2.121a1 1 0 01-1.414 1.414l-2.121-2.12a1 1 0 011.414-1.415zM13 8a5 5 0 110 10 5 5 0 010-10zm12 4a1 1 0 110 2h-3a1 1 0 110-2h3zM4 12a1 1 0 110 2H1a1 1 0 110-2h3zm18.192-8.192a1 1 0 010 1.414l-2.12 2.121a1 1 0 01-1.415-1.414l2.121-2.121a1 1 0 011.414 0zm-16.97 0l2.121 2.12A1 1 0 015.93 7.344L3.808 5.222a1 1 0 011.414-1.414zM13 0a1 1 0 011 1v3a1 1 0 11-2 0V1a1 1 0 011-1z"
            />
          </svg>

          <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26">
            <path
              fill="#FFF"
              fillRule="evenodd"
              d="M13 0c.81 0 1.603.074 2.373.216C10.593 1.199 7 5.43 7 10.5 7 16.299 11.701 21 17.5 21c2.996 0 5.7-1.255 7.613-3.268C23.22 22.572 18.51 26 13 26 5.82 26 0 20.18 0 13S5.82 0 13 0z"
            />
          </svg>
        </button>
      </div>
      <InputBox
        value={inputValue}
        onSubmit={handleSubmit}
        onTextChange={setInputValue}
      />
      <div className="list-footer">
        <ul>
          {filterTodos.map((item) => {
            return (
              <List
                key={item.id}
                id={item.id}
                item={item.text}
                complete={item.complete}
                toggleComplete={() => toggleCompleteTodo(item.id)}
                deleteTodo={() => removeTodo(item.id)}
              />
            );
          })}
        </ul>
        <Footer
          value={count}
          onClick={removeAllTodos}
          filter={filter}
          onClickAll={() => {
            setFilter("all");
          }}
          onClickComplete={() => {
            setFilter("complete");
          }}
          onClickActive={() => {
            setFilter("active");
          }}
        />
      </div>
    </div>
  );
}

export default App;
