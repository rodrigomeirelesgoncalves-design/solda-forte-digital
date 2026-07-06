# Projeto

TanStack Start + React + TypeScript + Radix UI. Site institucional/marketing (Solda Forte Digital).

# Skills ECC — uso automático

277 skills instaladas no plugin ECC. Não carregar todas por padrão — ruído e custo. Usar direto por linguagem natural (sem `/nome-skill`), Claude decide sozinho via description match. Lista DAILY (prioridade pra este repo):

**Dev:**
- `security-review` — antes de merge, endpoint novo, form de contato, auth
- `tdd-workflow` — feature nova, bug fix
- `react-performance` / `ecc:react-reviewer` (agent) — componente novo, render lento
- `api-design` — endpoint novo
- `deployment-patterns` — build/deploy/CI

**Marketing (site institucional):**
- `seo` — meta tags, Core Web Vitals, schema markup
- `marketing-campaign` — landing page copy, lançamento
- `copywriting` (marketing-skills plugin) — texto de página
- `humanizer` (plugin) — depois de gerar copy, tira "cara de IA"
- `taste-skill` (plugin) — depois de gerar UI/design, tira "cara de IA"

**Economia/produtividade:**
- `caveman` (plugin) — ativo, já reduz token
- `claude-mem` (plugin) — memória entre sessões, sempre ativo

**Não usar por padrão** (LIBRARY, só se pedido explícito): skills de outras linguagens (Rust, Go, Kotlin, Swift, etc.), agent-architecture-audit, autonomous-loops, blockchain/crypto, healthcare, network/cisco — fora do escopo deste projeto.

# Regra de custo

Sessão com custo alto: preferir edição direta (Read/Edit/Bash) a rodar skills/agents pesados (agent-sort, agent-architecture-audit, multi-model workflows) salvo pedido explícito do usuário.
