import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

// The publishable key is designed for browser use. Database access is protected
// by the Row Level Security policies created for TechHub Naija.
const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || "https://jqvlukbigjaeqsrgculs.supabase.co";
const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_zERLzXQHy90xx-PLrqlBEA_03z8WgYp";

let activeRequests = 0;
const trackedFetch: typeof fetch = async (input, init) => {
  activeRequests += 1;
  if (activeRequests === 1) {
    void import("@/lib/tabSpinner").then(({ startTabSpinner }) => startTabSpinner());
  }
  try {
    return await fetch(input, init);
  } finally {
    activeRequests = Math.max(0, activeRequests - 1);
    if (activeRequests === 0) {
      void import("@/lib/tabSpinner").then(({ stopTabSpinner }) => stopTabSpinner());
    }
  }
};

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  global: { fetch: trackedFetch },
  auth: {
    storage: typeof window !== "undefined" ? window.localStorage : undefined,
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
