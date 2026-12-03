import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Service-role client that bypasses Row Level Security.
 *
 * Only use this for trusted server-to-server integrations (such as the
 * Telegram webhook) where there is no user session. Every query made with
 * this client MUST filter by an explicitly verified user_id.
 */
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set.",
    );
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
