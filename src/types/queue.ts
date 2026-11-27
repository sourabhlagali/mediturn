// MediTurn Queue Types

export type UserRole = 'customer' | 'org_admin' | 'staff' | 'super_admin';

export type OrgType = 'hospital' | 'bank' | 'government' | 'temple' | 'other';

export type TokenStatus =
  | 'waiting'
  | 'called'
  | 'serving'
  | 'completed'
  | 'cancelled'
  | 'skipped'
  | 'no_show';

export type BookingType = 'online' | 'walkin';

export type CounterStatus = 'open' | 'paused' | 'closed';

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatar_url?: string;
  preferred_language: string;
  preferred_theme: 'light' | 'dark' | 'system';
  created_at: string;
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  type: OrgType;
  description?: string;
  logo_url?: string;
  contact_email?: string;
  contact_phone?: string;
  status: 'pending' | 'approved' | 'suspended' | 'rejected';
  settings: OrgSettings;
  created_at: string;
}

export interface OrgSettings {
  operating_hours?: Record<string, { open: string; close: string; closed?: boolean }>;
  token_prefix?: string;
  max_daily_tokens?: number;
  allow_online_booking?: boolean;
  require_registration?: boolean;
}

export interface Branch {
  id: string;
  org_id: string;
  name: string;
  address?: string;
  city?: string;
  state?: string;
  is_active: boolean;
  created_at: string;
}

export interface Service {
  id: string;
  branch_id: string;
  name: string;
  department?: string;
  description?: string;
  avg_service_time_minutes: number;
  max_daily_tokens?: number;
  is_active: boolean;
  is_emergency_priority: boolean;
  sort_order: number;
}

export interface Counter {
  id: string;
  branch_id: string;
  name: string;
  service_ids: string[];
  is_active: boolean;
  status: CounterStatus;
  current_token_id?: string;
  staff_name?: string;
}

export interface Token {
  id: string;
  token_number: string;
  branch_id: string;
  service_id: string;
  customer_id?: string;
  counter_id?: string;
  booking_type: BookingType;
  status: TokenStatus;
  priority: number;
  position_in_queue: number;
  estimated_wait_minutes?: number;
  called_at?: string;
  serving_at?: string;
  completed_at?: string;
  cancelled_at?: string;
  notes?: string;
  date: string;
  created_at: string;
  // Joined fields for display
  service_name?: string;
  branch_name?: string;
  org_name?: string;
  counter_name?: string;
  customer_name?: string;
}

export interface QueueEvent {
  id: string;
  token_id: string;
  event_type: string;
  actor_id?: string;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  body: string;
  type: string;
  is_read: boolean;
  metadata: Record<string, unknown>;
  created_at: string;
}

// Valid status transitions
export const VALID_TRANSITIONS: Record<TokenStatus, TokenStatus[]> = {
  waiting: ['called', 'cancelled', 'skipped'],
  called: ['serving', 'no_show', 'cancelled'],
  serving: ['completed', 'cancelled'],
  skipped: ['called', 'cancelled'],
  no_show: ['called', 'cancelled'],
  completed: [],
  cancelled: [],
};

export function isValidTransition(from: TokenStatus, to: TokenStatus): boolean {
  return VALID_TRANSITIONS[from]?.includes(to) ?? false;
}
