import React from 'react'
import type { ExtractedNote } from '../utils/scraper'
import { FileText, Hash, BarChart3 } from 'lucide-react'

interface ReferenceSectionProps {
  data: ExtractedNote
}

export const ReferenceSection: React.FC<ReferenceSectionProps> = ({ data }) => {
  return (
    <div className="rn-bg-gray-50 rn-rounded-lg rn-p-4 rn-space-y-3">
      <div className="rn-flex rn-items-center rn-gap-2 rn-text-gray-700 rn-font-medium rn-mb-3">
        <FileText size={18} />
        <span>参考笔记</span>
      </div>

      {/* Title */}
      <div>
        <label className="rn-block rn-text-xs rn-text-gray-500 rn-mb-1">原笔记标题</label>
        <div className="rn-bg-white rn-rounded rn-p-3 rn-text-sm rn-text-gray-800 rn-border rn-border-gray-200">
          {data.title}
        </div>
      </div>

      {/* Metadata Summary */}
      <div>
        <label className="rn-block rn-text-xs rn-text-gray-500 rn-mb-2">
          <BarChart3 size={14} className="rn-inline rn-mr-1" />
          风格特征
        </label>
        <div className="rn-grid rn-grid-cols-2 rn-gap-2 rn-text-xs">
          <div className="rn-bg-white rn-rounded rn-p-2 rn-border rn-border-gray-200">
            <span className="rn-text-gray-500">Emoji:</span>
            <span className="rn-ml-1 rn-font-medium">{data.metadata.emojiCount} 个</span>
          </div>
          <div className="rn-bg-white rn-rounded rn-p-2 rn-border rn-border-gray-200">
            <span className="rn-text-gray-500">段落:</span>
            <span className="rn-ml-1 rn-font-medium">{data.metadata.paragraphCount} 段</span>
          </div>
          <div className="rn-bg-white rn-rounded rn-p-2 rn-border rn-border-gray-200">
            <span className="rn-text-gray-500">平均长度:</span>
            <span className="rn-ml-1 rn-font-medium">{data.metadata.averageParagraphLength} 字</span>
          </div>
          <div className="rn-bg-white rn-rounded rn-p-2 rn-border rn-border-gray-200">
            <span className="rn-text-gray-500">编号列表:</span>
            <span className="rn-ml-1 rn-font-medium">{data.metadata.hasNumberedList ? '是' : '否'}</span>
          </div>
        </div>
      </div>

      {/* Tags */}
      {data.tags.length > 0 && (
        <div>
          <label className="rn-block rn-text-xs rn-text-gray-500 rn-mb-2">
            <Hash size={14} className="rn-inline rn-mr-1" />
            标签
          </label>
          <div className="rn-flex rn-flex-wrap rn-gap-2">
            {data.tags.map((tag, index) => (
              <span
                key={index}
                className="rn-bg-white rn-text-gray-700 rn-text-xs rn-px-2 rn-py-1 rn-rounded rn-border rn-border-gray-200"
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
