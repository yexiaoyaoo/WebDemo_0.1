# 🎬 媒体平台 - 全栈项目

一个集成视频分享（类似Bilibili）、音乐播放（类似网易云音乐）和实时聊天功能的全栈媒体平台。

## ✨ 功能特性

### 🎥 视频功能
- 视频列表展示
- 视频播放器
- 点赞和播放量统计
- 视频上传（通过API）

### 🎵 音乐功能
- 音乐列表展示
- 底部固定音乐播放器
- 播放控制（播放/暂停）
- 点赞和播放量统计

### 💬 聊天室
- WebSocket实时通信
- 聊天历史记录
- 在线用户状态
- 多用户聊天

### 👤 用户系统
- 用户注册/登录
- JWT身份认证
- 用户角色（管理员/普通用户）
- 个人资料展示

## 🛠️ 技术栈

### 后端
- **运行时**: Node.js 20+
- **框架**: Express.js + TypeScript
- **数据库**: MongoDB
- **认证**: JWT + bcrypt
- **实时通信**: Socket.io
- **ODM**: Mongoose

### 前端
- **框架**: React 18 + TypeScript
- **构建工具**: Vite 7
- **HTTP客户端**: Axios
- **实时通信**: Socket.io-client
- **样式**: CSS (现代化暗色主题)

## 📦 安装和启动

### 前置要求
- Node.js 20.12+ (推荐 20.19+)
- MongoDB 6.0+
- npm 或 yarn

### 1. 克隆项目
```bash
cd WebDemo_0.1
```

### 2. 安装MongoDB并启动
确保MongoDB服务正在运行在默认端口 27017。

Windows用户可以：
```bash
# 下载并安装MongoDB Community Edition
# 启动MongoDB服务
mongod
```

### 3. 安装后端依赖
```bash
cd backend
npm install
```

### 4. 初始化数据库
```bash
# 创建测试用户和示例数据
npm run seed
```

这将创建以下测试账号：
- **管理员**: admin@mediademo.com / Admin@123
- **用户1**: user1@mediademo.com / User@123
- **用户2**: user2@mediademo.com / User@123
- **创作者**: creator@mediademo.com / Creator@123

### 5. 启动后端服务器
```bash
npm run dev
```

后端将运行在 `http://localhost:5000`

### 6. 安装前端依赖
打开新终端窗口：
```bash
cd frontend
npm install
```

### 7. 启动前端开发服务器
```bash
npm run dev
```

前端将运行在 `http://localhost:5173`

### 8. 访问应用
打开浏览器访问 `http://localhost:5173`

## 🎮 使用指南

1. **登录**: 使用测试账号登录（见上方账号列表）

2. **浏览视频**: 
   - 点击导航栏的"📺 视频"
   - 浏览视频列表
   - 点击视频卡片播放
   - 点赞视频

3. **播放音乐**:
   - 点击导航栏的"🎵 音乐"
   - 浏览音乐列表
   - 点击播放按钮
   - 使用底部播放器控制

4. **聊天室**:
   - 点击导航栏的"💬 聊天"
   - 发送消息
   - 实时查看其他用户消息

## 📁 项目结构

```
WebDemo_0.1/
├── backend/                    # 后端项目
│   ├── src/
│   │   ├── models/            # 数据模型
│   │   ├── routes/            # API路由
│   │   ├── controllers/       # 控制器
│   │   ├── middleware/        # 中间件
│   │   ├── config/            # 配置文件
│   │   ├── utils/             # 工具函数
│   │   └── server.ts          # 服务器入口
│   ├── uploads/               # 上传文件存储
│   └── package.json
│
├── frontend/                   # 前端项目
│   ├── src/
│   │   ├── components/        # React组件
│   │   ├── pages/             # 页面组件
│   │   ├── contexts/          # Context API
│   │   ├── services/          # API服务
│   │   ├── types/             # TypeScript类型
│   │   ├── App.tsx            # 主应用
│   │   └── index.css          # 样式文件
│   └── package.json
│
└── README.md
```

## 🔌 API端点

### 认证
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `GET /api/auth/me` - 获取当前用户

### 视频
- `GET /api/videos` - 获取所有视频
- `GET /api/videos/:id` - 获取单个视频
- `POST /api/videos` - 创建视频
- `POST /api/videos/:id/like` - 点赞视频
- `POST /api/videos/:id/view` - 记录播放

### 音乐
- `GET /api/music` - 获取所有音乐
- `GET /api/music/:id` - 获取单个音乐
- `POST /api/music` - 创建音乐
- `POST /api/music/:id/like` - 点赞音乐
- `POST /api/music/:id/play` - 记录播放

### 聊天
- `GET /api/chat/history/:room` - 获取聊天历史
- WebSocket事件: `join`, `send-message`, `receive-message`

## 🎨 设计特点

- **现代化暗色主题**: 深色背景，蓝粉渐变强调色
- **卡片式设计**: 悬停效果和阴影
- **响应式布局**: 适配不同屏幕尺寸
- **动画效果**: 平滑过渡和交互反馈
- **直观的图标**: 使用Emoji提升可读性

## 🚀 生产部署建议

1. **环境变量**: 修改`.env`文件中的JWT密钥和数据库连接
2. **构建前端**: `cd frontend && npm run build`
3. **构建后端**: `cd backend && npm run build`
4. **使用PM2**: 管理Node.js进程
5. **Nginx反向代理**: 配置前端和API路由
6. **MongoDB Atlas**: 使用云数据库服务
7. **CDN**: 托管静态资源和媒体文件

## 📝 开发脚本

### 后端
```bash
npm run dev      # 开发模式（nodemon + ts-node）
npm run build    # 构建TypeScript
npm start        # 生产模式
npm run seed     # 初始化数据库
```

### 前端
```bash
npm run dev      # 开发服务器
npm run build    # 生产构建
npm run preview  # 预览生产构建
```

## ⚠️ 注意事项

1. **Node版本**: Vite 7需要Node.js 20.19+或22.12+，当前使用20.12.2会有警告但能运行
2. **MongoDB连接**: 确保MongoDB服务正在运行
3. **端口占用**: 后端5000，前端5173，确保端口未被占用
4. **CORS**: 后端已配置允许所有源，生产环境需限制
5. **文件上传**: 当前使用本地存储，生产环境建议用云存储

## 🔒 安全性

- 密码使用bcrypt加密
- JWT token身份验证
- 环境变量保护敏感信息
- 输入验证和清理
- HTTPS（生产环境）

## 📄 许可证

ISC

## 👥 贡献

欢迎提交Issue和Pull Request！

---

**享受你的媒体平台！** 🎉
