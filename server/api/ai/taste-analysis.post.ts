import Anthropic from '@anthropic-ai/sdk'

interface TasteAnalysisBody {
  brews: Array<Record<string, unknown>>
}

export default defineEventHandler(async (event) => {
  const { anthropicApiKey } = useRuntimeConfig()
  if (!anthropicApiKey) {
    throw createError({ statusCode: 500, statusMessage: 'ANTHROPIC_API_KEY 未設定' })
  }

  const body = await readBody<TasteAnalysisBody>(event)
  if (!body?.brews?.length) {
    throw createError({ statusCode: 400, statusMessage: '缺少 brews 紀錄' })
  }

  const client = new Anthropic({ apiKey: anthropicApiKey })

  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 800,
    messages: [
      {
        role: 'user',
        content: `以下是我的咖啡沖煮與評分紀錄（JSON）：
${JSON.stringify(body.brews, null, 2)}

請分析我的口味偏好：我偏好哪些產區/處理法？哪些沖煮參數組合得到較高評分？
用繁體中文，條列重點，200字以內。`,
      },
    ],
  })

  const analysis = message.content
    .filter((block): block is Anthropic.TextBlock => block.type === 'text')
    .map((block) => block.text)
    .join('\n')

  return { analysis }
})
