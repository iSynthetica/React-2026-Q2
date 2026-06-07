import { describe, it, expect } from 'vitest';
import { z } from 'zod';
import { create } from 'zustand';

describe('phase 1 dependencies', () => {
  it('loads zod', () => {
    const schema = z.object({ name: z.string() });
    expect(schema.parse({ name: 'test' })).toEqual({ name: 'test' });
  });

  it('loads zustand', () => {
    const useStore = create<{ count: number }>(() => ({ count: 0 }));
    expect(useStore.getState().count).toBe(0);
  });
});
