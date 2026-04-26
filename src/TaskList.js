import React from "react";

function TaskList({ tasks, deleteTask, editTask, toggleComplete }) {
  return (
    <ul>
      {tasks.map((task, index) => (
        <li key={index}>
          <span
            style={{
              textDecoration: task.completed ? "line-through" : "none",
            }}
          >
            {task.text}
          </span>

          <button onClick={() => toggleComplete(index)}>
            {task.completed ? "Undo" : "Done"}
          </button>

          <button onClick={() => editTask(index)}>Edit</button>

          <button onClick={() => deleteTask(index)}>X</button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;