// src/supabase.js
// Supabase client + tiny data API for Intent (vanilla JS)

import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL = "https://hqijyarxyggixggktefk.supabase.co";
// NOTE: fill this next (anon public key). We'll add it in the next step.
const SUPABASE_ANON_KEY = "sb_publishable_RKL746raDrP9g07SjwkZQQ_iXM0Vswz";

if (!SUPABASE_URL) {
  throw new Error("Missing SUPABASE_URL in src/supabase.js");
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export async function fetchRestaurants() {
  const { data, error } = await supabase
    .from("restaurants")
    .select("id,name,cuisine,vibe,occasion,budget,locality,created_at")
    .order("name", { ascending: true });

  if (error) throw error;
  return data ?? [];
}

export async function deleteRestaurant(id) {
  if (!id) return { error: new Error("Missing restaurant id") };

  const { error } = await supabase
    .from("restaurants")
    .delete()
    .eq("id", id);

  return { error };
}
