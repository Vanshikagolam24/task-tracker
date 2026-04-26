import React, { useState, useEffect } from "react";

function TaskInput({ addTask, editIndex, tasks, updateTask }) {
  const [input, setInput] = useState("");

  useEffect(() => {
    if (editIndex !== null) {
      setInput(tasks[editIndex].text);
    }
  }, [editIndex, tasks]);

  const handleSubmit = () => {
    if (input.trim() === "") return;

    if (editIndex !== null) {
      updateTask(input);
    } else {
      addTask(input);
    }

    setInput("");
  };

  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={handleSubmit}>
        {editIndex !== null ? "Update" : "Add"}
      </button>
    </div>
  );
}

export default TaskInput;