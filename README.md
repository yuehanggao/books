# 图书管理系统

一个基于 React + Supabase + Netlify 的现代化图书管理系统。

## 功能特性

- 📚 **图书管理**：添加、查看、编辑、删除图书
- 🏷️ **分类管理**：为图书添加分类标签
- 💬 **评论系统**：为图书添加评论和评分
- 🎨 **现代化UI**：美观的渐变设计和响应式布局
- ⚡ **快速响应**：基于 Vite 的快速开发体验

## 技术栈

- **前端框架**：React 18
- **构建工具**：Vite
- **路由**：React Router
- **后端服务**：Supabase
- **部署平台**：Netlify

## 项目结构

```
├── src/
│   ├── pages/          # 页面组件
│   │   ├── Home.jsx    # 首页（图书列表）
│   │   ├── AddBook.jsx # 添加图书页面
│   │   └── BookDetail.jsx # 图书详情页面
│   ├── lib/
│   │   └── supabase.js # Supabase 客户端配置
│   ├── App.jsx         # 主应用组件
│   └── main.jsx        # 入口文件
├── package.json
├── vite.config.js
└── netlify.toml        # Netlify 部署配置
```

## 数据库设计

### 1. books（图书表）
- `id` (uuid, primary key)
- `title` (text, not null) - 书名
- `author` (text, not null) - 作者
- `description` (text) - 简介
- `isbn` (text) - ISBN号
- `cover_url` (text) - 封面图片URL
- `category_id` (uuid, foreign key -> categories.id) - 分类ID
- `created_at` (timestamp) - 创建时间
- `updated_at` (timestamp) - 更新时间

### 2. categories（分类表）
- `id` (uuid, primary key)
- `name` (text, not null) - 分类名称
- `description` (text) - 分类描述
- `created_at` (timestamp) - 创建时间

### 3. reviews（评论表）
- `id` (uuid, primary key)
- `book_id` (uuid, foreign key -> books.id) - 图书ID
- `reviewer_name` (text, not null) - 评论者姓名
- `rating` (integer, 1-5) - 评分
- `comment` (text, not null) - 评论内容
- `created_at` (timestamp) - 创建时间

## 安装和运行

### 1. 克隆项目

```bash
git clone <repository-url>
cd book-management-system
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置 Supabase

1. 在 [Supabase](https://supabase.com) 创建新项目
2. 在 Supabase SQL Editor 中执行以下 SQL 创建表：

```sql
-- 创建分类表
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建图书表
CREATE TABLE books (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  description TEXT,
  isbn TEXT,
  cover_url TEXT,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建评论表
CREATE TABLE reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  book_id UUID NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  reviewer_name TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建更新时间触发器
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_books_updated_at BEFORE UPDATE ON books
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 插入示例分类数据
INSERT INTO categories (name, description) VALUES
('小说', '各类小说作品'),
('科技', '科学技术类图书'),
('历史', '历史类图书'),
('艺术', '艺术类图书'),
('教育', '教育类图书');
```

3. 在 Supabase Dashboard 的 Settings > API 中获取：
   - Project URL
   - anon/public key

4. 创建 `.env` 文件（参考 `.env.example`）：

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. 运行开发服务器

```bash
npm run dev
```

访问 http://localhost:5173

### 5. 构建生产版本

```bash
npm run build
```

## 部署到 Netlify

### 方法一：通过 Netlify Dashboard

1. 将代码推送到 GitHub/GitLab/Bitbucket
2. 登录 [Netlify](https://netlify.com)
3. 点击 "New site from Git"
4. 选择你的代码仓库
5. 配置构建设置：
   - Build command: `npm run build`
   - Publish directory: `dist`
6. 在 Environment variables 中添加：
   - `VITE_SUPABASE_URL` = 你的 Supabase URL
   - `VITE_SUPABASE_ANON_KEY` = 你的 Supabase anon key
7. 点击 "Deploy site"

### 方法二：通过 Netlify CLI

```bash
# 安装 Netlify CLI
npm install -g netlify-cli

# 登录
netlify login

# 部署
netlify deploy --prod
```

## 页面说明

### 1. 首页（/）
- 显示所有图书列表
- 支持按分类筛选
- 可以查看图书详情或删除图书

### 2. 添加图书页面（/add）
- 表单添加新图书
- 包含书名、作者、分类、ISBN、封面URL、简介等字段

### 3. 图书详情页面（/book/:id）
- 显示图书完整信息
- 可以编辑图书信息
- 可以删除图书
- 可以查看和添加评论

## 注意事项

1. **环境变量**：确保在 Netlify 中正确配置了 Supabase 的环境变量
2. **数据库权限**：确保 Supabase 表的 RLS（Row Level Security）策略允许匿名访问，或配置适当的策略
3. **CORS**：Supabase 默认已配置 CORS，无需额外设置

## 数据库权限设置（RLS）

如果启用了 Row Level Security，需要添加以下策略：

```sql
-- 允许所有人读取
ALTER TABLE books ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access" ON books FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON books FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update" ON books FOR UPDATE USING (true);
CREATE POLICY "Allow public delete" ON books FOR DELETE USING (true);

CREATE POLICY "Allow public read access" ON categories FOR SELECT USING (true);

CREATE POLICY "Allow public read access" ON reviews FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON reviews FOR INSERT WITH CHECK (true);
```

## 提交要求

- ✅ Netlify 部署链接
- ✅ Supabase 数据库表截图
- ✅ 程序运行效果截图

## 许可证

MIT License




