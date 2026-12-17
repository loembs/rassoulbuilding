"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react"
import { ScrollProgressBar } from "@/components/reveal"
import { getWhatsAppUrl, siteInfo } from "@/lib/site-content"

const navGroups = [
  {
    label: "Projets",
    href: "/nos-projets/",
    id: "menu-projets",
    links: [
      { label: "Résidence Calacatta · RASSOUL", href: "/nos-projets/calacatta/" },
      { label: "Projet ONYX · Mermoz", href: "/nos-projets/onyx/" },
      { label: "Cité RASSOUL VDN 3", href: "/nos-projets/cite-rassoul-vdn-3/" },
    ],
  },
  {
    label: "Expertises",
    href: "/nos-activites/",
    id: "menu-activites",
    links: [
      { label: "Promotion immobilière & partenariat", href: "/nos-activites/promotion-immobiliere-partenariat/" },
      { label: "Marchand de biens", href: "/nos-activites/marchand-de-bien/" },
      { label: "Second œuvre & finitions", href: "/nos-activites/second-oeuvre/" },
      { label: "Gestion immobilière & syndic", href: "/nos-activites/gestion-immobiliere-syndic/" },
    ],
  },
]

type SiteHeaderProps = {
  transparentOverHero?: boolean
}

export function SiteHeader({ transparentOverHero = false }: SiteHeaderProps) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const isTransparent = transparentOverHero && !scrolled && !menuOpen

  function handleNavClick(href?: string) {
    setMenuOpen(false)
    setOpenGroup(null)
    if (href) {
      const normalizedCurrent = pathname.replace(/\/$/, "") || "/"
      const normalizedTarget = href.replace(/\/$/, "") || "/"
      if (normalizedCurrent === normalizedTarget) {
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" })
      }
    }
  }

  return (
    <>
      <ScrollProgressBar />
      <header className={`site-header ${isTransparent ? "is-transparent" : "is-solid"}`}>
      <div className="top-bar">
        <div className="container-main top-bar-inner">
          <div className="top-bar-contacts">
            <a href={siteInfo.phonePrimaryHref}>
              <Phone size={13} aria-hidden="true" />
              {siteInfo.phonePrimary}
            </a>
            <a href={siteInfo.phoneSecondaryHref} className="top-bar-phone-secondary">
              {siteInfo.phoneSecondary}
            </a>
            <a href={`mailto:${siteInfo.email}`} className="top-bar-email">
              <Mail size={13} aria-hidden="true" />
              {siteInfo.email}
            </a>
          </div>
          <div className="top-bar-right">
            <span>Mermoz, Dakar · Sénégal</span>
            <a
              href={getWhatsAppUrl("Bonjour Rassoul Building, je souhaite obtenir des renseignements sur vos programmes immobiliers à Dakar.")}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="container-main nav-bar-inner">
        <Link className="brand-link" href="/" aria-label="Rassoul Building, Accueil" onClick={() => handleNavClick("/")}>
          <span className="brand-logo-box">
            <Image
              src="/images/rassoul-logo-transparent.png"
              alt="Rassoul Building"
              width={227}
              height={223}
              priority
              className="brand-logo-img"
            />
          </span>
          <span className="brand-wordmark">
            <strong>RASSOUL BUILDING</strong>
            <span>Promoteur immobilier Dakar</span>
          </span>
        </Link>

        <button
          className="menu-mobile-btn"
          type="button"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>

        <nav className={`main-nav${menuOpen ? " is-open" : ""}`} id="main-navigation" aria-label="Menu principal">
          <Link
            href="/visions-valeurs/"
            className={pathname.startsWith("/visions-valeurs") ? "is-active" : undefined}
            onClick={() => handleNavClick("/visions-valeurs/")}
          >
            À propos
          </Link>

          {navGroups.map((group) => {
            const groupActive = pathname.startsWith(group.href.replace(/\/$/, ""))
            return (
              <div
                className={`nav-dropdown${openGroup === group.id ? " is-open" : ""}${groupActive ? " is-active" : ""}`}
                key={group.id}
              >
                <div className="nav-dropdown-trigger">
                  <Link href={group.href} onClick={() => handleNavClick(group.href)}>
                    {group.label}
                  </Link>
                  <button
                    type="button"
                    className="nav-dropdown-btn"
                    aria-label={`Ouvrir le sous-menu ${group.label}`}
                    aria-expanded={openGroup === group.id}
                    onClick={() => setOpenGroup((cur) => (cur === group.id ? null : group.id))}
                  >
                    <ChevronDown size={14} aria-hidden="true" />
                  </button>
                </div>
                <div className="nav-dropdown-menu" id={group.id}>
                  {group.links.map((item) => (
                    <Link href={item.href} key={item.href} onClick={() => handleNavClick(item.href)}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}

          <Link
            href="/realisations/"
            className={pathname.startsWith("/realisations") ? "is-active" : undefined}
            onClick={() => handleNavClick("/realisations/")}
          >
            Réalisations
          </Link>

          <Link
            href="/contact/"
            className="nav-cta-link"
            onClick={() => handleNavClick("/contact/")}
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
    </>
  )
}
