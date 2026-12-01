"use client"

import { useState, type FormEvent } from "react"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { getWhatsAppUrl, projects, siteInfo } from "@/lib/site-content"

type ProjectInquiryFormProps = {
  initialProgramme?: string
  title?: string
  subtitle?: string
  compact?: boolean
}

export function ProjectInquiryForm({
  initialProgramme = "onyx",
  title = "Demander un rendez-vous",
  subtitle = "Indiquez le programme qui vous intéresse, notre équipe vous répond rapidement.",
  compact = false,
}: ProjectInquiryFormProps) {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [programme, setProgramme] = useState(initialProgramme)
  const [message, setMessage] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const programmeName =
    projects.find((item) => item.slug === programme)?.name ??
    (programme === "partenariat"
      ? "Partenariat foncier"
      : programme === "second-oeuvre"
        ? "Second œuvre"
        : programme === "gestion"
          ? "Gestion & syndic"
          : "Projet immobilier")

  const composedMessage = [
    "Bonjour Rassoul Building,",
    `Je m'appelle ${name || "un client"}.`,
    `Intérêt : ${programmeName}.`,
    phone ? `Téléphone : ${phone}.` : "",
    message || "Je souhaite être recontacté(e).",
  ]
    .filter(Boolean)
    .join(" ")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="inquiry-box">
      <h3>{title}</h3>
      <p>{subtitle}</p>

      <form className="inquiry-grid" onSubmit={handleSubmit}>
        <div className="field-group">
          <label htmlFor="inq-name">Nom</label>
          <input
            id="inq-name"
            type="text"
            required
            placeholder="Votre nom"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <div className="field-group">
          <label htmlFor="inq-phone">Téléphone / WhatsApp</label>
          <input
            id="inq-phone"
            type="tel"
            required
            placeholder="+221 77 ..."
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />
        </div>

        <div className="field-group field-full">
          <label htmlFor="inq-programme">Programme ou service</label>
          <select
            id="inq-programme"
            value={programme}
            onChange={(event) => setProgramme(event.target.value)}
          >
            {projects.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name} ({item.district})
              </option>
            ))}
            <option value="partenariat">Partenariat foncier</option>
            <option value="second-oeuvre">Second œuvre</option>
            <option value="gestion">Gestion & syndic</option>
          </select>
        </div>

        {!compact && (
          <div className="field-group field-full">
            <label htmlFor="inq-message">Message (optionnel)</label>
            <textarea
              id="inq-message"
              placeholder="Typologie souhaitée ou question…"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
          </div>
        )}

        <div className="form-btn-row">
          <button type="submit" className="btn-primary">
            Envoyer <ArrowRight size={15} aria-hidden="true" />
          </button>
          <a
            href={getWhatsAppUrl(composedMessage)}
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            WhatsApp
          </a>
        </div>

        {submitted && (
          <div className="form-confirm" role="status">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 600, marginBottom: "4px" }}>
              <CheckCircle2 size={16} color="#9c6f1d" aria-hidden="true" />
              Demande prête.
            </div>
            Finalisez l’envoi sur{" "}
            <a
              href={getWhatsAppUrl(composedMessage)}
              target="_blank"
              rel="noreferrer"
              style={{ color: "#9c6f1d", fontWeight: 600, textDecoration: "underline" }}
            >
              WhatsApp
            </a>{" "}
            ou par{" "}
            <a
              href={`mailto:${siteInfo.email}?subject=${encodeURIComponent(`Demande : ${programmeName}`)}&body=${encodeURIComponent(composedMessage)}`}
              style={{ color: "#9c6f1d", fontWeight: 600, textDecoration: "underline" }}
            >
              e-mail
            </a>
            .
          </div>
        )}
      </form>
    </div>
  )
}
