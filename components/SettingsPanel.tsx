import React, { useState, useEffect } from 'react'
import { Settings, Save, Trash2, X } from 'lucide-react'
import { settingsManager, type AIConfig } from '../utils/storage'
import { SuccessMessage } from './SuccessMessage'
import { ErrorMessage } from './ErrorMessage'

interface SettingsPanelProps {
  onClose: () => void
  onConfigSaved?: () => void
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ onClose, onConfigSaved }) => {
  const [apiKey, setApiKey] = useState('')
  const [provider, setProvider] = useState<'openai' | 'deepseek' | 'volcengine'>('volcengine')
  const [model, setModel] = useState('')
  const [baseUrl, setBaseUrl] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Volcengine model options
  const volcengineModels = [
    { value: 'deepseek-v3-2-251201', label: 'DeepSeek V3.2' },
    { value: 'deepseek-v3-1-terminus', label: 'DeepSeek V3.1 Terminus' },
    { value: 'deepseek-v3-1-250821', label: 'DeepSeek V3.1' },
    { value: 'doubao-seed-1-8-251215', label: '豆包 Seed 1.8' },
    { value: 'doubao-seed-1-6-flash', label: '豆包 Seed 1.6 Flash' },
    { value: 'doubao-seed-1-6-vision-250815', label: '豆包 Vision' },
    { value: 'kimi-k2-250905', label: 'Kimi K2' }
  ]

  useEffect(() => {
    loadConfig()
  }, [])

  const loadConfig = async () => {
    try {
      const config = await settingsManager.getConfig()
      if (config) {
        setApiKey(config.apiKey)
        setProvider(config.provider)
        setModel(config.model || '')
        setBaseUrl(config.baseUrl || '')
      }
    } catch (err) {
      setError('加载配置失败')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    if (!apiKey.trim()) {
      setError('请输入 API Key')
      return
    }

    // Validate base URL for Volcengine
    if (provider === 'volcengine' && !baseUrl.trim()) {
      setError('请输入火山引擎 Base URL')
      return
    }

    setSaving(true)
    setError(null)

    try {
      const config: AIConfig = {
        apiKey: apiKey.trim(),
        provider,
        model: model.trim() || undefined,
        baseUrl: baseUrl.trim() || undefined
      }
      
      console.log('[SettingsPanel] Saving config:', { ...config, apiKey: '***' })
      
      await settingsManager.setConfig(config)
      
      console.log('[SettingsPanel] Config saved successfully')
      
      setSuccess(true)
      setTimeout(() => {
        setSuccess(false)
        onConfigSaved?.()
      }, 1500)
    } catch (err) {
      console.error('[SettingsPanel] Save error:', err)
      const errorMessage = err instanceof Error ? err.message : '保存配置失败'
      setError(errorMessage)
    } finally {
      setSaving(false)
    }
  }

  const handleClear = async () => {
    if (!confirm('确定要清除所有配置吗？')) {
      return
    }

    try {
      await settingsManager.clearConfig()
      setApiKey('')
      setProvider('volcengine')
      setModel('')
      setBaseUrl('')
      setSuccess(true)
      setTimeout(() => setSuccess(false), 1500)
    } catch (err) {
      setError('清除配置失败')
    }
  }

  // Set default values when provider changes
  const handleProviderChange = (newProvider: 'openai' | 'deepseek' | 'volcengine') => {
    setProvider(newProvider)
    
    if (newProvider === 'volcengine') {
      if (!baseUrl) {
        setBaseUrl('https://ark.cn-beijing.volces.com/api/v3')
      }
      if (!model) {
        setModel('deepseek-v3-2-251201')
      }
    } else {
      setBaseUrl('')
      setModel('')
    }
  }

  if (loading) {
    return (
      <div className="rn-fixed rn-inset-0 rn-bg-black rn-bg-opacity-50 rn-flex rn-items-center rn-justify-center rn-z-[10001]">
        <div className="rn-bg-white rn-rounded-lg rn-p-6 rn-w-96">
          <p className="rn-text-center rn-text-gray-600">加载中...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="rn-fixed rn-inset-0 rn-bg-black rn-bg-opacity-50 rn-flex rn-items-center rn-justify-center rn-z-[10001]">
      <div className="rn-bg-white rn-rounded-lg rn-shadow-xl rn-w-full rn-max-w-md rn-max-h-[90vh] rn-overflow-y-auto">
        {/* Header */}
        <div className="rn-flex rn-items-center rn-justify-between rn-p-4 rn-border-b">
          <div className="rn-flex rn-items-center rn-gap-2">
            <Settings size={20} className="rn-text-xiaohongshu-red" />
            <h2 className="rn-text-lg rn-font-bold rn-text-gray-800">API 配置</h2>
          </div>
          <button
            onClick={onClose}
            className="rn-p-1 hover:rn-bg-gray-100 rn-rounded rn-transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="rn-p-4 rn-space-y-4">
          {success && (
            <SuccessMessage
              message="配置已保存！"
              onDismiss={() => setSuccess(false)}
            />
          )}

          {error && (
            <ErrorMessage
              message={error}
              onRetry={() => setError(null)}
            />
          )}

          {/* Provider Selection */}
          <div>
            <label className="rn-block rn-text-sm rn-font-medium rn-text-gray-700 rn-mb-2">
              API 提供商
            </label>
            <select
              value={provider}
              onChange={(e) => handleProviderChange(e.target.value as 'openai' | 'deepseek' | 'volcengine')}
              className="rn-w-full rn-px-3 rn-py-2 rn-border rn-border-gray-300 rn-rounded-lg focus:rn-outline-none focus:rn-ring-2 focus:rn-ring-xiaohongshu-red focus:rn-border-transparent rn-text-sm"
            >
              <option value="volcengine">火山引擎 (Volcengine)</option>
              <option value="openai">OpenAI</option>
              <option value="deepseek">DeepSeek</option>
            </select>
          </div>

          {/* Base URL Input (for Volcengine) */}
          {provider === 'volcengine' && (
            <div>
              <label className="rn-block rn-text-sm rn-font-medium rn-text-gray-700 rn-mb-2">
                Base URL
              </label>
              <input
                type="text"
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                placeholder="https://ark.cn-beijing.volces.com/api/v3"
                className="rn-w-full rn-px-3 rn-py-2 rn-border rn-border-gray-300 rn-rounded-lg focus:rn-outline-none focus:rn-ring-2 focus:rn-ring-xiaohongshu-red focus:rn-border-transparent rn-text-sm"
              />
              <p className="rn-mt-1 rn-text-xs rn-text-gray-500">
                火山引擎 API 端点地址
              </p>
            </div>
          )}

          {/* API Key Input */}
          <div>
            <label className="rn-block rn-text-sm rn-font-medium rn-text-gray-700 rn-mb-2">
              API Key
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder={
                provider === 'volcengine' 
                  ? 'e2e894dc-xxxx-xxxx-xxxx-xxxxxxxxxxxx'
                  : provider === 'openai' 
                  ? 'sk-...' 
                  : 'sk-...'
              }
              className="rn-w-full rn-px-3 rn-py-2 rn-border rn-border-gray-300 rn-rounded-lg focus:rn-outline-none focus:rn-ring-2 focus:rn-ring-xiaohongshu-red focus:rn-border-transparent rn-text-sm"
            />
            <p className="rn-mt-1 rn-text-xs rn-text-gray-500">
              {provider === 'volcengine'
                ? '在火山引擎控制台获取 API Key'
                : provider === 'openai' 
                ? '在 platform.openai.com 获取 API Key'
                : '在 platform.deepseek.com 获取 API Key'}
            </p>
          </div>

          {/* Model Input */}
          <div>
            <label className="rn-block rn-text-sm rn-font-medium rn-text-gray-700 rn-mb-2">
              模型名称
            </label>
            {provider === 'volcengine' ? (
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="rn-w-full rn-px-3 rn-py-2 rn-border rn-border-gray-300 rn-rounded-lg focus:rn-outline-none focus:rn-ring-2 focus:rn-ring-xiaohongshu-red focus:rn-border-transparent rn-text-sm"
              >
                <option value="">选择模型</option>
                {volcengineModels.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder={provider === 'openai' ? 'gpt-4' : 'deepseek-chat'}
                className="rn-w-full rn-px-3 rn-py-2 rn-border rn-border-gray-300 rn-rounded-lg focus:rn-outline-none focus:rn-ring-2 focus:rn-ring-xiaohongshu-red focus:rn-border-transparent rn-text-sm"
              />
            )}
            <p className="rn-mt-1 rn-text-xs rn-text-gray-500">
              {provider === 'volcengine' 
                ? '选择要使用的模型'
                : '留空使用默认模型'}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="rn-flex rn-gap-2 rn-pt-2">
            <button
              onClick={handleSave}
              disabled={saving}
              className="rn-flex-1 rn-flex rn-items-center rn-justify-center rn-gap-2 rn-px-4 rn-py-2 rn-bg-xiaohongshu-red rn-text-white rn-rounded-lg hover:rn-bg-red-600 disabled:rn-opacity-50 disabled:rn-cursor-not-allowed rn-transition-colors"
            >
              <Save size={16} />
              {saving ? '保存中...' : '保存配置'}
            </button>
            <button
              onClick={handleClear}
              disabled={saving}
              className="rn-px-4 rn-py-2 rn-border rn-border-gray-300 rn-text-gray-700 rn-rounded-lg hover:rn-bg-gray-50 disabled:rn-opacity-50 disabled:rn-cursor-not-allowed rn-transition-colors"
            >
              <Trash2 size={16} className="rn-inline" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
