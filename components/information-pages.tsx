import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Clock3, Mail, MapPin, Phone } from "lucide-react"
import { ContactBand } from "@/components/contact-band"
import { PageHero } from "@/components/page-hero"
import { ProjectInquiryForm } from "@/components/project-inquiry-form"
import { RealizationsGallery } from "@/components/realizations-gallery"
import { Reveal } from "@/components/reveal"
import { SiteLayout } from "@/components/site-layout"
import { brandValues, getWhatsAppUrl, siteInfo } from "@/lib/site-content"

export function VisionPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="À propos"
        title="Rassoul Building, depuis 2001 au Sénégal"
        description="De la distribution de matériaux de construction à la promotion immobilière clés en main à Dakar."
        image="/images/residence-detail.jpg"
        imageAlt="Espace d’accueil ONYX by Rassoul"
        breadcrumbs={[{ label: "Accueil", href: "/" }, { label: "À propos" }]}
      />

      <section className="section-block section-white">
        <div className="container-main detail-two-col">
          <Reveal variant="scale">
            <div className="detail-media">
              <Image
                src="/images/residence-interior.jpg"
                alt="Intérieur contemporain en bois noyer"
                fill
                sizes="(max-width: 860px) 100vw, 48vw"
              />
            </div>
          </Reveal>

          <Reveal variant="up" delay={120}>
            <div className="detail-copy">
              <h2>Notre histoire & notre démarche</h2>
              <p>
                Depuis nos débuts en 2001 dans la distribution de matériaux de construction, nous avons toujours placé la qualité des produits et la satisfaction du client au cœur de notre métier.
              </p>
              <p>
                Au fil des années, nous avons développé notre activité de promotion immobilière afin de proposer des résidences clés en main à Dakar, en veillant à la cohérence de chaque détail : emplacement, architecture, finitions et gestion dans la durée.
              </p>
              <p>
                Notre ambition est de contribuer durablement au paysage urbain sénégalais par des immeubles bien conçus, confortables et patrimoniaux.
              </p>
              <div style={{ marginTop: "24px" }}>
                <Link className="btn-primary" href="/realisations/">
                  Voir nos réalisations <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-block section-brown">
        <div className="container-main">
          <Reveal variant="rule">
            <div className="section-bar-head is-light">
              <h2>Nos valeurs</h2>
              <span className="section-bar-rule" aria-hidden="true" />
            </div>
          </Reveal>

          <div className="values-three-grid">
            {brandValues.map((value, index) => (
              <Reveal key={value.number} variant="up" delay={index * 110}>
                <article className="value-box" style={{ height: "100%" }}>
                  <span>{value.number}</span>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactBand />
    </SiteLayout>
  )
}

export function RealizationsPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Portfolio"
        title="Nos réalisations à Dakar"
        description="Aperçu de nos intérieurs livrés, cuisines équipées, terrasses et façades architecturales au Sénégal."
        image="/images/realisation-salon.png"
        imageAlt="Grand salon en marbre et claustra bois livré par Rassoul Building"
        breadcrumbs={[{ label: "Accueil", href: "/" }, { label: "Réalisations" }]}
      />

      <section className="section-block section-offwhite">
        <div className="container-main">
          <div className="section-bar-head">
            <h2>Galerie de nos finitions & programmes</h2>
            <span className="section-bar-rule" aria-hidden="true" />
          </div>
          <RealizationsGallery />
        </div>
      </section>

      <ContactBand />
    </SiteLayout>
  )
}

export function ContactPage({ initialProgramme }: { initialProgramme?: string }) {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Contact"
        title="Parlons de votre projet immobilier"
        description="Notre équipe vous accueille à Mermoz et répond à toutes vos demandes d’acquisition, d’investissement ou de partenariat foncier."
        image="/images/architecture-plan.jpg"
        imageAlt="Plans architecturaux Rassoul Building"
        breadcrumbs={[{ label: "Accueil", href: "/" }, { label: "Contact" }]}
      />

      <section className="section-block section-offwhite contact-watermark-section">
        <div className="container-main contact-split">
          <div>
            <p className="about-lead">Nos coordonnées à Dakar</p>
            <p className="about-body" style={{ marginBottom: "22px" }}>
              Contactez-nous par téléphone, WhatsApp ou rendez-vous directement à notre espace d’accueil à Mermoz.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginBottom: "28px" }}>
              <a
                className="btn-gold"
                href={getWhatsAppUrl("Bonjour Rassoul Building, je souhaite discuter d'un projet immobilier à Dakar.")}
                target="_blank"
                rel="noreferrer"
              >
                Écrire sur WhatsApp
              </a>
              <a className="btn-outline" href={siteInfo.phonePrimaryHref}>
                Appeler {siteInfo.phonePrimary}
              </a>
            </div>

            <div className="contact-info-list">
              <div className="contact-info-item">
                <span className="contact-info-icon"><Phone size={16} aria-hidden="true" /></span>
                <div>
                  <strong>Téléphones</strong>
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
                  <strong>Adresse</strong>
                  <p>
                    {siteInfo.addressLine1}
                    <br />
                    {siteInfo.addressLine2}
                    <br />
                    {siteInfo.addressCity}
                  </p>
                </div>
              </div>

              <div className="contact-info-item">
                <span className="contact-info-icon"><Clock3 size={16} aria-hidden="true" /></span>
                <div>
                  <strong>Horaires</strong>
                  <p>{siteInfo.hours} · Dimanche fermé</p>
                </div>
              </div>
            </div>
          </div>

          <ProjectInquiryForm
            initialProgramme={initialProgramme || "onyx"}
            title="Planifier un rendez-vous"
            subtitle="Sélectionnez le programme ou le métier qui vous intéresse pour recevoir les informations détaillées."
          />
        </div>
      </section>
    </SiteLayout>
  )
}
