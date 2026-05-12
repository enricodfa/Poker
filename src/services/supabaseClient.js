import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Cliente único compartilhado por toda a aplicação
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/*
  Tabelas previstas no Supabase:
  - users        → gerenciado pelo Supabase Auth
  - sessions     → sessões de poker do usuário
  - goals        → metas configuradas pelo usuário

  Services que usam este cliente:
  - authService.js    → login, registro, logout
  - sessionService.js → CRUD de sessões
  - goalsService.js   → CRUD de metas
  - statsService.js   → leituras agregadas (sem escrita)
*/
