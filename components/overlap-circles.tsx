'use client'

import { useId } from 'react'

export function OverlapCircles() {
  const clipId = useId()

  return (
    <svg className="overlap-rings" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={clipId}>
          <circle cx="24" cy="24" r="23.4" />
        </clipPath>
      </defs>
      <circle cx="32" cy="44" r="23.4" fill="var(--portfolio-green)" clipPath={`url(#${clipId})`} />
      <circle className="ring" cx="24" cy="24" r="23.4" />
      <circle className="ring" cx="32" cy="44" r="23.4" />
    </svg>
  )
}
