import { createClient } from "@supabase/supabase-js";

import { getSupabaseEnv, hasSupabaseEnv } from "./config";

/**
 * Server-only client for trusted mutations that must return the created row.
 * This key must never be imported by a Client Component or exposed with NEXT_PUBLIC_.
 */
export function createSupabaseServiceClient() {
  const secretKey =
    process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!hasSupabaseEnv || !secretKey) {
    return null;
  }

  const { url } = getSupabaseEnv();

  return createClient(url, secretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });
}
