import { Link } from 'react-router-dom'
import robotIcon from '../assets/angobot-mark.webp'

interface BrandProps {
  light?: boolean
}

export default function Brand({ light = false }: BrandProps) {
  return (
    <Link className={`brand${light ? ' brand--light' : ''}`} to="/">
      <span className="brand__mark" aria-hidden="true">
        <img src={robotIcon} alt="" decoding="async" width={44} height={44} />
      </span>
      <span className="brand__wording">
        <span className="brand__name">ANGO<span>BOT</span></span>
        <span className="brand__subname">DIGITAL <b>AO</b></span>
      </span>
    </Link>
  )
}
