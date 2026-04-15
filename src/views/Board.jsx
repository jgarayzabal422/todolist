import { useMemo, useState } from "react";
import { DndContext } from "@dnd-kit/core";
import { useTasks } from "../context/TaskContext";
import { useTheme } from "../hooks/useTheme";
import { Column } from "../components/Column";
import { Calendar } from "../components/Calendar";
import styles from "./Board.module.css";

const COLUMNS = ["pendiente", "proceso", "finalizado"];

const FILTERS = [
  { id: "todas", label: "Todas" },
  { id: "completadas", label: "Completadas" },
  { id: "pendientes", label: "Pendientes" },
];

const Board = () => {
  const { tasks, addTask, moveTask, assignDay, deleteTask, toggleTaskCompleted } = useTasks();
  const { theme, toggleTheme } = useTheme();
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("todas");

  const handleAdd = () => {
    if (!input.trim()) return;
    addTask(input);
    setInput("");
  };

  const counts = useMemo(() => {
    const completed = tasks.filter((task) => task.completed).length;
    const total = tasks.length;

    return {
      total,
      completed,
      pending: total - completed,
    };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    if (filter === "completadas") {
      return tasks.filter((task) => task.completed);
    }

    if (filter === "pendientes") {
      return tasks.filter((task) => !task.completed);
    }

    return tasks;
  }, [tasks, filter]);

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over || !over.id) return;

    const overId = over.id;

    if (COLUMNS.includes(overId)) {
      moveTask(active.id, overId);
      return;
    }

    if (typeof overId === "string" && overId.startsWith("day-")) {
      const day = Number(overId.replace("day-", ""));

      if (!isNaN(day)) {
        assignDay(active.id, {
          day,
          month: null,
          year: null,
        });
      }
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Mis tareas</h1>
        <button className={styles.themeToggle} onClick={toggleTheme} type="button">
          {theme === "light" ? "Modo oscuro" : "Modo claro"}
        </button>
      </header>

      <div className={styles.inputArea}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribi tu tarea..."
        />
        <button onClick={handleAdd}>Agregar</button>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.filters}>
          {FILTERS.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`${styles.filterButton} ${filter === option.id ? styles.filterActive : ""}`.trim()}
              onClick={() => setFilter(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className={styles.stats}>
          <span>Totales: {counts.total}</span>
          <span>Completadas: {counts.completed}</span>
          <span>Pendientes: {counts.pending}</span>
        </div>
      </div>

      <DndContext onDragEnd={handleDragEnd}>
        <div className={styles.columns}>
          {COLUMNS.map((col) => (
            <Column
              key={col}
              id={col}
              title={col}
              tasks={filteredTasks.filter((task) => task.status === col)}
              onDeleteTask={deleteTask}
              onToggleTaskCompleted={toggleTaskCompleted}
            />
          ))}
        </div>

        <Calendar tasks={filteredTasks} />
      </DndContext>
    </div>
  );
};

export default Board;
