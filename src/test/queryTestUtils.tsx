import { type ReactElement, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, renderHook, type RenderOptions } from '@testing-library/react';

export function createTestQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        staleTime: Infinity,
        gcTime: Infinity,
      },
    },
  });
}

interface WrapperProps {
  children: ReactNode;
}

export function createQueryWrapper(client?: QueryClient) {
  const queryClient = client ?? createTestQueryClient();

  function Wrapper({ children }: WrapperProps): ReactElement {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  }

  return { Wrapper, queryClient };
}

export function renderWithQuery(
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) {
  const { Wrapper, queryClient } = createQueryWrapper();

  return {
    queryClient,
    ...render(ui, { wrapper: Wrapper, ...options }),
  };
}

export function renderHookWithQuery<Result, Props>(
  hook: (props: Props) => Result,
  options?: {
    initialProps?: Props;
    client?: QueryClient;
  }
) {
  const { Wrapper, queryClient } = createQueryWrapper(options?.client);

  return {
    queryClient,
    ...renderHook(hook, {
      wrapper: Wrapper,
      initialProps: options?.initialProps,
    }),
  };
}
