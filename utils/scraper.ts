/**
 * Content Scraper for Xiaohongshu (小红书) Notes
 * Extracts title, body, tags, and metadata from note pages
 */

export interface ExtractedNote {
  title: string
  body: string
  tags: string[]
  metadata: {
    emojiCount: number
    paragraphCount: number
    averageParagraphLength: number
    hasNumberedList: boolean
    hasEmphasis: boolean
  }
}

interface ScraperStrategy {
  name: string
  selector: string | ((doc: Document) => Element | null)
  validator: (element: Element) => boolean
}

export class ContentScraper {
  private titleStrategies: ScraperStrategy[]
  private bodyStrategies: ScraperStrategy[]
  private tagStrategies: ScraperStrategy[]

  constructor() {
    this.titleStrategies = [
      {
        name: 'id-selector',
        selector: '#detail-title',
        validator: (el) => el.textContent?.trim().length > 0
      },
      {
        name: 'semantic-h1',
        selector: (doc) => doc.querySelector('h1'),
        validator: (el) => el.textContent?.trim().length > 5
      },
      {
        name: 'largest-heading',
        selector: (doc) => this.findLargestHeading(doc),
        validator: (el) => el.textContent?.trim().length > 0
      },
      {
        name: 'note-title-class',
        selector: '[class*="note-title"]',
        validator: (el) => el.textContent?.trim().length > 0
      },
      {
        name: 'title-class',
        selector: '[class*="title"]',
        validator: (el) => el.textContent?.trim().length > 5
      }
    ]

    this.bodyStrategies = [
      {
        name: 'id-selector',
        selector: '#detail-desc',
        validator: (el) => el.textContent?.trim().length > 20
      },
      {
        name: 'content-class',
        selector: '[class*="note-content"]',
        validator: (el) => el.textContent?.trim().length > 20
      },
      {
        name: 'desc-class',
        selector: '[class*="desc"]',
        validator: (el) => el.textContent?.trim().length > 20
      },
      {
        name: 'largest-text-block',
        selector: (doc) => this.findLargestTextBlock(doc),
        validator: (el) => el.textContent?.trim().length > 20
      }
    ]

    this.tagStrategies = [
      {
        name: 'hashtag-links',
        selector: 'a[href*="/search_result"]',
        validator: () => true
      },
      {
        name: 'tag-class',
        selector: '[class*="tag"]',
        validator: () => true
      },
      {
        name: 'hashtag-class',
        selector: '[class*="hashtag"]',
        validator: () => true
      }
    ]
  }

  /**
   * Extract note content from the current page
   */
  async extract(): Promise<ExtractedNote> {
    const title = await this.extractWithFallback(this.titleStrategies)
    const body = await this.extractWithFallback(this.bodyStrategies)
    const tags = await this.extractTags()
    const metadata = this.analyzeContent(body)

    if (!title || !body) {
      throw new Error('Failed to extract note content. Please ensure you are on a note detail page.')
    }

    return { title, body, tags, metadata }
  }

  /**
   * Try multiple strategies to extract content
   */
  private async extractWithFallback(strategies: ScraperStrategy[]): Promise<string> {
    for (const strategy of strategies) {
      try {
        const element = typeof strategy.selector === 'string'
          ? document.querySelector(strategy.selector)
          : strategy.selector(document)

        if (element && strategy.validator(element)) {
          const content = element.textContent?.trim() || ''
          if (content) {
            console.log(`[Scraper] Successfully extracted using strategy: ${strategy.name}`)
            return content
          }
        }
      } catch (error) {
        console.warn(`[Scraper] Strategy ${strategy.name} failed:`, error)
      }
    }
    return ''
  }

  /**
   * Find the largest heading element on the page
   */
  private findLargestHeading(doc: Document): Element | null {
    const headings = Array.from(doc.querySelectorAll('h1, h2, h3'))
    if (headings.length === 0) return null

    return headings.reduce((largest, current) => {
      const currentLength = current.textContent?.trim().length || 0
      const largestLength = largest?.textContent?.trim().length || 0
      return currentLength > largestLength ? current : largest
    }, null as Element | null)
  }

  /**
   * Find the element with the most text content
   */
  private findLargestTextBlock(doc: Document): Element | null {
    const candidates = Array.from(doc.querySelectorAll('div, article, section, p'))
    if (candidates.length === 0) return null

    return candidates.reduce((largest, current) => {
      // Skip elements that are likely navigation or UI
      const classList = current.className.toLowerCase()
      if (classList.includes('nav') || classList.includes('header') || classList.includes('footer')) {
        return largest
      }

      const currentLength = current.textContent?.trim().length || 0
      const largestLength = largest?.textContent?.trim().length || 0
      return currentLength > largestLength ? current : largest
    }, null as Element | null)
  }

  /**
   * Extract all tags/hashtags from the page
   */
  private async extractTags(): Promise<string[]> {
    const tags = new Set<string>()

    for (const strategy of this.tagStrategies) {
      try {
        const elements = document.querySelectorAll(
          typeof strategy.selector === 'string' ? strategy.selector : ''
        )
        elements.forEach(el => {
          const text = el.textContent?.trim().replace(/^#/, '') || ''
          if (text && text.length > 0 && text.length < 50) {
            tags.add(text)
          }
        })
      } catch (error) {
        console.warn(`[Scraper] Tag extraction strategy failed:`, error)
      }
    }

    return Array.from(tags)
  }

  /**
   * Analyze content to extract metadata
   */
  private analyzeContent(body: string): ExtractedNote['metadata'] {
    // Emoji regex pattern
    const emojiRegex = /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu
    
    // Split into paragraphs
    const paragraphs = body.split('\n').filter(p => p.trim().length > 0)
    
    // Calculate average paragraph length
    const totalLength = paragraphs.reduce((sum, p) => sum + p.length, 0)
    const avgLength = paragraphs.length > 0 ? totalLength / paragraphs.length : 0

    return {
      emojiCount: (body.match(emojiRegex) || []).length,
      paragraphCount: paragraphs.length,
      averageParagraphLength: Math.round(avgLength),
      hasNumberedList: /^\d+[.、]/.test(body) || /\n\d+[.、]/.test(body),
      hasEmphasis: /[！!]{2,}|[？?]{2,}/.test(body)
    }
  }
}

/**
 * Convenience function to extract note content
 */
export const extractNoteContent = async (): Promise<ExtractedNote> => {
  const scraper = new ContentScraper()
  return await scraper.extract()
}

/**
 * Validate extracted content meets minimum requirements
 */
export const validateExtractedContent = (note: ExtractedNote): boolean => {
  if (!note.title || note.title.length < 2) {
    return false
  }
  if (!note.body || note.body.length < 10) {
    return false
  }
  return true
}
