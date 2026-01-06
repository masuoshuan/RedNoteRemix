import React, { useState, useCallback, useMemo } from 'react'
import { FloatingButton } from './FloatingButton'
import { SidebarPanel } from './SidebarPanel'
import type { ExtractedNote } from '../utils/scraper'
import { extractNoteContent, validateExtractedContent } from '../utils/scraper'

interface SidebarState {
  isExpanded: boolean
  isExtracting: boolean
  extractedData: ExtractedNote | null
  error: string | null
}

export const SidebarContainer: React.FC = () => {
  const [state, setState] = useState<SidebarState>({
    isExpanded: false,
    isExtracting: false,
    extractedData: null,
    error: null
  })

  const toggleSidebar = useCallback(() => {
    setState(prev => ({ ...prev, isExpanded: !prev.isExpanded }))
  }, [])

  const handleExtract = useCallback(async () => {
    setState(prev => ({ ...prev, isExtracting: true, error: null }))
    
    try {
      const data = await extractNoteContent()
      
      if (!validateExtractedContent(data)) {
        throw new Error('提取的内容不完整，请确认您在笔记详情页')
      }
      
      setState(prev => ({
        ...prev,
        extractedData: data,
        isExtracting: false,
        error: null
      }))
    } catch (error) {
      const errorMessage = error instanceof Error 
        ? error.message 
        : '提取失败，请重试'
      
      setState(prev => ({
        ...prev,
        error: errorMessage,
        isExtracting: false,
        extractedData: null
      }))
    }
  }, [])

  const handleClose = useCallback(() => {
    setState({
      isExpanded: false,
      isExtracting: false,
      extractedData: null,
      error: null
    })
  }, [])

  // Memoize the panel to avoid unnecessary re-renders
  const panel = useMemo(() => {
    if (!state.isExpanded) return null
    
    return (
      <SidebarPanel
        onClose={handleClose}
        extractedData={state.extractedData}
        isExtracting={state.isExtracting}
        error={state.error}
        onExtract={handleExtract}
      />
    )
  }, [state.isExpanded, state.extractedData, state.isExtracting, state.error, handleClose, handleExtract])

  return (
    <div className="rn-fixed rn-right-0 rn-top-0 rn-h-full rn-z-[10000]">
      {!state.isExpanded ? (
        <FloatingButton onClick={toggleSidebar} />
      ) : (
        panel
      )}
    </div>
  )
}
