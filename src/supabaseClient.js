import { createClient } from '@supabase/supabase-js';

const envUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const envKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

const supabaseUrl = envUrl.startsWith('http') ? envUrl : 'https://tjynrhycthirnckfxezf.supabase.co';
const supabaseAnonKey = envKey.length > 10 ? envKey : 'sb_publishable_01v4b6NunRwS82wI3NTIvQ_C0RZ76Bp';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
