import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { todoAPI } from '../services/api';
import TodoItem from '../components/TodoItem';
import TodoForm from '../components/TodoForm';
import FilterBar from '../components/FilterBar';
import './Home.css';

function Home() {
  const [todos, setTodos] = useState([]);
  const [filteredTodos, setFilteredTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [filter, setFilter] = useState({ status: 'all', priority: 'all', search: '' });
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else {
      fetchTodos();
    }
  }, [user, navigate]);

  useEffect(() => {
    applyFilters();
  }, [todos, filter]);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await todoAPI.getAll();
      setTodos(response.data.todos);
    } catch (error) {
      console.error('获取任务失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...todos];

    // 搜索过滤
    if (filter.search) {
      filtered = filtered.filter(
        (todo) =>
          todo.title.toLowerCase().includes(filter.search.toLowerCase()) ||
          (todo.description && todo.description.toLowerCase().includes(filter.search.toLowerCase()))
      );
    }

    // 完成状态过滤
    if (filter.status === 'completed') {
      filtered = filtered.filter((todo) => todo.completed);
    } else if (filter.status === 'pending') {
      filtered = filtered.filter((todo) => !todo.completed);
    }

    // 优先级过滤
    if (filter.priority !== 'all') {
      filtered = filtered.filter((todo) => todo.priority === filter.priority);
    }

    setFilteredTodos(filtered);
  };

  const handleCreateTodo = async (todoData) => {
    try {
      await todoAPI.create(todoData);
      await fetchTodos();
      setShowForm(false);
    } catch (error) {
      console.error('创建任务失败:', error);
      alert('创建任务失败：' + (error.response?.data?.error || '未知错误'));
    }
  };

  const handleUpdateTodo = async (id, updates) => {
    try {
      await todoAPI.update(id, updates);
      await fetchTodos();
      setEditingTodo(null);
    } catch (error) {
      console.error('更新任务失败:', error);
      alert('更新任务失败：' + (error.response?.data?.error || '未知错误'));
    }
  };

  const handleDeleteTodo = async (id) => {
    if (!window.confirm('确定要删除这个任务吗？')) {
      return;
    }

    try {
      await todoAPI.delete(id);
      await fetchTodos();
    } catch (error) {
      console.error('删除任务失败:', error);
      alert('删除任务失败：' + (error.response?.data?.error || '未知错误'));
    }
  };

  const handleToggleComplete = async (todo) => {
    try {
      await todoAPI.update(todo.id, { completed: !todo.completed });
      await fetchTodos();
    } catch (error) {
      console.error('更新任务状态失败:', error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>加载中...</p>
      </div>
    );
  }

  return (
    <div className="home-container">
      <header className="app-header">
        <div className="header-content">
          <h1>我的任务</h1>
          <div className="header-actions">
            <span className="user-info">你好，{user?.username}</span>
            <button onClick={handleLogout} className="btn-secondary">
              退出登录
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="content-wrapper">
          <div className="action-bar">
            <button onClick={() => setShowForm(true)} className="btn-primary btn-add">
              + 新建任务
            </button>
            <div className="stats">
              <span>总计: {todos.length}</span>
              <span>已完成: {todos.filter((t) => t.completed).length}</span>
              <span>进行中: {todos.filter((t) => !t.completed).length}</span>
            </div>
          </div>

          <FilterBar filter={filter} setFilter={setFilter} />

          {showForm && (
            <TodoForm
              onSubmit={handleCreateTodo}
              onCancel={() => setShowForm(false)}
              title="创建新任务"
            />
          )}

          <div className="todos-container">
            {filteredTodos.length === 0 ? (
              <div className="empty-state">
                <p>{filter.search || filter.status !== 'all' || filter.priority !== 'all'
                    ? '没有找到匹配的任务'
                    : '还没有任务，点击上面的按钮创建一个吧！'}</p>
              </div>
            ) : (
              filteredTodos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggleComplete={handleToggleComplete}
                  onUpdate={handleUpdateTodo}
                  onDelete={handleDeleteTodo}
                />
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Home;
