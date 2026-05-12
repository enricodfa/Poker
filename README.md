# PokerLab

Plataforma de análise de poker: calculadora de equity pública + dashboard de sessões para jogadores registrados.

## Estratégia de Funnel

1. **Equity Calculator** — página pública, sem login, SEO-friendly
   - Usuário calcula equity de mãos gratuitamente
   - CTA: "Quer salvar esse cálculo? Crie uma conta!"
2. **Dashboard** — protegido, exige login
   - Histórico completo de sessões
   - Estatísticas, gráficos e metas

## Setup

```bash
# 1. Instalar dependências
npm install

# 2. Configurar variáveis de ambiente
cp .env.example .env
# Edite .env com suas credenciais do Supabase

# 3. Iniciar servidor de desenvolvimento
npm run dev
```

Acesse em: http://localhost:3000

## Variáveis de Ambiente

| Variável | Descrição |
|---|---|
| `VITE_SUPABASE_URL` | URL do projeto no Supabase |
| `VITE_SUPABASE_ANON_KEY` | Chave anon pública do Supabase |

## Roadmap

### Etapa 1 — Equity Calculator (Público)
- [ ] Lógica de cálculo de equity (Monte Carlo)
- [ ] Histórico no localStorage
- [ ] CTA para registro

### Etapa 2 — Auth
- [ ] Login e registro com Supabase Auth
- [ ] Proteção de rotas
- [ ] Sessão persistente

### Etapa 3 — Dashboard de Sessões
- [ ] CRUD de sessões (Cash, MTT, SNG)
- [ ] Filtros por tipo, período e resultado
- [ ] Tabela com edição e exclusão

### Etapa 4 — Estatísticas e Metas
- [ ] KPIs: lucro total, win rate, lucro/hora
- [ ] Gráficos: evolução, por tipo, por semana
- [ ] Sistema de metas com progresso

## Stack

- **Frontend:** React 18 + Vite + Tailwind CSS
- **Roteamento:** React Router v6
- **Backend/Auth:** Supabase
- **Gráficos:** Recharts
- **Ícones:** Lucide React
- **Notificações:** Sonner
- **Datas:** date-fns
