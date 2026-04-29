import { createClient } from '@/lib/supabaseServer';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { password } = await request.json();
        
        if (!password) {
            return NextResponse.json({ error: 'Password is required' }, { status: 400 });
        }

        const supabase = await createClient();
        
        // This will use the httpOnly session cookies to authenticate the update
        const { error } = await supabase.auth.updateUser({ password });

        if (error) {
            return NextResponse.json({ error: error.message }, { status: error.status || 400 });
        }

        return NextResponse.json({ success: true });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
