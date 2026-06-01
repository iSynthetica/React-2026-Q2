export const queryKeys = {
  characters: (searchTerm: string, page: number) =>
    ['characters', { searchTerm, page }] as const,

  character: (uid: string) => ['character', uid] as const,
};
