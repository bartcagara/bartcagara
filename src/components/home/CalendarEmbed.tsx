'use client'
import { useEffect, useRef, useState } from 'react'
import { CAL_LINK, bootCal, getCalNamespace, type CalNamespace } from '@/lib/cal'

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

/* Below this the times sit under the month instead of over it. Tailwind's md. */
const PHONE = '(max-width: 767px)'
/* The site's fixed header plus a little air, kept clear above the times. */
const HEADER_CLEARANCE = 96

/**
 * On a phone, tapping a day scrolls down to its times. Cal scrolls by a fixed
 * distance from wherever the page happens to be, which jumps past the first
 * times unless the box's top is at the top of the screen. The distance is where
 * the times start inside the box, so scroll to that spot instead. This runs
 * after Cal's own listener and replaces its scroll.
 */
function scrollToTimes(cal: CalNamespace) {
  cal('on', {
    action: '__scrollByDistance',
    callback: (event: { detail: { data: { distance: number } } }) => {
      const frame = document.querySelector(`#${EMBED_ELEMENT_ID} iframe`)
      if (!frame) return
      const top = window.scrollY + frame.getBoundingClientRect().top + event.detail.data.distance
      window.scrollTo({ top: top - HEADER_CLEARANCE, behavior: 'smooth' })
    },
  })
}

/** "Eastern Time"; empty on a browser too old to name it. */
function timeZoneName(): string {
  try {
    return (
      new Intl.DateTimeFormat('en-US', { timeZoneName: 'longGeneric' })
        .formatToParts(new Date())
        .find((part) => part.type === 'timeZoneName')?.value ?? ''
    )
  } catch {
    return ''
  }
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
  const [phoneTimeZone, setPhoneTimeZone] = useState('')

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
      const cal = getCalNamespace()
      if (cal) scrollToTimes(cal)
      // useSlotsViewOnSmallScreen lays a day's times over the month, pinned to
      // the month's height: fine on a wide screen, but a phone cut most of them
      // off (Bart, 19 Dec). Without it they sit under the month and Cal grows
      // the box to fit them, and with hideDetails drops its time zone, so we write it.
      const phone = window.matchMedia(PHONE).matches
      if (phone && hideDetails) setPhoneTimeZone(timeZoneName())
      cal?.('inline', {
        elementOrSelector: `#${EMBED_ELEMENT_ID}`,
        config: { layout: 'month_view', ...(phone ? {} : { useSlotsViewOnSmallScreen: 'true' }), ...utm },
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

  // The scroll margin keeps the fixed header off the first field when Cal
  // scrolls back up to the form.
  return (
    <>
      <div
        id={EMBED_ELEMENT_ID}
        className={`w-full [&>cal-inline]:scroll-mt-24 ${hideDetails ? 'min-h-[364px] lg:min-h-[496px] xl:min-h-[674px]' : 'min-h-[700px]'}`}
      />
      {phoneTimeZone && (
        <p className="bg-white px-6 pb-5 text-center text-sm text-bleu-nuit/60">Times are in your time zone: {phoneTimeZone}</p>
      )}
    </>
  )
}
