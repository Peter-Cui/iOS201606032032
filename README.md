# Todo 管理系统

一个功能完整、用户体验优秀的现代化 Todo 管理应用，支持用户认证、任务管理、优先级设置、标签分类等功能。

## 技术栈

### 后端
- **Node.js** + **Express** - 轻量高效的后端框架
- **SQLite** - 轻量级数据库，无需额外配置
- **JWT** - 安全的用户认证
- **bcrypt** - 密码加密

### 前端
- **React 18** - 现代化组件开发
- **Vite** - 快速的构建工具
- **React Router** - 路由管理
- **Axios** - API 请求
- **CSS3** - 现代化响应式样式

## 功能特性

### 用户功能
- ✅ 用户注册/登录系统
- ✅ JWT Token 认证
- ✅ 安全的密码加密

### Todo 功能
- ✅ 创建、编辑、删除任务
- ✅ 标记任务完成/未完成
- ✅ 任务优先级设置（高/中/低）
- ✅ 任务标签分类
- ✅ 截止日期设置
- ✅ 搜索任务
- ✅ 按状态和优先级筛选

### 用户体验
- ✅ 响应式设计（支持手机/平板/桌面）
- ✅ 优雅的动画效果
- ✅ 直观的操作界面
- ✅ 实时数据更新
- ✅ 表单验证
- ✅ 错误提示

## 快速开始

### 1. 启动后端服务器

```bash
cd backend
npm install
npm start
```

后端服务器将在 `http://localhost:3000` 运行

### 2. 启动前端服务器

```bash
cd frontend
npm install
npm run dev
```

前端服务器将在 `http://localhost:5173` 运行

### 3. 访问应用

在浏览器中打开 `http://localhost:5173`

## API 接口文档

### 认证接口

#### 注册
```
POST /api/auth/register
Body: { username, email, password }
```

#### 登录
```
POST /api/auth/login
Body: { username, password }
```

#### 验证令牌
```
GET /api/auth/verify
Headers: Authorization: Bearer <token>
```

### Todo 接口

#### 获取所有任务
```
GET /api/todos
Headers: Authorization: Bearer <token>
Query: ?status=all&priority=all
```

#### 创建任务
```
POST /api/todos
Headers: Authorization: Bearer <token>
Body: { title, description, priority, tags, due_date }
```

#### 更新任务
```
PUT /api/todos/:id
Headers: Authorization: Bearer <token>
Body: { title, description, priority, tags, due_date, completed }
```

#### 删除任务
```
DELETE /api/todos/:id
Headers: Authorization: Bearer <token>
```

#### 搜索任务
```
GET /api/todos/search?q=keyword
Headers: Authorization: Bearer <token>
```

## 项目结构

```
.
├── backend/                 # 后端代码
│   ├── database/           # 数据库相关
│   │   └── db.js          # 数据库连接和初始化
│   ├── models/            # 数据模型
│   │   ├── User.js       # 用户模型
│   │   └── Todo.js       # Todo 模型
│   ├── routes/            # 路由
│   │   ├── auth.js       # 认证路由
│   │   └── todos.js      # Todo 路由
│   ├── middleware/        # 中间件
│   │   └── auth.js       # JWT 认证中间件
│   ├── server.js         # 服务器入口
│   └── package.json      # 后端依赖
│
└── frontend/               # 前端代码
    ├── src/
    │   ├── components/    # React 组件
    │   │   ├── TodoItem.jsx
    │   │   ├── TodoForm.jsx
    │   │   └── FilterBar.jsx
    │   ├── pages/         # 页面组件
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   └── Home.jsx
    │   ├── context/       # React Context
    │   │   └── AuthContext.jsx
    │   ├── services/      # API 服务
    │   │   └── api.js
    │   ├── App.jsx        # 主应用组件
    │   └── main.jsx       # 入口文件
    └── package.json       # 前端依赖
```

## 环境变量

### 后端 (.env)
```
PORT=3000
JWT_SECRET=your-secret-key
NODE_ENV=development
DB_PATH=./database.sqlite
```

## 开发说明

### 后端开发
- 使用 `npm run dev` 启动 nodemon 自动重载
- 数据库文件位于 `backend/database.sqlite`
- 日志会在控制台显示所有请求

### 前端开发
- 修改代码后会自动热重载
- API 请求会自动添加 JWT Token
- 使用 React DevTools 进行调试

## 生产部署

### 后端
```bash
cd backend
npm install --production
NODE_ENV=production npm start
```

### 前端
```bash
cd frontend
npm run build
# 将 dist/ 目录部署到静态文件服务器
```

## 安全注意事项

1. 修改 JWT_SECRET 为强随机字符串
2. 使用 HTTPS 在生产环境
3. 设置合适的 CORS 策略
4. 定期更新依赖包
5. 不要将 .env 文件提交到版本控制

## 未来改进

- [ ] 添加任务拖拽排序
- [ ] 支持任务共享和协作
- [ ] 添加邮件提醒功能
- [ ] 支持文件附件
- [ ] 添加数据导出功能
- [ ] 深色模式支持
- [ ] 离线模式支持

## 许可证

MIT License

## 作者

AI Assistant

---

**享受高效的任务管理！**
