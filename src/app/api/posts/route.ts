import { NextResponse } from "next/server";

// 标记为静态路由
export const dynamic = 'force-static';

// 模拟博客文章数据
const blogPosts = [
  {
    id: 1,
    title: "开始使用 Next.js SSG",
    excerpt: "了解如何使用 Next.js 的静态站点生成功能创建高性能网站",
    date: "2024-01-15",
    author: "张三",
    slug: "getting-started-with-nextjs-ssg",
  },
  {
    id: 2,
    title: "TypeScript 最佳实践",
    excerpt: "探索在 Next.js 项目中使用 TypeScript 的最佳实践和技巧",
    date: "2024-01-10",
    author: "李四",
    slug: "typescript-best-practices",
  },
  {
    id: 3,
    title: "Tailwind CSS 入门指南",
    excerpt: "学习如何使用 Tailwind CSS 快速构建现代化的用户界面",
    date: "2024-01-05",
    author: "王五",
    slug: "tailwind-css-guide",
  },
  {
    id: 4,
    title: "SEO 优化策略",
    excerpt: "了解如何通过静态站点生成优化你的网站 SEO 表现",
    date: "2024-01-01",
    author: "赵六",
    slug: "seo-optimization-strategies",
  },
];

export async function GET() {
  return NextResponse.json(blogPosts);
}