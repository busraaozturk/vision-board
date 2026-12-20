// @ts-check
/** Birden çok yerde kullanılan çizgi simgeleri. */
function Icon({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export const MailIcon = () => (
  <Icon>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
  </Icon>
)

export const PhoneIcon = () => (
  <Icon>
    <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
    <path d="M9.5 7.5h5M10 18h4" />
  </Icon>
)

export const CloseIcon = () => (
  <Icon>
    <path d="M6 6l12 12M18 6 6 18" />
  </Icon>
)

export const ArrangeIcon = () => (
  <Icon>
    <path d="m4 20 11-11" />
    <path d="m13 7 2-2 4 4-2 2z" fill="currentColor" fillOpacity=".15" />
    <path d="M8 4v3M6.5 5.5h3M19 14v3M17.5 15.5h3" />
  </Icon>
)

const MODE_PATHS = {
  collage: (
    <>
      <rect x="3" y="4" width="8" height="7" rx="1" transform="rotate(-6 7 7.5)" />
      <rect x="13" y="3" width="8" height="8" rx="1" transform="rotate(5 17 7)" />
      <rect x="5" y="13" width="7" height="8" rx="1" transform="rotate(4 8.5 17)" />
      <rect x="14" y="13" width="7" height="7" rx="1" transform="rotate(-5 17.5 16.5)" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7.5" height="7.5" rx="1" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="1" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="1" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1" />
    </>
  ),
  center: (
    <>
      <rect x="8" y="8" width="8" height="8" rx="1" />
      <rect x="2.5" y="3" width="4.5" height="4" rx=".8" />
      <rect x="17" y="3" width="4.5" height="4" rx=".8" />
      <rect x="2.5" y="17" width="4.5" height="4" rx=".8" />
      <rect x="17" y="17" width="4.5" height="4" rx=".8" />
    </>
  ),
}

export const ModeIcon = ({ mode }) => <Icon>{MODE_PATHS[mode]}</Icon>

export const MoreIcon = () => (
  <Icon>
    <circle cx="5" cy="12" r="1.3" fill="currentColor" />
    <circle cx="12" cy="12" r="1.3" fill="currentColor" />
    <circle cx="19" cy="12" r="1.3" fill="currentColor" />
  </Icon>
)

export const TemplateIcon = () => (
  <Icon>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 9h18M9 9v12" />
  </Icon>
)

export const SoundIcon = ({ on }) => (
  <Icon>
    <path d="M4 9.5h3l5-4v13l-5-4H4z" />
    {on && <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />}
  </Icon>
)

export const TrashIcon = () => (
  <Icon>
    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
  </Icon>
)

export const ShieldIcon = () => (
  <Icon>
    <path d="M12 3 5 6v5.5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5V6z" />
  </Icon>
)
