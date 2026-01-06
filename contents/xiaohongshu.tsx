import type { PlasmoCSConfig, PlasmoGetStyle } from "plasmo"
import { useEffect, useState } from "react"
import { SidebarContainer } from "../components/SidebarContainer"
import cssText from "data-text:../style.css"

export const config: PlasmoCSConfig = {
  matches: ["https://www.xiaohongshu.com/*"],
  css: []
}

export const getStyle: PlasmoGetStyle = () => {
  const style = document.createElement("style")
  style.textContent = cssText
  return style
}

export const getShadowHostId = () => "rednote-remix-root"

const XiaohongshuContent = () => {
  const [isNoteDetailPage, setIsNoteDetailPage] = useState(false)

  useEffect(() => {
    const checkPage = () => {
      // Check if URL contains /explore/ (note detail page)
      const isExplorePage = window.location.pathname.includes('/explore/')
      
      // Check if note detail modal is open
      const hasNoteModal = document.querySelector('[class*="note-detail"]') !== null ||
                          document.querySelector('[class*="noteDetail"]') !== null ||
                          document.querySelector('[id*="detail"]') !== null

      const isDetailPage = isExplorePage || hasNoteModal
      setIsNoteDetailPage(isDetailPage)
      
      if (isDetailPage) {
        console.log('[RedNote Remix] Note detail page detected')
      }
    }

    // Initial check
    checkPage()

    // Listen for URL changes (SPA navigation)
    const handleUrlChange = () => {
      setTimeout(checkPage, 500) // Delay to allow DOM to update
    }

    window.addEventListener('popstate', handleUrlChange)
    window.addEventListener('pushstate', handleUrlChange)
    window.addEventListener('replacestate', handleUrlChange)

    // Observe DOM changes for modal detection
    const observer = new MutationObserver(() => {
      checkPage()
    })

    observer.observe(document.body, {
      childList: true,
      subtree: true
    })

    // Periodic check as fallback
    const interval = setInterval(checkPage, 2000)

    return () => {
      window.removeEventListener('popstate', handleUrlChange)
      window.removeEventListener('pushstate', handleUrlChange)
      window.removeEventListener('replacestate', handleUrlChange)
      observer.disconnect()
      clearInterval(interval)
    }
  }, [])

  if (!isNoteDetailPage) {
    return null
  }

  return <SidebarContainer />
}

export default XiaohongshuContent
