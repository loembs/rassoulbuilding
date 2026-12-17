"use client"

import Image from "next/image"
import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { chantierSteps } from "@/lib/site-content"

export function ChantierTimeline() {
  const [activeIndex, setActiveIndex] = useState(0)
  const current = chantierSteps[activeIndex]

  function prevStep() {
    setActiveIndex((cur) => (cur - 1 + chantierSteps.length) % chantierSteps.length)
  }

  function nextStep() {
    setActiveIndex((cur) => (cur + 1) % chantierSteps.length)
  }

  return (
    <div className="chantier-editorial">
      <div className="chantier-stage">
        {chantierSteps.map((step, index) => (
          <div
            key={step.id}
            className={`chantier-slide${index === activeIndex ? " is-active" : ""}`}
          >
            <Image
              src={step.image}
              alt={step.alt}
              fill
              sizes="(max-width: 960px) 100vw, 58vw"
            />
          </div>
        ))}

        <div className="chantier-stage-footer">
          <span className="chantier-stage-counter">
            {current.step} / 0{chantierSteps.length}
          </span>
          <div className="chantier-nav-overlay">
            <button
              type="button"
              className="chantier-arrow-btn"
              onClick={prevStep}
              aria-label="Étape précédente"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="chantier-arrow-btn"
              onClick={nextStep}
              aria-label="Étape suivante"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="chantier-sidebar">
        <div className="chantier-active-copy" key={current.id}>
          <h3>{current.title}</h3>
          <p>{current.caption}</p>
        </div>

        <ol className="chantier-step-list" role="tablist" aria-label="Étapes du chantier">
          {chantierSteps.map((step, index) => {
            const isActive = index === activeIndex
            return (
              <li key={step.id}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`chantier-step-row${isActive ? " is-active" : ""}`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className="chantier-step-num">{step.step}</span>
                  <span className="chantier-step-name">{step.shortLabel}</span>
                  <span className="chantier-step-detail">{step.title}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
