// import { NextRequest, NextResponse } from 'next/server'

// export function middleware(request) {
//   const token = request.cookies.get('token')?.value // Adjust 'token' to match your actual cookie key

//   const { pathname } = request.nextUrl

//   if (pathname === '/') {
//     if (token) {
//       return NextResponse.redirect(new URL('/en/dashboards/crm', request.url))
//     } else {
//       return NextResponse.redirect(new URL('/en/login', request.url))
//     }
//   }

//   return NextResponse.next()
// }

// export const config = {
//   matcher: ['/'] // Only run on root path



// }



// middleware.ts (or middleware.js if you're using JS)
import { NextResponse } from 'next/server'

export function middleware(request) {
  const token = request.cookies.get('token')?.value

  const { pathname, origin } = request.nextUrl

  if (pathname === '/') {
    if (token) {
      return NextResponse.redirect(`${origin}/en/dashboards/crm`)
    } else {
      return NextResponse.redirect(`${origin}/en/login`)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/', '/en']
}
