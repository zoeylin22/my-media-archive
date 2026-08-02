import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://qqvbztxzfgbfybtzorrq.supabase.co";
const supabasePublishableKey = "sb_publishable_nm3ob9jUr7H0AiBbZZ_5jA_8CyESxFm";

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey
);