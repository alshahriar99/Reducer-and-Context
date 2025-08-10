import { createContext } from "react";
import { useImmerReducer } from "use-immer";
import TaskReducer from "../components/reducer/taskReducer";
import { initialTasks } from "../tasks";

export const TaskContext = createContext(null);
export const TaskDispatchContext = createContext(null);

export default function TasksContextProvider({ children }) {
  const [tasks, dispatch] = useImmerReducer(TaskReducer, initialTasks);
  return (
    <TaskContext.Provider value={tasks}>
      <TaskDispatchContext.Provider value={dispatch}>
        {children}
      </TaskDispatchContext.Provider>
    </TaskContext.Provider>
  );
}
