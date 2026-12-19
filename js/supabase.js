const SUPABASE_URL = "https://wzzfccmmpjghgmbdcgmp.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_mWqdgg-rDYIfbFdBnVoQ8w_wQppRT-j";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);