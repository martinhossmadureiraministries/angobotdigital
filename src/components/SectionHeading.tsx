import type { ReactNode } from 'react'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: string
  light?: boolean
  centered?: boolean
}

export default function SectionHeading({ eyebrow, title, description, light = false, centered = false }: SectionHeadingProps) {
  return (
    <div className={`section-heading${light ? ' section-heading--light' : ''}${centered ? ' section-heading--centered' : ''}`}>
      <p className="eyebrow"><span className="eyebrow__line" />{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-heading__description">{description}</p>}
    </div>
  )
}
