import { useState } from "react";
import { createTask } from "../services/taskService";

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);

  const addTask = (text) => {
    if (!text.trim()) return;
    setTasks([...tasks, createTask(text)]);
  };

  const updateTaskStatus = (id, status) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status } : t));
  };

  return {
    tasks,
    addTask,
    updateTaskStatus
  };
};