import { act, render, screen, fireEvent } from '@testing-library/react';
import { TimePicker } from '@/components/home/TimePicker';
import { groupByDay, pickTimes } from '@/lib/cal-slots';

const at = (...times: string[]) => times.map((time) => `2026-12-21T${time}:00.000Z`);

describe('pickTimes', () => {
  it('shows every time on a short day', () => {
    const times = at('11:30', '11:45', '12:00');
    expect(pickTimes(times)).toEqual(times);
  });

  it('prefers whole and half hours, then the latest quarter hours', () => {
    const times = at('11:30', '11:45', '12:00', '12:15', '12:30', '12:45', '13:00', '13:15', '14:30');
    expect(pickTimes(times)).toEqual(at('11:30', '12:00', '12:30', '13:00', '13:15', '14:30'));
  });

  it('spreads a long day from its first time to its last', () => {
    const times = at(...Array.from({ length: 10 }, (_, i) => [`${i + 10}:00`, `${i + 10}:30`]).flat());
    const picked = pickTimes(times);
    expect(new Set(picked).size).toBe(6);
    expect(picked[0]).toBe(times[0]);
    expect(picked[5]).toBe(times[19]);
  });
});

it('puts a time on the day it falls on for the visitor', () => {
  const late = ['2026-12-21T23:30:00.000Z'];
  expect(groupByDay(late, 'America/New_York')[0].key).toBe('2026-12-21');
  expect(groupByDay(late, 'Europe/Warsaw')[0].key).toBe('2026-12-22');
});

describe('TimePicker', () => {
  const realFetch = global.fetch;
  beforeAll(() => {
    Element.prototype.scrollIntoView = jest.fn(); // jsdom has none
  });
  afterEach(() => {
    global.fetch = realFetch;
    document.getElementById('cal-init-script')?.remove();
    delete (window as { Cal?: unknown }).Cal;
  });

  it("opens Cal.com's form for the time he taps, and lets him change it", async () => {
    const data = { '2026-12-21': at('15:00', '15:30').map((start) => ({ start })) };
    global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ data }) });
    const { container } = render(<TimePicker />);
    const buttons = await screen.findAllByRole('button', { name: /^\d+:\d\d\s[ap]m$/ });
    expect(buttons).toHaveLength(2);
    fireEvent.click(buttons[1]);
    expect(container.querySelector('[data-cal-embed]')).not.toBeNull();
    fireEvent.click(screen.getByText('Change time'));
    expect(screen.getByText('Choose a time')).toBeInTheDocument();
  });

  it.each([
    ['before', ['slotsFetched', '__routeChanged', 'bookerReady']],
    ['after', ['slotsFetched', 'bookerReady', '__routeChanged']],
  ])('keeps the form when Cal.com refreshes its times (route change %s ready), and leaves it on Back', async (_, loading) => {
    let now = 0;
    const clock = jest.spyOn(Date, 'now').mockImplementation(() => now);
    const data = { '2026-12-21': at('15:00').map((start) => ({ start })) };
    global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ data }) });
    render(<TimePicker />);
    const time = await screen.findByRole('button', { name: /^\d+:\d\d\s[ap]m$/ });
    const listeners: { action: string; callback: () => void }[] = [];
    const win = window as unknown as { Cal: { ns: Record<string, unknown> } };
    win.Cal.ns['discovery-call'] = (method: string, options: { action: string; callback: () => void }) => {
      if (method === 'on') listeners.push(options);
    };
    const cal = (action: string) => act(() => listeners.filter((l) => l.action === action).forEach((l) => l.callback()));
    fireEvent.click(time);

    // As Cal.com sends them to a man signed in to it: loading, then fresh times as he types.
    loading.forEach(cal);
    now = 7000;
    cal('slotsFetched');
    expect(screen.queryByText('Choose a time')).toBeNull();

    // The form's own Back button.
    ['__routeChanged', 'slotsFetched'].forEach(cal);
    expect(screen.getByText('Choose a time')).toBeInTheDocument();
    clock.mockRestore();
  });

  it("falls back to Cal.com's calendar when the times can't be read", async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error('down'));
    const { container } = render(<TimePicker />);
    await screen.findByText(/Times are in your time zone/);
    expect(container.querySelector('[data-cal-embed]')).not.toBeNull();
    expect(screen.queryByText('Choose a time')).toBeNull();
  });
});
