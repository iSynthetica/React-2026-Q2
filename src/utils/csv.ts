import { type CharacterListItem } from '../types';

const CSV_HEADER = 'name,description,detailsUrl,uid\n';

export function buildDetailsUrl(uid: string): string {
  const { origin, pathname } = window.location;
  return `${origin}${pathname}?details=${encodeURIComponent(uid)}`;
}

function escapeCsvField(value: string): string {
  if (/[",\r\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }

  return value;
}

export function toCsv(items: CharacterListItem[]): string {
  const rows = items.map((item) => {
    const detailsUrl = buildDetailsUrl(item.uid);

    return [
      escapeCsvField(item.name),
      escapeCsvField(item.description),
      escapeCsvField(detailsUrl),
      escapeCsvField(item.uid),
    ].join(',');
  });

  return CSV_HEADER + rows.join('\n');
}
