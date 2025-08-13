module.exports = {

"[project]/.next-internal/server/app/blog/[id]/page/actions.js [app-rsc] (server actions loader, ecmascript)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
}}),
"[project]/src/app/favicon.ico.mjs { IMAGE => \"[project]/src/app/favicon.ico (static in ecmascript)\" } [app-rsc] (structured image object, ecmascript, Next.js Server Component)": ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/favicon.ico.mjs { IMAGE => \"[project]/src/app/favicon.ico (static in ecmascript)\" } [app-rsc] (structured image object, ecmascript)"));
}),
"[project]/src/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)": ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/app/blog/[id]/page.tsx [app-rsc] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>BlogPost,
    "generateMetadata": ()=>generateMetadata,
    "generateStaticParams": ()=>generateStaticParams
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
;
;
;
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
        tags: [
            "Next.js",
            "SSG",
            "性能优化"
        ]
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
        tags: [
            "TypeScript",
            "最佳实践",
            "类型安全"
        ]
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
        tags: [
            "Tailwind CSS",
            "CSS框架",
            "响应式设计"
        ]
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
        tags: [
            "SEO",
            "性能优化",
            "搜索引擎"
        ]
    }
};
async function generateStaticParams() {
    return Object.keys(blogPosts).map((id)=>({
            id: id.toString()
        }));
}
async function generateMetadata({ params }) {
    const { id } = await params;
    const postId = parseInt(id);
    const post = blogPosts[postId];
    if (!post) {
        return {
            title: "文章未找到"
        };
    }
    return {
        title: post.title,
        description: post.title,
        keywords: post.tags.join(", ")
    };
}
async function BlogPost({ params }) {
    const { id } = await params;
    const postId = parseInt(id);
    const post = blogPosts[postId];
    if (!post) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-gray-50",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container mx-auto px-4 py-16",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                    href: "/blog",
                    className: "text-blue-600 hover:text-blue-800 mb-8 inline-block",
                    children: "← 返回博客列表"
                }, void 0, false, {
                    fileName: "[project]/src/app/blog/[id]/page.tsx",
                    lineNumber: 146,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                    className: "max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-sm text-gray-500 mb-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: post.date
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/blog/[id]/page.tsx",
                                            lineNumber: 156,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "mx-2",
                                            children: "•"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/blog/[id]/page.tsx",
                                            lineNumber: 157,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: post.author
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/blog/[id]/page.tsx",
                                            lineNumber: 158,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/blog/[id]/page.tsx",
                                    lineNumber: 155,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "text-3xl font-bold text-gray-900 mb-4",
                                    children: post.title
                                }, void 0, false, {
                                    fileName: "[project]/src/app/blog/[id]/page.tsx",
                                    lineNumber: 161,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap gap-2 mb-6",
                                    children: post.tags.map((tag)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full",
                                            children: tag
                                        }, tag, false, {
                                            fileName: "[project]/src/app/blog/[id]/page.tsx",
                                            lineNumber: 167,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/blog/[id]/page.tsx",
                                    lineNumber: 165,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/blog/[id]/page.tsx",
                            lineNumber: 154,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "prose prose-lg max-w-none",
                            dangerouslySetInnerHTML: {
                                __html: post.content
                            }
                        }, void 0, false, {
                            fileName: "[project]/src/app/blog/[id]/page.tsx",
                            lineNumber: 177,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/blog/[id]/page.tsx",
                    lineNumber: 153,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/blog/[id]/page.tsx",
            lineNumber: 145,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/blog/[id]/page.tsx",
        lineNumber: 144,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/blog/[id]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)": ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/blog/[id]/page.tsx [app-rsc] (ecmascript)"));
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}}),

};

//# sourceMappingURL=%5Broot-of-the-server%5D__e4b08d40._.js.map