import type { ShoeCategory } from '../data/products';

interface ShoeArtworkProps {
  category: ShoeCategory;
  hex: string;
  label?: string;
  className?: string;
}

/**
 * Crisp 1600x1000-proportioned left-facing side-profile shoe artwork.
 * Serves as the clean studio placeholder until transparent PNGs are placed in public/shoes/.
 */
export function ShoeArtwork({ category, hex, label, className = '' }: ShoeArtworkProps) {
  const isLight = hex.toUpperCase() === '#EFECE4' || hex.toUpperCase() === '#EAE6DC';
  const strokeColor = isLight ? '#17161A' : '#17161A';
  const soleColor = category === 'formal' ? '#2A211D' : '#FFFFFF';
  const accentColor = hex === '#FF5A1F' ? '#17161A' : '#FF5A1F';

  return (
    <svg
      viewBox="0 0 400 250"
      className={`w-full h-auto select-none ${className}`}
      role="img"
      aria-label={label || `${category} side profile`}
    >
      {category === 'sneaker' && (
        <g>
          {/* Outsole & Midsole */}
          <path
            d="M42 182 C42 198, 70 202, 195 202 L348 202 C364 202, 370 192, 366 176 L46 176 Z"
            fill={soleColor}
            stroke={strokeColor}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M52 192 L356 192" stroke="#17161A" strokeWidth="2" strokeOpacity="0.2" />
          {/* Upper */}
          <path
            d="M46 176 C44 152, 74 134, 134 126 L192 84 C205 74, 218 82, 228 96 C248 122, 286 122, 316 86 C328 74, 344 82, 352 104 L366 176 Z"
            fill={hex}
            stroke={strokeColor}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Toe cap & Foxing */}
          <path
            d="M46 176 C46 154, 72 140, 114 138 L124 176 Z"
            fill="#FFFFFF"
            fillOpacity="0.25"
            stroke={strokeColor}
            strokeWidth="2.5"
          />
          {/* Side stripe / Swoosh-free geometric panel */}
          <path
            d="M172 162 L248 124 L268 134 L198 166 Z"
            fill={accentColor}
            stroke={strokeColor}
            strokeWidth="2"
          />
          {/* Laces */}
          <line x1="158" y1="116" x2="176" y2="106" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
          <line x1="172" y1="106" x2="190" y2="96" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
          <line x1="186" y1="96" x2="204" y2="86" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
        </g>
      )}

      {category === 'formal' && (
        <g>
          {/* Stacked Heel & Thin Sole */}
          <path
            d="M44 184 C44 196, 82 198, 220 198 L268 198 L272 204 L356 204 L358 178 L46 178 Z"
            fill={soleColor}
            stroke={strokeColor}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Sleek Derby / Loafer Upper */}
          <path
            d="M46 178 C44 156, 86 142, 162 134 L216 94 C228 86, 244 92, 256 112 C278 132, 306 130, 330 96 C340 86, 354 96, 358 122 L358 178 Z"
            fill={hex}
            stroke={strokeColor}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Penny / Derby Seam */}
          <path
            d="M150 138 C178 136, 206 146, 222 178"
            fill="none"
            stroke={strokeColor}
            strokeWidth="2.5"
          />
          <rect x="174" y="114" width="38" height="10" rx="5" fill={accentColor} stroke={strokeColor} strokeWidth="2" />
        </g>
      )}

      {category === 'sandal' && (
        <g>
          {/* Contoured Footbed */}
          <path
            d="M46 174 C46 196, 88 202, 200 202 L344 202 C360 202, 366 188, 360 172 L46 174 Z"
            fill="#C9A77C"
            stroke={strokeColor}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Tread */}
          <path d="M58 202 L348 202" stroke={strokeColor} strokeWidth="5" strokeDasharray="10 6" />
          {/* Two Cross Straps */}
          <path
            d="M108 174 C112 132, 152 122, 174 174 Z"
            fill={hex}
            stroke={strokeColor}
            strokeWidth="3.5"
          />
          <path
            d="M192 174 C198 118, 258 114, 274 174 Z"
            fill={hex}
            stroke={strokeColor}
            strokeWidth="3.5"
          />
          {/* Buckle accent */}
          <rect x="218" y="132" width="22" height="14" rx="3" fill={accentColor} stroke={strokeColor} strokeWidth="2.5" />
        </g>
      )}

      {category === 'kids' && (
        <g>
          {/* Chunky Rounded Sole */}
          <path
            d="M64 178 C64 198, 92 204, 200 204 L328 204 C344 204, 350 190, 346 174 L66 174 Z"
            fill="#FFFFFF"
            stroke={strokeColor}
            strokeWidth="3.5"
          />
          {/* Compact Playful Upper */}
          <path
            d="M66 174 C64 142, 98 124, 152 120 L196 86 C210 78, 224 88, 236 106 C256 126, 286 124, 308 92 C320 82, 336 92, 342 114 L346 174 Z"
            fill={hex}
            stroke={strokeColor}
            strokeWidth="3.5"
          />
          {/* Twin Velcro Straps */}
          <rect x="148" y="114" width="52" height="14" rx="6" fill={accentColor} stroke={strokeColor} strokeWidth="2.5" />
          <rect x="168" y="96" width="48" height="14" rx="6" fill="#FFFFFF" stroke={strokeColor} strokeWidth="2.5" />
        </g>
      )}
    </svg>
  );
}
