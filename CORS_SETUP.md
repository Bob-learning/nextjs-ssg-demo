# CORS 配置指南

## 🚨 重要提醒

**`npm run dev` 不是SSG模式！** 开发模式使用动态渲染，CORS配置仅在此时生效。

## 📊 模式对比

| 模式 | 命令 | CORS处理方式 | 说明 |
|---|---|---|---|
| **开发模式** | `npm run dev` | Next.js headers配置生效 | 动态渲染 |
| **SSG模式** | `npm run build` | 需服务器配置 | 静态文件 |

## 🔧 开发环境CORS

当前配置已支持开发环境的CORS：
- ✅ `/api/*` 路径允许所有来源
- ✅ 支持常见HTTP方法
- ✅ 支持自定义请求头

## 🏭 生产环境CORS配置

### 方案1：Nginx配置
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dist;
    
    location /api/ {
        add_header 'Access-Control-Allow-Origin' '*' always;
        add_header 'Access-Control-Allow-Methods' 'GET, POST, PUT, DELETE, OPTIONS' always;
        add_header 'Access-Control-Allow-Headers' 'Origin, X-Requested-With, Content-Type, Accept, Authorization' always;
        
        if ($request_method = 'OPTIONS') {
            return 204;
        }
    }
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### 方案2：Apache配置
```apache
<IfModule mod_headers.c>
    Header always set Access-Control-Allow-Origin "*"
    Header always set Access-Control-Allow-Methods "GET, POST, PUT, DELETE, OPTIONS"
    Header always set Access-Control-Allow-Headers "Origin, X-Requested-With, Content-Type, Accept, Authorization"
</IfModule>

<Directory "/path/to/dist">
    Options Indexes FollowSymLinks
    AllowOverride All
    Require all granted
</Directory>
```

### 方案3：Vercel部署
```json
{
  "headers": [
    {
      "source": "/api/(.*)",
      "headers": [
        {
          "key": "Access-Control-Allow-Origin",
          "value": "*"
        },
        {
          "key": "Access-Control-Allow-Methods",
          "value": "GET, POST, PUT, DELETE, OPTIONS"
        }
      ]
    }
  ]
}
```

### 方案4：Netlify部署
```toml
[[headers]]
  for = "/api/*"
  [headers.values]
    Access-Control-Allow-Origin = "*"
    Access-Control-Allow-Methods = "GET, POST, PUT, DELETE, OPTIONS"
```

## 🧪 测试CORS

### 本地测试
1. 启动开发服务器：`npm run dev`
2. 访问：http://localhost:3001/cors-test
3. 使用测试页面验证CORS功能

### 生产测试
```javascript
// 测试代码
fetch('https://your-domain.com/api/posts')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error('CORS错误:', err));
```

## 📋 常见问题

### Q1: 为什么开发模式下CORS有效，构建后无效？
**A**: SSG生成静态文件，需要服务器层面配置CORS。

### Q2: 如何验证SSG是否成功？
**A**: 
```bash
npm run build
ls -la dist/  # 查看生成的静态文件
```

### Q3: 静态文件如何支持动态CORS？
**A**: 静态文件无法动态处理CORS，必须通过服务器配置。

## 🚀 快速部署建议

1. **开发测试**：使用 `npm run dev`
2. **生产部署**：
   - 构建：`npm run build`
   - 选择上述任一方案配置CORS
   - 部署 `dist/` 目录