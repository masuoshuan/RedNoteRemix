import React from 'react'
import { PenLine } from 'lucide-react'

interface FloatingButtonProps {
  onClick: () => void
}

export const FloatingButton: React.FC<FloatingButtonProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="rn-fixed rn-right-4 rn-top-1/2 rn--translate-y-1/2 rn-bg-xiaohongshu-red rn-text-white rn-px-4 rn-py-3 rn-rounded-full rn-shadow-lg hover:rn-shadow-xl rn-transition-all hover:rn-scale-105 rn-flex rn-items-center rn-gap-2 rn-cursor-pointer rn-z-[10000] focus:rn-outline-none focus:rn-ring-2 focus:rn-ring-xiaohongshu-red focus:rn-ring-offset-2"
      title="RedNote Remix - 仿写笔记"
      aria-label="打开 RedNote Remix 侧边栏"
      type="button"
    >
      <PenLine size={20} aria-hidden="true" />
      <span className="rn-font-medium">仿写</span>
    </button>
  )
}
