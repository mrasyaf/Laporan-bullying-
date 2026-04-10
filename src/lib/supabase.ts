import { createClient } from '@supabase/supabase-js';

// @ts-ignore
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
// @ts-ignore
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type UserRole = 'admin' | 'guru_bk' | 'siswa';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  created_at: string;
}

export interface Report {
  id: string;
  reporter_name?: string;
  is_anonymous: boolean;
  victim_name: string;
  perpetrator_name?: string;
  location: string;
  incident_date: string;
  description: string;
  evidence_url?: string;
  status: 'diterima' | 'diproses' | 'selesai';
  follow_up?: string;
  created_at: string;
  user_id: string;
}
