# Next.js SSG 演示项目

这是一个使用 Next.js 静态站点生成（SSG）技术构建的演示项目，展示了如何创建高性能、SEO友好的静态网站。

## 🚀 功能特性

- **静态站点生成 (SSG)** - 在构建时预渲染所有页面
- **动态路由** - 支持参数化路由 `/blog/[id]`
- **TypeScript** - 类型安全的开发体验
- **Tailwind CSS** - 现代化的样式框架
- **响应式设计** - 适配各种设备尺寸
- **SEO优化** - 预渲染页面提升搜索引擎表现

## 📁 项目结构

```
src/
├── app/
│   ├── api/
│   │   └── posts/          # API路由（静态数据）
│   ├── blog/
│   │   ├── [id]/
│   │   │   └── page.tsx    # 博客详情页（动态SSG）
│   │   └── page.tsx        # 博客列表页（静态）
│   ├── about/
│   │   └── page.tsx        # 关于页面（静态）
│   ├── globals.css         # 全局样式
│   ├── layout.tsx          # 根布局
│   └── page.tsx            # 主页（静态）
```

## 🛠️ 技术栈

- **Next.js 15** - React 框架，支持App Router
- **TypeScript** - 类型检查
- **Tailwind CSS** - 样式框架 + Typography插件
- **ESLint** - 代码质量检查

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 开发环境

```bash
npm run dev
```

访问 http://localhost:3001 查看应用

### 构建静态站点

```bash
npm run build
```

构建后的静态文件将输出到 `dist/` 目录

## 📋 页面说明

### 静态页面
- `/` - 主页，介绍SSG功能特性
- `/about` - 关于页面，项目介绍
- `/blog` - 博客列表，展示所有文章

### 动态SSG页面
- `/blog/[id]` - 博客详情页，根据ID动态生成
  - 支持的文章ID：1, 2, 3, 4
  - 在构建时生成所有可能的页面

### API路由
- `/api/posts` - 返回博客文章列表（静态JSON数据）

## ⚙️ SSG配置

### next.config.ts
```typescript
const nextConfig: NextConfig = {
  output: 'export',        // 启用静态导出
  trailingSlash: true,     // URL添加斜杠
  distDir: 'dist',         // 自定义输出目录
};
```

### 动态路由配置
在 `/blog/[id]/page.tsx` 中使用：
- `generateStaticParams()` - 定义要预渲染的路径
- `generateMetadata()` - 动态生成页面元数据

## 🎯 部署

构建完成后，可以将 `dist/` 目录部署到任何静态文件服务器：

- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- 任何支持静态文件的服务器

## 📚 学习资源

- [Next.js SSG 文档](https://nextjs.org/docs/basic-features/static-site-generation)
- [App Router 文档](https://nextjs.org/docs/app)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)

## 📝 开发提示

1. **静态生成** - 所有页面在构建时生成，适合内容不经常变化的网站
2. **动态路由** - 使用 `generateStaticParams()` 预定义所有可能的路由
3. **API路由** - 在静态导出模式下，API路由会生成静态JSON文件
4. **图片优化** - 静态导出模式下，Next.js的图片优化功能受限

## 🐛 常见问题

### 构建错误
如果遇到构建错误，请检查：
- 所有动态路由都定义了 `generateStaticParams()`
- API路由添加了 `export const dynamic = 'force-static'`
- TypeScript类型定义正确

### 端口占用
如果端口3000被占用，Next.js会自动使用下一个可用端口（如3001）
