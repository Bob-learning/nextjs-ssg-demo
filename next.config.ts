import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export', // 启用静态导出 - 注意：此模式下headers配置仅在开发环境生效
  trailingSlash: true, // 为所有页面URL添加斜杠
  distDir: 'dist', // 自定义输出目录
  
  // ⚠️ 重要提示：
  // 1. 开发模式 (npm run dev)：使用动态渲染，以下headers配置生效
  // 2. SSG模式 (npm run build)：生成静态文件，headers配置不生效
  // 3. 生产环境CORS需通过服务器配置（Nginx/Apache/CDN）
  
  // 开发环境下的跨域配置
  async headers() {
    return [
      {
        source: '/api/(.*)',
        headers: [
          { key: 'Access-Control-Allow-Credentials', value: 'true' },
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET,OPTIONS,PATCH,DELETE,POST,PUT' },
          { key: 'Access-Control-Allow-Headers', value: 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization' },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },
  
  // 生产环境建议：
  // 1. 使用CDN（如Cloudflare）配置CORS
  // 2. 使用Nginx/Apache配置响应头
  // 3. 或使用Vercel/Netlify的headers配置
  
  // 开发环境的图片域名配置
  images: {
    domains: ['localhost', 'your-domain.com'],
  },
};

export default nextConfig;
