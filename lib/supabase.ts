import { createClient } from '@supabase/supabase-js';

// Cliente Admin para usar nas rotas de API (Backend)
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);