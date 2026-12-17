import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getWhatsAppUrl, projects, type Project } from "@/lib/site-content"
import { ChantierTimeline } from "@/components/chantier-timeline"
import { ContactBand } from "@/components/contact-band"
import { PageHero } from "@/components/page-hero"
import { ProjectCard } from "@/components/project-card"
import { Reveal } from "@/components/reveal"
import { SiteLayout } from "@/components/site-layout"

export function ProjectsPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Nos programmes"
        title="Nos projets immobiliers à Dakar"
        description="Découvrez les résidences imaginées et réalisées par RASSOUL Building à Mermoz, Ouest Foire VDN et VDN 3."
        image="/images/onyx/onyx-int-6.jpg"
        imageAlt="Grand séjour lumineux du Projet ONYX par RASSOUL à Mermoz, Dakar"
        breadcrumbs={[{ label: "Accueil", href: "/" }, { label: "Projets" }]}
      />

      <section className="section-block section-white">
        <div className="container-main">
          <Reveal variant="rule">
            <div className="section-bar-head">
              <h2>Nos résidences</h2>
              <span className="section-bar-rule" aria-hidden="true" />
            </div>
          </Reveal>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <Reveal key={project.slug} variant="up" delay={index * 110}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactBand />
    </SiteLayout>
  )
}

export function ProjectDetailPage({ project }: { project: Project }) {
  return (
    <SiteLayout>
      <PageHero
        eyebrow={project.label}
        title={project.name}
        description={project.lead}
        image={project.image}
        imageAlt={project.imageAlt}
        breadcrumbs={[
          { label: "Accueil", href: "/" },
          { label: "Projets", href: "/nos-projets/" },
          { label: project.name },
        ]}
      />

      <section className="section-block section-white">
        <div className="container-main detail-two-col">
          <Reveal variant="up">
            <div className="detail-copy">
              <h2>Présentation du programme</h2>
              {project.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              <dl className="project-specs-matrix">
                <div className="project-spec-cell">
                  <dt>Localisation</dt>
                  <dd>{project.location}</dd>
                </div>
                {project.highlights.map((item) => (
                  <div className="project-spec-cell" key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <Link className="btn-primary" href={`/contact/?programme=${project.slug}`}>
                  Demander la brochure <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <a
                  className="btn-gold"
                  href={getWhatsAppUrl(`Bonjour Rassoul Building, je souhaite recevoir les plans et disponibilités du programme ${project.name}.`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Écrire sur WhatsApp
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal variant="scale" delay={140}>
            <div className="project-detail-media-stack">
              <div className="detail-media">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 860px) 100vw, 48vw"
                />
              </div>
              {"presentationImage" in project && (
                <div className="project-presentation-media">
                  <Image
                    src={project.presentationImage}
                    alt={project.presentationImageAlt}
                    fill
                    sizes="(max-width: 860px) 100vw, 48vw"
                  />
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {"gallery" in project && (
        <section className="section-block section-offwhite">
          <div className="container-main">
            <div className="section-bar-head">
              <h2>Finitions & aperçu des espaces</h2>
              <span className="section-bar-rule" aria-hidden="true" />
            </div>

            <div className="realizations-grid">
              {project.gallery.map((photo) => (
                <article className="realization-tile" key={photo.title} style={{ cursor: "default" }}>
                  <div className="realization-tile-img">
                    <Image
                      src={photo.src}
                      alt={photo.title}
                      fill
                      sizes="(max-width: 1040px) 100vw, 33vw"
                    />
                  </div>
                  <div className="realization-tile-info">
                    <h3>{photo.title}</h3>
                    <p>{photo.caption}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {project.slug === "onyx" && (
        <section className="section-block section-white">
          <div className="container-main">
            <Reveal variant="rule">
              <div className="section-bar-head">
                <h2>Suivi de chantier · Du terrain aux finitions</h2>
                <span className="section-bar-rule" aria-hidden="true" />
              </div>
            </Reveal>
            <Reveal variant="up" delay={80}>
              <ChantierTimeline />
            </Reveal>
          </div>
        </section>
      )}

      {"features" in project && (
        <section className="section-block section-brown">
          <div className="container-main">
            <div className="section-bar-head is-light">
              <h2>Prestations & équipements</h2>
              <span className="section-bar-rule" aria-hidden="true" />
            </div>

            <div className="features-grid">
              {project.features.map((feature, index) => (
                <div className="feature-cell" key={feature}>
                  <span>{index < 9 ? `0${index + 1}` : index + 1}</span>
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {"residences" in project && (
        <section className="section-block section-white">
          <div className="container-main">
            <div className="section-bar-head">
              <h2>Typologies d’appartements</h2>
              <span className="section-bar-rule" aria-hidden="true" />
            </div>

            <div className="typologies-grid">
              {project.residences.map((residence) => (
                <article className="typology-card" key={residence.name}>
                  <h3>{residence.name}</h3>
                  <span className="typology-area">{residence.area}</span>
                  <p>{residence.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-white" style={{ paddingBlock: "28px 56px", borderTop: "1px solid #e4ddd3" }}>
        <div className="container-main" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
          <span style={{ fontSize: "13px", color: "#6c5a4e" }}>Découvrir nos autres résidences</span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
            {projects
              .filter((item) => item.slug !== project.slug)
              .map((item) => (
                <Link
                  href={`/nos-projets/${item.slug}/`}
                  key={item.slug}
                  style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontWeight: 600, color: "#24160e" }}
                >
                  {item.name} <ArrowRight size={14} color="#9c6f1d" aria-hidden="true" />
                </Link>
              ))}
          </div>
        </div>
      </section>

      <ContactBand />
    </SiteLayout>
  )
}
