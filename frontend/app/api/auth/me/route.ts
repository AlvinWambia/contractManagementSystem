import { createClient } from '@/lib/supabaseServer';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const supabase = await createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
        }

        // Fetch profile
        const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single();

        // Fetch membership and organization
        const { data: membership } = await supabase
            .from('organization_members')
            .select('organization_id, role')
            .eq('user_id', user.id)
            .single();

        let organization = null;
        if (membership) {
            const { data: orgData } = await supabase
                .from('organizations')
                .select('*')
                .eq('id', membership.organization_id)
                .single();
            organization = { ...orgData, role: membership.role };
        }

        return NextResponse.json({
            user: {
                email: user.email,
                full_name: user.user_metadata?.full_name || profile?.full_name || "Unknown User",
                ...profile
            },
            organization
        });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
