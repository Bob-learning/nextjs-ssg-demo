import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Next.js SSG Demo
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            静态站点生成 (Static Site Generation) 示例项目
          </p>
          <div className="space-x-4">
            <Link
              href="/blog"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              查看博客文章
            </Link>
            <Link
              href="/about"
              className="inline-block bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors"
            >
              关于我们
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-2">静态生成</h3>
            <p className="text-gray-600">
              使用 Next.js 的 SSG 功能，在构建时生成静态 HTML 页面
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-2">动态路由</h3>
            <p className="text-gray-600">
              支持动态参数的路由，如博客文章详情页 /blog/[id]
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-2">优化性能</h3>
            <p className="text-gray-600">
              预渲染页面，提供更快的加载速度和更好的 SEO
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
