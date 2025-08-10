import React, { useContext } from "react";
import Task from "./Task";
import { TaskContext } from "../context/TasksContext";

const TaskLIst = () => {
  const tasks = useContext(TaskContext)
  return (
    <div>
      <ul>
        {tasks.map((task) => (
          <Task
            key={task.id}
            task={task}
           
          />
        ))}
      </ul>
    </div>
  );
};

export default TaskLIst;
