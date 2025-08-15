import './TaskItem.css';

function TaskItem({ task, onDelete, onToggleComplete }) {
  return (
    <div className={`task-item ${task.priority} ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete(task.id)}
          className="task-checkbox"
        />
        <span className="task-title">{task.title}</span>
        <span className={`priority-label ${task.priority}`}>
          {task.priority}
        </span>
      </div>
      <button 
        className="delete-btn"
        onClick={() => onDelete(task.id)}
      >
        ×
      </button>
    </div>
  );
}

export default TaskItem;