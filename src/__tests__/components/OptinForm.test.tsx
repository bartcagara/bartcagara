import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { OptinForm } from '@/components/newsletter/OptinForm';

describe('OptinForm', () => {
  beforeEach(() => {
    global.fetch = jest.fn().mockResolvedValue({ ok: true }) as unknown as typeof fetch;
  });

  it('loads no script from Kit and keeps legal links out of the signup (they sit in the page footer)', () => {
    const { container } = render(<OptinForm />);
    expect(container.querySelector('script')).toBeNull();
    expect(document.querySelector('script[src*="kit.com"]')).toBeNull();
    expect(screen.queryByRole('link', { name: /privacy/i })).toBeNull();
  });

  it("posts straight to Kit's form endpoint and shows the welcome-email message", async () => {
    render(<OptinForm />);
    fireEvent.change(screen.getByLabelText('Email Address'), { target: { value: 'a@example.com' } });
    fireEvent.click(screen.getByRole('button'));

    await waitFor(() => expect(screen.getByText("If you're new here, look for my welcome email. See you on Thursday.")).toBeInTheDocument());

    const [url, init] = (global.fetch as jest.Mock).mock.calls[0];
    expect(url).toBe('https://app.kit.com/forms/10022301/subscriptions');
    expect(init.method).toBe('POST');
    expect((init.body as FormData).get('email_address')).toBe('a@example.com');
  });

  it('with firstName and hiddenFields (the quiz gate), posts the first name and the result fields to Kit', async () => {
    const onSuccess = jest.fn();
    render(
      <OptinForm
        layout="joined"
        firstName
        submitLabel="Show me"
        hiddenFields={{ quiz_result: 'C', quiz_second: 'E' }}
        onSuccess={onSuccess}
        successContent={<p>This week</p>}
      />
    );
    fireEvent.change(screen.getByLabelText('First Name'), { target: { value: 'Sam' } });
    fireEvent.change(screen.getByLabelText('Email Address'), { target: { value: 'a@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: /show me/i }));

    await waitFor(() => expect(screen.getByText('This week')).toBeInTheDocument());
    expect(onSuccess).toHaveBeenCalledTimes(1);

    const body = (global.fetch as jest.Mock).mock.calls[0][1].body as FormData;
    expect(body.get('fields[first_name]')).toBe('Sam');
    expect(body.get('fields[quiz_result]')).toBe('C');
    expect(body.get('fields[quiz_second]')).toBe('E');
  });
});
