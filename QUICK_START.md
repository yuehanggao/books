# 快速开始指南

## 📋 前置要求

- Node.js 16+ 和 npm
- Supabase 账号（免费）
- Netlify 账号（免费）
- Git（可选，用于部署）

## 🚀 5 分钟快速启动

### 步骤 1：安装依赖

```bash
npm install
```

### 步骤 2：设置 Supabase

1. 访问 [supabase.com](https://supabase.com) 创建项目
2. 在 SQL Editor 中执行 `SUPABASE_SETUP.md` 中的 SQL 代码
3. 在 Settings > API 中获取 Project URL 和 anon key

### 步骤 3：配置环境变量

创建 `.env` 文件：

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 步骤 4：运行项目

```bash
npm run dev
```

访问 http://localhost:5173

### 步骤 5：部署到 Netlify

1. 将代码推送到 GitHub
2. 在 Netlify 中连接 GitHub 仓库
3. 设置环境变量（同步骤 3）
4. 部署！

## 📸 提交作业所需截图

1. **Netlify 部署链接**：复制 Netlify 提供的网站 URL
2. **数据库表截图**：在 Supabase Table Editor 中截图三个表
3. **运行效果截图**：截取网站首页、添加页面、详情页面的效果

## ✅ 检查清单

- [ ] 已创建 Supabase 项目
- [ ] 已创建 3 张数据表（books, categories, reviews）
- [ ] 已配置 RLS 策略
- [ ] 已设置环境变量
- [ ] 本地运行成功
- [ ] 已部署到 Netlify
- [ ] 已准备所有截图

## 🆘 遇到问题？

查看 `README.md` 和 `SUPABASE_SETUP.md` 获取详细说明。




