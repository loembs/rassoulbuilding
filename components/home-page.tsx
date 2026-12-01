import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react"
import { AboutShowcase } from "@/components/about-showcase"
import { HeroCinema } from "@/components/hero-cinema"
import { ProjectCard } from "@/components/project-card"
import { ProjectInquiryForm } from "@/components/project-inquiry-form"
import { RealizationsGallery } from "@/components/realizations-gallery"
import { Reveal } from "@/components/reveal"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { activities, projects, siteInfo } from "@/lib/site-content"

export function HomePage() {
  return (
    <>
      <SiteHeader transparentOverHero />
      <main>
        {/* FULL-BLEED CINEMATIC VIDEO-EFFECT HERO */}
        <HeroCinema />

        {/* QUI SOMMES-NOUS ? */}
        <section className="section-block section-offwhite" id="qui-sommes-nous" aria-labelledby="about-heading">
          <div className="container-main">
            <Reveal variant="rule">
              <div className="section-bar-head">
                <h2 id="about-heading">Qui sommes-nous ?</h2>
                <span className="section-bar-rule" aria-hidden="true" />
              </div>
            </Reveal>

            <AboutShowcase />
          </div>
        </section>

        {/* NOS PROJETS */}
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

        {/* NOS RÉALISATIONS & FINITIONS LIVRÉES */}
        <section className="section-block section-offwhite" id="realisations" aria-labelledby="realizations-heading">
          <div className="container-main">
            <Reveal variant="rule">
              <div className="section-bar-head">
                <h2 id="realizations-heading">Nos réalisations</h2>
                <span className="section-bar-rule" aria-hidden="true" />
                <Link className="section-bar-link" href="/realisations/">
                  Toute la galerie <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal variant="up" delay={90}>
              <RealizationsGallery compact />
            </Reveal>
          </div>
        </section>

        {/* NOS EXPERTISES */}
        <section className="section-block section-white" id="expertises" aria-labelledby="expertises-heading">
          <div className="container-main">
            <Reveal variant="rule">
              <div className="section-bar-head">
                <h2 id="expertises-heading">Nos expertises</h2>
                <span className="section-bar-rule" aria-hidden="true" />
                <Link className="section-bar-link" href="/nos-activites/">
                  Voir tous nos métiers <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <div className="expertise-cards-grid">
              {activities.map((activity, index) => (
                <Reveal key={activity.slug} variant="up" delay={index * 95}>
                  <Link
                    href={`/nos-activites/${activity.slug}/`}
                    className="expertise-card"
                    style={{ height: "100%" }}
                  >
                    <div className="expertise-card-img">
                      <Image
                        src={activity.image}
                        alt={activity.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1040px) 50vw, 25vw"
                      />
                    </div>
                    <div className="expertise-card-body">
                      <h3>{activity.shortTitle}</h3>
                      <p>{activity.teaser}</p>
                      <span className="expertise-card-more">
                        Découvrir <ArrowRight size={13} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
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
                      <p><a href={siteInfo.phonePrimaryHref}>{siteInfo.phonePrimary}</a></p>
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
