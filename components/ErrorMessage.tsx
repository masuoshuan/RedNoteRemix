import React from 'react'
import { AlertCircle, RefreshCw } from 'lucide-react'

interface ErrorMessageProps {
  message: string
  onRetry?: () => void
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  return (
    <div className="rn-bg-red-50 rn-border rn-border-red-200 rn-rounded-lg rn-p-4">
      <div className="rn-flex rn-items-start rn-gap-3">
        <AlertCircle className="rn-text-red-500 rn-flex-shrink-0 rn-mt-0.5" size={20} />
        <div className="rn-flex-1">
          <p className="rn-text-red-800 rn-text-sm">{message}</p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="rn-mt-3 rn-flex rn-items-center rn-gap-2 rn-text-sm rn-text-red-600 hover:rn-text-red-700 rn-font-medium"
            >
              <RefreshCw size={16} />
              重试
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
