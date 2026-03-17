# 图像背景移除工具

快速、简单、免费的在线图像背景移除工具，基于 Next.js 14 和 Remove.bg API。

## 功能特性

- 🚀 拖拽上传，简单易用
- ⚡ 快速处理，基于 GPU 加速
- 🔒 无需存储，纯内存处理
- 📱 响应式设计，支持移动端
- 🎨 支持批量处理
- 💾 一键下载结果

## 技术栈

- 前端框架: Next.js 14 (App Router)
- 样式: Tailwind CSS
- 部署: Cloudflare Pages
- 后端代理: Cloudflare Workers
- AI 服务: Remove.bg API

## 快速开始

### 1. 获取 API Key

访问 [Remove.bg](https://www.remove.bg/api) 注册账号并获取 API Key。

### 2. 环境配置

创建 `.env.local` 文件：

```env
WORKER_URL=your_cloudflare_worker_url
WORKER_API_TOKEN=your_worker_secret_token
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. 安装依赖

```bash
npm install
```

### 4. 启动开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看结果。

## 部署

### 部署到 Cloudflare Pages

1. 推送代码到 GitHub
2. 在 Cloudflare Dashboard 中连接到 GitHub 仓库
3. 设置环境变量：
   - `WORKER_URL`
   - `WORKER_API_TOKEN`
4. 点击部署

### Cloudflare Worker

在 `worker/` 目录下：

```bash
cd worker
npm install
wrangler deploy
```

设置环境变量：

```bash
wrangler secret put REMOVE_BG_API_KEY
```

## 使用说明

1. 拖拽或点击上传图片（支持 JPG, PNG）
2. 等待处理完成（通常 1-3 秒）
3. 查看原图和处理后的对比
4. 点击下载按钮保存结果

## 注意事项

- 单张图片最大 10MB
- 每天免费处理额度：50 张（Remove.bg 免费版）
- 处理后的图片为 PNG 格式，透明背景

## 开发

### 项目结构

```
├── app/
│   ├── page.tsx              # 首页
│   ├── layout.tsx            # 布局
│   └── api/
│       └── process/
│           └── route.ts      # 处理 API
├── components/
│   └── ImagePreview.tsx      # 图片预览组件
├── worker/
│   └── src/
│       └── index.ts          # Worker 代码
└── public/
    └── favicon.ico
```

### API 接口

**POST /api/process**

上传图片并处理：

```typescript
const formData = new FormData();
formData.append('image', file);

const response = await fetch('/api/process', {
  method: 'POST',
  body: formData,
});

const result = await response.json();
// { success: true, imageData: 'base64_string' }
```

## 许可证

MIT License