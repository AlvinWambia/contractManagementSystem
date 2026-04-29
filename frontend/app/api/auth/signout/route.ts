import { createClient } from '@/lib/supabaseServer';
import { NextResponse } from 'next/server';

export async function POST() {
    const supabase = await createClient();
    
    // Sign out from Supabase (clears session on their side)
    await supabase.auth.signOut();

    // The middleware handles cookie deletion when it sees a null session,
    // but we can also explicitly clear them here for immediate effect.
    const response = NextResponse.json({ success: true });
    
    // Manually expire the cookies
    response.cookies.set('sb-access-token', '', { expires: new Date(0), path: '/' });
    
    return response;
}
