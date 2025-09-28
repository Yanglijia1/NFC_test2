export default async function handler(req, res) {
  // 设置 CORS 头
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const { message } = req.body;

  if (!message || typeof message !== "string") {
    return res.status(400).json({ error: "无效消息内容" });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "服务器未配置 API KEY" });
  }

  try {
    console.log("API Key exists:", !!apiKey);
    console.log("API Key length:", apiKey ? apiKey.length : 0);
    console.log("Sending request to API...");
    
    const response = await fetch("https://api.chatanywhere.tech/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: message }],
        temperature: 0.7,
        max_tokens: 1000
      })
    });
    
    console.log("API response status:", response.status);

    if (!response.ok) {
      const error = await response.json();
      return res.status(response.status).json({ error: error.message || "请求失败" });
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content ?? "无返回内容";
    return res.status(200).json({ reply });

  } catch (err) {
    console.error("GPT API 错误：", err);
    return res.status(500).json({ error: "服务器错误或超时" });
  }
}
