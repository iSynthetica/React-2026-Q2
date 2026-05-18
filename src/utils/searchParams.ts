export const PAGE_PARAM = 'page';
export const DETAILS_PARAM = 'details';

export function getPageFromSearchParams(searchParams: URLSearchParams): number {
  const raw = searchParams.get(PAGE_PARAM);
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed < 1) {
    return 1;
  }
  return Math.floor(parsed);
}

export function getDetailsIdFromSearchParams(
  searchParams: URLSearchParams
): string | null {
  const id = searchParams.get(DETAILS_PARAM);
  const trimmed = id?.trim();
  return trimmed ? trimmed : null;
}

export function pageToApi(page: number): number {
  return Math.max(0, page - 1);
}

export function apiToPage(apiPage: number): number {
  return apiPage + 1;
}

export function setPageInSearchParams(
  prev: URLSearchParams,
  page: number,
  options?: { clearDetails?: boolean }
): URLSearchParams {
  const next = new URLSearchParams(prev);
  next.set(PAGE_PARAM, String(page));
  if (options?.clearDetails) {
    next.delete(DETAILS_PARAM);
  }
  return next;
}

export function setDetailsInSearchParams(
  prev: URLSearchParams,
  detailsId: string
): URLSearchParams {
  const next = new URLSearchParams(prev);
  next.set(DETAILS_PARAM, detailsId);
  return next;
}

export function clearDetailsInSearchParams(
  prev: URLSearchParams
): URLSearchParams {
  const next = new URLSearchParams(prev);
  next.delete(DETAILS_PARAM);
  return next;
}
