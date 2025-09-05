import { test, expect } from '@playwright/test';
import { supabase } from '../src/lib/supabaseClient';

test.describe('Smoke test', () => {
  test.beforeAll(async () => {
    // Seed Supabase with a fixture event
    await supabase.from('events').insert({ id: 'fixture-1', title: 'Fixture' });
  });

  test('visit / and assert h1 text', async ({ page }) => {
    await page.goto('/');
    const h1 = await page.getByRole('heading', { level: 1 });
    await expect(h1).toHaveText(/wild fern planner/i);
  });

  test('check create event button and styles', async ({ page }) => {
    await page.goto('/');
    const btn = await page.getByTestId('btn-create-event');
    await expect(btn).toHaveCSS('height', '44px');
    await expect(btn).toHaveClass(/h-\[44px\] px-\[16px\] rounded-\[10px\] bg-brand/);
  });

  test('query Supabase for fixture event', async () => {
    const { data, error } = await supabase.from('events').select('id,title').eq('title', 'Fixture').single();
    expect(error).toBeNull();
    expect(data).toMatchObject({ id: 'fixture-1', title: 'Fixture' });
  });
});
