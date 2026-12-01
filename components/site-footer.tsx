"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, type FormEvent } from "react"
import { getWhatsAppUrl, projects, siteInfo } from "@/lib/site-content"

export function SiteFooter() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  function handleAlertSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail("")
  }

  return (
    <footer className="site-footer">
      <div className="container-main footer-grid">
        <div className="footer-col">
          <Link href="/" aria-label="Rassoul Building, Accueil">
            <div className="footer-logo-frame">
              <Image
                src="/images/rassoul-logo-new.png"
                alt="Rassoul Building"
                width={1080}
                height={1920}
                className="footer-logo-img"
              />
            </div>
          </Link>
          <div className="footer-links">
            <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
            <a href={siteInfo.phonePrimaryHref}>{siteInfo.phonePrimary}</a>
            <a href={siteInfo.phoneSecondaryHref}>{siteInfo.phoneSecondary}</a>
            <span>{siteInfo.addressLine1} · {siteInfo.addressCity}</span>
          </div>
        </div>

        <div className="footer-col">
          <h4>Navigation</h4>
          <nav className="footer-links" aria-label="Liens du pied de page">
            <Link href="/visions-valeurs/">À propos</Link>
            <Link href="/nos-projets/">Nos projets</Link>
            <Link href="/nos-activites/">Expertises</Link>
            <Link href="/realisations/">Réalisations</Link>
            <Link href="/contact/">Contact</Link>
          </nav>
        </div>

        <div className="footer-col">
          <h4>Programmes</h4>
          <nav className="footer-links" aria-label="Programmes immobiliers">
            {projects.map((project) => (
              <Link href={`/nos-projets/${project.slug}/`} key={project.slug}>
                {project.name}
              </Link>
            ))}
            <a
              href={getWhatsAppUrl("Bonjour Rassoul Building, je souhaite recevoir la brochure de vos programmes.")}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp commercial
            </a>
          </nav>
        </div>

        <div className="footer-col footer-alert-box">
          <h4>Soyez les premiers informés</h4>
          <p>
            Recevez en avant-première nos lancements de programmes et disponibilités à Dakar.
          </p>
          <form className="footer-alert-form" onSubmit={handleAlertSubmit}>
            <input
              type="email"
              required
              aria-label="Votre adresse e-mail"
              placeholder="Votre adresse e-mail"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <button type="submit">OK</button>
          </form>
          {subscribed && (
            <p style={{ marginTop: "10px", color: "#dfc07a", fontSize: "12.5px" }}>
              Merci, votre inscription a bien été prise en compte.
            </p>
          )}
        </div>
      </div>

      <div className="container-main footer-bottom">
        <span>© {new Date().getFullYear()} Rassoul Building · Tous droits réservés.</span>
        <Link href="/contact/">Prendre rendez-vous à Mermoz, Dakar</Link>
      </div>
    </footer>
  )
}
