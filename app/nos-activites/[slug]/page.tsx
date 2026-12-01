import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ActivityDetailPage } from "@/components/activity-pages"
import { activities } from "@/lib/site-content"

type ActivityRouteProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return activities.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: ActivityRouteProps): Promise<Metadata> {
  const { slug } = await params
  const activity = activities.find((item) => item.slug === slug)
  if (!activity) return { title: "Activité introuvable · Rassoul Building" }
  return {
    title: `${activity.shortTitle} · Rassoul Building`,
    description: activity.teaser,
  }
}

export default async function Page({ params }: ActivityRouteProps) {
  const { slug } = await params
  const activity = activities.find((item) => item.slug === slug)
  if (!activity) notFound()
  return <ActivityDetailPage activity={activity} />
}
