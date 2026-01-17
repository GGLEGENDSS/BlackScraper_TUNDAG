import { createClient } from '@supabase/supabase-js';

// NOTE: We are using a public anon key. In a real desktop app, we might need a more secure way to handle this, 
// or rely on Row Level Security (RLS) properly.
// Since the user might not have set these yet, we will handle empty values gracefully to allow the UI to load.

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Helper to check if supabase is configured
export const isSupabaseConfigured = () => {
    return !!supabaseUrl && !!supabaseAnonKey;
};
