import { NextResponse } from 'next/server';
import { createSupabaseAdminClient } from '@/lib/supabase/server';
import { isValidTransition, type TokenStatus } from '@/types/queue';

export async function PATCH(request: Request) {
  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json(
      { error: 'Supabase not configured (Local Demo Mode active)' },
      { status: 503 }
    );
  }

  const body = (await request.json()) as {
    tokenId?: string;
    nextStatus?: TokenStatus;
    counterId?: string;
  };

  if (!body.tokenId || !body.nextStatus) {
    return NextResponse.json(
      { error: 'tokenId and nextStatus are required.' },
      { status: 400 }
    );
  }

  const { data: existing, error: fetchErr } = await admin
    .from('tokens')
    .select('*')
    .eq('id', body.tokenId)
    .single();

  if (fetchErr || !existing) {
    return NextResponse.json({ error: 'Token not found.' }, { status: 404 });
  }

  if (!isValidTransition(existing.status as TokenStatus, body.nextStatus)) {
    return NextResponse.json(
      {
        error: `Invalid transition from ${existing.status} to ${body.nextStatus}`,
      },
      { status: 400 }
    );
  }

  const now = new Date().toISOString();
  const patch: Record<string, unknown> = { status: body.nextStatus };
  if (body.counterId) patch.counter_id = body.counterId;
  if (body.nextStatus === 'called') patch.called_at = now;
  if (body.nextStatus === 'serving') patch.serving_at = now;
  if (body.nextStatus === 'completed') patch.completed_at = now;
  if (body.nextStatus === 'cancelled') patch.cancelled_at = now;

  const { data: updated, error: updateErr } = await admin
    .from('tokens')
    .update(patch)
    .eq('id', body.tokenId)
    .select()
    .single();

  if (updateErr) {
    return NextResponse.json({ error: updateErr.message }, { status: 500 });
  }

  return NextResponse.json({ token: updated });
}
