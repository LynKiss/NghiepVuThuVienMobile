import { NextResponse } from 'next/server';

export function middleware(req) {
    const token = req.cookies.get('token'); // 🔹 Lấy token từ cookies
    const { pathname, origin, searchParams } = req.nextUrl;

    // Nếu chưa đăng nhập và không phải trang login → chuyển hướng về login
    if (!token && pathname !== '/auth/login') {
        const loginUrl = new URL('/auth/login', origin);
        loginUrl.searchParams.set('callbackUrl', pathname + searchParams.toString());
        return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)']
};
