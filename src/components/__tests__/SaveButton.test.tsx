import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../../test/renderWithProviders';
import React from 'react';

// Mock Supabase
jest.mock('@lib/supabaseClient', () => ({
  supabase: {
    from: () => ({
      select: () => ({
        data: [{ id: '1', title: 'Test' }],
        error: null,
      }),
    }),
  },
}));

function SaveButton() {
  const [saved, setSaved] = React.useState(false);
  return (
    <button
      className="h-[44px] px-[16px] rounded-[10px] bg-brand"
      onClick={() => setSaved(true)}
    >
      {saved ? 'Saved' : 'Save'}
    </button>
  );
}

describe('SaveButton', () => {
  it('renders with correct classes and saves', async () => {
    renderWithProviders(<SaveButton />);
    const btn = screen.getByRole('button', { name: /save/i });
    expect(btn).toHaveClass('h-[44px] px-[16px] rounded-[10px] bg-brand');
    await userEvent.click(btn);
    const saved = await screen.findByText('Saved', {}, { timeout: 2000 });
    expect(saved).toBeInTheDocument();
  });
});
