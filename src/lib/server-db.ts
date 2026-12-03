/**
 * server-db.ts
 * Server-only Supabase access for SSR pages and components.
 * Reads the Cloudflare runtime bindings, the same source the scan API routes use.
 * Never import this from a client-side <script>: it uses the service role key.
 */
import { env } from 'cloudflare:workers';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { CloudflareEnv } from './constants';

const cfEnv = env as unknown as CloudflareEnv;
let client: SupabaseClient | null = null;

export function serverDb(): SupabaseClient {
  if (!client) {
    if (!cfEnv.PUBLIC_SUPABASE_URL || !cfEnv.SUPABASE_SERVICE_ROLE_KEY) {
      throw new Error('server-db: PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY missing from Cloudflare env');
    }
    client = createClient(cfEnv.PUBLIC_SUPABASE_URL, cfEnv.SUPABASE_SERVICE_ROLE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return client;
}

export function siteId(): string {
  if (!cfEnv.SITE_ID) throw new Error('server-db: SITE_ID missing from Cloudflare env');
  return cfEnv.SITE_ID;
}
