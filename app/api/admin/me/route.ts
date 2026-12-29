import { NextResponse } from 'next/server';
import { isAuthenticatedRequest } from '../../../../lib/adminAuth';

export const runtime = 'nodejs';
// Next 14 already treated this GET handler as dynamic because it reads cookies().
export const dynamic = 'force-dynamic';

export async function GET() {
    return NextResponse.json({ authenticated: await isAuthenticatedRequest() });
}
