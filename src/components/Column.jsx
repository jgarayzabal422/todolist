import { useDroppable } from "@dnd-kit/core";
import TaskCard from "./TaskCard";
import styles from "./Column.module.css";

export const Column = ({
  id,
  title,
  tasks,
  onDeleteTask,
  onToggleTaskCompleted,
}) => {
  const { setNodeRef } = useDroppable({
    id,
  });

  return (
    <div ref={setNodeRef} className={styles.column}>
      <h3 className={styles.title}>{title}</h3>

      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onDelete={onDeleteTask}
          onToggleCompleted={onToggleTaskCompleted}
        />
      ))}
    </div>
  );
};
