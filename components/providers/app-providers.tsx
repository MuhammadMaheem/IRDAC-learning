import { AuthSessionBootstrap } from './auth-session-bootstrap';
import { QueryProvider } from './query-provider';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <AuthSessionBootstrap />
      {children}
    </QueryProvider>
  );
}
