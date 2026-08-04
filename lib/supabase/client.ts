import { createBrowserClient } from "@supabase/ssr";
import { requireSupabaseEnv } from "./env";

export { isSupabaseConfigured } from "./env";

export function createClient() {
  const { supabaseUrl, supabaseKey } = requireSupabaseEnv();
  return createBrowserClient(supabaseUrl, supabaseKey);
}
