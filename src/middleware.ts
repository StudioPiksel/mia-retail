import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Match all public routes except admin, api, and static files
  matcher: ['/((?!admin|api|_next/static|_next/image|favicon|assets|.*\\..*).*)'],
};
