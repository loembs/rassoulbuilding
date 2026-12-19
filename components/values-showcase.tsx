"use client"

import Image from "next/image"
import { useState } from "react"
import { brandValues } from "@/lib/site-content"

const valueTextures = [
  {
    src: "/images/hero-syndic.png",
    alt: "Ensemble résidentiel contemporain de haut standing en blanc, bois et marron",
  },
  {
    src: "/images/promotion.webp",
    alt: "Architecture résidentielle contemporaine vitrée au bord d’une piscine miroir",
  },
  {
    src: "/images/residence-interior.jpg",
    alt: "Salon contemporain prestigieux en bois noyer et suspension dorée",
  },
  {
    src: "/images/residence-detail.jpg",
    alt: "Espace de réception ONYX by RASSOUL en bois noyer et marbre rétroéclairé",
  },
] as const

export function ValuesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className="values-accordion" role="tablist" aria-label="Nos valeurs">
      {brandValues.map((value, index) => {
        const isActive = index === activeIndex
        const media = valueTextures[index] ?? valueTextures[0]

        return (
          <button
            key={value.number}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`value-panel${isActive ? " is-active" : ""}`}
            onMouseEnter={() => setActiveIndex(index)}
            onFocus={() => setActiveIndex(index)}
            onClick={() => setActiveIndex(index)}
          >
            <span className="value-panel-media" aria-hidden="true">
              <Image
                src={media.src}
                alt={media.alt}
                fill
                sizes="(max-width: 860px) 100vw, 45vw"
              />
            </span>
            <span className="value-panel-shade" aria-hidden="true" />

            <span className="value-panel-num">{value.number}</span>

            <span className="value-panel-body">
              <span className="value-panel-title">{value.title}</span>
              <span className="value-panel-desc">{value.description}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
