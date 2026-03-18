import React, { useState } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([
    {
      id: 1, // 고유 식별자 (숫자)
      title: "리액트 복습", // 할일 제목 (문자열)
      completed: false, // 완료 여부 (불리언)
      createdAt: new Date(), // 생성 시간
    },
    {
      id: 2, // 고유 식별자 (숫자)
      title: "위클리로그", // 할일 제목 (문자열)
      completed: true, // 완료 여부 (불리언)
      createdAt: new Date(), // 생성 시간
    },
  ]);

  return (
    <div>
      <h1>Todo List</h1>
      <form
        onSubmit={function (e) {
          e.preventDefault();
          setTodos([
            ...todos,
            {
              id: Date.now(),
              title,
              completed: false,
              create: new Date(),
            },
          ]);
          setTitle("");
        }}
      >
        <input
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
          placeholder="어떤 일을 해볼까?"
        />
        <button type="submit">추가</button>
      </form>
      <ul>
        {todos.map((t) => (
          <div key={t.id}>
            <input
              onChange={(e) => {
                const newTodos = todos.map((todo) => {
                  if (t.id === todo.id) {
                    return {
                      ...todo,
                      completed: !todo.completed,
                    }; //이게 좀 헷갈리네
                  } else {
                    return todo;
                  }
                });
                setTodos(newTodos);
              }}
              type="checkbox"
              checked={t.completed}
            />

            <li
              style={{ textDecoration: t.completed ? "line-through" : "none" }}
            >
              {t.title}
            </li>

            <button
              onClick={(e) => {
                //삭제로직
                const reamins = todos.filter((i) => i.id !== t.id);
                setTodos(reamins);
              }}
            >
              삭제
            </button>
          </div>
        ))}
      </ul>
    </div>
  );
}

export default App;
