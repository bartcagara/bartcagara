import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BookingPopup } from '@/components/home/BookingPopup';
import { BOOKING_BUTTON_ATTRIBUTES } from '@/lib/cal';

describe('BookingPopup', () => {
  const realFetch = global.fetch;
  beforeAll(() => {
    // jsdom has no dialog methods
    HTMLDialogElement.prototype.showModal = function () {
      this.open = true;
    };
    HTMLDialogElement.prototype.close = function () {
      this.open = false;
    };
  });
  afterEach(() => {
    global.fetch = realFetch;
  });

  it('requests nothing from Cal.com until a booking button is pressed, then opens the booking box', async () => {
    const start = '2026-12-21T15:00:00.000Z';
    global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ data: { '2026-12-21': [{ start }] } }) });
    const { container } = render(
      <>
        <BookingPopup />
        <button {...BOOKING_BUTTON_ATTRIBUTES}>Book</button>
        <button>Other</button>
      </>
    );
    const dialog = container.querySelector('dialog')!;

    fireEvent.click(screen.getByText('Other'));
    expect(dialog.open).toBe(false);
    expect(global.fetch).not.toHaveBeenCalled();
    expect(document.getElementById('cal-init-script')).toBeNull();

    fireEvent.click(screen.getByText('Book'));
    expect(dialog.open).toBe(true);
    expect(global.fetch).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(document.getElementById('cal-init-script')).not.toBeNull());

    fireEvent.click(screen.getByLabelText('Close'));
    expect(dialog.open).toBe(false);
  });
});
