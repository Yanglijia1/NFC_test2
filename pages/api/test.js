export default async function handler(req, res) {
  // 设置 CORS 头
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  if (req.method !== "GET" && req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    // 返回基本信息
    const info = {
      message: "API 测试成功",
      method: req.method,
      timestamp: new Date().toISOString(),
      env: {
        hasApiKey: !!process.env.OPENAI_API_KEY,
        nodeEnv: process.env.NODE_ENV || 'development'
      }
    };
    
    return res.status(200).json(info);
  } catch (err) {
    console.error("测试 API 错误：", err);
    return res.status(500).json({ error: "服务器错误" });
  }
}
