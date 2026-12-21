'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { CalendarEmbed, type ChosenSlot } from '@/components/home/CalendarEmbed'
import { CAL_NAMESPACE, RESTART_AUDIT, bootCal, getCalNamespace, type CalEvent } from '@/lib/cal'
import { TIMES_SHOWN, fetchOpenTimes, groupByDay, pickTimes } from '@/lib/cal-slots'

/* As in CalendarEmbed: nothing goes to Cal.com until he is on his way to the box. */
const NEAR_MARGIN = '8000px 0px'
const DAYS_SHOWN = 3
const US_ZONES = ['America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles']

function zoneName(timeZone: string): string {
  const part = (timeZoneName: 'longGeneric' | 'shortOffset') =>
    new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName })
      .formatToParts(new Date())
      .find((p) => p.type === 'timeZoneName')?.value ?? ''
  if (US_ZONES.includes(timeZone)) return part('longGeneric')
  const city = timeZone.split('/').pop()!.replaceAll('_', ' ')
  return `${city} (${part('shortOffset')})`
}

const formatDay = (time: string, timeZone: string) =>
  new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'long', month: 'short', day: 'numeric' }).format(new Date(time))

const formatTime = (time: string, timeZone: string) =>
  new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit' }).format(new Date(time)).toLowerCase()

const TIME_GRID = 'grid grid-cols-3 gap-2 md:grid-cols-1'
const TIME_BOX = 'h-12 md:h-11 border'
const LINK = 'min-h-11 font-bold text-bleu-accent hover:text-bleu-nuit transition-colors cursor-pointer'

/** How long after bookerReady Cal's own loading can still change the route. */
const FORM_SETTLES_MS = 2000

/**
 * The booking box on /book and the home page (Bart and Astra, 19 Dec): three
 * days of open times at once, then Cal.com's own form for the time he taps, so
 * the questions, emails and invite stay Cal.com's. If the times can't be read,
 * Cal.com's normal calendar takes the box.
 */
export function TimePicker({
  forwardUtm = false,
  loadWhenNear = false,
  namespace = CAL_NAMESPACE,
  event = RESTART_AUDIT,
  startZone,
}: {
  forwardUtm?: boolean
  loadWhenNear?: boolean
  namespace?: string
  event?: CalEvent
  /** The time zone to start on, instead of the visitor's own. */
  startZone?: string
}) {
  const box = useRef<HTMLDivElement>(null)
  const [times, setTimes] = useState<string[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [timeZone, setTimeZone] = useState('')
  const [page, setPage] = useState(0)
  const [openDays, setOpenDays] = useState<string[]>([])
  const [slot, setSlot] = useState<ChosenSlot | null>(null)
  const [booked, setBooked] = useState(false)

  useEffect(() => {
    let cancelled = false
    const load = () => {
      const zone = startZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone
      fetchOpenTimes(event.id).then(
        (open) => {
          if (cancelled) return
          setTimeZone(zone)
          setTimes(open)
          // Fetch Cal.com's script now, so the form opens sooner after the tap.
          bootCal()
        },
        () => {
          if (!cancelled) setFailed(true)
        }
      )
    }
    if (!loadWhenNear || !box.current) {
      load()
      return () => {
        cancelled = true
      }
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        load()
      },
      { rootMargin: NEAR_MARGIN }
    )
    observer.observe(box.current)
    return () => {
      cancelled = true
      observer.disconnect()
    }
  }, [loadWhenNear, event, startZone])

  // Cal's form has its own Back button, which leads to Cal's month calendar.
  // Bring him back to our times instead: a route change followed by fresh times
  // means Back; after a booking there are no fresh times. Only once the form has
  // settled: for a man signed in to Cal.com a route change is part of loading it,
  // just before or just after bookerReady, and Cal fetches fresh times while he
  // types, which must not lose his answers.
  useEffect(() => {
    if (!slot) return
    const cal = getCalNamespace(namespace)
    let readyAt = Infinity
    let leftForm = false
    let done = false
    const onReady = () => {
      readyAt = Math.min(readyAt, Date.now())
    }
    const onRoute = () => {
      if (Date.now() - readyAt > FORM_SETTLES_MS) leftForm = true
    }
    const onTimes = () => {
      if (leftForm && !done) setSlot(null)
    }
    const onBooked = () => {
      done = true
      setBooked(true)
    }
    const listeners = [
      { action: 'bookerReady', callback: onReady },
      { action: '__routeChanged', callback: onRoute },
      { action: 'slotsFetched', callback: onTimes },
      { action: 'bookingSuccessfulV2', callback: onBooked },
      { action: 'bookingSuccessful', callback: onBooked },
    ]
    listeners.forEach((listener) => cal?.('on', listener))
    return () => listeners.forEach((listener) => cal?.('off', listener))
  }, [slot, namespace])

  // The form is taller than the times, "More dates" sits at the bottom, and so
  // does the form's own button: after each, bring the top of the box back into
  // view, so a booking ends on "This meeting is scheduled".
  const moved = useRef(false)
  useEffect(() => {
    if (!moved.current && !slot && page === 0) return
    moved.current = true
    if (box.current && box.current.getBoundingClientRect().top < 96) box.current.scrollIntoView({ block: 'start' })
  }, [slot, page, booked])

  const days = useMemo(() => (times && timeZone ? groupByDay(times, timeZone) : []), [times, timeZone])
  const zones = useMemo(() => {
    if (!timeZone) return []
    const all = typeof Intl.supportedValuesOf === 'function' ? Intl.supportedValuesOf('timeZone') : []
    return [...new Set([...US_ZONES, timeZone, ...all])]
  }, [timeZone])

  if (failed) return <CalendarEmbed forwardUtm={forwardUtm} hideDetails namespace={namespace} event={event} timeZone={startZone} />

  if (slot) {
    return (
      <div ref={box} className="scroll-mt-24 bg-white text-bleu-nuit">
        {!booked && (
          <div className="flex items-start justify-between gap-4 px-[23px] pt-5 pb-3 md:px-8 md:pt-6">
            <p className="font-bold leading-snug">
              {formatDay(slot.start, slot.timeZone)}
              <span className="block">
                <span className="whitespace-nowrap">{formatTime(slot.start, slot.timeZone)}</span>{' '}
                <span className="font-medium whitespace-nowrap text-bleu-nuit/60">{zoneName(slot.timeZone)}</span>
              </span>
            </p>
            <button type="button" onClick={() => setSlot(null)} className={`${LINK} -my-2.5 shrink-0 leading-snug`}>
              Change time
            </button>
          </div>
        )}
        <CalendarEmbed forwardUtm={forwardUtm} hideDetails slot={slot} namespace={namespace} event={event} />
      </div>
    )
  }

  const shown = days.slice(page * DAYS_SHOWN, (page + 1) * DAYS_SHOWN)
  const hasMore = (page + 1) * DAYS_SHOWN < days.length

  return (
    <div ref={box} className="scroll-mt-24 bg-white px-4 pt-5 pb-3 text-bleu-nuit md:px-8 md:pt-7 md:pb-4" aria-busy={!times}>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between md:gap-4">
        <h2 className="text-2xl md:text-[1.75rem] font-black tracking-[-0.04em]">Choose a time</h2>
        {timeZone && (
          <label className="relative flex min-h-11 w-fit min-w-0 max-w-full items-center gap-2 font-bold text-bleu-accent focus-within:outline-2 focus-within:outline-offset-2">
            <span className="truncate">{zoneName(timeZone)}</span>
            <svg aria-hidden="true" viewBox="0 0 12 8" className="h-2 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 1.5l5 5 5-5" />
            </svg>
            <select
              aria-label="Time zone"
              value={timeZone}
              onChange={(event) => {
                setTimeZone(event.target.value)
                setPage(0)
              }}
              className="absolute inset-0 w-full cursor-pointer text-base opacity-0"
            >
              {zones.map((zone) => (
                <option key={zone} value={zone}>
                  {US_ZONES.includes(zone) ? zoneName(zone) : zone.replaceAll('_', ' ')}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      <div className="mt-1 md:mt-5 md:grid md:grid-cols-3 md:gap-x-6">
        {times
          ? shown.map((day) => {
              const open = openDays.includes(day.key)
              const visible = open ? day.times : pickTimes(day.times)
              return (
                <section key={day.key} className="border-t border-bleu-nuit/20 pt-4 pb-3" aria-label={formatDay(day.times[0], timeZone)}>
                  <h3 className="font-bold tracking-[-0.01em]">{formatDay(day.times[0], timeZone)}</h3>
                  <div className={`mt-3 ${TIME_GRID}`}>
                    {visible.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSlot({ start: time, timeZone })}
                        className={`${TIME_BOX} border-bleu-accent/50 font-bold text-[0.9375rem] md:text-base whitespace-nowrap text-bleu-accent tabular-nums cursor-pointer transition-colors hover:border-bleu-nuit hover:bg-bleu-nuit hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2`}
                      >
                        {formatTime(time, timeZone)}
                      </button>
                    ))}
                  </div>
                  {day.times.length > TIMES_SHOWN && (
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenDays(open ? openDays.filter((key) => key !== day.key) : [...openDays, day.key])}
                      className={`${LINK} mt-1 text-sm md:w-full`}
                    >
                      {open ? 'Show fewer times ' : `Show ${day.times.length - TIMES_SHOWN} more ${day.times.length === TIMES_SHOWN + 1 ? 'time' : 'times'} `}
                      <span aria-hidden="true">{open ? '↑' : '↓'}</span>
                    </button>
                  )}
                </section>
              )
            })
          : Array.from({ length: DAYS_SHOWN }, (_, i) => (
              <div key={i} aria-hidden="true" className="border-t border-bleu-nuit/20 pt-4 pb-3">
                <div className="h-6 md:h-7 w-36 bg-bleu-nuit/5" />
                <div className={`mt-3 ${TIME_GRID}`}>
                  {Array.from({ length: TIMES_SHOWN }, (_, j) => (
                    <div key={j} className={`${TIME_BOX} border-bleu-nuit/10 bg-bleu-nuit/[0.02]`} />
                  ))}
                </div>
                <div className="mt-1 h-11" />
              </div>
            ))}
      </div>

      <div className="flex min-h-14 items-center justify-between border-t border-bleu-nuit/20 pt-1 text-[0.9375rem] md:text-base">
        {page > 0 ? (
          <button type="button" onClick={() => setPage(page - 1)} className={LINK}>
            <span aria-hidden="true">← </span>Earlier dates
          </button>
        ) : (
          <span />
        )}
        {hasMore && (
          <button type="button" onClick={() => setPage(page + 1)} className={LINK}>
            More dates<span aria-hidden="true"> →</span>
          </button>
        )}
      </div>
    </div>
  )
}
