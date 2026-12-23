# 📋 Plano do projeto: SK-Juridico-1-7-6-22-12-C-destravado

_Gerado em 23/12/2026, 02:33:00 — sem IA, lendo os arquivos._

## 📊 Visão geral
| Item | Valor |
|---|---|
| Arquivos | 996 |
| Linhas | 193.280 |
| Telas/páginas | 172 |
| Rotas do backend | 215 |
| Chamadas do app | 165 |
| Tabelas do banco | 20 |
| Variáveis de ambiente | 46 |

**Linguagens:** JavaScript (568), HTML (112), TypeScript (React) (94), Imagem (51), TypeScript (40), Markdown (33), Python (21), JSON (16), Outros (15), CSS (14), Batch (Windows) (11), Imagem SVG (9), Shell (9), Ícone (2), YAML (1)

## 💡 O que fazer (em ordem)
1. 🧹 Tirar a Replit de 153 arquivo(s) (🏗️ Preparar → Fazer tudo)
2. 🖥️ O projeto tem backend próprio: para funcionar fora da Replit ele precisa ficar ligado num servidor (Render, Railway, Vercel) ou virar funções
3. 🔐 Criar um .env.example com: AI_INTEGRATIONS_GEMINI_API_KEY, AI_INTEGRATIONS_GEMINI_BASE_URL, API_URL, APP_PASSWORD, BASE_PATH, BASE_URL, BIRDID_CLIENT_ID, BIRDID_CLIENT_SECRET, DADOS_EM, DATABASE_URL, DATAJUD_API_KEY, DATAJUD_KEY… (os valores você coloca no servidor, nunca no código)
4. 🗄️ Precisa de banco de dados (20 tabela(s)) — Neon ou Supabase servem, grátis

## 🚀 Por onde começa
- `client/index.html`
- `client/src/App.tsx`
- `client/src/main.tsx`
- `index.html`
- `server/app.ts`
- `server/index.ts`
- `server/routes/index.ts`

## ⌨️ Comandos (package.json)
| Pasta | Comando | O que roda |
|---|---|---|
| . | `npm run dev` | `node iniciar.mjs` |
| . | `npm run tela` | `vite --host 0.0.0.0 --port 5173` |
| . | `npm run servidor` | `node build-server.mjs && node --enable-source-maps dist/server/index.mjs` |
| . | `npm run build` | `vite build && node build-server.mjs` |
| . | `npm run start` | `node --enable-source-maps dist/server/index.mjs` |
| . | `npm run index` | `vite build --mode index` |
| . | `npm run banco` | `drizzle-kit push --config drizzle.config.ts` |
| . | `npm run verificar` | `tsc --noEmit -p tsconfig.json` |
| . | `npm run programa` | `electron .` |
| . | `npm run exe` | `npm run build && electron-builder --win nsis portable --x64 --publish never` |

## 📱 Telas e páginas
| Endereço | Arquivo |
|---|---|
| `/` | client/src/App.tsx |
| `/jurisprudencia` | client/src/App.tsx |
| `/ferramentas` | client/src/App.tsx |
| `/ferramenta/:id` | client/src/App.tsx |
| `/assistente` | client/src/App.tsx |
| `/playground` | client/src/App.tsx |
| `/token` | client/src/App.tsx |
| `/comparador` | client/src/App.tsx |
| `/auditoria` | client/src/App.tsx |
| `/consulta` | client/src/App.tsx |
| `/painel` | client/src/App.tsx |
| `/corporativo` | client/src/App.tsx |
| `/pdpj` | client/src/App.tsx |
| `/tramitacao` | client/src/App.tsx |
| `/filtrador` | client/src/App.tsx |
| `/previdenciario` | client/src/App.tsx |
| `/robo-djen` | client/src/App.tsx |
| `/codigo` | client/src/App.tsx |
| `/comunicacoes` | client/src/App.tsx |
| `/configuracoes` | client/src/App.tsx |
| `/settings` | client/src/App.tsx |
| `/ementas` | client/src/App.tsx |
| `/historico` | client/src/App.tsx |
| `/admin` | client/src/App.tsx |
| `/prazos` | client/src/App.tsx |
| `/assinatura` | client/src/App.tsx |
| `/pje` | client/src/App.tsx |
| `/escritorio` | client/src/App.tsx |
| `/status` | client/src/App.tsx |
| `/templates` | client/src/App.tsx |
| `/colaborativo` | client/src/App.tsx |
| `client/index.html` | client/index.html |
| `client/public/ferramentas/ai-studio/index.html` | client/public/ferramentas/ai-studio/index.html |
| `client/public/ferramentas/cacabug/ferramentas/ai-studio/index.html` | client/public/ferramentas/cacabug/ferramentas/ai-studio/index.html |
| `client/public/ferramentas/cacabug/ferramentas/meu-chat/index.html` | client/public/ferramentas/cacabug/ferramentas/meu-chat/index.html |
| `client/public/ferramentas/cacabug/index.html` | client/public/ferramentas/cacabug/index.html |
| `client/public/ferramentas/calculadora-sentenca.html` | client/public/ferramentas/calculadora-sentenca.html |
| `client/public/ferramentas/colador.html` | client/public/ferramentas/colador.html |
| `client/public/ferramentas/colecionador-receitas.html` | client/public/ferramentas/colecionador-receitas.html |
| `client/public/ferramentas/colecionador.html` | client/public/ferramentas/colecionador.html |
| `client/public/ferramentas/comparador.html` | client/public/ferramentas/comparador.html |
| `client/public/ferramentas/juntador.html` | client/public/ferramentas/juntador.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/backup-pc.html` | client/public/ferramentas/laboratorio-sk/ferramentas/backup-pc.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/banco-neon.html` | client/public/ferramentas/laboratorio-sk/ferramentas/banco-neon.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/chat-leve.html` | client/public/ferramentas/laboratorio-sk/ferramentas/chat-leve.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/colador-links.html` | client/public/ferramentas/laboratorio-sk/ferramentas/colador-links.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/colecionador.html` | client/public/ferramentas/laboratorio-sk/ferramentas/colecionador.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/comparador.html` | client/public/ferramentas/laboratorio-sk/ferramentas/comparador.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/desmontador-backup.html` | client/public/ferramentas/laboratorio-sk/ferramentas/desmontador-backup.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/desmontador-codigo.html` | client/public/ferramentas/laboratorio-sk/ferramentas/desmontador-codigo.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/index.html` | client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/index.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/faxina-projetos.html` | client/public/ferramentas/laboratorio-sk/ferramentas/faxina-projetos.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/arrumador.html` | client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/arrumador.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/colador.html` | client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/colador.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/dissecador.html` | client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/dissecador.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/dividir-juntar.html` | client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/dividir-juntar.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/faxina.html` | client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/faxina.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/iara-suite.html` | client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/iara-suite.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/juntador.html` | client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/juntador.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/index.html` | client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/index.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/mapeador.html` | client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/mapeador.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/meu-projeto.html` | client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/meu-projeto.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/montador.html` | client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/montador.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/numerador.html` | client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/numerador.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/picotador.html` | client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/picotador.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/preparador.html` | client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/preparador.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/projeto-lab.html` | client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/projeto-lab.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/replicador.html` | client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/replicador.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/index.html` | client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/index.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio.html` | client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/meu-caminho.html` | client/public/ferramentas/laboratorio-sk/ferramentas/meu-caminho.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/monta-projeto.html` | client/public/ferramentas/laboratorio-sk/ferramentas/monta-projeto.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/montador-universal.html` | client/public/ferramentas/laboratorio-sk/ferramentas/montador-universal.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/index.html` | client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/index.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/organizador-codigos.html` | client/public/ferramentas/laboratorio-sk/ferramentas/organizador-codigos.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/raio-x-zip.html` | client/public/ferramentas/laboratorio-sk/ferramentas/raio-x-zip.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/testador-apis.html` | client/public/ferramentas/laboratorio-sk/ferramentas/testador-apis.html |
| `client/public/ferramentas/laboratorio-sk/ferramentas/testar-ia.html` | client/public/ferramentas/laboratorio-sk/ferramentas/testar-ia.html |
| `client/public/ferramentas/laboratorio-sk/index.html` | client/public/ferramentas/laboratorio-sk/index.html |
| `client/public/ferramentas/laboratorio.html` | client/public/ferramentas/laboratorio.html |
| `client/public/ferramentas/meu-chat/index.html` | client/public/ferramentas/meu-chat/index.html |
| `client/public/ferramentas/mini-juridico/ferramentas/banco-neon.html` | client/public/ferramentas/mini-juridico/ferramentas/banco-neon.html |
| `client/public/ferramentas/mini-juridico/ferramentas/calculadora-sentenca.html` | client/public/ferramentas/mini-juridico/ferramentas/calculadora-sentenca.html |
| `client/public/ferramentas/mini-juridico/ferramentas/colador.html` | client/public/ferramentas/mini-juridico/ferramentas/colador.html |
| `client/public/ferramentas/mini-juridico/ferramentas/comunicacoes.html` | client/public/ferramentas/mini-juridico/ferramentas/comunicacoes.html |
| `client/public/ferramentas/mini-juridico/ferramentas/conversor-indices.html` | client/public/ferramentas/mini-juridico/ferramentas/conversor-indices.html |
| `client/public/ferramentas/mini-juridico/ferramentas/datajud.html` | client/public/ferramentas/mini-juridico/ferramentas/datajud.html |
| `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/index.html` | client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/index.html |
| `client/public/ferramentas/mini-juridico/ferramentas/extrator-juridico.html` | client/public/ferramentas/mini-juridico/ferramentas/extrator-juridico.html |
| `client/public/ferramentas/mini-juridico/ferramentas/extrator-regras.html` | client/public/ferramentas/mini-juridico/ferramentas/extrator-regras.html |
| `client/public/ferramentas/mini-juridico/ferramentas/extrator.html` | client/public/ferramentas/mini-juridico/ferramentas/extrator.html |
| `client/public/ferramentas/mini-juridico/ferramentas/gerenciador-chaves.html` | client/public/ferramentas/mini-juridico/ferramentas/gerenciador-chaves.html |
| `client/public/ferramentas/mini-juridico/ferramentas/leitor-md.html` | client/public/ferramentas/mini-juridico/ferramentas/leitor-md.html |
| `client/public/ferramentas/mini-juridico/ferramentas/limpador.html` | client/public/ferramentas/mini-juridico/ferramentas/limpador.html |
| `client/public/ferramentas/mini-juridico/ferramentas/mapa-rotas.html` | client/public/ferramentas/mini-juridico/ferramentas/mapa-rotas.html |
| `client/public/ferramentas/mini-juridico/ferramentas/montador-padroes.html` | client/public/ferramentas/mini-juridico/ferramentas/montador-padroes.html |
| `client/public/ferramentas/mini-juridico/ferramentas/montador.html` | client/public/ferramentas/mini-juridico/ferramentas/montador.html |
| `client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/index.html` | client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/index.html |
| `client/public/ferramentas/mini-juridico/ferramentas/perito.html` | client/public/ferramentas/mini-juridico/ferramentas/perito.html |
| `client/public/ferramentas/mini-juridico/ferramentas/testar-ia.html` | client/public/ferramentas/mini-juridico/ferramentas/testar-ia.html |
| `client/public/ferramentas/mini-juridico/ferramentas/token-pdpj.html` | client/public/ferramentas/mini-juridico/ferramentas/token-pdpj.html |
| `client/public/ferramentas/mini-juridico/ferramentas/transcrever.html` | client/public/ferramentas/mini-juridico/ferramentas/transcrever.html |
| `client/public/ferramentas/mini-juridico/ferramentas/um-por-um.html` | client/public/ferramentas/mini-juridico/ferramentas/um-por-um.html |
| `client/public/ferramentas/mini-juridico/index.html` | client/public/ferramentas/mini-juridico/index.html |
| `client/public/ferramentas/mini-sk/ferramentas/banco-neon.html` | client/public/ferramentas/mini-sk/ferramentas/banco-neon.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/analisador-v2.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/analisador-v2.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/analisador.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/analisador.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/caca-sql.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/caca-sql.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/cofre-config.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/cofre-config.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/colecionador-codigo.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/colecionador-codigo.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/comandos-termux.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/comandos-termux.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/conversor-imagem.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/conversor-imagem.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/desmontador-backup.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/desmontador-backup.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/destravar-html.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/destravar-html.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/detector-api.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/detector-api.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/divisor-html.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/divisor-html.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/juntador-plus.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/juntador-plus.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/juntador.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/juntador.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/leitor-universal.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/leitor-universal.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/monica-guia.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/monica-guia.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/monica-passo.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/monica-passo.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/monta-projeto.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/monta-projeto.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/montador-modulos.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/montador-modulos.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/oficina-processo.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/oficina-processo.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/procurar-substituir.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/procurar-substituir.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/raio-x-pasta.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/raio-x-pasta.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/receitas-prontas.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/receitas-prontas.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/sem-chiclete.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/sem-chiclete.html |
| `client/public/ferramentas/mini-sk/ferramentas/cloud/tsx-para-html.html` | client/public/ferramentas/mini-sk/ferramentas/cloud/tsx-para-html.html |
| `client/public/ferramentas/mini-sk/ferramentas/dissecador.html` | client/public/ferramentas/mini-sk/ferramentas/dissecador.html |
| `client/public/ferramentas/mini-sk/ferramentas/dividir-juntar.html` | client/public/ferramentas/mini-sk/ferramentas/dividir-juntar.html |
| `client/public/ferramentas/mini-sk/ferramentas/laboratorio-visual.html` | client/public/ferramentas/mini-sk/ferramentas/laboratorio-visual.html |
| `client/public/ferramentas/mini-sk/ferramentas/mapeador.html` | client/public/ferramentas/mini-sk/ferramentas/mapeador.html |
| `client/public/ferramentas/mini-sk/ferramentas/meu-projeto.html` | client/public/ferramentas/mini-sk/ferramentas/meu-projeto.html |
| `client/public/ferramentas/mini-sk/ferramentas/passo-a-passo-neon.html` | client/public/ferramentas/mini-sk/ferramentas/passo-a-passo-neon.html |
| `client/public/ferramentas/mini-sk/index.html` | client/public/ferramentas/mini-sk/index.html |
| `client/public/ferramentas/montador-universal.html` | client/public/ferramentas/montador-universal.html |
| `client/public/ferramentas/organizador.html` | client/public/ferramentas/organizador.html |
| `client/public/ferramentas/um-por-um/index.html` | client/public/ferramentas/um-por-um/index.html |
| `client/public/ferramentas/verificador-citacoes.html` | client/public/ferramentas/verificador-citacoes.html |
| `client/public/ollama.html` | client/public/ollama.html |
| `/admin` | client/src/pages/admin.tsx |
| `/assinatura` | client/src/pages/assinatura.tsx |
| `/auditoria-financeira` | client/src/pages/auditoria-financeira.tsx |
| `/codigo` | client/src/pages/codigo.tsx |
| `/colaborativo` | client/src/pages/colaborativo.tsx |
| `/comparador-juridico` | client/src/pages/comparador-juridico.tsx |
| `/comunicacoes-cnj` | client/src/pages/comunicacoes-cnj.tsx |
| `/configuracoes` | client/src/pages/configuracoes.tsx |
| `/consulta-corporativo` | client/src/pages/consulta-corporativo.tsx |
| `/consulta-pdpj` | client/src/pages/consulta-pdpj.tsx |
| `/consulta-processual` | client/src/pages/consulta-processual.tsx |
| `/ementas` | client/src/pages/ementas.tsx |
| `/escritorio` | client/src/pages/escritorio.tsx |
| `/ferramentas` | client/src/pages/ferramentas.tsx |
| `/filtrador` | client/src/pages/filtrador.tsx |
| `/historico` | client/src/pages/historico.tsx |
| `/jurisprudencia` | client/src/pages/jurisprudencia.tsx |
| `/legal-assistant` | client/src/pages/legal-assistant.tsx |
| `/login` | client/src/pages/login.tsx |
| `/not-found` | client/src/pages/not-found.tsx |
| `/painel-processos` | client/src/pages/painel-processos.tsx |
| `/pje` | client/src/pages/pje.tsx |
| `/playground` | client/src/pages/playground.tsx |
| `/prazos` | client/src/pages/prazos.tsx |
| `/previdenciario` | client/src/pages/previdenciario.tsx |
| `/robo-djen` | client/src/pages/robo-djen.tsx |
| `/status` | client/src/pages/status.tsx |
| `/templates-juridicos` | client/src/pages/templates-juridicos.tsx |
| `/token-generator` | client/src/pages/token-generator.tsx |
| `/tramitacao` | client/src/pages/tramitacao.tsx |
| `index.html` | index.html |

## 🖥️ Rotas do backend
| Método | Rota | Arquivo |
|---|---|---|
| GET | `/api/x` | client/public/ferramentas/cacabug/ferramentas/mapa-rotas.js |
| GET | `/api/ementas` | client/public/ferramentas/cacabug/ferramentas/raiox-projetos.js |
| POST | `/api/ementas` | client/public/ferramentas/cacabug/ferramentas/raiox-projetos.js |
| POST | `/api/documentos` | client/public/ferramentas/cacabug/ferramentas/raiox-projetos.js |
| POST | `/api/importar` | client/public/ferramentas/cacabug/ferramentas/raiox-projetos.js |
| POST | `/api/ai/stream` | client/public/ferramentas/cacabug/ferramentas/raiox-projetos.js |
| GET | `/api/x` | client/public/ferramentas/mini-juridico/js/lib/ferr/mapa-rotas_html.js |
| USE | `/api/x` | client/public/ferramentas/mini-sk/js/98b-rotas.js |
| GET | `/y` | client/public/ferramentas/mini-sk/js/98b-rotas.js |
| GET | `/x` | client/public/ferramentas/mini-sk/js/98b-rotas.js |
| USE | `/api` | server/app.ts |
| USE | `/api/ai` | server/app.ts |
| GET | `/api/_erros` | server/cacador-erros.ts |
| DELETE | `/api/_erros` | server/cacador-erros.ts |
| POST | `/ai/process` | server/routes/ai.ts |
| POST | `/ai/refine` | server/routes/ai.ts |
| POST | `/code-assistant` | server/routes/ai.ts |
| POST | `/voice-chat` | server/routes/ai.ts |
| POST | `/demo-key-test` | server/routes/ai.ts |
| POST | `/ai-usage-credit` | server/routes/ai.ts |
| POST | `/assinatura/hash` | server/routes/assinatura.ts |
| POST | `/assinatura/birdid/authorize` | server/routes/assinatura.ts |
| POST | `/assinatura/birdid/token` | server/routes/assinatura.ts |
| GET | `/assinatura/birdid/certificado` | server/routes/assinatura.ts |
| POST | `/assinatura/birdid/assinar` | server/routes/assinatura.ts |
| POST | `/assinatura/vidaas/authorize` | server/routes/assinatura.ts |
| GET | `/assinatura/lista` | server/routes/assinatura.ts |
| POST | `/assinatura/verificar` | server/routes/assinatura.ts |
| GET | `/assinatura/config/status` | server/routes/assinatura.ts |
| POST | `/auth/escritorio/registro` | server/routes/auth-jwt.ts |
| POST | `/auth/escritorio/login` | server/routes/auth-jwt.ts |
| POST | `/auth/escritorio/refresh` | server/routes/auth-jwt.ts |
| POST | `/auth/escritorio/logout` | server/routes/auth-jwt.ts |
| GET | `/auth/escritorio/perfil` | server/routes/auth-jwt.ts |
| PUT | `/auth/escritorio/perfil` | server/routes/auth-jwt.ts |
| GET | `/auth/escritorio/usuarios` | server/routes/auth-jwt.ts |
| POST | `/auth/escritorio/usuario` | server/routes/auth-jwt.ts |
| DELETE | `/auth/escritorio/usuario/:id` | server/routes/auth-jwt.ts |
| GET | `/auth/escritorio/check` | server/routes/auth-jwt.ts |
| GET | `/collab/rooms` | server/routes/colaborativo.ts |
| POST | `/collab/rooms` | server/routes/colaborativo.ts |
| GET | `/collab/rooms/:id` | server/routes/colaborativo.ts |
| POST | `/collab/rooms/:id/join` | server/routes/colaborativo.ts |
| POST | `/collab/rooms/:id/update` | server/routes/colaborativo.ts |
| POST | `/collab/rooms/:id/cursor` | server/routes/colaborativo.ts |
| GET | `/collab/rooms/:id/events` | server/routes/colaborativo.ts |
| GET | `/collab/rooms/:id/history` | server/routes/colaborativo.ts |
| DELETE | `/collab/rooms/:id/leave` | server/routes/colaborativo.ts |
| GET | `/processos` | server/routes/compat.ts |
| GET | `/processos/:id` | server/routes/compat.ts |
| POST | `/processos` | server/routes/compat.ts |
| PATCH | `/processos/:id` | server/routes/compat.ts |
| DELETE | `/processos/:id` | server/routes/compat.ts |
| GET | `/djen/config` | server/routes/compat.ts |
| PUT | `/djen/config` | server/routes/compat.ts |
| POST | `/djen/gerar-token` | server/routes/compat.ts |
| GET | `/djen/clientes` | server/routes/compat.ts |
| POST | `/djen/clientes` | server/routes/compat.ts |
| DELETE | `/djen/clientes/:id` | server/routes/compat.ts |
| GET | `/djen/publicacoes` | server/routes/compat.ts |
| GET | `/djen/execucoes` | server/routes/compat.ts |
| POST | `/djen/executar` | server/routes/compat.ts |
| POST | `/tramitacao/sync-publicacoes` | server/routes/compat.ts |
| GET | `/snippets` | server/routes/crud.ts |
| GET | `/snippets/:id` | server/routes/crud.ts |
| POST | `/snippets` | server/routes/crud.ts |
| PATCH | `/snippets/:id` | server/routes/crud.ts |
| DELETE | `/snippets/:id` | server/routes/crud.ts |
| GET | `/custom-actions` | server/routes/crud.ts |
| POST | `/custom-actions` | server/routes/crud.ts |
| PATCH | `/custom-actions/:id` | server/routes/crud.ts |
| DELETE | `/custom-actions/:id` | server/routes/crud.ts |
| GET | `/ementas` | server/routes/crud.ts |
| POST | `/ementas` | server/routes/crud.ts |
| PATCH | `/ementas/:id` | server/routes/crud.ts |
| DELETE | `/ementas/:id` | server/routes/crud.ts |
| GET | `/ai-history` | server/routes/crud.ts |
| POST | `/ai-history` | server/routes/crud.ts |
| DELETE | `/ai-history/:id` | server/routes/crud.ts |
| DELETE | `/ai-history` | server/routes/crud.ts |
| GET | `/prompt-templates` | server/routes/crud.ts |
| POST | `/prompt-templates` | server/routes/crud.ts |
| PATCH | `/prompt-templates/:id` | server/routes/crud.ts |
| DELETE | `/prompt-templates/:id` | server/routes/crud.ts |
| GET | `/doc-templates` | server/routes/crud.ts |
| POST | `/doc-templates` | server/routes/crud.ts |
| PATCH | `/doc-templates/:id` | server/routes/crud.ts |
| DELETE | `/doc-templates/:id` | server/routes/crud.ts |
| GET | `/processos-monitorados` | server/routes/crud.ts |
| POST | `/processos-monitorados` | server/routes/crud.ts |
| PATCH | `/processos-monitorados/:id` | server/routes/crud.ts |
| DELETE | `/processos-monitorados/:id` | server/routes/crud.ts |
| POST | `/share/parecer` | server/routes/crud.ts |
| GET | `/tramitacao/publicacoes` | server/routes/crud.ts |
| PATCH | `/tramitacao/publicacoes/:id/lida` | server/routes/crud.ts |
| POST | `/webhooks/tramitacao` | server/routes/crud.ts |
| GET | `/ai-usage-summary` | server/routes/crud.ts |
| POST | `/drive/upload` | server/routes/drive-sync.ts |
| GET | `/drive/listar` | server/routes/drive-sync.ts |
| GET | `/drive/download/:fileId` | server/routes/drive-sync.ts |
| DELETE | `/drive/arquivo/:fileId` | server/routes/drive-sync.ts |
| POST | `/drive/sync/push` | server/routes/drive-sync.ts |
| POST | `/drive/oauth/refresh` | server/routes/drive-sync.ts |
| GET | `/drive/sync/status` | server/routes/drive-sync.ts |
| GET | `/drive/config/status` | server/routes/drive-sync.ts |
| POST | `/jwt/generate` | server/routes/extra.ts |
| GET | `/jwt/status` | server/routes/extra.ts |
| GET | `/datajud/tribunais` | server/routes/extra.ts |
| POST | `/datajud/consulta` | server/routes/extra.ts |
| POST | `/datajud/consulta-oab` | server/routes/extra.ts |
| GET | `/corporativo/advogado/cpf/:cpf` | server/routes/extra.ts |
| GET | `/corporativo/advogado/oab/:uf/:inscricao` | server/routes/extra.ts |
| GET | `/corporativo/magistrados/:tribunal` | server/routes/extra.ts |
| GET | `/pdpj/status` | server/routes/extra.ts |
| POST | `/pdpj/test-connection` | server/routes/extra.ts |
| POST | `/pdpj/comunicacoes` | server/routes/extra.ts |
| POST | `/pdpj/representados` | server/routes/extra.ts |
| POST | `/pdpj/habilitacao` | server/routes/extra.ts |
| POST | `/pdpj/pessoa` | server/routes/extra.ts |
| POST | `/cnj/comunicacoes` | server/routes/extra.ts |
| POST | `/code/run` | server/routes/extra.ts |
| POST | `/previdenciario/extrair` | server/routes/extra.ts |
| GET | `/pesquisa/oab` | server/routes/extra.ts |
| GET | `/pesquisa/processo` | server/routes/extra.ts |
| GET | `/djen/config` | server/routes/extra.ts |
| POST | `/djen/gerar-token` | server/routes/extra.ts |
| POST | `/export/word` | server/routes/extra.ts |
| POST | `/template/vars/preview` | server/routes/extra.ts |
| GET | `/template/vars/lista` | server/routes/extra.ts |
| POST | `/export/word-with-template` | server/routes/extra.ts |
| POST | `/doc-templates/upload-docx` | server/routes/extra.ts |
| GET | `/tramitacao/test` | server/routes/extra.ts |
| GET | `/tramitacao/clientes` | server/routes/extra.ts |
| POST | `/tramitacao/clientes` | server/routes/extra.ts |
| GET | `/tramitacao/clientes/:id` | server/routes/extra.ts |
| PATCH | `/tramitacao/clientes/:id` | server/routes/extra.ts |
| GET | `/tramitacao/usuarios` | server/routes/extra.ts |
| GET | `/tramitacao/notas` | server/routes/extra.ts |
| POST | `/tramitacao/notas` | server/routes/extra.ts |
| DELETE | `/tramitacao/notas/:id` | server/routes/extra.ts |
| GET | `/export/download-package` | server/routes/extra.ts |
| GET | `/settings/:key` | server/routes/extra.ts |
| PUT | `/settings/:key` | server/routes/extra.ts |
| GET | `/healthz` | server/routes/health.ts |
| GET | `/integracoes/status` | server/routes/integracoes.ts |
| POST | `/integracoes/credenciais` | server/routes/integracoes.ts |
| DELETE | `/integracoes/credenciais/:sistema` | server/routes/integracoes.ts |
| POST | `/integracoes/esaj/consulta` | server/routes/integracoes.ts |
| POST | `/integracoes/projudi/consulta` | server/routes/integracoes.ts |
| POST | `/integracoes/eproc/consulta` | server/routes/integracoes.ts |
| POST | `/integracoes/pjud/consulta` | server/routes/integracoes.ts |
| POST | `/settings/key-detect` | server/routes/integracoes.ts |
| GET | `/integracoes/sistemas` | server/routes/integracoes.ts |
| POST | `/integracoes/stf/buscar` | server/routes/integracoes.ts |
| POST | `/integracoes/stj/buscar` | server/routes/integracoes.ts |
| POST | `/integracoes/tjsp/processo` | server/routes/integracoes.ts |
| POST | `/integracoes/tst/buscar` | server/routes/integracoes.ts |
| GET | `/jurisprudencia/tribunais` | server/routes/jurisprudencia.ts |
| POST | `/jurisprudencia/buscar` | server/routes/jurisprudencia.ts |
| POST | `/jurisprudencia/processo` | server/routes/jurisprudencia.ts |
| POST | `/jurisprudencia/buscar-ia` | server/routes/jurisprudencia.ts |
| GET | `/ollama/status` | server/routes/ollama.ts |
| POST | `/ollama/ligar` | server/routes/ollama.ts |
| POST | `/ollama/baixar` | server/routes/ollama.ts |
| GET | `/pje/consulta/:numero` | server/routes/pje.ts |
| POST | `/pje/consulta` | server/routes/pje.ts |
| GET | `/pje/movimentos/:numero` | server/routes/pje.ts |
| GET | `/pje/tribunais` | server/routes/pje.ts |
| GET | `/pje/config/status` | server/routes/pje.ts |
| GET | `/prazos` | server/routes/prazos.ts |
| GET | `/prazos/alertas` | server/routes/prazos.ts |
| POST | `/prazos` | server/routes/prazos.ts |
| PUT | `/prazos/:id` | server/routes/prazos.ts |
| PUT | `/prazos/:id/status` | server/routes/prazos.ts |
| DELETE | `/prazos/:id` | server/routes/prazos.ts |
| POST | `/prazos/fcm/token` | server/routes/prazos.ts |
| DELETE | `/prazos/fcm/token` | server/routes/prazos.ts |
| POST | `/prazos/fcm/test` | server/routes/prazos.ts |
| GET | `/auth/check` | server/routes/settings.ts |
| POST | `/auth/login` | server/routes/settings.ts |
| POST | `/auth/logout` | server/routes/settings.ts |
| GET | `/settings/ai-config` | server/routes/settings.ts |
| PUT | `/settings/ai-config` | server/routes/settings.ts |
| GET | `/settings/system-status` | server/routes/settings.ts |
| PUT | `/settings/app-password` | server/routes/settings.ts |
| POST | `/settings/database-reconnect` | server/routes/settings.ts |
| GET | `/demo-key-status` | server/routes/settings.ts |
| GET | `/demo-key-config` | server/routes/settings.ts |
| POST | `/demo-key-config` | server/routes/settings.ts |
| GET | `/perplexity-key-status` | server/routes/settings.ts |
| POST | `/tts` | server/routes/settings.ts |
| POST | `/export/docx` | server/routes/settings.ts |
| GET | `/ai-usage-summary` | server/routes/settings.ts |
| POST | `/git-push` | server/routes/settings.ts |
| GET | `/settings/db-status` | server/routes/settings.ts |
| POST | `/settings/db-test` | server/routes/settings.ts |
| POST | `/settings/db-init` | server/routes/settings.ts |
| GET | `/settings/app-info` | server/routes/settings.ts |
| GET | `/settings/env-list` | server/routes/settings.ts |
| POST | `/settings/env-set` | server/routes/settings.ts |
| POST | `/settings/db-query` | server/routes/settings.ts |
| POST | `/settings/db-query-admin` | server/routes/settings.ts |
| GET | `/settings/db-describe/:table` | server/routes/settings.ts |
| POST | `/settings/drive-upload` | server/routes/settings.ts |
| GET | `/health` | server/routes/status.ts |
| GET | `/status` | server/routes/status.ts |
| GET | `/status/ia` | server/routes/status.ts |
| GET | `/status/banco` | server/routes/status.ts |
| GET | `/status/integracoes` | server/routes/status.ts |
| POST | `/upload/extract-text` | server/routes/upload.ts |
| POST | `/extract-text` | server/routes/upload.ts |
| POST | `/import/url` | server/routes/upload.ts |
| POST | `/import-url` | server/routes/upload.ts |
| POST | `/upload/transcribe` | server/routes/upload.ts |
| POST | `/upload/ocr` | server/routes/upload.ts |

## 📡 O que o app pede ao servidor
| Método | Endereço | Onde |
|---|---|---|
| POST | `/models/${encodeURIComponent(c.modelo)}:generateContent` | client/public/ferramentas/cacabug/ferramentas/cirurgiao.js |
| POST | `/messages` | client/public/ferramentas/cacabug/ferramentas/cirurgiao.js |
| POST | `/chat/completions` | client/public/ferramentas/cacabug/ferramentas/cirurgiao.js |
| GET | `/api/data` | client/public/ferramentas/cacabug/ferramentas/corretor-auto.js |
| GET | `/proxy/ia` | client/public/ferramentas/cacabug/ferramentas/meu-chat/js/20-provedores.js |
| POST | `/api/documentos` | client/public/ferramentas/cacabug/ferramentas/raiox-projetos.js |
| GET | `/api/ementas/${id}` | client/public/ferramentas/cacabug/ferramentas/raiox-projetos.js |
| POST | `/api/export/docx` | client/public/ferramentas/cacabug/ferramentas/raiox-projetos.js |
| POST | `/api/ai/stream` | client/public/ferramentas/cacabug/ferramentas/raiox-projetos.js |
| GET | `/pc/verificar` | client/public/ferramentas/cacabug/ferramentas/um-por-um.js |
| POST | `/pc/preparar-exe` | client/public/ferramentas/cacabug/ferramentas/um-por-um.js |
| POST | `/proxy/ia` | client/public/ferramentas/mini-juridico/js/10-ia.js |
| GET | `/sk-status` | client/public/ferramentas/mini-juridico/js/72-terminal-pc.js |
| POST | `/pc/gravar` | client/public/ferramentas/mini-juridico/js/72-terminal-pc.js |
| POST | `/proxy/pdpj` | client/public/ferramentas/mini-juridico/js/lib/ferr/token-pdpj_html.js |
| POST | `/api/x` | client/public/ferramentas/mini-sk/js/98b-rotas.js |
| GET | `/api/prazos/alertas` | client/public/sw.js |
| GET | `/api/auth/check` | client/src/App.tsx |
| GET | `/settings/app-info` | client/src/pages/admin.tsx |
| GET | `/settings/db-status` | client/src/pages/admin.tsx |
| GET | `/settings/env-list` | client/src/pages/admin.tsx |
| POST | `/settings/env-set` | client/src/pages/admin.tsx |
| POST | `/settings/db-query` | client/src/pages/admin.tsx |
| GET | `/assinatura/config/status` | client/src/pages/assinatura.tsx |
| POST | `/assinatura/hash` | client/src/pages/assinatura.tsx |
| POST | `/assinatura/birdid/authorize` | client/src/pages/assinatura.tsx |
| POST | `/assinatura/birdid/assinar` | client/src/pages/assinatura.tsx |
| GET | `/assinatura/lista` | client/src/pages/assinatura.tsx |
| POST | `/assinatura/verificar` | client/src/pages/assinatura.tsx |
| POST | `/api/tts` | client/src/pages/codigo.tsx |
| POST | `/api/code-assistant` | client/src/pages/codigo.tsx |
| GET | `/collab/rooms` | client/src/pages/colaborativo.tsx |
| POST | `/collab/rooms` | client/src/pages/colaborativo.tsx |
| POST | `/collab/rooms/${roomId}/join` | client/src/pages/colaborativo.tsx |
| DELETE | `/collab/rooms/${currentRoom.id}/leave` | client/src/pages/colaborativo.tsx |
| POST | `/collab/rooms/${currentRoom.id}/update` | client/src/pages/colaborativo.tsx |
| GET | `/collab/rooms/${joinId.trim()}` | client/src/pages/colaborativo.tsx |
| POST | `/api/cnj/comunicacoes` | client/src/pages/comunicacoes-cnj.tsx |
| GET | `/settings/ai-config` | client/src/pages/configuracoes.tsx |
| GET | `/settings/system-status` | client/src/pages/configuracoes.tsx |
| GET | `/integracoes/status` | client/src/pages/configuracoes.tsx |
| PUT | `/settings/ai-config` | client/src/pages/configuracoes.tsx |
| POST | `/demo-key-test` | client/src/pages/configuracoes.tsx |
| POST | `/settings/key-detect` | client/src/pages/configuracoes.tsx |
| POST | `/settings/db-test` | client/src/pages/configuracoes.tsx |
| POST | `/settings/db-init` | client/src/pages/configuracoes.tsx |
| PUT | `/settings/app-password` | client/src/pages/configuracoes.tsx |
| GET | `/api/settings/app-info` | client/src/pages/configuracoes.tsx |
| POST | `/settings/db-query-admin` | client/src/pages/configuracoes.tsx |
| GET | `/api/corporativo/advogado/cpf/${cpfClean}` | client/src/pages/consulta-corporativo.tsx |
| GET | `/api/corporativo/advogado/oab/${oabUf}/${num}` | client/src/pages/consulta-corporativo.tsx |
| GET | `/api/corporativo/magistrados/${magTribunal}` | client/src/pages/consulta-corporativo.tsx |
| GET | `/api/pdpj/status` | client/src/pages/consulta-pdpj.tsx |
| POST | `/api/pdpj/test-connection` | client/src/pages/consulta-pdpj.tsx |
| POST | `/api/pdpj/comunicacoes` | client/src/pages/consulta-pdpj.tsx |
| POST | `/api/pdpj/representados` | client/src/pages/consulta-pdpj.tsx |
| POST | `/api/pdpj/habilitacao` | client/src/pages/consulta-pdpj.tsx |
| POST | `/api/pdpj/pessoa` | client/src/pages/consulta-pdpj.tsx |
| POST | `/api/datajud/consulta` | client/src/pages/consulta-processual.tsx |
| POST | `/api/datajud/consulta-oab` | client/src/pages/consulta-processual.tsx |
| GET | `/ementas` | client/src/pages/ementas.tsx |
| POST | `/ementas` | client/src/pages/ementas.tsx |
| PATCH | `/ementas/${id}` | client/src/pages/ementas.tsx |
| DELETE | `/ementas/${id}` | client/src/pages/ementas.tsx |
| GET | `/auth/escritorio/check` | client/src/pages/escritorio.tsx |
| GET | `/auth/escritorio/perfil` | client/src/pages/escritorio.tsx |
| GET | `/auth/escritorio/usuarios` | client/src/pages/escritorio.tsx |
| POST | `/auth/escritorio/login` | client/src/pages/escritorio.tsx |
| POST | `/auth/escritorio/registro` | client/src/pages/escritorio.tsx |
| PUT | `/auth/escritorio/perfil` | client/src/pages/escritorio.tsx |
| POST | `/auth/escritorio/usuario` | client/src/pages/escritorio.tsx |
| DELETE | `/auth/escritorio/usuario/${id}` | client/src/pages/escritorio.tsx |
| GET | `/ai-history` | client/src/pages/historico.tsx |
| DELETE | `/ai-history/${id}` | client/src/pages/historico.tsx |
| DELETE | `/ai-history` | client/src/pages/historico.tsx |
| POST | `/api/doc-templates/upload-docx` | client/src/pages/jurisprudencia.tsx |
| POST | `/api/export/word-with-template` | client/src/pages/jurisprudencia.tsx |
| POST | `/api/jurisprudencia/buscar` | client/src/pages/jurisprudencia.tsx |
| POST | `/api/import/url` | client/src/pages/jurisprudencia.tsx |
| POST | `/api/upload/extract-text` | client/src/pages/jurisprudencia.tsx |
| POST | `/api/upload/transcribe` | client/src/pages/jurisprudencia.tsx |
| POST | `/api/ai/process` | client/src/pages/jurisprudencia.tsx |
| POST | `/api/ai/refine` | client/src/pages/jurisprudencia.tsx |
| POST | `/api/prompt-templates` | client/src/pages/jurisprudencia.tsx |
| PATCH | `/api/prompt-templates/${id}` | client/src/pages/jurisprudencia.tsx |
| DELETE | `/api/prompt-templates/${id}` | client/src/pages/jurisprudencia.tsx |
| POST | `/api/doc-templates` | client/src/pages/jurisprudencia.tsx |
| PATCH | `/api/doc-templates/${id}` | client/src/pages/jurisprudencia.tsx |
| DELETE | `/api/doc-templates/${id}` | client/src/pages/jurisprudencia.tsx |
| DELETE | `/api/ai-history/${id}` | client/src/pages/jurisprudencia.tsx |
| DELETE | `/api/ai-history` | client/src/pages/jurisprudencia.tsx |
| POST | `/api/custom-actions` | client/src/pages/jurisprudencia.tsx |
| PATCH | `/api/custom-actions/${id}` | client/src/pages/jurisprudencia.tsx |
| DELETE | `/api/custom-actions/${id}` | client/src/pages/jurisprudencia.tsx |
| POST | `/api/ementas` | client/src/pages/jurisprudencia.tsx |
| PATCH | `/api/ementas/${id}` | client/src/pages/jurisprudencia.tsx |
| DELETE | `/api/ementas/${id}` | client/src/pages/jurisprudencia.tsx |
| POST | `/api/ai-history` | client/src/pages/jurisprudencia.tsx |
| GET | `/api/custom-actions` | client/src/pages/jurisprudencia.tsx |
| GET | `/api/ementas` | client/src/pages/jurisprudencia.tsx |
| GET | `/api/ai-history` | client/src/pages/jurisprudencia.tsx |
| GET | `/api/prompt-templates` | client/src/pages/jurisprudencia.tsx |
| GET | `/api/doc-templates` | client/src/pages/jurisprudencia.tsx |
| GET | `/api/demo-key-status` | client/src/pages/legal-assistant.tsx |
| GET | `/api/demo-key-config` | client/src/pages/legal-assistant.tsx |
| POST | `/api/voice-chat` | client/src/pages/legal-assistant.tsx |
| POST | `/api/settings/drive-upload` | client/src/pages/legal-assistant.tsx |
| POST | `/api/demo-key-config` | client/src/pages/legal-assistant.tsx |
| GET | `/api/ai-usage-summary` | client/src/pages/legal-assistant.tsx |
| POST | `/api/ai-usage-credit` | client/src/pages/legal-assistant.tsx |
| POST | `/api/demo-key-test` | client/src/pages/legal-assistant.tsx |
| POST | `/api/auth/login` | client/src/pages/login.tsx |
| DELETE | `/api/processos/${id}` | client/src/pages/painel-processos.tsx |
| PATCH | `/api/processos/${id}` | client/src/pages/painel-processos.tsx |
| POST | `/api/processos` | client/src/pages/painel-processos.tsx |
| GET | `/api/processos` | client/src/pages/painel-processos.tsx |
| GET | `/pje/tribunais` | client/src/pages/pje.tsx |
| GET | `/pje/config/status` | client/src/pages/pje.tsx |
| POST | `/pje/consulta` | client/src/pages/pje.tsx |
| GET | `/pje/movimentos/${encodeURIComponent(num)}` | client/src/pages/pje.tsx |
| POST | `/api/code/run` | client/src/pages/playground.tsx |
| GET | `/api/snippets` | client/src/pages/playground.tsx |
| POST | `/api/snippets` | client/src/pages/playground.tsx |
| DELETE | `/api/snippets/${id}` | client/src/pages/playground.tsx |
| PATCH | `/api/snippets/${id}` | client/src/pages/playground.tsx |
| GET | `/prazos` | client/src/pages/prazos.tsx |
| POST | `/prazos/fcm/token` | client/src/pages/prazos.tsx |
| POST | `/prazos/fcm/test` | client/src/pages/prazos.tsx |
| DELETE | `/prazos/${id}` | client/src/pages/prazos.tsx |
| PUT | `/prazos/${id}/status` | client/src/pages/prazos.tsx |
| POST | `/api/previdenciario/extrair` | client/src/pages/previdenciario.tsx |
| GET | `/api/djen/config` | client/src/pages/robo-djen.tsx |
| POST | `/api/djen/gerar-token` | client/src/pages/robo-djen.tsx |
| GET | `/api/pesquisa/oab?${params}` | client/src/pages/robo-djen.tsx |
| GET | `/api/pesquisa/processo?${params}` | client/src/pages/robo-djen.tsx |
| PUT | `/api/djen/config` | client/src/pages/robo-djen.tsx |
| POST | `/api/djen/clientes` | client/src/pages/robo-djen.tsx |
| DELETE | `/api/djen/clientes/${id}` | client/src/pages/robo-djen.tsx |
| POST | `/api/djen/executar` | client/src/pages/robo-djen.tsx |
| GET | `/api/djen/clientes` | client/src/pages/robo-djen.tsx |
| GET | `/api/djen/publicacoes` | client/src/pages/robo-djen.tsx |
| GET | `/status` | client/src/pages/status.tsx |
| GET | `/status/integracoes` | client/src/pages/status.tsx |
| GET | `/status/banco` | client/src/pages/status.tsx |
| GET | `/api/jwt/status` | client/src/pages/token-generator.tsx |
| POST | `/api/jwt/generate` | client/src/pages/token-generator.tsx |
| GET | `/api/tramitacao/test` | client/src/pages/tramitacao.tsx |
| GET | `/api/tramitacao/clientes?page=${clientePage}&per_page=20` | client/src/pages/tramitacao.tsx |
| GET | `/api/tramitacao/clientes/${selectedCliente.id}` | client/src/pages/tramitacao.tsx |
| GET | `/api/tramitacao/usuarios` | client/src/pages/tramitacao.tsx |
| PUT | `/api/settings/tramitacao_token` | client/src/pages/tramitacao.tsx |
| POST | `/api/tramitacao/notas` | client/src/pages/tramitacao.tsx |
| DELETE | `/api/tramitacao/notas/${id}` | client/src/pages/tramitacao.tsx |
| POST | `/api/tramitacao/sync-publicacoes` | client/src/pages/tramitacao.tsx |
| PATCH | `/api/tramitacao/publicacoes/${id}/lida` | client/src/pages/tramitacao.tsx |
| GET | `/api/settings/tramitacao_token` | client/src/pages/tramitacao.tsx |
| GET | `/api/tramitacao/notas` | client/src/pages/tramitacao.tsx |
| GET | `/api/tramitacao/publicacoes` | client/src/pages/tramitacao.tsx |
| POST | `/oauth/token` | server/routes/assinatura.ts |
| GET | `/certificate` | server/routes/assinatura.ts |
| POST | `/sign/hash` | server/routes/assinatura.ts |
| GET | `/advogado/oab/${cpf}` | server/routes/extra.ts |
| GET | `/advogado/oab/${uf.toUpperCase()}/${inscricao.replace(/\D/g, ` | server/routes/extra.ts |
| GET | `/magistrado?siglaTribunal=${tribunal}` | server/routes/extra.ts |
| GET | `/processos?numeroProcesso=${encodeURIComponent(numero)}` | server/routes/pje.ts |

## 🔌 O que falta no backend
✅ Tudo que o app chama tem rota no projeto (ou o app não usa servidor).

## 💤 Rotas que o app não usa
- POST `/api/importar` — client/public/ferramentas/cacabug/ferramentas/raiox-projetos.js
- GET `/y` — client/public/ferramentas/mini-sk/js/98b-rotas.js
- GET `/api/_erros` — server/cacador-erros.ts
- DELETE `/api/_erros` — server/cacador-erros.ts
- POST `/assinatura/birdid/token` — server/routes/assinatura.ts
- GET `/assinatura/birdid/certificado` — server/routes/assinatura.ts
- POST `/assinatura/vidaas/authorize` — server/routes/assinatura.ts
- POST `/auth/escritorio/refresh` — server/routes/auth-jwt.ts
- POST `/auth/escritorio/logout` — server/routes/auth-jwt.ts
- POST `/collab/rooms/:id/cursor` — server/routes/colaborativo.ts
- GET `/collab/rooms/:id/events` — server/routes/colaborativo.ts
- GET `/collab/rooms/:id/history` — server/routes/colaborativo.ts
- GET `/djen/execucoes` — server/routes/compat.ts
- GET `/processos-monitorados` — server/routes/crud.ts
- POST `/processos-monitorados` — server/routes/crud.ts
- PATCH `/processos-monitorados/:id` — server/routes/crud.ts
- DELETE `/processos-monitorados/:id` — server/routes/crud.ts
- POST `/share/parecer` — server/routes/crud.ts
- POST `/webhooks/tramitacao` — server/routes/crud.ts
- POST `/drive/upload` — server/routes/drive-sync.ts
- GET `/drive/listar` — server/routes/drive-sync.ts
- GET `/drive/download/:fileId` — server/routes/drive-sync.ts
- DELETE `/drive/arquivo/:fileId` — server/routes/drive-sync.ts
- POST `/drive/sync/push` — server/routes/drive-sync.ts
- POST `/drive/oauth/refresh` — server/routes/drive-sync.ts
- GET `/drive/sync/status` — server/routes/drive-sync.ts
- GET `/drive/config/status` — server/routes/drive-sync.ts
- GET `/datajud/tribunais` — server/routes/extra.ts
- POST `/export/word` — server/routes/extra.ts
- POST `/template/vars/preview` — server/routes/extra.ts
- GET `/template/vars/lista` — server/routes/extra.ts
- GET `/export/download-package` — server/routes/extra.ts
- GET `/settings/:key` — server/routes/extra.ts
- PUT `/settings/:key` — server/routes/extra.ts
- GET `/healthz` — server/routes/health.ts
- POST `/integracoes/credenciais` — server/routes/integracoes.ts
- DELETE `/integracoes/credenciais/:sistema` — server/routes/integracoes.ts
- POST `/integracoes/esaj/consulta` — server/routes/integracoes.ts
- POST `/integracoes/projudi/consulta` — server/routes/integracoes.ts
- POST `/integracoes/eproc/consulta` — server/routes/integracoes.ts
- POST `/integracoes/pjud/consulta` — server/routes/integracoes.ts
- GET `/integracoes/sistemas` — server/routes/integracoes.ts
- POST `/integracoes/stf/buscar` — server/routes/integracoes.ts
- POST `/integracoes/stj/buscar` — server/routes/integracoes.ts
- POST `/integracoes/tjsp/processo` — server/routes/integracoes.ts
- POST `/integracoes/tst/buscar` — server/routes/integracoes.ts
- GET `/jurisprudencia/tribunais` — server/routes/jurisprudencia.ts
- POST `/jurisprudencia/processo` — server/routes/jurisprudencia.ts
- POST `/jurisprudencia/buscar-ia` — server/routes/jurisprudencia.ts
- GET `/ollama/status` — server/routes/ollama.ts
- POST `/ollama/ligar` — server/routes/ollama.ts
- POST `/ollama/baixar` — server/routes/ollama.ts
- GET `/pje/consulta/:numero` — server/routes/pje.ts
- POST `/auth/logout` — server/routes/settings.ts
- POST `/settings/database-reconnect` — server/routes/settings.ts
- GET `/perplexity-key-status` — server/routes/settings.ts
- POST `/git-push` — server/routes/settings.ts
- GET `/settings/db-describe/:table` — server/routes/settings.ts
- GET `/health` — server/routes/status.ts
- GET `/status/ia` — server/routes/status.ts

## 🗄️ Banco de dados
- **users** — shared/schema.ts
- **snippets** — shared/schema.ts
- **custom_actions** — shared/schema.ts
- **ementas** — shared/schema.ts
- **ai_history** — shared/schema.ts
- **prompt_templates** — shared/schema.ts
- **doc_templates** — shared/schema.ts
- **shared_pareceres** — shared/schema.ts
- **processos_monitorados** — shared/schema.ts
- **app_settings** — shared/schema.ts
- **tramitacao_publicacoes** — shared/schema.ts
- **escritorios** — shared/schema.ts
- **escritorio_users** — shared/schema.ts
- **prazos** — shared/schema.ts
- **fcm_tokens** — shared/schema.ts
- **docs_sincronizados** — shared/schema.ts
- **assinaturas_digitais** — shared/schema.ts
- **template_var_defs** — shared/schema.ts
- **conversations** — shared/schema.ts
- **messages** — shared/schema.ts

## 🔐 Variáveis de ambiente (configurar no servidor)
- `AI_INTEGRATIONS_GEMINI_API_KEY`
- `AI_INTEGRATIONS_GEMINI_BASE_URL`
- `API_URL`
- `APP_PASSWORD`
- `BASE_PATH`
- `BASE_URL`
- `BIRDID_CLIENT_ID`
- `BIRDID_CLIENT_SECRET`
- `DADOS_EM`
- `DATABASE_URL`
- `DATAJUD_API_KEY`
- `DATAJUD_KEY`
- `ELECTRON_DATA_PATH`
- `ELECTRON_MODE`
- `FAXINA_CODIGO`
- `FAXINA_PORTA`
- `FCM_PROJECT_ID`
- `FCM_SERVER_KEY`
- `GITHUB_STEP_SUMMARY`
- `GOOGLE_DRIVE_ACCESS_TOKEN`
- `GOOGLE_DRIVE_FOLDER_ID`
- `GOOGLE_DRIVE_REFRESH_TOKEN`
- `GOOGLE_DRIVE_TOKEN`
- `GOOGLE_OAUTH_CLIENT_ID`
- `GOOGLE_OAUTH_CLIENT_SECRET`
- `JWT_SECRET`
- `LOCALAPPDATA`
- `LOCAL_DATA_FILE`
- `LOCAL_MODE`
- `LOG_LEVEL`
- `MODE`
- `NODE_ENV`
- `OLLAMA_URL`
- `PASTA_TELA`
- `PDPJ_PEM_PRIVATE_KEY`
- `PONTE_BASE`
- `PONTE_CODIGO`
- `PONTE_PORTA`
- `PORT`
- `PORT_TELA`
- `REPL_ID`
- `SERVER_URL`
- `SESSION_SECRET`
- `TESTE_SAIR`
- `VIDAAS_CLIENT_ID`
- `VIDAAS_CLIENT_SECRET`

_Só os nomes. Os valores (chaves, senhas) nunca vão no código nem no GitHub._

## 🤖 IA usada
- Google Gemini
- OpenAI (ChatGPT)
- generativelanguage.googleapis.com
- api.groq.com
- openrouter.ai
- api.openai.com
- api.anthropic.com
- console.groq.com
- platform.openai.com
- console.anthropic.com

## 🌐 Serviços de fora que ele acessa
- abcdxyz.supabase.co
- accounts.google.com
- aistudio.google.com
- api-dashboard.search.brave.com
- api-publica.datajud.cnj.jus.br
- api.allorigins.win
- api.anthropic.com
- api.bcb.gov.br
- api.codetabs.com
- api.cohere.ai
- api.cors.lol
- api.deepseek.com
- api.dje.tjmg.jus.br
- api.exemplo.com
- api.exemplo.com.br
- api.expo.dev
- api.github.com
- api.groq.com
- api.mistral.ai
- api.npmjs.org
- api.npms.io
- api.openai.com
- api.perplexity.ai
- api.search.brave.com
- api.supabase.com
- api.tavily.com
- api.together.xyz
- api.x.ai
- apiv2.birdid.com.br
- app.tavily.com
- appassets.androidplatform.net
- assistente-juridico.local
- bejewelled-bienenstitch-3f78dd.netlify.app
- birdid.com.br
- bucolic-babka-4c12ea.netlify.app
- calculadorajuridica.com.br
- cdn.jsdelivr.net
- cdn.tailwindcss.com
- cdnjs.cloudflare.com
- certificado.vidaas.com.br
- claude.ai
- cna.oab.org.br
- codeload.github.com
- comunicaapi.pje.jus.br
- console.anthropic.com
- console.cloud.google.com
- console.firebase.google.com
- console.groq.com
- console.mistral.ai
- console.neon.tech
- console.x.ai
- cors-anywhere.herokuapp.com
- corsproxy.io
- dadosabertos.bcb.gov.br
- data.jsdelivr.com
- datajud-wiki.cnj.jus.br
- datajud.cnj.jus.br
- dev.to
- developer.android.com
- developers.google.com
- discuss.ai.google.dev
- domicilio-eletronico.pdpj.jus.br
- duckduckgo.com
- elevenlabs.io
- eproc.trf1.jus.br
- eproc.trf4.jus.br
- eproc.trf5.jus.br
- esaj.tjba.jus.br
- esaj.tjce.jus.br
- esaj.tjsc.jus.br
- esaj.tjsp.jus.br
- esm.sh
- expo.dev
- extrator-juridico.app
- fcm.googleapis.com
- fonts.googleapis.com
- fonts.gstatic.com
- gateway.cloud.pje.jus.br
- gateway.stg.cloud.pje.jus.br
- generativelanguage.googleapis.com

## 📦 Peças principais (dependências)
`@google/genai` · `@hookform/resolvers` · `@radix-ui/react-accordion` · `@radix-ui/react-alert-dialog` · `@radix-ui/react-aspect-ratio` · `@radix-ui/react-avatar` · `@radix-ui/react-checkbox` · `@radix-ui/react-collapsible` · `@radix-ui/react-context-menu` · `@radix-ui/react-dialog` · `@radix-ui/react-dropdown-menu` · `@radix-ui/react-hover-card` · `@radix-ui/react-label` · `@radix-ui/react-menubar` · `@radix-ui/react-navigation-menu` · `@radix-ui/react-popover` · `@radix-ui/react-progress` · `@radix-ui/react-radio-group` · `@radix-ui/react-scroll-area` · `@radix-ui/react-select` · `@radix-ui/react-separator` · `@radix-ui/react-slider` · `@radix-ui/react-slot` · `@radix-ui/react-switch` · `@radix-ui/react-tabs` · `@radix-ui/react-toast` · `@radix-ui/react-toggle` · `@radix-ui/react-toggle-group` · `@radix-ui/react-tooltip` · `@tailwindcss/typography` · `@tailwindcss/vite` · `@tanstack/react-query` · `@tiptap/extension-color` · `@tiptap/extension-font-family` · `@tiptap/extension-heading` · `@tiptap/extension-highlight` · `@tiptap/extension-link` · `@tiptap/extension-paragraph` · `@tiptap/extension-table` · `@tiptap/extension-table-cell` · `@tiptap/extension-table-header` · `@tiptap/extension-table-row` · `@tiptap/extension-text-align` · `@tiptap/extension-text-style` · `@tiptap/extension-underline` · `@tiptap/pm` · `@tiptap/react` · `@tiptap/starter-kit` · `@types/connect-pg-simple` · `@types/express-session` · `@types/jsonwebtoken` · `@types/multer` · `@types/node` · `@types/react` · `@types/react-dom` · `@vitejs/plugin-react` · `adm-zip` · `class-variance-authority` · `clsx` · `cmdk` · `connect-pg-simple` · `cookie-parser` · `cors` · `date-fns` · `docx` · `drizzle-orm` · `drizzle-zod` · `embla-carousel-react` · `express` · `express-rate-limit` · `express-session` · `framer-motion` · `html-entities` · `input-otp` · `jsonwebtoken` · `lucide-react` · `mammoth` · `memorystore` · `msedge-tts` · `multer` · `next-themes` · `openai` · `p-limit` · `p-retry` · `pdfjs-dist` · `pg` · `pino` · `pino-http` · `react` · `react-day-picker` · `react-dom` · `react-hook-form` · `react-icons` · `react-resizable-panels` · `recharts` · `sonner` · `tailwind-merge` · `tailwindcss` · `tesseract.js` · `tw-animate-css` · `vaul` · `vite` · `wouter` · `ws` · `zod`

## 🧹 Arquivos com coisa da Replit
- client/public/ferramentas/ai-studio/js/ferramentas-extras.js
- client/public/ferramentas/ai-studio/js/kits-terminal.js
- client/public/ferramentas/ai-studio/js/receitas-prontas.js
- client/public/ferramentas/ai-studio/js/rodar-projeto.js
- client/public/ferramentas/ai-studio/js/sk-repo.js
- client/public/ferramentas/ai-studio/kits/organizar.py
- client/public/ferramentas/ai-studio/kits/servir.py
- client/public/ferramentas/cacabug/ferramentas/ai-studio/js/ferramentas-extras.js
- client/public/ferramentas/cacabug/ferramentas/ai-studio/js/kits-terminal.js
- client/public/ferramentas/cacabug/ferramentas/ai-studio/js/receitas-prontas.js
- client/public/ferramentas/cacabug/ferramentas/ai-studio/js/rodar-projeto.js
- client/public/ferramentas/cacabug/ferramentas/ai-studio/js/sk-repo.js
- client/public/ferramentas/cacabug/ferramentas/ai-studio/kits/organizar.py
- client/public/ferramentas/cacabug/ferramentas/ai-studio/kits/servir.py
- client/public/ferramentas/cacabug/ferramentas/analisador-projeto.js
- client/public/ferramentas/cacabug/ferramentas/analisador-universal.js
- client/public/ferramentas/cacabug/ferramentas/banco-neon.js
- client/public/ferramentas/cacabug/ferramentas/catalogador.js
- client/public/ferramentas/cacabug/ferramentas/cirurgiao.js
- client/public/ferramentas/cacabug/ferramentas/comparador-versoes.js
- client/public/ferramentas/cacabug/ferramentas/corretor-auto.js
- client/public/ferramentas/cacabug/ferramentas/limpa-projeto.js
- client/public/ferramentas/cacabug/ferramentas/mapeador.js
- client/public/ferramentas/cacabug/ferramentas/meu-chat/js/11-online.js
- client/public/ferramentas/cacabug/ferramentas/meu-chat/js/12-nuvem.js
- client/public/ferramentas/cacabug/ferramentas/meu-chat/js/13-aovivo.js
- client/public/ferramentas/cacabug/ferramentas/meu-chat/js/14-entrada.js
- client/public/ferramentas/cacabug/ferramentas/meu-chat/js/33-contextos.js
- client/public/ferramentas/cacabug/ferramentas/meu-chat/js/38-codigos.js
- client/public/ferramentas/cacabug/ferramentas/meu-chat/js/45-mesa.js
- client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/ferramentas-lista.js
- client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/ferramentas-montadas.js
- client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/guia-maikon.js
- client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/guia-versoes.js
- client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/kits-terminal.js
- client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/playground-replit.js
- client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/reconhecer.js
- client/public/ferramentas/cacabug/ferramentas/meu-chat/sw.js
- client/public/ferramentas/cacabug/ferramentas/montar.py
- client/public/ferramentas/cacabug/ferramentas/oficina-v4.js
- client/public/ferramentas/cacabug/ferramentas/preparador.js
- client/public/ferramentas/cacabug/ferramentas/procurar.js
- client/public/ferramentas/cacabug/ferramentas/projeto-lab.js
- client/public/ferramentas/cacabug/ferramentas/raio-x-pasta.js
- client/public/ferramentas/cacabug/ferramentas/raiox-pacotes.js
- client/public/ferramentas/cacabug/ferramentas/raiox-projetos.js
- client/public/ferramentas/cacabug/ferramentas/raiox-zip.js
- client/public/ferramentas/cacabug/ferramentas/raiox.js
- client/public/ferramentas/cacabug/ferramentas/restaurador.js
- client/public/ferramentas/cacabug/ferramentas/tsx-para-html.js
- client/public/ferramentas/cacabug/ferramentas/um-por-um.js
- client/public/ferramentas/cacabug/js/30-projeto.js
- client/public/ferramentas/cacabug/js/46-limpo.js
- client/public/ferramentas/cacabug/js/47-abrir-github.js
- client/public/ferramentas/cacabug/js/60-comparar.js
- client/public/ferramentas/cacabug/js/80-terminal.js
- client/public/ferramentas/cacabug/js/99-app.js
- client/public/ferramentas/cacabug/js/lib/chat-eco.js
- client/public/ferramentas/cacabug/js/lib/chat-oficial.js
- client/public/ferramentas/cacabug/js/lib/expo-core.js
- client/public/ferramentas/cacabug/js/lib/kits-embutidos.js
- client/public/ferramentas/cacabug/js/lib/plano-core.js
- client/public/ferramentas/cacabug/js/lib/sk-repo.js
- client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/15a-tar.js
- client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/16-lab-ferramentas.js
- client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/60-ferramentas.js
- client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/95-fatiador.js
- client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/96-recuperar.js
- client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/96e-editar.js
- client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/98x-raiox.js
- client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/sk-repo.js
- client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/kit-replit.cjs
- client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/organizar.py
- client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/servir.py
- client/public/ferramentas/meu-chat/js/11-online.js
- client/public/ferramentas/meu-chat/js/12-nuvem.js
- client/public/ferramentas/meu-chat/js/13-aovivo.js
- client/public/ferramentas/meu-chat/js/14-entrada.js
- client/public/ferramentas/meu-chat/js/33-contextos.js
- client/public/ferramentas/meu-chat/js/38-codigos.js
- client/public/ferramentas/meu-chat/js/45-mesa.js
- client/public/ferramentas/meu-chat/js/lib/ferramentas-lista.js
- client/public/ferramentas/meu-chat/js/lib/ferramentas-montadas.js
- client/public/ferramentas/meu-chat/js/lib/guia-maikon.js
- client/public/ferramentas/meu-chat/js/lib/guia-versoes.js
- client/public/ferramentas/meu-chat/js/lib/kits-terminal.js
- client/public/ferramentas/meu-chat/js/lib/playground-replit.js
- client/public/ferramentas/meu-chat/js/lib/reconhecer.js
- client/public/ferramentas/meu-chat/sw.js
- client/public/ferramentas/mini-juridico/js/12-online.js
- client/public/ferramentas/mini-juridico/js/13-nuvem.js
- client/public/ferramentas/mini-juridico/js/14-entrada.js
- client/public/ferramentas/mini-juridico/js/40-conversa.js
- client/public/ferramentas/mini-juridico/js/50-documentos.js
- client/public/ferramentas/mini-juridico/js/56-restaurar.js
- client/public/ferramentas/mini-juridico/js/60-codigos.js
- client/public/ferramentas/mini-juridico/js/70-ferramentas.js
- client/public/ferramentas/mini-juridico/js/80-config.js
- client/public/ferramentas/mini-juridico/js/conta-neon-embutida.js
- client/public/ferramentas/mini-juridico/js/lib/conta-neon.js
- client/public/ferramentas/mini-juridico/js/lib/ferr/banco-neon_html.js
- client/public/ferramentas/mini-juridico/js/lib/ferr/calculadora-sentenca_html.js
- client/public/ferramentas/mini-juridico/js/lib/ferr/token-pdpj_html.js
- client/public/ferramentas/mini-juridico/js/lib/playground-replit.js
- client/public/ferramentas/mini-juridico/js/lib/receitas-prontas.js
- client/public/ferramentas/mini-juridico/js/lib/reconhecer.js
- client/public/ferramentas/mini-juridico/js/lib/sk-backup.js
- client/public/ferramentas/mini-juridico/sw.js
- client/public/ferramentas/mini-sk/js/20-zip.js
- client/public/ferramentas/mini-sk/js/50-tree.js
- client/public/ferramentas/mini-sk/js/70-search.js
- client/public/ferramentas/mini-sk/js/80-ai.js
- client/public/ferramentas/mini-sk/js/86-terminal.js
- client/public/ferramentas/mini-sk/js/86c-termux.js
- client/public/ferramentas/mini-sk/js/86d-kits.js
- client/public/ferramentas/mini-sk/js/86e-atalhos.js
- client/public/ferramentas/mini-sk/js/86i-comandos-cb.js
- client/public/ferramentas/mini-sk/js/87-banco.js
- client/public/ferramentas/mini-sk/js/87b-esquema.js
- client/public/ferramentas/mini-sk/js/87c-ferramentas.js
- client/public/ferramentas/mini-sk/js/87d-ferr-projeto.js
- client/public/ferramentas/mini-sk/js/88-inventario.js
- client/public/ferramentas/mini-sk/js/90-github.js
- client/public/ferramentas/mini-sk/js/91c-projetos-gh.js
- client/public/ferramentas/mini-sk/js/95-pwa.js
- client/public/ferramentas/mini-sk/js/96b-eas.js
- client/public/ferramentas/mini-sk/js/96c-preparar.js
- client/public/ferramentas/mini-sk/js/97-analise.js
- client/public/ferramentas/mini-sk/js/97d-faxina.js
- client/public/ferramentas/mini-sk/js/98g-tudo.js
- client/public/ferramentas/mini-sk/js/98i-oficina.js
- client/public/ferramentas/mini-sk/js/99c-criar-com-ia.js
- client/public/ferramentas/mini-sk/js/lib/expo-core.js
- client/public/ferramentas/mini-sk/js/lib/ferr-embutidas.js
- client/public/ferramentas/mini-sk/js/lib/guia-maikon.js
- client/public/ferramentas/mini-sk/js/lib/nome-por-dentro.js
- client/public/ferramentas/mini-sk/js/lib/plano-core.js
- client/public/ferramentas/mini-sk/js/lib/receita-core.js
- client/public/ferramentas/mini-sk/js/lib/receitas-prontas.js
- client/public/ferramentas/mini-sk/js/lib/sk-backup.js
- client/public/ferramentas/mini-sk/js/lib/suas/comparador.js
- client/public/ferramentas/mini-sk/js/lib/suas/faxina.js
- client/public/ferramentas/mini-sk/js/lib/suas/laboratorio.js
- client/public/ferramentas/mini-sk/js/lib/tabelas-apps-sql.js
- client/public/ferramentas/um-por-um/js/10-projeto.js
- client/public/ferramentas/um-por-um/js/40-ia.js
- client/public/sk-porteiro.js
- client/service-worker.js
- client/src/pages/codigo.tsx
- client/src/pages/legal-assistant.tsx
- electron/main-antigo-1.7.0.js
- server/routes/ai.ts
- service-worker.js

## 🔁 Roteiro para recriar fora da Replit
1. Importar o projeto no Mini SK e tocar em 🏗️ Preparar → ✅ Fazer tudo (tira a Replit, cria os arquivos que faltam).
2. Backend: escolher onde ele vai ficar ligado (Render/Railway grátis) — ou pedir à IA para transformar as rotas em funções do Netlify/Vercel, usando a tabela "O que falta no backend".
3. Banco: criar no Neon ou Supabase e colocar o endereço na variável de ambiente do servidor.
4. Variáveis: cadastrar 46 variável(is) no servidor (lista acima).
5. Testar a prévia; se der erro, 🤖 Mandar os erros para a IA.
6. App: 📲 Instalável (PWA), 📦 APK ou 🖥️ Desktop (.exe) pelo 🏗️ Preparar.

## 🌳 Árvore de arquivos
```
├─ 📁 .github/
│  └─ 📁 workflows/
│     └─ juridico.yml
├─ 📁 client/
│  ├─ 📁 icons/
│  │  ├─ apple-touch-icon.png
│  │  ├─ icon-128.png
│  │  ├─ icon-144.png
│  │  ├─ icon-152.png
│  │  ├─ icon-16.png
│  │  ├─ icon-180.png
│  │  ├─ icon-192.png
│  │  ├─ icon-32.png
│  │  ├─ icon-384.png
│  │  ├─ icon-48.png
│  │  ├─ icon-512.png
│  │  ├─ icon-72.png
│  │  ├─ icon-96.png
│  │  ├─ icon.svg
│  │  ├─ maskable-192.png
│  │  ├─ maskable-512.png
│  │  └─ maskable.svg
│  ├─ 📁 public/
│  │  ├─ 📁 ferramentas/
│  │  │  ├─ 📁 ai-studio/
│  │  │  │  ├─ 📁 icons/
│  │  │  │  │  ├─ icon-192.png
│  │  │  │  │  └─ icon-512.png
│  │  │  │  ├─ 📁 js/
│  │  │  │  │  ├─ ais-tudo.js
│  │  │  │  │  ├─ baixar-seguro.js
│  │  │  │  │  ├─ conversa-celular.js
│  │  │  │  │  ├─ economico.js
│  │  │  │  │  ├─ editor-projeto.js
│  │  │  │  │  ├─ ferramentas-extras.js
│  │  │  │  │  ├─ github-projeto.js
│  │  │  │  │  ├─ juridico-motor.js
│  │  │  │  │  ├─ kits-terminal.js
│  │  │  │  │  ├─ md-vivo.js
│  │  │  │  │  ├─ modo-juridico.js
│  │  │  │  │  ├─ montar-app.js
│  │  │  │  │  ├─ pacotes.js
│  │  │  │  │  ├─ partes-juntar.js
│  │  │  │  │  ├─ pc-acoes.js
│  │  │  │  │  ├─ pc-extras.js
│  │  │  │  │  ├─ ponte-pai.js
│  │  │  │  │  ├─ previa-viva.js
│  │  │  │  │  ├─ receitas-guardar.js
│  │  │  │  │  ├─ receitas-leitor.js
│  │  │  │  │  ├─ receitas-prontas.js
│  │  │  │  │  ├─ receitas.js
│  │  │  │  │  ├─ repo-ais.js
│  │  │  │  │  ├─ rodar-projeto.js
│  │  │  │  │  ├─ saldo-comum.js
│  │  │  │  │  ├─ sk-repo.js
│  │  │  │  │  ├─ tela-compacta.js
│  │  │  │  │  ├─ terminal-chat.js
│  │  │  │  │  ├─ terminal-claro.js
│  │  │  │  │  ├─ voz-ais.js
│  │  │  │  │  ├─ voz-conversa.js
│  │  │  │  │  └─ zip-indice.js
│  │  │  │  ├─ 📁 kits/
│  │  │  │  │  ├─ juntar.py
│  │  │  │  │  ├─ organizar.py
│  │  │  │  │  ├─ servir.py
│  │  │  │  │  ├─ verificar.bat
│  │  │  │  │  ├─ verificar.sh
│  │  │  │  │  └─ voz-francisco.py
│  │  │  │  ├─ 📁 lib/
│  │  │  │  │  ├─ jszip.min.js
│  │  │  │  │  └─ segredos.js
│  │  │  │  └─ index.html
│  │  │  ├─ 📁 cacabug/
│  │  │  │  ├─ 📁 css/
│  │  │  │  │  └─ app.css
│  │  │  │  ├─ 📁 ferramentas/
│  │  │  │  │  ├─ 📁 ai-studio/
│  │  │  │  │  │  ├─ 📁 icons/ …
│  │  │  │  │  │  ├─ 📁 js/ …
│  │  │  │  │  │  ├─ 📁 kits/ …
│  │  │  │  │  │  ├─ 📁 lib/ …
│  │  │  │  │  │  └─ index.html
│  │  │  │  │  ├─ 📁 meu-chat/
│  │  │  │  │  │  ├─ 📁 css/ …
│  │  │  │  │  │  ├─ 📁 docs/ …
│  │  │  │  │  │  ├─ 📁 icons/ …
│  │  │  │  │  │  ├─ 📁 js/ …
│  │  │  │  │  │  ├─ index.html
│  │  │  │  │  │  ├─ LEIA-ME.txt
│  │  │  │  │  │  ├─ manifest.json
│  │  │  │  │  │  ├─ README.md
│  │  │  │  │  │  ├─ sw.js
│  │  │  │  │  │  └─ voz-francisco.py
│  │  │  │  │  ├─ analisador-corretor.js
│  │  │  │  │  ├─ analisador-projeto.js
│  │  │  │  │  ├─ analisador-universal.js
│  │  │  │  │  ├─ banco-neon.js
│  │  │  │  │  ├─ caca-sql.js
│  │  │  │  │  ├─ catalogador.js
│  │  │  │  │  ├─ chaves.js
│  │  │  │  │  ├─ cirurgiao-juridico.js
│  │  │  │  │  ├─ cirurgiao.js
│  │  │  │  │  ├─ colecionador-receitas.js
│  │  │  │  │  ├─ comparador-versoes.js
│  │  │  │  │  ├─ corretor-auto.js
│  │  │  │  │  ├─ dependencias.js
│  │  │  │  │  ├─ desembrulhar.js
│  │  │  │  │  ├─ destravar-html.js
│  │  │  │  │  ├─ dissecador.js
│  │  │  │  │  ├─ dividir-juntar.js
│  │  │  │  │  ├─ gerador-eas.js
│  │  │  │  │  ├─ imagem.js
│  │  │  │  │  ├─ juntador-plus.js
│  │  │  │  │  ├─ leitor-backup.js
│  │  │  │  │  ├─ leitor-md.js
│  │  │  │  │  ├─ leitor.js
│  │  │  │  │  ├─ limpa-projeto.js
│  │  │  │  │  ├─ mapa-rotas.js
│  │  │  │  │  ├─ mapeador.js
│  │  │  │  │  ├─ markdown.js
│  │  │  │  │  ├─ monta-projeto.js
│  │  │  │  │  ├─ montar.py
│  │  │  │  │  ├─ oficina-v4.js
│  │  │  │  │  ├─ ordem.txt
│  │  │  │  │  ├─ playground.js
│  │  │  │  │  ├─ preparador.js
│  │  │  │  │  ├─ procurar.js
│  │  │  │  │  ├─ projeto-lab.js
│  │  │  │  │  ├─ pwa.js
│  │  │  │  │  ├─ raio-x-pasta.js
│  │  │  │  │  ├─ raiox-pacotes.js
│  │  │  │  │  ├─ raiox-projetos.js
│  │  │  │  │  ├─ raiox-zip.js
│  │  │  │  │  ├─ raiox.js
│  │  │  │  │  ├─ restaurador.js
│  │  │  │  │  ├─ scanner-pro.js
│  │  │  │  │  ├─ sem-chiclete.js
│  │  │  │  │  ├─ triagem.js
│  │  │  │  │  ├─ tsx-para-html.js
│  │  │  │  │  └─ um-por-um.js
│  │  │  │  ├─ 📁 icons/
│  │  │  │  │  ├─ icon-192.png
│  │  │  │  │  └─ icon-512.png
│  │  │  │  ├─ 📁 js/
│  │  │  │  │  ├─ 📁 lib/
│  │  │  │  │  │  ├─ chat-eco.js
│  │  │  │  │  │  ├─ chat-oficial.js
│  │  │  │  │  │  ├─ expo-core.js
│  │  │  │  │  │  ├─ kits-embutidos.js
│  │  │  │  │  │  ├─ organizar-core.js
│  │  │  │  │  │  ├─ plano-core.js
│  │  │  │  │  │  └─ sk-repo.js
│  │  │  │  │  ├─ 00-core.js
│  │  │  │  │  ├─ 20-zip.js
│  │  │  │  │  ├─ 30-projeto.js
│  │  │  │  │  ├─ 40-ferramentas.js
│  │  │  │  │  ├─ 45-organizar.js
│  │  │  │  │  ├─ 46-limpo.js
│  │  │  │  │  ├─ 47-abrir-github.js
│  │  │  │  │  ├─ 48-repo.js
│  │  │  │  │  ├─ 50-relatorios.js
│  │  │  │  │  ├─ 60-comparar.js
│  │  │  │  │  ├─ 70-ia.js
│  │  │  │  │  ├─ 80-terminal.js
│  │  │  │  │  ├─ 99-app.js
│  │  │  │  │  ├─ janela-pc.js
│  │  │  │  │  └─ tema.js
│  │  │  │  ├─ 📁 lib/
│  │  │  │  │  ├─ acorn.min.js
│  │  │  │  │  ├─ diff-LICENSE.txt
│  │  │  │  │  ├─ diff.min.js
│  │  │  │  │  ├─ jszip-LICENSE.md
│  │  │  │  │  ├─ jszip.min.js
│  │  │  │  │  └─ pako.min.js
│  │  │  │  ├─ index.html
│  │  │  │  ├─ LEIA-ME.md
│  │  │  │  ├─ manifest.json
│  │  │  │  ├─ README.md
│  │  │  │  └─ sw.js
│  │  │  ├─ 📁 laboratorio-sk/
│  │  │  │  ├─ 📁 ferramentas/
│  │  │  │  │  ├─ 📁 estudio-historias/
│  │  │  │  │  │  ├─ 📁 css/ …
│  │  │  │  │  │  ├─ 📁 icones/ …
│  │  │  │  │  │  ├─ 📁 js/ …
│  │  │  │  │  │  ├─ 📁 kits/ …
│  │  │  │  │  │  ├─ index.html
│  │  │  │  │  │  ├─ instalar-voz-clonada.bat
│  │  │  │  │  │  ├─ LEIA-ME.md
│  │  │  │  │  │  ├─ manifest.json
│  │  │  │  │  │  ├─ sw.js
│  │  │  │  │  │  ├─ voz-clonada.py
│  │  │  │  │  │  └─ voz-francisco.py
│  │  │  │  │  ├─ 📁 laboratorio-projetos/
│  │  │  │  │  │  ├─ 📁 css/ …
│  │  │  │  │  │  ├─ 📁 ferramentas/ …
│  │  │  │  │  │  ├─ 📁 js/ …
│  │  │  │  │  │  ├─ 📁 kits/ …
│  │  │  │  │  │  ├─ 📁 lib/ …
│  │  │  │  │  │  ├─ cb1.png
│  │  │  │  │  │  ├─ index.html
│  │  │  │  │  │  ├─ LEIA-ME.txt
│  │  │  │  │  │  └─ README.md
│  │  │  │  │  ├─ 📁 lib/
│  │  │  │  │  │  └─ jszip.min.js
│  │  │  │  │  ├─ 📁 navegador-sk/
│  │  │  │  │  │  ├─ 📁 css/ …
│  │  │  │  │  │  ├─ 📁 icones/ …
│  │  │  │  │  │  ├─ 📁 js/ …
│  │  │  │  │  │  ├─ index.html
│  │  │  │  │  │  ├─ LEIA-ME.md
│  │  │  │  │  │  ├─ manifest.json
│  │  │  │  │  │  └─ sw.js
│  │  │  │  │  ├─ backup-pc.html
│  │  │  │  │  ├─ banco-neon.html
│  │  │  │  │  ├─ chat-leve.html
│  │  │  │  │  ├─ colador-links.html
│  │  │  │  │  ├─ colecionador.html
│  │  │  │  │  ├─ comparador.html
│  │  │  │  │  ├─ desmontador-backup.html
│  │  │  │  │  ├─ desmontador-codigo.html
│  │  │  │  │  ├─ faxina-projetos.html
│  │  │  │  │  ├─ laboratorio.html
│  │  │  │  │  ├─ meu-caminho.html
│  │  │  │  │  ├─ monta-projeto.html
│  │  │  │  │  ├─ montador-universal.html
│  │  │  │  │  ├─ organizador-codigos.html
│  │  │  │  │  ├─ raio-x-zip.html
│  │  │  │  │  ├─ testador-apis.html
│  │  │  │  │  └─ testar-ia.html
│  │  │  │  └─ index.html
│  │  │  ├─ 📁 lib/
│  │  │  │  └─ jszip.min.js
│  │  │  ├─ 📁 meu-chat/
│  │  │  │  ├─ 📁 css/
│  │  │  │  │  └─ app.css
│  │  │  │  ├─ 📁 docs/
│  │  │  │  │  ├─ cacabug.md
│  │  │  │  │  ├─ laboratorio.md
│  │  │  │  │  ├─ meuchat.md
│  │  │  │  │  ├─ minisk.md
│  │  │  │  │  └─ sk-juridico-html.md
│  │  │  │  ├─ 📁 icons/
│  │  │  │  │  ├─ icon-192.png
│  │  │  │  │  └─ icon-512.png
│  │  │  │  ├─ 📁 js/
│  │  │  │  │  ├─ 📁 lib/
│  │  │  │  │  │  ├─ cofre-arquivo.js
│  │  │  │  │  │  ├─ ferramentas-lista.js
│  │  │  │  │  │  ├─ ferramentas-montadas.js
│  │  │  │  │  │  ├─ guia-maikon.js
│  │  │  │  │  │  ├─ guia-versoes.js
│  │  │  │  │  │  ├─ jszip.min.js
│  │  │  │  │  │  ├─ kits-terminal.js
│  │  │  │  │  │  ├─ nuvem-neon.js
│  │  │  │  │  │  ├─ playground-replit.js
│  │  │  │  │  │  ├─ reconhecer.js
│  │  │  │  │  │  ├─ saldo-comum.js
│  │  │  │  │  │  ├─ segredos.js
│  │  │  │  │  │  └─ voz-conversa.js
│  │  │  │  │  ├─ 00-base.js
│  │  │  │  │  ├─ 10-banco.js
│  │  │  │  │  ├─ 11-online.js
│  │  │  │  │  ├─ 12-nuvem.js
│  │  │  │  │  ├─ 13-aovivo.js
│  │  │  │  │  ├─ 14-entrada.js
│  │  │  │  │  ├─ 16-ver-nuvem.js
│  │  │  │  │  ├─ 20-provedores.js
│  │  │  │  │  ├─ 30-memoria.js
│  │  │  │  │  ├─ 33-contextos.js
│  │  │  │  │  ├─ 34-guia.js
│  │  │  │  │  ├─ 35-jeito.js
│  │  │  │  │  ├─ 36-gasto.js
│  │  │  │  │  ├─ 37-arquivos.js
│  │  │  │  │  ├─ 37-limpo.js
│  │  │  │  │  ├─ 38-codigos.js
│  │  │  │  │  ├─ 38-voz-conversa.js
│  │  │  │  │  ├─ 39-qr.js
│  │  │  │  │  ├─ 40-voz.js
│  │  │  │  │  ├─ 41-pronto.js
│  │  │  │  │  ├─ 42-testar.js
│  │  │  │  │  ├─ 43-links.js
│  │  │  │  │  ├─ 44-docs.js
│  │  │  │  │  ├─ 45-mesa.js
│  │  │  │  │  ├─ 50-internet.js
│  │  │  │  │  ├─ 60-previa.js
│  │  │  │  │  ├─ 70-texto.js
│  │  │  │  │  ├─ 80-chat.js
│  │  │  │  │  ├─ 85-config.js
│  │  │  │  │  ├─ 86-ver-arquivo.js
│  │  │  │  │  ├─ 87-cofre.js
│  │  │  │  │  ├─ 88-repo-terminal.js
│  │  │  │  │  ├─ 89-kits.js
│  │  │  │  │  ├─ 90-backup.js
│  │  │  │  │  ├─ 91-restaurar.js
│  │  │  │  │  ├─ 95-ponte-lab.js
│  │  │  │  │  ├─ 99-app.js
│  │  │  │  │  ├─ janela-pc.js
│  │  │  │  │  └─ nuvem-embutida.js
│  │  │  │  ├─ index.html
│  │  │  │  ├─ LEIA-ME.txt
│  │  │  │  ├─ manifest.json
│  │  │  │  ├─ README.md
│  │  │  │  ├─ sw.js
│  │  │  │  └─ voz-francisco.py
│  │  │  ├─ 📁 mini-juridico/
│  │  │  │  ├─ 📁 css/
│  │  │  │  │  └─ app.css
│  │  │  │  ├─ 📁 ferramentas/
│  │  │  │  │  ├─ 📁 estudio-historias/
│  │  │  │  │  │  ├─ 📁 css/ …
│  │  │  │  │  │  ├─ 📁 icones/ …
│  │  │  │  │  │  ├─ 📁 js/ …
│  │  │  │  │  │  ├─ 📁 kits/ …
│  │  │  │  │  │  ├─ index.html
│  │  │  │  │  │  ├─ instalar-voz-clonada.bat
│  │  │  │  │  │  ├─ LEIA-ME.md
│  │  │  │  │  │  ├─ manifest.json
│  │  │  │  │  │  ├─ voz-clonada.py
│  │  │  │  │  │  └─ voz-francisco.py
│  │  │  │  │  ├─ 📁 lib/
│  │  │  │  │  │  └─ jszip.min.js
│  │  │  │  │  ├─ 📁 navegador-sk/
│  │  │  │  │  │  ├─ 📁 css/ …
│  │  │  │  │  │  ├─ 📁 icones/ …
│  │  │  │  │  │  ├─ 📁 js/ …
│  │  │  │  │  │  ├─ index.html
│  │  │  │  │  │  ├─ LEIA-ME.md
│  │  │  │  │  │  └─ manifest.json
│  │  │  │  │  ├─ banco-neon.html
│  │  │  │  │  ├─ calculadora-sentenca.html
│  │  │  │  │  ├─ colador.html
│  │  │  │  │  ├─ comunicacoes.html
│  │  │  │  │  ├─ conversor-indices.html
│  │  │  │  │  ├─ datajud.html
│  │  │  │  │  ├─ extrator-juridico.html
│  │  │  │  │  ├─ extrator-regras.html
│  │  │  │  │  ├─ extrator.html
│  │  │  │  │  ├─ gerenciador-chaves.html
│  │  │  │  │  ├─ leitor-md.html
│  │  │  │  │  ├─ limpador.html
│  │  │  │  │  ├─ mapa-rotas.html
│  │  │  │  │  ├─ montador-padroes.html
│  │  │  │  │  ├─ montador.html
│  │  │  │  │  ├─ perito.html
│  │  │  │  │  ├─ testar-ia.html
│  │  │  │  │  ├─ token-pdpj.html
│  │  │  │  │  ├─ transcrever.html
│  │  │  │  │  └─ um-por-um.html
│  │  │  │  ├─ 📁 icons/
│  │  │  │  │  ├─ icon-192.png
│  │  │  │  │  └─ icon-512.png
│  │  │  │  ├─ 📁 js/
│  │  │  │  │  ├─ 📁 lib/
│  │  │  │  │  │  ├─ 📁 ferr/ …
│  │  │  │  │  │  ├─ conta-neon.js
│  │  │  │  │  │  ├─ nuvem-neon.js
│  │  │  │  │  │  ├─ playground-replit.js
│  │  │  │  │  │  ├─ previa-viva.js
│  │  │  │  │  │  ├─ receitas-guardar.js
│  │  │  │  │  │  ├─ receitas-leitor.js
│  │  │  │  │  │  ├─ receitas-prontas.js
│  │  │  │  │  │  ├─ reconhecer.js
│  │  │  │  │  │  ├─ saldo-comum.js
│  │  │  │  │  │  ├─ segredos.js
│  │  │  │  │  │  └─ sk-backup.js
│  │  │  │  │  ├─ 00-core.js
│  │  │  │  │  ├─ 02-tema.js
│  │  │  │  │  ├─ 10-ia.js
│  │  │  │  │  ├─ 11-saldo.js
│  │  │  │  │  ├─ 12-online.js
│  │  │  │  │  ├─ 12-voz.js
│  │  │  │  │  ├─ 13-nuvem.js
│  │  │  │  │  ├─ 14-entrada.js
│  │  │  │  │  ├─ 15-importar.js
│  │  │  │  │  ├─ 16-internet.js
│  │  │  │  │  ├─ 17-banco.js
│  │  │  │  │  ├─ 18-texto.js
│  │  │  │  │  ├─ 19-bd.js
│  │  │  │  │  ├─ 20-processar.js
│  │  │  │  │  ├─ 21-motor.js
│  │  │  │  │  ├─ 22-drive.js
│  │  │  │  │  ├─ 23-processar-abas.js
│  │  │  │  │  ├─ 25-regras.js
│  │  │  │  │  ├─ 30-editor.js
│  │  │  │  │  ├─ 35-docx.js
│  │  │  │  │  ├─ 40-conversa.js
│  │  │  │  │  ├─ 42-voz-conversa.js
│  │  │  │  │  ├─ 45-clientes.js
│  │  │  │  │  ├─ 50-documentos.js
│  │  │  │  │  ├─ 52-github.js
│  │  │  │  │  ├─ 55-biblioteca.js
│  │  │  │  │  ├─ 56-restaurar.js
│  │  │  │  │  ├─ 60-codigos.js
│  │  │  │  │  ├─ 70-ferramentas.js
│  │  │  │  │  ├─ 72-terminal-pc.js
│  │  │  │  │  ├─ 80-config.js
│  │  │  │  │  ├─ 99-app.js
│  │  │  │  │  ├─ conta-neon-embutida.js
│  │  │  │  │  ├─ janela-pc.js
… (420 linhas a mais)
```
