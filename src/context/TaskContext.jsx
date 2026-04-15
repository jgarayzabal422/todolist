import { createContext, useContext, useEffect, useState } from "react";

const noop = () => {};
const defaultTaskContext = {
  tasks: [],
  addTask: noop,
  deleteTask: noop,
  toggleTaskCompleted: noop,
  moveTask: noop,
  assignDay: noop,
};

const TaskContext = createContext(defaultTaskContext);
const TASKS_STORAGE_KEY = "todo-tasks";

const getInitialTasks = () => {
  if (typeof window === "undefined") return [];

  const stored = localStorage.getItem(TASKS_STORAGE_KEY);

  if (!stored) return [];

  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(getInitialTasks);

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (title) => {
    const cleanTitle = title.trim();
    if (!cleanTitle) return;

    const newTask = {
      id: Date.now().toString(),
      title: cleanTitle,
      status: "pendiente",
      completed: false,
      day: null,
      month: null,
      year: null,
    };

    setTasks((prev) => [...prev, newTask]);
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const toggleTaskCompleted = (id) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;

        const completed = !task.completed;

        return {
          ...task,
          completed,
          status: completed ? "finalizado" : "pendiente",
        };
      })
    );
  };

  const moveTask = (id, status) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;

        return {
          ...task,
          status,
          completed: status === "finalizado",
        };
      })
    );
  };

  const assignDay = (id, date) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              day: date.day,
              month: date.month,
              year: date.year,
            }
          : task
      )
    );
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        deleteTask,
        toggleTaskCompleted,
        moveTask,
        assignDay,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);
