"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { ChevronDown, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react"
import {
  getWhatsAppUrl,
  realizationCategories,
  realizations,
  type RealizationCategory,
} from "@/lib/site-content"

type RealizationsGalleryProps = {
  compact?: boolean
}

export function RealizationsGallery({ compact = false }: RealizationsGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<RealizationCategory>("Toutes")
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({})

  const filteredItems =
    activeCategory === "Toutes"
      ? realizations
      : realizations.filter((item) => item.category === activeCategory)

  const visibleItems = compact && activeCategory === "Toutes" ? filteredItems.slice(0, 5) : filteredItems
  const activeItem = selectedIndex !== null ? visibleItems[selectedIndex] : null

  useEffect(() => {
    if (selectedIndex === null) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedIndex(null)
      } else if (event.key === "ArrowRight") {
        setSelectedIndex((current) =>
          current === null ? null : (current + 1) % visibleItems.length
        )
      } else if (event.key === "ArrowLeft") {
        setSelectedIndex((current) =>
          current === null ? null : (current - 1 + visibleItems.length) % visibleItems.length
        )
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedIndex, visibleItems.length])

  function selectCategory(category: RealizationCategory) {
    setActiveCategory(category)
    setSelectedIndex(null)
  }

  function toggleCard(id: string) {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div>
      <div className="gallery-filters" role="tablist" aria-label="Filtrer les réalisations">
        {realizationCategories.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            className={`gallery-filter-btn${activeCategory === category ? " is-active" : ""}`}
            onClick={() => selectCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="realizations-grid">
        {visibleItems.map((item, index) => {
          const isWide = index === 0 && visibleItems.length >= 3
          const isExpanded = Boolean(expandedIds[item.id])

          return (
            <article
              key={item.id}
              className={`realization-tile${isWide ? " is-wide" : ""}${isExpanded ? " is-expanded" : ""}`}
            >
              <button
                type="button"
                className="realization-tile-img-btn"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Agrandir la photo : ${item.title}`}
              >
                <span className="realization-tile-img">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes={isWide ? "(max-width: 1040px) 100vw, 66vw" : "(max-width: 1040px) 50vw, 33vw"}
                  />
                </span>
              </button>

              <div className="realization-tile-info">
                <div className="realization-tile-head">
                  <h3>{item.title}</h3>
                  <button
                    type="button"
                    className="card-expand-btn"
                    aria-expanded={isExpanded}
                    onClick={() => toggleCard(item.id)}
                  >
                    <span>{isExpanded ? "Voir moins" : "Voir plus"}</span>
                    <ChevronDown size={15} className="card-expand-chevron" aria-hidden="true" />
                  </button>
                </div>

                <div className={`card-expand-panel${isExpanded ? " is-open" : ""}`} aria-hidden={!isExpanded}>
                  <div className="card-expand-inner">
                    <p className="realization-tile-desc">{item.caption}</p>
                    <span className="realization-tile-loc">
                      {item.category} · {item.location}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {activeItem && selectedIndex !== null && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setSelectedIndex(null)}
        >
          <div className="lightbox-box" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close-btn"
              aria-label="Fermer"
              onClick={() => setSelectedIndex(null)}
            >
              <X size={18} />
            </button>

            <div className="lightbox-stage">
              <Image
                src={activeItem.image}
                alt={activeItem.alt}
                fill
                sizes="(max-width: 1040px) 100vw, 65vw"
              />
            </div>

            <div className="lightbox-panel">
              <div>
                <span style={{ fontSize: "11.5px", fontWeight: 600, color: "#9c6f1d", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  {activeItem.category}
                </span>
                <h3>{activeItem.title}</h3>
                <p>{activeItem.caption}</p>
                <p style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#4d3221", fontSize: "13px", fontWeight: 500 }}>
                  <MapPin size={14} aria-hidden="true" />
                  {activeItem.location}
                </p>
              </div>

              <div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "20px" }}>
                  <a
                    href={getWhatsAppUrl(`Bonjour Rassoul Building, je souhaite en savoir plus sur vos réalisations (${activeItem.title}).`)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-gold"
                  >
                    Demander une visite
                  </a>
                  <Link href="/contact/" className="btn-outline" onClick={() => setSelectedIndex(null)}>
                    Contact
                  </Link>
                </div>

                <div className="lightbox-nav">
                  <span style={{ fontSize: "12.5px", color: "#6c5a4e" }}>
                    {selectedIndex + 1} / {visibleItems.length}
                  </span>
                  <div className="lightbox-nav-btns">
                    <button
                      type="button"
                      className="lightbox-arrow-btn"
                      aria-label="Précédent"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex - 1 + visibleItems.length) % visibleItems.length
                        )
                      }
                    >
                      <ChevronLeft size={17} />
                    </button>
                    <button
                      type="button"
                      className="lightbox-arrow-btn"
                      aria-label="Suivant"
                      onClick={() => setSelectedIndex((selectedIndex + 1) % visibleItems.length)}
                    >
                      <ChevronRight size={17} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
