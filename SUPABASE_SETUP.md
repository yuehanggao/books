# Supabase 数据库设置指南

## 步骤 1：创建 Supabase 项目

1. 访问 [https://supabase.com](https://supabase.com)
2. 注册/登录账号
3. 点击 "New Project"
4. 填写项目信息：
   - Project Name: book-management-system
   - Database Password: 设置一个强密码（请记住）
   - Region: 选择离你最近的区域
5. 点击 "Create new project"，等待项目创建完成（约 2 分钟）

## 步骤 2：创建数据表

1. 在 Supabase Dashboard 中，点击左侧菜单的 "SQL Editor"
2. 点击 "New query"
3. 复制并执行以下 SQL 代码：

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

4. 点击 "Run" 执行 SQL
5. 确认所有表创建成功

## 步骤 3：配置 Row Level Security (RLS)

1. 在 SQL Editor 中执行以下 SQL：

```sql
-- 启用 RLS
ALTER TABLE books ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- 创建策略：允许所有人读取和写入（适合作业演示）
CREATE POLICY "Allow public read access" ON books FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON books FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update" ON books FOR UPDATE USING (true);
CREATE POLICY "Allow public delete" ON books FOR DELETE USING (true);

CREATE POLICY "Allow public read access" ON categories FOR SELECT USING (true);

CREATE POLICY "Allow public read access" ON reviews FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON reviews FOR INSERT WITH CHECK (true);
```

## 步骤 4：获取 API 密钥

1. 在 Supabase Dashboard 中，点击左侧菜单的 "Settings"（设置图标）
2. 点击 "API"
3. 找到以下信息：
   - **Project URL**：复制这个 URL
   - **anon public** key：复制这个密钥

## 步骤 5：配置环境变量

### 本地开发

1. 在项目根目录创建 `.env` 文件
2. 添加以下内容：

```env
VITE_SUPABASE_URL=你的_Project_URL
VITE_SUPABASE_ANON_KEY=你的_anon_public_key
```

### Netlify 部署

1. 在 Netlify Dashboard 中，进入你的站点
2. 点击 "Site settings"
3. 点击 "Environment variables"
4. 添加以下变量：
   - Key: `VITE_SUPABASE_URL`, Value: 你的 Project URL
   - Key: `VITE_SUPABASE_ANON_KEY`, Value: 你的 anon public key

## 步骤 6：验证设置

1. 在 Supabase Dashboard 中，点击左侧菜单的 "Table Editor"
2. 你应该能看到三个表：
   - `books`
   - `categories`
   - `reviews`
3. 点击 `categories` 表，应该能看到 5 条示例数据

## 截图说明

提交作业时，请截图以下内容：

1. **数据库表截图**：
   - 在 Supabase Dashboard 的 "Table Editor" 中截图，显示三个表的结构
   - 或者使用 "Database" > "Tables" 查看表结构

2. **表数据截图**：
   - 显示每个表的数据示例

3. **API 设置截图**：
   - Settings > API 页面，显示 Project URL 和 API Keys（可以遮挡敏感信息）

## 常见问题

### Q: 执行 SQL 时出现权限错误？
A: 确保你使用的是项目所有者账号，或者有足够的权限。

### Q: 前端无法连接 Supabase？
A: 检查：
1. 环境变量是否正确配置
2. Supabase URL 和 Key 是否正确
3. RLS 策略是否已正确设置

### Q: 如何查看表结构？
A: 在 Table Editor 中点击表名，或使用 SQL：
```sql
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'books';
```




