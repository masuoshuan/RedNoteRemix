import React from 'react'

interface LoadingSkeletonProps {
  type: 'extraction' | 'generation'
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({ type }) => {
  return (
    <div className="rn-space-y-4 rn-animate-pulse">
      {type === 'extraction' ? (
        <>
          <div className="rn-text-center rn-py-8">
            <div className="rn-inline-block rn-w-16 rn-h-16 rn-border-4 rn-border-xiaohongshu-red rn-border-t-transparent rn-rounded-full rn-animate-spin"></div>
            <p className="rn-mt-4 rn-text-gray-600">正在抓取笔记内容...</p>
          </div>
        </>
      ) : (
        <>
          <div className="rn-text-center rn-py-8">
            <div className="rn-inline-block rn-w-16 rn-h-16 rn-border-4 rn-border-xiaohongshu-red rn-border-t-transparent rn-rounded-full rn-animate-spin"></div>
            <p className="rn-mt-4 rn-text-gray-600">AI 正在生成内容...</p>
            <p className="rn-mt-2 rn-text-sm rn-text-gray-500">这可能需要几秒钟</p>
          </div>
          <div className="rn-space-y-3">
            <div className="rn-h-4 rn-bg-gray-200 rn-rounded rn-w-3/4"></div>
            <div className="rn-h-4 rn-bg-gray-200 rn-rounded"></div>
            <div className="rn-h-4 rn-bg-gray-200 rn-rounded rn-w-5/6"></div>
            <div className="rn-h-4 rn-bg-gray-200 rn-rounded rn-w-2/3"></div>
          </div>
        </>
      )}
    </div>
  )
}
