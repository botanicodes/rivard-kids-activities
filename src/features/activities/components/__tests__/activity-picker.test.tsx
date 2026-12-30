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

const chores = [
  { id: 'clean-room', title: 'Clean your room', emoji: '🛏️' },
  { id: 'sweep', title: 'Sweep the kitchen', emoji: '🧹' },
];

/** Respond to each data file request with the matching body. */
const mockFetch = (bodies: { activities?: unknown; chores?: unknown }) =>
  vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
    const url = String(input);
    const body = url.includes('chores') ? bodies.chores : bodies.activities;
    return { ok: true, status: 200, json: async () => body } as Response;
  });

afterEach(() => vi.restoreAllMocks());

describe('ActivityPicker', () => {
  it('cycles through activities and lands on one', async () => {
    mockFetch({ activities: { activities }, chores: { chores } });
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
    mockFetch({ activities: { activities }, chores: { chores } });
    const user = userEvent.setup();
    renderWithProviders(<ActivityPicker />);

    expect(await screen.findByText('3 fun ideas to choose from')).toBeInTheDocument();
    await user.click(screen.getByRole('radio', { name: /outside/i }));
    expect(screen.getByText('2 fun ideas to choose from')).toBeInTheDocument();
  });

  it('shows an error when the list is invalid', async () => {
    mockFetch({ activities: { activities: [{ id: 'Bad Id' }] } });
    renderWithProviders(<ActivityPicker />);

    expect(await screen.findByRole('alert')).toHaveTextContent(/couldn't load/i);
  });

  it('switches to chores and picks one', async () => {
    mockFetch({ activities: { activities }, chores: { chores } });
    const user = userEvent.setup();
    renderWithProviders(<ActivityPicker />);

    await screen.findByText('3 fun ideas to choose from');
    await user.click(screen.getByRole('radio', { name: /chores/i }));

    expect(await screen.findByText('2 chores to choose from')).toBeInTheDocument();
    expect(screen.queryByRole('radiogroup', { name: /where/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /pick my chore/i }));
    await waitFor(
      () => expect(screen.getByRole('button', { name: /pick another/i })).toBeEnabled(),
      { timeout: 6000 },
    );

    const title = screen.getAllByTestId('activity-title').at(-1)!.textContent;
    expect(chores.map((c) => c.title)).toContain(title);
  }, 10000);

  it('remembers the chosen mode', async () => {
    window.localStorage.setItem('mode', JSON.stringify('chores'));
    mockFetch({ activities: { activities }, chores: { chores } });
    renderWithProviders(<ActivityPicker />);

    expect(
      await screen.findByRole('button', { name: /pick my chore/i }),
    ).toBeInTheDocument();
  });
});
