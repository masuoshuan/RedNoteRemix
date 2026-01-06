import React, { useState, useEffect, useCallback } from 'react'
import { X, Settings as SettingsIcon } from 'lucide-react'
import type { ExtractedNote } from '../utils/scraper'
import type { GenerationResult } from '../utils/ai'
import { ReferenceSection } from './ReferenceSection'
import { InputSection } from './InputSection'
import { OutputSection } from './OutputSection'
import { LoadingSkeleton } from './LoadingSkeleton'
import { ErrorMessage } from './ErrorMessage'
import { SettingsPanel } from './SettingsPanel'
import { settingsManager, type AIConfig } from '../utils/storage'
import { createAIGenerator } from '../utils/ai'

interface SidebarPanelProps {
  onClose: () => void
  extractedData: ExtractedNote | null
  isExtracting: boolean
  error: string | null
  onExtract: () => void
}

// Debounce hook for input optimization
const useDebounce = <T,>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

export const SidebarPanel: React.FC<SidebarPanelProps> = ({
  onClose,
  extractedData,
  isExtracting,
  error,
  onExtract
}) => {
  const [userTopic, setUserTopic] = useState('')
  const [sellingPoints, setSellingPoints] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState<GenerationResult | null>(null)
  const [generationError, setGenerationError] = useState<string | null>(null)
  const [apiConfig, setApiConfig] = useState<AIConfig | null>(null)
  const [showSettings, setShowSettings] = useState(false)

  // Debounce inputs to reduce re-renders
  const debouncedTopic = useDebounce(userTopic, 300)
  const debouncedPoints = useDebounce(sellingPoints, 300)

  useEffect(() => {
    loadConfig()
  }, [])

  const loadConfig = async () => {
    const config = await settingsManager.getConfig()
    setApiConfig(config)
  }

  const handleGenerate = useCallback(async () => {
    if (!apiConfig) {
      setShowSettings(true)
      return
    }

    if (!extractedData) {
      setGenerationError('请先抓取笔记内容')
      return
    }

    const points = debouncedPoints.split('\n').filter(p => p.trim())
    if (!debouncedTopic.trim() || points.length < 2) {
      setGenerationError('请填写完整的产品主题和至少2个卖点')
      return
    }

    setIsGenerating(true)
    setGenerationError(null)
    setGeneratedContent(null)

    try {
      const generator = createAIGenerator(apiConfig)
      const result = await generator.generate({
        originalNote: extractedData,
        userTopic: debouncedTopic.trim(),
        sellingPoints: points
      })
      setGeneratedContent(result)
    } catch (error) {
      const errorMessage = error instanceof Error
        ? error.message
        : '生成失败，请重试'
      setGenerationError(errorMessage)
    } finally {
      setIsGenerating(false)
    }
  }, [apiConfig, extractedData, debouncedTopic, debouncedPoints])

  const isGenerateDisabled = !debouncedTopic.trim() || 
    !debouncedPoints.trim() || 
    isGenerating ||
    !extractedData

  return (
    <>
      <div className="rn-w-[350px] rn-h-full rn-bg-white rn-shadow-2xl rn-flex rn-flex-col">
        {/* Header */}
        <div className="rn-p-4 rn-border-b rn-flex rn-items-center rn-justify-between rn-bg-gradient-to-r rn-from-xiaohongshu-red rn-to-red-500">
          <h2 className="rn-text-lg rn-font-bold rn-text-white rn-flex rn-items-center rn-gap-2">
            🖊️ RedNote Remix
          </h2>
          <div className="rn-flex rn-items-center rn-gap-2">
            <button
              onClick={() => setShowSettings(true)}
              className="rn-p-1.5 hover:rn-bg-white hover:rn-bg-opacity-20 rn-rounded rn-transition-colors"
              title="设置"
            >
              <SettingsIcon size={18} className="rn-text-white" />
            </button>
            <button
              onClick={onClose}
              className="rn-p-1.5 hover:rn-bg-white hover:rn-bg-opacity-20 rn-rounded rn-transition-colors"
              title="关闭"
            >
              <X size={18} className="rn-text-white" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="rn-flex-1 rn-overflow-y-auto rn-p-4 rn-space-y-4">
          {/* API Key Warning */}
          {!apiConfig && (
            <div className="rn-bg-yellow-50 rn-border rn-border-yellow-200 rn-rounded-lg rn-p-3">
              <p className="rn-text-sm rn-text-yellow-800 rn-mb-2">
                ⚠️ 请先配置 API Key
              </p>
              <button
                onClick={() => setShowSettings(true)}
                className="rn-text-sm rn-text-yellow-700 rn-underline hover:rn-text-yellow-900"
              >
                点击配置
              </button>
            </div>
          )}

          {/* Extract Section */}
          {!extractedData && !isExtracting && (
            <div>
              <button
                onClick={onExtract}
                className="rn-w-full rn-bg-xiaohongshu-red rn-text-white rn-py-3 rn-rounded-lg hover:rn-bg-red-600 rn-transition-colors rn-font-medium"
              >
                📝 抓取当前笔记
              </button>
              <p className="rn-mt-2 rn-text-xs rn-text-gray-500 rn-text-center">
                点击按钮提取当前笔记的内容和风格
              </p>
            </div>
          )}

          {/* Loading State */}
          {isExtracting && <LoadingSkeleton type="extraction" />}

          {/* Error State */}
          {error && <ErrorMessage message={error} onRetry={onExtract} />}

          {/* Reference Section */}
          {extractedData && <ReferenceSection data={extractedData} />}

          {/* Input Section */}
          {extractedData && (
            <InputSection
              userTopic={userTopic}
              sellingPoints={sellingPoints}
              onTopicChange={setUserTopic}
              onSellingPointsChange={setSellingPoints}
            />
          )}

          {/* Generate Button */}
          {extractedData && (
            <button
              onClick={handleGenerate}
              disabled={isGenerateDisabled}
              className="rn-w-full rn-bg-xiaohongshu-red rn-text-white rn-py-3 rn-rounded-lg hover:rn-bg-red-600 disabled:rn-opacity-50 disabled:rn-cursor-not-allowed rn-transition-colors rn-font-medium"
            >
              {isGenerating ? '生成中...' : '✨ AI 生成同款爆文'}
            </button>
          )}

          {/* Generation Loading */}
          {isGenerating && <LoadingSkeleton type="generation" />}

          {/* Generation Error */}
          {generationError && (
            <ErrorMessage message={generationError} onRetry={handleGenerate} />
          )}

          {/* Output Section */}
          {generatedContent && <OutputSection content={generatedContent} />}
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <SettingsPanel
          onClose={() => setShowSettings(false)}
          onConfigSaved={() => {
            loadConfig()
            setShowSettings(false)
          }}
        />
      )}
    </>
  )
}
