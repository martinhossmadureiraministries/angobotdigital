import { useId } from 'react'

interface GlassSculptureProps {
  className?: string
}

const outerPath = 'M310 48C339 48 366 63 382 90L548 370C566 400 555 439 526 457L334 568C319 577 301 577 284 568L92 457C63 439 52 400 70 370L236 90C252 63 280 48 310 48Z'
const innerPath = 'M309 154C318 154 326 159 331 167L450 368C458 382 454 400 440 408L320 477C313 481 305 481 298 477L178 408C164 400 160 382 168 368L287 167C292 159 300 154 309 154Z'

export default function GlassSculpture({ className = '' }: GlassSculptureProps) {
  const instance = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const shell = `${instance}-shell`
  const edge = `${instance}-edge`
  const glow = `${instance}-glow`

  return (
    <svg
      className={`glass-sculpture ${className}`.trim()}
      viewBox="0 0 620 620"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={shell} x1="92" y1="96" x2="523" y2="526" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E9FBFF" stopOpacity=".98" />
          <stop offset=".13" stopColor="#55D7F5" stopOpacity=".83" />
          <stop offset=".27" stopColor="#176CBF" stopOpacity=".9" />
          <stop offset=".4" stopColor="#D6F7FF" stopOpacity=".96" />
          <stop offset=".53" stopColor="#567A9D" stopOpacity=".91" />
          <stop offset=".68" stopColor="#0C1C36" stopOpacity=".98" />
          <stop offset=".82" stopColor="#48D3F1" stopOpacity=".92" />
          <stop offset=".92" stopColor="#256FB9" stopOpacity=".78" />
          <stop offset="1" stopColor="#F1FCFF" stopOpacity=".96" />
        </linearGradient>
        <linearGradient id={edge} x1="108" y1="76" x2="530" y2="520" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset=".22" stopColor="#5CE7FF" />
          <stop offset=".46" stopColor="#8BBEFF" />
          <stop offset=".68" stopColor="#FFFFFF" />
          <stop offset=".86" stopColor="#42D9F1" />
          <stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>
        <radialGradient id={glow} cx="0" cy="0" r="1" gradientTransform="matrix(0 248 -248 0 310 306)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1A93E8" stopOpacity=".29" />
          <stop offset=".52" stopColor="#167BCB" stopOpacity=".12" />
          <stop offset="1" stopColor="#05070B" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="310" cy="310" rx="274" ry="267" fill={`url(#${glow})`} />
      <ellipse cx="309" cy="552" rx="170" ry="23" fill="#48D5F3" fillOpacity=".08" />
      <g>
        <path d={`${outerPath} ${innerPath}`} fill={`url(#${shell})`} fillRule="evenodd" />
        <path d={outerPath} stroke={`url(#${edge})`} strokeOpacity=".96" strokeWidth="2.4" />
        <path d={innerPath} stroke={`url(#${edge})`} strokeOpacity=".84" strokeWidth="1.8" />
        <path d="M252 105C239 129 197 201 125 326" stroke="#E7FCFF" strokeOpacity=".67" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M376 128C414 196 449 261 487 330" stroke="#53DFFF" strokeOpacity=".86" strokeWidth="4" strokeLinecap="round" />
        <path d="M93 428L212 359M408 457L338 498M286 88L310 157" stroke="#F5FCFF" strokeOpacity=".53" strokeWidth="1.5" />
        <path d="M175 431C217 451 259 477 299 498" stroke="#39D3F0" strokeOpacity=".72" strokeWidth="3" strokeLinecap="round" />
        <path d="M323 478C366 449 400 432 440 408" stroke="#BCEEFF" strokeOpacity=".71" strokeWidth="2" strokeLinecap="round" />
        <path d="M310 48L382 90L331 167L310 154L287 167L236 90L" stroke="#F1FCFF" strokeOpacity=".45" strokeWidth="1" />
      </g>
      <circle cx="110" cy="345" r="3" fill="#57DFF7" />
      <circle cx="514" cy="382" r="2.5" fill="#B9F3FF" />
      <circle cx="312" cy="54" r="2" fill="#FFFFFF" fillOpacity=".92" />
    </svg>
  )
}
