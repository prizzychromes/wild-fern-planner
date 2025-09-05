import '@testing-library/jest-dom';

jest.mock('@lib/supabaseClient', () => ({
  supabase: {
    from: jest.fn(() => ({ select: jest.fn(() => Promise.resolve({ data: [], error: null })) }))
  }
}));
