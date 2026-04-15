import { useDroppable } from "@dnd-kit/core";
import { useTasks } from "../context/TaskContext";
import styles from "./Calendar.module.css";

export const Calendar = ({ tasks: externalTasks }) => {
  const { tasks: contextTasks } = useTasks();
  const tasks = externalTasks ?? contextTasks;
  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div className={styles.calendar}>
      <h2 className={styles.title}>Calendario</h2>

      <div className={styles.grid}>
        {days.map((day) => (
          <Day key={day} day={day} tasks={tasks} />
        ))}
      </div>
    </div>
  );
};

const Day = ({ day, tasks }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: `day-${day}`,
  });

  return (
    <div
      ref={setNodeRef}
      className={`${styles.day} ${isOver ? styles.dayOver : ""}`.trim()}
    >
      <strong>{day}</strong>

      {tasks
        .filter((task) => task.day === day)
        .map((task) => (
          <div
            key={task.id}
            className={`${styles.task} ${task.completed ? styles.taskCompleted : ""}`.trim()}
          >
            {task.title}
          </div>
        ))}
    </div>
  );
};
