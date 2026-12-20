// @ts-check
/** Prototipten aktarılan şablon küçük resmi. */
export default function TravelThumb() {
  return (
    <svg viewBox="0 0 180 320" aria-hidden="true">
      <rect width="180" height="320" fill="#faf8f5" />
      <rect
        x="50"
        y="10"
        width="82"
        height="20"
        fill="#fff"
        stroke="#e4dcdf"
        transform="rotate(-2 91 20)"
      />
      <text
        x="91"
        y="24"
        textAnchor="middle"
        fontFamily="Courier Prime,monospace"
        fontSize="10"
        fontWeight="700"
        fill="#291f24"
        transform="rotate(-2 91 20)"
      >
        2027 rotam
      </text>
      <path d="M148 8l6 6v20h-12V14z" fill="#c4996a" />
      <g fill="#fff" stroke="#c9bcc2" strokeDasharray="4 3">
        <rect x="14" y="40" width="78" height="72" transform="rotate(-4 53 76)" />
        <rect x="90" y="100" width="76" height="70" transform="rotate(5 128 135)" />
        <rect x="11" y="162" width="76" height="70" transform="rotate(-3 49 197)" />
        <rect x="90" y="226" width="76" height="70" transform="rotate(4 128 261)" />
      </g>
      <circle cx="53" cy="40" r="4" fill="#c8342b" />
      <circle cx="128" cy="100" r="4" fill="#2f5d8a" />
      <rect x="34" y="158" width="32" height="7" fill="#9cc59a" transform="rotate(-6 50 161)" />
      <circle cx="128" cy="226" r="4" fill="#681d32" />
      <g
        fontFamily="Caveat,cursive"
        fontSize="11"
        fontWeight="700"
        fill="#291f24"
        textAnchor="middle"
      >
        <text x="128" y="74">
          Lizbon
        </text>
        <text x="45" y="138">
          Kyoto
        </text>
        <text x="132" y="200">
          Kapadokya
        </text>
        <text x="45" y="263">
          Reykjavik
        </text>
      </g>
      <g fill="none" stroke="#7a1f3c" strokeWidth="1.6" strokeLinecap="round">
        <path d="M100 86c10 2 18 8 22 14" />
        <path d="M80 150c-10 2-18 8-22 12" />
        <path d="M104 210c10 2 18 8 22 14" />
      </g>
    </svg>
  )
}
