import React, { useState } from 'react'
import type { GenerationResult } from '../utils/ai'
import { Copy, Check, Hash } from 'lucide-react'
import { SuccessMessage } from './SuccessMessage'

interface OutputSectionProps {
  content: GenerationResult
}

export const OutputSection: React.FC<OutputSectionProps> = ({ content }) => {
  const [copied, setCopied] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleCopy = async () => {
    try {
      let textToCopy = `${content.title}\n\n${content.body}`
      
      // Add tags if available
      if (content.tags && content.tags.length > 0) {
        const tagsText = content.tags.map(tag => `#${tag}`).join(' ')
        textToCopy += `\n\n${tagsText}`
      }
      
      await navigator.clipboard.writeText(textToCopy)
      setCopied(true)
      setShowSuccess(true)
      setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  return (
    <div className="rn-space-y-4">
      <div className="rn-flex rn-items-center rn-justify-between">
        <h3 className="rn-text-gray-700 rn-font-medium">✨ 生成结果</h3>
        <button
          onClick={handleCopy}
          className="rn-flex rn-items-center rn-gap-2 rn-px-3 rn-py-1.5 rn-bg-xiaohongshu-red rn-text-white rn-text-sm rn-rounded-lg hover:rn-bg-red-600 rn-transition-colors"
        >
          {copied ? (
            <>
              <Check size={16} />
              已复制
            </>
          ) : (
            <>
              <Copy size={16} />
              一键复制
            </>
          )}
        </button>
      </div>

      {showSuccess && (
        <SuccessMessage
          message="内容已复制到剪贴板！"
          onDismiss={() => setShowSuccess(false)}
        />
      )}

      {/* Generated Title */}
      <div>
        <label className="rn-block rn-text-xs rn-text-gray-500 rn-mb-2">标题</label>
        <div className="rn-bg-gradient-to-r rn-from-red-50 rn-to-pink-50 rn-rounded-lg rn-p-4 rn-border rn-border-red-100">
          <p className="rn-text-gray-800 rn-font-medium">{content.title}</p>
        </div>
      </div>

      {/* Generated Body */}
      <div>
        <label className="rn-block rn-text-xs rn-text-gray-500 rn-mb-2">正文</label>
        <div className="rn-bg-white rn-rounded-lg rn-p-4 rn-border rn-border-gray-200 rn-max-h-96 rn-overflow-y-auto">
          <p className="rn-text-gray-800 rn-text-sm rn-whitespace-pre-wrap rn-leading-relaxed">
            {content.body}
          </p>
        </div>
      </div>

      {/* Generated Tags */}
      {content.tags && content.tags.length > 0 && (
        <div>
          <label className="rn-block rn-text-xs rn-text-gray-500 rn-mb-2">
            <Hash size={14} className="rn-inline rn-mr-1" />
            推荐标签
          </label>
          <div className="rn-flex rn-flex-wrap rn-gap-2">
            {content.tags.map((tag, index) => (
              <span
                key={index}
                className="rn-bg-gradient-to-r rn-from-red-50 rn-to-pink-50 rn-text-xiaohongshu-red rn-text-xs rn-px-3 rn-py-1.5 rn-rounded-full rn-border rn-border-red-100 rn-font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
