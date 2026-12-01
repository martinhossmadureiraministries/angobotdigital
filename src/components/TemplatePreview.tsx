import { useId } from 'react'
import type { ReactNode } from 'react'
import type { WebsiteTemplate } from '../data/templates'

interface TemplatePreviewProps {
  template: WebsiteTemplate
  className?: string
}

function Scene({ template, gradientId }: { template: WebsiteTemplate; gradientId: string }): ReactNode {
  const { accent, tint, layout } = template
  const windowFill = '#FFFFFF'
  const ink = '#15233A'

  switch (layout) {
    case 'corporate':
      return (
        <>
          <rect x="414" y="82" width="297" height="270" rx="20" fill={tint} />
          <rect x="435" y="103" width="255" height="226" rx="14" fill="#FFFFFF" />
          <rect x="453" y="121" width="92" height="8" rx="4" fill={ink} opacity=".62" />
          <rect x="453" y="139" width="61" height="6" rx="3" fill={ink} opacity=".16" />
          <rect x="453" y="163" width="218" height="54" rx="8" fill={tint} />
          <circle cx="481" cy="190" r="15" fill={accent} opacity=".18" />
          <path d="M475 191L480 196L489 184" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="508" y="179" width="98" height="7" rx="4" fill={ink} opacity=".48" />
          <rect x="508" y="194" width="72" height="6" rx="3" fill={ink} opacity=".16" />
          <rect x="453" y="232" width="101" height="80" rx="8" fill="#F6F8FC" />
          <rect x="566" y="232" width="105" height="80" rx="8" fill="#F6F8FC" />
          <path d="M466 291L483 278L497 283L515 261L540 270" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="634" cy="270" r="23" fill="none" stroke={accent} strokeWidth="7" opacity=".18" />
          <path d="M634 247A23 23 0 0 1 654 281" fill="none" stroke={accent} strokeWidth="7" strokeLinecap="round" />
          <rect x="612" y="301" width="44" height="5" rx="2.5" fill={ink} opacity=".17" />
        </>
      )
    case 'architecture':
    case 'construction':
      return (
        <>
          <rect x="414" y="82" width="298" height="270" rx="20" fill={accent} opacity=".12" />
          <circle cx="647" cy="129" r="39" fill="#FFFFFF" opacity=".72" />
          <path d="M414 267L486 183L545 225L616 143L712 236V352H414Z" fill={accent} opacity=".20" />
          <rect x="469" y="159" width="107" height="193" rx="4" fill={windowFill} />
          <path d="M454 160L522 113L591 160V178H454Z" fill={accent} />
          <rect x="488" y="181" width="23" height="35" rx="3" fill={accent} opacity=".54" />
          <rect x="533" y="181" width="23" height="35" rx="3" fill={accent} opacity=".54" />
          <rect x="488" y="230" width="23" height="35" rx="3" fill={accent} opacity=".38" />
          <rect x="533" y="230" width="23" height="35" rx="3" fill={accent} opacity=".38" />
          <rect x="508" y="297" width="28" height="55" rx="14" fill={accent} />
          <rect x="596" y="225" width="84" height="127" rx="4" fill="#FFFFFF" />
          <rect x="611" y="243" width="19" height="27" rx="3" fill={accent} opacity=".42" />
          <rect x="645" y="243" width="19" height="27" rx="3" fill={accent} opacity=".42" />
          <path d="M426 352H704" stroke={accent} strokeWidth="3" strokeLinecap="round" opacity=".55" />
        </>
      )
    case 'commerce':
      return (
        <>
          <rect x="416" y="85" width="291" height="262" rx="20" fill={tint} />
          <rect x="437" y="105" width="249" height="151" rx="13" fill="#FFFFFF" />
          <rect x="455" y="124" width="73" height="112" rx="10" fill={accent} opacity=".18" />
          <path d="M470 185L489 146L513 185V215H470Z" fill={accent} opacity=".78" />
          <path d="M470 152C470 136 495 136 495 152" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
          <rect x="542" y="129" width="121" height="10" rx="5" fill={ink} opacity=".68" />
          <rect x="542" y="148" width="89" height="8" rx="4" fill={ink} opacity=".15" />
          <rect x="542" y="163" width="102" height="8" rx="4" fill={ink} opacity=".15" />
          <rect x="542" y="194" width="80" height="24" rx="12" fill={accent} />
          <text x="554" y="210" fill="#FFFFFF" fontSize="9" fontWeight="700">EXPLORAR</text>
          <rect x="437" y="270" width="76" height="58" rx="10" fill="#FFFFFF" />
          <rect x="522" y="270" width="77" height="58" rx="10" fill="#FFFFFF" />
          <rect x="608" y="270" width="78" height="58" rx="10" fill="#FFFFFF" />
          <rect x="451" y="282" width="47" height="29" rx="6" fill={accent} opacity=".28" />
          <rect x="537" y="282" width="47" height="29" rx="6" fill={accent} opacity=".20" />
          <rect x="622" y="282" width="49" height="29" rx="6" fill={accent} opacity=".34" />
        </>
      )
    case 'food':
      return (
        <>
          <rect x="414" y="82" width="297" height="270" rx="20" fill={tint} />
          <circle cx="566" cy="215" r="107" fill={accent} opacity=".13" />
          <circle cx="566" cy="215" r="78" fill="#FFFFFF" />
          <circle cx="566" cy="215" r="62" fill={accent} opacity=".15" />
          <circle cx="566" cy="215" r="49" fill="#FFFFFF" />
          <path d="M537 202C551 181 581 183 594 201C584 209 579 221 567 228C552 235 538 222 537 202Z" fill={accent} opacity=".86" />
          <circle cx="550" cy="201" r="5" fill="#E2A344" />
          <circle cx="574" cy="215" r="5" fill="#638E50" />
          <circle cx="558" cy="224" r="4" fill="#E2A344" />
          <path d="M484 114C502 104 514 105 527 116M611 307C631 313 646 307 655 294" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" opacity=".55" />
          <path d="M461 284C448 268 449 251 461 238M672 157C685 171 686 189 678 202" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" opacity=".44" />
          <rect x="506" y="325" width="122" height="8" rx="4" fill={accent} opacity=".2" />
        </>
      )
    case 'travel':
    case 'hospitality':
      return (
        <>
          <rect x="414" y="82" width="297" height="270" rx="20" fill={accent} opacity=".15" />
          <circle cx="639" cy="137" r="34" fill="#FFFFFF" opacity=".9" />
          <path d="M414 246C461 212 503 217 548 243C589 268 645 263 711 218V352H414Z" fill={accent} opacity=".28" />
          <path d="M414 281C461 251 500 266 545 284C602 306 659 286 711 259V352H414Z" fill={accent} opacity=".57" />
          <path d="M414 316C478 289 522 312 575 325C624 337 670 320 711 302V352H414Z" fill={accent} />
          <path d="M454 222C463 183 488 155 513 145C538 154 554 181 558 222" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity=".85" />
          <path d="M514 145L512 229" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity=".85" />
          <path d="M483 167L460 155M490 156L476 137M537 161L557 148M542 173L565 169" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity=".85" />
          {layout === 'hospitality' && <rect x="596" y="220" width="73" height="68" rx="6" fill="#FFFFFF" opacity=".92" />}
        </>
      )
    case 'health':
    case 'fitness':
      return (
        <>
          <rect x="414" y="82" width="297" height="270" rx="20" fill={tint} />
          <circle cx="565" cy="205" r="94" fill={accent} opacity=".12" />
          <circle cx="565" cy="205" r="65" fill="#FFFFFF" />
          {layout === 'health' ? (
            <>
              <path d="M565 259S493 218 493 174C493 145 529 135 547 158L565 179L583 158C601 135 637 145 637 174C637 218 565 259 565 259Z" fill={accent} opacity=".18" />
              <path d="M514 204H543L553 185L570 226L582 204H615" fill="none" stroke={accent} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="629" cy="119" r="15" fill={accent} />
              <path d="M629 111V127M621 119H637" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="565" cy="205" r="54" fill={accent} opacity=".2" />
              <path d="M528 229L554 174L581 225L605 183" fill="none" stroke={accent} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="617" cy="126" r="13" fill={accent} />
              <path d="M493 291H643" stroke={accent} strokeWidth="4" strokeLinecap="round" opacity=".36" />
            </>
          )}
          <rect x="457" y="319" width="216" height="9" rx="5" fill={accent} opacity=".18" />
        </>
      )
    case 'beauty':
      return (
        <>
          <rect x="414" y="82" width="297" height="270" rx="20" fill={tint} />
          <rect x="478" y="107" width="175" height="219" rx="88" fill="#FFFFFF" />
          <rect x="493" y="122" width="145" height="188" rx="73" fill={accent} opacity=".18" />
          <ellipse cx="565" cy="210" rx="52" ry="66" fill={accent} opacity=".43" />
          <path d="M530 218C540 189 583 171 601 193C609 209 593 248 563 254C544 254 527 240 530 218Z" fill="#FFFFFF" opacity=".7" />
          <circle cx="634" cy="119" r="18" fill={accent} opacity=".86" />
          <path d="M634 108V130M623 119H645" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M467 326H663" stroke={accent} strokeWidth="4" strokeLinecap="round" opacity=".3" />
        </>
      )
    case 'learning':
      return (
        <>
          <rect x="414" y="82" width="297" height="270" rx="20" fill={tint} />
          <circle cx="639" cy="128" r="33" fill={accent} opacity=".17" />
          <rect x="458" y="143" width="94" height="142" rx="12" fill={accent} opacity=".3" transform="rotate(-8 458 143)" />
          <rect x="482" y="132" width="105" height="157" rx="12" fill="#FFFFFF" />
          <rect x="497" y="151" width="71" height="62" rx="8" fill={accent} opacity=".72" />
          <path d="M509 198L525 174L538 188L550 168L561 198Z" fill="#FFFFFF" opacity=".88" />
          <rect x="498" y="228" width="66" height="7" rx="4" fill={ink} opacity=".54" />
          <rect x="498" y="243" width="51" height="6" rx="3" fill={ink} opacity=".18" />
          <circle cx="633" cy="246" r="39" fill="#FFFFFF" />
          <path d="M620 228V264L648 246Z" fill={accent} />
          <path d="M445 320H674" stroke={accent} strokeWidth="4" strokeLinecap="round" opacity=".26" />
        </>
      )
    case 'editorial':
      return (
        <>
          <rect x="414" y="82" width="297" height="270" rx="20" fill={tint} />
          <rect x="437" y="104" width="118" height="224" rx="10" fill={accent} opacity=".86" />
          <path d="M437 259L481 207L519 241L555 190V328H437Z" fill="#FFFFFF" opacity=".35" />
          <circle cx="507" cy="162" r="26" fill="#FFFFFF" opacity=".75" />
          <rect x="570" y="105" width="116" height="101" rx="10" fill="#FFFFFF" />
          <rect x="583" y="119" width="88" height="73" rx="8" fill={accent} opacity=".32" />
          <circle cx="626" cy="154" r="23" fill={accent} opacity=".68" />
          <rect x="570" y="219" width="116" height="109" rx="10" fill="#FFFFFF" />
          <rect x="585" y="236" width="84" height="8" rx="4" fill={ink} opacity=".58" />
          <rect x="585" y="252" width="70" height="7" rx="4" fill={ink} opacity=".17" />
          <rect x="585" y="267" width="78" height="7" rx="4" fill={ink} opacity=".17" />
          <rect x="585" y="291" width="58" height="22" rx="11" fill={accent} />
        </>
      )
    case 'agriculture':
      return (
        <>
          <rect x="414" y="82" width="297" height="270" rx="20" fill={tint} />
          <circle cx="639" cy="132" r="34" fill="#FFFFFF" />
          <path d="M414 247C463 227 508 233 554 254C612 280 662 264 711 238V352H414Z" fill={accent} opacity=".28" />
          <path d="M414 282C465 263 515 274 555 291C612 316 663 293 711 272V352H414Z" fill={accent} opacity=".57" />
          <path d="M414 320C470 295 517 310 564 327C614 345 666 324 711 308V352H414Z" fill={accent} />
          <path d="M553 270C551 230 575 196 616 182C618 223 596 255 553 270Z" fill="#FFFFFF" opacity=".84" />
          <path d="M552 269C546 226 521 203 488 196C491 232 514 260 552 269Z" fill="#FFFFFF" opacity=".66" />
          <path d="M553 269V211" stroke={accent} strokeWidth="4" strokeLinecap="round" />
        </>
      )
    case 'finance':
      return (
        <>
          <rect x="414" y="82" width="297" height="270" rx="20" fill={tint} />
          <rect x="434" y="103" width="257" height="190" rx="14" fill="#FFFFFF" />
          <circle cx="466" cy="134" r="13" fill={accent} opacity=".18" />
          <rect x="489" y="128" width="74" height="9" rx="5" fill={ink} opacity=".58" />
          <rect x="452" y="166" width="42" height="95" rx="7" fill={accent} opacity=".18" />
          <rect x="506" y="192" width="42" height="69" rx="7" fill={accent} opacity=".38" />
          <rect x="560" y="153" width="42" height="108" rx="7" fill={accent} opacity=".58" />
          <rect x="614" y="177" width="42" height="84" rx="7" fill={accent} />
          <path d="M452 233L516 211L565 179L623 194L668 150" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity=".62" />
          <circle cx="668" cy="150" r="5" fill={ink} />
          <rect x="434" y="307" width="120" height="25" rx="12" fill="#FFFFFF" />
          <rect x="565" y="307" width="126" height="25" rx="12" fill="#FFFFFF" />
        </>
      )
    case 'media':
      return (
        <>
          <rect x="414" y="82" width="297" height="270" rx="20" fill={accent} opacity=".13" />
          <rect x="433" y="103" width="259" height="160" rx="16" fill={accent} opacity=".28" />
          <circle cx="562" cy="183" r="47" fill="#FFFFFF" opacity=".94" />
          <path d="M550 157V209L591 183Z" fill={accent} />
          <rect x="433" y="278" width="135" height="12" rx="6" fill={ink} opacity=".48" />
          <rect x="433" y="299" width="93" height="8" rx="4" fill={ink} opacity=".15" />
          <rect x="433" y="318" width="257" height="4" rx="2" fill={accent} opacity=".2" />
          <rect x="433" y="318" width="108" height="4" rx="2" fill={accent} />
          <circle cx="569" cy="320" r="7" fill={accent} />
          <path d="M620 113C640 128 651 146 651 164M630 105C657 125 670 145 671 168" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity=".8" />
        </>
      )
    case 'audio':
      return (
        <>
          <rect x="414" y="82" width="297" height="270" rx="20" fill={tint} />
          <circle cx="567" cy="215" r="91" fill={accent} opacity=".13" />
          <circle cx="567" cy="215" r="65" fill={accent} />
          <path d="M551 183V247L602 215Z" fill="#FFFFFF" />
          <g fill={accent} opacity=".42">
            <rect x="453" y="134" width="8" height="37" rx="4" />
            <rect x="469" y="120" width="8" height="64" rx="4" />
            <rect x="485" y="142" width="8" height="31" rx="4" />
            <rect x="641" y="146" width="8" height="46" rx="4" />
            <rect x="657" y="125" width="8" height="79" rx="4" />
            <rect x="673" y="150" width="8" height="40" rx="4" />
            <rect x="461" y="264" width="8" height="39" rx="4" />
            <rect x="477" y="249" width="8" height="69" rx="4" />
            <rect x="493" y="269" width="8" height="32" rx="4" />
            <rect x="633" y="266" width="8" height="43" rx="4" />
            <rect x="649" y="248" width="8" height="75" rx="4" />
            <rect x="665" y="270" width="8" height="35" rx="4" />
          </g>
        </>
      )
    case 'dashboard':
      return (
        <>
          <rect x="414" y="82" width="297" height="270" rx="20" fill={tint} />
          <rect x="434" y="103" width="257" height="226" rx="14" fill="#FFFFFF" />
          <rect x="452" y="121" width="102" height="9" rx="5" fill={ink} opacity=".54" />
          <rect x="452" y="143" width="65" height="6" rx="3" fill={ink} opacity=".16" />
          <rect x="452" y="169" width="104" height="52" rx="8" fill={accent} opacity=".12" />
          <rect x="566" y="169" width="106" height="52" rx="8" fill={accent} opacity=".08" />
          <rect x="466" y="181" width="43" height="7" rx="4" fill={ink} opacity=".2" />
          <rect x="466" y="195" width="60" height="12" rx="6" fill={accent} opacity=".78" />
          <rect x="580" y="181" width="43" height="7" rx="4" fill={ink} opacity=".2" />
          <path d="M580 204L594 195L607 199L622 185L640 191L659 178" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="452" y="236" width="220" height="72" rx="9" fill={tint} />
          <path d="M467 285C490 277 497 256 518 264C540 272 551 248 572 258C592 268 605 244 625 253C641 260 649 247 660 242" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <path d={`M467 285C490 277 497 256 518 264C540 272 551 248 572 258C592 268 605 244 625 253C641 260 649 247 660 242V304H467Z`} fill={`url(#${gradientId})`} opacity=".24" />
        </>
      )
    case 'personal':
    default:
      return (
        <>
          <rect x="414" y="82" width="297" height="270" rx="20" fill={tint} />
          <rect x="453" y="107" width="120" height="221" rx="60" fill="#FFFFFF" />
          <rect x="466" y="120" width="94" height="193" rx="47" fill={accent} opacity=".25" />
          <circle cx="513" cy="183" r="31" fill={accent} opacity=".76" />
          <path d="M474 271C480 229 501 216 514 216C533 216 550 235 554 271V300H474Z" fill={accent} opacity=".78" />
          <rect x="592" y="137" width="85" height="9" rx="5" fill={ink} opacity=".56" />
          <rect x="592" y="157" width="67" height="7" rx="4" fill={ink} opacity=".17" />
          <rect x="592" y="173" width="75" height="7" rx="4" fill={ink} opacity=".17" />
          <rect x="592" y="209" width="80" height="24" rx="12" fill={accent} />
          <path d="M592 270H676M592 287H654" stroke={accent} strokeWidth="4" strokeLinecap="round" opacity=".28" />
        </>
      )
  }
}

export default function TemplatePreview({ template, className = '' }: TemplatePreviewProps) {
  const rawId = useId().replace(/:/g, '')
  const gradientId = `template-fill-${rawId}`
  const titleId = `template-title-${rawId}`

  return (
    <svg className={`template-artwork ${className}`} viewBox="0 0 760 440" role="img" aria-labelledby={titleId} xmlns="http://www.w3.org/2000/svg">
      <title id={titleId}>Pré-visualização do conceito {template.name} — {template.category}</title>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={template.accent} />
          <stop offset="1" stopColor={template.accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="760" height="440" fill={template.tint} />
      <rect x="0" y="0" width="760" height="40" fill="#FFFFFF" />
      <circle cx="20" cy="20" r="4" fill={template.accent} />
      <circle cx="34" cy="20" r="4" fill="#E7EAF0" />
      <circle cx="48" cy="20" r="4" fill="#E7EAF0" />
      <rect x="260" y="11" width="240" height="18" rx="9" fill="#F2F4F7" />
      <text x="28" y="67" fill={template.accent} fontSize="10" fontWeight="800" letterSpacing="1.8">{template.wordmark}</text>
      <rect x="526" y="54" width="36" height="4" rx="2" fill="#15233A" opacity=".22" />
      <rect x="577" y="54" width="36" height="4" rx="2" fill="#15233A" opacity=".22" />
      <rect x="628" y="49" width="81" height="16" rx="8" fill={template.accent} opacity=".14" />
      <text x="641" y="60" fill={template.accent} fontSize="7" fontWeight="700">CONTACTAR</text>
      <text x="48" y="146" fill="#15233A" fontSize="33" fontWeight="750" letterSpacing="-1.2">{template.name}</text>
      <text x="49" y="169" fill="#617086" fontSize="11" fontWeight="500">{template.category} · Angola</text>
      <rect x="49" y="191" width="248" height="8" rx="4" fill="#15233A" opacity=".36" />
      <rect x="49" y="208" width="218" height="7" rx="4" fill="#15233A" opacity=".16" />
      <rect x="49" y="223" width="232" height="7" rx="4" fill="#15233A" opacity=".16" />
      <rect x="49" y="252" width="97" height="29" rx="14.5" fill={template.accent} />
      <text x="67" y="270" fill="#FFFFFF" fontSize="8" fontWeight="700" letterSpacing=".3">SABER MAIS</text>
      <circle cx="303" cy="269" r="14" fill="#FFFFFF" />
      <path d="M298 269H308M304 265L308 269L304 273" stroke={template.accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <Scene template={template} gradientId={gradientId} />
      <path d="M49 318H325" stroke="#15233A" strokeOpacity=".08" />
      <circle cx="56" cy="338" r="4" fill={template.accent} opacity=".7" />
      <rect x="67" y="335" width="72" height="5" rx="2.5" fill="#15233A" opacity=".18" />
      <circle cx="164" cy="338" r="4" fill={template.accent} opacity=".45" />
      <rect x="175" y="335" width="83" height="5" rx="2.5" fill="#15233A" opacity=".12" />
    </svg>
  )
}
