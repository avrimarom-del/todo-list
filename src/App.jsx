import React from "react";
import "./App.css";
import TaskForm from "./components/TaskForm";
import TaskColumn from "./components/TaskColumn";
import todoIcon from "../src/assets/direct-hit_1f3af.webp"
import doingIcon from "../src/assets/glowing-star_1f31f.webp"
import doneIcon from "../src/assets/white-heavy-check-mark_2705.webp"
import fireIcon from "../src/assets/fire_1f525.webp"

const App = () => {
  return(
    <div className="app">
      <TaskForm />
      <main className="app_main">
        <TaskColumn title= "To Do" icon={todoIcon} />
        <TaskColumn title="Doing" icon={doingIcon} />
        <TaskColumn title="Done" icon={doneIcon} />
      </main>
    </div>
  )
}

export default App;