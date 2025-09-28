# 项目设置说明

## 环境变量配置

在Vercel部署时，需要设置以下环境变量：

### 必需的环境变量
- `OPENAI_API_KEY`: 你的OpenAI API密钥

### 可选的环境变量
- `OPENAI_BASE_PATH`: 自定义API基础路径（默认：https://free.v36.cm/v1）
- `REQUEST_TIMEOUT`: 请求超时时间，单位毫秒（默认：30000）

## 在Vercel中设置环境变量

1. 登录Vercel控制台
2. 选择你的项目
3. 进入 "Settings" → "Environment Variables"
4. 添加 `OPENAI_API_KEY` 变量
5. 重新部署项目

## 本地开发

1. 复制 `.env.example` 为 `.env.local`
2. 填入你的API密钥
3. 运行 `vercel dev` 启动本地开发服务器

## 常见问题

### 图片不显示
- 检查 `vercel.json` 配置是否正确
- 确认图片文件路径大小写正确
- 重新部署项目

### API请求失败
- 检查API密钥是否正确设置
- 确认网络连接正常
- 查看Vercel部署日志

### 字体加载失败
- 确认字体文件路径正确
- 检查字体文件是否损坏
- 使用备用字体作为备选方案
