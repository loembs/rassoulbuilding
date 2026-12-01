import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ProjectDetailPage } from "@/components/project-pages"
import { projects } from "@/lib/site-content"

type ProjectRouteProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: ProjectRouteProps): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)
  if (!project) return { title: "Programme introuvable · Rassoul Building" }
  return {
    title: `${project.name} · Rassoul Building`,
    description: project.cardDescription,
    openGraph: { images: [project.image] },
  }
}

export default async function Page({ params }: ProjectRouteProps) {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)
  if (!project) notFound()
  return <ProjectDetailPage project={project} />
}
