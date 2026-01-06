/**
 * AI Generator for Content Creation
 * Handles API calls to OpenAI and DeepSeek
 */

import type { AIConfig } from './storage'
import type { ExtractedNote } from './scraper'

export interface GenerationRequest {
  originalNote: ExtractedNote
  userTopic: string
  sellingPoints: string[]
}

export interface GenerationResult {
  title: string
  body: string
  tags?: string[]
}

export class AIGenerator {
  private config: AIConfig

  constructor(config: AIConfig) {
    this.config = config
  }

  /**
   * Generate new content based on original note and user inputs
   */
  async generate(request: GenerationRequest): Promise<GenerationResult> {
    const prompt = this.buildPrompt(request)
    const response = await this.callAPI(prompt)
    return this.parseResponse(response)
  }

  /**
   * Build prompt for AI generation with style transfer focus
   */
  private buildPrompt(request: GenerationRequest): string {
    const { originalNote, userTopic, sellingPoints } = request

    // Format original content
    const originalContent = `标题：${originalNote.title}\n\n正文：\n${originalNote.body}`
    
    // Format selling points
    const userPoints = sellingPoints.join('\n')

    return `你是一个拥有百万粉丝的小红书爆款文案专家。请参考【原笔记】的**写作结构、语气、表情包使用习惯**，为用户的新主题创作一篇全新的笔记。

【原笔记内容】：
${originalContent}

【原笔记风格特征】：
- Emoji 密度：${originalNote.metadata.emojiCount} 个
- 段落数：${originalNote.metadata.paragraphCount} 段
- 平均段落长度：${Math.round(originalNote.metadata.averageParagraphLength)} 字
- 编号列表：${originalNote.metadata.hasNumberedList ? '有' : '无'}
- 强调语气：${originalNote.metadata.hasEmphasis ? '有' : '无'}
${originalNote.tags.length > 0 ? `- 原标签：${originalNote.tags.join(', ')}` : ''}

【用户的新主题】：
${userTopic}

【必须包含的卖点】：
${userPoints}

【创作要求】：
1. **标题要炸**：必须包含点击率高的关键词（如：绝绝子、任何人不知道我都会伤心的、太好用了吧），加上吸睛的 Emoji。
2. **正文结构**：完全模仿【原笔记】的段落结构。如果原笔记是"痛点+解决+效果"，你也这么写。
3. **语气风格**：集美风/闺蜜风，多用感叹号，多用 Emoji (✨🔥💖🥺)，像在和朋友安利。
4. **排版**：必须有空行，便于阅读。
5. **标签**：最后生成 5 个相关的 hashtag。
6. **禁止**：不要出现"首先、其次、最后"这种死板的连接词。

请直接输出标题和正文，用换行符分隔。格式如下：
标题：[生成的标题]
正文：
[生成的正文]

#标签1 #标签2 #标签3 #标签4 #标签5`
  }

  /**
   * Call AI API (OpenAI, DeepSeek, or Volcengine)
   */
  private async callAPI(prompt: string): Promise<string> {
    let endpoint: string
    let model: string

    // Determine endpoint and model based on provider
    if (this.config.provider === 'volcengine') {
      endpoint = this.config.baseUrl || 'https://ark.cn-beijing.volces.com/api/v3'
      endpoint = `${endpoint}/chat/completions`
      model = this.config.model || 'deepseek-v3-2-251201'
    } else if (this.config.provider === 'openai') {
      endpoint = 'https://api.openai.com/v1/chat/completions'
      model = this.config.model || 'gpt-4'
    } else {
      endpoint = 'https://api.deepseek.com/v1/chat/completions'
      model = this.config.model || 'deepseek-chat'
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.config.apiKey}`
        },
        body: JSON.stringify({
          model,
          messages: [
            {
              role: 'system',
              content: '你是一个专业的小红书内容创作助手，擅长分析和模仿各种写作风格。'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.8,
          max_tokens: 2000
        })
      })

      if (!response.ok) {
        await this.handleAPIError(response)
      }

      const data = await response.json()
      return data.choices[0].message.content
    } catch (error) {
      if (error instanceof Error) {
        // Re-throw our custom errors
        if (error.message.includes('API Error:') || error.message.includes('Network Error:')) {
          throw error
        }
        // Handle network errors
        if (error.name === 'TypeError' && error.message.includes('fetch')) {
          throw new Error('Network Error: Unable to connect to API. Please check your internet connection.')
        }
        // Handle CORS errors
        if (error.message.includes('CORS')) {
          throw new Error('Network Error: CORS policy blocked the request. Please check your API configuration.')
        }
      }
      throw new Error('Network Error: An unexpected error occurred while calling the API.')
    }
  }

  /**
   * Handle API error responses
   */
  private async handleAPIError(response: Response): Promise<never> {
    let errorMessage = 'Unknown error'

    try {
      const error = await response.json()
      errorMessage = error.error?.message || error.message || errorMessage
    } catch {
      errorMessage = response.statusText
    }

    switch (response.status) {
      case 401:
        throw new Error('API Error: Invalid API key. Please check your configuration.')
      case 429:
        throw new Error('API Error: Rate limit exceeded. Please try again later.')
      case 400:
        throw new Error(`API Error: Bad request - ${errorMessage}`)
      case 500:
      case 502:
      case 503:
        throw new Error('API Error: Service temporarily unavailable. Please try again later.')
      default:
        throw new Error(`API Error: ${errorMessage}`)
    }
  }

  /**
   * Parse AI response to extract title, body, and tags
   */
  private parseResponse(response: string): GenerationResult {
    // Try to extract title and body using regex
    const titleMatch = response.match(/标题[：:]\s*(.+?)(?:\n|$)/s)
    const bodyMatch = response.match(/正文[：:]\s*(.+?)(?:\n\n#|$)/s)
    
    // Extract hashtags
    const tagsMatch = response.match(/#[\u4e00-\u9fa5a-zA-Z0-9]+/g)
    const tags = tagsMatch ? tagsMatch.map(tag => tag.replace('#', '')) : []

    if (!titleMatch || !bodyMatch) {
      // Fallback: try to split by first line break
      const lines = response.trim().split('\n')
      if (lines.length >= 2) {
        const title = lines[0].replace(/^标题[：:]?\s*/, '').trim()
        const bodyLines = lines.slice(1).join('\n').replace(/^正文[：:]?\s*/, '').trim()
        
        // Remove hashtags from body if they're at the end
        const bodyWithoutTags = bodyLines.replace(/\n\n#[\u4e00-\u9fa5a-zA-Z0-9\s#]+$/, '').trim()
        
        return {
          title,
          body: bodyWithoutTags,
          tags: tags.length > 0 ? tags : undefined
        }
      }
      throw new Error('Failed to parse AI response. Please try again.')
    }

    // Clean up body - remove hashtags if they're at the end
    let body = bodyMatch[1].trim()
    body = body.replace(/\n\n#[\u4e00-\u9fa5a-zA-Z0-9\s#]+$/, '').trim()

    return {
      title: titleMatch[1].trim(),
      body,
      tags: tags.length > 0 ? tags : undefined
    }
  }
}

/**
 * Create AI generator instance
 */
export const createAIGenerator = (config: AIConfig): AIGenerator => {
  return new AIGenerator(config)
}
