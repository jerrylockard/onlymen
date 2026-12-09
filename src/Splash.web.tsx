/*
 * This is a reimplementation of what exists in our HTML template files
 * already. Once the React tree mounts, this is what gets rendered first, until
 * the app is ready to go.
 */

import {useEffect, useRef, useState} from 'react'

import {atoms as a, flattenToCSS} from '#/alf'

/**
 * Same crest file, size and background as the static splash in
 * `public/index.html`, so the swap between the two is invisible. See
 * `docs/logo.md`.
 */
const width = 220
const height = 201
/** Website shown small at the bottom, like the phone loading screen. */
const SITE = 'onlymen.gay'
const background =
  'radial-gradient(ellipse 60% 50% at 50% 50%, #3a1015 0%, #1c080b 45%, #090908 100%)'

export function Splash({
  isReady,
  children,
}: React.PropsWithChildren<{
  isReady: boolean
}>) {
  const [isAnimationComplete, setIsAnimationComplete] = useState(false)
  const splashRef = useRef<HTMLDivElement>(null)

  // hide the static one that's baked into the HTML - gets replaced by our React version below
  useEffect(() => {
    // double rAF ensures that the React version gets painted first
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const splash = document.getElementById('splash')
        if (splash) {
          splash.remove()
        }
      })
    })
  }, [])

  // when ready, we fade/scale out
  useEffect(() => {
    if (!isReady) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const node = splashRef.current
    if (!node || reduceMotion) {
      setIsAnimationComplete(true)
      return
    }

    const animation = node.animate(
      [
        {opacity: 1, transform: 'scale(1)'},
        {opacity: 0, transform: 'scale(1.5)'},
      ],
      {
        duration: 300,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        fill: 'forwards',
      },
    )
    animation.onfinish = () => setIsAnimationComplete(true)

    return () => {
      animation.cancel()
    }
  }, [isReady])

  return (
    <>
      {isReady && children}

      {!isAnimationComplete && (
        <div
          ref={splashRef}
          style={flattenToCSS([
            a.fixed,
            a.inset_0,
            a.flex,
            a.align_center,
            a.justify_center,
            {
              zIndex: 10000,
              backgroundColor: '#090908',
              backgroundImage: background,
            },
          ])}>
          <img
            src="/crest.png"
            alt="OnlyMen"
            width={width}
            height={height}
            style={{
              width,
              height,
              filter: 'drop-shadow(0 0 28px rgba(201, 166, 94, 0.28))',
            }}
          />
          <div
            style={flattenToCSS([
              a.absolute,
              a.text_center,
              a.font_semi_bold,
              {
                bottom: 40,
                left: 0,
                right: 0,
                color: '#C9A65E',
                fontSize: 12,
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                opacity: 0.8,
              },
            ])}>
            {SITE}
          </div>
        </div>
      )}
    </>
  )
}
