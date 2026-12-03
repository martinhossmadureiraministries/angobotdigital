import { lazy, Suspense, useId } from 'react'

interface GlassSculptureProps {
  className?: string
}

const ImmersiveSculptureCanvas = lazy(() => import('./ImmersiveSculptureCanvas'))
const outerPath = 'M310 48C339 48 366 63 382 90L548 370C566 400 555 439 526 457L334 568C319 577 301 577 284 568L92 457C63 439 52 400 70 370L236 90C252 63 280 48 310 48Z'
const innerPath = 'M309 154C318 154 326 159 331 167L450 368C458 382 454 400 440 408L320 477C313 481 305 481 298 477L178 408C164 400 160 382 168 368L287 167C292 159 300 154 309 154Z'

export default function GlassSculpture({ className = '' }: GlassSculptureProps) {
  const instance = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const shell = `${instance}-shell`
  const edge = `${instance}-edge`
  const glow = `${instance}-glow`
  const shadow = `${instance}-shadow`
  const blur = `${instance}-blur`

  return (
    <div className={`glass-sculpture-stage ${className}`.trim()} aria-hidden="true">
      <Suspense fallback={null}>
        <ImmersiveSculptureCanvas />
      </Suspense>
      <svg className="glass-sculpture-fallback" viewBox="0 0 620 620" fill="none" focusable="false">
        <defs>
          <linearGradient id={shell} x1="93" y1="119" x2="521" y2="511" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#F7FBFF" stopOpacity=".96" />
            <stop offset=".13" stopColor="#A9D5F6" stopOpacity=".72" />
            <stop offset=".25" stopColor="#263A57" stopOpacity=".88" />
            <stop offset=".39" stopColor="#F9F5F1" stopOpacity=".93" />
            <stop offset=".51" stopColor="#627A95" stopOpacity=".9" />
            <stop offset=".66" stopColor="#121A2A" stopOpacity=".97" />
            <stop offset=".8" stopColor="#D8F1FF" stopOpacity=".88" />
            <stop offset=".9" stopColor="#A46C5A" stopOpacity=".7" />
            <stop offset="1" stopColor="#F7FBFF" stopOpacity=".94" />
          </linearGradient>
          <linearGradient id={edge} x1="112" y1="90" x2="526" y2="500" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset=".25" stopColor="#8BD6FF" />
            <stop offset=".49" stopColor="#FFFFFF" />
            <stop offset=".69" stopColor="#F68E65" />
            <stop offset="1" stopColor="#FFFFFF" />
          </linearGradient>
          <radialGradient id={glow} cx="0" cy="0" r="1" gradientTransform="matrix(0 245 -245 0 311 305)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#82C9FF" stopOpacity=".2" />
            <stop offset=".48" stopColor="#426DD4" stopOpacity=".09" />
            <stop offset="1" stopColor="#05070B" stopOpacity="0" />
          </radialGradient>
          <filter id={shadow} x="8" y="0" width="604" height="620" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
            <feGaussianBlur in="SourceAlpha" stdDeviation="18" />
            <feOffset dy="18" />
            <feComponentTransfer><feFuncA type="linear" slope=".42" /></feComponentTransfer>
            <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id={blur} x="0" y="0" width="620" height="620" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
            <feGaussianBlur stdDeviation="2.4" />
          </filter>
        </defs>
        <ellipse cx="310" cy="310" rx="274" ry="267" fill={`url(#${glow})`} />
        <ellipse cx="309" cy="552" rx="172" ry="24" fill="#8ACDFF" fillOpacity=".11" filter={`url(#${blur})`} />
        <g filter={`url(#${shadow})`}>
          <path d={`${outerPath} ${innerPath}`} fill={`url(#${shell})`} fillRule="evenodd" />
          <path d={outerPath} stroke={`url(#${edge})`} strokeOpacity=".9" strokeWidth="2.4" />
          <path d={innerPath} stroke={`url(#${edge})`} strokeOpacity=".73" strokeWidth="1.8" />
          <path d="M252 105C239 129 197 201 125 326" stroke="#F9FCFF" strokeOpacity=".65" strokeWidth="5" strokeLinecap="round" filter={`url(#${blur})`} />
          <path d="M376 128C414 196 449 261 487 330" stroke="#89D8FF" strokeOpacity=".75" strokeWidth="4" strokeLinecap="round" />
          <path d="M93 428L212 359M408 457L338 498M286 88L310 157" stroke="#FFFFFF" strokeOpacity=".42" strokeWidth="1.5" />
          <path d="M175 431C217 451 259 477 299 498" stroke="#F7A27D" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round" />
          <path d="M323 478C366 449 400 432 440 408" stroke="#B9E6FF" strokeOpacity=".57" strokeWidth="2" strokeLinecap="round" />
        </g>
        <circle cx="110" cy="345" r="3" fill="#A9DFFF" fillOpacity=".88" />
        <circle cx="514" cy="382" r="2.5" fill="#F4A187" fillOpacity=".92" />
        <circle cx="312" cy="54" r="2" fill="#FFFFFF" fillOpacity=".86" />
      </svg>
    </div>
  )
}
