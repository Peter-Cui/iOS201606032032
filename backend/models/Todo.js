const { db } = require('../database/db');

class Todo {
  // 创建新任务
  static async create(userId, todoData) {
    const { title, description, priority, tags, due_date, position } = todoData;
    const tagsString = tags ? JSON.stringify(tags) : null;

    return new Promise((resolve, reject) => {
      const sql = `
        INSERT INTO todos (user_id, title, description, priority, tags, due_date, position)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `;
      db.run(
        sql,
        [userId, title, description || null, priority || 'medium', tagsString, due_date || null, position || 0],
        function(err) {
          if (err) {
            reject(err);
          } else {
            Todo.findById(this.lastID).then(resolve).catch(reject);
          }
        }
      );
    });
  }

  // 获取用户的所有任务
  static async findByUserId(userId, filters = {}) {
    return new Promise((resolve, reject) => {
      let sql = 'SELECT * FROM todos WHERE user_id = ?';
      const params = [userId];

      // 应用过滤器
      if (filters.status) {
        sql += ' AND status = ?';
        params.push(filters.status);
      }
      if (filters.priority) {
        sql += ' AND priority = ?';
        params.push(filters.priority);
      }
      if (filters.completed !== undefined) {
        sql += ' AND completed = ?';
        params.push(filters.completed ? 1 : 0);
      }

      sql += ' ORDER BY position ASC, created_at DESC';

      db.all(sql, params, (err, rows) => {
        if (err) {
          reject(err);
        } else {
          // 解析 tags JSON
          const todos = rows.map(row => ({
            ...row,
            tags: row.tags ? JSON.parse(row.tags) : [],
            completed: Boolean(row.completed)
          }));
          resolve(todos);
        }
      });
    });
  }

  // 通过 ID 查找任务
  static async findById(id) {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM todos WHERE id = ?';
      db.get(sql, [id], (err, row) => {
        if (err) {
          reject(err);
        } else if (row) {
          resolve({
            ...row,
            tags: row.tags ? JSON.parse(row.tags) : [],
            completed: Boolean(row.completed)
          });
        } else {
          resolve(null);
        }
      });
    });
  }

  // 更新任务
  static async update(id, userId, updates) {
    const allowedFields = ['title', 'description', 'priority', 'status', 'tags', 'due_date', 'completed', 'position'];
    const fields = [];
    const values = [];

    Object.keys(updates).forEach(key => {
      if (allowedFields.includes(key)) {
        fields.push(`${key} = ?`);
        values.push(key === 'tags' ? JSON.stringify(updates[key]) : updates[key]);
      }
    });

    if (fields.length === 0) {
      throw new Error('没有可更新的字段');
    }

    fields.push('updated_at = CURRENT_TIMESTAMP');
    values.push(id, userId);

    return new Promise((resolve, reject) => {
      const sql = `UPDATE todos SET ${fields.join(', ')} WHERE id = ? AND user_id = ?`;
      db.run(sql, values, function(err) {
        if (err) {
          reject(err);
        } else if (this.changes === 0) {
          reject(new Error('任务不存在或无权限'));
        } else {
          Todo.findById(id).then(resolve).catch(reject);
        }
      });
    });
  }

  // 删除任务
  static async delete(id, userId) {
    return new Promise((resolve, reject) => {
      const sql = 'DELETE FROM todos WHERE id = ? AND user_id = ?';
      db.run(sql, [id, userId], function(err) {
        if (err) {
          reject(err);
        } else if (this.changes === 0) {
          reject(new Error('任务不存在或无权限'));
        } else {
          resolve({ deleted: true, id });
        }
      });
    });
  }

  // 搜索任务
  static async search(userId, keyword) {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT * FROM todos
        WHERE user_id = ? AND (title LIKE ? OR description LIKE ?)
        ORDER BY created_at DESC
      `;
      const searchTerm = `%${keyword}%`;
      db.all(sql, [userId, searchTerm, searchTerm], (err, rows) => {
        if (err) {
          reject(err);
        } else {
          const todos = rows.map(row => ({
            ...row,
            tags: row.tags ? JSON.parse(row.tags) : [],
            completed: Boolean(row.completed)
          }));
          resolve(todos);
        }
      });
    });
  }

  // 批量更新位置（用于拖拽排序）
  static async updatePositions(userId, positions) {
    return new Promise((resolve, reject) => {
      db.serialize(() => {
        db.run('BEGIN TRANSACTION');

        const stmt = db.prepare('UPDATE todos SET position = ? WHERE id = ? AND user_id = ?');

        positions.forEach(({ id, position }) => {
          stmt.run([position, id, userId]);
        });

        stmt.finalize((err) => {
          if (err) {
            db.run('ROLLBACK');
            reject(err);
          } else {
            db.run('COMMIT', (err) => {
              if (err) reject(err);
              else resolve({ updated: true });
            });
          }
        });
      });
    });
  }
}

module.exports = Todo;
