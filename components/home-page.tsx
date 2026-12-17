import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react"
import { ChantierTimeline } from "@/components/chantier-timeline"
import { HeroCinema } from "@/components/hero-cinema"
import { ProjectCard } from "@/components/project-card"
import { ProjectInquiryForm } from "@/components/project-inquiry-form"
import { Reveal } from "@/components/reveal"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { ValuesShowcase } from "@/components/values-showcase"
import { activities, historyProjects, projects, siteInfo } from "@/lib/site-content"

export function HomePage() {
  return (
    <>
      <SiteHeader transparentOverHero />
      <main>
        {/* HERO CINÉMATOGRAPHIQUE */}
        <HeroCinema />

        {/* 1. NOS VALEURS */}
        <section className="section-block section-offwhite" id="nos-valeurs" aria-labelledby="values-heading">
          <div className="container-main">
            <Reveal variant="rule">
              <div className="section-bar-head">
                <h2 id="values-heading">Nos valeurs</h2>
                <span className="section-bar-rule" aria-hidden="true" />
                <Link className="section-bar-link" href="/visions-valeurs/">
                  Notre vision <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal variant="up" delay={80}>
              <ValuesShowcase />
            </Reveal>
          </div>
        </section>

        {/* 2 & 3. NOS PROJETS (RÉSIDENCE CALACATTA RASSOUL · PROJET ONYX · CITÉ RASSOUL VDN 3) */}
        <section className="section-block section-white" id="projets" aria-labelledby="projects-heading">
          <div className="container-main">
            <Reveal variant="rule">
              <div className="section-bar-head">
                <h2 id="projects-heading">Nos projets</h2>
                <span className="section-bar-rule" aria-hidden="true" />
                <Link className="section-bar-link" href="/nos-projets/">
                  Tous les projets <ArrowRight size={14} aria-hidden="true" />
                </Link>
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

        {/* 4. PRÉSENTATION DE NOS ACTIVITÉS */}
        <section className="section-block section-offwhite" id="activites" aria-labelledby="activities-heading">
          <div className="container-main">
            <Reveal variant="rule">
              <div className="section-bar-head">
                <h2 id="activities-heading">Nos activités</h2>
                <span className="section-bar-rule" aria-hidden="true" />
                <Link className="section-bar-link" href="/nos-activites/">
                  Voir tous nos métiers <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal variant="up" delay={60}>
              <div className="activities-heritage">
                <div className="activities-heritage-year" aria-hidden="true">
                  <span className="activities-heritage-label">Depuis</span>
                  <span className="activities-heritage-num">2001</span>
                </div>
                <span className="activities-heritage-divider" aria-hidden="true" />
                <p className="activities-heritage-text">
                  Nos activités ont débuté en <strong>2001</strong> dans la distribution de matériel de construction à <strong>la promotion immobilière</strong>.
                </p>
              </div>
            </Reveal>

            <div className="expertise-cards-grid">
              {activities.map((activity, index) => (
                <Reveal key={activity.slug} variant="up" delay={index * 95}>
                  <Link
                    href={`/nos-activites/${activity.slug}/`}
                    className="expertise-card expertise-card-minimal"
                  >
                    <div className="expertise-card-img">
                      <Image
                        src={activity.image}
                        alt={activity.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1040px) 50vw, 25vw"
                      />
                    </div>
                    <div className="minimal-card-bar">
                      <h3>{activity.shortTitle}</h3>
                      <span className="minimal-card-arrow" aria-hidden="true">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. NOTRE HISTORIQUE (3 PHOTOS RÉELLES, SANS IMAGES 3D) */}
        <section className="section-block section-white" id="historique" aria-labelledby="history-heading">
          <div className="container-main">
            <Reveal variant="rule">
              <div className="section-bar-head">
                <h2 id="history-heading">Notre historique</h2>
                <span className="section-bar-rule" aria-hidden="true" />
                <Link className="section-bar-link" href="/realisations/">
                  Voir nos réalisations <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <div className="history-grid">
              {historyProjects.map((item, index) => (
                <Reveal key={item.id} variant="up" delay={index * 110}>
                  <Link href={item.href} className="history-card">
                    <figure className="history-card-figure">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1040px) 50vw, 33vw"
                      />
                    </figure>
                    <div className="minimal-card-bar">
                      <h3>{item.title}</h3>
                      <span className="minimal-card-arrow" aria-hidden="true">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>

            <div className="chantier-subsection">
              <Reveal variant="rule">
                <div className="section-bar-head" style={{ marginBottom: "28px" }}>
                  <h3 className="subsection-title">Du terrain aux finitions · Suivi de chantier</h3>
                  <span className="section-bar-rule" aria-hidden="true" />
                </div>
              </Reveal>
              <Reveal variant="up" delay={80}>
                <ChantierTimeline />
              </Reveal>
            </div>
          </div>
        </section>

        {/* 6. NOTRE SLOGAN */}
        <section className="slogan-band" id="slogan" aria-label="Notre slogan">
          <div className="container-main slogan-inner">
            <Reveal variant="up">
              <p className="slogan-quote">« {siteInfo.tagline} »</p>
              <span className="slogan-brand">RASSOUL BUILDING · DAKAR</span>
            </Reveal>
          </div>
        </section>

        {/* CONTACT & RENDEZ-VOUS */}
        <section className="section-block section-offwhite contact-watermark-section" id="contact" aria-labelledby="contact-heading">
          <div className="container-main">
            <Reveal variant="rule">
              <div className="section-bar-head">
                <h2 id="contact-heading">Prendre contact</h2>
                <span className="section-bar-rule" aria-hidden="true" />
              </div>
            </Reveal>

            <div className="contact-split">
              <Reveal variant="up" delay={60}>
                <p className="about-lead">
                  Parlons de votre projet immobilier à Dakar.
                </p>

                <div className="contact-info-list">
                  <div className="contact-info-item">
                    <span className="contact-info-icon"><Phone size={16} aria-hidden="true" /></span>
                    <div>
                      <strong>Téléphone</strong>
                      <p>
                        <a href={siteInfo.phonePrimaryHref}>{siteInfo.phonePrimary}</a>
                        <br />
                        <a href={siteInfo.phoneSecondaryHref}>{siteInfo.phoneSecondary}</a>
                      </p>
                    </div>
                  </div>

                  <div className="contact-info-item">
                    <span className="contact-info-icon"><Mail size={16} aria-hidden="true" /></span>
                    <div>
                      <strong>Courriel</strong>
                      <p><a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a></p>
                    </div>
                  </div>

                  <div className="contact-info-item">
                    <span className="contact-info-icon"><MapPin size={16} aria-hidden="true" /></span>
                    <div>
                      <strong>Bureaux</strong>
                      <p>{siteInfo.addressLine1} · {siteInfo.addressCity}</p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal variant="scale" delay={140}>
                <ProjectInquiryForm
                  compact
                  title="Être recontacté"
                  subtitle="Laissez vos coordonnées, notre équipe vous répond rapidement."
                />
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
