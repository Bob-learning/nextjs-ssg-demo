import Link from "next/link";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-800 mb-8 inline-block"
          >
            ← 返回首页
          </Link>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-6">关于我们</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4">
              这是一个使用 Next.js SSG（静态站点生成）技术构建的演示项目。我们展示了如何使用 
              Next.js 的各种功能来创建高性能、SEO友好的静态网站。
            </p>
            
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              技术特点
            </h2>
            
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li><strong>静态站点生成 (SSG)</strong> - 在构建时生成所有页面</li>
              <li><strong>TypeScript</strong> - 类型安全的开发体验</li>
              <li><strong>Tailwind CSS</strong> - 现代化的样式框架</li>
              <li><strong>动态路由</strong> - 支持参数化的页面路由</li>
              <li><strong>优化性能</strong> - 预渲染提升加载速度</li>
            </ul>
            
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              项目结构
            </h2>
            
            <p className="text-gray-700 mb-4">
              项目采用了 Next.js 13+ 的 App Router 模式，使用文件系统路由：
            </p>
            
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li><code>/</code> - 主页（静态生成）</li>
              <li><code>/about</code> - 关于页面（静态生成）</li>
              <li><code>/blog</code> - 博客列表页（静态生成）</li>
              <li><code>/blog/[id]</code> - 博客详情页（动态路由，静态生成）</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}