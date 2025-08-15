import { useState } from 'react';
import './TaskForm.css';

function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    onAdd({
      title,
      priority
    });
    
    setTitle('');
    setPriority('medium');
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <div className="form-group">
        <label>Title</label>
        <input
          type="text"
          placeholder="e.g. Study React"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="task-input"
        />
      </div>
      
      <div className="form-group">
        <label>Priority</label>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="priority-select"
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>
      
      <button type="submit" className="add-btn">
        Add
      </button>
    </form>
  );
}

export default TaskForm;