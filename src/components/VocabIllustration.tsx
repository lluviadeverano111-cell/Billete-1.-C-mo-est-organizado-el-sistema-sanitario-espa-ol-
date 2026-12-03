export type IllustrationId =
  | 'centro-salud'
  | 'comunidad'
  | 'sanidad-publica'
  | 'sanidad-privada'
  | 'tarjeta-sanitaria'
  | 'medico-cabecera'
  | 'hospital-urgencias'
  | 'medicinas-descuento'
  | 'listas-espera';

interface VocabIllustrationProps {
  id: IllustrationId;
  alt: string;
  className?: string;
}

export function VocabIllustration({ id, alt, className = 'w-full h-full' }: VocabIllustrationProps) {
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label={alt}
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      {id === 'centro-salud' && <CentroSaludScene />}
      {id === 'comunidad' && <ComunidadScene />}
      {id === 'sanidad-publica' && <SanidadPublicaScene />}
      {id === 'sanidad-privada' && <SanidadPrivadaScene />}
      {id === 'tarjeta-sanitaria' && <TarjetaSanitariaScene />}
      {id === 'medico-cabecera' && <MedicoCabeceraScene />}
      {id === 'hospital-urgencias' && <HospitalUrgenciasScene />}
      {id === 'medicinas-descuento' && <MedicinasDescuentoScene />}
      {id === 'listas-espera' && <ListasEsperaScene />}
    </svg>
  );
}

/* 1. Spanish Centro de Salud — Mediterranean flat editorial architecture */
function CentroSaludScene() {
  return (
    <>
      <rect width="400" height="300" fill="#DBEAFE" />
      {/* Sunlit Mediterranean sky arc */}
      <circle cx="332" cy="64" r="34" fill="#FDE047" />
      <circle cx="332" cy="64" r="46" fill="#FEF08A" opacity="0.45" />
      {/* Soft geometric clouds */}
      <rect x="44" y="48" width="76" height="20" rx="10" fill="#FFFFFF" opacity="0.9" />
      <rect x="64" y="38" width="44" height="18" rx="9" fill="#FFFFFF" opacity="0.9" />
      <rect x="208" y="64" width="58" height="15" rx="7.5" fill="#FFFFFF" opacity="0.8" />

      {/* Ground plaza */}
      <rect x="0" y="232" width="400" height="68" fill="#FEF3C7" />
      <rect x="0" y="232" width="400" height="8" fill="#FDE68A" />
      <line x1="0" y1="262" x2="400" y2="262" stroke="#F59E0B" strokeOpacity="0.2" strokeWidth="2" />

      {/* Background warm Spanish apartment block */}
      <rect x="24" y="138" width="66" height="94" rx="4" fill="#FDBA74" />
      <rect x="20" y="132" width="74" height="10" rx="3" fill="#EA580C" />
      <rect x="36" y="154" width="14" height="22" rx="2" fill="#FFF7ED" />
      <rect x="62" y="154" width="14" height="22" rx="2" fill="#FFF7ED" />
      <rect x="36" y="188" width="14" height="22" rx="2" fill="#FFF7ED" />
      <rect x="62" y="188" width="14" height="22" rx="2" fill="#FFF7ED" />

      {/* Main Centro de Salud building */}
      <rect x="96" y="108" width="214" height="124" rx="8" fill="#FFFFFF" />
      {/* Building subtle side shadow */}
      <rect x="282" y="108" width="28" height="124" rx="4" fill="#E0F2FE" />
      {/* Terracotta architectural roof band */}
      <rect x="90" y="98" width="226" height="16" rx="5" fill="#EA580C" />
      <rect x="96" y="114" width="214" height="6" fill="#0284C7" />

      {/* Upper windows */}
      <rect x="114" y="132" width="38" height="28" rx="4" fill="#38BDF8" />
      <rect x="164" y="132" width="38" height="28" rx="4" fill="#38BDF8" />
      <rect x="214" y="132" width="38" height="28" rx="4" fill="#38BDF8" />
      <line x1="133" y1="132" x2="133" y2="160" stroke="#FFFFFF" strokeWidth="2.5" />
      <line x1="183" y1="132" x2="183" y2="160" stroke="#FFFFFF" strokeWidth="2.5" />
      <line x1="233" y1="132" x2="233" y2="160" stroke="#FFFFFF" strokeWidth="2.5" />

      {/* Medical cross emblem badge */}
      <rect x="262" y="128" width="34" height="34" rx="8" fill="#10B981" />
      <rect x="275" y="135" width="8" height="20" rx="2" fill="#FFFFFF" />
      <rect x="269" y="141" width="20" height="8" rx="2" fill="#FFFFFF" />

      {/* Entrance canopy & sliding glass doors */}
      <rect x="148" y="176" width="86" height="8" rx="3" fill="#1D4ED8" />
      <rect x="156" y="184" width="70" height="48" rx="3" fill="#0EA5E9" />
      <rect x="162" y="188" width="27" height="44" fill="#BAE6FD" />
      <rect x="193" y="188" width="27" height="44" fill="#E0F2FE" />

      {/* Side ground windows */}
      <rect x="114" y="182" width="26" height="28" rx="4" fill="#7DD3FC" />
      <rect x="242" y="182" width="26" height="28" rx="4" fill="#7DD3FC" />

      {/* Mediterranean trees */}
      <rect x="342" y="194" width="8" height="38" rx="3" fill="#92400E" />
      <circle cx="346" cy="176" r="24" fill="#0D9488" />
      <circle cx="334" cy="184" r="16" fill="#14B8A6" />
      <circle cx="358" cy="182" r="15" fill="#0F766E" />

      <rect x="52" y="206" width="6" height="26" rx="2" fill="#92400E" />
      <circle cx="55" cy="196" r="16" fill="#10B981" />

      {/* Pathway stripe */}
      <polygon points="158,232 224,232 252,300 130,300" fill="#FFFFFF" opacity="0.65" />
    </>
  );
}

/* 2. Comunidades Autónomas — Colorful geometric mosaic of Spain's regions */
function ComunidadScene() {
  return (
    <>
      <rect width="400" height="300" fill="#EFF6FF" />
      {/* Subtle architectural grid */}
      <g stroke="#BFDBFE" strokeWidth="1.5" opacity="0.6">
        <line x1="80" y1="0" x2="80" y2="300" />
        <line x1="160" y1="0" x2="160" y2="300" />
        <line x1="240" y1="0" x2="240" y2="300" />
        <line x1="320" y1="0" x2="320" y2="300" />
        <line x1="0" y1="75" x2="400" y2="75" />
        <line x1="0" y1="150" x2="400" y2="150" />
        <line x1="0" y1="225" x2="400" y2="225" />
      </g>

      {/* Stylized geometric mosaic of Iberian regions */}
      <g transform="translate(86, 46)">
        {/* Galicia / North-West */}
        <polygon points="10,20 68,14 62,64 16,68" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
        {/* Asturias / Cantabria / País Vasco */}
        <polygon points="68,14 150,16 144,58 62,64" fill="#14B8A6" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
        {/* Aragón / Cataluña */}
        <polygon points="150,16 226,34 206,96 144,86 144,58" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
        {/* Castilla y León */}
        <polygon points="16,68 144,58 144,108 42,118" fill="#2563EB" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
        {/* Madrid (central highlight) */}
        <polygon points="94,96 132,96 126,128 88,128" fill="#F97316" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
        {/* Extremadura */}
        <polygon points="42,118 90,114 86,164 46,162" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
        {/* Castilla-La Mancha */}
        <polygon points="90,114 166,104 162,158 86,164" fill="#FBBF24" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
        {/* Valencia / Murcia */}
        <polygon points="166,104 206,96 184,168 152,168 162,158" fill="#10B981" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
        {/* Andalucía */}
        <polygon points="46,162 184,168 158,208 66,204" fill="#6366F1" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
        {/* Baleares */}
        <circle cx="222" cy="126" r="10" fill="#F97316" stroke="#FFFFFF" strokeWidth="3" />
        <circle cx="238" cy="118" r="5" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
        {/* Canarias (bottom-left inset) */}
        <rect x="-42" y="176" width="62" height="32" rx="8" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
        <circle cx="-24" cy="192" r="6" fill="#0EA5E9" />
        <circle cx="-8" cy="194" r="7" fill="#14B8A6" />
        <circle cx="8" cy="190" r="5" fill="#F59E0B" />

        {/* Central health pin */}
        <circle cx="110" cy="112" r="20" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="3" />
        <rect x="106" y="102" width="8" height="20" rx="2" fill="#10B981" />
        <rect x="100" y="108" width="20" height="8" rx="2" fill="#10B981" />
      </g>
    </>
  );
}

/* 3. Sanidad pública & Impuestos — State columns + euro coins -> green health shield */
function SanidadPublicaScene() {
  return (
    <>
      <rect width="400" height="300" fill="#ECFDF5" />
      {/* Decorative soft circles */}
      <circle cx="86" cy="82" r="66" fill="#D1FAE5" />
      <circle cx="322" cy="224" r="78" fill="#DBEAFE" opacity="0.8" />

      {/* Left: El Estado (clean civic columns building) */}
      <g transform="translate(46, 86)">
        <polygon points="56,0 112,30 0,30" fill="#1D4ED8" />
        <rect x="6" y="30" width="100" height="10" rx="2" fill="#3B82F6" />
        <rect x="16" y="40" width="12" height="62" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
        <rect x="40" y="40" width="12" height="62" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
        <rect x="64" y="40" width="12" height="62" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
        <rect x="88" y="40" width="12" height="62" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
        <rect x="2" y="102" width="108" height="12" rx="3" fill="#1E40AF" />
        <rect x="-4" y="114" width="120" height="10" rx="3" fill="#2563EB" />
      </g>

      {/* Middle: Golden tax coins & flow arrow */}
      <path
        d="M 168 148 Q 204 114 238 144"
        fill="none"
        stroke="#0D9488"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="8 8"
      />
      <polygon points="234,132 250,148 228,154" fill="#0D9488" />

      {/* Coins stack */}
      <g transform="translate(174, 168)">
        <ellipse cx="26" cy="40" rx="22" ry="8" fill="#D97706" />
        <rect x="4" y="30" width="44" height="10" fill="#F59E0B" />
        <ellipse cx="26" cy="30" rx="22" ry="8" fill="#FBBF24" />
        <rect x="4" y="18" width="44" height="12" fill="#F59E0B" />
        <ellipse cx="26" cy="18" rx="22" ry="8" fill="#FDE047" />
        <text
          x="26"
          y="22"
          textAnchor="middle"
          fontSize="13"
          fontWeight="700"
          fill="#92400E"
          fontFamily="sans-serif"
        >
          €
        </text>
      </g>

      {/* Right: Public health shield */}
      <g transform="translate(256, 78)">
        <path
          d="M 52 8 L 98 26 L 98 78 C 98 112 76 134 52 146 C 28 134 6 112 6 78 L 6 26 Z"
          fill="#10B981"
          stroke="#FFFFFF"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <rect x="44" y="48" width="16" height="52" rx="4" fill="#FFFFFF" />
        <rect x="26" y="66" width="52" height="16" rx="4" fill="#FFFFFF" />
      </g>
    </>
  );
}

/* 4. Sanidad privada — Modern corporate clinic tower + insurance shield + payment card */
function SanidadPrivadaScene() {
  return (
    <>
      <rect width="400" height="300" fill="#FFF7ED" />
      <circle cx="318" cy="78" r="68" fill="#FFEDD5" />
      <circle cx="88" cy="230" r="64" fill="#E0E7FF" />

      {/* Corporate glass building */}
      <g transform="translate(56, 54)">
        <rect x="0" y="20" width="118" height="176" rx="10" fill="#312E81" />
        <rect x="92" y="20" width="26" height="176" rx="6" fill="#4338CA" />
        {/* Glass facade grid */}
        {[0, 1, 2, 3, 4].map((row) => (
          <g key={row} transform={`translate(14, ${38 + row * 28})`}>
            <rect x="0" y="0" width="24" height="16" rx="3" fill="#93C5FD" />
            <rect x="32" y="0" width="24" height="16" rx="3" fill="#BAE6FD" />
            <rect x="64" y="0" width="24" height="16" rx="3" fill="#60A5FA" />
          </g>
        ))}
        {/* Roof emblem */}
        <rect x="34" y="0" width="50" height="22" rx="6" fill="#F97316" />
        <rect x="56" y="5" width="6" height="12" rx="1.5" fill="#FFFFFF" />
        <rect x="53" y="8" width="12" height="6" rx="1.5" fill="#FFFFFF" />
      </g>

      {/* Private insurance card */}
      <g transform="translate(194, 96)">
        <rect x="6" y="10" width="154" height="96" rx="14" fill="#FDBA74" opacity="0.45" />
        <rect x="0" y="0" width="154" height="96" rx="14" fill="#FFFFFF" stroke="#F97316" strokeWidth="3" />
        <rect x="0" y="0" width="154" height="28" rx="12" fill="#F97316" />
        <rect x="0" y="16" width="154" height="12" fill="#F97316" />
        {/* Gold chip & bars */}
        <rect x="18" y="44" width="26" height="20" rx="4" fill="#FBBF24" />
        <rect x="56" y="46" width="76" height="7" rx="3.5" fill="#CBD5E1" />
        <rect x="56" y="60" width="52" height="7" rx="3.5" fill="#E2E8F0" />
        {/* Euro badge */}
        <circle cx="128" cy="72" r="14" fill="#EA580C" />
        <text
          x="128"
          y="77"
          textAnchor="middle"
          fontSize="15"
          fontWeight="700"
          fill="#FFFFFF"
          fontFamily="sans-serif"
        >
          €
        </text>
      </g>

      {/* Small receipt / visit tag */}
      <g transform="translate(212, 212)">
        <rect x="0" y="0" width="120" height="36" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        <circle cx="22" cy="18" r="8" fill="#10B981" />
        <path d="M 18 18 L 21 21 L 26 15" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="40" y="11" width="62" height="6" rx="3" fill="#475569" />
        <rect x="40" y="21" width="42" height="5" rx="2.5" fill="#94A3B8" />
      </g>
    </>
  );
}

/* 5. Tarjeta Sanitaria — Sleek angled Spanish health card, zero gibberish text */
function TarjetaSanitariaScene() {
  return (
    <>
      <rect width="400" height="300" fill="#E0F2FE" />
      {/* Abstract warm sunlit shapes */}
      <circle cx="64" cy="240" r="78" fill="#BAE6FD" />
      <circle cx="348" cy="54" r="64" fill="#FEF08A" opacity="0.7" />
      <rect x="284" y="216" width="84" height="52" rx="12" fill="#99F6E4" opacity="0.65" />

      {/* Soft drop shadow under tilted card */}
      <g transform="rotate(-7 200 154)">
        <rect x="64" y="84" width="280" height="168" rx="18" fill="#0369A1" opacity="0.18" />
        {/* Card body */}
        <rect x="56" y="70" width="280" height="168" rx="18" fill="#0284C7" />
        {/* Teal diagonal accent panel */}
        <path d="M 224 70 L 318 70 Q 336 70 336 88 L 336 220 Q 336 238 318 238 L 194 238 Z" fill="#0D9488" />
        {/* Crisp white top stripe */}
        <rect x="56" y="70" width="280" height="44" rx="16" fill="#FFFFFF" />
        <rect x="56" y="96" width="280" height="18" fill="#FFFFFF" />

        {/* Medical cross emblem in top left */}
        <rect x="74" y="80" width="24" height="24" rx="6" fill="#2563EB" />
        <rect x="83" y="85" width="6" height="14" rx="1.5" fill="#FFFFFF" />
        <rect x="79" y="89" width="14" height="6" rx="1.5" fill="#FFFFFF" />

        {/* Clean minimal header bars (no fake text) */}
        <rect x="110" y="84" width="112" height="7" rx="3.5" fill="#1E3A8A" />
        <rect x="110" y="96" width="76" height="5" rx="2.5" fill="#94A3B8" />

        {/* Spanish warm color stripe accent */}
        <rect x="278" y="84" width="38" height="4" rx="2" fill="#EF4444" />
        <rect x="278" y="90" width="38" height="6" rx="2" fill="#FACC15" />
        <rect x="278" y="98" width="38" height="4" rx="2" fill="#EF4444" />

        {/* Gold EMV smart chip */}
        <rect x="76" y="132" width="40" height="30" rx="6" fill="#FBBF24" />
        <line x1="76" y1="147" x2="116" y2="147" stroke="#B45309" strokeWidth="1.5" />
        <line x1="96" y1="132" x2="96" y2="162" stroke="#B45309" strokeWidth="1.5" />

        {/* Clean patient ID bars */}
        <rect x="76" y="180" width="106" height="8" rx="4" fill="#E0F2FE" />
        <rect x="76" y="198" width="78" height="6" rx="3" fill="#7DD3FC" />
        <rect x="76" y="212" width="54" height="6" rx="3" fill="#7DD3FC" opacity="0.8" />

        {/* Patient avatar silhouette circle */}
        <circle cx="282" cy="174" r="32" fill="#FFFFFF" opacity="0.22" />
        <circle cx="282" cy="164" r="11" fill="#FFFFFF" />
        <path d="M 262 194 C 264 180 300 180 302 194" fill="#FFFFFF" />
      </g>
    </>
  );
}

/* 6. Médico de cabecera & Derivación — Stethoscope + referral pad flat-lay */
function MedicoCabeceraScene() {
  return (
    <>
      <rect width="400" height="300" fill="#F0FDFA" />
      {/* Warm geometric desk shapes */}
      <circle cx="332" cy="240" r="76" fill="#CCFBF1" />
      <circle cx="70" cy="64" r="56" fill="#FEF3C7" />

      {/* White referral clipboard / derivación */}
      <g transform="translate(154, 42)">
        <rect x="8" y="10" width="166" height="214" rx="14" fill="#0F766E" opacity="0.14" />
        <rect x="0" y="0" width="166" height="214" rx="14" fill="#FFFFFF" stroke="#14B8A6" strokeWidth="3" />
        {/* Top metal clip */}
        <rect x="52" y="-10" width="62" height="24" rx="8" fill="#1D4ED8" />
        <circle cx="83" cy="2" r="4" fill="#FFFFFF" />

        {/* Header cross + line */}
        <rect x="22" y="32" width="24" height="24" rx="6" fill="#CCFBF1" />
        <rect x="31" y="37" width="6" height="14" rx="1.5" fill="#0D9488" />
        <rect x="27" y="41" width="14" height="6" rx="1.5" fill="#0D9488" />
        <rect x="56" y="37" width="82" height="7" rx="3.5" fill="#1E293B" />
        <rect x="56" y="49" width="54" height="5" rx="2.5" fill="#94A3B8" />

        {/* Checklist lines */}
        <rect x="22" y="76" width="122" height="7" rx="3.5" fill="#E2E8F0" />
        <rect x="22" y="92" width="96" height="7" rx="3.5" fill="#E2E8F0" />
        <rect x="22" y="108" width="110" height="7" rx="3.5" fill="#E2E8F0" />

        {/* Visual Derivación block: General -> Arrow -> Specialist */}
        <rect x="18" y="134" width="130" height="58" rx="10" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="2" />
        <circle cx="44" cy="163" r="14" fill="#2563EB" />
        <rect x="41" y="156" width="6" height="14" rx="1.5" fill="#FFFFFF" />
        <rect x="37" y="160" width="14" height="6" rx="1.5" fill="#FFFFFF" />

        <path d="M 66 163 L 94 163" stroke="#F97316" strokeWidth="4" strokeLinecap="round" />
        <polygon points="90,155 104,163 90,171" fill="#F97316" />

        <circle cx="122" cy="163" r="14" fill="#F59E0B" />
        <polygon
          points="122,154 124.7,160 131,160.5 126.2,164.6 127.7,171 122,167.6 116.3,171 117.8,164.6 113,160.5 119.3,160"
          fill="#FFFFFF"
        />
      </g>

      {/* Clean cobalt stethoscope on the left */}
      <g transform="translate(38, 62)">
        {/* Earpieces */}
        <path
          d="M 26 16 C 14 16 12 46 28 68 C 44 90 66 90 82 68 C 98 46 96 16 84 16"
          fill="none"
          stroke="#1E40AF"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle cx="28" cy="16" r="7" fill="#0F172A" />
        <circle cx="82" cy="16" r="7" fill="#0F172A" />
        {/* Tube curve */}
        <path
          d="M 55 86 L 55 136 C 55 174 18 182 18 150 C 18 130 34 124 44 124"
          fill="none"
          stroke="#2563EB"
          strokeWidth="9"
          strokeLinecap="round"
        />
        {/* Chestpiece diaphragm */}
        <circle cx="54" cy="124" r="18" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="5" />
        <circle cx="54" cy="124" r="7" fill="#38BDF8" />
      </g>

      {/* Minimal terracotta succulent accent bottom-right */}
      <g transform="translate(332, 198)">
        <ellipse cx="22" cy="24" rx="14" ry="18" fill="#10B981" />
        <ellipse cx="10" cy="28" rx="10" ry="13" fill="#059669" />
        <ellipse cx="34" cy="28" rx="10" ry="13" fill="#34D399" />
        <polygon points="4,34 40,34 34,64 10,64" fill="#EA580C" />
        <rect x="2" y="30" width="40" height="8" rx="3" fill="#F97316" />
      </g>
    </>
  );
}

/* 7. Hospital & Urgencias — Modern hospital + stylized ambulance */
function HospitalUrgenciasScene() {
  return (
    <>
      <rect width="400" height="300" fill="#EFF6FF" />
      {/* Sky & ground */}
      <rect x="0" y="232" width="400" height="68" fill="#CBD5E1" />
      <rect x="0" y="232" width="400" height="8" fill="#94A3B8" />
      <line x1="20" y1="266" x2="380" y2="266" stroke="#FFFFFF" strokeWidth="4" strokeDasharray="24 18" />

      {/* Hospital main tower */}
      <rect x="132" y="46" width="218" height="186" rx="10" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="3" />
      <rect x="314" y="46" width="36" height="186" rx="6" fill="#DBEAFE" />

      {/* Bold red-coral emergency cross sign on roof */}
      <rect x="206" y="22" width="68" height="44" rx="10" fill="#EF4444" />
      <rect x="235" y="30" width="10" height="28" rx="2.5" fill="#FFFFFF" />
      <rect x="226" y="39" width="28" height="10" rx="2.5" fill="#FFFFFF" />

      {/* Hospital window grid */}
      {[0, 1, 2].map((row) => (
        <g key={row} transform={`translate(152, ${82 + row * 34})`}>
          <rect x="0" y="0" width="32" height="22" rx="4" fill="#38BDF8" />
          <rect x="44" y="0" width="32" height="22" rx="4" fill="#38BDF8" />
          <rect x="88" y="0" width="32" height="22" rx="4" fill="#38BDF8" />
          <rect x="132" y="0" width="22" height="22" rx="4" fill="#60A5FA" />
        </g>
      ))}

      {/* Emergency entrance bay */}
      <rect x="224" y="182" width="74" height="50" rx="4" fill="#1D4ED8" />
      <rect x="234" y="192" width="24" height="40" fill="#BAE6FD" />
      <rect x="264" y="192" width="24" height="40" fill="#E0F2FE" />
      <rect x="218" y="176" width="86" height="8" rx="3" fill="#EF4444" />

      {/* Stylized European ambulance in foreground left */}
      <g transform="translate(34, 154)">
        {/* Roof siren beacon */}
        <rect x="92" y="-10" width="20" height="12" rx="5" fill="#2563EB" />
        <circle cx="102" cy="-14" r="14" fill="#3B82F6" opacity="0.22" />

        {/* Ambulance body */}
        <path
          d="M 10 0 L 122 0 Q 134 0 140 12 L 160 40 L 164 46 Q 170 52 170 62 L 170 80 Q 170 86 164 86 L 10 86 Q 4 86 4 80 L 4 8 Q 4 0 10 0 Z"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2.5"
        />
        {/* Windshield */}
        <polygon points="118,12 136,12 152,40 118,40" fill="#38BDF8" />
        {/* High-vis amber & coral stripe */}
        <rect x="4" y="54" width="166" height="10" fill="#F59E0B" />
        <rect x="4" y="64" width="166" height="6" fill="#EF4444" />

        {/* Emergency cross on ambulance side */}
        <rect x="48" y="14" width="12" height="32" rx="3" fill="#EF4444" />
        <rect x="38" y="24" width="32" height="12" rx="3" fill="#EF4444" />

        {/* Wheels */}
        <circle cx="42" cy="86" r="16" fill="#1E293B" />
        <circle cx="42" cy="86" r="7" fill="#CBD5E1" />
        <circle cx="136" cy="86" r="16" fill="#1E293B" />
        <circle cx="136" cy="86" r="7" fill="#CBD5E1" />
      </g>
    </>
  );
}

/* 8. Medicinas con descuento — Spanish green Farmacia cross + medicine boxes + % tag */
function MedicinasDescuentoScene() {
  return (
    <>
      <rect width="400" height="300" fill="#ECFDF5" />
      <circle cx="122" cy="116" r="84" fill="#D1FAE5" />
      <circle cx="322" cy="212" r="74" fill="#FEF3C7" />

      {/* Iconic Spanish glowing green pharmacy cross */}
      <g transform="translate(52, 42)">
        <rect x="34" y="0" width="42" height="110" rx="10" fill="#10B981" />
        <rect x="0" y="34" width="110" height="42" rx="10" fill="#10B981" />
        <rect x="44" y="12" width="22" height="86" rx="6" fill="#34D399" />
        <rect x="12" y="44" width="86" height="22" rx="6" fill="#34D399" />
      </g>

      {/* Medicine box 1 (tall cobalt) */}
      <g transform="translate(154, 114)">
        <rect x="0" y="0" width="88" height="130" rx="10" fill="#2563EB" />
        <rect x="0" y="0" width="88" height="34" rx="10" fill="#60A5FA" />
        <rect x="0" y="22" width="88" height="12" fill="#60A5FA" />
        <rect x="14" y="50" width="60" height="44" rx="8" fill="#FFFFFF" />
        {/* Pill icon inside box label */}
        <rect x="26" y="64" width="36" height="16" rx="8" fill="#14B8A6" />
        <rect x="44" y="64" width="18" height="16" rx="8" fill="#F59E0B" />
        <rect x="14" y="106" width="44" height="6" rx="3" fill="#BFDBFE" />
      </g>

      {/* Medicine box 2 (horizontal coral) */}
      <g transform="translate(76, 178)">
        <rect x="0" y="0" width="112" height="68" rx="10" fill="#FFFFFF" stroke="#F97316" strokeWidth="3" />
        <rect x="0" y="0" width="32" height="68" rx="8" fill="#F97316" />
        <rect x="44" y="18" width="52" height="8" rx="4" fill="#1E293B" />
        <rect x="44" y="34" width="38" height="6" rx="3" fill="#94A3B8" />
        <circle cx="16" cy="34" r="8" fill="#FFFFFF" />
      </g>

      {/* Blister pack of capsules */}
      <g transform="translate(262, 162)">
        <rect x="0" y="0" width="82" height="92" rx="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" />
        {[0, 1, 2].map((r) => (
          <g key={r} transform={`translate(14, ${16 + r * 24})`}>
            <rect x="0" y="0" width="22" height="12" rx="6" fill="#0EA5E9" />
            <rect x="11" y="0" width="11" height="12" rx="6" fill="#BAE6FD" />
            <rect x="32" y="0" width="22" height="12" rx="6" fill="#10B981" />
            <rect x="43" y="0" width="11" height="12" rx="6" fill="#A7F3D0" />
          </g>
        ))}
      </g>

      {/* Sunny amber discount tag (-40%) */}
      <g transform="rotate(10 294 94)">
        <path
          d="M 234 62 L 328 62 L 352 94 L 328 126 L 234 126 Q 222 126 222 114 L 222 74 Q 222 62 234 62 Z"
          fill="#F59E0B"
          stroke="#FFFFFF"
          strokeWidth="4"
        />
        <circle cx="332" cy="94" r="6" fill="#FFFFFF" />
        <text
          x="274"
          y="104"
          textAnchor="middle"
          fontSize="30"
          fontWeight="800"
          fill="#FFFFFF"
          fontFamily="sans-serif"
        >
          %
        </text>
      </g>
    </>
  );
}

/* 9. Listas de espera / Pocos médicos / Mucha gente — Clock + calendar + waiting line */
function ListasEsperaScene() {
  return (
    <>
      <rect width="400" height="300" fill="#FFFBEB" />
      {/* Warm background accents */}
      <circle cx="94" cy="96" r="70" fill="#FEF3C7" />
      <rect x="0" y="246" width="400" height="54" fill="#FDE68A" opacity="0.55" />

      {/* Wall Clock */}
      <g transform="translate(56, 36)">
        <circle cx="46" cy="46" r="42" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="6" />
        <circle cx="46" cy="46" r="4" fill="#1E293B" />
        {/* Clock ticks */}
        <line x1="46" y1="12" x2="46" y2="18" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        <line x1="46" y1="74" x2="46" y2="80" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        <line x1="12" y1="46" x2="18" y2="46" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        <line x1="74" y1="46" x2="80" y2="46" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        {/* Hands */}
        <line x1="46" y1="46" x2="46" y2="24" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        <line x1="46" y1="46" x2="66" y2="54" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Calendar sheet showing waiting days */}
      <g transform="translate(174, 34)">
        <rect x="0" y="10" width="112" height="86" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
        <rect x="0" y="10" width="112" height="24" rx="8" fill="#EF4444" />
        <rect x="0" y="24" width="112" height="10" fill="#EF4444" />
        <rect x="24" y="2" width="10" height="18" rx="4" fill="#1E293B" />
        <rect x="78" y="2" width="10" height="18" rx="4" fill="#1E293B" />
        {/* Calendar day grid */}
        {[0, 1, 2].map((row) =>
          [0, 1, 2, 3].map((col) => {
            const isMarked = row === 2 && col === 3;
            return (
              <rect
                key={`${row}-${col}`}
                x={14 + col * 23}
                y={44 + row * 16}
                width="16"
                height="10"
                rx="3"
                fill={isMarked ? '#F97316' : '#E2E8F0'}
              />
            );
          })
        )}
      </g>

      {/* Single clinic consultation door on the right (pocos médicos) */}
      <g transform="translate(314, 118)">
        <rect x="0" y="0" width="60" height="128" rx="6" fill="#FFFFFF" stroke="#2563EB" strokeWidth="3" />
        <rect x="18" y="20" width="24" height="24" rx="6" fill="#DBEAFE" />
        <rect x="27" y="25" width="6" height="14" rx="1.5" fill="#2563EB" />
        <rect x="23" y="29" width="14" height="6" rx="1.5" fill="#2563EB" />
        <circle cx="12" cy="72" r="4" fill="#F59E0B" />
      </g>

      {/* Row of stylized waiting silhouettes (mucha gente) */}
      {[
        { x: 46, color: '#2563EB', h: 52 },
        { x: 90, color: '#0D9488', h: 56 },
        { x: 134, color: '#F97316', h: 50 },
        { x: 178, color: '#6366F1', h: 58 },
        { x: 222, color: '#0284C7', h: 52 },
        { x: 266, color: '#EC4899', h: 54 },
      ].map((person) => (
        <g key={person.x} transform={`translate(${person.x}, ${246 - person.h - 24})`}>
          <circle cx="14" cy="12" r="11" fill={person.color} />
          <path
            d={`M 2 ${person.h + 24} L 2 34 Q 2 24 14 24 Q 26 24 26 34 L 26 ${person.h + 24} Z`}
            fill={person.color}
            opacity="0.92"
          />
        </g>
      ))}
    </>
  );
}
