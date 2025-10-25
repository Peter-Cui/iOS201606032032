import { useState } from 'react';
import './TodoForm.css';

function TodoForm({ todo, onSubmit, onCancel, title }) {
  const [formData, setFormData] = useState({
    title: todo?.title || '',
    description: todo?.description || '',
    priority: todo?.priority || 'medium',
    tags: todo?.tags ? todo.tags.join(', ') : '',
    due_date: todo?.due_date ? todo.due_date.split('T')[0] : '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const todoData = {
      ...formData,
      tags: formData.tags
        ? formData.tags.split(',').map((tag) => tag.trim()).filter((tag) => tag)
        : [],
      due_date: formData.due_date || null,
    };

    onSubmit(todoData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="todo-form-overlay">
      <div className="todo-form-container">
        <div className="todo-form-header">
          <h2>{title}</h2>
          <button onClick={onCancel} className="btn-close">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="todo-form">
          <div className="form-group">
            <label htmlFor="title">任务标题 *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              autoFocus
              placeholder="输入任务标题..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">任务描述</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              placeholder="输入任务描述（可选）..."
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="priority">优先级</label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                <option value="low">低</option>
                <option value="medium">中</option>
                <option value="high">高</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="due_date">截止日期</label>
              <input
                type="date"
                id="due_date"
                name="due_date"
                value={formData.due_date}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="tags">标签</label>
            <input
              type="text"
              id="tags"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="用逗号分隔，如: 工作, 紧急"
            />
          </div>

          <div className="form-actions">
            <button type="button" onClick={onCancel} className="btn-secondary">
              取消
            </button>
            <button type="submit" className="btn-primary">
              {todo ? '更新' : '创建'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TodoForm;
