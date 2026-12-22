import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react"
import { activities, siteInfo, type Activity } from "@/lib/site-content"
import { ContactBand } from "@/components/contact-band"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { SiteLayout } from "@/components/site-layout"

export function ActivitiesPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Nos expertises"
        title="Nos métiers immobiliers au Sénégal"
        description={siteInfo.activityIntro}
        image="/images/realisation-salon.png"
        imageAlt="Intérieur en marbre et bois livré par RASSOUL Building"
        breadcrumbs={[{ label: "Accueil", href: "/" }, { label: "Expertises" }]}
      />

      <section className="section-block section-white">
        <div className="container-main">
          <Reveal variant="rule">
            <div className="section-bar-head">
              <h2>Nos domaines d’intervention</h2>
              <span className="section-bar-rule" aria-hidden="true" />
            </div>
          </Reveal>

          <div className="projects-grid projects-grid-two">
            {activities.map((activity, index) => (
              <Reveal key={activity.slug} variant="up" delay={index * 100}>
                <Link
                  className="expertise-card expertise-card-minimal"
                  href={`/nos-activites/${activity.slug}/`}
                >
                  <div className="expertise-card-img" style={{ height: "280px" }}>
                    <Image
                      src={activity.image}
                      alt={activity.imageAlt}
                      fill
                      sizes="(max-width: 860px) 100vw, 48vw"
                    />
                  </div>
                  <div className="minimal-card-bar">
                    <h3 style={{ fontSize: "19px" }}>{activity.title}</h3>
                    <span className="minimal-card-arrow" aria-hidden="true">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactBand />
    </SiteLayout>
  )
}

export function ActivityDetailPage({ activity }: { activity: Activity }) {
  return (
    <SiteLayout>
      <PageHero
        eyebrow={activity.label}
        title={activity.title}
        description={activity.lead}
        image={activity.image}
        imageAlt={activity.imageAlt}
        breadcrumbs={[
          { label: "Accueil", href: "/" },
          { label: "Expertises", href: "/nos-activites/" },
          { label: activity.shortTitle },
        ]}
      />

      <section className="section-block section-white">
        <div className="container-main activity-detail-grid">
          <div>
            {activity.sections.map((section) => (
              <article className="activity-section-block" key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </article>
            ))}

            <div style={{ marginTop: "32px" }}>
              <Link className="btn-primary" href="/contact/">
                Parlons de votre projet <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <aside className="activity-sidebar-card">
            <div className="activity-sidebar-img">
              <Image
                src={activity.slug === "second-oeuvre" ? "/images/second-oeuvre-1.jpg" : activity.image}
                alt={activity.slug === "second-oeuvre" ? "Cuisine équipée en U et marbre Calacatta réalisée par RASSOUL Building" : activity.imageAlt}
                fill
                sizes="(max-width: 860px) 100vw, 35vw"
              />
            </div>
            <h3 style={{ fontSize: "18px", fontWeight: 600, color: "#24160e" }}>
              Nos engagements
            </h3>
            <ul className="activity-sidebar-list">
              {activity.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} color="#9c6f1d" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link className="btn-gold" href="/contact/" style={{ width: "100%" }}>
              Prendre rendez-vous
            </Link>
          </aside>
        </div>
      </section>

      <section className="section-block section-offwhite">
        <div className="container-main">
          <div className="section-bar-head">
            <h2>Nos autres expertises</h2>
            <span className="section-bar-rule" aria-hidden="true" />
          </div>

          <div className="projects-grid">
            {activities
              .filter((item) => item.slug !== activity.slug)
              .map((item) => (
                <Link
                  href={`/nos-activites/${item.slug}/`}
                  className="expertise-card"
                  key={item.slug}
                >
                  <div className="expertise-card-body">
                    <h3>{item.shortTitle}</h3>
                    <p>{item.teaser}</p>
                    <span className="expertise-card-more">
                      Découvrir <ArrowRight size={13} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <ContactBand />
    </SiteLayout>
  )
}
