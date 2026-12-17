import { NextResponse } from 'next/server';
// Admin bloqueado até existir autenticação real, independentemente de ENABLE_ADMIN.
export function middleware() { return new NextResponse('Não encontrado', { status: 404 }); }
export const config = { matcher: ['/admin/:path*', '/api/admin/:path*'] };
