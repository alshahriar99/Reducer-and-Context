import AddTask from "./components/AddTask";
import TaskLIst from "./components/TaskLIst";

import TasksContextProvider from "./context/TasksContext";

function App() {
  return (
    <TasksContextProvider>
      <h1>Prague itinerary</h1>

      <AddTask />
      <TaskLIst />
    </TasksContextProvider>
  );
}

export default App;
