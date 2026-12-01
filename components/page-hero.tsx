import Image from "next/image"
import Link from "next/link"

export type BreadcrumbItem = { label: string; href?: string }

type PageHeroProps = {
  eyebrow: string
  title: string
  description: string
  image: string
  imageAlt: string
  breadcrumbs: BreadcrumbItem[]
  compact?: boolean
}

export function PageHero({
  title,
  description,
  image,
  imageAlt,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="page-banner">
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="page-banner-img" />
      <div className="page-banner-shade" aria-hidden="true" />
      <div className="container-main page-banner-content">
        <nav className="breadcrumbs" aria-label="Fil d’Ariane">
          {breadcrumbs.map((item, index) => (
            <span key={`${item.label}-${index}`} style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
              {index > 0 && <span aria-hidden="true">/</span>}
              {item.href ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                <span aria-current="page">{item.label}</span>
              )}
            </span>
          ))}
        </nav>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  )
}
