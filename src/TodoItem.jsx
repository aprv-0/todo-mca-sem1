import { useState } from 'react';

function TodoItem(props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(props.task.text);

  const saveEdit = () => {
    const text = editText.trim();
    if (!text) return;
    props.onUpdate(props.task.id, text);
    setIsEditing(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') saveEdit();
    if (event.key === 'Escape') {
      setEditText(props.task.text);
      setIsEditing(false);
    }
  };

  return (
    <article className={`todo-item ${props.task.completed ? 'completed' : ''}`}>
      <button
        className="check-button"
        type="button"
        onClick={() => props.onToggle(props.task.id)}
        aria-label={props.task.completed ? 'Mark as active' : 'Mark as complete'}
        aria-pressed={props.task.completed}
      >
        {props.task.completed && <span>✓</span>}
      </button>

      {isEditing ? (
        <input
          className="edit-input"
          type="text"
          value={editText}
          onChange={(event) => setEditText(event.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <button
          className="task-text"
          type="button"
          onClick={() => props.onToggle(props.task.id)}
        >
          {props.task.text}
        </button>
      )}

      <div className="item-actions">
        <select
          className={`priority-badge priority-${props.task.priority.toLowerCase()}`}
          value={props.task.priority}
          onChange={(event) => props.onPriorityChange(props.task.id, event.target.value)}
          aria-label="Priority"
        >
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        {isEditing ? (
          <button className="icon-button save-button" type="button" onClick={saveEdit} title="Save">✓</button>
        ) : (
          <button className="icon-button" type="button" onClick={() => setIsEditing(true)} title="Edit" aria-label="Edit task">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l11-11-4-4L4 16v4Zm10-13 4 4" /></svg>
          </button>
        )}
        <button className="icon-button delete-button" type="button" onClick={() => props.onDelete(props.task.id)} title="Delete" aria-label="Delete task">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14M10 10v6m4-6v6" /></svg>
        </button>
      </div>
    </article>
  );
}

export default TodoItem;
