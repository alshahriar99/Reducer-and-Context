import React, { useContext, useState } from "react";
import { TaskDispatchContext } from "../context/TasksContext";

const Task = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const dispatch = useContext(TaskDispatchContext);

  let taskContent;

  if (isEditing) {
    taskContent = (
      <>
        <input
          value={task.text}
          onChange={(e) => {
            dispatch({
              type: "changed",
              task: {
                ...task,
                text: e.target.value,
              },
            });
          }}
        />
        <button onClick={() => setIsEditing(false)}>Save</button>
      </>
    );
  } else {
    taskContent = (
      <>
        {task.text}
        <button onClick={() => setIsEditing(true)}>edit</button>
      </>
    );
  }

  return (
    <div>
      <li>
        <label>
          <input
            type="checkbox"
            checked={task.done}
            onChange={(e) => {
              dispatch({
                type: "changed",
                task: {
                  ...task,
                  done: e.target.checked,
                },
              });
            }}
          />
          {taskContent}
          <button
            onClick={() => {
              dispatch({
                type: "deleted",
                id: task.id,
              });
            }}
          >
            delete
          </button>
        </label>
      </li>
    </div>
  );
};

export default Task;
