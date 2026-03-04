 import React from "react";

function TaskList({ tasks, message }) {
  return (
    <div className="task-section">
      <ul className="task-list">
        {tasks.map((task, index) => (
          <li key={index} className="task-item">
            {task}
          </li>
        ))}
      </ul>

      <p className="message">{message}</p>
    </div>
  );
}

export default TaskList;
