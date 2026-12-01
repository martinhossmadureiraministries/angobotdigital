import type { WebsiteTemplate } from '../data/templates'

interface TemplateSceneProps {
  template: WebsiteTemplate
}

export default function TemplateScene({ template }: TemplateSceneProps) {
  const accent = template.accent
  const ink = '#17243B'
  const paper = '#FFFFFF'
  const soft = template.tint

  switch (template.layout) {
    case 'company':
      return (
        <>
          <rect x="20" y="18" width="260" height="232" rx="22" fill={paper} />
          <rect x="39" y="39" width="222" height="42" rx="10" fill={soft} />
          <circle cx="62" cy="60" r="11" fill={accent} opacity=".2" />
          <path d="M57 60L61 64L68 55" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="83" y="53" width="98" height="6" rx="3" fill={ink} opacity=".45" />
          <rect x="83" y="64" width="67" height="5" rx="2.5" fill={ink} opacity=".16" />
          <rect x="39" y="96" width="103" height="122" rx="11" fill="#F7F9FC" />
          <rect x="155" y="96" width="106" height="122" rx="11" fill="#F7F9FC" />
          <path d="M51 192L73 171L91 179L112 145L130 155" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="217" cy="150" r="28" fill="none" stroke={accent} strokeWidth="10" opacity=".2" />
          <path d="M217 122A28 28 0 0 1 241 164" fill="none" stroke={accent} strokeWidth="10" strokeLinecap="round" />
          <rect x="192" y="190" width="51" height="6" rx="3" fill={ink} opacity=".16" />
        </>
      )
    case 'restaurant':
      return (
        <>
          <rect x="20" y="18" width="260" height="232" rx="22" fill={accent} opacity=".1" />
          <circle cx="150" cy="132" r="91" fill={accent} opacity=".13" />
          <circle cx="150" cy="132" r="68" fill={paper} />
          <circle cx="150" cy="132" r="51" fill={soft} />
          <path d="M122 128C133 103 166 100 182 122C174 134 169 148 154 155C137 159 125 148 122 128Z" fill={accent} />
          <circle cx="140" cy="121" r="5" fill="#D6A341" />
          <circle cx="161" cy="137" r="4" fill="#608553" />
          <path d="M150 196C166 197 179 193 188 183" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" opacity=".55" />
          <path d="M73 70V191M65 70V104M73 70V104M81 70V104M65 104C65 120 81 120 81 104M225 70V191M225 70C208 84 208 107 225 112" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" opacity=".75" />
          <circle cx="215" cy="206" r="5" fill={accent} />
        </>
      )
    case 'hotel':
      return (
        <>
          <rect x="20" y="18" width="260" height="232" rx="22" fill="#DCE8DE" />
          <circle cx="226" cy="61" r="24" fill="#F8F1DD" />
          <path d="M20 164C69 131 112 148 151 168C192 189 236 173 280 146V250H20Z" fill="#AFC8AE" />
          <path d="M20 192C77 167 116 183 161 202C206 222 245 206 280 186V250H20Z" fill="#688D78" />
          <rect x="78" y="94" width="121" height="111" rx="5" fill={paper} />
          <path d="M65 99L138 53L212 99V112H65Z" fill={accent} />
          <rect x="95" y="119" width="25" height="27" rx="3" fill={soft} />
          <rect x="157" y="119" width="25" height="27" rx="3" fill={soft} />
          <rect x="125" y="161" width="28" height="44" rx="13" fill={accent} />
          <path d="M45 219H255" stroke="#456952" strokeWidth="3" strokeLinecap="round" opacity=".4" />
        </>
      )
    case 'clinic':
      return (
        <>
          <rect x="20" y="18" width="260" height="232" rx="22" fill={soft} />
          <circle cx="150" cy="129" r="88" fill={paper} />
          <circle cx="150" cy="129" r="67" fill={accent} opacity=".11" />
          <path d="M150 177S93 146 93 111C93 88 121 79 137 97L150 111L163 97C179 79 207 88 207 111C207 146 150 177 150 177Z" fill={accent} opacity=".18" />
          <path d="M100 132H129L140 111L155 152L166 130H199" fill="none" stroke={accent} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="229" cy="69" r="19" fill={accent} />
          <path d="M229 59V79M219 69H239" stroke={paper} strokeWidth="4" strokeLinecap="round" />
          <rect x="76" y="202" width="148" height="7" rx="3.5" fill={accent} opacity=".2" />
        </>
      )
    case 'school':
      return (
        <>
          <rect x="20" y="18" width="260" height="232" rx="22" fill="#F5E9C9" />
          <circle cx="220" cy="61" r="25" fill={accent} opacity=".2" />
          <path d="M20 173L90 118L148 159L207 103L280 160V250H20Z" fill={accent} opacity=".2" />
          <rect x="56" y="113" width="105" height="106" rx="8" fill={paper} />
          <path d="M109 115V218" stroke={accent} strokeWidth="3" />
          <path d="M69 133C82 126 95 128 107 136V195C92 186 80 186 69 193ZM121 136C135 128 147 128 158 134V194C145 187 133 188 121 196Z" fill={accent} opacity=".18" />
          <path d="M193 203L215 114L228 118L208 207Z" fill="#D78145" />
          <path d="M215 114L222 90L233 119Z" fill="#E9C65E" />
          <path d="M201 204L190 218L209 208Z" fill={ink} />
          <path d="M49 222H249" stroke={accent} strokeWidth="4" strokeLinecap="round" opacity=".5" />
        </>
      )
    case 'real-estate':
      return (
        <>
          <rect x="20" y="18" width="260" height="232" rx="22" fill="#EDE6DC" />
          <circle cx="226" cy="57" r="25" fill="#D7AE73" opacity=".45" />
          <path d="M21 193L80 138L128 173L187 105L279 176V250H21Z" fill="#C4B19A" opacity=".55" />
          <rect x="47" y="126" width="78" height="111" rx="4" fill={paper} />
          <rect x="139" y="89" width="90" height="148" rx="4" fill={accent} />
          <rect x="153" y="107" width="22" height="25" rx="3" fill="#F4E9D7" />
          <rect x="192" y="107" width="22" height="25" rx="3" fill="#F4E9D7" />
          <rect x="153" y="148" width="22" height="25" rx="3" fill="#F4E9D7" />
          <rect x="192" y="148" width="22" height="25" rx="3" fill="#F4E9D7" />
          <rect x="85" y="160" width="24" height="27" rx="3" fill={accent} opacity=".32" />
          <path d="M30 237H268" stroke={ink} strokeWidth="3" strokeLinecap="round" opacity=".22" />
        </>
      )
    case 'portfolio':
      return (
        <>
          <rect x="20" y="18" width="260" height="232" rx="22" fill="#1C2420" />
          <path d="M40 191L88 93L151 183L200 62L260 190Z" fill={accent} opacity=".85" />
          <circle cx="203" cy="77" r="26" fill="#F4EFD8" />
          <rect x="44" y="40" width="75" height="10" rx="5" fill="#FFFFFF" opacity=".78" />
          <rect x="44" y="58" width="48" height="5" rx="2.5" fill="#FFFFFF" opacity=".32" />
          <rect x="43" y="208" width="83" height="21" rx="10.5" fill="#FFFFFF" opacity=".13" />
          <rect x="139" y="208" width="80" height="21" rx="10.5" fill="#FFFFFF" opacity=".13" />
          <circle cx="54" cy="218" r="3" fill={accent} />
          <circle cx="150" cy="218" r="3" fill={accent} />
          <path d="M39 184C75 167 91 156 119 163" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity=".45" />
        </>
      )
    case 'shop':
      return (
        <>
          <rect x="20" y="18" width="260" height="232" rx="22" fill={soft} />
          <rect x="42" y="38" width="216" height="120" rx="14" fill={paper} />
          <rect x="57" y="52" width="87" height="91" rx="10" fill={accent} opacity=".15" />
          <path d="M77 107L101 68L126 107V129H77Z" fill={accent} opacity=".8" />
          <path d="M81 71C81 48 122 48 122 71" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
          <rect x="158" y="61" width="79" height="7" rx="3.5" fill={ink} opacity=".6" />
          <rect x="158" y="78" width="60" height="6" rx="3" fill={ink} opacity=".16" />
          <rect x="158" y="92" width="73" height="6" rx="3" fill={ink} opacity=".16" />
          <rect x="158" y="115" width="66" height="20" rx="10" fill={accent} />
          <rect x="43" y="174" width="65" height="54" rx="9" fill={paper} />
          <rect x="118" y="174" width="65" height="54" rx="9" fill={paper} />
          <rect x="193" y="174" width="65" height="54" rx="9" fill={paper} />
          <rect x="54" y="186" width="43" height="27" rx="6" fill={accent} opacity=".3" />
          <rect x="129" y="186" width="43" height="27" rx="6" fill={accent} opacity=".2" />
          <rect x="204" y="186" width="43" height="27" rx="6" fill={accent} opacity=".4" />
        </>
      )
    case 'beauty':
      return (
        <>
          <rect x="20" y="18" width="260" height="232" rx="22" fill={soft} />
          <rect x="75" y="35" width="150" height="204" rx="75" fill={paper} />
          <rect x="90" y="50" width="120" height="174" rx="60" fill={accent} opacity=".16" />
          <ellipse cx="150" cy="124" rx="42" ry="56" fill={accent} opacity=".35" />
          <path d="M115 128C120 100 156 83 182 101C191 113 179 153 151 163C132 164 113 148 115 128Z" fill="#FFFFFF" opacity=".72" />
          <path d="M61 59C44 78 41 99 51 114M239 147C252 128 254 107 246 92" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" opacity=".6" />
          <circle cx="232" cy="55" r="15" fill={accent} />
          <path d="M232 48V62M225 55H239" stroke={paper} strokeWidth="2.5" strokeLinecap="round" />
          <rect x="83" y="221" width="134" height="5" rx="2.5" fill={accent} opacity=".4" />
        </>
      )
    case 'barber':
      return (
        <>
          <rect x="20" y="18" width="260" height="232" rx="22" fill="#242321" />
          <rect x="47" y="48" width="92" height="166" rx="44" fill="#ECE2D3" />
          <rect x="60" y="61" width="66" height="140" rx="33" fill={accent} />
          <path d="M60 84L126 121M60 121L126 158M60 158L112 188" stroke="#F7F0E6" strokeWidth="15" />
          <rect x="167" y="61" width="69" height="8" rx="4" fill="#FFFFFF" opacity=".75" />
          <rect x="167" y="80" width="49" height="6" rx="3" fill="#FFFFFF" opacity=".3" />
          <path d="M177 108L198 154M205 105L184 158" stroke={accent} strokeWidth="8" strokeLinecap="round" />
          <circle cx="191" cy="128" r="24" fill="none" stroke="#E8D9C5" strokeWidth="3" />
          <rect x="162" y="181" width="75" height="24" rx="12" fill={accent} />
          <path d="M48 224H249" stroke="#FFFFFF" strokeWidth="2" opacity=".18" />
        </>
      )
    case 'gym':
      return (
        <>
          <rect x="20" y="18" width="260" height="232" rx="22" fill="#22251E" />
          <circle cx="150" cy="132" r="90" fill={accent} opacity=".12" />
          <circle cx="150" cy="132" r="64" fill="none" stroke={accent} strokeWidth="8" />
          <path d="M80 129H107L123 95L149 169L173 119L188 139H220" fill="none" stroke={accent} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M58 76V188M48 92V171M70 96V168M242 76V188M231 96V168M253 92V171" stroke="#E9E9DB" strokeWidth="8" strokeLinecap="round" />
          <path d="M70 132H231" stroke="#E9E9DB" strokeWidth="7" strokeLinecap="round" />
          <rect x="54" y="211" width="192" height="6" rx="3" fill={accent} opacity=".4" />
        </>
      )
    case 'construction':
      return (
        <>
          <rect x="20" y="18" width="260" height="232" rx="22" fill="#E9E3D7" />
          <path d="M64 222V64H228V222" fill="none" stroke={ink} strokeWidth="5" />
          <path d="M49 65H249M94 65V35M199 65V35M94 36H249M219 36L236 55M226 36L211 56" stroke={accent} strokeWidth="5" strokeLinecap="round" />
          <rect x="81" y="95" width="33" height="34" fill={accent} opacity=".32" />
          <rect x="129" y="95" width="33" height="34" fill={accent} opacity=".32" />
          <rect x="177" y="95" width="33" height="34" fill={accent} opacity=".32" />
          <rect x="81" y="147" width="33" height="34" fill={accent} opacity=".22" />
          <rect x="129" y="147" width="33" height="34" fill={accent} opacity=".22" />
          <rect x="177" y="147" width="33" height="34" fill={accent} opacity=".22" />
          <path d="M40 224H260" stroke={ink} strokeWidth="4" strokeLinecap="round" opacity=".35" />
          <path d="M46 215L62 185L78 215ZM219 215L235 185L251 215Z" fill="#E8B550" />
        </>
      )
    case 'legal':
      return (
        <>
          <rect x="20" y="18" width="260" height="232" rx="22" fill="#ECEAE2" />
          <path d="M150 51V205M97 82H203M150 54L119 81M150 54L181 81" stroke={accent} strokeWidth="5" strokeLinecap="round" />
          <path d="M94 83L71 142H117L94 83ZM206 83L183 142H229L206 83Z" fill={accent} opacity=".2" stroke={accent} strokeWidth="3" strokeLinejoin="round" />
          <path d="M66 143C69 164 119 164 122 143M178 143C181 164 231 164 234 143" fill="none" stroke={accent} strokeWidth="4" />
          <path d="M116 204H184M103 219H197" stroke={ink} strokeWidth="5" strokeLinecap="round" opacity=".52" />
          <circle cx="150" cy="52" r="8" fill={accent} />
        </>
      )
    case 'logistics':
      return (
        <>
          <rect x="20" y="18" width="260" height="232" rx="22" fill="#E8F0F4" />
          <path d="M44 177C76 140 101 169 131 132C158 99 183 123 210 91C226 72 239 76 254 65" fill="none" stroke={accent} strokeWidth="5" strokeDasharray="8 8" strokeLinecap="round" />
          <circle cx="47" cy="175" r="10" fill={accent} /><circle cx="252" cy="65" r="10" fill={accent} />
          <path d="M79 144V171H212V126H175L155 105H111V144Z" fill={paper} stroke={ink} strokeWidth="4" strokeLinejoin="round" />
          <path d="M175 126H198V145H175Z" fill={accent} opacity=".35" />
          <circle cx="113" cy="176" r="14" fill={ink} /><circle cx="113" cy="176" r="5" fill={paper} />
          <circle cx="185" cy="176" r="14" fill={ink} /><circle cx="185" cy="176" r="5" fill={paper} />
          <rect x="48" y="205" width="68" height="7" rx="3.5" fill={ink} opacity=".2" />
        </>
      )
    case 'tourism':
      return (
        <>
          <rect x="20" y="18" width="260" height="232" rx="22" fill="#D8ECEB" />
          <circle cx="213" cy="69" r="29" fill="#F7D486" />
          <path d="M20 164L91 90L134 143L176 106L280 181V250H20Z" fill="#8CB5A3" />
          <path d="M20 193L91 133L144 174L197 142L280 202V250H20Z" fill={accent} opacity=".74" />
          <path d="M20 218C71 200 107 209 147 218C193 229 235 212 280 205V250H20Z" fill="#207C8C" />
          <path d="M73 194C80 166 99 149 118 143C139 149 154 168 157 194M118 143V207M93 160L77 149M99 152L89 136M140 158L156 147M146 167L164 165" fill="none" stroke="#F5F0DB" strokeWidth="4" strokeLinecap="round" />
          <circle cx="45" cy="60" r="3" fill={accent} /><circle cx="61" cy="78" r="2" fill={accent} />
        </>
      )
    case 'events':
      return (
        <>
          <rect x="20" y="18" width="260" height="232" rx="22" fill="#281C2A" />
          <path d="M49 51H251L224 93H76Z" fill={accent} opacity=".7" />
          <path d="M76 93H224V213H76Z" fill="#4E2C53" />
          <circle cx="149" cy="138" r="41" fill="#F4D678" />
          <path d="M137 116V160L171 138Z" fill="#542F50" />
          <path d="M54 54L80 93L51 173M246 54L220 93L249 173" fill="none" stroke="#EDB65D" strokeWidth="3" opacity=".65" />
          <path d="M47 44L42 30M79 61L88 43M222 55L215 37M254 91L267 79M61 191L49 205M236 189L249 204" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          <rect x="104" y="218" width="92" height="8" rx="4" fill="#F5E6C9" opacity=".5" />
        </>
      )
    case 'ngo':
      return (
        <>
          <rect x="20" y="18" width="260" height="232" rx="22" fill="#E7EFE2" />
          <circle cx="150" cy="124" r="81" fill="#FFFFFF" />
          <path d="M150 186C128 166 89 140 89 108C89 86 117 76 133 96L150 115L167 96C183 76 211 86 211 108C211 140 172 166 150 186Z" fill={accent} opacity=".22" />
          <path d="M150 166C148 133 167 106 198 93C199 124 183 151 150 166Z" fill={accent} />
          <path d="M149 165C144 135 127 117 103 110C105 138 122 158 149 165Z" fill="#98B67B" />
          <path d="M150 165V122" stroke="#486F53" strokeWidth="4" strokeLinecap="round" />
          <circle cx="70" cy="70" r="8" fill={accent} opacity=".4" /><circle cx="228" cy="191" r="7" fill={accent} opacity=".45" />
          <path d="M57 215C80 199 102 197 122 207M178 207C199 197 221 199 243 215" fill="none" stroke={accent} strokeWidth="5" strokeLinecap="round" opacity=".45" />
        </>
      )
    case 'agriculture':
      return (
        <>
          <rect x="20" y="18" width="260" height="232" rx="22" fill="#E7EBD9" />
          <circle cx="220" cy="61" r="26" fill="#E5BB69" />
          <path d="M20 156C73 131 107 141 151 161C196 182 241 160 280 138V250H20Z" fill="#A6B785" />
          <path d="M20 190C71 166 110 178 150 194C194 212 242 193 280 174V250H20Z" fill="#7B9C5A" />
          <path d="M20 221C75 199 111 209 155 224C200 239 243 220 280 205V250H20Z" fill="#53794A" />
          <path d="M148 177C145 129 168 96 210 82C212 128 189 161 148 177Z" fill={accent} />
          <path d="M148 176C142 133 119 110 83 104C85 143 110 168 148 176Z" fill="#8EAD67" />
          <path d="M149 176V121" stroke="#486F42" strokeWidth="5" strokeLinecap="round" />
        </>
      )
    case 'startup':
      return (
        <>
          <rect x="20" y="18" width="260" height="232" rx="22" fill="#E9EAFB" />
          <rect x="42" y="42" width="216" height="184" rx="14" fill="#FFFFFF" />
          <rect x="42" y="42" width="39" height="184" rx="14" fill="#23294B" />
          <circle cx="61" cy="62" r="7" fill={accent} />
          <rect x="54" y="86" width="14" height="4" rx="2" fill="#FFFFFF" opacity=".35" />
          <rect x="54" y="102" width="14" height="4" rx="2" fill="#FFFFFF" opacity=".35" />
          <rect x="54" y="118" width="14" height="4" rx="2" fill="#FFFFFF" opacity=".35" />
          <rect x="96" y="60" width="104" height="8" rx="4" fill={ink} opacity=".55" />
          <rect x="96" y="80" width="68" height="6" rx="3" fill={ink} opacity=".15" />
          <rect x="96" y="103" width="64" height="42" rx="7" fill={accent} opacity=".14" />
          <rect x="170" y="103" width="68" height="42" rx="7" fill={accent} opacity=".08" />
          <path d="M105 133L119 123L130 127L145 112" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="96" y="158" width="142" height="48" rx="7" fill={soft} />
          <path d="M109 191C125 185 129 171 144 179C158 187 171 165 185 173C199 181 211 166 226 170" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        </>
      )
    case 'resume':
      return (
        <>
          <rect x="20" y="18" width="260" height="232" rx="22" fill="#E7ECF4" />
          <rect x="65" y="33" width="170" height="204" rx="10" fill="#FFFFFF" />
          <circle cx="103" cy="78" r="24" fill={accent} opacity=".18" />
          <circle cx="103" cy="72" r="10" fill={accent} opacity=".75" />
          <path d="M84 99C87 85 95 81 103 81C112 81 119 88 122 99" fill={accent} opacity=".66" />
          <rect x="139" y="62" width="70" height="8" rx="4" fill={ink} opacity=".64" />
          <rect x="139" y="79" width="56" height="5" rx="2.5" fill={ink} opacity=".18" />
          <rect x="84" y="121" width="123" height="5" rx="2.5" fill={accent} opacity=".72" />
          <path d="M91 146V211" stroke={accent} strokeWidth="2" opacity=".38" />
          <circle cx="91" cy="151" r="4" fill={accent} /><circle cx="91" cy="178" r="4" fill={accent} /><circle cx="91" cy="205" r="4" fill={accent} />
          <rect x="105" y="147" width="90" height="5" rx="2.5" fill={ink} opacity=".5" />
          <rect x="105" y="158" width="73" height="4" rx="2" fill={ink} opacity=".16" />
          <rect x="105" y="175" width="84" height="5" rx="2.5" fill={ink} opacity=".5" />
          <rect x="105" y="186" width="68" height="4" rx="2" fill={ink} opacity=".16" />
          <rect x="105" y="202" width="78" height="5" rx="2.5" fill={ink} opacity=".5" />
          <rect x="105" y="213" width="59" height="4" rx="2" fill={ink} opacity=".16" />
        </>
      )
  }
}
