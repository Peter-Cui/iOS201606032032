import './FilterBar.css';

function FilterBar({ filter, setFilter }) {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <input
          type="text"
          placeholder="搜索任务..."
          value={filter.search}
          onChange={(e) => setFilter({ ...filter, search: e.target.value })}
          className="search-input"
        />
      </div>

      <div className="filter-group">
        <label>状态:</label>
        <select
          value={filter.status}
          onChange={(e) => setFilter({ ...filter, status: e.target.value })}
        >
          <option value="all">全部</option>
          <option value="pending">进行中</option>
          <option value="completed">已完成</option>
        </select>
      </div>

      <div className="filter-group">
        <label>优先级:</label>
        <select
          value={filter.priority}
          onChange={(e) => setFilter({ ...filter, priority: e.target.value })}
        >
          <option value="all">全部</option>
          <option value="high">高</option>
          <option value="medium">中</option>
          <option value="low">低</option>
        </select>
      </div>
    </div>
  );
}

export default FilterBar;
