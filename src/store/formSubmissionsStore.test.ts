import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import {
  useFormSubmissionsStore,
  useSubmissions,
  useHighlightedSubmissionId,
  type NewFormSubmission,
} from './formSubmissionsStore';

const sampleSubmission: NewFormSubmission = {
  source: 'uncontrolled',
  name: 'John',
  age: 30,
  email: 'john@example.com',
  gender: 'male',
  acceptedTerms: true,
  country: 'Canada',
  imageBase64: 'data:image/png;base64,dGVzdA==',
};

function resetStore(): void {
  useFormSubmissionsStore.setState({
    submissions: [],
    highlightedId: null,
  });
}

describe('formSubmissionsStore', () => {
  beforeEach(() => {
    resetStore();
    vi.spyOn(crypto, 'randomUUID').mockReturnValue(
      '00000000-0000-4000-8000-000000000001'
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('adds a submission to the beginning of history', () => {
    const { result } = renderHook(() => useSubmissions());

    act(() => {
      useFormSubmissionsStore.getState().addSubmission(sampleSubmission);
    });

    expect(result.current).toHaveLength(1);
    expect(result.current[0]).toMatchObject({
      ...sampleSubmission,
      id: '00000000-0000-4000-8000-000000000001',
    });
    expect(result.current[0].submittedAt).toEqual(expect.any(Number));
  });

  it('keeps all submissions in history', () => {
    const { result } = renderHook(() => useSubmissions());

    act(() => {
      useFormSubmissionsStore.getState().addSubmission(sampleSubmission);
      useFormSubmissionsStore.getState().addSubmission({
        ...sampleSubmission,
        source: 'rhf',
        name: 'Alice',
      });
    });

    expect(result.current).toHaveLength(2);
    expect(result.current[0].name).toBe('Alice');
    expect(result.current[1].name).toBe('John');
  });

  it('sets highlightedId to the newest submission', () => {
    const { result } = renderHook(() => useHighlightedSubmissionId());

    act(() => {
      useFormSubmissionsStore.getState().addSubmission(sampleSubmission);
    });

    expect(result.current).toBe('00000000-0000-4000-8000-000000000001');

    vi.spyOn(crypto, 'randomUUID').mockReturnValue(
      '00000000-0000-4000-8000-000000000002'
    );

    act(() => {
      useFormSubmissionsStore.getState().addSubmission({
        ...sampleSubmission,
        name: 'Alice',
      });
    });

    expect(result.current).toBe('00000000-0000-4000-8000-000000000002');
  });

  it('clears highlightedId', () => {
    const { result } = renderHook(() => useHighlightedSubmissionId());

    act(() => {
      useFormSubmissionsStore.getState().addSubmission(sampleSubmission);
    });

    expect(result.current).toBe('00000000-0000-4000-8000-000000000001');

    act(() => {
      useFormSubmissionsStore.getState().clearHighlight();
    });

    expect(result.current).toBeNull();
  });

  it('returns the created submission id', () => {
    const id = useFormSubmissionsStore
      .getState()
      .addSubmission(sampleSubmission);

    expect(id).toBe('00000000-0000-4000-8000-000000000001');
  });
});
