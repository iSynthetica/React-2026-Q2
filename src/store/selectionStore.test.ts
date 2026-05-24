import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { type CharacterListItem } from '../types';
import {
  useSelectionStore,
  useSelectedCount,
  useSelectedItems,
  useIsSelected,
} from './selectionStore';

const spock: CharacterListItem = {
  uid: 'CHMA0000218033',
  name: 'Spock',
  description: 'Vulcan science officer',
};

const kirk: CharacterListItem = {
  uid: 'CHMA0000218034',
  name: 'Kirk',
  description: 'Captain of the Enterprise',
};

function resetStore(): void {
  useSelectionStore.setState({ selectedByUid: {} });
}

describe('selectionStore', () => {
  beforeEach(() => {
    resetStore();
  });

  it('toggleSelected adds an unselected item', () => {
    useSelectionStore.getState().toggleSelected(spock);

    expect(useSelectionStore.getState().selectedByUid[spock.uid]).toEqual(
      spock
    );
    expect(
      Object.keys(useSelectionStore.getState().selectedByUid)
    ).toHaveLength(1);
  });

  it('toggleSelected removes a selected item', () => {
    useSelectionStore.getState().toggleSelected(spock);
    useSelectionStore.getState().toggleSelected(spock);

    expect(
      useSelectionStore.getState().selectedByUid[spock.uid]
    ).toBeUndefined();
    expect(useSelectionStore.getState().selectedByUid).toEqual({});
  });

  it('clearSelected empties all selections', () => {
    useSelectionStore.getState().toggleSelected(spock);
    useSelectionStore.getState().toggleSelected(kirk);
    useSelectionStore.getState().clearSelected();

    expect(useSelectionStore.getState().selectedByUid).toEqual({});
  });

  it('removes the item when toggling the same uid again', () => {
    useSelectionStore.getState().toggleSelected(spock);
    useSelectionStore.getState().toggleSelected({
      ...spock,
      description: 'Updated description',
    });
    expect(
      useSelectionStore.getState().selectedByUid[spock.uid]
    ).toBeUndefined();
    expect(useSelectionStore.getState().selectedByUid).toEqual({});
  });

  it('does not mutate the previous selectedByUid object', () => {
    const before = useSelectionStore.getState().selectedByUid;

    useSelectionStore.getState().toggleSelected(spock);

    const after = useSelectionStore.getState().selectedByUid;
    expect(after).not.toBe(before);
  });

  it('stores multiple items independently', () => {
    useSelectionStore.getState().toggleSelected(spock);
    useSelectionStore.getState().toggleSelected(kirk);

    expect(useSelectionStore.getState().selectedByUid).toEqual({
      [spock.uid]: spock,
      [kirk.uid]: kirk,
    });
  });
});

describe('selection selectors', () => {
  beforeEach(() => {
    resetStore();
  });

  it('useSelectedCount returns 0 when empty', () => {
    const { result } = renderHook(() => useSelectedCount());
    expect(result.current).toBe(0);
  });

  it('useSelectedCount reflects number of selected items', () => {
    useSelectionStore.getState().toggleSelected(spock);
    useSelectionStore.getState().toggleSelected(kirk);

    const { result } = renderHook(() => useSelectedCount());
    expect(result.current).toBe(2);
  });

  it('useSelectedItems returns selected character list', () => {
    useSelectionStore.getState().toggleSelected(spock);
    useSelectionStore.getState().toggleSelected(kirk);

    const { result } = renderHook(() => useSelectedItems());
    expect(result.current).toEqual(expect.arrayContaining([spock, kirk]));
    expect(result.current).toHaveLength(2);
  });

  it('useIsSelected returns true only for selected uids', () => {
    useSelectionStore.getState().toggleSelected(spock);

    const { result: selected } = renderHook(() => useIsSelected(spock.uid));
    const { result: notSelected } = renderHook(() => useIsSelected(kirk.uid));

    expect(selected.current).toBe(true);
    expect(notSelected.current).toBe(false);
  });
});
