import { NextResponse } from 'next/server';
import { createSupabaseAdminClient } from '@/lib/supabase/server';

export async function GET(request: Request) {
  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json(
      { error: 'Supabase not configured (Local Demo Mode active)' },
      { status: 503 }
    );
  }

  const { searchParams } = new URL(request.url);
  const branchId = searchParams.get('branchId');
  const today = new Date().toISOString().slice(0, 10);

  let query = admin
    .from('tokens')
    .select('*')
    .eq('date', today)
    .order('priority', { ascending: false })
    .order('position_in_queue', { ascending: true });

  if (branchId) {
    query = query.eq('branch_id', branchId);
  }

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ tokens: data ?? [] });
}

export async function POST(request: Request) {
  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json(
      { error: 'Supabase not configured (Local Demo Mode active)' },
      { status: 503 }
    );
  }

  const body = (await request.json()) as {
    branchId?: string;
    serviceId?: string;
    customerId?: string;
    bookingType?: 'online' | 'walkin';
    notes?: string;
  };

  if (!body.branchId || !body.serviceId) {
    return NextResponse.json(
      { error: 'branchId and serviceId are required.' },
      { status: 400 }
    );
  }

  const today = new Date().toISOString().slice(0, 10);

  // Duplicate booking protection
  if (body.customerId) {
    const { data: existing } = await admin
      .from('tokens')
      .select('id, token_number')
      .eq('customer_id', body.customerId)
      .eq('service_id', body.serviceId)
      .eq('date', today)
      .not('status', 'in', '("completed","cancelled")')
      .limit(1);

    if (existing && existing.length > 0) {
      return NextResponse.json(
        {
          error: `You already have an active token (${existing[0].token_number}) for this service today.`,
        },
        { status: 409 }
      );
    }
  }

  // Count waiting & determine next sequence server-side
  const { data: branchTokens } = await admin
    .from('tokens')
    .select('token_number, status')
    .eq('branch_id', body.branchId)
    .eq('date', today);

  const count = (branchTokens ?? []).length;
  const waitingCount = (branchTokens ?? []).filter(
    (t) => t.status === 'waiting'
  ).length;
  const tokenNumber = `A-${String(count + 1).padStart(3, '0')}`;

  const { data: inserted, error } = await admin
    .from('tokens')
    .insert({
      token_number: tokenNumber,
      branch_id: body.branchId,
      service_id: body.serviceId,
      customer_id: body.customerId ?? null,
      booking_type: body.bookingType ?? 'online',
      status: 'waiting',
      priority: 0,
      position_in_queue: waitingCount + 1,
      estimated_wait_minutes: waitingCount * 10,
      notes: body.notes ?? null,
      date: today,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ token: inserted }, { status: 201 });
}
