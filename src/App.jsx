import { TaskProvider } from "./context/TaskContext";
import { ThemeProvider } from "./context/ThemeContext";
import Board from "./views/Board";

function App() {
  return (
    <ThemeProvider>
      <TaskProvider>
        <Board />
      </TaskProvider>
    </ThemeProvider>
  );
}

export default App;