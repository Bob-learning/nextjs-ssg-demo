import Link from "next/link";

// 模拟博客文章数据
const blogPosts = [
  {
    id: 1,
    title: "开始使用 Next.js SSG",
    excerpt: "了解如何使用 Next.js 的静态站点生成功能创建高性能网站",
    date: "2024-01-15",
    author: "张三",
  },
  {
    id: 2,
    title: "TypeScript 最佳实践",
    excerpt: "探索在 Next.js 项目中使用 TypeScript 的最佳实践和技巧",
    date: "2024-01-10",
    author: "李四",
  },
  {
    id: 3,
    title: "Tailwind CSS 入门指南",
    excerpt: "学习如何使用 Tailwind CSS 快速构建现代化的用户界面",
    date: "2024-01-05",
    author: "王五",
  },
  {
    id: 4,
    title: "SEO 优化策略",
    excerpt: "了解如何通过静态站点生成优化你的网站 SEO 表现",
    date: "2024-01-01",
    author: "赵六",
  },
];

export default function Blog() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <Link
          href="/"
          className="text-blue-600 hover:text-blue-800 mb-8 inline-block"
        >
          ← 返回首页
        </Link>
        
        <h1 className="text-4xl font-bold text-gray-900 mb-8">博客文章</h1>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <div className="text-sm text-gray-500 mb-2">
                  <span>{post.date}</span>
                  <span className="mx-2">•</span>
                  <span>{post.author}</span>
                </div>
                
                <h2 className="text-xl font-semibold text-gray-900 mb-3">
                  {post.title}
                </h2>
                
                <p className="text-gray-600 mb-4">
                  {post.excerpt}
                </p>
                
                <Link
                  href={`/blog/${post.id}`}
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  阅读更多 →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}