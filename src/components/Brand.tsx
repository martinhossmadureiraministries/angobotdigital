import robotIcon from '../../Square_robot_app_icon_design_967af4cc_2K.jpg'

interface BrandProps {
  light?: boolean
}

export default function Brand({ light = false }: BrandProps) {
  return (
    <a className={`brand${light ? ' brand--light' : ''}`} href="/" aria-label="ANGOBOT DIGITAL AO — página inicial">
      <span className="brand__mark" aria-hidden="true">
        <img src={robotIcon} alt="" />
      </span>
      <span className="brand__wording">
        <span className="brand__name">ANGO<span>BOT</span></span>
        <span className="brand__subname">DIGITAL <b>AO</b></span>
      </span>
    </a>
  )
}
