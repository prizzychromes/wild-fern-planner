import { describe, it, expect } from '@jest/globals';
import { supabase } from './supabaseClient';

describe('supabaseClient', () => {
  it('mocks supabase from', async () => {
    const { data, error } = await supabase.from('organizations').select();
    expect(data).toEqual([]);
    expect(error).toBeNull();
  });
});
