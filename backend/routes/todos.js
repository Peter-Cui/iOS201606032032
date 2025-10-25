const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Todo = require('../models/Todo');
const authMiddleware = require('../middleware/auth');

// 应用认证中间件到所有路由
router.use(authMiddleware);

// 获取所有任务
router.get('/', async (req, res) => {
  try {
    const { status, priority, completed } = req.query;
    const filters = {};

    if (status) filters.status = status;
    if (priority) filters.priority = priority;
    if (completed !== undefined) filters.completed = completed === 'true';

    const todos = await Todo.findByUserId(req.userId, filters);
    res.json({ todos });
  } catch (error) {
    console.error('获取任务错误:', error);
    res.status(500).json({ error: '获取任务失败' });
  }
});

// 搜索任务
router.get('/search', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ error: '请提供搜索关键词' });
    }

    const todos = await Todo.search(req.userId, q);
    res.json({ todos });
  } catch (error) {
    console.error('搜索任务错误:', error);
    res.status(500).json({ error: '搜索失败' });
  }
});

// 获取单个任务
router.get('/:id', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) {
      return res.status(404).json({ error: '任务不存在' });
    }
    if (todo.user_id !== req.userId) {
      return res.status(403).json({ error: '无权访问此任务' });
    }
    res.json({ todo });
  } catch (error) {
    console.error('获取任务错误:', error);
    res.status(500).json({ error: '获取任务失败' });
  }
});

// 创建新任务
router.post('/', [
  body('title').trim().notEmpty().withMessage('任务标题不能为空'),
  body('priority').optional().isIn(['low', 'medium', 'high']).withMessage('优先级必须是 low, medium 或 high')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const todo = await Todo.create(req.userId, req.body);
    res.status(201).json({ message: '任务创建成功', todo });
  } catch (error) {
    console.error('创建任务错误:', error);
    res.status(500).json({ error: '创建任务失败' });
  }
});

// 更新任务
router.put('/:id', async (req, res) => {
  try {
    const todo = await Todo.update(req.params.id, req.userId, req.body);
    res.json({ message: '任务更新成功', todo });
  } catch (error) {
    console.error('更新任务错误:', error);
    if (error.message === '任务不存在或无权限') {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: '更新任务失败' });
  }
});

// 删除任务
router.delete('/:id', async (req, res) => {
  try {
    await Todo.delete(req.params.id, req.userId);
    res.json({ message: '任务删除成功' });
  } catch (error) {
    console.error('删除任务错误:', error);
    if (error.message === '任务不存在或无权限') {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: '删除任务失败' });
  }
});

// 批量更新任务位置（拖拽排序）
router.post('/reorder', async (req, res) => {
  try {
    const { positions } = req.body;
    if (!Array.isArray(positions)) {
      return res.status(400).json({ error: '无效的位置数据' });
    }

    await Todo.updatePositions(req.userId, positions);
    res.json({ message: '任务顺序更新成功' });
  } catch (error) {
    console.error('更新顺序错误:', error);
    res.status(500).json({ error: '更新顺序失败' });
  }
});

module.exports = router;
