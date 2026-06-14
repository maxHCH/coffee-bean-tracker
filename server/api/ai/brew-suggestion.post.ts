import Anthropic from '@anthropic-ai/sdk'

interface BrewSuggestionBody {
  beanName: string
  origin?: string | null
  process?: string | null
  flavorTags?: string[] | null
  roastDate?: string | null
}

export default defineEventHandler(async (event) => {
  const { anthropicApiKey } = useRuntimeConfig()
  if (!anthropicApiKey) {
    throw createError({ statusCode: 500, statusMessage: 'ANTHROPIC_API_KEY 未設定' })
  }

  const body = await readBody<BrewSuggestionBody>(event)
  if (!body?.beanName) {
    throw createError({ statusCode: 400, statusMessage: '缺少 beanName' })
  }

  const client = new Anthropic({ apiKey: anthropicApiKey })

  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 500,
    messages: [
      {
        role: 'user',
        content: `我有一包 ${body.beanName}，產區 ${body.origin ?? '未知'}，${body.process ?? '未知'} 處理法，
風味標籤：${body.flavorTags?.join('、') ?? '無'}。
我用 Blue Bottle 梯形單孔濾杯手沖（流速偏慢）。
請給我一個沖煮參數建議起點（水溫、水粉比、研磨度、燜蒸時間、注水建議），50字以內。`,
      },
    ],
  })

  const suggestion = message.content
    .filter((block): block is Anthropic.TextBlock => block.type === 'text')
    .map((block) => block.text)
    .join('\n')

  return { suggestion }
})
