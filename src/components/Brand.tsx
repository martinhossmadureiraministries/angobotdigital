import robotIcon from '../assets/angobot-mark.webp'

interface BrandProps {
  light?: boolean
}

export default function Brand({ light = false }: BrandProps) {
  return (
    <a className={`brand${light ? ' brand--light' : ''}`} href="/">
      <span className="brand__mark" aria-hidden="true">
        <img src={robotIcon} alt="" decoding="async" />
      </span>
      <span className="brand__wording">
        <span className="brand__name">ANGO<span>BOT</span></span>
        <span className="brand__subname">DIGITAL <b>AO</b></span>
      </span>
    </a>
  )
}
