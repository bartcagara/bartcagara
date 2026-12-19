'use client'
import { useEffect, useRef, useState } from 'react'
import { CAL_NAMESPACE, RESTART_AUDIT, bootCal, getCalNamespace, type CalEvent, type CalNamespace } from '@/lib/cal'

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

/* The site's fixed header plus a little air, kept clear above the times. */
const HEADER_CLEARANCE = 96

/**
 * On a phone, tapping a day scrolls down to its times. Cal scrolls by a fixed
 * distance from wherever the page happens to be, which jumps past the first
 * times unless the box's top is at the top of the screen. The distance is where
 * the times start inside the box, so scroll to that spot instead. This runs
 * after Cal's own listener and replaces its scroll.
 */
function scrollToTimes(cal: CalNamespace, element: HTMLElement) {
  cal('on', {
    action: '__scrollByDistance',
    callback: (event: { detail: { data: { distance: number } } }) => {
      const frame = element.querySelector('iframe')
      if (!frame?.isConnected) return
      const scroller = element.closest('dialog') ?? window
      const top = frame.getBoundingClientRect().top + event.detail.data.distance
      scroller.scrollBy({ top: top - HEADER_CLEARANCE, behavior: 'smooth' })
    },
  })
}

/** "Eastern Time"; empty on a browser too old to name it. */
function timeZoneName(timeZone?: string): string {
  try {
    return (
      new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName: 'longGeneric' })
        .formatToParts(new Date())
        .find((part) => part.type === 'timeZoneName')?.value ?? ''
    )
  } catch {
    return ''
  }
}

export interface ChosenSlot {
  /** ISO start time. */
  start: string
  timeZone: string
}

/** Cal's own link parameters for opening its form on one time. */
function slotConfig({ start, timeZone }: ChosenSlot) {
  const date = new Intl.DateTimeFormat('en-CA', { timeZone }).format(new Date(start))
  return { slot: start, date, month: date.slice(0, 7), 'cal.tz': timeZone }
}

/**
 * Renders the inline Cal.com calendar, loading Cal.com itself: on /book and
 * /brief/confirmed at once (through TimePicker), the calendar being what the visitor came for.
 * bootCal() defines the namespace synchronously.
 *
 * `loadWhenNear` (the home page's last section) waits until the visitor is
 * a few screens into the page, so it is ready when he arrives and nothing goes
 * to Cal.com for anyone who leaves before that.
 *
 * `forwardUtm` hands the page's utm_* parameters to the booker, so Cal.com
 * keeps them on the booking (/book uses it).
 *
 * `slot` opens straight on the booking form for that time (TimePicker uses it).
 *
 * `timeZone` shows times in that zone instead of the visitor's own.
 *
 * `hideDetails` drops Cal.com's own event panel (/book and the home page say
 * it all themselves) and matches the booker to the frame around it.
 */
export function CalendarEmbed({
  forwardUtm = false,
  loadWhenNear = false,
  hideDetails = false,
  slot,
  namespace = CAL_NAMESPACE,
  event = RESTART_AUDIT,
  timeZone: shownZone,
}: { forwardUtm?: boolean; loadWhenNear?: boolean; hideDetails?: boolean; slot?: ChosenSlot; namespace?: string; event?: CalEvent; timeZone?: string } = {}) {
  const initialized = useRef(false)
  const container = useRef<HTMLDivElement>(null)
  const [timeZone, setTimeZone] = useState('')

  useEffect(() => {
    const load = () => {
      if (initialized.current || !container.current) return
      initialized.current = true
      bootCal()
      const utm = forwardUtm
        ? Object.fromEntries(
            [...new URLSearchParams(window.location.search)].filter(([key]) => key.startsWith('utm_'))
          )
        : {}
      if (hideDetails) {
        getCalNamespace(namespace)?.('ui', {
          hideEventTypeDetails: true,
          layout: 'month_view',
          cssVarsPerTheme: FRAMED_CSS_VARS,
        })
      }
      const cal = getCalNamespace(namespace)
      if (cal) scrollToTimes(cal, container.current)
      // Cal puts the times beside the month in a box over 768px wide and under it
      // in a narrower one, and sizes the box to fit. Don't add
      // useSlotsViewOnSmallScreen: in a narrower box it swaps the month for the
      // times, so every other day costs a step back (Bart, 19 Dec).
      // hideDetails drops Cal's time zone too, so we write it.
      if (hideDetails && !slot) setTimeZone(timeZoneName(shownZone))
      cal?.('inline', {
        elementOrSelector: container.current,
        config: { layout: 'month_view', ...utm, ...(shownZone && { 'cal.tz': shownZone }), ...(slot && slotConfig(slot)) },
        calLink: event.link,
      })
    }

    const element = container.current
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
  }, [forwardUtm, loadWhenNear, hideDetails, slot, namespace, event, shownZone])

  // The scroll margin keeps the fixed header off the first field when Cal
  // scrolls back up to the form.
  return (
    <>
      <div
        ref={container}
        data-cal-embed
        className={`w-full [&>cal-inline]:scroll-mt-24 ${hideDetails ? 'min-h-[364px] lg:min-h-[571px]' : 'min-h-[700px]'}`}
      />
      {timeZone && (
        <p className="bg-white px-6 pb-5 text-center text-sm text-bleu-nuit/60">Times are in {shownZone ? '' : 'your time zone: '}{timeZone}</p>
      )}
    </>
  )
}
