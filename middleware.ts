import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Client-side AuthGuard is the primary protection mechanism for now.
export function middleware(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'],
};
