/**
 * Settings Manager for Chrome Storage
 * Handles API key and configuration storage
 */

export interface AIConfig {
  apiKey: string
  provider: 'openai' | 'deepseek' | 'volcengine'
  model?: string
  baseUrl?: string
}

interface StorageData {
  apiKey?: string
  apiProvider?: 'openai' | 'deepseek' | 'volcengine'
  apiModel?: string
  apiBaseUrl?: string
}

export class SettingsManager {
  /**
   * Get stored API key
   */
  async getAPIKey(): Promise<string | null> {
    try {
      const data = await chrome.storage.local.get('apiKey')
      return data.apiKey || null
    } catch (error) {
      console.error('[Storage] Failed to get API key:', error)
      throw new Error('Failed to retrieve API key from storage')
    }
  }

  /**
   * Store API key
   */
  async setAPIKey(apiKey: string): Promise<void> {
    try {
      await chrome.storage.local.set({ apiKey })
    } catch (error) {
      console.error('[Storage] Failed to set API key:', error)
      const err = error as any
      if (err?.message?.includes('QUOTA_BYTES')) {
        throw new Error('Storage quota exceeded. Please clear browser data.')
      }
      throw new Error('Failed to save API key')
    }
  }

  /**
   * Get API provider
   */
  async getProvider(): Promise<'openai' | 'deepseek' | 'volcengine'> {
    try {
      const data = await chrome.storage.local.get('apiProvider')
      return data.apiProvider || 'openai'
    } catch (error) {
      console.error('[Storage] Failed to get provider:', error)
      return 'openai' // Default fallback
    }
  }

  /**
   * Set API provider
   */
  async setProvider(provider: 'openai' | 'deepseek' | 'volcengine'): Promise<void> {
    try {
      await chrome.storage.local.set({ apiProvider: provider })
    } catch (error) {
      console.error('[Storage] Failed to set provider:', error)
      throw new Error('Failed to save API provider')
    }
  }

  /**
   * Get API model
   */
  async getModel(): Promise<string | null> {
    try {
      const data = await chrome.storage.local.get('apiModel')
      return data.apiModel || null
    } catch (error) {
      console.error('[Storage] Failed to get model:', error)
      return null
    }
  }

  /**
   * Set API model
   */
  async setModel(model: string): Promise<void> {
    try {
      await chrome.storage.local.set({ apiModel: model })
    } catch (error) {
      console.error('[Storage] Failed to set model:', error)
      throw new Error('Failed to save API model')
    }
  }

  /**
   * Get base URL
   */
  async getBaseUrl(): Promise<string | null> {
    try {
      const data = await chrome.storage.local.get('apiBaseUrl')
      return data.apiBaseUrl || null
    } catch (error) {
      console.error('[Storage] Failed to get base URL:', error)
      return null
    }
  }

  /**
   * Set base URL
   */
  async setBaseUrl(baseUrl: string): Promise<void> {
    try {
      await chrome.storage.local.set({ apiBaseUrl: baseUrl })
    } catch (error) {
      console.error('[Storage] Failed to set base URL:', error)
      throw new Error('Failed to save base URL')
    }
  }

  /**
   * Get complete AI configuration
   */
  async getConfig(): Promise<AIConfig | null> {
    try {
      const data = await chrome.storage.local.get(['apiKey', 'apiProvider', 'apiModel', 'apiBaseUrl'])

      if (!data.apiKey) {
        return null
      }

      return {
        apiKey: data.apiKey,
        provider: data.apiProvider || 'openai',
        model: data.apiModel,
        baseUrl: data.apiBaseUrl
      }
    } catch (error) {
      console.error('[Storage] Failed to get config:', error)
      return null
    }
  }

  /**
   * Set complete AI configuration
   */
  async setConfig(config: AIConfig): Promise<void> {
    try {
      console.log('[Storage] Preparing to save config:', { 
        hasApiKey: !!config.apiKey, 
        provider: config.provider,
        hasModel: !!config.model,
        hasBaseUrl: !!config.baseUrl
      })

      const data: StorageData = {
        apiKey: config.apiKey,
        apiProvider: config.provider
      }
      if (config.model) {
        data.apiModel = config.model
      }
      if (config.baseUrl) {
        data.apiBaseUrl = config.baseUrl
      }

      console.log('[Storage] Data to save:', { ...data, apiKey: '***' })
      
      await chrome.storage.local.set(data)
      
      console.log('[Storage] Config saved successfully')
      
      // Verify the save
      const saved = await chrome.storage.local.get(['apiKey', 'apiProvider', 'apiModel', 'apiBaseUrl'])
      console.log('[Storage] Verification read:', { ...saved, apiKey: saved.apiKey ? '***' : 'null' })
    } catch (error) {
      console.error('[Storage] Failed to set config:', error)
      const err = error as any
      console.error('[Storage] Error details:', {
        name: err?.name,
        message: err?.message,
        stack: err?.stack
      })
      if (err?.message?.includes('QUOTA_BYTES')) {
        throw new Error('Storage quota exceeded. Please clear browser data.')
      }
      throw new Error(`Failed to save configuration: ${err?.message || 'Unknown error'}`)
    }
  }

  /**
   * Clear all configuration
   */
  async clearConfig(): Promise<void> {
    try {
      await chrome.storage.local.remove(['apiKey', 'apiProvider', 'apiModel', 'apiBaseUrl'])
    } catch (error) {
      console.error('[Storage] Failed to clear config:', error)
      throw new Error('Failed to clear configuration')
    }
  }

  /**
   * Check if API key is configured
   */
  async hasAPIKey(): Promise<boolean> {
    const apiKey = await this.getAPIKey()
    return apiKey !== null && apiKey.length > 0
  }
}

// Export singleton instance
export const settingsManager = new SettingsManager()
