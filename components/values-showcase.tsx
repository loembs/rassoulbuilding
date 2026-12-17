"use client"

import Image from "next/image"
import { useState } from "react"
import { brandValues } from "@/lib/site-content"

const valueTextures = [
  {
    src: "/images/realisation-terrasse.png",
    alt: "Terrasse architecturale livrée à Dakar",
  },
  {
    src: "/images/realisation-salon.png",
    alt: "Salon en marbre veiné et claustra bois à Dakar",
  },
  {
    src: "/images/realisation-cuisine.png",
    alt: "Cuisine contemporaine en granit noir et marbre",
  },
  {
    src: "/images/residence-detail.jpg",
    alt: "Espace d’accueil en bois noyer et marbre",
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
