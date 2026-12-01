import type { Metadata } from "next"
import { RealizationsPage } from "@/components/information-pages"

export const metadata: Metadata = {
  title: "Nos réalisations & finitions livrées à Dakar · Rassoul Building",
  description: "Découvrez les réalisations livrées par Rassoul Building au Sénégal : grands salons en marbre, cuisines contemporaines, terrasses panoramiques et architectures signature.",
}

export default function Page() {
  return <RealizationsPage />
}
