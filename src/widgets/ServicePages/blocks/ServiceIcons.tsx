import { useId } from 'react'

export type ServiceGlyphName =
  | 'chat-question'
  | 'bulb'
  | 'chip'
  | 'target'
  | 'pie'
  | 'key'
  | 'database'
  | 'flag'
  | 'shield-warn'
  | 'team'
  | 'coin-dollar'

interface ServiceIconProps {
  name: ServiceGlyphName
  size?: number
  tone?: 'pink' | 'light'
}

/** Gradient-filled vector icons from the Whitepaper and Pitch Deck mockups. */
export function ServiceIcon({ name, size = 36, tone = 'pink' }: ServiceIconProps) {
  const uid = useId()
  const gradId = `${uid}-g`
  const maskId = `${uid}-m`

  const stops =
    tone === 'light' ? (
      <>
        <stop offset="0" stopColor="rgb(226,196,212)" />
        <stop offset=".2" stopColor="rgb(255,255,255)" />
        <stop offset=".55" stopColor="rgb(240,206,224)" />
        <stop offset="1" stopColor="rgb(214,168,194)" />
      </>
    ) : (
      <>
        <stop offset="0" stopColor="rgb(110,4,50)" />
        <stop offset=".4" stopColor="rgb(162,0,73)" />
        <stop offset=".75" stopColor="rgb(202,0,90)" />
        <stop offset="1" stopColor="rgb(236,78,146)" />
      </>
    )

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0, display: 'block' }}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          {stops}
        </linearGradient>
        {name === 'chat-question' && (
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
            <rect width="24" height="24" fill="#fff" />
            <path d="M10 8.4a2 2 0 1 1 2.7 1.9c-.5.2-.7.5-.7 1v.5" fill="none" stroke="#000" strokeWidth="1.7" strokeLinecap="round" />
            <circle cx="12" cy="14.2" r="1.05" fill="#000" />
          </mask>
        )}
        {name === 'bulb' && tone === 'pink' && (
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
            <rect width="24" height="24" fill="#fff" />
            <path d="M9.6 8.6a2.6 2.6 0 0 1 2.4-1.9" fill="none" stroke="#000" strokeWidth="1.4" strokeLinecap="round" />
          </mask>
        )}
        {name === 'chip' && (
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
            <rect width="24" height="24" fill="#fff" />
            <rect x="9.3" y="9.3" width="5.4" height="5.4" rx=".8" fill="none" stroke="#000" strokeWidth="1.5" />
          </mask>
        )}
        {name === 'target' && (
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
            <rect width="24" height="24" fill="#fff" />
            <circle cx="12" cy="12" r="6.3" fill="none" stroke="#000" strokeWidth="1.6" />
            <circle cx="12" cy="12" r="3" fill="none" stroke="#000" strokeWidth="1.6" />
          </mask>
        )}
        {name === 'key' && (
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
            <rect width="24" height="24" fill="#fff" />
            <circle cx="8" cy="15.6" r="1.8" fill="#000" />
          </mask>
        )}
        {name === 'database' && (
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
            <rect width="24" height="24" fill="#fff" />
            <path d="M5 6c0 1.7 3.1 3 7 3s7-1.3 7-3M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" fill="none" stroke="#000" strokeWidth="1.4" />
          </mask>
        )}
        {name === 'shield-warn' && (
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
            <rect width="24" height="24" fill="#fff" />
            <path d="M12 7.3v5.9" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
            <circle cx="12" cy="16.4" r="1.2" fill="#000" />
          </mask>
        )}
        {name === 'coin-dollar' && (
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
            <rect width="24" height="24" fill="#fff" />
            <path
              d="M12.2 9.2v6.6M14.3 10.6c-.4-.6-1.1-.9-2-.9-1.2 0-2 .6-2 1.5 0 2 4.2 1 4.2 3.1 0 .9-.9 1.5-2.2 1.5-1 0-1.8-.4-2.2-1"
              fill="none"
              stroke="#000"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </mask>
        )}
      </defs>

      {name === 'chat-question' && (
        <g fill={`url(#${gradId})`} mask={`url(#${maskId})`}>
          <path d="M12 3c4.97 0 9 3.36 9 7.5S16.97 18 12 18c-.9 0-1.77-.1-2.6-.3L5 20.5l1.2-3.9C4.2 15.2 3 12.95 3 10.5 3 6.36 7.03 3 12 3z" />
        </g>
      )}
      {name === 'bulb' && (
        <g fill={`url(#${gradId})`} mask={tone === 'pink' ? `url(#${maskId})` : undefined}>
          <path d="M12 2.5a6.5 6.5 0 0 0-3.9 11.7c.5.4.8.9.8 1.5v1.3h6.2v-1.3c0-.6.3-1.1.8-1.5A6.5 6.5 0 0 0 12 2.5z" />
          <path d="M9 18.3h6v1.1a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z" />
          <path d="M10.3 21.2h3.4v.5a.8.8 0 0 1-.8.8h-1.8a.8.8 0 0 1-.8-.8z" />
        </g>
      )}
      {name === 'chip' && (
        <g fill={`url(#${gradId})`} mask={`url(#${maskId})`}>
          <rect x="5.5" y="5.5" width="13" height="13" rx="2.2" />
          <path d="M8.6 2.5h1.6v2.4H8.6zM13.8 2.5h1.6v2.4h-1.6zM8.6 19.1h1.6v2.4H8.6zM13.8 19.1h1.6v2.4h-1.6zM2.5 8.6h2.4v1.6H2.5zM2.5 13.8h2.4v1.6H2.5zM19.1 8.6h2.4v1.6h-2.4zM19.1 13.8h2.4v1.6h-2.4z" />
        </g>
      )}
      {name === 'target' && (
        <g fill={`url(#${gradId})`} mask={`url(#${maskId})`}>
          <circle cx="12" cy="12" r="9.5" />
        </g>
      )}
      {name === 'pie' && (
        <g fill={`url(#${gradId})`}>
          <path d="M11 3.05A9 9 0 1 0 20.95 13H11z" />
          <path d="M13 1.05V11h9.95A10 10 0 0 0 13 1.05z" />
        </g>
      )}
      {name === 'key' && (
        <g fill={`url(#${gradId})`} mask={`url(#${maskId})`}>
          <circle cx="8" cy="15.6" r="5.2" />
          <path d="M11 11.4 19.6 2.8l1.6 1.6-1.4 1.4 2 2-1.6 1.6-2-2-1.3 1.3 1.6 1.6-1.6 1.6-1.6-1.6-2.7 2.7z" />
        </g>
      )}
      {name === 'database' && (
        <g fill={`url(#${gradId})`} mask={`url(#${maskId})`}>
          <path d="M12 3c3.9 0 7 1.3 7 3v12c0 1.7-3.1 3-7 3s-7-1.3-7-3V6c0-1.7 3.1-3 7-3z" />
        </g>
      )}
      {name === 'flag' && (
        <g fill={`url(#${gradId})`}>
          <path d="M4.6 2.5h1.8v17H4.6z" />
          <path d="M6.4 3.2h12.4l-2.5 4.2 2.5 4.2H6.4z" />
          <path d="M2.8 19.6h8.2a.9.9 0 0 1 .9.9v1H1.9v-1a.9.9 0 0 1 .9-.9z" />
        </g>
      )}
      {name === 'shield-warn' && (
        <g fill={`url(#${gradId})`} mask={`url(#${maskId})`}>
          <path d="M12 2 4 5.2v6.1c0 5 3.4 8.9 8 10.7 4.6-1.8 8-5.7 8-10.7V5.2z" />
        </g>
      )}
      {name === 'team' && (
        <g fill={`url(#${gradId})`}>
          <circle cx="8.6" cy="7.6" r="3.4" />
          <path d="M2.2 19.6c0-3.6 2.9-6.4 6.4-6.4s6.4 2.8 6.4 6.4v.9H2.2z" />
          <circle cx="16.8" cy="8.4" r="2.8" />
          <path d="M15.4 13.6c.5-.1.9-.2 1.4-.2 2.9 0 5.2 2.4 5.2 5.4v.9h-5.4c0-2.4-.4-4.3-1.2-6.1z" />
        </g>
      )}
      {name === 'coin-dollar' && (
        <g fill={`url(#${gradId})`} mask={`url(#${maskId})`}>
          <circle cx="12.2" cy="12.6" r="8.6" />
        </g>
      )}
    </svg>
  )
}
