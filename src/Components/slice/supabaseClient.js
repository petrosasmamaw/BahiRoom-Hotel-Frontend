import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL ;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_KEY ;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Get current user
export async function getCurrentUser() {
  const { data } = await supabase.auth.getUser();
  return data?.user ?? null;
}

// Sign in
export async function signInWithEmail({ email, password }) {
  return supabase.auth.signInWithPassword({ email, password });
}

// Sign up
export async function signUpWithEmail({ email, password }) {
  return supabase.auth.signUp({ email, password });
}

// Sign out
export async function signOut() {
  return supabase.auth.signOut();
}
