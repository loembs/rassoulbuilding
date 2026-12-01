"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { ArrowRight } from "lucide-react"

export function AboutShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [parallax, setParallax] = useState(0)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true)
          observer.unobserve(node)
        }
      },
      { threshold: 0.18 }
    )
    observer.observe(node)

    let rafId = 0
    function onScroll() {
      if (rafId || !sectionRef.current) return
      rafId = window.requestAnimationFrame(() => {
        if (sectionRef.current) {
          const rect = sectionRef.current.getBoundingClientRect()
          const vh = window.innerHeight || 800
          const centerRatio = (rect.top + rect.height / 2 - vh / 2) / vh
          setParallax(Math.max(-24, Math.min(24, centerRatio * -28)))
        }
        rafId = 0
      })
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div ref={sectionRef} className={`about-original-grid${visible ? " is-visible" : ""}`}>
      <div className="about-original-copy">
        <span className="about-year-mark" aria-hidden="true">2001</span>

        <div className="about-accent-block">
          <span className="about-vertical-gold" aria-hidden="true" />
          <div>
            <p className="about-lead">
              Promoteur immobilier à Dakar depuis 2001, nous réalisons des résidences de standing pensées pour durer.
            </p>
            <p className="about-body">
              De la sélection des matériaux jusqu’à la remise des clés, nous conjuguons emplacement, finitions soignées et confort de vie.
            </p>
          </div>
        </div>

        <div className="about-cta-wrap">
          <Link className="btn-primary" href="/visions-valeurs/">
            En savoir plus <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="about-collage">
        <div
          className="about-collage-main"
          style={{ transform: `translate3d(0, ${parallax * 0.45}px, 0)` }}
        >
          <Image
            src="/images/residence-detail.jpg"
            alt="Espace d’accueil ONYX by Rassoul en bois noyer et marbre à Mermoz"
            fill
            sizes="(max-width: 860px) 100vw, 44vw"
          />
        </div>

        <div
          className="about-collage-inset"
          style={{ transform: `translate3d(0, ${parallax * -0.9}px, 0)` }}
        >
          <Image
            src="/images/realisation-salon.png"
            alt="Intérieur en marbre veiné et claustra bois livré par Rassoul Building"
            fill
            sizes="(max-width: 860px) 60vw, 22vw"
          />
        </div>
      </div>
    </div>
  )
}
