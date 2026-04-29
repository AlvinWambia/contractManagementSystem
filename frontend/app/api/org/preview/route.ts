import { createClient } from '@/lib/supabaseServer';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const supabase = await createClient();
        const { data: { user } } = await supabase.auth.getUser();
        const { data: { session } } = await supabase.auth.getSession();

        if (!user || !session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const formData = await request.json();

        // Map frontend field names to backend schema names with fallbacks for draft
        const backendPayload = {
            orgStructure: formData.orgStructure || 'soleProprietorship',
            companyName: formData.companyName || 'Pending Company Name',
            registrationNumber: formData.registrationNumber || '',
            officialEmail: formData.officialEmail || 'pending@example.com',
            industry: formData.industry || 'Pending Industry',
            jurisdiction: formData.companyCountry || 'Pending Jurisdiction', // companyCountry -> jurisdiction
            companyAddress: formData.companyAddress || 'Pending Address',
            postalCode: formData.postalCode || 'Pending Postal Code',
            yearOfEstablishment: parseInt(formData.yearOfEstablishment, 10) || new Date().getFullYear(), // Fallback to current year
            companyLogo: formData.companyLogo || '',
            companyDescription: formData.companyDescription || '',
            companyWebsite: formData.companyWebsite || '',
            defaultLanguage: formData.defaultLanguage || "English",
            defaultDateFormat: formData.defaultDateFormat || "DD/MM/YYYY",
            adminName: formData.adminName || "N/A"
        };

        const backendUrl = process.env.BACKEND_URL || 'http://localhost:8000';
        
        const response = await fetch(`${backendUrl}/preview-organization/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Cookie': `sb-access-token=${session.access_token}`
            },
            body: JSON.stringify(backendPayload)
        });

        if (!response.ok) {
            const errorData = await response.json();
            return NextResponse.json({ error: errorData.detail || 'Failed to generate preview' }, { status: response.status });
        }

        const pdfBlob = await response.blob();
        
        return new NextResponse(pdfBlob, {
            status: 200,
            headers: {
                'Content-Type': 'application/pdf',
                'Content-Disposition': 'attachment; filename=draft-organization-registration.pdf'
            }
        });

    } catch (error: any) {
        console.error('Preview Error:', error);
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
