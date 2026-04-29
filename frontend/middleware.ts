import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
    let response = NextResponse.next({
        request: {
            headers: request.headers,
        },
    })

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                get(name: string) {
                    return request.cookies.get(name)?.value
                },
                set(name: string, value: string, options: CookieOptions) {
                    // Force httpOnly for security as requested
                    const updatedOptions = { ...options, httpOnly: true };
                    request.cookies.set({
                        name,
                        value,
                        ...updatedOptions,
                    })
                    response = NextResponse.next({
                        request: {
                            headers: request.headers,
                        },
                    })
                    response.cookies.set({
                        name,
                        value,
                        ...updatedOptions,
                    })
                },
                remove(name: string, options: CookieOptions) {
                    const updatedOptions = { ...options, httpOnly: true };
                    request.cookies.set({
                        name,
                        value: '',
                        ...updatedOptions,
                    })
                    response = NextResponse.next({
                        request: {
                            headers: request.headers,
                        },
                    })
                    response.cookies.set({
                        name,
                        value: '',
                        ...updatedOptions,
                    })
                },
            },
        }
    )

    // Harden all existing Supabase cookies to be httpOnly
    // This catches cookies set by the client-side library during login
    request.cookies.getAll().forEach((cookie) => {
        if (cookie.name.includes('-auth-token') || cookie.name === 'sb-access-token') {
            response.cookies.set({
                ...cookie,
                httpOnly: true,
                secure: true,
                sameSite: 'lax',
            })
        }
    })

    // This verifies the user's identity by contacting Supabase Auth server
    const { data: { user }, error: userError } = await supabase.auth.getUser()
    
    // We still need the session for the access token to pass to the backend
    const { data: { session } } = await supabase.auth.getSession()

    // Ensure the access token is available in a dedicated httpOnly cookie for the backend
    if (session) {
        response.cookies.set({
            name: 'sb-access-token',
            value: session.access_token,
            httpOnly: true,
            secure: true,
            sameSite: 'lax',
            path: '/',
        })
    } else {
        // Clear it if no session
        response.cookies.delete('sb-access-token')
    }

    // --- Access Control Logic ---
    const url = request.nextUrl.clone()
    const isProtectedRoute = 
        url.pathname.startsWith('/dashboard') || 
        url.pathname.startsWith('/settings') || 
        url.pathname.startsWith('/contracts') || 
        url.pathname.startsWith('/projects')

    if (isProtectedRoute) {
        if (!user) {
            // Level 1: Not logged in
            url.searchParams.set('reason', 'no_user')
            url.pathname = '/auth'
            return NextResponse.redirect(url)
        }

        // Level 2: Logged in, check membership
        const { data: membership, error: membershipError } = await supabase
            .from('organization_members')
            .select('organization_id')
            .eq('user_id', user.id)
            .single()

        if (!membership) {
            // Check for pending invitation/request
            const { data: invitation } = await supabase
                .from('invitations')
                .select('status')
                .eq('email', user.email)
                .eq('status', 'pending')
                .single()

            if (invitation) {
                // Level 3: Pending Approval
                if (url.pathname !== '/waiting') {
                    url.searchParams.set('reason', 'pending_invitation')
                    url.pathname = '/waiting'
                    return NextResponse.redirect(url)
                }
            } else {
                // Level 4: No membership, no pending request -> Onboarding
                if (url.pathname !== '/form') {
                    url.searchParams.set('reason', 'no_membership')
                    // Add more info if there was a specific error
                    if (membershipError) url.searchParams.set('error', membershipError.code)
                    url.pathname = '/form'
                    return NextResponse.redirect(url)
                }
            }
        }
    }

    // Redirect logged in users away from auth to their appropriate landing page
    if (user && url.pathname.startsWith('/auth')) {
        // We'll let the next pass of middleware decide if they go to /form or /dashboard
        // but for now we push them into the protected zone
        url.pathname = '/dashboard3' 
        return NextResponse.redirect(url)
    }

    return response
}

export const config = {
    matcher: [
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
}

