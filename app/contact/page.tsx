import type { Metadata } from "next"
import { ContactPage } from "@/components/information-pages"

export const metadata: Metadata = {
  title: "Contact & rendez-vous · Rassoul Building",
  description: "Contactez Rassoul Building à Dakar pour parler de votre projet immobilier, découvrir ONYX, Calacatta et Cité Rassoul VDN 3 ou envisager un partenariat.",
}

type ContactRouteProps = {
  searchParams: Promise<{ programme?: string }>
}

export default async function Page({ searchParams }: ContactRouteProps) {
  const { programme } = await searchParams
  return <ContactPage initialProgramme={programme} />
}
