import type { ReactNode } from "react"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

type SiteLayoutProps = {
  children: ReactNode
  transparentHeader?: boolean
}

export function SiteLayout({ children, transparentHeader = true }: SiteLayoutProps) {
  return (
    <>
      <SiteHeader transparentOverHero={transparentHeader} />
      <main>{children}</main>
      <SiteFooter />
    </>
  )
}
