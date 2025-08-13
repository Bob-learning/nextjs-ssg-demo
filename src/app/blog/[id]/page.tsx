import Link from "next/link";
import { notFound } from "next/navigation";

// 模拟博客文章内容
const blogPosts = {
  1: {
    id: 1,
    title: "开始使用 Next.js SSG",
    content: `
      <h2>什么是静态站点生成 (SSG)?</h2>
      <p>静态站点生成（Static Site Generation，SSG）是一种在构建时生成 HTML 文件的技术。与服务器端渲染（SSR）不同，SSG 在构建时就预先生成了所有页面，使得网站加载速度极快。</p>
      
      <h2>Next.js 中的 SSG</h2>
      <p>Next.js 提供了强大的 SSG 支持，通过以下方式实现：</p>
      <ul>
        <li><code>getStaticProps</code> - 在构建时获取数据</li>
        <li><code>getStaticPaths</code> - 定义动态路由的预渲染页面</li>
      </ul>
      
      <h2>优势</h2>
      <ul>
        <li>极快的加载速度</li>
        <li>更好的 SEO 表现</li>
        <li>降低服务器负载</li>
        <li>更好的安全性</li>
      </ul>
    `,
    date: "2024-01-15",
    author: "张三",
    tags: ["Next.js", "SSG", "性能优化"],
  },
  2: {
    id: 2,
    title: "TypeScript 最佳实践",
    content: `
      <h2>为什么使用 TypeScript?</h2>
      <p>TypeScript 为 JavaScript 添加了类型系统，提供了更好的开发体验和代码质量保障。</p>
      
      <h2>在 Next.js 中使用 TypeScript</h2>
      <p>Next.js 内置了对 TypeScript 的支持，无需额外配置即可使用。</p>
      
      <h2>最佳实践</h2>
      <ul>
        <li>为所有 props 定义类型</li>
        <li>使用接口定义数据结构</li>
        <li>充分利用泛型</li>
        <li>配置严格的类型检查</li>
      </ul>
    `,
    date: "2024-01-10",
    author: "李四",
    tags: ["TypeScript", "最佳实践", "类型安全"],
  },
  3: {
    id: 3,
    title: "Tailwind CSS 入门指南",
    content: `
      <h2>什么是 Tailwind CSS?</h2>
      <p>Tailwind CSS 是一个实用优先的 CSS 框架，通过组合原子类来构建自定义设计。</p>
      
      <h2>核心概念</h2>
      <ul>
        <li>实用优先</li>
        <li>响应式设计</li>
        <li>自定义配置</li>
        <li>PurgeCSS 优化</li>
      </ul>
      
      <h2>快速开始</h2>
      <p>在 Next.js 项目中，Tailwind CSS 已经集成，可以直接使用。</p>
    `,
    date: "2024-01-05",
    author: "王五",
    tags: ["Tailwind CSS", "CSS框架", "响应式设计"],
  },
  4: {
    id: 4,
    title: "SEO 优化策略",
    content: `
      <h2>SEO 的重要性</h2>
      <p>搜索引擎优化（SEO）对于网站的可见性和流量获取至关重要。</p>
      
      <h2>SSG 的 SEO 优势</h2>
      <ul>
        <li>更快的页面加载速度</li>
        <li>更好的搜索引擎索引</li>
        <li>改善的用户体验</li>
      </ul>
      
      <h2>技术实现</h2>
      <p>使用 Next.js 的元数据 API 来优化页面标题、描述和 Open Graph 标签。</p>
    `,
    date: "2024-01-01",
    author: "赵六",
    tags: ["SEO", "性能优化", "搜索引擎"],
  },
};

interface BlogPostPageProps {
  params: Promise<{
    id: string;
  }>;
}

// 定义博客文章类型
type BlogPostId = keyof typeof blogPosts;

// 生成静态参数
export async function generateStaticParams() {
  return Object.keys(blogPosts).map((id) => ({
    id: id.toString(),
  }));
}

// 生成元数据
export async function generateMetadata({ params }: BlogPostPageProps) {
  const { id } = await params;
  const postId = parseInt(id) as BlogPostId;
  const post = blogPosts[postId];
  
  if (!post) {
    return {
      title: "文章未找到",
    };
  }

  return {
    title: post.title,
    description: post.title,
    keywords: post.tags.join(", "),
  };
}

export default async function BlogPost({ params }: BlogPostPageProps) {
  const { id } = await params;
  const postId = parseInt(id) as BlogPostId;
  const post = blogPosts[postId];

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <Link
          href="/blog"
          className="text-blue-600 hover:text-blue-800 mb-8 inline-block"
        >
          ← 返回博客列表
        </Link>
        
        <article className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8">
          <div className="mb-6">
            <div className="text-sm text-gray-500 mb-2">
              <span>{post.date}</span>
              <span className="mx-2">•</span>
              <span>{post.author}</span>
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          
          <div
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>
      </div>
    </div>
  );
}