// Illustrations for the three project briefs, independent of live customer sites.
export default function ProjectArt({ theme }) {
  return <svg className={'showcase ' + theme} viewBox="0 0 360 206" aria-hidden="true">
    {theme === 'web' && <>
      <rect width="360" height="206" fill="#bfd4fc"/>
      <rect x="38" y="30" width="284" height="198" rx="9" fill="#10254b"/>
      <path d="M38 58H322" stroke="#365383"/>
      <circle cx="55" cy="44" r="4" fill="#7cf0d3"/>
      <path d="M68 44h30m112 0h20m12 0h20m12 0h25" stroke="#dce7ff" strokeWidth="3"/>
      <path d="M58 94h92m-92 18h70" stroke="white" strokeWidth="11"/>
      <path d="M58 134h90m-90 8h54" stroke="#90addd" strokeWidth="3"/>
      <rect x="58" y="161" width="51" height="16" rx="4" fill="#78edd1"/>
      {Array.from({length: 12}, (_, i) => <path key={i} transform={'translate(' + (i*9) + ' 0)'}
        d="M173 207V131L194 76V207" fill={i%2 ? '#3b63ad' : '#6c9df2'} stroke="#a3c8fa"/>)}
    </>}
    {theme === 'audit' && <>
      <rect width="360" height="206" fill="#b0ecde"/>
      <rect x="38" y="30" width="284" height="198" rx="9" fill="#fff"/>
      <path d="M58 53h78" stroke="#10304a" strokeWidth="7"/>
      <path d="M58 70h244" stroke="#d5e4ed"/>
      <circle cx="115" cy="137" r="42" fill="none" stroke="#d3deff" strokeWidth="15"/>
      <circle cx="115" cy="137" r="42" fill="none" stroke="#08766d" strokeWidth="15" strokeDasharray="165 264" transform="rotate(-90 115 137)"/>
      <path d="M103 135l9 9 17-18" stroke="#08766d" strokeWidth="5" fill="none"/>
      {[60,93,74,49].map((w,i) => <g key={w} transform={'translate(193 '+(100+i*24)+')'}>
        <rect width="103" height="9" rx="4" fill="#e9f1f6"/><rect width={w} height="9" rx="4" fill={i%2 ? '#6d93ed' : '#27b29d'}/>
      </g>)}
    </>}
    {theme === 'concept' && <>
      <rect width="360" height="206" fill="#d4efef"/>
      <circle cx="260" cy="68" r="36" fill="#fff4c8"/>
      <path d="M0 91Q60 55 127 94T260 94T360 70V206H0" fill="#70b6a5"/>
      <path d="M0 78Q107 168 232 115T360 111V206H0" fill="#287866"/>
      <path d="M0 174Q108 86 360 159V206H0" fill="#95d392"/>
      <path d="M0 147Q114 185 218 174T360 146V206H0" fill="#12504c"/>
      <ellipse cx="239" cy="149" rx="66" ry="13" fill="#d1e99c"/>
      <path d="M246 150V66" stroke="#102c39" strokeWidth="3"/>
      <path d="M247 66l33 10-33 11" fill="#ee673f"/>
    </>}
  </svg>
}
