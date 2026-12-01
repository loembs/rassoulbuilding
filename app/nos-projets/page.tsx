import type { Metadata } from "next"
import { ProjectsPage } from "@/components/project-pages"

export const metadata: Metadata = {
  title: "Nos programmes immobiliers à Dakar",
  description: "Découvrez ONYX, Calacatta et Cité Rassoul VDN 3, les programmes immobiliers de Rassoul Building.",
}

export default function Page() {
  return <ProjectsPage />
}
