import type { Metadata } from "next"
import { VisionPage } from "@/components/information-pages"

export const metadata: Metadata = {
  title: "Visions & valeurs · Rassoul Building",
  description: "Depuis 2001, Rassoul Building imagine des habitats de qualité supérieure, guidé par l’intégrité, le respect du client et l’excellence.",
}

export default function Page() {
  return <VisionPage />
}
