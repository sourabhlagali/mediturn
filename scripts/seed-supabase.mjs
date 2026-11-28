import fs from 'node:fs';
import { createClient } from '@supabase/supabase-js';

const env = Object.fromEntries(
  fs
    .readFileSync('.env.local', 'utf8')
    .trim()
    .split('\n')
    .filter(Boolean)
    .map((l) => l.split('='))
);

const sb = createClient(
  env.NEXT_PUBLIC_SUPABASE_URL,
  env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false, autoRefreshToken: false } }
);

const ORGS = [
  {
    id: '11111111-1111-4111-8111-111111111101',
    name: 'MediTurn City Hospital',
    slug: 'mediturn-city-hospital',
    type: 'hospital',
    description: 'Multi-specialty hospital with 24/7 emergency care and OPD services',
    contact_email: 'admin@mediturn-city.demo',
    contact_phone: '+91 80 1234 5678',
    status: 'approved',
  },
  {
    id: '11111111-1111-4111-8111-111111111102',
    name: 'Bharat State Bank — MG Road Branch',
    slug: 'bharat-state-bank-mg',
    type: 'bank',
    description: 'Full-service banking branch with account services, loans, and forex',
    contact_email: 'admin@bsb-mg.demo',
    contact_phone: '+91 80 2345 6789',
    status: 'approved',
  },
  {
    id: '11111111-1111-4111-8111-111111111103',
    name: 'District Collector Office — Bangalore Urban',
    slug: 'dc-office-blr',
    type: 'government',
    description: 'Government services including certificates, licenses, and citizen services',
    contact_email: 'admin@dc-blr.demo',
    contact_phone: '+91 80 3456 7890',
    status: 'approved',
  },
];

const BRANCHES = [
  {
    id: '22222222-2222-4222-8222-222222222201',
    org_id: ORGS[0].id,
    name: 'OPD Block — Ground Floor',
    address: '14, Hospital Road',
    city: 'Bengaluru',
    state: 'Karnataka',
    is_active: true,
  },
  {
    id: '22222222-2222-4222-8222-222222222202',
    org_id: ORGS[0].id,
    name: 'Diagnostics & Laboratory',
    address: '14, Hospital Road',
    city: 'Bengaluru',
    state: 'Karnataka',
    is_active: true,
  },
  {
    id: '22222222-2222-4222-8222-222222222203',
    org_id: ORGS[1].id,
    name: 'MG Road Main Branch',
    address: '56, MG Road',
    city: 'Bengaluru',
    state: 'Karnataka',
    is_active: true,
  },
  {
    id: '22222222-2222-4222-8222-222222222204',
    org_id: ORGS[2].id,
    name: 'Main Office',
    address: 'DC Office Complex, Cubbon Park',
    city: 'Bengaluru',
    state: 'Karnataka',
    is_active: true,
  },
];

const SERVICES = [
  { id: '33333333-3333-4333-8333-333333333301', branch_id: BRANCHES[0].id, name: 'General Medicine', department: 'OPD', avg_service_time_minutes: 10, is_emergency_priority: false, sort_order: 1 },
  { id: '33333333-3333-4333-8333-333333333302', branch_id: BRANCHES[0].id, name: 'Cardiology', department: 'OPD', avg_service_time_minutes: 15, is_emergency_priority: false, sort_order: 2 },
  { id: '33333333-3333-4333-8333-333333333303', branch_id: BRANCHES[0].id, name: 'Emergency / Triage', department: 'Emergency', avg_service_time_minutes: 5, is_emergency_priority: true, sort_order: 0 },
  { id: '33333333-3333-4333-8333-333333333304', branch_id: BRANCHES[0].id, name: 'Pharmacy', department: 'Pharmacy', avg_service_time_minutes: 7, is_emergency_priority: false, sort_order: 3 },
  { id: '33333333-3333-4333-8333-333333333305', branch_id: BRANCHES[1].id, name: 'Blood Test / CBC', department: 'Diagnostics', avg_service_time_minutes: 8, is_emergency_priority: false, sort_order: 1 },
  { id: '33333333-3333-4333-8333-333333333306', branch_id: BRANCHES[2].id, name: 'Account Services', department: 'Retail Banking', avg_service_time_minutes: 12, is_emergency_priority: false, sort_order: 1 },
  { id: '33333333-3333-4333-8333-333333333307', branch_id: BRANCHES[3].id, name: 'Certificate Services', department: 'Revenue', avg_service_time_minutes: 15, is_emergency_priority: false, sort_order: 1 },
];

const COUNTERS = [
  { id: '44444444-4444-4444-8444-444444444401', branch_id: BRANCHES[0].id, name: 'Counter 1 — General', service_ids: [SERVICES[0].id, SERVICES[3].id], status: 'open' },
  { id: '44444444-4444-4444-8444-444444444402', branch_id: BRANCHES[0].id, name: 'Counter 2 — Cardiology', service_ids: [SERVICES[1].id], status: 'open' },
  { id: '44444444-4444-4444-8444-444444444403', branch_id: BRANCHES[0].id, name: 'Counter 3 — Emergency', service_ids: [SERVICES[2].id], status: 'open' },
];

async function run() {
  for (const [table, rows] of [
    ['organizations', ORGS],
    ['branches', BRANCHES],
    ['services', SERVICES],
    ['counters', COUNTERS],
  ]) {
    const { error } = await sb.from(table).upsert(rows, { onConflict: 'id' });
    if (error) throw new Error(`${table}: ${error.message}`);
    console.log(`Seeded ${table}: ${rows.length} rows`);
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
