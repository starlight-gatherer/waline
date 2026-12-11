const Waline = require('@waline/vercel');
const LLMReviewer = require('waline-plugin-llm-reviewer');

// 使用 .env.example 中的自定义 OPENAI_PROMPT 启用 approved / waiting / spam 三态。
module.exports = Waline({
  plugins: [
    LLMReviewer({
      openaiBaseUrl: process.env.OPENAI_BASE_URL,
      openaiModel: process.env.OPENAI_MODEL,
      openaiApiKey: process.env.OPENAI_API_KEY,
      openaiPrompt: process.env.OPENAI_PROMPT,
    }),
  ],
});
