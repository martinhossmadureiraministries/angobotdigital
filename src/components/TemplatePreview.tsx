import { useId } from 'react'
import type { WebsiteTemplate } from '../data/templates'
import TemplateScene from './TemplateScene'

interface TemplatePreviewProps {
  template: WebsiteTemplate
  className?: string
}

export default function TemplatePreview({ template, className = '' }: TemplatePreviewProps) {
  const rawId = useId().replace(/:/g, '')
  const titleId = `template-title-${rawId}`
  const titleSize = template.name.length > 18 ? 23 : template.name.length > 12 ? 27 : 32

  return (
    <svg className={`template-artwork ${className}`} viewBox="0 0 760 440" role="img" aria-labelledby={titleId} xmlns="http://www.w3.org/2000/svg">
      <title id={titleId}>Pré-visualização do modelo {template.name} — {template.category}</title>
      <rect width="760" height="440" fill={template.tint} />
      <rect x="0" y="0" width="760" height="40" fill="#FFFFFF" />
      <circle cx="20" cy="20" r="4" fill={template.accent} />
      <circle cx="34" cy="20" r="4" fill="#E7EAF0" />
      <circle cx="48" cy="20" r="4" fill="#E7EAF0" />
      <rect x="260" y="11" width="240" height="18" rx="9" fill="#F2F4F7" />
      <text x="28" y="67" fill={template.accent} fontSize="9" fontWeight="800" letterSpacing="1.5">{template.wordmark}</text>
      <rect x="526" y="54" width="36" height="4" rx="2" fill="#15233A" opacity=".22" />
      <rect x="577" y="54" width="36" height="4" rx="2" fill="#15233A" opacity=".22" />
      <rect x="628" y="49" width="81" height="16" rx="8" fill={template.accent} opacity=".14" />
      <text x="640" y="60" fill={template.accent} fontSize="7" fontWeight="700">CONTACTO</text>
      <text x="48" y="145" fill="#15233A" fontSize={titleSize} fontWeight="750" letterSpacing="-1.2">{template.name}</text>
      <text x="49" y="169" fill="#617086" fontSize="10" fontWeight="600">{template.category} · DEMO</text>
      <rect x="49" y="191" width="248" height="8" rx="4" fill="#15233A" opacity=".36" />
      <rect x="49" y="208" width="218" height="7" rx="4" fill="#15233A" opacity=".16" />
      <rect x="49" y="223" width="232" height="7" rx="4" fill="#15233A" opacity=".16" />
      <rect x="49" y="252" width="97" height="29" rx="14.5" fill={template.accent} />
      <text x="67" y="270" fill="#FFFFFF" fontSize="8" fontWeight="700" letterSpacing=".3">EXPLORAR</text>
      <circle cx="303" cy="269" r="14" fill="#FFFFFF" />
      <path d="M298 269H308M304 265L308 269L304 273" stroke={template.accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <svg x="414" y="81" width="297" height="270" viewBox="0 0 300 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="300" height="270" rx="20" fill={template.tint} />
        <TemplateScene template={template} />
      </svg>
      <path d="M49 318H325" stroke="#15233A" strokeOpacity=".08" />
      <circle cx="56" cy="338" r="4" fill={template.accent} opacity=".7" />
      <rect x="67" y="335" width="72" height="5" rx="2.5" fill="#15233A" opacity=".18" />
      <circle cx="164" cy="338" r="4" fill={template.accent} opacity=".45" />
      <rect x="175" y="335" width="83" height="5" rx="2.5" fill="#15233A" opacity=".12" />
    </svg>
  )
}
