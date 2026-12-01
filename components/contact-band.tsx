import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getWhatsAppUrl } from "@/lib/site-content"

export function ContactBand() {
  return (
    <section className="cta-strip">
      <div className="container-main cta-strip-inner">
        <div>
          <h2>Vous avez un projet immobilier à Dakar ?</h2>
          <p>
            Notre équipe vous reçoit à Mermoz ou vous accompagne à distance pour vos acquisitions, investissements et partenariats fonciers.
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", flexShrink: 0 }}>
          <Link className="btn-gold" href="/contact/">
            Nous contacter <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <a
            className="btn-outline-white"
            href={getWhatsAppUrl("Bonjour Rassoul Building, je souhaite échanger sur un projet immobilier à Dakar.")}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
