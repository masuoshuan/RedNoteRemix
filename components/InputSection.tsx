import React from 'react'
import { Sparkles, Target } from 'lucide-react'

interface InputSectionProps {
  userTopic: string
  sellingPoints: string
  onTopicChange: (value: string) => void
  onSellingPointsChange: (value: string) => void
}

export const InputSection: React.FC<InputSectionProps> = ({
  userTopic,
  sellingPoints,
  onTopicChange,
  onSellingPointsChange
}) => {
  return (
    <div className="rn-space-y-4">
      <div className="rn-flex rn-items-center rn-gap-2 rn-text-gray-700 rn-font-medium rn-mb-3">
        <Sparkles size={18} className="rn-text-xiaohongshu-red" aria-hidden="true" />
        <span>创作你的内容</span>
      </div>

      {/* Topic Input */}
      <div>
        <label 
          htmlFor="user-topic"
          className="rn-block rn-text-sm rn-font-medium rn-text-gray-700 rn-mb-2"
        >
          <Target size={14} className="rn-inline rn-mr-1" aria-hidden="true" />
          我的产品/主题
        </label>
        <input
          id="user-topic"
          type="text"
          value={userTopic}
          onChange={(e) => onTopicChange(e.target.value)}
          placeholder="例如：美白精华、健身课程、旅行攻略..."
          className="rn-w-full rn-px-3 rn-py-2 rn-border rn-border-gray-300 rn-rounded-lg focus:rn-outline-none focus:rn-ring-2 focus:rn-ring-xiaohongshu-red focus:rn-border-transparent rn-text-sm"
          aria-required="true"
          aria-describedby="topic-hint"
        />
        <span id="topic-hint" className="rn-sr-only">
          请输入您的产品或主题名称
        </span>
      </div>

      {/* Selling Points Textarea */}
      <div>
        <label 
          htmlFor="selling-points"
          className="rn-block rn-text-sm rn-font-medium rn-text-gray-700 rn-mb-2"
        >
          核心卖点
          <span className="rn-text-xs rn-text-gray-500 rn-ml-2">(每行一个，2-3个)</span>
        </label>
        <textarea
          id="selling-points"
          value={sellingPoints}
          onChange={(e) => onSellingPointsChange(e.target.value)}
          placeholder="例如：&#10;快速见效，7天美白&#10;天然成分，温和不刺激&#10;性价比高，学生党必备"
          rows={4}
          className="rn-w-full rn-px-3 rn-py-2 rn-border rn-border-gray-300 rn-rounded-lg focus:rn-outline-none focus:rn-ring-2 focus:rn-ring-xiaohongshu-red focus:rn-border-transparent rn-text-sm rn-resize-none"
          aria-required="true"
          aria-describedby="points-hint"
        />
        <span id="points-hint" className="rn-sr-only">
          请输入2到3个核心卖点，每行一个
        </span>
      </div>
    </div>
  )
}
