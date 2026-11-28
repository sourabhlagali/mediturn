import { NextResponse } from 'next/server';
import {
  createSupabaseAdminClient,
  isSupabaseConfigured,
} from '@/lib/supabase/server';

export async function GET() {
  const configured = isSupabaseConfigured();
  const admin = createSupabaseAdminClient();

  if (!configured || !admin) {
    return NextResponse.json({
      status: 'ok',
      mode: 'local_demo',
      supabaseConfigured: false,
      schemaReady: false,
    });
  }

  const { error } = await admin
    .from('organizations')
    .select('id')
    .limit(1);

  return NextResponse.json({
    status: 'ok',
    mode: error ? 'supabase_pending_migration' : 'supabase_connected',
    supabaseConfigured: true,
    schemaReady: !error,
    schemaError: error ? error.message : null,
  });
}
