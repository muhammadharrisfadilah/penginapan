import { createClient } from '@supabase/supabase-js';

// Use environment variables or fallback for development
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dummy-url.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'dummy-key';

// Check if we're using dummy credentials
const isDevelopment = supabaseUrl.includes('dummy-url') || 
                     supabaseUrl.includes('your-project') ||
                     !process.env.NEXT_PUBLIC_SUPABASE_URL;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

// Only create admin client if we have service key
export const supabaseAdmin = process.env.SUPABASE_SERVICE_KEY 
  ? createClient(supabaseUrl, process.env.SUPABASE_SERVICE_KEY)
  : supabase;

// Helper to check if we're in development mode
export const isDevMode = isDevelopment;