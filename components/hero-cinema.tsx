"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { ArrowDown, Pause, Play } from "lucide-react"

const heroScenes = [
  {
    src: "/images/promotion.webp",
    alt: "Architecture résidentielle contemporaine signée Rassoul Building au Sénégal",
    caption: "Architecture contemporaine · Dakar",
    motion: "kenburns-pan-right",
  },
  {
    src: "/images/hero-syndic.png",
    alt: "Résidences contemporaines en blanc, bois et marron profond signées Rassoul Building",
    caption: "Résidences contemporaines · Dakar",
    motion: "kenburns-zoom-up",
  },
  {
    src: "/images/realisation-salon.png",
    alt: "Grand salon en marbre veiné et claustra bois livré par Rassoul Building",
    caption: "Finitions & marbre · Réalisation livrée",
    motion: "kenburns-pan-left",
  },
  {
    src: "/images/calacatta.webp",
    alt: "Résidence Calacatta sur la VDN à Ouest Foire, Dakar",
    caption: "Résidence Calacatta · Ouest Foire VDN",
    motion: "kenburns-zoom-down",
  },
] as const

const SCENE_DURATION_MS = 6500

export function HeroCinema() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [scrollOffset, setScrollOffset] = useState(0)

  useEffect(() => {
    if (isPaused) return
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroScenes.length)
    }, SCENE_DURATION_MS)
    return () => window.clearInterval(timer)
  }, [isPaused])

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
              className={`hero-cinema-slide${isActive ? " is-active" : ""}${isPaused ? " is-paused" : ""} ${scene.motion}`}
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

          <div className="hero-reel-bar hero-anim-4" aria-label="Séquence visuelle du hero">
            <div className="hero-reel-progress-group">
              {heroScenes.map((scene, index) => (
                <button
                  key={scene.src}
                  type="button"
                  className={`hero-reel-seg${index === activeIndex ? " is-active" : ""}${index < activeIndex ? " is-done" : ""}${isPaused ? " is-paused" : ""}`}
                  aria-label={`Afficher la scène ${index + 1} : ${scene.caption}`}
                  aria-pressed={index === activeIndex}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className="hero-reel-seg-fill" />
                </button>
              ))}
            </div>
            <span className="hero-reel-caption">{heroScenes[activeIndex].caption}</span>
            <button
              type="button"
              className="hero-reel-toggle"
              aria-label={isPaused ? "Reprendre l’animation vidéo" : "Mettre en pause l’animation vidéo"}
              onClick={() => setIsPaused((prev) => !prev)}
            >
              {isPaused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
            </button>
          </div>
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
