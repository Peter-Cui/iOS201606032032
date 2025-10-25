import { useState } from 'react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import TodoForm from './TodoForm';
import './TodoItem.css';

function TodoItem({ todo, onToggleComplete, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);

  const priorityColors = {
    high: '#ef4444',
    medium: '#f59e0b',
    low: '#10b981',
  };

  const priorityLabels = {
    high: '高',
    medium: '中',
    low: '低',
  };

  const handleUpdate = async (updates) => {
    await onUpdate(todo.id, updates);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <TodoForm
        todo={todo}
        onSubmit={handleUpdate}
        onCancel={() => setIsEditing(false)}
        title="编辑任务"
      />
    );
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-checkbox">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggleComplete(todo)}
        />
      </div>

      <div className="todo-content">
        <div className="todo-header">
          <h3 className="todo-title">{todo.title}</h3>
          <span
            className="todo-priority"
            style={{ backgroundColor: priorityColors[todo.priority] }}
          >
            {priorityLabels[todo.priority]}优先级
          </span>
        </div>

        {todo.description && <p className="todo-description">{todo.description}</p>}

        <div className="todo-meta">
          {todo.tags && todo.tags.length > 0 && (
            <div className="todo-tags">
              {todo.tags.map((tag, index) => (
                <span key={index} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {todo.due_date && (
            <div className="todo-due-date">
              截止: {format(new Date(todo.due_date), 'yyyy-MM-dd')}
            </div>
          )}
        </div>
      </div>

      <div className="todo-actions">
        <button onClick={() => setIsEditing(true)} className="btn-icon" title="编辑">
          ✏️
        </button>
        <button onClick={() => onDelete(todo.id)} className="btn-icon" title="删除">
          🗑️
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
