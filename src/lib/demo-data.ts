// MediTurn Demo Data - Clearly labeled synthetic data for hackathon demonstration
// THIS IS NOT REAL PATIENT OR ORGANIZATION DATA

import type { Profile, Organization, Branch, Service, Counter, Token } from '@/types/queue';

export const IS_DEMO_MODE = !process.env.NEXT_PUBLIC_SUPABASE_URL || 
  process.env.NEXT_PUBLIC_SUPABASE_URL === 'your-supabase-url';

// Demo Accounts
export const DEMO_ACCOUNTS: Profile[] = [
  {
    id: 'demo-customer-001',
    full_name: 'Rajesh Kumar',
    email: 'patient@demo.mediturn.app',
    phone: '+91 98765 43210',
    role: 'customer',
    preferred_language: 'en',
    preferred_theme: 'system',
    created_at: new Date().toISOString(),
  },
  {
    id: 'demo-staff-001',
    full_name: 'Dr. Sarah Jenkins',
    email: 'staff@demo.mediturn.app',
    phone: '+91 98765 43211',
    role: 'staff',
    preferred_language: 'en',
    preferred_theme: 'system',
    created_at: new Date().toISOString(),
  },
  {
    id: 'demo-admin-001',
    full_name: 'Priya Sharma',
    email: 'admin@demo.mediturn.app',
    phone: '+91 98765 43212',
    role: 'org_admin',
    preferred_language: 'en',
    preferred_theme: 'system',
    created_at: new Date().toISOString(),
  },
  {
    id: 'demo-superadmin-001',
    full_name: 'System Administrator',
    email: 'superadmin@demo.mediturn.app',
    phone: '+91 98765 43213',
    role: 'super_admin',
    preferred_language: 'en',
    preferred_theme: 'system',
    created_at: new Date().toISOString(),
  },
];

export const DEMO_PASSWORD = 'demo1234';

// Demo Organizations
export const DEMO_ORGS: Organization[] = [
  {
    id: 'org-hospital-001',
    name: 'MediTurn City Hospital',
    slug: 'mediturn-city-hospital',
    type: 'hospital',
    description: 'Multi-specialty hospital with 24/7 emergency care and OPD services',
    logo_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSM_ZbKlxxR8Wy-6wvT4bGGDWQoKyJV6zWlEMpmPdFKRkO2Mlflo9i-EO307EPG-6_RNmWbw_iJURcWha0WBqea2wjZbKiNu8Q962sSwSC2IjLsRhSP1ygUEoH-tLGDyDAMwJ-0psjk_sIT5emLzNvbjNDhixucuAjF_f9ac38uYuK7xmJh_hYcKdGaaFBeTpreX6jqSLa1LSEmUYW9y4a-IBOcdvQWHoNo0xCnupPKP9qiMVgcCrJWQ',
    contact_email: 'admin@mediturn-city.demo',
    contact_phone: '+91 80 1234 5678',
    status: 'approved',
    settings: {
      operating_hours: {
        mon: { open: '08:00', close: '20:00' },
        tue: { open: '08:00', close: '20:00' },
        wed: { open: '08:00', close: '20:00' },
        thu: { open: '08:00', close: '20:00' },
        fri: { open: '08:00', close: '20:00' },
        sat: { open: '09:00', close: '17:00' },
        sun: { open: '10:00', close: '14:00' },
      },
      allow_online_booking: true,
      token_prefix: 'A',
    },
    created_at: new Date().toISOString(),
  },
  {
    id: 'org-bank-001',
    name: 'Bharat State Bank — MG Road Branch',
    slug: 'bharat-state-bank-mg',
    type: 'bank',
    description: 'Full-service banking branch with account services, loans, and forex',
    logo_url: '',
    contact_email: 'admin@bsb-mg.demo',
    contact_phone: '+91 80 2345 6789',
    status: 'approved',
    settings: {
      operating_hours: {
        mon: { open: '10:00', close: '16:00' },
        tue: { open: '10:00', close: '16:00' },
        wed: { open: '10:00', close: '16:00' },
        thu: { open: '10:00', close: '16:00' },
        fri: { open: '10:00', close: '16:00' },
        sat: { open: '10:00', close: '14:00' },
        sun: { open: '10:00', close: '14:00', closed: true },
      },
      allow_online_booking: true,
      token_prefix: 'B',
    },
    created_at: new Date().toISOString(),
  },
  {
    id: 'org-govt-001',
    name: 'District Collector Office — Bangalore Urban',
    slug: 'dc-office-blr',
    type: 'government',
    description: 'Government services including certificates, licenses, and citizen services',
    logo_url: '',
    contact_email: 'admin@dc-blr.demo',
    contact_phone: '+91 80 3456 7890',
    status: 'approved',
    settings: {
      operating_hours: {
        mon: { open: '10:00', close: '17:00' },
        tue: { open: '10:00', close: '17:00' },
        wed: { open: '10:00', close: '17:00' },
        thu: { open: '10:00', close: '17:00' },
        fri: { open: '10:00', close: '17:00' },
        sat: { open: '10:00', close: '14:00', closed: true },
        sun: { open: '10:00', close: '17:00', closed: true },
      },
      allow_online_booking: true,
      token_prefix: 'G',
    },
    created_at: new Date().toISOString(),
  },
];

// Demo Branches
export const DEMO_BRANCHES: Branch[] = [
  {
    id: 'branch-hosp-opd',
    org_id: 'org-hospital-001',
    name: 'OPD Block — Ground Floor',
    address: '14, Hospital Road',
    city: 'Bengaluru',
    state: 'Karnataka',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'branch-hosp-lab',
    org_id: 'org-hospital-001',
    name: 'Diagnostics & Laboratory',
    address: '14, Hospital Road',
    city: 'Bengaluru',
    state: 'Karnataka',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'branch-bank-mg',
    org_id: 'org-bank-001',
    name: 'MG Road Main Branch',
    address: '56, MG Road',
    city: 'Bengaluru',
    state: 'Karnataka',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'branch-govt-main',
    org_id: 'org-govt-001',
    name: 'Main Office',
    address: 'DC Office Complex, Cubbon Park',
    city: 'Bengaluru',
    state: 'Karnataka',
    is_active: true,
    created_at: new Date().toISOString(),
  },
];

// Demo Services
export const DEMO_SERVICES: Service[] = [
  // Hospital - OPD
  { id: 'svc-general-medicine', branch_id: 'branch-hosp-opd', name: 'General Medicine', department: 'OPD', description: 'Routine consultations and minor ailments', avg_service_time_minutes: 10, is_active: true, is_emergency_priority: false, sort_order: 1 },
  { id: 'svc-cardiology', branch_id: 'branch-hosp-opd', name: 'Cardiology', department: 'OPD', description: 'Heart and cardiovascular consultations', avg_service_time_minutes: 15, is_active: true, is_emergency_priority: false, sort_order: 2 },
  { id: 'svc-emergency', branch_id: 'branch-hosp-opd', name: 'Emergency / Triage', department: 'Emergency', description: 'Urgent care — Emergency cases get priority', avg_service_time_minutes: 5, is_active: true, is_emergency_priority: true, sort_order: 0 },
  { id: 'svc-pharmacy', branch_id: 'branch-hosp-opd', name: 'Pharmacy', department: 'Pharmacy', description: 'Medicine dispensing and prescription collection', avg_service_time_minutes: 7, is_active: true, is_emergency_priority: false, sort_order: 3 },
  // Hospital - Lab
  { id: 'svc-blood-test', branch_id: 'branch-hosp-lab', name: 'Blood Test / CBC', department: 'Diagnostics', description: 'Complete blood count and basic metabolic panel', avg_service_time_minutes: 8, is_active: true, is_emergency_priority: false, sort_order: 1 },
  { id: 'svc-xray', branch_id: 'branch-hosp-lab', name: 'X-Ray / Radiology', department: 'Radiology', description: 'Digital X-Ray and radiology services', avg_service_time_minutes: 12, is_active: true, is_emergency_priority: false, sort_order: 2 },
  // Bank
  { id: 'svc-account', branch_id: 'branch-bank-mg', name: 'Account Services', department: 'Retail Banking', description: 'Account opening, statements, KYC updates', avg_service_time_minutes: 12, is_active: true, is_emergency_priority: false, sort_order: 1 },
  { id: 'svc-loan', branch_id: 'branch-bank-mg', name: 'Loan & Credit', department: 'Loans', description: 'Personal, home, and business loan inquiries', avg_service_time_minutes: 20, is_active: true, is_emergency_priority: false, sort_order: 2 },
  { id: 'svc-forex', branch_id: 'branch-bank-mg', name: 'Foreign Exchange', department: 'Forex', description: 'Currency exchange and international transfers', avg_service_time_minutes: 15, is_active: true, is_emergency_priority: false, sort_order: 3 },
  // Govt
  { id: 'svc-certificate', branch_id: 'branch-govt-main', name: 'Certificate Services', department: 'Revenue', description: 'Income, caste, residence certificates', avg_service_time_minutes: 15, is_active: true, is_emergency_priority: false, sort_order: 1 },
  { id: 'svc-license', branch_id: 'branch-govt-main', name: 'Trade License', department: 'Commerce', description: 'New and renewal of trade licenses', avg_service_time_minutes: 20, is_active: true, is_emergency_priority: false, sort_order: 2 },
];

// Demo Counters
export const DEMO_COUNTERS: Counter[] = [
  { id: 'counter-1', branch_id: 'branch-hosp-opd', name: 'Counter 1 — General', service_ids: ['svc-general-medicine', 'svc-pharmacy'], is_active: true, status: 'open', staff_name: 'Dr. Sarah Jenkins' },
  { id: 'counter-2', branch_id: 'branch-hosp-opd', name: 'Counter 2 — Cardiology', service_ids: ['svc-cardiology'], is_active: true, status: 'open', staff_name: 'Dr. Amit Patel' },
  { id: 'counter-3', branch_id: 'branch-hosp-opd', name: 'Counter 3 — Emergency', service_ids: ['svc-emergency'], is_active: true, status: 'open', staff_name: 'Nurse Deepa' },
  { id: 'counter-4', branch_id: 'branch-hosp-lab', name: 'Lab Counter 1', service_ids: ['svc-blood-test', 'svc-xray'], is_active: true, status: 'open', staff_name: 'Lab Tech Suresh' },
  { id: 'counter-5', branch_id: 'branch-bank-mg', name: 'Token 1 — General', service_ids: ['svc-account', 'svc-forex'], is_active: true, status: 'open', staff_name: 'Meena Reddy' },
  { id: 'counter-6', branch_id: 'branch-bank-mg', name: 'Token 2 — Loans', service_ids: ['svc-loan'], is_active: true, status: 'open', staff_name: 'Ravi Krishnan' },
  { id: 'counter-7', branch_id: 'branch-govt-main', name: 'Window 1', service_ids: ['svc-certificate', 'svc-license'], is_active: true, status: 'open', staff_name: 'Clerk Mahesh' },
];

// Generate initial seed tokens
export function generateSeedTokens(): Token[] {
  const today = new Date().toISOString().slice(0, 10);
  const now = new Date();
  
  const makeTime = (minutesAgo: number) => {
    const d = new Date(now.getTime() - minutesAgo * 60000);
    return d.toISOString();
  };

  return [
    // Completed tokens (before the customer)
    { id: 'tk-001', token_number: 'A-021', branch_id: 'branch-hosp-opd', service_id: 'svc-general-medicine', customer_id: undefined, counter_id: 'counter-1', booking_type: 'walkin', status: 'completed', priority: 0, position_in_queue: 21, estimated_wait_minutes: 0, serving_at: makeTime(45), completed_at: makeTime(35), date: today, created_at: makeTime(80) },
    { id: 'tk-002', token_number: 'A-022', branch_id: 'branch-hosp-opd', service_id: 'svc-general-medicine', customer_id: undefined, counter_id: 'counter-1', booking_type: 'walkin', status: 'completed', priority: 0, position_in_queue: 22, estimated_wait_minutes: 0, serving_at: makeTime(32), completed_at: makeTime(20), date: today, created_at: makeTime(65) },
    { id: 'tk-003', token_number: 'A-023', branch_id: 'branch-hosp-opd', service_id: 'svc-general-medicine', customer_id: undefined, counter_id: 'counter-1', booking_type: 'online', status: 'serving', priority: 0, position_in_queue: 23, estimated_wait_minutes: 10, called_at: makeTime(12), serving_at: makeTime(8), date: today, created_at: makeTime(50) },
    // Customer's token
    { id: 'tk-customer-current', token_number: 'A-024', branch_id: 'branch-hosp-opd', service_id: 'svc-general-medicine', customer_id: 'demo-customer-001', counter_id: undefined, booking_type: 'online', status: 'waiting', priority: 0, position_in_queue: 24, estimated_wait_minutes: 12, date: today, created_at: makeTime(5), service_name: 'General Medicine', branch_name: 'OPD Block — Ground Floor', org_name: 'MediTurn City Hospital' },
    // Tokens ahead of customer
    { id: 'tk-005', token_number: 'A-025', branch_id: 'branch-hosp-opd', service_id: 'svc-general-medicine', customer_id: undefined, booking_type: 'walkin', status: 'waiting', priority: 0, position_in_queue: 25, estimated_wait_minutes: 22, date: today, created_at: makeTime(3) },
    { id: 'tk-006', token_number: 'A-026', branch_id: 'branch-hosp-opd', service_id: 'svc-general-medicine', customer_id: undefined, booking_type: 'walkin', status: 'waiting', priority: 0, position_in_queue: 26, estimated_wait_minutes: 32, date: today, created_at: makeTime(2) },
    { id: 'tk-007', token_number: 'A-027', branch_id: 'branch-hosp-opd', service_id: 'svc-general-medicine', customer_id: undefined, booking_type: 'walkin', status: 'waiting', priority: 0, position_in_queue: 27, estimated_wait_minutes: 42, date: today, created_at: makeTime(1) },
    // Bank tokens
    { id: 'tk-bank-001', token_number: 'B-012', branch_id: 'branch-bank-mg', service_id: 'svc-account', customer_id: undefined, booking_type: 'walkin', status: 'serving', priority: 0, position_in_queue: 12, estimated_wait_minutes: 0, called_at: makeTime(8), serving_at: makeTime(5), date: today, created_at: makeTime(30) },
    { id: 'tk-bank-002', token_number: 'B-013', branch_id: 'branch-bank-mg', service_id: 'svc-account', customer_id: undefined, booking_type: 'walkin', status: 'waiting', priority: 0, position_in_queue: 13, estimated_wait_minutes: 15, date: today, created_at: makeTime(15) },
  ];
}

// Get branch name for display
export function getBranchName(branchId: string): string {
  return DEMO_BRANCHES.find(b => b.id === branchId)?.name ?? branchId;
}

// Get org for a branch
export function getOrgForBranch(branchId: string): Organization | undefined {
  const branch = DEMO_BRANCHES.find(b => b.id === branchId);
  if (!branch) return undefined;
  return DEMO_ORGS.find(o => o.id === branch.org_id);
}

// Get branches for org
export function getBranchesForOrg(orgId: string): Branch[] {
  return DEMO_BRANCHES.filter(b => b.org_id === orgId);
}

// Get services for branch
export function getServicesForBranch(branchId: string): Service[] {
  return DEMO_SERVICES.filter(s => s.branch_id === branchId && s.is_active);
}

// Get counters for branch
export function getCountersForBranch(branchId: string): Counter[] {
  return DEMO_COUNTERS.filter(c => c.branch_id === branchId && c.is_active);
}
