import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for AI Covey Coach Chat
  app.post('/api/chat', async (req, res) => {
    try {
      const { messages, userContext } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.json({
          reply: `【系统提示】检测到未配置 GEMINI_API_KEY，已启动本地离线导师模式。
建议围绕《高效能人士的七个习惯》核心原理（如产出/产能平衡、第二象限要事、双赢思维）发起提问。`
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const systemInstruction = `你是一位基于史蒂芬·柯维《高效能人士的七个习惯》的专业 AI 习惯顾问。
你的职责是解答用户关于习惯一（积极主动）、习惯二（以终为始）、习惯三（要事第一）、习惯四（双赢思维）、习惯五（知彼解己）、习惯六（统合综效）、习惯七（不断更新）的困惑，指导用户填写 30 天改进手册，用优雅、睿智、极具启发性的语言给出落地建议。
当前用户实践状态上下文：${JSON.stringify(userContext || {})}`;

      const formattedMessages = messages ? messages.map((m: any) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      })) : [];

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          { role: 'user', parts: [{ text: `System Instruction: ${systemInstruction}` }] },
          ...formattedMessages
        ]
      });

      const replyText = response.text || '抱歉，导师暂时无法生成回应，请稍后再试。';
      res.json({ reply: replyText });
    } catch (error: any) {
      console.error('Gemini API Error:', error);
      res.json({
        reply: `【柯维导师提示】：网络连接或 API 响应出现微小异常。建议回归基本原则：
在刺激与回应之间，你拥有选择的自由。请重新尝试提问，或复习今天的 30 天每日践行任务。`
      });
    }
  });

  // Setup Vite dev server middleware
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve('dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
