"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { ArrowDown } from "lucide-react"

const heroScenes = [
  {
    src: "/images/calacatta.webp",
    alt: "Résidence Calacatta sur la VDN à Ouest Foire, Dakar",
    motion: "kenburns-zoom-down",
  },
  {
    src: "/images/realisation-salon.png",
    alt: "Grand salon d’apparat en marbre et claustra bois livré par Rassoul Building",
    motion: "kenburns-pan-left",
  },
] as const

const SCENE_DURATION_MS = 6500

export function HeroCinema() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [scrollOffset, setScrollOffset] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroScenes.length)
    }, SCENE_DURATION_MS)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    let rafId = 0
    function handleScroll() {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 900)
        setScrollOffset(y * 0.18)
        rafId = 0
      })
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section className="hero-full" id="accueil" aria-labelledby="hero-title">
      <div
        className="hero-cinema-stage"
        style={{ transform: `translate3d(0, ${scrollOffset}px, 0)` }}
        aria-hidden="true"
      >
        {heroScenes.map((scene, index) => {
          const isActive = index === activeIndex
          return (
            <div
              key={scene.src}
              className={`hero-cinema-slide${isActive ? " is-active" : ""} ${scene.motion}`}
            >
              <Image
                src={scene.src}
                alt={scene.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="hero-bg-img"
              />
            </div>
          )
        })}
      </div>

      <div className="hero-light-sweep" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />

      <div className="container-main hero-inner">
        <div className="hero-text">
          <h1 id="hero-title" className="hero-anim-2">
            L’immobilier de standing,
            <br />
            pensé pour durer à Dakar.
          </h1>
        </div>

        <div className="hero-right-controls hero-anim-4">
          <a
            className="hero-scroll-pill"
            href="#qui-sommes-nous"
            aria-label="Découvrir Rassoul Building"
          >
            <ArrowDown size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
