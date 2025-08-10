import React, { useContext, useState } from "react";
import { TaskContext, TaskDispatchContext } from "../context/TasksContext";
import { getNextId } from "../utils/getNextId";

const AddTask = () => {
  const [text, setText] = useState("");
  const dispatch = useContext(TaskDispatchContext);
  const tasks = useContext(TaskContext);

  const handleChangeText = (e) => {
    setText(e.target.value);
  };

  return (
    <div>
      <input placeholder="add task" value={text} onChange={handleChangeText} />
      <button
        onClick={() => {
          setText('');
          dispatch({
            type: "added",
            text,
            id: getNextId(tasks),
          });
        }}
      >
        Add
      </button>
    </div>
  );
};

export default AddTask;
