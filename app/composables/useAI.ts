import type { Bean, Brew } from '~/types'

/**
 * Thin client wrappers around the server-side Claude endpoints.
 * The API key never leaves the server.
 */
export const useAI = () => {
  const getBrewSuggestion = async (bean: Bean) => {
    return await $fetch<{ suggestion: string }>('/api/ai/brew-suggestion', {
      method: 'POST',
      body: {
        beanName: bean.name,
        origin: bean.origin,
        process: bean.process,
        flavorTags: bean.flavor_tags,
        roastDate: bean.roast_date,
      },
    })
  }

  const getTasteAnalysis = async (brews: Brew[]) => {
    return await $fetch<{ analysis: string }>('/api/ai/taste-analysis', {
      method: 'POST',
      body: { brews },
    })
  }

  return { getBrewSuggestion, getTasteAnalysis }
}
