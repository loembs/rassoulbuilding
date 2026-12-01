"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ArrowUpRight, ChevronDown } from "lucide-react"
import type { Project } from "@/lib/site-content"

export function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <article className={`project-offer-card${expanded ? " is-expanded" : ""}`}>
      <Link href={`/nos-projets/${project.slug}/`} aria-label={`Découvrir le programme ${project.name}`}>
        <figure className="project-offer-figure">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1040px) 50vw, 33vw"
          />
        </figure>
      </Link>

      <div className="project-offer-head">
        <Link href={`/nos-projets/${project.slug}/`} className="project-offer-title">
          {project.name}
        </Link>
        <button
          type="button"
          className="card-expand-btn"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
        >
          <span>{expanded ? "Voir moins" : "Voir plus"}</span>
          <ChevronDown size={15} className="card-expand-chevron" aria-hidden="true" />
        </button>
      </div>

      <div className={`card-expand-panel${expanded ? " is-open" : ""}`} aria-hidden={!expanded}>
        <div className="card-expand-inner">
          <p className="project-offer-location">{project.location}</p>
          <p className="project-offer-excerpt">{project.cardDescription}</p>
          <div className="project-offer-specs">
            {project.highlights.map((spec) => (
              <span key={spec.label}>{spec.value}</span>
            ))}
          </div>
          <Link href={`/nos-projets/${project.slug}/`} className="card-detail-cta">
            Découvrir la fiche complète <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}
