import { useDraggable } from "@dnd-kit/core";
import styles from "./TaskCard.module.css";

const TaskCard = ({ task, onDelete, onToggleCompleted }) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  });

  const style = {
    transform: transform
      ? `translate(${transform.x}px, ${transform.y}px)`
      : undefined,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`${styles.card} ${task.completed ? styles.completed : ""}`.trim()}
      {...listeners}
      {...attributes}
    >
      <div className={styles.title}>{task.title}</div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.completeButton}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => {
            event.stopPropagation();
            onToggleCompleted(task.id);
          }}
        >
          {task.completed ? "Reabrir" : "Completar"}
        </button>

        <button
          type="button"
          className={styles.deleteButton}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => {
            event.stopPropagation();
            onDelete(task.id);
          }}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
