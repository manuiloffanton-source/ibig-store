import { useId } from 'react'

interface IBigLogoProps {
  inverted?: boolean
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showStoreSub?: boolean
  className?: string
}

/**
 * Exact 1:1 recreation of the official iBig Store logo:
 * - Authentic swirl-apple ("O") + double-line "ibig" paths from ibig-store.ru
 * - Lowercase spaced "s t o r e" tucked cleanly beneath "i b i" aligned to the bottom loop of "g"
 * - High-clarity jewel cyan -> cobalt -> royal violet on light header;
 *   luminous ice-cyan -> periwinkle -> soft lavender on dark surfaces.
 */
export function IBigLogo({
  inverted = false,
  size = 'md',
  className = '',
}: IBigLogoProps) {
  const uid = useId()
  const appleGradId = `ibig-apple-${uid}`
  const wordGradId = `ibig-word-${uid}`
  const storeGradId = `ibig-store-${uid}`

  const heightClass =
    size === 'sm'
      ? 'h-9'
      : size === 'lg'
        ? 'h-14'
        : size === 'xl'
          ? 'h-20 sm:h-24'
          : 'h-[50px] sm:h-[52px]'

  // Crisp saturated jewel stops on light header (never fades into white!),
  // glowing luminous stops on dark footer/intro/menu (exact match to reference).
  const cStart = inverted ? '#54CAFA' : '#0884D4'
  const cMid = inverted ? '#7BB1F2' : '#3955DE'
  const cEnd = inverted ? '#AA84EC' : '#6C37D9'

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <svg
        viewBox="0 0 252 104"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${heightClass} w-auto ${
          inverted
            ? 'drop-shadow-[0_2px_10px_rgba(84,202,250,0.22)]'
            : 'drop-shadow-[0_1.5px_3px_rgba(57,85,222,0.18)]'
        }`}
        aria-label="iBig Store — Главный по Яблокам"
      >
        <defs>
          <linearGradient
            id={appleGradId}
            x1="0"
            y1="26"
            x2="60"
            y2="58"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={cStart} />
            <stop offset="52%" stopColor={cMid} />
            <stop offset="100%" stopColor={cEnd} />
          </linearGradient>

          <linearGradient
            id={wordGradId}
            x1="88"
            y1="30"
            x2="250"
            y2="78"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={cStart} />
            <stop offset="54%" stopColor={cMid} />
            <stop offset="100%" stopColor={cEnd} />
          </linearGradient>

          <linearGradient
            id={storeGradId}
            x1="88"
            y1="88"
            x2="192"
            y2="88"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={cStart} />
            <stop offset="54%" stopColor={cMid} />
            <stop offset="100%" stopColor={cEnd} />
          </linearGradient>
        </defs>

        {/* Original swirl-apple emblem */}
        <g fill={`url(#${appleGradId})`}>
          <path d="M35.2,26.5c-0.7,0-1.5,0-2.2,0.1l-3.4,0.3c-1.5-0.3-3.1-0.4-4.8-0.4C11.1,26.5,0,37.6,0,51.2S11.1,76,24.8,76c0.5,0,1,0,1.5-0.1l4.3-0.3c1.2,0.2,2.5,0.3,3.7,0.3c11.4,0,20.9-8.2,23.9-15.1c1.3-3,1.9-6.3,1.9-9.6C60,37.6,48.9,26.5,35.2,26.5z M56.6,60.3C53.5,67.6,42.5,76.5,29.9,74c-19.1-3.7-19.8-18.3-19.5-22.7c0.3-5.7,3.4-10.4,7.7-12.8c1.6-1.1,5.5-3.2,10.1-2.4l0,0c6.9,1.6,12.1,7.7,12.1,15.1c0,6.3-3.8,12-9.6,14.4l-1.8,0.8c-7-1.6-12.1-7.8-12.1-15.1c0-5.7,3.3-11.1,8.4-13.8c-1.7,0.1-3.2,0.7-4.3,1.2c-3.4,3.2-5.6,7.7-5.6,12.5c0,8,5.5,15,13.3,16.7l0,0l0.8,0.1c5.6,1.1,11-0.3,15.1-3.7c4.1-3.5,6.5-8.8,6.4-14.6c-0.1-9.5-5.4-17.6-13.8-21.7C49,28.9,58.5,39,58.5,51.2C58.5,54.4,57.9,57.4,56.6,60.3z" />
          <path d="M26.2,23.6c-0.7-5.4-0.4-13.2,7.8-18.3c-5.7,2.2-11.5,7.6-9.4,18.1L26.2,23.6z" />
          <path d="M27.1,22.8l0.1,0.8l0.8-0.1c5.7-1.1,9.8-3.5,12.2-7.2c3.5-5.5,2-11.8,1.9-12l-0.2-0.7l-0.7,0.1C24.8,6.5,27.1,22.7,27.1,22.8z M40.7,5.4c0.3,1.7,0.7,6.2-1.8,10.1c-2,3.2-5.5,5.3-10.4,6.4C28.3,18.7,28.3,7.8,40.7,5.4z" />
        </g>

        {/* Original double-line 'ibig' wordmark */}
        <g fill={`url(#${wordGradId})`}>
          <path d="M118.6,49.9c0.5-9.1,7.9-15.9,16.7-14.9c6.6,0.7,12,5.8,13.2,12.3c1.3,7.2-2.6,14-9.1,16.6c0.4,0,0.8,0.1,1.2,0.1V64c3.7,0.1,7.2-1,10-3.3c3.4-2.9,5.3-7.3,5.3-12.1c-0.2-11.7-9.5-20.6-21.7-20.8c-3.1-0.1-6.2,0.6-8.9,1.7V16.5c0-2.9-2.2-5.2-5-5.2c-0.1,0-0.2,0-0.3,0c1.6,1.1,2.7,3,2.7,5.2v14.2c-0.4,0.2-0.7,0.4-1,0.6V16.1c0-2.8-2.2-5-5-5c-2.8,0-5,2.2-5,5v34.4c0.3,11.9,10.1,21.5,22.1,21.5c0.5,0,1,0,1.5-0.1C118.9,67.4,118.4,54,118.6,49.9z" />
          <path d="M143.4,27.7c-0.7,0-1.3,0-2,0.1c9.2,2.9,15.5,10.8,15.6,20.7c0.1,5.2-2,9.9-5.6,13c-3.6,3.1-8.4,4.2-13.4,3.3l0-0.1c-7-1.3-12.4-7.4-12.4-14.8c0-6.1,3.8-11.6,9.3-13.9c-0.4,0-0.8-0.1-1.3-0.1c-7.5,0-13.5,6-14,14c-0.3,4.2,0.4,18.1,18.6,21.7c12,2.3,22.5-6.1,25.5-13.1c1.2-2.7,1.7-5.6,1.7-8.6C165.5,37.7,155.6,27.7,143.4,27.7z" />
          <path d="M220.1,72c-9.2-2.9-15.5-10.8-15.6-20.7c-0.1-5.2,2-9.9,5.6-13c3.6-3.1,8.4-4.2,13.4-3.3l0,0.1c7,1.3,12.4,7.4,12.4,14.8c0,6.1-3.8,11.6-9.3,13.9c0.4,0,0.8,0.1,1.3,0.1c7.5,0,13.5-6,14-14c0.3-4.2-0.4-18.1-18.6-21.7c-12-2.3-22.5,6.1-25.5,13.1c-1.2,2.7-1.7,5.6-1.7,8.6c0,12.2,9.9,22.2,22.2,22.2C218.8,72.1,219.5,72,220.1,72z" />
          <path d="M250,50.3c0-0.1,0-0.3,0-0.4c0-12.2-9.9-22.2-22.2-22.2c-0.5,0-1,0-1.5,0.1c16.3,4.6,16.9,18,16.6,22.1c-0.5,8.6-7,15-15.1,15c-8.3,0-15.1-6.8-15.1-15.1c0-6.2,3.7-11.6,9.3-13.9c-0.4,0-0.8-0.1-1.2-0.1v-0.1c-3.7-0.1-7.2,1-10,3.3c-3.4,2.9-5.3,7.3-5.3,12.1c0.2,11.9,9.7,20.8,22.2,20.8c3.4,0,6.7-0.8,9.6-2.2v3.3c0,13.9-12.8,15.6-12.8,15.6c8.6,0,15.6-7,15.6-15.6v-4.9c0.4-0.3,0.8-0.6,1.2-0.9c0,2.8,0,5.7-0.1,7.3c-0.2,4.5-2.3,8.5-5.6,11.2c-3.6,3.1-8.5,4.6-13.4,3.3c-1.4-0.4-3.1-1.1-4.7-2.1c-2.5-1.6-5.5-1.9-8.2-0.8l-2,0.8c2.6,3.9,7.2,7.4,15.3,9c12,2.3,22.5-6.1,25.5-13.1c1.2-2.7,1.7-5.6,1.7-8.6C250,73.9,250,50.3,250,50.3L250,50.3z" />
          <path d="M206.5,87.4L206.5,87.4c-2.3,0.9-2.6,4-0.5,5.3c3.5,2.3,7.7,3.7,12.2,3.7c0.5,0,1,0,1.5-0.1C212.9,94.4,208.9,91,206.5,87.4z" />
          <path d="M98,32.7c0-2.9-2.2-5.2-5-5.2s-5,2.3-5,5.2v34.6c0,2.9,2.2,5.2,5,5.2s5-2.3,5-5.2V32.7z M93,71c-2.1,0-3.7-1.7-3.7-3.7c0-2.1,1.7-3.7,3.7-3.7s3.7,1.7,3.7,3.7C96.8,69.3,95.1,71,93,71z" />
          <path d="M97.1,27.5c-0.1,0-0.2,0-0.3,0c1.6,1.1,2.7,3,2.7,5.2v34.6c0,2.2-1.1,4.1-2.7,5.2c0.1,0,0.2,0,0.3,0c2.8,0,5-2.3,5-5.2V32.7C102.1,29.8,99.9,27.5,97.1,27.5z" />
          <path d="M183.3,67.3V32.7c0-3.2-2.5-5.7-5.5-5.7c-3.1,0-5.5,2.6-5.5,5.7v34.6c0,3.2,2.5,5.7,5.5,5.7C180.8,73.1,183.3,70.5,183.3,67.3z M177.7,72c-2.5,0-4.5-2.1-4.5-4.7V32.7c0-2.6,2-4.7,4.5-4.7c2.5,0,4.5,2.1,4.5,4.7v34.6C182.2,69.9,180.2,72,177.7,72z" />
          <path d="M177.7,29c-2.1,0-3.7,1.7-3.7,3.7c0,2.1,1.7,3.7,3.7,3.7c2.1,0,3.7-1.7,3.7-3.7C181.5,30.7,179.8,29,177.7,29z" />
          <path d="M181.8,27.5c-0.1,0-0.2,0-0.3,0c1.6,1.1,2.7,3,2.7,5.2v34.6c0,2.2-1.1,4.1-2.7,5.2c0.1,0,0.2,0,0.3,0c2.8,0,5-2.3,5-5.2V32.7C186.8,29.8,184.6,27.5,181.8,27.5z" />
        </g>

        {/* Crisp spaced lowercase 's t o r e' aligned beneath 'i b i' level with the loop of 'g' */}
        <text
          x="88"
          y="96.5"
          textLength="102"
          lengthAdjust="spacing"
          fill={`url(#${storeGradId})`}
          fontFamily="'Golos Text', -apple-system, BlinkMacSystemFont, sans-serif"
          fontSize="26"
          fontWeight={inverted ? '500' : '600'}
        >
          store
        </text>
      </svg>
    </span>
  )
}
