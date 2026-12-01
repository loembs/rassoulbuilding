"use client"

import { usePathname } from "next/navigation"
import { useEffect } from "react"

export function ScrollToTop() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.location.hash) return

    const resetScroll = () => {
      const html = document.documentElement
      const previousBehavior = html.style.scrollBehavior
      html.style.scrollBehavior = "auto"
      window.scrollTo(0, 0)
      html.scrollTop = 0
      document.body.scrollTop = 0
      html.style.scrollBehavior = previousBehavior
    }

    resetScroll()
    const rafId = window.requestAnimationFrame(resetScroll)
    const timeoutId = window.setTimeout(resetScroll, 60)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.clearTimeout(timeoutId)
    }
  }, [pathname])

  return null
}
