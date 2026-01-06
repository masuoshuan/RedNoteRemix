import React, { useEffect } from 'react'
import { CheckCircle } from 'lucide-react'

interface SuccessMessageProps {
  message: string
  onDismiss?: () => void
  autoHideDuration?: number
}

export const SuccessMessage: React.FC<SuccessMessageProps> = ({
  message,
  onDismiss,
  autoHideDuration = 3000
}) => {
  useEffect(() => {
    if (onDismiss && autoHideDuration > 0) {
      const timer = setTimeout(() => {
        onDismiss()
      }, autoHideDuration)
      return () => clearTimeout(timer)
    }
  }, [onDismiss, autoHideDuration])

  return (
    <div className="rn-bg-green-50 rn-border rn-border-green-200 rn-rounded-lg rn-p-4 rn-animate-fade-in">
      <div className="rn-flex rn-items-center rn-gap-3">
        <CheckCircle className="rn-text-green-500 rn-flex-shrink-0" size={20} />
        <p className="rn-text-green-800 rn-text-sm rn-font-medium">{message}</p>
      </div>
    </div>
  )
}
