// @ts-check
/** Prototipten aktarılan şablon küçük resmi. */
export default function WordThumb() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <rect width="200" height="200" fill="#faf8f5" />
      <g fill="#fff" stroke="#c9bcc2" strokeDasharray="4 3">
        <rect x="12" y="14" width="50" height="52" transform="rotate(-5 37 40)" />
        <rect x="138" y="12" width="48" height="62" transform="rotate(4 162 43)" />
        <rect x="74" y="132" width="54" height="48" transform="rotate(-2 101 156)" />
      </g>
      <rect
        x="20"
        y="8"
        width="34"
        height="8"
        fill="#e9a8a0"
        opacity=".9"
        transform="rotate(-9 37 12)"
      />
      <circle cx="101" cy="130" r="4.5" fill="#681d32" />
      <text
        x="100"
        y="64"
        textAnchor="middle"
        fontFamily="Geist,sans-serif"
        fontSize="6.5"
        fontWeight="700"
        fill="#7d7076"
        letterSpacing="1"
      >
        YILIN KELİMESİ
      </text>
      <text
        x="100"
        y="92"
        textAnchor="middle"
        fontFamily="Playfair Display,Georgia,serif"
        fontSize="30"
        fontWeight="700"
        fill="#291f24"
      >
        SAKİN
      </text>
      <path
        d="M74 102c8-6 14 6 22 0s14-6 22 0 10 4 12 2"
        fill="none"
        stroke="#7a1f3c"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <text
        x="100"
        y="120"
        textAnchor="middle"
        fontFamily="Caveat,cursive"
        fontSize="11"
        fill="#5d4c54"
      >
        2027&apos;de böyle hissetmek istiyorum
      </text>
      <path d="M165 80l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#b8862b" />
    </svg>
  )
}
