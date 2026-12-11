
import React, { useState } from "react";
import "./App.css";

function App() {

  const [task, setTask] = useState("");
  const [person, setPerson] = useState("Person 1");

  const [tasks, setTasks] = useState({
    "Person 1": [],
    "Person 2": [],
    "Person 3": [],
    "Person 4": []
  });

  // Add Task
  const addTask = () => {
    if (task.trim() === "") {
      alert("Please enter a task!");
      return;
    }

    const newTask = {
      id: Date.now(),
      name: task,
      completed: false
    };

    setTasks({
      ...tasks,
      [person]: [...tasks[person], newTask]
    });

    setTask("");
  };

  // Complete Task
  const completeTask = (personName, id) => {
    setTasks({
      ...tasks,
      [personName]: tasks[personName].map((item) =>
        item.id === id
          ? { ...item, completed: true }
          : item
      )
    });
  };

  // Delete Task
  const deleteTask = (personName, id) => {
    setTasks({
      ...tasks,
      [personName]: tasks[personName].filter(
        (item) => item.id !== id
      )
    });
  };

  return (
    <div className="container">

      <h1>Task Management System</h1>

      <div className="task-input">

        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <select
          value={person}
          onChange={(e) => setPerson(e.target.value)}
        >
          <option>Person 1</option>
          <option>Person 2</option>
          <option>Person 3</option>
          <option>Person 4</option>
        </select>

        <button onClick={addTask}>
          Add Task
        </button>

      </div>

      <div className="people-container">

        {Object.keys(tasks).map((personName) => (

          <div className="person-card" key={personName}>

            <h2>{personName}</h2>

            {tasks[personName].length === 0 ? (
              <p>No Tasks Available</p>
            ) : (

              tasks[personName].map((item) => (

                <div className="task-item" key={item.id}>

                  <p className={item.completed ? "completed" : ""}>
                    {item.name}
                  </p>

                  <div className="buttons">

                    <button
                      className="complete-btn"
                      onClick={() =>
                        completeTask(personName, item.id)
                      }
                      disabled={item.completed}
                    >
                      {item.completed ? "Completed" : "Complete"}
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteTask(personName, item.id)
                      }
                    >
                      Delete
                    </button>

                  </div>

                </div>

              ))

            )}

          </div>

        ))}

      </div>

    </div>
  );
}

export default App;
