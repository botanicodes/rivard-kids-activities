import userEvent from '@testing-library/user-event';

import { renderWithProviders, screen, waitFor } from '@/testing/test-utils';

import { ActivityPicker } from '../activity-picker';

vi.mock('@/lib/confetti', () => ({ celebrate: vi.fn() }));
vi.mock('@/lib/sound', () => ({ sounds: { tick: vi.fn(), tada: vi.fn() } }));

const activities = [
  {
    id: 'fort',
    title: 'Build a fort',
    emoji: '🏰',
    location: 'inside',
    category: 'building',
  },
  {
    id: 'chalk',
    title: 'Chalk art',
    emoji: '🖍️',
    location: 'outside',
    category: 'creative',
  },
  {
    id: 'dance',
    title: 'Make up a dance',
    emoji: '💃',
    location: 'anywhere',
    category: 'active',
  },
];

const mockFetch = (body: unknown, ok = true) =>
  vi.spyOn(globalThis, 'fetch').mockResolvedValue({
    ok,
    status: ok ? 200 : 500,
    json: async () => body,
  } as Response);

afterEach(() => vi.restoreAllMocks());

describe('ActivityPicker', () => {
  it('cycles through activities and lands on one', async () => {
    mockFetch({ activities });
    const user = userEvent.setup();
    renderWithProviders(<ActivityPicker />);

    const button = await screen.findByRole('button', { name: /what should i do/i });
    await user.click(button);

    expect(screen.getByRole('button', { name: /picking/i })).toBeDisabled();

    await waitFor(
      () => expect(screen.getByRole('button', { name: /pick again/i })).toBeEnabled(),
      { timeout: 6000 },
    );

    const title = screen.getAllByTestId('activity-title').at(-1)!.textContent;
    expect(activities.map((a) => a.title)).toContain(title);
    expect(screen.getByText(`You should: ${title}`)).toBeInTheDocument();
  }, 10000);

  it('filters activities by location', async () => {
    mockFetch({ activities });
    const user = userEvent.setup();
    renderWithProviders(<ActivityPicker />);

    expect(await screen.findByText('3 fun ideas to choose from')).toBeInTheDocument();
    await user.click(screen.getByRole('radio', { name: /outside/i }));
    expect(screen.getByText('2 fun ideas to choose from')).toBeInTheDocument();
  });

  it('shows an error when the list is invalid', async () => {
    mockFetch({ activities: [{ id: 'Bad Id' }] });
    renderWithProviders(<ActivityPicker />);

    expect(await screen.findByRole('alert')).toHaveTextContent(/couldn't load/i);
  });
});
