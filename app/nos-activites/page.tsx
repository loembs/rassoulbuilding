import type { Metadata } from "next"
import { ActivitiesPage } from "@/components/activity-pages"

export const metadata: Metadata = {
  title: "Nos activités immobilières à Dakar",
  description: "Promotion immobilière, partenariat, marchand de biens, second œuvre, gestion immobilière et syndic par Rassoul Building.",
}

export default function Page() {
  return <ActivitiesPage />
}
