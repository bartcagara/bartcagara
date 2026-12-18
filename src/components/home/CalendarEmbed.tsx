'use client'
import { useEffect, useRef } from 'react'
import { CAL_LINK, bootCal, getCalNamespace } from '@/lib/cal'

const EMBED_ELEMENT_ID = 'my-cal-inline-discovery-call'
/*
 * Cal's booker takes one to two seconds, nearly all of it Cal's own server, so
 * start well ahead (8 to 10 screens): it is drawn before even a fast scroller
 * arrives. Not on page load: the privacy notice says Cal.com loads only for
 * someone scrolling towards a calendar.
 */
const NEAR_MARGIN = '8000px 0px'

/*
 * Cal.com's own style variables (names as in its stylesheet, without the --),
 * so the booker inside the frame on /book and the home page looks like the rest of the site: square
 * corners, navy text, and the days he can pick in a tint of the accent.
 */
const FRAMED_CSS_VARS = {
  light: {
    'cal-brand': '#09071D',
    'cal-text-emphasis': '#09071D',
    'cal-bg-emphasis': '#D7E3ED',
    'cal-border-booker': 'transparent',
    radius: '0px',
  },
  dark: { 'cal-brand': '#F9FAFB' },
}

/**
 * Renders the inline Cal.com calendar, loading Cal.com itself: on /book and
 * /brief/confirmed at once, the calendar being what the visitor came for.
 * bootCal() defines the namespace synchronously.
 *
 * `loadWhenNear` (the home page's last section) waits until the visitor is
 * a few screens into the page, so it is ready when he arrives and nothing goes
 * to Cal.com for anyone who leaves before that.
 *
 * `forwardUtm` hands the page's utm_* parameters to the booker, so Cal.com
 * keeps them on the booking (/book uses it).
 *
 * `hideDetails` drops Cal.com's own event panel (/book and the home page say
 * it all themselves) and matches the booker to the frame around it. The booking
 * popup shares the namespace, so on the home page it takes the same look once
 * this calendar has loaded.
 */
export function CalendarEmbed({
  forwardUtm = false,
  loadWhenNear = false,
  hideDetails = false,
}: { forwardUtm?: boolean; loadWhenNear?: boolean; hideDetails?: boolean } = {}) {
  const initialized = useRef(false)

  useEffect(() => {
    const load = () => {
      if (initialized.current) return
      initialized.current = true
      bootCal()
      const utm = forwardUtm
        ? Object.fromEntries(
            [...new URLSearchParams(window.location.search)].filter(([key]) => key.startsWith('utm_'))
          )
        : {}
      if (hideDetails) {
        getCalNamespace()?.('ui', {
          hideEventTypeDetails: true,
          layout: 'month_view',
          cssVarsPerTheme: FRAMED_CSS_VARS,
        })
      }
      getCalNamespace()?.('inline', {
        elementOrSelector: `#${EMBED_ELEMENT_ID}`,
        config: { layout: 'month_view', useSlotsViewOnSmallScreen: 'true', ...utm },
        calLink: CAL_LINK,
      })
    }

    const element = document.getElementById(EMBED_ELEMENT_ID)
    if (!loadWhenNear || !element) {
      load()
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect()
          load()
        }
      },
      { rootMargin: NEAR_MARGIN }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [forwardUtm, loadWhenNear, hideDetails])

  return (
    <div
      id={EMBED_ELEMENT_ID}
      className={hideDetails ? 'w-full min-h-[364px] lg:min-h-[496px] xl:min-h-[674px]' : 'w-full min-h-[700px]'}
    />
  )
}
