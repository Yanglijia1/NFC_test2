# 答案之环 - NFC项目

## 项目说明
这是一个基于AI的问答应用，提供每日答案和深度分析功能。

## 安装和运行

### 1. 安装依赖
```bash
npm install
```

### 2. 设置环境变量
在项目根目录创建 `.env.local` 文件，添加以下内容：
```bash
OPENAI_API_KEY=你的OpenAI_API密钥
```

**注意：** 你需要有有效的OpenAI API密钥才能使用AI功能。

### 3. 运行项目
```bash
npm run dev
```

项目将在 http://localhost:3000 启动

## 功能特性
- 每日AI生成的答案
- 多种问题类型分析（健康、感情、家庭、学业、财运等）
- 实时AI聊天功能
- 响应式设计，支持移动端

## 问题排查

### AI聊天部署失败问题

如果AI聊天功能无法正常工作，可能的原因和解决方案：

1. **OpenAI API版本兼容性问题** ✅ 已修复
   - 已按照官方要求使用v3语法
   - 使用 `Configuration` 和 `OpenAIApi` 类
   - 确保package.json中的openai版本为v3.x

2. **环境变量配置缺失** ⚠️ 需要配置
   - 在Vercel项目设置中添加：`OPENAI_API_KEY=your_api_key`
   - 本地开发创建`.env.local`文件

3. **第三方代理服务不稳定** ⚠️ 可能影响
   - 当前使用`https://free.v36.cm/v1`作为代理
   - 如果代理不稳定，可以注释掉使用官方API

4. **页面显示全黑背景**：
   - 检查是否设置了 `OPENAI_API_KEY` 环境变量
   - 检查网络连接是否正常
   - 查看浏览器控制台是否有错误信息

### 快速修复步骤：

1. 设置环境变量（Vercel项目设置或本地.env.local）
2. 获取有效的OpenAI API密钥
3. 如果代理不稳定，修改API配置使用官方端点
4. 重新部署项目

## 技术栈
- HTML5 + CSS3 + JavaScript
- Vercel部署
- OpenAI API集成
