# 🧬 Receita para recriar: SK Jurídico — Assistente IA

_Gerada sem IA, lendo 996 arquivo(s). Serve para remontar este app como HTML modular — com qualquer IA, um arquivo por vez._

## 1. O que é

- **Nome:** SK Jurídico — Assistente IA
- **Partes de código:** 818 (203 tela, 566 logica, 33 servidor, 2 dados, 14 estilo)
- **Tem servidor (rotas /api):** sim — veja o passo do servidor
- **Peças de fora (bibliotecas):**  + JSON.stringify(principal) + ,  + q + u + q + , @capacitor/cli, @google/genai, @neondatabase/serverless, @radix-ui/react-accordion, @radix-ui/react-alert-dialog, @radix-ui/react-aspect-ratio, @radix-ui/react-avatar, @radix-ui/react-checkbox, @radix-ui/react-collapsible, @radix-ui/react-context-menu, @radix-ui/react-dialog, @radix-ui/react-dropdown-menu, @radix-ui/react-hover-card, @radix-ui/react-label, @radix-ui/react-menubar, @radix-ui/react-navigation-menu, @radix-ui/react-popover, @radix-ui/react-progress, @radix-ui/react-radio-group, @radix-ui/react-scroll-area, @radix-ui/react-select, @radix-ui/react-separator, @radix-ui/react-slider, @radix-ui/react-slot, @radix-ui/react-switch, @radix-ui/react-tabs, @radix-ui/react-toast, @radix-ui/react-toggle…

## 2. Estrutura modular proposta

```
index.html            ← a página; chama os módulos NA ORDEM
css/app.css           ← o visual
js/00-core.js         ← a "locomotiva": cria window.APP (registrar, guardar, avisar)
js/10-schema.js       ← dados (era shared/schema.ts)
js/15-db.js           ← dados (era shared/db.ts)
js/20-build-server.js ← logica (era build-server.mjs)
js/25-capacitor-config.js← logica (era capacitor.config.ts)
js/30-cacador-erros.js← 🐞 CAÇADOR DE ERROS — só observa, não muda nada no Jurídico. Anota soz (era client/public/cacador-erros.js)
js/35-ais-tudo.js     ← AI Studio — ais-tudo.js (08/12-L) 🌓 Claro/escuro com um toque (só os  (era client/public/ferramentas/ai-studio/js/ais-tudo.js)
js/40-baixar-seguro.js← AI Studio — baixar-seguro.js (11/12-A): todo "baixar" do app passa por (era client/public/ferramentas/ai-studio/js/baixar-seguro.js)
js/45-conversa-celular.js← AI Studio — conversa-celular.js · 🗨 CONVERSA MAIS FÁCIL NO CELULAR (0 (era client/public/ferramentas/ai-studio/js/conversa-celular.js)
js/50-economico.js    ← 💰 Modo econômico — AI Studio (04/12) O que mais gastava crédito: mand (era client/public/ferramentas/ai-studio/js/economico.js)
js/55-editor-projeto.js← 💻 Editor ↔ Projeto ↔ Terminal — AI Studio (04/12) O 💻 Editor agora t (era client/public/ferramentas/ai-studio/js/editor-projeto.js)
js/60-ferramentas-extras.js← AI Studio — ferramentas-extras.js (10/12-G): as ferramentas soltas ago (era client/public/ferramentas/ai-studio/js/ferramentas-extras.js)
js/65-github-projeto.js← AI Studio — github-projeto.js (10/12): 🐙 PROJETO DO GITHUB, igual ao  (era client/public/ferramentas/ai-studio/js/github-projeto.js)
js/70-juridico-motor.js← AI Studio — juridico-motor.js (gerado da Oficina SK; + regras regex):  (era client/public/ferramentas/ai-studio/js/juridico-motor.js)
js/75-kits-terminal.js← Kits do terminal (Meu Chat): voz, servir, juntar, dividir, faxina — em (era client/public/ferramentas/ai-studio/js/kits-terminal.js)
js/80-md-vivo.js      ← 📑 MD VIVO — AI Studio (17/12): o .md aparece arrumado (igual o Mini S (era client/public/ferramentas/ai-studio/js/md-vivo.js)
js/85-modo-juridico.js← AI Studio — modo-juridico.js (13/12-A) · ⚖️ MODO JURÍDICO O mesmo jeit (era client/public/ferramentas/ai-studio/js/modo-juridico.js)
js/90-montar-app.js   ← AI Studio — montar-app.js (21/12-X) · 🧱 MONTAR APP: o jeito fácil de  (era client/public/ferramentas/ai-studio/js/montar-app.js)
js/91-pacotes.js      ← AI Studio — pacotes.js (05/12) 📚 PACOTES DE INSTRUÇÃO que você LIGA q (era client/public/ferramentas/ai-studio/js/pacotes.js)
js/92-partes-juntar.js← AI Studio — partes-juntar.js · ✂️ DIVIDIR e 🧩 JUNTAR, DENTRO do chat  (era client/public/ferramentas/ai-studio/js/partes-juntar.js)
js/93-pc-acoes.js     ← AI Studio — pc-acoes.js (01/12) ⚡ AÇÕES NO TERMINAL, num toque — o "te (era client/public/ferramentas/ai-studio/js/pc-acoes.js)
js/94-pc-extras.js    ← logica (era client/public/ferramentas/ai-studio/js/pc-extras.js)
js/95-ponte-pai.js    ← 🔗 Ponte com quem abriu o AI Studio (Caça-Bug, jurídico…) — 04/12 Fala (era client/public/ferramentas/ai-studio/js/ponte-pai.js)
js/96-previa-viva.js  ← AI Studio — previa-viva.js (11/12-A) · 👁 PRÉVIA QUE RODA PROJETO MODU (era client/public/ferramentas/ai-studio/js/previa-viva.js)
js/97-receitas-guardar.js← 💾 GUARDAR E PUXAR AS RECEITAS — igual no AI Studio, no Caça-Bug, no M (era client/public/ferramentas/ai-studio/js/receitas-guardar.js)
js/98-receitas-leitor.js← receitas-leitor.js (13/12-A) · 📜 lê receita de QUALQUER jeito que a I (era client/public/ferramentas/ai-studio/js/receitas-leitor.js)
js/98-receitas-prontas.js← AI Studio — receitas-prontas.js (13/12): as receitas que já vêm dentro (era client/public/ferramentas/ai-studio/js/receitas-prontas.js)
js/98-receitas.js     ← logica (era client/public/ferramentas/ai-studio/js/receitas.js)
js/98-repo-ais.js     ← AI Studio — repo-ais.js (05/12): ☁️ o repositório do GitHub como banco (era client/public/ferramentas/ai-studio/js/repo-ais.js)
js/98-rodar-projeto.js← ▶ Rodar meu projeto · 🧩 Juntar num HTML — AI Studio (04/12) Um lugar  (era client/public/ferramentas/ai-studio/js/rodar-projeto.js)
js/98-saldo-comum.js  ← 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você col (era client/public/ferramentas/ai-studio/js/saldo-comum.js)
js/98-sk-repo.js      ← ☁️ REPOSITÓRIO COMO BANCO — comum aos apps (05/12) Igual ao da Replit: (era client/public/ferramentas/ai-studio/js/sk-repo.js)
js/98-tela-compacta.js← AI Studio — tela-compacta.js (06/12-J) Mais espaço para ver a conversa (era client/public/ferramentas/ai-studio/js/tela-compacta.js)
js/98-terminal-chat.js← AI Studio — terminal-chat.js (06/12-I) · ⌨️ TERMINAL NO CHAT (liga e d (era client/public/ferramentas/ai-studio/js/terminal-chat.js)
js/98-terminal-claro.js← AI Studio — terminal-claro.js (21/12-X) 1) No tema CLARO o terminal fi (era client/public/ferramentas/ai-studio/js/terminal-claro.js)
js/98-voz-ais.js      ← AI Studio — voz-ais.js (05/12): liga o 🎙 Conversar por voz (SK_VOZ) n (era client/public/ferramentas/ai-studio/js/voz-ais.js)
js/98-voz-conversa.js ← 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/1 (era client/public/ferramentas/ai-studio/js/voz-conversa.js)
js/98-zip-indice.js   ← 📑 Índice do zip — AI Studio (04/12) Antes de mandar um projeto .zip p (era client/public/ferramentas/ai-studio/js/zip-indice.js)
js/98-juntar.js       ← -*- coding: utf-8 -*- (era client/public/ferramentas/ai-studio/kits/juntar.py)
js/98-organizar.js    ← -*- coding: utf-8 -*- (era client/public/ferramentas/ai-studio/kits/organizar.py)
js/98-servir.js       ← -*- coding: utf-8 -*- (era client/public/ferramentas/ai-studio/kits/servir.py)
js/98-voz-francisco.js← !/usr/bin/env python3 -*- coding: utf-8 -*- (era client/public/ferramentas/ai-studio/kits/voz-francisco.py)
js/98-segredos.js     ← 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem par (era client/public/ferramentas/ai-studio/lib/segredos.js)
js/98-ais-tudo.js     ← AI Studio — ais-tudo.js (08/12-L) 🌓 Claro/escuro com um toque (só os  (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/ais-tudo.js)
js/98-baixar-seguro.js← AI Studio — baixar-seguro.js (11/12-A): todo "baixar" do app passa por (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/baixar-seguro.js)
js/98-conversa-celular.js← AI Studio — conversa-celular.js · 🗨 CONVERSA MAIS FÁCIL NO CELULAR (0 (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/conversa-celular.js)
js/98-economico.js    ← 💰 Modo econômico — AI Studio (04/12) O que mais gastava crédito: mand (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/economico.js)
js/98-editor-projeto.js← 💻 Editor ↔ Projeto ↔ Terminal — AI Studio (04/12) O 💻 Editor agora t (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/editor-projeto.js)
js/98-ferramentas-extras.js← AI Studio — ferramentas-extras.js (10/12-G): as ferramentas soltas ago (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/ferramentas-extras.js)
js/98-github-projeto.js← AI Studio — github-projeto.js (10/12): 🐙 PROJETO DO GITHUB, igual ao  (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/github-projeto.js)
js/98-juridico-motor.js← AI Studio — juridico-motor.js (gerado da Oficina SK; + regras regex):  (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/juridico-motor.js)
js/98-kits-terminal.js← Kits do terminal (Meu Chat): voz, servir, juntar, dividir, faxina — em (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/kits-terminal.js)
js/98-md-vivo.js      ← 📑 MD VIVO — AI Studio (17/12): o .md aparece arrumado (igual o Mini S (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/md-vivo.js)
js/98-modo-juridico.js← AI Studio — modo-juridico.js (13/12-A) · ⚖️ MODO JURÍDICO O mesmo jeit (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/modo-juridico.js)
js/98-pacotes.js      ← AI Studio — pacotes.js (05/12) 📚 PACOTES DE INSTRUÇÃO que você LIGA q (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/pacotes.js)
js/98-partes-juntar.js← AI Studio — partes-juntar.js · ✂️ DIVIDIR e 🧩 JUNTAR, DENTRO do chat  (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/partes-juntar.js)
js/98-pc-acoes.js     ← AI Studio — pc-acoes.js (01/12) ⚡ AÇÕES NO TERMINAL, num toque — o "te (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/pc-acoes.js)
js/98-pc-extras.js    ← logica (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/pc-extras.js)
js/98-ponte-pai.js    ← 🔗 Ponte com quem abriu o AI Studio (Caça-Bug, jurídico…) — 04/12 Fala (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/ponte-pai.js)
js/98-previa-viva.js  ← AI Studio — previa-viva.js (11/12-A) · 👁 PRÉVIA QUE RODA PROJETO MODU (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/previa-viva.js)
js/98-receitas-guardar.js← 💾 GUARDAR E PUXAR AS RECEITAS — igual no AI Studio, no Caça-Bug, no M (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/receitas-guardar.js)
js/98-receitas-leitor.js← receitas-leitor.js (13/12-A) · 📜 lê receita de QUALQUER jeito que a I (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/receitas-leitor.js)
js/98-receitas-prontas.js← AI Studio — receitas-prontas.js (13/12): as receitas que já vêm dentro (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/receitas-prontas.js)
js/98-receitas.js     ← logica (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/receitas.js)
js/98-repo-ais.js     ← AI Studio — repo-ais.js (05/12): ☁️ o repositório do GitHub como banco (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/repo-ais.js)
js/98-rodar-projeto.js← ▶ Rodar meu projeto · 🧩 Juntar num HTML — AI Studio (04/12) Um lugar  (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/rodar-projeto.js)
js/98-saldo-comum.js  ← 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você col (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/saldo-comum.js)
js/98-sk-repo.js      ← ☁️ REPOSITÓRIO COMO BANCO — comum aos apps (05/12) Igual ao da Replit: (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/sk-repo.js)
js/98-tela-compacta.js← AI Studio — tela-compacta.js (06/12-J) Mais espaço para ver a conversa (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/tela-compacta.js)
js/98-terminal-chat.js← AI Studio — terminal-chat.js (06/12-I) · ⌨️ TERMINAL NO CHAT (liga e d (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/terminal-chat.js)
js/98-terminal-claro.js← AI Studio — terminal-claro.js (18/12-U) 1) No tema CLARO o terminal fi (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/terminal-claro.js)
js/98-voz-ais.js      ← AI Studio — voz-ais.js (05/12): liga o 🎙 Conversar por voz (SK_VOZ) n (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/voz-ais.js)
js/98-voz-conversa.js ← 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/1 (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/voz-conversa.js)
js/98-zip-indice.js   ← 📑 Índice do zip — AI Studio (04/12) Antes de mandar um projeto .zip p (era client/public/ferramentas/cacabug/ferramentas/ai-studio/js/zip-indice.js)
js/98-juntar.js       ← -*- coding: utf-8 -*- (era client/public/ferramentas/cacabug/ferramentas/ai-studio/kits/juntar.py)
js/98-organizar.js    ← -*- coding: utf-8 -*- (era client/public/ferramentas/cacabug/ferramentas/ai-studio/kits/organizar.py)
js/98-servir.js       ← -*- coding: utf-8 -*- (era client/public/ferramentas/cacabug/ferramentas/ai-studio/kits/servir.py)
js/98-voz-francisco.js← !/usr/bin/env python3 -*- coding: utf-8 -*- (era client/public/ferramentas/cacabug/ferramentas/ai-studio/kits/voz-francisco.py)
js/98-segredos.js     ← 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem par (era client/public/ferramentas/cacabug/ferramentas/ai-studio/lib/segredos.js)
js/98-analisador-corretor.js← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era client/public/ferramentas/cacabug/ferramentas/analisador-corretor.js)
js/98-analisador-projeto.js← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era client/public/ferramentas/cacabug/ferramentas/analisador-projeto.js)
js/98-analisador-universal.js← Ferramenta do Caça-Bug — gerada a partir do HTML original (não edite a (era client/public/ferramentas/cacabug/ferramentas/analisador-universal.js)
js/98-banco-neon.js   ← Ferramenta do Caça-Bug 2.9 — veio do AI Studio (estava solta lá, sem f (era client/public/ferramentas/cacabug/ferramentas/banco-neon.js)
js/98-caca-sql.js     ← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era client/public/ferramentas/cacabug/ferramentas/caca-sql.js)
js/98-catalogador.js  ← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era client/public/ferramentas/cacabug/ferramentas/catalogador.js)
js/98-chaves.js       ← Ferramenta do Caça-Bug 2.9 — veio do AI Studio (estava solta lá, sem f (era client/public/ferramentas/cacabug/ferramentas/chaves.js)
js/98-cirurgiao-juridico.js← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era client/public/ferramentas/cacabug/ferramentas/cirurgiao-juridico.js)
js/98-cirurgiao.js    ← Ferramenta do Caça-Bug — gerada a partir do HTML original (não edite a (era client/public/ferramentas/cacabug/ferramentas/cirurgiao.js)
js/98-colecionador-receitas.js← Ferramenta do Caça-Bug 2.22 (era client/public/ferramentas/cacabug/ferramentas/colecionador-receitas.js)
js/98-comparador-versoes.js← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era client/public/ferramentas/cacabug/ferramentas/comparador-versoes.js)
js/98-corretor-auto.js← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era client/public/ferramentas/cacabug/ferramentas/corretor-auto.js)
js/98-dependencias.js ← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era client/public/ferramentas/cacabug/ferramentas/dependencias.js)
js/98-desembrulhar.js ← Ferramenta do Caça-Bug — vinda do Laboratório (16/11) (era client/public/ferramentas/cacabug/ferramentas/desembrulhar.js)
js/98-destravar-html.js← Ferramenta do Caça-Bug 2.20 — veio do Mini SK (13/12) (era client/public/ferramentas/cacabug/ferramentas/destravar-html.js)
js/98-dissecador.js   ← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era client/public/ferramentas/cacabug/ferramentas/dissecador.js)
js/98-dividir-juntar.js← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era client/public/ferramentas/cacabug/ferramentas/dividir-juntar.js)
js/98-gerador-eas.js  ← Ferramenta do Caça-Bug — gerada a partir do HTML original (não edite a (era client/public/ferramentas/cacabug/ferramentas/gerador-eas.js)
js/98-imagem.js       ← Ferramenta do Caça-Bug 2.9 — veio do AI Studio (estava solta lá, sem f (era client/public/ferramentas/cacabug/ferramentas/imagem.js)
js/98-juntador-plus.js← Ferramenta do Caça-Bug 2.20 — veio do Mini SK (13/12) (era client/public/ferramentas/cacabug/ferramentas/juntador-plus.js)
js/98-leitor-backup.js← Ferramenta do Caça-Bug 2.9 — veio do AI Studio (estava solta lá, sem f (era client/public/ferramentas/cacabug/ferramentas/leitor-backup.js)
js/98-leitor-md.js    ← Ferramenta do Caça-Bug 2.31 (17/12) (era client/public/ferramentas/cacabug/ferramentas/leitor-md.js)
js/98-leitor.js       ← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era client/public/ferramentas/cacabug/ferramentas/leitor.js)
js/98-limpa-projeto.js← Ferramenta do Caça-Bug 2.20 — veio do Mini SK (13/12) (era client/public/ferramentas/cacabug/ferramentas/limpa-projeto.js)
js/98-mapeador.js     ← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era client/public/ferramentas/cacabug/ferramentas/mapeador.js)
js/98-markdown.js     ← Ferramenta do Caça-Bug 2.9 — veio do AI Studio (estava solta lá, sem f (era client/public/ferramentas/cacabug/ferramentas/markdown.js)
js/98-base.js         ← Meu Chat — 00-base.js: peças comuns (MC) (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/00-base.js)
js/98-banco.js        ← Meu Chat — 10-banco.js: onde tudo fica guardado (IndexedDB do aparelho (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/10-banco.js)
js/98-online.js       ← Meu Chat — 11-online.js · ☁️ MODO ONLINE (IGUAL À REPLIT) (19/11) Ante (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/11-online.js)
js/98-nuvem.js        ← Meu Chat — 12-nuvem.js · ☁️ NUVEM (Supabase) — 17/11 - O chat continua (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/12-nuvem.js)
js/98-aovivo.js       ← Meu Chat — 13-aovivo.js · ⚡ AO VIVO (20/11) O que você escreve num apa (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/13-aovivo.js)
js/98-entrada.js      ← Meu Chat — 14-entrada.js · 🔑 TELA DE LOGIN NA ENTRADA (17/11) Igual à (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/14-entrada.js)
js/98-ver-nuvem.js    ← Meu Chat — 16-ver-nuvem.js · 📊 VER A NUVEM (20/11) Uma janela para CO (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/16-ver-nuvem.js)
js/98-provedores.js   ← Meu Chat — 20-provedores.js: conversar com as IAs (Gemini, Groq, OpenR (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/20-provedores.js)
js/98-memoria.js      ← Meu Chat — 30-memoria.js: 🧠 a memória que vai junto em TODA conversa. (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/30-memoria.js)
js/98-contextos.js    ← Meu Chat — 33-contextos.js: 📌 CONTEXTOS — "cartões" de assunto que vo (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/33-contextos.js)
js/98-guia.js         ← 🧭 Painel do Guia (16/11): o que é cada app do Maikon, a versão atual  (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/34-guia.js)
js/98-jeito.js        ← Meu Chat — 35-jeito.js: 🎭 O JEITO DE CADA IA. Para não ter "mudança d (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/35-jeito.js)
js/98-gasto.js        ← Meu Chat — 36-gasto.js · 💰 QUANTO GASTOU (17/11) Igual ao da Monica:  (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/36-gasto.js)
js/98-arquivos.js     ← Meu Chat — 37-arquivos.js · 📎 ARQUIVOS, 📦 ZIP e 🔤 ACENTOS (17/11) - (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/37-arquivos.js)
js/98-limpo.js        ← Meu Chat — 37-limpo.js (05/12) 🧹 SEM COMANDO INTERNO: um toque deslig (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/37-limpo.js)
js/98-codigos.js      ← Meu Chat — 38-codigos.js · 🧪 MEUS CÓDIGOS (17/11) Igual ao playground (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/38-codigos.js)
js/98-voz-conversa.js ← Meu Chat — 38-voz-conversa.js (05/12): liga o 🎙 Conversar por voz (SK (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/38-voz-conversa.js)
js/98-qr.js           ← Meu Chat — 39-qr.js · 🔳 LER QR CODE (17/11) Aponta a câmera (ou escol (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/39-qr.js)
js/98-voz.js          ← Meu Chat — 40-voz.js: 🎤 falar (ditado) e 🔊 ouvir a resposta. 🔊 DOIS (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/40-voz.js)
js/98-pronto.js       ← Meu Chat — 41-pronto.js · 🔔 AVISO DE "RESPOSTA PRONTA" (18/11) Para o (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/41-pronto.js)
js/98-testar.js       ← Meu Chat — 42-testar.js · 🧪 TESTAR O CÓDIGO AQUI DENTRO (a "sandbox") (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/42-testar.js)
js/98-links.js        ← Meu Chat — 43-links.js · 🔗 LINKS E NAVEGADOR INTERNO (18/11) Um "cola (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/43-links.js)
js/98-docs.js         ← Meu Chat — 44-docs.js · 📄 DOCUMENTAÇÃO DOS PROJETOS (18/11) Cada proj (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/44-docs.js)
js/98-mesa.js         ← Meu Chat — 45-mesa.js · 🧰 MESA DO LADO (18/11) — para tela grande (co (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/45-mesa.js)
js/98-internet.js     ← Meu Chat — 50-internet.js: 🌐 pesquisar e 🔗 ler links. - Gemini e Cla (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/50-internet.js)
js/98-previa.js       ← Meu Chat — 60-previa.js: 👁 ver o código funcionando, na hora. - HTML: (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/60-previa.js)
js/98-texto.js        ← Meu Chat — 70-texto.js: mostra a resposta da IA bonitinha (negrito, li (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/70-texto.js)
js/98-chat.js         ← Meu Chat — 80-chat.js: a conversa (mensagens, fotos, mandar, parar, li (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/80-chat.js)
js/98-config.js       ← Meu Chat — 85-config.js: ⚙️ chaves das IAs, modelo, busca, voz, instru (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/85-config.js)
js/98-cofre.js        ← Meu Chat — 87-cofre.js: 🔐 Cofre de chaves. Mostra cada chave guardada (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/87-cofre.js)
js/98-repo-terminal.js← logica (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/88-repo-terminal.js)
js/98-kits.js         ← Meu Chat — 89-kits.js (08/12-B) · 🧰 KITS NO TERMINAL + ✂️ DIVIDIR / � (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/89-kits.js)
js/98-backup.js       ← Meu Chat — 90-backup.js: 💾 backup de tudo (conversas + memória + ajus (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/90-backup.js)
js/98-restaurar.js    ← Meu Chat — 91-restaurar.js · ♻️ RESTAURAR QUALQUER BACKUP (18/11) O ⤒  (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/91-restaurar.js)
js/98-ponte-lab.js    ← 🔬 Ponte com o Laboratório: quando o Meu Chat está DENTRO do Laboratór (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/95-ponte-lab.js)
js/98-janela-pc.js    ← 🖥 JANELA DO PC (18/11) — igual ao Mini SK para PC: um botão para a ja (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/janela-pc.js)
js/98-cofre-arquivo.js← 🔐 Arquivo de chaves do Maikon — o MESMO formato no Mini SK, no Meu Ch (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/cofre-arquivo.js)
js/98-ferramentas-lista.js← lista das ferramentas sem IA (20/11) — usada pela 🧰 Mesa (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/ferramentas-lista.js)
js/98-ferramentas-montadas.js← Meu Chat — ferramentas MONTADAS (04/12, Caça-Bug 2.9) Antes cada ferra (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/ferramentas-montadas.js)
js/98-guia-maikon.js  ← 🧭 Guia das ferramentas do Maikon — o MESMO texto em todos os apps (Mi (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/guia-maikon.js)
js/98-guia-versoes.js ← 🧭 Guia das VERSÕES — o que é cada app do Maikon, qual a versão atual, (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/guia-versoes.js)
js/98-kits-terminal.js← Kits do terminal (Meu Chat): voz, servir, juntar, dividir, faxina — em (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/kits-terminal.js)
js/98-nuvem-neon.js   ← 🐘 Nuvem pelo NEON (17/11) — usada pelo Meu Chat e pelo SK Jurídico HT (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/nuvem-neon.js)
js/98-playground-replit.js← logica (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/playground-replit.js)
js/98-reconhecer.js   ← ♻️ RECONHECER (18/11) — a mesma peça no Meu Chat, no SK Jurídico HTML  (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/reconhecer.js)
js/98-saldo-comum.js  ← 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você col (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/saldo-comum.js)
js/98-segredos.js     ← 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem par (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/segredos.js)
js/98-voz-conversa.js ← 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/1 (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/voz-conversa.js)
js/98-nuvem-embutida.js← ☁️ SUPABASE EMBUTIDO (17/11 · 20/11: projeto do Maikon, conta maikonmg (era client/public/ferramentas/cacabug/ferramentas/meu-chat/js/nuvem-embutida.js)
js/98-voz-francisco.js← !/usr/bin/env python3 -*- coding: utf-8 -*- (era client/public/ferramentas/cacabug/ferramentas/meu-chat/voz-francisco.py)
js/98-monta-projeto.js← Ferramenta do Caça-Bug 2.20 — veio do Mini SK (13/12) (era client/public/ferramentas/cacabug/ferramentas/monta-projeto.js)
js/98-montar.js       ← Monta ferramentas/*.js do Caça-Bug a partir dos HTML originais (sem me (era client/public/ferramentas/cacabug/ferramentas/montar.py)
js/98-oficina-v4.js   ← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era client/public/ferramentas/cacabug/ferramentas/oficina-v4.js)
js/98-playground.js   ← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era client/public/ferramentas/cacabug/ferramentas/playground.js)
js/98-preparador.js   ← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era client/public/ferramentas/cacabug/ferramentas/preparador.js)
js/98-procurar.js     ← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era client/public/ferramentas/cacabug/ferramentas/procurar.js)
js/98-projeto-lab.js  ← Ferramenta do Caça-Bug — gerada a partir do HTML original (não edite a (era client/public/ferramentas/cacabug/ferramentas/projeto-lab.js)
js/98-pwa.js          ← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era client/public/ferramentas/cacabug/ferramentas/pwa.js)
js/98-raio-x-pasta.js ← Ferramenta do Caça-Bug 2.20 — veio do Mini SK (13/12) (era client/public/ferramentas/cacabug/ferramentas/raio-x-pasta.js)
js/98-raiox-pacotes.js← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era client/public/ferramentas/cacabug/ferramentas/raiox-pacotes.js)
js/98-raiox-zip.js    ← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era client/public/ferramentas/cacabug/ferramentas/raiox-zip.js)
js/98-raiox.js        ← Ferramenta do Caça-Bug — vinda do Laboratório (16/11) (era client/public/ferramentas/cacabug/ferramentas/raiox.js)
js/98-restaurador.js  ← Ferramenta do Caça-Bug 2.9 — veio do AI Studio (estava solta lá, sem f (era client/public/ferramentas/cacabug/ferramentas/restaurador.js)
js/98-scanner-pro.js  ← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era client/public/ferramentas/cacabug/ferramentas/scanner-pro.js)
js/98-sem-chiclete.js ← Ferramenta do Caça-Bug 2.20 — veio do Mini SK (13/12) (era client/public/ferramentas/cacabug/ferramentas/sem-chiclete.js)
js/98-triagem.js      ← Ferramenta do Caça-Bug — gerada a partir do HTML original (não edite a (era client/public/ferramentas/cacabug/ferramentas/triagem.js)
js/98-tsx-para-html.js← Ferramenta do Caça-Bug 2.20 — veio do Mini SK (13/12) (era client/public/ferramentas/cacabug/ferramentas/tsx-para-html.js)
js/98-um-por-um.js    ← Ferramenta do Caça-Bug 2.32 (17/12) (era client/public/ferramentas/cacabug/ferramentas/um-por-um.js)
js/98-zip.js          ← Caça-Bug — 20-zip.js (o mesmo do Mini SK) Lê e cria arquivos .zip SEM  (era client/public/ferramentas/cacabug/js/20-zip.js)
js/98-projeto.js      ← Caça-Bug — 30-projeto.js Projetos: importar (.zip, arquivos soltos ou  (era client/public/ferramentas/cacabug/js/30-projeto.js)
js/98-ferramentas.js  ← Caça-Bug — 40-ferramentas.js Abre cada ferramenta (Cirurgião, Projeto  (era client/public/ferramentas/cacabug/js/40-ferramentas.js)
js/98-organizar.js    ← Caça-Bug — 45-organizar.js Aba 🗂️ Organizar: pega o projeto em uso (a (era client/public/ferramentas/cacabug/js/45-organizar.js)
js/98-limpo.js        ← Caça-Bug 1.4 — 46-limpo.js · 🧼 ZIP LIMPO (16/11) Projeto baixado da R (era client/public/ferramentas/cacabug/js/46-limpo.js)
js/98-abrir-github.js ← Caça-Bug 2.0 — 47-abrir-github.js (03/12) ▶ ABRIR O APP: roda um proje (era client/public/ferramentas/cacabug/js/47-abrir-github.js)
js/98-repo.js         ← Caça-Bug — 48-repo.js (05/12): ☁️ o repositório do GitHub como banco ( (era client/public/ferramentas/cacabug/js/48-repo.js)
js/98-relatorios.js   ← Caça-Bug — 50-relatorios.js 📋 Relatórios guardados: cada análise fica (era client/public/ferramentas/cacabug/js/50-relatorios.js)
js/98-comparar.js     ← Caça-Bug — 60-comparar.js ⚖️ Comparar versões: escolha 2 ou mais proje (era client/public/ferramentas/cacabug/js/60-comparar.js)
js/98-ia.js           ← Caça-Bug — 70-ia.js · 🤖 IA O MEU CHAT aqui dentro: as suas chaves (Ge (era client/public/ferramentas/cacabug/js/70-ia.js)
js/98-terminal.js     ← Caça-Bug 1.4 — 80-terminal.js · 💻 TERMINAL DE VERDADE (16/11) O mesmo (era client/public/ferramentas/cacabug/js/80-terminal.js)
js/98-janela-pc.js    ← 🖥 JANELA DO PC (18/11) — igual ao Mini SK para PC: um botão para a ja (era client/public/ferramentas/cacabug/js/janela-pc.js)
js/98-chat-eco.js     ← gerado por embutir.py: o app "eco" inteiro num texto, para abrir com s (era client/public/ferramentas/cacabug/js/lib/chat-eco.js)
js/98-chat-oficial.js ← gerado por embutir.py: o app "oficial" inteiro num texto, para abrir c (era client/public/ferramentas/cacabug/js/lib/chat-oficial.js)
js/98-expo-core.js    ← expo-core.js — ☁️ Consertar um projeto EXPO para gerar APK pelo EAS Us (era client/public/ferramentas/cacabug/js/lib/expo-core.js)
js/98-kits-embutidos.js← Kits do terminal embutidos (gerado) — funcionam mesmo abrindo o Caça-B (era client/public/ferramentas/cacabug/js/lib/kits-embutidos.js)
js/98-organizar-core.js← logica (era client/public/ferramentas/cacabug/js/lib/organizar-core.js)
js/98-plano-core.js   ← logica (era client/public/ferramentas/cacabug/js/lib/plano-core.js)
js/98-sk-repo.js      ← ☁️ REPOSITÓRIO COMO BANCO — comum aos apps (05/12) Igual ao da Replit: (era client/public/ferramentas/cacabug/js/lib/sk-repo.js)
js/98-tema.js         ← 🎨 TEMA — trocar as cores do app (18/11). O mesmo arquivo em todos os  (era client/public/ferramentas/cacabug/js/tema.js)
js/98-base.js         ← Estúdio de Histórias — 00-base.js: peças comuns (banco no aparelho, av (era client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/00-base.js)
js/98-ia.js           ← Estúdio de Histórias — 10-ia.js: chama a IA (Gemini, Groq, OpenRouter  (era client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/10-ia.js)
js/98-caso.js         ← Estúdio de Histórias — 20-caso.js: contar o caso (falando ou escrevend (era client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/20-caso.js)
js/98-roteiro.js      ← Estúdio de Histórias — 30-roteiro.js: ver e mudar as cenas do roteiro (era client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/30-roteiro.js)
js/98-voz.js          ← Estúdio de Histórias — 40-voz.js: quem narra cada cena. 🎙️ a sua voz  (era client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/40-voz.js)
js/98-som.js          ← Estúdio de Histórias — 42-som.js: deixar a voz gravada limpa e "de loc (era client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/42-som.js)
js/98-voz-ia.js       ← Estúdio de Histórias — 44-voz-ia.js: outras vozes para narrar. 🤖 Voz  (era client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/44-voz-ia.js)
js/98-musica.js       ← Estúdio de Histórias — 46-musica.js: música de fundo criada pelo própr (era client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/46-musica.js)
js/98-voz-clonada.js  ← Estúdio de Histórias — 47-voz-clonada.js: 🧬 a SUA voz falando qualque (era client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/47-voz-clonada.js)
js/98-imagens.js      ← Estúdio de Histórias — 50-imagens.js: uma imagem para cada cena (criad (era client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/50-imagens.js)
js/98-imagens-ia.js   ← Estúdio de Histórias — 52-imagens-ia.js: criar imagens com IA, adaptad (era client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/52-imagens-ia.js)
js/98-video.js        ← Estúdio de Histórias — 60-video.js: junta voz + imagens + legenda e gr (era client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/60-video.js)
js/98-config.js       ← Estúdio de Histórias — 70-config.js: chave da IA e projeto (era client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/70-config.js)
js/98-arrumar.js      ← Estúdio de Histórias — 75-arrumar.js: 🧰 Arrumar tudo / 🧹 Faxina. PC  (era client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/75-arrumar.js)
js/98-inicio.js       ← Estúdio de Histórias — 90-inicio.js: abre o último projeto e liga as a (era client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/90-inicio.js)
js/98-voz-clonada.js  ← -*- coding: utf-8 -*- (era client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/voz-clonada.py)
js/98-voz-francisco.js← !/usr/bin/env python3 -*- coding: utf-8 -*- (era client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/voz-francisco.py)
js/98-casca.js        ← js/00-casca.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/00-casca.js)
js/98-importar.js     ← js/02-importar.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/02-importar.js)
js/98-dependencias.js ← js/03-dependencias.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/03-dependencias.js)
js/98-analisar.js     ← js/04-analisar.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/04-analisar.js)
js/98-plano.js        ← js/05-plano.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/05-plano.js)
js/98-05a-markdown.js ← js/05a-markdown.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/05a-markdown.js)
js/98-scripts.js      ← js/06-scripts.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/06-scripts.js)
js/98-06b-scripts-fim.js← js/06b-scripts-fim.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/06b-scripts-fim.js)
js/98-terminal.js     ← js/07-terminal.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/07-terminal.js)
js/98-07a-busca-npm.js← js/07a-busca-npm.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/07a-busca-npm.js)
js/98-exportar.js     ← js/08-exportar.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/08-exportar.js)
js/98-integracao.js   ← js/09-integracao.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/09-integracao.js)
js/98-celular.js      ← js/10-celular.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/10-celular.js)
js/98-lab-base.js     ← js/11-lab-base.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/11-lab-base.js)
js/98-lab-mapa.js     ← js/12-lab-mapa.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/12-lab-mapa.js)
js/98-lab-previa.js   ← js/13-lab-previa.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/13-lab-previa.js)
js/98-lab-pesquisa.js ← js/14-lab-pesquisa.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/14-lab-pesquisa.js)
js/98-lab-comparar.js ← js/15-lab-comparar.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/15-lab-comparar.js)
js/98-15a-tar.js      ← js/15a-tar.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/15a-tar.js)
js/98-lab-ferramentas.js← js/16-lab-ferramentas.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/16-lab-ferramentas.js)
js/98-lab-termux.js   ← LABORATÓRIO 2 — 17-lab-termux.js · 💻 TERMINAL DE VERDADE (16/11) Troc (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/17-lab-termux.js)
js/98-lab-desmontar.js← js/18-lab-desmontar.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/18-lab-desmontar.js)
js/98-base.js         ← Laboratório — 00-base.js: peças comuns (LB) (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/00-base.js)
js/98-banco.js        ← Laboratório — 10-banco.js: os projetos guardados no aparelho (IndexedD (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/10-banco.js)
js/98-importar.js     ← Laboratório — 20-importar.js: traz um projeto (.zip, .tar.gz, pasta, u (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/20-importar.js)
js/98-analise.js      ← Laboratório — 30-analise.js: lê o projeto INTEIRO (vários arquivos ou  (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/30-analise.js)
js/98-plano.js        ← Laboratório — 40-plano.js: o PLANO MACRO do projeto, em .md (para ler  (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/40-plano.js)
js/98-comparar.js     ← Laboratório — 50-comparar.js: ⚖️ A (o que funciona) × B (o que não fun (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/50-comparar.js)
js/98-ferramentas.js  ← Laboratório — 60-ferramentas.js: 🧰 AS SUAS FERRAMENTAS NUM LUGAR SÓ.  (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/60-ferramentas.js)
js/98-ia.js           ← Laboratório — 70-ia.js: 🤖 IA — o MEU CHAT aqui dentro (chat livre, do (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/70-ia.js)
js/98-memoria.js      ← Laboratório — 75-memoria.js: 📒 MEMÓRIA — o caderno de cada projeto (e (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/75-memoria.js)
js/98-terminal.js     ← Laboratório — 80-terminal.js: 💻 TERMINAL DE VERDADE — com a MESMA lóg (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/80-terminal.js)
js/98-lab-ponte.js    ← Laboratório — 90-lab-ponte.js: a "tomada" que deixa as ferramentas do  (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/90-lab-ponte.js)
js/98-lab-base.js     ← 91-lab-base.js (veio do Laboratório antigo) — o que ele entende como " (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/91-lab-base.js)
js/98-lab-mapa.js     ← js/12-lab-mapa.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/92-lab-mapa.js)
js/98-lab-previa.js   ← js/13-lab-previa.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/93-lab-previa.js)
js/98-lab-desmontar.js← js/18-lab-desmontar.js (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/94-lab-desmontar.js)
js/98-fatiador.js     ← Laboratório — 95-fatiador.js: ✂️ FATIADOR INTELIGENTE Pega um arquivo  (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/95-fatiador.js)
js/98-recuperar.js    ← Laboratório — 96-recuperar.js: ♻️ RECUPERADOR DE BACKUP Abre os backup (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/96-recuperar.js)
js/98-96e-editar.js   ← Laboratório — 96e-editar.js: ✏️ EDITAR (04/12) O que faltava para CONS (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/96e-editar.js)
js/98-96f-ponte-studio.js← Laboratório — 96f-ponte-studio.js (04/12-C) Deixa o 💬 AI Studio (aba  (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/96f-ponte-studio.js)
js/98-96g-repo.js     ← Laboratório — 96g-repo.js (05/12): ☁️ o repositório do GitHub como ban (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/96g-repo.js)
js/98-brincar.js      ← Laboratório — 97-brincar.js: 🧸 BRINCAR (o laboratório de brinquedo, p (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/97-brincar.js)
js/98-combinar.js     ← Laboratório — 98-combinar.js: 🧬 COMBINAR — pegar pedaços de códigos d (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/98-combinar.js)
js/98-98w-desembrulhar.js← Laboratório — 98w-desembrulhar.js: 📦 DESEMBRULHAR — tira de volta os  (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/98w-desembrulhar.js)
js/98-98x-raiox.js    ← Laboratório — 98x-raiox.js: 🔍 RAIO-X DE APK e de .EXE (e de zip de pr (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/98x-raiox.js)
js/98-98x2-raiox-mais.js← Laboratório — 98x2-raiox-mais.js: 🔍 RAIO-X, parte 2 (17/11) — tirar i (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/98x2-raiox-mais.js)
js/98-98y-grupos.js   ← Laboratório — 98y-grupos.js: 🧩 GRUPOS — seus códigos HTML trabalhando (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/98y-grupos.js)
js/98-98z-navegar.js  ← Laboratório — 98z-navegar.js: barrinha NO TOPO (ao lado da versão) com (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/98z-navegar.js)
js/98-sk-repo.js      ← ☁️ REPOSITÓRIO COMO BANCO — comum aos apps (05/12) Igual ao da Replit: (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/sk-repo.js)
js/98-tema.js         ← 🎨 TEMA — trocar as cores do app (18/11). O mesmo arquivo em todos os  (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/tema.js)
js/98-juntar.js       ← -*- coding: utf-8 -*- (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/juntar.py)
js/98-kit-replit.js   ← !/usr/bin/env node (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/kit-replit.cjs)
js/98-organizar.js    ← -*- coding: utf-8 -*- (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/organizar.py)
js/98-ferramentas.js  ← Caça-Bug — 40-ferramentas.js Abre cada ferramenta (Cirurgião, Projeto  (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/receita-montar/js/40-ferramentas.js)
js/98-montar.js       ← -*- coding: utf-8 -*- (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/receita-montar/montar.py)
js/98-servir.js       ← -*- coding: utf-8 -*- (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/servir.py)
js/98-voz-francisco.js← !/usr/bin/env python3 -*- coding: utf-8 -*- (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/voz-francisco.py)
js/98-base.js         ← Navegador SK — 00-base.js: peças comuns (era client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/js/00-base.js)
js/98-busca.js        ← Navegador SK — 10-busca.js: busca o site. No APK: direto (o Android nã (era client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/js/10-busca.js)
js/98-traducao.js     ← Navegador SK — 20-traducao.js: traduz para o português, de graça (trad (era client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/js/20-traducao.js)
js/98-leitura.js      ← Navegador SK — 30-leitura.js: tira só o texto principal da página (mod (era client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/js/30-leitura.js)
js/98-pagina.js       ← Navegador SK — 40-pagina.js: mostra o site aqui dentro (🌐 Página) ou  (era client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/js/40-pagina.js)
js/98-guardar.js      ← Navegador SK — 50-guardar.js: favoritos, histórico, páginas guardadas  (era client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/js/50-guardar.js)
js/98-inicio.js       ← Navegador SK — 90-inicio.js: liga os botões e reabre a última página ( (era client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/js/90-inicio.js)
js/98-base.js         ← Meu Chat — 00-base.js: peças comuns (MC) (era client/public/ferramentas/meu-chat/js/00-base.js)
js/98-banco.js        ← Meu Chat — 10-banco.js: onde tudo fica guardado (IndexedDB do aparelho (era client/public/ferramentas/meu-chat/js/10-banco.js)
js/98-online.js       ← Meu Chat — 11-online.js · ☁️ MODO ONLINE (IGUAL À REPLIT) (19/11) Ante (era client/public/ferramentas/meu-chat/js/11-online.js)
js/98-nuvem.js        ← Meu Chat — 12-nuvem.js · ☁️ NUVEM (Supabase) — 17/11 - O chat continua (era client/public/ferramentas/meu-chat/js/12-nuvem.js)
js/98-aovivo.js       ← Meu Chat — 13-aovivo.js · ⚡ AO VIVO (20/11) O que você escreve num apa (era client/public/ferramentas/meu-chat/js/13-aovivo.js)
js/98-entrada.js      ← Meu Chat — 14-entrada.js · 🔑 TELA DE LOGIN NA ENTRADA (17/11) Igual à (era client/public/ferramentas/meu-chat/js/14-entrada.js)
js/98-ver-nuvem.js    ← Meu Chat — 16-ver-nuvem.js · 📊 VER A NUVEM (20/11) Uma janela para CO (era client/public/ferramentas/meu-chat/js/16-ver-nuvem.js)
js/98-provedores.js   ← Meu Chat — 20-provedores.js: conversar com as IAs (Gemini, Groq, OpenR (era client/public/ferramentas/meu-chat/js/20-provedores.js)
js/98-memoria.js      ← Meu Chat — 30-memoria.js: 🧠 a memória que vai junto em TODA conversa. (era client/public/ferramentas/meu-chat/js/30-memoria.js)
js/98-contextos.js    ← Meu Chat — 33-contextos.js: 📌 CONTEXTOS — "cartões" de assunto que vo (era client/public/ferramentas/meu-chat/js/33-contextos.js)
js/98-guia.js         ← 🧭 Painel do Guia (16/11): o que é cada app do Maikon, a versão atual  (era client/public/ferramentas/meu-chat/js/34-guia.js)
js/98-jeito.js        ← Meu Chat — 35-jeito.js: 🎭 O JEITO DE CADA IA. Para não ter "mudança d (era client/public/ferramentas/meu-chat/js/35-jeito.js)
js/98-gasto.js        ← Meu Chat — 36-gasto.js · 💰 QUANTO GASTOU (17/11) Igual ao da Monica:  (era client/public/ferramentas/meu-chat/js/36-gasto.js)
js/98-arquivos.js     ← Meu Chat — 37-arquivos.js · 📎 ARQUIVOS, 📦 ZIP e 🔤 ACENTOS (17/11) - (era client/public/ferramentas/meu-chat/js/37-arquivos.js)
js/98-limpo.js        ← Meu Chat — 37-limpo.js (05/12) 🧹 SEM COMANDO INTERNO: um toque deslig (era client/public/ferramentas/meu-chat/js/37-limpo.js)
js/98-codigos.js      ← Meu Chat — 38-codigos.js · 🧪 MEUS CÓDIGOS (17/11) Igual ao playground (era client/public/ferramentas/meu-chat/js/38-codigos.js)
js/98-voz-conversa.js ← Meu Chat — 38-voz-conversa.js (05/12): liga o 🎙 Conversar por voz (SK (era client/public/ferramentas/meu-chat/js/38-voz-conversa.js)
js/98-qr.js           ← Meu Chat — 39-qr.js · 🔳 LER QR CODE (17/11) Aponta a câmera (ou escol (era client/public/ferramentas/meu-chat/js/39-qr.js)
js/98-voz.js          ← Meu Chat — 40-voz.js: 🎤 falar (ditado) e 🔊 ouvir a resposta. 🔊 DOIS (era client/public/ferramentas/meu-chat/js/40-voz.js)
js/98-pronto.js       ← Meu Chat — 41-pronto.js · 🔔 AVISO DE "RESPOSTA PRONTA" (18/11) Para o (era client/public/ferramentas/meu-chat/js/41-pronto.js)
js/98-testar.js       ← Meu Chat — 42-testar.js · 🧪 TESTAR O CÓDIGO AQUI DENTRO (a "sandbox") (era client/public/ferramentas/meu-chat/js/42-testar.js)
js/98-links.js        ← Meu Chat — 43-links.js · 🔗 LINKS E NAVEGADOR INTERNO (18/11) Um "cola (era client/public/ferramentas/meu-chat/js/43-links.js)
js/98-docs.js         ← Meu Chat — 44-docs.js · 📄 DOCUMENTAÇÃO DOS PROJETOS (18/11) Cada proj (era client/public/ferramentas/meu-chat/js/44-docs.js)
js/98-mesa.js         ← Meu Chat — 45-mesa.js · 🧰 MESA DO LADO (18/11) — para tela grande (co (era client/public/ferramentas/meu-chat/js/45-mesa.js)
js/98-internet.js     ← Meu Chat — 50-internet.js: 🌐 pesquisar e 🔗 ler links. - Gemini e Cla (era client/public/ferramentas/meu-chat/js/50-internet.js)
js/98-previa.js       ← Meu Chat — 60-previa.js: 👁 ver o código funcionando, na hora. - HTML: (era client/public/ferramentas/meu-chat/js/60-previa.js)
js/98-texto.js        ← Meu Chat — 70-texto.js: mostra a resposta da IA bonitinha (negrito, li (era client/public/ferramentas/meu-chat/js/70-texto.js)
js/98-chat.js         ← Meu Chat — 80-chat.js: a conversa (mensagens, fotos, mandar, parar, li (era client/public/ferramentas/meu-chat/js/80-chat.js)
js/98-config.js       ← Meu Chat — 85-config.js: ⚙️ chaves das IAs, modelo, busca, voz, instru (era client/public/ferramentas/meu-chat/js/85-config.js)
js/98-ver-arquivo.js  ← Meu Chat — 86-ver-arquivo.js (19/12-A) · 👁 VER O ARQUIVO INTEIRO, SEM (era client/public/ferramentas/meu-chat/js/86-ver-arquivo.js)
js/98-cofre.js        ← Meu Chat — 87-cofre.js: 🔐 Cofre de chaves. Mostra cada chave guardada (era client/public/ferramentas/meu-chat/js/87-cofre.js)
js/98-repo-terminal.js← logica (era client/public/ferramentas/meu-chat/js/88-repo-terminal.js)
js/98-kits.js         ← Meu Chat — 89-kits.js (08/12-B) · 🧰 KITS NO TERMINAL + ✂️ DIVIDIR / � (era client/public/ferramentas/meu-chat/js/89-kits.js)
js/98-backup.js       ← Meu Chat — 90-backup.js: 💾 backup de tudo (conversas + memória + ajus (era client/public/ferramentas/meu-chat/js/90-backup.js)
js/98-restaurar.js    ← Meu Chat — 91-restaurar.js · ♻️ RESTAURAR QUALQUER BACKUP (18/11) O ⤒  (era client/public/ferramentas/meu-chat/js/91-restaurar.js)
js/98-ponte-lab.js    ← 🔬 Ponte com o Laboratório: quando o Meu Chat está DENTRO do Laboratór (era client/public/ferramentas/meu-chat/js/95-ponte-lab.js)
js/98-janela-pc.js    ← 🖥 JANELA DO PC (18/11) — igual ao Mini SK para PC: um botão para a ja (era client/public/ferramentas/meu-chat/js/janela-pc.js)
js/98-cofre-arquivo.js← 🔐 Arquivo de chaves do Maikon — o MESMO formato no Mini SK, no Meu Ch (era client/public/ferramentas/meu-chat/js/lib/cofre-arquivo.js)
js/98-ferramentas-lista.js← lista das ferramentas sem IA (20/11) — usada pela 🧰 Mesa (era client/public/ferramentas/meu-chat/js/lib/ferramentas-lista.js)
js/98-ferramentas-montadas.js← Meu Chat — ferramentas MONTADAS (04/12, Caça-Bug 2.9) Antes cada ferra (era client/public/ferramentas/meu-chat/js/lib/ferramentas-montadas.js)
js/98-guia-maikon.js  ← 🧭 Guia das ferramentas do Maikon — o MESMO texto em todos os apps (Mi (era client/public/ferramentas/meu-chat/js/lib/guia-maikon.js)
js/98-guia-versoes.js ← 🧭 Guia das VERSÕES — o que é cada app do Maikon, qual a versão atual, (era client/public/ferramentas/meu-chat/js/lib/guia-versoes.js)
js/98-kits-terminal.js← Kits do terminal (Meu Chat): voz, servir, juntar, dividir, faxina — em (era client/public/ferramentas/meu-chat/js/lib/kits-terminal.js)
js/98-nuvem-neon.js   ← 🐘 Nuvem pelo NEON (17/11) — usada pelo Meu Chat e pelo SK Jurídico HT (era client/public/ferramentas/meu-chat/js/lib/nuvem-neon.js)
js/98-playground-replit.js← logica (era client/public/ferramentas/meu-chat/js/lib/playground-replit.js)
js/98-reconhecer.js   ← ♻️ RECONHECER (18/11) — a mesma peça no Meu Chat, no SK Jurídico HTML  (era client/public/ferramentas/meu-chat/js/lib/reconhecer.js)
js/98-saldo-comum.js  ← 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você col (era client/public/ferramentas/meu-chat/js/lib/saldo-comum.js)
js/98-segredos.js     ← 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem par (era client/public/ferramentas/meu-chat/js/lib/segredos.js)
js/98-voz-conversa.js ← 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/1 (era client/public/ferramentas/meu-chat/js/lib/voz-conversa.js)
js/98-nuvem-embutida.js← ☁️ SUPABASE EMBUTIDO (17/11 · 20/11: projeto do Maikon, conta maikonmg (era client/public/ferramentas/meu-chat/js/nuvem-embutida.js)
js/98-voz-francisco.js← !/usr/bin/env python3 -*- coding: utf-8 -*- (era client/public/ferramentas/meu-chat/voz-francisco.py)
js/98-base.js         ← Estúdio de Histórias — 00-base.js: peças comuns (banco no aparelho, av (era client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/00-base.js)
js/98-ia.js           ← Estúdio de Histórias — 10-ia.js: chama a IA (Gemini, Groq, OpenRouter  (era client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/10-ia.js)
js/98-caso.js         ← Estúdio de Histórias — 20-caso.js: contar o caso (falando ou escrevend (era client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/20-caso.js)
js/98-roteiro.js      ← Estúdio de Histórias — 30-roteiro.js: ver e mudar as cenas do roteiro (era client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/30-roteiro.js)
js/98-voz.js          ← Estúdio de Histórias — 40-voz.js: quem narra cada cena. 🎙️ a sua voz  (era client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/40-voz.js)
js/98-som.js          ← Estúdio de Histórias — 42-som.js: deixar a voz gravada limpa e "de loc (era client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/42-som.js)
js/98-voz-ia.js       ← Estúdio de Histórias — 44-voz-ia.js: outras vozes para narrar. 🤖 Voz  (era client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/44-voz-ia.js)
js/98-musica.js       ← Estúdio de Histórias — 46-musica.js: música de fundo criada pelo própr (era client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/46-musica.js)
js/98-voz-clonada.js  ← Estúdio de Histórias — 47-voz-clonada.js: 🧬 a SUA voz falando qualque (era client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/47-voz-clonada.js)
js/98-imagens.js      ← Estúdio de Histórias — 50-imagens.js: uma imagem para cada cena (criad (era client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/50-imagens.js)
js/98-imagens-ia.js   ← Estúdio de Histórias — 52-imagens-ia.js: criar imagens com IA, adaptad (era client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/52-imagens-ia.js)
js/98-video.js        ← Estúdio de Histórias — 60-video.js: junta voz + imagens + legenda e gr (era client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/60-video.js)
js/98-config.js       ← Estúdio de Histórias — 70-config.js: chave da IA e projeto (era client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/70-config.js)
js/98-arrumar.js      ← Estúdio de Histórias — 75-arrumar.js: 🧰 Arrumar tudo / 🧹 Faxina. PC  (era client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/75-arrumar.js)
js/98-inicio.js       ← Estúdio de Histórias — 90-inicio.js: abre o último projeto e liga as a (era client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/90-inicio.js)
js/98-voz-clonada.js  ← -*- coding: utf-8 -*- (era client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/voz-clonada.py)
js/98-voz-francisco.js← !/usr/bin/env python3 -*- coding: utf-8 -*- (era client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/voz-francisco.py)
js/98-base.js         ← Navegador SK — 00-base.js: peças comuns (era client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/js/00-base.js)
js/98-busca.js        ← Navegador SK — 10-busca.js: busca o site. No APK: direto (o Android nã (era client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/js/10-busca.js)
js/98-traducao.js     ← Navegador SK — 20-traducao.js: traduz para o português, de graça (trad (era client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/js/20-traducao.js)
js/98-leitura.js      ← Navegador SK — 30-leitura.js: tira só o texto principal da página (mod (era client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/js/30-leitura.js)
js/98-pagina.js       ← Navegador SK — 40-pagina.js: mostra o site aqui dentro (🌐 Página) ou  (era client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/js/40-pagina.js)
js/98-guardar.js      ← Navegador SK — 50-guardar.js: favoritos, histórico, páginas guardadas  (era client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/js/50-guardar.js)
js/98-inicio.js       ← Navegador SK — 90-inicio.js: liga os botões e reabre a última página ( (era client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/js/90-inicio.js)
js/98-tema.js         ← 15/12: 🌙/☀️ TROCAR COR — escuro (padrão) ou claro. Fica guardado nest (era client/public/ferramentas/mini-juridico/js/02-tema.js)
js/98-ia.js           ← Assistente Jurídico — 10-ia.js Fala com a IA. Principal: Google Gemini (era client/public/ferramentas/mini-juridico/js/10-ia.js)
js/98-saldo.js        ← Assistente Jurídico — 11-saldo.js (05/12) 💳 QUANTO CUSTOU E QUANTO RE (era client/public/ferramentas/mini-juridico/js/11-saldo.js)
js/98-online.js       ← SK Jurídico HTML — 12-online.js · ☁️ MODO ONLINE (IGUAL À REPLIT) (19/ (era client/public/ferramentas/mini-juridico/js/12-online.js)
js/98-voz.js          ← Assistente Jurídico — 12-voz.js 🎤 Ditado (falar e virar texto) e 🔊 l (era client/public/ferramentas/mini-juridico/js/12-voz.js)
js/98-nuvem.js        ← SK Jurídico HTML — 13-nuvem.js · ☁️ NUVEM (Supabase) — 17/11 - O MESMO (era client/public/ferramentas/mini-juridico/js/13-nuvem.js)
js/98-entrada.js      ← SK Jurídico HTML — 14-entrada.js · 🔑 TELA DE LOGIN NA ENTRADA (17/11) (era client/public/ferramentas/mini-juridico/js/14-entrada.js)
js/98-importar.js     ← Assistente Jurídico — 15-importar.js Lê arquivos: PDF, Word (.docx), T (era client/public/ferramentas/mini-juridico/js/15-importar.js)
js/98-internet.js     ← Assistente Jurídico — 16-internet.js 🌐 Pesquisa na internet para QUAL (era client/public/ferramentas/mini-juridico/js/16-internet.js)
js/98-banco.js        ← SK Jurídico HTML — 17-banco.js · 🗄 BANCO (23/11) — igual ao painel do (era client/public/ferramentas/mini-juridico/js/17-banco.js)
js/98-texto.js        ← Assistente Jurídico — 18-texto.js Transforma o texto que a IA devolve  (era client/public/ferramentas/mini-juridico/js/18-texto.js)
js/98-bd.js           ← logica (era client/public/ferramentas/mini-juridico/js/19-bd.js)
js/98-processar.js    ← Assistente Jurídico — 20-processar.js ⚡ Processar: cole/abra o texto d (era client/public/ferramentas/mini-juridico/js/20-processar.js)
js/98-motor.js        ← SK Jurídico HTML — 21-motor.js · ⚙️ O MOTOR DO SEU JURÍDICO (17/11) Os (era client/public/ferramentas/mini-juridico/js/21-motor.js)
js/98-drive.js        ← Assistente Jurídico — 22-drive.js ☁️ GOOGLE DRIVE DIRETO: manda e busc (era client/public/ferramentas/mini-juridico/js/22-drive.js)
js/98-processar-abas.js← Assistente Jurídico — 23-processar-abas.js (17/12-AP) ⚡ PROCESSAR EM A (era client/public/ferramentas/mini-juridico/js/23-processar-abas.js)
js/98-regras.js       ← Assistente Jurídico — 25-regras.js 📜 O "cérebro" do seu escritório, q (era client/public/ferramentas/mini-juridico/js/25-regras.js)
js/98-editor.js       ← Assistente Jurídico — 30-editor.js ✏️ Editor com formatação de verdade (era client/public/ferramentas/mini-juridico/js/30-editor.js)
js/98-docx.js         ← Assistente Jurídico — 35-docx.js ⬇ Word de VERDADE (.docx), feito aqui (era client/public/ferramentas/mini-juridico/js/35-docx.js)
js/98-conversa.js     ← Assistente Jurídico — 40-conversa.js 💬 Conversa com a IA sobre o caso (era client/public/ferramentas/mini-juridico/js/40-conversa.js)
js/98-voz-conversa.js ← logica (era client/public/ferramentas/mini-juridico/js/42-voz-conversa.js)
js/98-clientes.js     ← Assistente Jurídico — 45-clientes.js  (02/12) 👥 Cadastro de clientes  (era client/public/ferramentas/mini-juridico/js/45-clientes.js)
js/98-documentos.js   ← Assistente Jurídico — 50-documentos.js 📁 Documentos salvos no aparelh (era client/public/ferramentas/mini-juridico/js/50-documentos.js)
js/98-github.js       ← Assistente Jurídico — 52-github.js  (04/12) ☁️ GITHUB COMO "NUVEM" — s (era client/public/ferramentas/mini-juridico/js/52-github.js)
js/98-biblioteca.js   ← Assistente Jurídico — 55-biblioteca.js 📐 Modelos (peças prontas com [ (era client/public/ferramentas/mini-juridico/js/55-biblioteca.js)
js/98-restaurar.js    ← SK Jurídico HTML — 56-restaurar.js · ♻️ RESTAURAR QUALQUER BACKUP (18/ (era client/public/ferramentas/mini-juridico/js/56-restaurar.js)
js/98-codigos.js      ← Assistente Jurídico — 60-codigos.js 🧪 MEUS CÓDIGOS: playground que GU (era client/public/ferramentas/mini-juridico/js/60-codigos.js)
js/98-ferramentas.js  ← Assistente Jurídico — 70-ferramentas.js 🧰 As ferramentas que já funci (era client/public/ferramentas/mini-juridico/js/70-ferramentas.js)
js/98-terminal-pc.js  ← Assistente Jurídico — 72-terminal-pc.js (15/12) ⌨️ TERMINAL DO COMPUTA (era client/public/ferramentas/mini-juridico/js/72-terminal-pc.js)
js/98-config.js       ← Assistente Jurídico — 80-config.js ⚙️ Chave da IA (Gemini grátis + Gro (era client/public/ferramentas/mini-juridico/js/80-config.js)
js/98-conta-neon-embutida.js← 🐘 CONTA NO NEON EMBUTIDA (26/11) — igual à Replit: abriu em qualquer  (era client/public/ferramentas/mini-juridico/js/conta-neon-embutida.js)
js/98-janela-pc.js    ← 🖥 JANELA DO PC (18/11) — igual ao Mini SK para PC: um botão para a ja (era client/public/ferramentas/mini-juridico/js/janela-pc.js)
js/98-conta-neon.js   ← logica (era client/public/ferramentas/mini-juridico/js/lib/conta-neon.js)
js/98-banco-neon-html.js← logica (era client/public/ferramentas/mini-juridico/js/lib/ferr/banco-neon_html.js)
js/98-calculadora-sentenca-html.js← logica (era client/public/ferramentas/mini-juridico/js/lib/ferr/calculadora-sentenca_html.js)
js/98-colador-html.js ← logica (era client/public/ferramentas/mini-juridico/js/lib/ferr/colador_html.js)
js/98-comunicacoes-html.js← logica (era client/public/ferramentas/mini-juridico/js/lib/ferr/comunicacoes_html.js)
js/98-conversor-indices-html.js← logica (era client/public/ferramentas/mini-juridico/js/lib/ferr/conversor-indices_html.js)
js/98-datajud-html.js ← logica (era client/public/ferramentas/mini-juridico/js/lib/ferr/datajud_html.js)
js/98-estudio-historias.js← logica (era client/public/ferramentas/mini-juridico/js/lib/ferr/estudio-historias.js)
js/98-extrator-html.js← logica (era client/public/ferramentas/mini-juridico/js/lib/ferr/extrator_html.js)
js/98-extrator-juridico-html.js← logica (era client/public/ferramentas/mini-juridico/js/lib/ferr/extrator-juridico_html.js)
js/98-extrator-regras-html.js← logica (era client/public/ferramentas/mini-juridico/js/lib/ferr/extrator-regras_html.js)
js/98-gerenciador-chaves-html.js← logica (era client/public/ferramentas/mini-juridico/js/lib/ferr/gerenciador-chaves_html.js)
js/98-leitor-md-html.js← logica (era client/public/ferramentas/mini-juridico/js/lib/ferr/leitor-md_html.js)
js/98-limpador-html.js← logica (era client/public/ferramentas/mini-juridico/js/lib/ferr/limpador_html.js)
js/98-montador-html.js← logica (era client/public/ferramentas/mini-juridico/js/lib/ferr/montador_html.js)
js/98-montador-padroes-html.js← logica (era client/public/ferramentas/mini-juridico/js/lib/ferr/montador-padroes_html.js)
js/98-navegador-sk.js ← logica (era client/public/ferramentas/mini-juridico/js/lib/ferr/navegador-sk.js)
js/98-perito-html.js  ← logica (era client/public/ferramentas/mini-juridico/js/lib/ferr/perito_html.js)
js/98-testar-ia-html.js← logica (era client/public/ferramentas/mini-juridico/js/lib/ferr/testar-ia_html.js)
js/98-token-pdpj-html.js← logica (era client/public/ferramentas/mini-juridico/js/lib/ferr/token-pdpj_html.js)
js/98-transcrever-html.js← logica (era client/public/ferramentas/mini-juridico/js/lib/ferr/transcrever_html.js)
js/98-nuvem-neon.js   ← 🐘 Nuvem pelo NEON (17/11) — usada pelo Meu Chat e pelo SK Jurídico HT (era client/public/ferramentas/mini-juridico/js/lib/nuvem-neon.js)
js/98-playground-replit.js← logica (era client/public/ferramentas/mini-juridico/js/lib/playground-replit.js)
js/98-previa-viva.js  ← AI Studio — previa-viva.js (11/12-A) · 👁 PRÉVIA QUE RODA PROJETO MODU (era client/public/ferramentas/mini-juridico/js/lib/previa-viva.js)
js/98-receitas-guardar.js← 💾 GUARDAR E PUXAR AS RECEITAS — igual no AI Studio, no Caça-Bug, no M (era client/public/ferramentas/mini-juridico/js/lib/receitas-guardar.js)
js/98-receitas-leitor.js← receitas-leitor.js (13/12-A) · 📜 lê receita de QUALQUER jeito que a I (era client/public/ferramentas/mini-juridico/js/lib/receitas-leitor.js)
js/98-receitas-prontas.js← AI Studio — receitas-prontas.js (13/12): as receitas que já vêm dentro (era client/public/ferramentas/mini-juridico/js/lib/receitas-prontas.js)
js/98-reconhecer.js   ← ♻️ RECONHECER (18/11) — a mesma peça no Meu Chat, no SK Jurídico HTML  (era client/public/ferramentas/mini-juridico/js/lib/reconhecer.js)
js/98-saldo-comum.js  ← 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você col (era client/public/ferramentas/mini-juridico/js/lib/saldo-comum.js)
js/98-segredos.js     ← 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem par (era client/public/ferramentas/mini-juridico/js/lib/segredos.js)
js/98-sk-backup.js    ← 💾 SK BACKUP + ♻️ RESTAURADOR (17/12) — o mesmo no Jurídico, no Mini S (era client/public/ferramentas/mini-juridico/js/lib/sk-backup.js)
js/98-nuvem-embutida.js← ☁️ SUPABASE EMBUTIDO (17/11 · 20/11: projeto do Maikon, conta maikonmg (era client/public/ferramentas/mini-juridico/js/nuvem-embutida.js)
js/98-tema.js         ← 🎨 TEMA — trocar as cores do app (18/11). O mesmo arquivo em todos os  (era client/public/ferramentas/mini-juridico/js/tema.js)
js/98-voz-francisco.js← !/usr/bin/env python3 -*- coding: utf-8 -*- (era client/public/ferramentas/mini-juridico/kits/voz-francisco.py)
js/98-datajud.js      ← 📡 Ponte do DataJud (CNJ) — a API pública não deixa ser chamada direto (era client/public/ferramentas/mini-juridico/netlify/functions/datajud.js)
js/98-00c-ferr-dentro.js← Mini SK — 00c-ferr-dentro.js · 🧰 FERRAMENTAS QUE ABREM EM QUALQUER LU (era client/public/ferramentas/mini-sk/js/00c-ferr-dentro.js)
js/98-conta.js        ← Mini SK — 04-conta.js SEM login, SEM nuvem, SEM banco de dados. Tudo f (era client/public/ferramentas/mini-sk/js/04-conta.js)
js/98-fs.js           ← Mini SK — 10-fs.js Projetos e arquivos. Cada projeto fica salvo no nav (era client/public/ferramentas/mini-sk/js/10-fs.js)
js/98-zip.js          ← Mini SK — 20-zip.js Lê e cria arquivos .zip SEM biblioteca externa (fu (era client/public/ferramentas/mini-sk/js/20-zip.js)
js/98-highlight.js    ← Mini SK — 30-highlight.js Cores do código (realce de sintaxe) para HTM (era client/public/ferramentas/mini-sk/js/30-highlight.js)
js/98-editor.js       ← Mini SK — 40-editor.js O editor de código: abas, cores, números de lin (era client/public/ferramentas/mini-sk/js/40-editor.js)
js/98-tree.js         ← Mini SK — 50-tree.js Árvore de arquivos: pastas dentro de pastas, cria (era client/public/ferramentas/mini-sk/js/50-tree.js)
js/98-preview.js      ← Mini SK — 60-preview.js Preview ao vivo, sempre na parte de baixo (pod (era client/public/ferramentas/mini-sk/js/60-preview.js)
js/98-tsx.js          ← Mini SK — 61-tsx.js ⚛️ Prévia de UM componente .tsx / .jsx (do jeito d (era client/public/ferramentas/mini-sk/js/61-tsx.js)
js/98-search.js       ← Mini SK — 70-search.js Buscar (e trocar) em todos os arquivos do proje (era client/public/ferramentas/mini-sk/js/70-search.js)
js/98-ai.js           ← Mini SK — 80-ai.js IA para ajudar a escrever código. - Chaves: cole qu (era client/public/ferramentas/mini-sk/js/80-ai.js)
js/98-80b-web.js      ← 🌐 Internet para a IA do Mini SK: pesquisar (DuckDuckGo, grátis, sem c (era client/public/ferramentas/mini-sk/js/80b-web.js)
js/98-gasto.js        ← Mini SK — 81-gasto.js 💰 Quanto a IA está gastando. - Depois de cada r (era client/public/ferramentas/mini-sk/js/81-gasto.js)
js/98-81b-pronto.js   ← Mini SK — 81b-pronto.js · 🔔 AVISO DE "PRONTO" (18/11) A IA demorou (O (era client/public/ferramentas/mini-sk/js/81b-pronto.js)
js/98-81c-saldo-voz.js← Mini SK — 81c-saldo-voz.js (05/12) 💳 CRÉDITO: cada resposta da IA já  (era client/public/ferramentas/mini-sk/js/81c-saldo-voz.js)
js/98-voz.js          ← Mini SK — 83-voz.js 🗣️ Voz e modo conversa (igual ao jurídico): - Voz (era client/public/ferramentas/mini-sk/js/83-voz.js)
js/98-ponte.js        ← Mini SK — 84-ponte.js 🔗 Ponte com os outros apps (cada um continua se (era client/public/ferramentas/mini-sk/js/84-ponte.js)
js/98-checkpoints.js  ← Mini SK — 85-checkpoints.js Pontos de volta. Uma "foto" de todos os ar (era client/public/ferramentas/mini-sk/js/85-checkpoints.js)
js/98-terminal.js     ← Mini SK — 86-terminal.js ⌨️ Terminal leve, ligado à ÁRVORE do projeto. (era client/public/ferramentas/mini-sk/js/86-terminal.js)
js/98-86b-node.js     ← logica (era client/public/ferramentas/mini-sk/js/86b-node.js)
js/98-86c-termux.js   ← logica (era client/public/ferramentas/mini-sk/js/86c-termux.js)
js/98-86d-kits.js     ← logica (era client/public/ferramentas/mini-sk/js/86d-kits.js)
js/98-86e-atalhos.js  ← Mini SK — 86e-atalhos.js ⚡ Comandos prontos para os terminais (⚡ Node  (era client/public/ferramentas/mini-sk/js/86e-atalhos.js)
js/98-86f-pasta-viva.js← Mini SK — 86f-pasta-viva.js   (SÓ no Mini SK para PC) 📁 PASTA VIVA: i (era client/public/ferramentas/mini-sk/js/86f-pasta-viva.js)
js/98-86g-largura.js  ← Mini SK — 86g-largura.js ↔ Arraste a borda esquerda do painel (🤖 IA,  (era client/public/ferramentas/mini-sk/js/86g-largura.js)
js/98-86g-saude-pc.js ← 🩺 Saúde do computador (só no Mini SK para PC). Um toque: mostra disco (era client/public/ferramentas/mini-sk/js/86g-saude-pc.js)
js/98-86h-navegador.js← 🌐 Navegador de verdade — abre QUALQUER site sem sair do Mini SK (YouT (era client/public/ferramentas/mini-sk/js/86h-navegador.js)
js/98-86h-node-extra.js← Mini SK — 86h-node-extra.js Botões a mais no ⚡ Node (peça separada: se (era client/public/ferramentas/mini-sk/js/86h-node-extra.js)
js/98-86i-comandos-cb.js← Mini SK — 86i-comandos-cb.js · ⚡ OS BOTÕES DO CAÇA-BUG DENTRO DO MINI  (era client/public/ferramentas/mini-sk/js/86i-comandos-cb.js)
js/98-86i-node-rodar.js← Mini SK — 86i-node-rodar.js · ⚡ Node: RODAR COM UM TOQUE + PROCURAR BI (era client/public/ferramentas/mini-sk/js/86i-node-rodar.js)
js/98-banco.js        ← logica (era client/public/ferramentas/mini-sk/js/87-banco.js)
js/98-links.js        ← Mini SK — 87-links.js 🔗 Meus Links: guarda os endereços dos seus PWAs (era client/public/ferramentas/mini-sk/js/87-links.js)
js/98-87b-esquema.js  ← Mini SK — 87b-esquema.js · 📐 ESQUEMA DO PROJETO + 🏷 TECNOLOGIAS (20/ (era client/public/ferramentas/mini-sk/js/87b-esquema.js)
js/98-87c-ferramentas.js← Mini SK — 87c-ferramentas.js · 🧰 FERRAMENTAS SEM IA (20/11) As ferram (era client/public/ferramentas/mini-sk/js/87c-ferramentas.js)
js/98-87d-ferr-projeto.js← Mini SK — 87d-ferr-projeto.js · 🆕 FERRAMENTAS QUE USAM O PROJETO ABER (era client/public/ferramentas/mini-sk/js/87d-ferr-projeto.js)
js/98-87e-ligar.js    ← Mini SK — 87e-ligar.js · 🔗 LIGAR O PROJETO AO BANCO (05/12) O jeito n (era client/public/ferramentas/mini-sk/js/87e-ligar.js)
js/98-87f-cofre-gh.js ← Mini SK — 87f-cofre-gh.js · 🔐 COFRE em JS (o mesmo do Faxina SK): cha (era client/public/ferramentas/mini-sk/js/87f-cofre-gh.js)
js/98-inventario.js   ← logica (era client/public/ferramentas/mini-sk/js/88-inventario.js)
js/98-config.js       ← Mini SK — 89-config.js ⚙️ Configuração: 🔑 Cofre de chaves (IA, GitHub (era client/public/ferramentas/mini-sk/js/89-config.js)
js/98-89b-cacador.js  ← Mini SK — 89b-cacador.js 🐞 CAÇADOR DE ERROS (para qualquer app que vo (era client/public/ferramentas/mini-sk/js/89b-cacador.js)
js/98-github.js       ← Mini SK — 90-github.js Repositório no GitHub, direto do navegador (sem (era client/public/ferramentas/mini-sk/js/90-github.js)
js/98-acoes.js        ← Mini SK — 91-acoes.js ⚙️ Execuções no GitHub (Actions) — dentro do pai (era client/public/ferramentas/mini-sk/js/91-acoes.js)
js/98-91b-publicar.js ← Mini SK — 91b-publicar.js 🚀 PUBLICAR — um botão para cada coisa (igua (era client/public/ferramentas/mini-sk/js/91b-publicar.js)
js/98-91c-projetos-gh.js← Mini SK — 91c-projetos-gh.js 🐙 PROJETOS NO GITHUB — igual ao SK da Re (era client/public/ferramentas/mini-sk/js/91c-projetos-gh.js)
js/98-playground.js   ← Mini SK — 92-playground.js ▶️ Playground isolado, que abre ao lado (nã (era client/public/ferramentas/mini-sk/js/92-playground.js)
js/98-92c-importar.js ← Mini SK — 92c-importar.js 📥 IMPORTAR TUDO / ✂️ PICOTAR — o Picotador  (era client/public/ferramentas/mini-sk/js/92c-importar.js)
js/98-conversa.js     ← Mini SK — 93-conversa.js 🧩 Desembaralhar conversa: lê uma conversa co (era client/public/ferramentas/mini-sk/js/93-conversa.js)
js/98-fatiador.js     ← logica (era client/public/ferramentas/mini-sk/js/94-fatiador.js)
js/98-pwa.js          ← logica (era client/public/ferramentas/mini-sk/js/95-pwa.js)
js/98-apk.js          ← logica (era client/public/ferramentas/mini-sk/js/96-apk.js)
js/98-96b-eas.js      ← logica (era client/public/ferramentas/mini-sk/js/96b-eas.js)
js/98-96c-preparar.js ← logica (era client/public/ferramentas/mini-sk/js/96c-preparar.js)
js/98-96d-exe-minisk.js← Mini SK — 96d-exe-minisk.js Quando o projeto aberto é o PRÓPRIO Mini S (era client/public/ferramentas/mini-sk/js/96d-exe-minisk.js)
js/98-96e-exe-python.js← Mini SK — 96e-exe-python.js 🪶 Programa .exe LEVE (Python, um arquivo  (era client/public/ferramentas/mini-sk/js/96e-exe-python.js)
js/98-analise.js      ← logica (era client/public/ferramentas/mini-sk/js/97-analise.js)
js/98-97b-cacabug.js  ← Mini SK — 97b-cacabug.js 🔬 Caça-Bug — DENTRO do Mini SK (não é um app (era client/public/ferramentas/mini-sk/js/97b-cacabug.js)
js/98-97c-modularizar.js← logica (era client/public/ferramentas/mini-sk/js/97c-modularizar.js)
js/98-97d-faxina.js   ← Mini SK — 97d-faxina.js  ·  🧹 Faxina do projeto (antes de importar) P (era client/public/ferramentas/mini-sk/js/97d-faxina.js)
js/98-97f-faxina-pc.js← logica (era client/public/ferramentas/mini-sk/js/97f-faxina-pc.js)
js/98-api.js          ← Mini SK — 98-api.js 🧪 Testador da API do próprio projeto (o servidor  (era client/public/ferramentas/mini-sk/js/98-api.js)
js/98-98c-montar.js   ← logica (era client/public/ferramentas/mini-sk/js/98c-montar.js)
js/98-98d-montar-painel.js← Mini SK — 98d-montar-painel.js · 🧩 MONTAR COM UM TOQUE (05/12) O 🧩 M (era client/public/ferramentas/mini-sk/js/98d-montar-painel.js)
js/98-98e-tocar-mudar.js← 🎯 Tocar e mudar (laboratório visual) dentro do Mini SK (05/12) Abre o (era client/public/ferramentas/mini-sk/js/98e-tocar-mudar.js)
js/98-98f-simular.js  ← Mini SK — 98f-simular.js · 📱 SIMULAR COMO VAI FICAR (05/12) Sem manda (era client/public/ferramentas/mini-sk/js/98f-simular.js)
js/98-98g-tudo.js     ← Mini SK — 98g-tudo.js · 🧰 TUDO NUM LUGAR (06/12) Um painel só, com um (era client/public/ferramentas/mini-sk/js/98g-tudo.js)
js/98-98h-suas.js     ← Mini SK — 98h-suas.js (09/12) · ⭐ SUAS FERRAMENTAS + 📦 O PROJETO VAI  (era client/public/ferramentas/mini-sk/js/98h-suas.js)
js/98-98i-oficina.js  ← Mini SK — 98i-oficina.js · ⚖️ OFICINA (11/12-B) Tudo num lugar, DENTRO (era client/public/ferramentas/mini-sk/js/98i-oficina.js)
js/98-sk-banco.js     ← logica (era client/public/ferramentas/mini-sk/js/lib/sk-banco.js)
js/98-98j-banco-playground.js← Mini SK — 98j-banco-playground.js (13/12-D) 🗄 Banco + 🔐 Cofre para o (era client/public/ferramentas/mini-sk/js/98j-banco-playground.js)
js/98-98k-versao-pronta.js← Mini SK — 98k-versao-pronta.js (15/12-G) · 📦 VERSÃO PRONTA DO 🧩 MONT (era client/public/ferramentas/mini-sk/js/98k-versao-pronta.js)
js/98-98l-juntar.js   ← Mini SK — 98l-juntar.js (15/12-H) · 🧱 JUNTAR DE VERDADE (molde Caça-B (era client/public/ferramentas/mini-sk/js/98l-juntar.js)
js/98-99b-ia-flutuante.js← Mini SK — 99b-ia-flutuante.js (16/12) 🤖 BOTÃOZINHO FIXO DA IA: fica s (era client/public/ferramentas/mini-sk/js/99b-ia-flutuante.js)
js/98-99c-criar-com-ia.js← Mini SK — 99c-criar-com-ia.js (16/12) ✨ CRIAR PROJETO DO ZERO COM A IA (era client/public/ferramentas/mini-sk/js/99c-criar-com-ia.js)
js/98-banco-kit.js    ← Kit do banco que o Mini SK põe nos projetos (banco/conta.js e banco/en (era client/public/ferramentas/mini-sk/js/lib/banco-kit.js)
js/98-cofre-arquivo.js← 🔐 Arquivo de chaves do Maikon — o MESMO formato no Mini SK, no Meu Ch (era client/public/ferramentas/mini-sk/js/lib/cofre-arquivo.js)
js/98-expo-core.js    ← expo-core.js — ☁️ Consertar um projeto EXPO para gerar APK pelo EAS Us (era client/public/ferramentas/mini-sk/js/lib/expo-core.js)
js/98-ferr-embutidas.js← Ferramentas do Mini SK embutidas (gerado). Só é carregado quando o Min (era client/public/ferramentas/mini-sk/js/lib/ferr-embutidas.js)
js/98-guia-maikon.js  ← 🧭 Guia das ferramentas do Maikon — o MESMO texto em todos os apps (Mi (era client/public/ferramentas/mini-sk/js/lib/guia-maikon.js)
js/98-junto-app-src.js← o motor (js/app.js) do 🧱 app juntado (era client/public/ferramentas/mini-sk/js/lib/junto-app-src.js)
js/98-analise.js      ← Laboratório — 30-analise.js: lê o projeto INTEIRO (vários arquivos ou  (era client/public/ferramentas/mini-sk/js/lib/lab/30-analise.js)
js/98-comparar.js     ← Laboratório — 50-comparar.js: ⚖️ A (o que funciona) × B (o que não fun (era client/public/ferramentas/mini-sk/js/lib/lab/50-comparar.js)
js/98-nome-por-dentro.js← nome-por-dentro.js (13/12-A) · 🏷 dá nome certo para arquivo de nome a (era client/public/ferramentas/mini-sk/js/lib/nome-por-dentro.js)
js/98-oficina-motor.js← Mini SK — oficina-motor.js (gerado): o motor do processo da Oficina SK (era client/public/ferramentas/mini-sk/js/lib/oficina-motor.js)
js/98-base.js         ← Picotador — 00-base.js: peças comuns (tela, avisos, baixar, tamanhos) (era client/public/ferramentas/mini-sk/js/lib/picotador/00-base.js)
js/98-ler.js          ← Picotador — 10-ler.js: descobre o que é o arquivo e transforma tudo nu (era client/public/ferramentas/mini-sk/js/lib/picotador/10-ler.js)
js/98-projetos.js     ← Picotador — 20-projetos.js: backup de tudo / projeto .zip → escolher p (era client/public/ferramentas/mini-sk/js/lib/picotador/20-projetos.js)
js/98-mensagens.js    ← Picotador — 30-mensagens.js: escolher a conversa, marcar só o pedaço q (era client/public/ferramentas/mini-sk/js/lib/picotador/30-mensagens.js)
js/98-plano-core.js   ← logica (era client/public/ferramentas/mini-sk/js/lib/plano-core.js)
js/98-receita-core.js ← receita-core.js — 🧬 Receita para recriar um projeto (sem IA). Lê os a (era client/public/ferramentas/mini-sk/js/lib/receita-core.js)
js/98-receitas-guardar.js← 💾 GUARDAR E PUXAR AS RECEITAS — igual no AI Studio, no Caça-Bug, no M (era client/public/ferramentas/mini-sk/js/lib/receitas-guardar.js)
js/98-receitas-leitor.js← receitas-leitor.js (13/12-A) · 📜 lê receita de QUALQUER jeito que a I (era client/public/ferramentas/mini-sk/js/lib/receitas-leitor.js)
js/98-receitas-prontas.js← Mini SK — receitas prontas (dados) (era client/public/ferramentas/mini-sk/js/lib/receitas-prontas.js)
js/98-saldo-comum.js  ← 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você col (era client/public/ferramentas/mini-sk/js/lib/saldo-comum.js)
js/98-selar.js        ← Mini SK — js/lib/selar.js "Tranca" um segredo do jeito que o GitHub ex (era client/public/ferramentas/mini-sk/js/lib/selar.js)
js/98-sk-backup.js    ← 💾 SK BACKUP + ♻️ RESTAURADOR (17/12) — o mesmo no Jurídico, no Mini S (era client/public/ferramentas/mini-sk/js/lib/sk-backup.js)
js/98-sk-banco-src.js ← o texto do sk-banco.js, para pôr nos apps do Playground e nos projetos (era client/public/ferramentas/mini-sk/js/lib/sk-banco-src.js)
js/98-comparador.js   ← logica (era client/public/ferramentas/mini-sk/js/lib/suas/comparador.js)
js/98-corretor.js     ← logica (era client/public/ferramentas/mini-sk/js/lib/suas/corretor.js)
js/98-faxina.js       ← logica (era client/public/ferramentas/mini-sk/js/lib/suas/faxina.js)
js/98-laboratorio.js  ← logica (era client/public/ferramentas/mini-sk/js/lib/suas/laboratorio.js)
js/98-lista.js        ← logica (era client/public/ferramentas/mini-sk/js/lib/suas/lista.js)
js/98-organizador.js  ← logica (era client/public/ferramentas/mini-sk/js/lib/suas/organizador.js)
js/98-tabelas-apps-sql.js← as 33 tabelas fixas do SK Jurídico + Meu Chat (só cria o que falta, nã (era client/public/ferramentas/mini-sk/js/lib/tabelas-apps-sql.js)
js/98-voz-conversa.js ← 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/1 (era client/public/ferramentas/mini-sk/js/lib/voz-conversa.js)
js/98-tema.js         ← 🎨 TEMA — trocar as cores do app (18/11). O mesmo arquivo em todos os  (era client/public/ferramentas/mini-sk/js/tema.js)
js/98-base.js         ← logica (era client/public/ferramentas/um-por-um/js/00-base.js)
js/98-projeto.js      ← 10-projeto (era client/public/ferramentas/um-por-um/js/10-projeto.js)
js/98-mapa.js         ← logica (era client/public/ferramentas/um-por-um/js/20-mapa.js)
js/98-fatiar.js       ← 30-fatiar (era client/public/ferramentas/um-por-um/js/30-fatiar.js)
js/98-ia.js           ← logica (era client/public/ferramentas/um-por-um/js/40-ia.js)
js/98-voz-kit.js      ← 41-voz-kit — o servidorzinho de voz Francisco (voz-francisco.py) em ba (era client/public/ferramentas/um-por-um/js/41-voz-kit.js)
js/98-rascunho.js     ← 45-rascunho (20/12-G) · 📝 RASCUNHO — montar uma VERSÃO NOVA, arquivo  (era client/public/ferramentas/um-por-um/js/45-rascunho.js)
js/98-molde.js        ← 46-molde (20/12-H) · 🧱 o MOLDE MODULAR SK (jeito do Caça-Bug): index  (era client/public/ferramentas/um-por-um/js/46-molde.js)
js/98-nuvem.js        ← 47-nuvem (22/12-J) · ☁️ BACKUP DE TUDO + GITHUB 22/12-J: o backup BAIX (era client/public/ferramentas/um-por-um/js/47-nuvem.js)
js/98-converter.js    ← 50-converter (era client/public/ferramentas/um-por-um/js/50-converter.js)
js/98-previa-viva.js  ← previa-viva (era client/public/ferramentas/um-por-um/js/55-previa-viva.js)
js/98-previa.js       ← 60-previa (era client/public/ferramentas/um-por-um/js/60-previa.js)
js/98-terminal.js     ← 70-terminal (era client/public/ferramentas/um-por-um/js/70-terminal.js)
js/98-medidor.js      ← 📏 medidor.js (20/12) — mostra QUANTO vai para a IA em cada pedido, e  (era client/public/medidor.js)
js/98-plano-b.js      ← 🧩 PLANO B do SK Jurídico (28/10 · 18/12: qualquer chave, ler PDF/Word (era client/public/plano-b.js)
js/98-sk-porteiro.js  ← logica (era client/public/sk-porteiro.js)
js/98-use-mobile.js   ← logica (era client/src/hooks/use-mobile.tsx)
js/98-use-toast.js    ← logica (era client/src/hooks/use-toast.ts)
js/98-chaves.js       ← 🔑 Chave própria: reconhece QUALQUER chave pelo começo dela (prefixo). (era client/src/lib/chaves.ts)
js/98-legal-formatter.js← Converts AI-generated plain text (legal documents) to properly formatt (era client/src/lib/legal-formatter.ts)
js/98-queryclient.js  ← logica (era client/src/lib/queryClient.ts)
js/98-sync-storage.js ← SyncStorage — Persistência local robusta Usa IndexedDB como armazename (era client/src/lib/sync-storage.ts)
js/98-utils.js        ← logica (era client/src/lib/utils.ts)
js/98-app.js          ← tela (era client/src/App.tsx)
js/98-drizzle-config.js← Cria as tabelas no seu banco (Neon ou Supabase): coloque o endereço em (era drizzle.config.ts)
js/98-antigo-preload.js← SK Jurídico — Preload Electron Expõe APIs seguras para o renderer via  (era electron/antigo-preload.js)
js/98-main-antigo-1-7-0.js← SK Jurídico IA — Electron Main Process Versão: 1.7.0 Inicia o backend  (era electron/main-antigo-1.7.0.js)
js/98-ponte.js        ← Ponte de arquivos do Mini SK — no PC, o próprio programa liga (no celu (era electron/ponte.cjs)
js/98-terminal.js     ← Terminal do computador para o Mini SK — fala o mesmo "idioma" do ttyd  (era electron/terminal.cjs)
js/98-voz.js          ← 🗣 voz.cjs — a voz Francisco GRÁTIS, já DENTRO do programa do PC (não  (era electron/voz.cjs)
js/98-preload.js      ← ⚖️ 19/12-A: conta para o jurídico (e para as ferramentas dentro dele:  (era electron/preload.cjs)
js/98-permissoes-android.js← 🔓 Coloca o KIT COMPLETO de autorizações no APK (o GitHub roda isto an (era ferramentas/permissoes-android.cjs)
js/98-voltar-android.js← ⬅ Botão VOLTAR do celular dentro do APK: volta a página DENTRO do app  (era ferramentas/voltar-android.cjs)
js/98-iniciar.js      ← ⚖️ npm run dev — liga o SK Jurídico inteiro com UM comando: o SERVIDOR (era iniciar.mjs)
js/98-modelos-ia.js   ← 🤖 Nomes dos modelos de IA num lugar só (15/11). Quando o Google ou a  (era shared/modelos-ia.ts)
js/98-vite-config.js  ← ⚖️ SK Jurídico 1.7.1 (versão simplificada) — a TELA. npm run tela   →  (era vite.config.ts)
js/98-mapa-rotas.js   ← Ferramenta do Caça-Bug 2.30 (16/12) (era client/public/ferramentas/cacabug/ferramentas/mapa-rotas.js)
js/98-raiox-projetos.js← Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12 (era client/public/ferramentas/cacabug/ferramentas/raiox-projetos.js)
js/98-mapa-rotas.js   ← Mapa de Rotas — 🧭 Mapa de Rotas🌙 (era client/public/ferramentas/mini-juridico/ferramentas/mapa-rotas.html)
js/98-mapa-rotas-html.js← servidor (era client/public/ferramentas/mini-juridico/js/lib/ferr/mapa-rotas_html.js)
js/98-98b-rotas.js    ← Mini SK — 98b-rotas.js  ·  🧭 Mapa de Rotas (tela × servidor × manual) (era client/public/ferramentas/mini-sk/js/98b-rotas.js)
js/98-cacador-erros.js← 🐞 Caçador de erros — lado do SERVIDOR (só observa; não muda o funcion (era server/cacador-erros.ts)
js/98-file-storage.js ← SK Jurídico — FileStorage: armazenamento local em arquivo JSON Ativado (era server/file-storage.ts)
js/98-gemini-ponte.js ← Ponte do Gemini — chave nova "AQ." (e a antiga "AIza"). O Google troco (era server/gemini-ponte.ts)
js/98-gemini-reserva.js← 🛟 Reserva do Gemini (15/11): se o Google tirar um modelo do ar (erro  (era server/gemini-reserva.ts)
js/98-logger.js       ← servidor (era server/lib/logger.ts)
js/98-server.js       ← servidor (era server/index.ts)
js/98-local-config.js ← servidor (era server/local-config.ts)
js/98-jwt-auth.js     ← servidor (era server/middleware/jwt-auth.ts)
js/98-ai.js           ← servidor (era server/routes/ai.ts)
js/98-assinatura.js   ← Assinatura Digital — BirdID + VIDaaS + A1/A3 (ITI) BirdID é uma plataf (era server/routes/assinatura.ts)
js/98-auth-jwt.js     ← Auth JWT — Autenticação multi-usuário com JWT POST /api/auth/escritori (era server/routes/auth-jwt.ts)
js/98-colaborativo.js ← SK Jurídico v1.6.0 — Modo Colaborativo (SSE + REST) Permite que múltip (era server/routes/colaborativo.ts)
js/98-compat.js       ← 🔧 compat.ts — rotas que a TELA do 1.7 chama e que o servidor do 1.7 n (era server/routes/compat.ts)
js/98-crud.js         ← servidor (era server/routes/crud.ts)
js/98-drive-sync.js   ← Google Drive Sync — Sincronização completa de documentos POST /api/dri (era server/routes/drive-sync.ts)
js/98-extra.js        ← Extra routes migrated from ZIP2/routes.ts Covers: JWT, DataJud queries (era server/routes/extra.ts)
js/98-health.js       ← servidor (era server/routes/health.ts)
js/98-routes.js       ← servidor (era server/routes/index.ts)
js/98-integracoes.js  ← Integrações com sistemas jurídicos externos: e-SAJ, PROJUDI, SEEU, Epr (era server/routes/integracoes.ts)
js/98-jurisprudencia.js← servidor (era server/routes/jurisprudencia.ts)
js/98-ollama.js       ← 🦙 Ollama — IA grátis rodando no PRÓPRIO computador (ou no Termux do c (era server/routes/ollama.ts)
js/98-pje.js          ← PJe — Processo Judicial Eletrônico Consulta de processos via API públi (era server/routes/pje.ts)
js/98-prazos.js       ← Prazos processuais + Push Notifications FCM GET    /api/prazos         (era server/routes/prazos.ts)
js/98-settings.js     ← servidor (era server/routes/settings.ts)
js/98-status.js       ← Status e Health Check Estendido GET /api/status           — Status com (era server/routes/status.ts)
js/98-upload.js       ← servidor (era server/routes/upload.ts)
js/98-storage.js      ← servidor (era server/storage.ts)
js/98-404.js          ← SK Jurídico — Assistente IA (era client/404.html)
js/98-client.js       ← SK Jurídico — Assistente IA (era client/index.html)
js/98-ai-studio.js    ← AI Studio PC — Título (era client/public/ferramentas/ai-studio/index.html)
js/98-ai-studio.js    ← AI Studio PC — Título (era client/public/ferramentas/cacabug/ferramentas/ai-studio/index.html)
js/98-meu-chat.js     ← Meu Chat (era client/public/ferramentas/cacabug/ferramentas/meu-chat/index.html)
js/98-cacabug.js      ← Caça-Bug (era client/public/ferramentas/cacabug/index.html)
js/98-calculadora-sentenca.js← Calculadora da Sentença — Memória de cálculo (era client/public/ferramentas/calculadora-sentenca.html)
js/98-colador.js      ← Colador de Links — 🔗 Colador de Links (era client/public/ferramentas/colador.html)
js/98-colecionador-receitas.js← Colecionador de Receitas — 📜 Colecionador de Receitas (era client/public/ferramentas/colecionador-receitas.html)
js/98-colecionador.js ← Colecionador de Comandos (era client/public/ferramentas/colecionador.html)
js/98-comparador.js   ← Comparador de Versões — ⚖️ Comparador de Versões (era client/public/ferramentas/comparador.html)
js/98-juntador.js     ← Juntador de Arquivos — 🧩 Juntador de Arquivos (era client/public/ferramentas/juntador.html)
js/98-backup-pc.js    ← Backup para o HD (era client/public/ferramentas/laboratorio-sk/ferramentas/backup-pc.html)
js/98-banco-neon.js   ← Banco de Dados (Neon) — 🗄 Banco de Dados (Neon) v27/11 (era client/public/ferramentas/laboratorio-sk/ferramentas/banco-neon.html)
js/98-chat-leve.js    ← Chat Leve — 💬 Chat Leve (era client/public/ferramentas/laboratorio-sk/ferramentas/chat-leve.html)
js/98-colador-links.js← Colador de Links — 🔗 Colador de Links (era client/public/ferramentas/laboratorio-sk/ferramentas/colador-links.html)
js/98-colecionador.js ← Colecionador de Comandos (era client/public/ferramentas/laboratorio-sk/ferramentas/colecionador.html)
js/98-comparador.js   ← Comparador de Versões — ⚖️ Comparador de Versões (era client/public/ferramentas/laboratorio-sk/ferramentas/comparador.html)
js/98-desmontador-backup.js← Restaurador Universal — ♻️ Restaurador Universal v21/11-A (era client/public/ferramentas/laboratorio-sk/ferramentas/desmontador-backup.html)
js/98-desmontador-codigo.js← Laboratório: mudar e desmontar — 🧪 Laboratório: mudar e desmontar (era client/public/ferramentas/laboratorio-sk/ferramentas/desmontador-codigo.html)
js/98-estudio-historias.js← Estúdio de Histórias (era client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/index.html)
js/98-faxina-projetos.js← Faxina de Projetos — 🧹 Faxina de Projetos (era client/public/ferramentas/laboratorio-sk/ferramentas/faxina-projetos.html)
js/98-arrumador.js    ← Arrumador de Backups — 🗃 Arrumador de Backups (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/arrumador.html)
js/98-colador.js      ← Colador de Links — 🔗 Colador de Links (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/colador.html)
js/98-dissecador.js   ← 🔬 Dissecador de Código — 🔬 Dissecador de Código (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/dissecador.html)
js/98-dividir-juntar.js← ✂️ Dividir e Juntar — ✂️ Dividir e 🧩 Juntar (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/dividir-juntar.html)
js/98-faxina.js       ← 🧹 Faxina de Repetidos — 🧹 Faxina de Repetidos (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/faxina.html)
js/98-iara-suite.js   ← Iara Suite — Code Editor · APK Builder · Site Extractor — Olá, Mundo! (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/iara-suite.html)
js/98-juntador.js     ← Juntador de Arquivos — 🧩 Juntador de Arquivos (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/juntador.html)
js/98-laboratorio2.js ← 🔬 Laboratório 2 — 🔬 Laboratório 2 (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/index.html)
js/98-mapeador.js     ← 🗺 Mapeador de Projeto (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/mapeador.html)
js/98-meu-projeto.js  ← 🚀 Meu Projeto — 🚀 Meu Projeto (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/meu-projeto.html)
js/98-montador.js     ← Montador Universal — 🧩 Montador Universal (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/montador.html)
js/98-numerador.js    ← Numerador de Códigos — 🔢 Numerador de Códigos (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/numerador.html)
js/98-picotador.js    ← Picotador de Memória e Backup — ✂️ Picotador de Memória e Backup (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/picotador.html)
js/98-preparador.js   ← Preparador Universal — 🧰 Preparador Universal (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/preparador.html)
js/98-projeto-lab.js  ← Projeto Lab (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/projeto-lab.html)
js/98-replicador.js   ← Replicador de Projeto (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/replicador.html)
js/98-laboratorio-projetos.js← Laboratório — 🔬 Laboratório (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/index.html)
js/98-laboratorio.js  ← Laboratório HTML — Advocacia Previdenciária (era client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio.html)
js/98-meu-caminho.js  ← Meu Caminho (era client/public/ferramentas/laboratorio-sk/ferramentas/meu-caminho.html)
js/98-monta-projeto.js← Monta Projeto — 🧩 Monta Projeto (era client/public/ferramentas/laboratorio-sk/ferramentas/monta-projeto.html)
js/98-montador-universal.js← Montador Universal — 🧩 Montador Universal (era client/public/ferramentas/laboratorio-sk/ferramentas/montador-universal.html)
js/98-navegador-sk.js ← Navegador SK (era client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/index.html)
js/98-organizador-codigos.js← Organizador de Códigos — 🗂 Organizador de Códigos (era client/public/ferramentas/laboratorio-sk/ferramentas/organizador-codigos.html)
js/98-raio-x-zip.js   ← Raio-X de ZIP — 🩻 Raio-X de ZIP (era client/public/ferramentas/laboratorio-sk/ferramentas/raio-x-zip.html)
js/98-testador-apis.js← Testador de APIs — 🧪 Testador de APIs (era client/public/ferramentas/laboratorio-sk/ferramentas/testador-apis.html)
js/98-testar-ia.js    ← Testar IA — 🧪 Testar IA (era client/public/ferramentas/laboratorio-sk/ferramentas/testar-ia.html)
js/98-laboratorio-sk.js← Laboratório SK — 🔬 Laboratório SK (era client/public/ferramentas/laboratorio-sk/index.html)
js/98-laboratorio.js  ← Laboratório HTML — Advocacia Previdenciária (era client/public/ferramentas/laboratorio.html)
js/98-meu-chat.js     ← Meu Chat (era client/public/ferramentas/meu-chat/index.html)
js/98-banco-neon.js   ← Banco de Dados (Neon) — 🗄 Banco de Dados (Neon) v27/11 (era client/public/ferramentas/mini-juridico/ferramentas/banco-neon.html)
js/98-calculadora-sentenca.js← Calculadora de Sentença — Modelo Geral (v25/11-A) — Auditoria Financei (era client/public/ferramentas/mini-juridico/ferramentas/calculadora-sentenca.html)
js/98-colador.js      ← Colador de Links — 🔗 Colador de Links (era client/public/ferramentas/mini-juridico/ferramentas/colador.html)
js/98-comunicacoes.js ← Comunicações Processuais — ⚖️ Comunicações Processuais (era client/public/ferramentas/mini-juridico/ferramentas/comunicacoes.html)
js/98-conversor-indices.js← Conversor de Índices — Conversor de índices (era client/public/ferramentas/mini-juridico/ferramentas/conversor-indices.html)
js/98-datajud.js      ← Processos e Jurisprudência (CNJ) — Processos e jurisprudência (era client/public/ferramentas/mini-juridico/ferramentas/datajud.html)
js/98-estudio-historias.js← Estúdio de Histórias (era client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/index.html)
js/98-extrator-juridico.js← Extrator Jurídico — Maikon Caldeira OAB/MG 183712 (era client/public/ferramentas/mini-juridico/ferramentas/extrator-juridico.html)
js/98-extrator-regras.js← Extrator de Regras — 🧩 Extrator de Regras (era client/public/ferramentas/mini-juridico/ferramentas/extrator-regras.html)
js/98-extrator.js     ← Extrator de Sites — 🛠️ Extrator de Sites (era client/public/ferramentas/mini-juridico/ferramentas/extrator.html)
js/98-gerenciador-chaves.js← Gerenciador de Chaves — 🔑 Gerenciador de Chaves 27/11 (era client/public/ferramentas/mini-juridico/ferramentas/gerenciador-chaves.html)
js/98-leitor-md.js    ← Leitor MD (era client/public/ferramentas/mini-juridico/ferramentas/leitor-md.html)
js/98-limpador.js     ← Limpador de Processos — Limpador de Processos (era client/public/ferramentas/mini-juridico/ferramentas/limpador.html)
js/98-montador-padroes.js← Montador de Padrões — 🧩 Montador de Padrões (era client/public/ferramentas/mini-juridico/ferramentas/montador-padroes.html)
js/98-montador.js     ← Montador Universal — 🧩 Montador Universal (era client/public/ferramentas/mini-juridico/ferramentas/montador.html)
js/98-navegador-sk.js ← Navegador SK (era client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/index.html)
js/98-perito.js       ← Perito de Metadados — Perito de Metadados (era client/public/ferramentas/mini-juridico/ferramentas/perito.html)
js/98-testar-ia.js    ← Testar chave de IA — 🔌 Testar chave de IA (era client/public/ferramentas/mini-juridico/ferramentas/testar-ia.html)
js/98-token-pdpj.js   ← Consulta PDPJ — chave PEM e token — 🔐 Consulta PDPJ — chave PEM (era client/public/ferramentas/mini-juridico/ferramentas/token-pdpj.html)
js/98-transcrever.js  ← Transcrever Áudio — 🎙 Transcrever Áudio (era client/public/ferramentas/mini-juridico/ferramentas/transcrever.html)
js/98-um-por-um.js    ← SK Um por Um (era client/public/ferramentas/mini-juridico/ferramentas/um-por-um.html)
js/98-mini-juridico.js← SK Jurídico HTML (era client/public/ferramentas/mini-juridico/index.html)
js/98-banco-neon.js   ← Banco de Dados (Neon) — 🗄 Banco de Dados (Neon) v27/11 (era client/public/ferramentas/mini-sk/ferramentas/banco-neon.html)
js/98-analisador-v2.js← Analisador Local de Projetos — V2 — Analisador Local de Projetos — V2 (era client/public/ferramentas/mini-sk/ferramentas/cloud/analisador-v2.html)
js/98-analisador.js   ← Analisador de Projetos — 🔍 Analisador (era client/public/ferramentas/mini-sk/ferramentas/cloud/analisador.html)
js/98-caca-sql.js     ← 🔍 Caça Esquema SQL — 🔍 Caça Esquema SQL (era client/public/ferramentas/mini-sk/ferramentas/cloud/caca-sql.html)
js/98-cofre-config.js ← ⚖️ Cofre de Configurações — 🔐 Cofre de Configurações (era client/public/ferramentas/mini-sk/ferramentas/cloud/cofre-config.html)
js/98-colecionador-codigo.js← Colecionador de Código — 📦 Colecionador de Código (era client/public/ferramentas/mini-sk/ferramentas/cloud/colecionador-codigo.html)
js/98-comandos-termux.js← 📦 Banco de Comandos Termux — 📦 Banco de Comandos Termux (era client/public/ferramentas/mini-sk/ferramentas/cloud/comandos-termux.html)
js/98-conversor-imagem.js← Conversor de Imagem Econômico — 🖼️ Conversor de Imagem Econômico (era client/public/ferramentas/mini-sk/ferramentas/cloud/conversor-imagem.html)
js/98-desmontador-backup.js← Restaurador Universal — ♻️ Restaurador Universal v21/11-A (era client/public/ferramentas/mini-sk/ferramentas/cloud/desmontador-backup.html)
js/98-destravar-html.js← 🔓 Destravar HTML — 🔓 Destravar HTML (era client/public/ferramentas/mini-sk/ferramentas/cloud/destravar-html.html)
js/98-detector-api.js ← Detector e Corretor de API — 🔍 Detector de Problemas de API (era client/public/ferramentas/mini-sk/ferramentas/cloud/detector-api.html)
js/98-divisor-html.js ← Divisor de HTML — ✂️ Divisor de HTML Gigante (era client/public/ferramentas/mini-sk/ferramentas/cloud/divisor-html.html)
js/98-juntador-plus.js← Juntador de Projetos — Plus — 🔧 Juntador de Projetos — Plus (era client/public/ferramentas/mini-sk/ferramentas/cloud/juntador-plus.html)
js/98-juntador.js     ← Juntador de Projetos HTML — 🔧 Juntador de Projetos HTML (era client/public/ferramentas/mini-sk/ferramentas/cloud/juntador.html)
js/98-leitor-universal.js← 📂 Leitor Universal de Arquivos — Leitor Universal de Arquivos (era client/public/ferramentas/mini-sk/ferramentas/cloud/leitor-universal.html)
js/98-monica-guia.js  ← API Monica — Guia Visual — 🤖 API Monica — Guia Visual (era client/public/ferramentas/mini-sk/ferramentas/cloud/monica-guia.html)
js/98-monica-passo.js ← Guia Monica API - Passo a Passo — 🔑 Guia Monica API (era client/public/ferramentas/mini-sk/ferramentas/cloud/monica-passo.html)
js/98-monta-projeto.js← Monta Projeto — 🧩 Monta Projeto (era client/public/ferramentas/mini-sk/ferramentas/cloud/monta-projeto.html)
js/98-montador-modulos.js← 🧩 Montador de Módulos — PWA Jurídico — 🧩 Montador de Módulos PWA JUR (era client/public/ferramentas/mini-sk/ferramentas/cloud/montador-modulos.html)
js/98-oficina-processo.js← Oficina SK — 📂 ' + e(titulo(r, nome)) + ' (era client/public/ferramentas/mini-sk/ferramentas/cloud/oficina-processo.html)
js/98-procurar-substituir.js← Procurar e Substituir — 🔍 Procurar e Substituir (era client/public/ferramentas/mini-sk/ferramentas/cloud/procurar-substituir.html)
js/98-raio-x-pasta.js ← Raio-X da Pasta — 🗂 Raio-X da Pasta (era client/public/ferramentas/mini-sk/ferramentas/cloud/raio-x-pasta.html)
js/98-receitas-prontas.js← Receitas Prontas — 📜 Receitas Prontas (era client/public/ferramentas/mini-sk/ferramentas/cloud/receitas-prontas.html)
js/98-sem-chiclete.js ← Sem Chiclete — tira o esticar sem travar — 🫧 Sem Chiclete (era client/public/ferramentas/mini-sk/ferramentas/cloud/sem-chiclete.html)
js/98-tsx-para-html.js← TSX para HTML — ⚛️ TSX → HTML (teste) (era client/public/ferramentas/mini-sk/ferramentas/cloud/tsx-para-html.html)
js/98-dissecador.js   ← 🔬 Dissecador de Código — 🔬 Dissecador de Código (era client/public/ferramentas/mini-sk/ferramentas/dissecador.html)
js/98-dividir-juntar.js← ✂️ Dividir e Juntar — ✂️ Dividir e 🧩 Juntar (era client/public/ferramentas/mini-sk/ferramentas/dividir-juntar.html)
js/98-laboratorio-visual.js← 🎯 Tocar e mudar (era client/public/ferramentas/mini-sk/ferramentas/laboratorio-visual.html)
js/98-mapeador.js     ← 🗺 Mapeador de Projeto (era client/public/ferramentas/mini-sk/ferramentas/mapeador.html)
js/98-meu-projeto.js  ← 🚀 Meu Projeto — 🚀 Meu Projeto (era client/public/ferramentas/mini-sk/ferramentas/meu-projeto.html)
js/98-passo-a-passo-neon.js← Passo a passo do Neon — 📖 Ligar um projeto ao Neon (passo a passo) (era client/public/ferramentas/mini-sk/ferramentas/passo-a-passo-neon.html)
js/98-mini-sk.js      ← Mini SK (era client/public/ferramentas/mini-sk/index.html)
js/98-montador-universal.js← Montador Universal — 🧩 Montador Universal (era client/public/ferramentas/montador-universal.html)
js/98-organizador.js  ← Organizador de Documentos — 📑 Organizador de Documentos (era client/public/ferramentas/organizador.html)
js/98-um-por-um.js    ← SK Um por Um (era client/public/ferramentas/um-por-um/index.html)
js/98-verificador-citacoes.js← Verificador de Citações (era client/public/ferramentas/verificador-citacoes.html)
js/98-ollama.js       ← 🦙 Ollama — SK Jurídico — 🦙 Ollama — IA grátis no seu aparelho (era client/public/ollama.html)
js/98-chave-ajuda.js  ← tela (era client/src/components/chave-ajuda.tsx)
js/98-ollama-card.js  ← 🦙 Ollama — IA grátis no próprio computador (ou no Termux do celular), (era client/src/components/ollama-card.tsx)
js/98-pwa-install.js  ← tela (era client/src/components/pwa-install.tsx)
js/98-theme-provider.js← tela (era client/src/components/theme-provider.tsx)
js/98-theme-toggle.js ← tela (era client/src/components/theme-toggle.tsx)
js/98-tiptap-editor.js← tela (era client/src/components/tiptap-editor.tsx)
js/98-accordion.js    ← tela (era client/src/components/ui/accordion.tsx)
js/98-alert-dialog.js ← tela (era client/src/components/ui/alert-dialog.tsx)
js/98-alert.js        ← tela (era client/src/components/ui/alert.tsx)
js/98-aspect-ratio.js ← tela (era client/src/components/ui/aspect-ratio.tsx)
js/98-avatar.js       ← tela (era client/src/components/ui/avatar.tsx)
js/98-badge.js        ← tela (era client/src/components/ui/badge.tsx)
js/98-breadcrumb.js   ← tela (era client/src/components/ui/breadcrumb.tsx)
js/98-button-group.js ← tela (era client/src/components/ui/button-group.tsx)
js/98-button.js       ← tela (era client/src/components/ui/button.tsx)
js/98-calendar.js     ← tela (era client/src/components/ui/calendar.tsx)
js/98-card.js         ← tela (era client/src/components/ui/card.tsx)
js/98-carousel.js     ← tela (era client/src/components/ui/carousel.tsx)
js/98-chart.js        ← tela (era client/src/components/ui/chart.tsx)
js/98-checkbox.js     ← tela (era client/src/components/ui/checkbox.tsx)
js/98-collapsible.js  ← tela (era client/src/components/ui/collapsible.tsx)
js/98-command.js      ← tela (era client/src/components/ui/command.tsx)
js/98-context-menu.js ← tela (era client/src/components/ui/context-menu.tsx)
js/98-dialog.js       ← tela (era client/src/components/ui/dialog.tsx)
js/98-drawer.js       ← tela (era client/src/components/ui/drawer.tsx)
js/98-dropdown-menu.js← tela (era client/src/components/ui/dropdown-menu.tsx)
js/98-empty.js        ← tela (era client/src/components/ui/empty.tsx)
js/98-field.js        ← tela (era client/src/components/ui/field.tsx)
js/98-form.js         ← tela (era client/src/components/ui/form.tsx)
js/98-hover-card.js   ← tela (era client/src/components/ui/hover-card.tsx)
js/98-input-group.js  ← tela (era client/src/components/ui/input-group.tsx)
js/98-input-otp.js    ← tela (era client/src/components/ui/input-otp.tsx)
js/98-input.js        ← tela (era client/src/components/ui/input.tsx)
js/98-item.js         ← tela (era client/src/components/ui/item.tsx)
js/98-kbd.js          ← tela (era client/src/components/ui/kbd.tsx)
js/98-label.js        ← tela (era client/src/components/ui/label.tsx)
js/98-menubar.js      ← tela (era client/src/components/ui/menubar.tsx)
js/98-navigation-menu.js← tela (era client/src/components/ui/navigation-menu.tsx)
js/98-pagination.js   ← tela (era client/src/components/ui/pagination.tsx)
js/98-popover.js      ← tela (era client/src/components/ui/popover.tsx)
js/98-progress.js     ← tela (era client/src/components/ui/progress.tsx)
js/98-radio-group.js  ← tela (era client/src/components/ui/radio-group.tsx)
js/98-resizable.js    ← tela (era client/src/components/ui/resizable.tsx)
js/98-scroll-area.js  ← tela (era client/src/components/ui/scroll-area.tsx)
js/98-select.js       ← tela (era client/src/components/ui/select.tsx)
js/98-separator.js    ← tela (era client/src/components/ui/separator.tsx)
js/98-sheet.js        ← tela (era client/src/components/ui/sheet.tsx)
js/98-sidebar.js      ← tela (era client/src/components/ui/sidebar.tsx)
js/98-skeleton.js     ← tela (era client/src/components/ui/skeleton.tsx)
js/98-slider.js       ← tela (era client/src/components/ui/slider.tsx)
js/98-sonner.js       ← tela (era client/src/components/ui/sonner.tsx)
js/98-spinner.js      ← tela (era client/src/components/ui/spinner.tsx)
js/98-switch.js       ← tela (era client/src/components/ui/switch.tsx)
js/98-table.js        ← tela (era client/src/components/ui/table.tsx)
js/98-tabs.js         ← tela (era client/src/components/ui/tabs.tsx)
js/98-textarea.js     ← tela (era client/src/components/ui/textarea.tsx)
js/98-toast.js        ← tela (era client/src/components/ui/toast.tsx)
js/98-toaster.js      ← tela (era client/src/components/ui/toaster.tsx)
js/98-toggle-group.js ← tela (era client/src/components/ui/toggle-group.tsx)
js/98-toggle.js       ← tela (era client/src/components/ui/toggle.tsx)
js/98-tooltip.js      ← tela (era client/src/components/ui/tooltip.tsx)
js/98-admin.js        ← tela (era client/src/pages/admin.tsx)
js/98-assinatura.js   ← tela (era client/src/pages/assinatura.tsx)
js/98-auditoria-financeira.js← tela (era client/src/pages/auditoria-financeira.tsx)
js/98-codigo.js       ← tela (era client/src/pages/codigo.tsx)
js/98-colaborativo.js ← SK Jurídico v1.6.0 — Modo Colaborativo Múltiplos advogados editam o me (era client/src/pages/colaborativo.tsx)
js/98-comparador-juridico.js← tela (era client/src/pages/comparador-juridico.tsx)
js/98-comunicacoes-cnj.js← tela (era client/src/pages/comunicacoes-cnj.tsx)
js/98-configuracoes.js← tela (era client/src/pages/configuracoes.tsx)
js/98-consulta-corporativo.js← tela (era client/src/pages/consulta-corporativo.tsx)
js/98-consulta-pdpj.js← tela (era client/src/pages/consulta-pdpj.tsx)
js/98-consulta-processual.js← tela (era client/src/pages/consulta-processual.tsx)
js/98-ementas.js      ← tela (era client/src/pages/ementas.tsx)
js/98-escritorio.js   ← tela (era client/src/pages/escritorio.tsx)
js/98-ferramentas.js  ← tela (era client/src/pages/ferramentas.tsx)
js/98-filtrador.js    ← tela (era client/src/pages/filtrador.tsx)
js/98-historico.js    ← tela (era client/src/pages/historico.tsx)
js/98-jurisprudencia.js← tela (era client/src/pages/jurisprudencia.tsx)
js/98-legal-assistant.js← tela (era client/src/pages/legal-assistant.tsx)
js/98-login.js        ← tela (era client/src/pages/login.tsx)
js/98-not-found.js    ← tela (era client/src/pages/not-found.tsx)
js/98-painel-processos.js← tela (era client/src/pages/painel-processos.tsx)
js/98-pje.js          ← tela (era client/src/pages/pje.tsx)
js/98-playground.js   ← tela (era client/src/pages/playground.tsx)
js/98-prazos.js       ← tela (era client/src/pages/prazos.tsx)
js/98-previdenciario.js← tela (era client/src/pages/previdenciario.tsx)
js/98-robo-djen.js    ← tela (era client/src/pages/robo-djen.tsx)
js/98-status.js       ← tela (era client/src/pages/status.tsx)
js/98-templates-juridicos.js← tela (era client/src/pages/templates-juridicos.tsx)
js/98-token-generator.js← tela (era client/src/pages/token-generator.tsx)
js/98-tramitacao.js   ← tela (era client/src/pages/tramitacao.tsx)
js/98-inicio.js       ← SK-Juridico-1-7-6-22-12-C-destravado — SK-Juridico-1-7-6-22-12-C-destr (era index.html)
js/99-app.js          ← o último: monta a tela com o que embarcou
```

## 3. As partes, uma por uma

| # | Era | Vira | Tipo | O que faz | Usa |
|---|---|---|---|---|---|
| 1 | `shared/schema.ts` | `js/10-schema.js` | dados | — | — |
| 2 | `shared/db.ts` | `js/15-db.js` | dados | — | schema.ts |
| 3 | `build-server.mjs` | `js/20-build-server.js` | logica | buildAll | — |
| 4 | `capacitor.config.ts` | `js/25-capacitor-config.js` | logica | — | — |
| 5 | `client/public/cacador-erros.js` | `js/30-cacador-erros.js` | logica | 🐞 CAÇADOR DE ERROS — só observa, não muda nada no Jurídico. Anota sozinho: - erros da pág | — |
| 6 | `client/public/ferramentas/ai-studio/js/ais-tudo.js` | `js/35-ais-tudo.js` | logica | AI Studio — ais-tudo.js (08/12-L) 🌓 Claro/escuro com um toque (só os temas simples). 🧰 K | — |
| 7 | `client/public/ferramentas/ai-studio/js/baixar-seguro.js` | `js/40-baixar-seguro.js` | logica | AI Studio — baixar-seguro.js (11/12-A): todo "baixar" do app passa por aqui. No celular ap | — |
| 8 | `client/public/ferramentas/ai-studio/js/conversa-celular.js` | `js/45-conversa-celular.js` | logica | AI Studio — conversa-celular.js · 🗨 CONVERSA MAIS FÁCIL NO CELULAR (05/12) 1) Código/arqu | — |
| 9 | `client/public/ferramentas/ai-studio/js/economico.js` | `js/50-economico.js` | logica | 💰 Modo econômico — AI Studio (04/12) O que mais gastava crédito: mandar até 32 mil tokens | — |
| 10 | `client/public/ferramentas/ai-studio/js/editor-projeto.js` | `js/55-editor-projeto.js` | logica | 💻 Editor ↔ Projeto ↔ Terminal — AI Studio (04/12) O 💻 Editor agora trabalha com PROJETO, | — |
| 11 | `client/public/ferramentas/ai-studio/js/ferramentas-extras.js` | `js/60-ferramentas-extras.js` | logica | AI Studio — ferramentas-extras.js (10/12-G): as ferramentas soltas agora vêm DENTRO do app | — |
| 12 | `client/public/ferramentas/ai-studio/js/github-projeto.js` | `js/65-github-projeto.js` | logica | AI Studio — github-projeto.js (10/12): 🐙 PROJETO DO GITHUB, igual ao ☁️ do Meu Chat. • 📦 | — |
| 13 | `client/public/ferramentas/ai-studio/js/juridico-motor.js` | `js/70-juridico-motor.js` | logica | AI Studio — juridico-motor.js (gerado da Oficina SK; + regras regex): o motor do processo  | — |
| 14 | `client/public/ferramentas/ai-studio/js/kits-terminal.js` | `js/75-kits-terminal.js` | logica | Kits do terminal (Meu Chat): voz, servir, juntar, dividir, faxina — embutidos | — |
| 15 | `client/public/ferramentas/ai-studio/js/md-vivo.js` | `js/80-md-vivo.js` | logica | 📑 MD VIVO — AI Studio (17/12): o .md aparece arrumado (igual o Mini SK) e os blocos de co | — |
| 16 | `client/public/ferramentas/ai-studio/js/modo-juridico.js` | `js/85-modo-juridico.js` | logica | AI Studio — modo-juridico.js (13/12-A) · ⚖️ MODO JURÍDICO O mesmo jeito do AI Studio (impo | — |
| 17 | `client/public/ferramentas/ai-studio/js/montar-app.js` | `js/90-montar-app.js` | logica | AI Studio — montar-app.js (21/12-X) · 🧱 MONTAR APP: o jeito fácil de usar a receita "Mont | — |
| 18 | `client/public/ferramentas/ai-studio/js/pacotes.js` | `js/91-pacotes.js` | logica | AI Studio — pacotes.js (05/12) 📚 PACOTES DE INSTRUÇÃO que você LIGA quando quer (desligad | — |
| 19 | `client/public/ferramentas/ai-studio/js/partes-juntar.js` | `js/92-partes-juntar.js` | logica | AI Studio — partes-juntar.js · ✂️ DIVIDIR e 🧩 JUNTAR, DENTRO do chat (06/12) Substitui a  | — |
| 20 | `client/public/ferramentas/ai-studio/js/pc-acoes.js` | `js/93-pc-acoes.js` | logica | AI Studio — pc-acoes.js (01/12) ⚡ AÇÕES NO TERMINAL, num toque — o "terminal completo" do  | — |
| 21 | `client/public/ferramentas/ai-studio/js/pc-extras.js` | `js/94-pc-extras.js` | logica | $id, tokenTerm, virouPC, acharTerminalPC | — |
| 22 | `client/public/ferramentas/ai-studio/js/ponte-pai.js` | `js/95-ponte-pai.js` | logica | 🔗 Ponte com quem abriu o AI Studio (Caça-Bug, jurídico…) — 04/12 Fala a mesma "língua" do | — |
| 23 | `client/public/ferramentas/ai-studio/js/previa-viva.js` | `js/96-previa-viva.js` | logica | AI Studio — previa-viva.js (11/12-A) · 👁 PRÉVIA QUE RODA PROJETO MODULAR Pega TODOS os ar | — |
| 24 | `client/public/ferramentas/ai-studio/js/receitas-guardar.js` | `js/97-receitas-guardar.js` | logica | 💾 GUARDAR E PUXAR AS RECEITAS — igual no AI Studio, no Caça-Bug, no Mini SK e no Jurídico | — |
| 25 | `client/public/ferramentas/ai-studio/js/receitas-leitor.js` | `js/98-receitas-leitor.js` | logica | receitas-leitor.js (13/12-A) · 📜 lê receita de QUALQUER jeito que a IA mandar Aceita: o . | — |
| 26 | `client/public/ferramentas/ai-studio/js/receitas-prontas.js` | `js/98-receitas-prontas.js` | logica | AI Studio — receitas-prontas.js (13/12): as receitas que já vêm dentro | — |
| 27 | `client/public/ferramentas/ai-studio/js/receitas.js` | `js/98-receitas.js` | logica | $id, toast, esc, pausa | — |
| 28 | `client/public/ferramentas/ai-studio/js/repo-ais.js` | `js/98-repo-ais.js` | logica | AI Studio — repo-ais.js (05/12): ☁️ o repositório do GitHub como banco (SK_REPO). ⬆ manda  | — |
| 29 | `client/public/ferramentas/ai-studio/js/rodar-projeto.js` | `js/98-rodar-projeto.js` | logica | ▶ Rodar meu projeto · 🧩 Juntar num HTML — AI Studio (04/12) Um lugar só para jogar o códi | — |
| 30 | `client/public/ferramentas/ai-studio/js/saldo-comum.js` | `js/98-saldo-comum.js` | logica | 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você coloca QUANTO DE CRÉDIT | — |
| 31 | `client/public/ferramentas/ai-studio/js/sk-repo.js` | `js/98-sk-repo.js` | logica | ☁️ REPOSITÓRIO COMO BANCO — comum aos apps (05/12) Igual ao da Replit: você põe o token do | — |
| 32 | `client/public/ferramentas/ai-studio/js/tela-compacta.js` | `js/98-tela-compacta.js` | logica | AI Studio — tela-compacta.js (06/12-J) Mais espaço para ver a conversa no celular: - a lin | — |
| 33 | `client/public/ferramentas/ai-studio/js/terminal-chat.js` | `js/98-terminal-chat.js` | logica | AI Studio — terminal-chat.js (06/12-I) · ⌨️ TERMINAL NO CHAT (liga e desliga) Ligado: o te | — |
| 34 | `client/public/ferramentas/ai-studio/js/terminal-claro.js` | `js/98-terminal-claro.js` | logica | AI Studio — terminal-claro.js (21/12-X) 1) No tema CLARO o terminal fica claro também (ant | — |
| 35 | `client/public/ferramentas/ai-studio/js/voz-ais.js` | `js/98-voz-ais.js` | logica | AI Studio — voz-ais.js (05/12): liga o 🎙 Conversar por voz (SK_VOZ) neste chat. Usa a IA  | — |
| 36 | `client/public/ferramentas/ai-studio/js/voz-conversa.js` | `js/98-voz-conversa.js` | logica | 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/12) Igual ao do juríd | — |
| 37 | `client/public/ferramentas/ai-studio/js/zip-indice.js` | `js/98-zip-indice.js` | logica | 📑 Índice do zip — AI Studio (04/12) Antes de mandar um projeto .zip para a IA, mostra a l | — |
| 38 | `client/public/ferramentas/ai-studio/kits/juntar.py` | `js/98-juntar.js` | logica | -*- coding: utf-8 -*- | x.css, x.js |
| 39 | `client/public/ferramentas/ai-studio/kits/organizar.py` | `js/98-organizar.js` | logica | -*- coding: utf-8 -*- | — |
| 40 | `client/public/ferramentas/ai-studio/kits/servir.py` | `js/98-servir.js` | logica | -*- coding: utf-8 -*- | — |
| 41 | `client/public/ferramentas/ai-studio/kits/voz-francisco.py` | `js/98-voz-francisco.js` | logica | !/usr/bin/env python3 -*- coding: utf-8 -*- | — |
| 42 | `client/public/ferramentas/ai-studio/lib/segredos.js` | `js/98-segredos.js` | logica | 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem parar no chat, na IA ne | — |
| 43 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/ais-tudo.js` | `js/98-ais-tudo.js` | logica | AI Studio — ais-tudo.js (08/12-L) 🌓 Claro/escuro com um toque (só os temas simples). 🧰 K | — |
| 44 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/baixar-seguro.js` | `js/98-baixar-seguro.js` | logica | AI Studio — baixar-seguro.js (11/12-A): todo "baixar" do app passa por aqui. No celular ap | — |
| 45 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/conversa-celular.js` | `js/98-conversa-celular.js` | logica | AI Studio — conversa-celular.js · 🗨 CONVERSA MAIS FÁCIL NO CELULAR (05/12) 1) Código/arqu | — |
| 46 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/economico.js` | `js/98-economico.js` | logica | 💰 Modo econômico — AI Studio (04/12) O que mais gastava crédito: mandar até 32 mil tokens | — |
| 47 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/editor-projeto.js` | `js/98-editor-projeto.js` | logica | 💻 Editor ↔ Projeto ↔ Terminal — AI Studio (04/12) O 💻 Editor agora trabalha com PROJETO, | — |
| 48 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/ferramentas-extras.js` | `js/98-ferramentas-extras.js` | logica | AI Studio — ferramentas-extras.js (10/12-G): as ferramentas soltas agora vêm DENTRO do app | — |
| 49 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/github-projeto.js` | `js/98-github-projeto.js` | logica | AI Studio — github-projeto.js (10/12): 🐙 PROJETO DO GITHUB, igual ao ☁️ do Meu Chat. • 📦 | — |
| 50 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/juridico-motor.js` | `js/98-juridico-motor.js` | logica | AI Studio — juridico-motor.js (gerado da Oficina SK; + regras regex): o motor do processo  | — |
| 51 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/kits-terminal.js` | `js/98-kits-terminal.js` | logica | Kits do terminal (Meu Chat): voz, servir, juntar, dividir, faxina — embutidos | — |
| 52 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/md-vivo.js` | `js/98-md-vivo.js` | logica | 📑 MD VIVO — AI Studio (17/12): o .md aparece arrumado (igual o Mini SK) e os blocos de co | — |
| 53 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/modo-juridico.js` | `js/98-modo-juridico.js` | logica | AI Studio — modo-juridico.js (13/12-A) · ⚖️ MODO JURÍDICO O mesmo jeito do AI Studio (impo | — |
| 54 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/pacotes.js` | `js/98-pacotes.js` | logica | AI Studio — pacotes.js (05/12) 📚 PACOTES DE INSTRUÇÃO que você LIGA quando quer (desligad | — |
| 55 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/partes-juntar.js` | `js/98-partes-juntar.js` | logica | AI Studio — partes-juntar.js · ✂️ DIVIDIR e 🧩 JUNTAR, DENTRO do chat (06/12) Substitui a  | — |
| 56 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/pc-acoes.js` | `js/98-pc-acoes.js` | logica | AI Studio — pc-acoes.js (01/12) ⚡ AÇÕES NO TERMINAL, num toque — o "terminal completo" do  | — |
| 57 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/pc-extras.js` | `js/98-pc-extras.js` | logica | $id, tokenTerm, virouPC, acharTerminalPC | — |
| 58 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/ponte-pai.js` | `js/98-ponte-pai.js` | logica | 🔗 Ponte com quem abriu o AI Studio (Caça-Bug, jurídico…) — 04/12 Fala a mesma "língua" do | — |
| 59 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/previa-viva.js` | `js/98-previa-viva.js` | logica | AI Studio — previa-viva.js (11/12-A) · 👁 PRÉVIA QUE RODA PROJETO MODULAR Pega TODOS os ar | — |
| 60 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/receitas-guardar.js` | `js/98-receitas-guardar.js` | logica | 💾 GUARDAR E PUXAR AS RECEITAS — igual no AI Studio, no Caça-Bug, no Mini SK e no Jurídico | — |
| 61 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/receitas-leitor.js` | `js/98-receitas-leitor.js` | logica | receitas-leitor.js (13/12-A) · 📜 lê receita de QUALQUER jeito que a IA mandar Aceita: o . | — |
| 62 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/receitas-prontas.js` | `js/98-receitas-prontas.js` | logica | AI Studio — receitas-prontas.js (13/12): as receitas que já vêm dentro | — |
| 63 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/receitas.js` | `js/98-receitas.js` | logica | $id, toast, esc, pausa | — |
| 64 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/repo-ais.js` | `js/98-repo-ais.js` | logica | AI Studio — repo-ais.js (05/12): ☁️ o repositório do GitHub como banco (SK_REPO). ⬆ manda  | — |
| 65 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/rodar-projeto.js` | `js/98-rodar-projeto.js` | logica | ▶ Rodar meu projeto · 🧩 Juntar num HTML — AI Studio (04/12) Um lugar só para jogar o códi | — |
| 66 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/saldo-comum.js` | `js/98-saldo-comum.js` | logica | 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você coloca QUANTO DE CRÉDIT | — |
| 67 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/sk-repo.js` | `js/98-sk-repo.js` | logica | ☁️ REPOSITÓRIO COMO BANCO — comum aos apps (05/12) Igual ao da Replit: você põe o token do | — |
| 68 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/tela-compacta.js` | `js/98-tela-compacta.js` | logica | AI Studio — tela-compacta.js (06/12-J) Mais espaço para ver a conversa no celular: - a lin | — |
| 69 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/terminal-chat.js` | `js/98-terminal-chat.js` | logica | AI Studio — terminal-chat.js (06/12-I) · ⌨️ TERMINAL NO CHAT (liga e desliga) Ligado: o te | — |
| 70 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/terminal-claro.js` | `js/98-terminal-claro.js` | logica | AI Studio — terminal-claro.js (18/12-U) 1) No tema CLARO o terminal fica claro também (ant | — |
| 71 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/voz-ais.js` | `js/98-voz-ais.js` | logica | AI Studio — voz-ais.js (05/12): liga o 🎙 Conversar por voz (SK_VOZ) neste chat. Usa a IA  | — |
| 72 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/voz-conversa.js` | `js/98-voz-conversa.js` | logica | 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/12) Igual ao do juríd | — |
| 73 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/zip-indice.js` | `js/98-zip-indice.js` | logica | 📑 Índice do zip — AI Studio (04/12) Antes de mandar um projeto .zip para a IA, mostra a l | — |
| 74 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/kits/juntar.py` | `js/98-juntar.js` | logica | -*- coding: utf-8 -*- | x.css, x.js |
| 75 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/kits/organizar.py` | `js/98-organizar.js` | logica | -*- coding: utf-8 -*- | — |
| 76 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/kits/servir.py` | `js/98-servir.js` | logica | -*- coding: utf-8 -*- | — |
| 77 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/kits/voz-francisco.py` | `js/98-voz-francisco.js` | logica | !/usr/bin/env python3 -*- coding: utf-8 -*- | — |
| 78 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/lib/segredos.js` | `js/98-segredos.js` | logica | 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem parar no chat, na IA ne | — |
| 79 | `client/public/ferramentas/cacabug/ferramentas/analisador-corretor.js` | `js/98-analisador-corretor.js` | logica | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: 1 (2).h | — |
| 80 | `client/public/ferramentas/cacabug/ferramentas/analisador-projeto.js` | `js/98-analisador-projeto.js` | logica | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: Analisa | — |
| 81 | `client/public/ferramentas/cacabug/ferramentas/analisador-universal.js` | `js/98-analisador-universal.js` | logica | Ferramenta do Caça-Bug — gerada a partir do HTML original (não edite aqui; edite o origina | — |
| 82 | `client/public/ferramentas/cacabug/ferramentas/banco-neon.js` | `js/98-banco-neon.js` | logica | Ferramenta do Caça-Bug 2.9 — veio do AI Studio (estava solta lá, sem falar com nada) | — |
| 83 | `client/public/ferramentas/cacabug/ferramentas/caca-sql.js` | `js/98-caca-sql.js` | logica | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: caca-sq | — |
| 84 | `client/public/ferramentas/cacabug/ferramentas/catalogador.js` | `js/98-catalogador.js` | logica | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: Catalog | — |
| 85 | `client/public/ferramentas/cacabug/ferramentas/chaves.js` | `js/98-chaves.js` | logica | Ferramenta do Caça-Bug 2.9 — veio do AI Studio (estava solta lá, sem falar com nada) | — |
| 86 | `client/public/ferramentas/cacabug/ferramentas/cirurgiao-juridico.js` | `js/98-cirurgiao-juridico.js` | logica | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: 8 (2).h | — |
| 87 | `client/public/ferramentas/cacabug/ferramentas/cirurgiao.js` | `js/98-cirurgiao.js` | logica | Ferramenta do Caça-Bug — gerada a partir do HTML original (não edite aqui; edite o origina | — |
| 88 | `client/public/ferramentas/cacabug/ferramentas/colecionador-receitas.js` | `js/98-colecionador-receitas.js` | logica | Ferramenta do Caça-Bug 2.22 | — |
| 89 | `client/public/ferramentas/cacabug/ferramentas/comparador-versoes.js` | `js/98-comparador-versoes.js` | logica | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: 5.html | — |
| 90 | `client/public/ferramentas/cacabug/ferramentas/corretor-auto.js` | `js/98-corretor-auto.js` | logica | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: Correto | — |
| 91 | `client/public/ferramentas/cacabug/ferramentas/dependencias.js` | `js/98-dependencias.js` | logica | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: 3 (2).h | — |
| 92 | `client/public/ferramentas/cacabug/ferramentas/desembrulhar.js` | `js/98-desembrulhar.js` | logica | Ferramenta do Caça-Bug — vinda do Laboratório (16/11) | — |
| 93 | `client/public/ferramentas/cacabug/ferramentas/destravar-html.js` | `js/98-destravar-html.js` | logica | Ferramenta do Caça-Bug 2.20 — veio do Mini SK (13/12) | — |
| 94 | `client/public/ferramentas/cacabug/ferramentas/dissecador.js` | `js/98-dissecador.js` | logica | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: disseca | — |
| 95 | `client/public/ferramentas/cacabug/ferramentas/dividir-juntar.js` | `js/98-dividir-juntar.js` | logica | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: dividir | — |
| 96 | `client/public/ferramentas/cacabug/ferramentas/gerador-eas.js` | `js/98-gerador-eas.js` | logica | Ferramenta do Caça-Bug — gerada a partir do HTML original (não edite aqui; edite o origina | — |
| 97 | `client/public/ferramentas/cacabug/ferramentas/imagem.js` | `js/98-imagem.js` | logica | Ferramenta do Caça-Bug 2.9 — veio do AI Studio (estava solta lá, sem falar com nada) | — |
| 98 | `client/public/ferramentas/cacabug/ferramentas/juntador-plus.js` | `js/98-juntador-plus.js` | logica | Ferramenta do Caça-Bug 2.20 — veio do Mini SK (13/12) | — |
| 99 | `client/public/ferramentas/cacabug/ferramentas/leitor-backup.js` | `js/98-leitor-backup.js` | logica | Ferramenta do Caça-Bug 2.9 — veio do AI Studio (estava solta lá, sem falar com nada) | — |
| 100 | `client/public/ferramentas/cacabug/ferramentas/leitor-md.js` | `js/98-leitor-md.js` | logica | Ferramenta do Caça-Bug 2.31 (17/12) | — |
| 101 | `client/public/ferramentas/cacabug/ferramentas/leitor.js` | `js/98-leitor.js` | logica | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: leitor- | — |
| 102 | `client/public/ferramentas/cacabug/ferramentas/limpa-projeto.js` | `js/98-limpa-projeto.js` | logica | Ferramenta do Caça-Bug 2.20 — veio do Mini SK (13/12) | — |
| 103 | `client/public/ferramentas/cacabug/ferramentas/mapeador.js` | `js/98-mapeador.js` | logica | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: mapeado | — |
| 104 | `client/public/ferramentas/cacabug/ferramentas/markdown.js` | `js/98-markdown.js` | logica | Ferramenta do Caça-Bug 2.9 — veio do AI Studio (estava solta lá, sem falar com nada) | — |
| 105 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/00-base.js` | `js/98-base.js` | logica | Meu Chat — 00-base.js: peças comuns (MC) | — |
| 106 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/10-banco.js` | `js/98-banco.js` | logica | Meu Chat — 10-banco.js: onde tudo fica guardado (IndexedDB do aparelho — não some ao fecha | — |
| 107 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/11-online.js` | `js/98-online.js` | logica | Meu Chat — 11-online.js · ☁️ MODO ONLINE (IGUAL À REPLIT) (19/11) Antes: cada aparelho gua | — |
| 108 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/12-nuvem.js` | `js/98-nuvem.js` | logica | Meu Chat — 12-nuvem.js · ☁️ NUVEM (Supabase) — 17/11 - O chat continua funcionando SEM int | — |
| 109 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/13-aovivo.js` | `js/98-aovivo.js` | logica | Meu Chat — 13-aovivo.js · ⚡ AO VIVO (20/11) O que você escreve num aparelho aparece no out | — |
| 110 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/14-entrada.js` | `js/98-entrada.js` | logica | Meu Chat — 14-entrada.js · 🔑 TELA DE LOGIN NA ENTRADA (17/11) Igual à Replit: abriu o Meu | — |
| 111 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/16-ver-nuvem.js` | `js/98-ver-nuvem.js` | logica | Meu Chat — 16-ver-nuvem.js · 📊 VER A NUVEM (20/11) Uma janela para CONFERIR o que está gu | — |
| 112 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/20-provedores.js` | `js/98-provedores.js` | logica | Meu Chat — 20-provedores.js: conversar com as IAs (Gemini, Groq, OpenRouter, OpenAI, DeepS | — |
| 113 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/30-memoria.js` | `js/98-memoria.js` | logica | Meu Chat — 30-memoria.js: 🧠 a memória que vai junto em TODA conversa. A IA guarda sozinha | — |
| 114 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/33-contextos.js` | `js/98-contextos.js` | logica | Meu Chat — 33-contextos.js: 📌 CONTEXTOS — "cartões" de assunto que você LIGA e DESLIGA. D | — |
| 115 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/34-guia.js` | `js/98-guia.js` | logica | 🧭 Painel do Guia (16/11): o que é cada app do Maikon, a versão atual e COMO USAR, passo a | — |
| 116 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/35-jeito.js` | `js/98-jeito.js` | logica | Meu Chat — 35-jeito.js: 🎭 O JEITO DE CADA IA. Para não ter "mudança drástica" quando troc | — |
| 117 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/36-gasto.js` | `js/98-gasto.js` | logica | Meu Chat — 36-gasto.js · 💰 QUANTO GASTOU (17/11) Igual ao da Monica: embaixo de cada resp | — |
| 118 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/37-arquivos.js` | `js/98-arquivos.js` | logica | Meu Chat — 37-arquivos.js · 📎 ARQUIVOS, 📦 ZIP e 🔤 ACENTOS (17/11) - 🔤 Lê qualquer text | — |
| 119 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/37-limpo.js` | `js/98-limpo.js` | logica | Meu Chat — 37-limpo.js (05/12) 🧹 SEM COMANDO INTERNO: um toque desliga tudo que o app col | — |
| 120 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/38-codigos.js` | `js/98-codigos.js` | logica | Meu Chat — 38-codigos.js · 🧪 MEUS CÓDIGOS (17/11) Igual ao playground do jurídico origina | — |
| 121 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/38-voz-conversa.js` | `js/98-voz-conversa.js` | logica | Meu Chat — 38-voz-conversa.js (05/12): liga o 🎙 Conversar por voz (SK_VOZ) no 💬 Chat ofi | — |
| 122 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/39-qr.js` | `js/98-qr.js` | logica | Meu Chat — 39-qr.js · 🔳 LER QR CODE (17/11) Aponta a câmera (ou escolhe um print) e o tex | — |
| 123 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/40-voz.js` | `js/98-voz.js` | logica | Meu Chat — 40-voz.js: 🎤 falar (ditado) e 🔊 ouvir a resposta. 🔊 DOIS "motores" de voz (⚙ | — |
| 124 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/41-pronto.js` | `js/98-pronto.js` | logica | Meu Chat — 41-pronto.js · 🔔 AVISO DE "RESPOSTA PRONTA" (18/11) Para o Ollama (ou qualquer | — |
| 125 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/42-testar.js` | `js/98-testar.js` | logica | Meu Chat — 42-testar.js · 🧪 TESTAR O CÓDIGO AQUI DENTRO (a "sandbox") (18/11) Sandbox = u | — |
| 126 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/43-links.js` | `js/98-links.js` | logica | Meu Chat — 43-links.js · 🔗 LINKS E NAVEGADOR INTERNO (18/11) Um "colador de links" aqui d | — |
| 127 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/44-docs.js` | `js/98-docs.js` | logica | Meu Chat — 44-docs.js · 📄 DOCUMENTAÇÃO DOS PROJETOS (18/11) Cada projeto tem um README.md | — |
| 128 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/45-mesa.js` | `js/98-mesa.js` | logica | Meu Chat — 45-mesa.js · 🧰 MESA DO LADO (18/11) — para tela grande (computador, .exe, tabl | — |
| 129 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/50-internet.js` | `js/98-internet.js` | logica | Meu Chat — 50-internet.js: 🌐 pesquisar e 🔗 ler links. - Gemini e Claude pesquisam sozinh | — |
| 130 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/60-previa.js` | `js/98-previa.js` | logica | Meu Chat — 60-previa.js: 👁 ver o código funcionando, na hora. - HTML: abre a página como  | — |
| 131 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/70-texto.js` | `js/98-texto.js` | logica | Meu Chat — 70-texto.js: mostra a resposta da IA bonitinha (negrito, listas, links, blocos  | — |
| 132 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/80-chat.js` | `js/98-chat.js` | logica | Meu Chat — 80-chat.js: a conversa (mensagens, fotos, mandar, parar, lista de conversas). C | — |
| 133 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/85-config.js` | `js/98-config.js` | logica | Meu Chat — 85-config.js: ⚙️ chaves das IAs, modelo, busca, voz, instruções, tema | — |
| 134 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/87-cofre.js` | `js/98-cofre.js` | logica | Meu Chat — 87-cofre.js: 🔐 Cofre de chaves. Mostra cada chave guardada (👁 ver, 📋 copiar) | — |
| 135 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/88-repo-terminal.js` | `js/98-repo-terminal.js` | logica | pausa, pCaixa, b64, deB64 | — |
| 136 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/89-kits.js` | `js/98-kits.js` | logica | Meu Chat — 89-kits.js (08/12-B) · 🧰 KITS NO TERMINAL + ✂️ DIVIDIR / 🔗 JUNTAR Na barra do | — |
| 137 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/90-backup.js` | `js/98-backup.js` | logica | Meu Chat — 90-backup.js: 💾 backup de tudo (conversas + memória + ajustes) e restaurar SEM | — |
| 138 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/91-restaurar.js` | `js/98-restaurar.js` | logica | Meu Chat — 91-restaurar.js · ♻️ RESTAURAR QUALQUER BACKUP (18/11) O ⤒ Restaurar agora ente | — |
| 139 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/95-ponte-lab.js` | `js/98-ponte-lab.js` | logica | 🔬 Ponte com o Laboratório: quando o Meu Chat está DENTRO do Laboratório (aba 🤖 IA), o La | — |
| 140 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/99-app.js` | css/app.css | logica | Meu Chat — 99-app.js: liga tudo quando abre | — |
| 141 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/janela-pc.js` | `js/98-janela-pc.js` | logica | 🖥 JANELA DO PC (18/11) — igual ao Mini SK para PC: um botão para a janela ir de 📱 cara d | — |
| 142 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/cofre-arquivo.js` | `js/98-cofre-arquivo.js` | logica | 🔐 Arquivo de chaves do Maikon — o MESMO formato no Mini SK, no Meu Chat e no que vier dep | — |
| 143 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/ferramentas-lista.js` | `js/98-ferramentas-lista.js` | logica | lista das ferramentas sem IA (20/11) — usada pela 🧰 Mesa | — |
| 144 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/ferramentas-montadas.js` | `js/98-ferramentas-montadas.js` | logica | Meu Chat — ferramentas MONTADAS (04/12, Caça-Bug 2.9) Antes cada ferramenta era um .html s | — |
| 145 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/guia-maikon.js` | `js/98-guia-maikon.js` | logica | 🧭 Guia das ferramentas do Maikon — o MESMO texto em todos os apps (Mini SK, Meu Chat…). A | — |
| 146 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/guia-versoes.js` | `js/98-guia-versoes.js` | logica | 🧭 Guia das VERSÕES — o que é cada app do Maikon, qual a versão atual, e COMO USAR (passo  | — |
| 147 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/kits-terminal.js` | `js/98-kits-terminal.js` | logica | Kits do terminal (Meu Chat): voz, servir, juntar, dividir, faxina — embutidos | — |
| 148 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/nuvem-neon.js` | `js/98-nuvem-neon.js` | logica | 🐘 Nuvem pelo NEON (17/11) — usada pelo Meu Chat e pelo SK Jurídico HTML. Você cola o ende | — |
| 149 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/playground-replit.js` | `js/98-playground-replit.js` | logica | ESC, App, completo, limparDoc | — |
| 150 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/reconhecer.js` | `js/98-reconhecer.js` | logica | ♻️ RECONHECER (18/11) — a mesma peça no Meu Chat, no SK Jurídico HTML e no 🗄 Banco. Receb | — |
| 151 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/saldo-comum.js` | `js/98-saldo-comum.js` | logica | 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você coloca QUANTO DE CRÉDIT | — |
| 152 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/segredos.js` | `js/98-segredos.js` | logica | 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem parar no chat, na IA ne | — |
| 153 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/voz-conversa.js` | `js/98-voz-conversa.js` | logica | 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/12) Igual ao do juríd | — |
| 154 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/nuvem-embutida.js` | `js/98-nuvem-embutida.js` | logica | ☁️ SUPABASE EMBUTIDO (17/11 · 20/11: projeto do Maikon, conta maikonmg1@hotmail.com, chave | — |
| 155 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/voz-francisco.py` | `js/98-voz-francisco.js` | logica | !/usr/bin/env python3 -*- coding: utf-8 -*- | — |
| 156 | `client/public/ferramentas/cacabug/ferramentas/monta-projeto.js` | `js/98-monta-projeto.js` | logica | Ferramenta do Caça-Bug 2.20 — veio do Mini SK (13/12) | — |
| 157 | `client/public/ferramentas/cacabug/ferramentas/montar.py` | `js/98-montar.js` | logica | Monta ferramentas/*.js do Caça-Bug a partir dos HTML originais (sem mexer neles). Uso: pyt | — |
| 158 | `client/public/ferramentas/cacabug/ferramentas/oficina-v4.js` | `js/98-oficina-v4.js` | logica | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: SK v4.h | — |
| 159 | `client/public/ferramentas/cacabug/ferramentas/playground.js` | `js/98-playground.js` | logica | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: Playgro | — |
| 160 | `client/public/ferramentas/cacabug/ferramentas/preparador.js` | `js/98-preparador.js` | logica | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: prepara | package.json |
| 161 | `client/public/ferramentas/cacabug/ferramentas/procurar.js` | `js/98-procurar.js` | logica | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: procura | — |
| 162 | `client/public/ferramentas/cacabug/ferramentas/projeto-lab.js` | `js/98-projeto-lab.js` | logica | Ferramenta do Caça-Bug — gerada a partir do HTML original (não edite aqui; edite o origina | — |
| 163 | `client/public/ferramentas/cacabug/ferramentas/pwa.js` | `js/98-pwa.js` | logica | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: Pwa 2 ( | — |
| 164 | `client/public/ferramentas/cacabug/ferramentas/raio-x-pasta.js` | `js/98-raio-x-pasta.js` | logica | Ferramenta do Caça-Bug 2.20 — veio do Mini SK (13/12) | — |
| 165 | `client/public/ferramentas/cacabug/ferramentas/raiox-pacotes.js` | `js/98-raiox-pacotes.js` | logica | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: 9.html | — |
| 166 | `client/public/ferramentas/cacabug/ferramentas/raiox-zip.js` | `js/98-raiox-zip.js` | logica | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: raio-x- | — |
| 167 | `client/public/ferramentas/cacabug/ferramentas/raiox.js` | `js/98-raiox.js` | logica | Ferramenta do Caça-Bug — vinda do Laboratório (16/11) | — |
| 168 | `client/public/ferramentas/cacabug/ferramentas/restaurador.js` | `js/98-restaurador.js` | logica | Ferramenta do Caça-Bug 2.9 — veio do AI Studio (estava solta lá, sem falar com nada) | — |
| 169 | `client/public/ferramentas/cacabug/ferramentas/scanner-pro.js` | `js/98-scanner-pro.js` | logica | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: 7.html | — |
| 170 | `client/public/ferramentas/cacabug/ferramentas/sem-chiclete.js` | `js/98-sem-chiclete.js` | logica | Ferramenta do Caça-Bug 2.20 — veio do Mini SK (13/12) | — |
| 171 | `client/public/ferramentas/cacabug/ferramentas/triagem.js` | `js/98-triagem.js` | logica | Ferramenta do Caça-Bug — gerada a partir do HTML original (não edite aqui; edite o origina | — |
| 172 | `client/public/ferramentas/cacabug/ferramentas/tsx-para-html.js` | `js/98-tsx-para-html.js` | logica | Ferramenta do Caça-Bug 2.20 — veio do Mini SK (13/12) | — |
| 173 | `client/public/ferramentas/cacabug/ferramentas/um-por-um.js` | `js/98-um-por-um.js` | logica | Ferramenta do Caça-Bug 2.32 (17/12) | — |
| 174 | `client/public/ferramentas/cacabug/js/00-core.js` | css/app.css | logica | Caça-Bug — 00-core.js (a mesma base do Mini SK, com banco próprio) Base de tudo: atalhos,  | — |
| 175 | `client/public/ferramentas/cacabug/js/20-zip.js` | `js/98-zip.js` | logica | Caça-Bug — 20-zip.js (o mesmo do Mini SK) Lê e cria arquivos .zip SEM biblioteca externa ( | — |
| 176 | `client/public/ferramentas/cacabug/js/30-projeto.js` | `js/98-projeto.js` | logica | Caça-Bug — 30-projeto.js Projetos: importar (.zip, arquivos soltos ou pasta), guardar no a | — |
| 177 | `client/public/ferramentas/cacabug/js/40-ferramentas.js` | `js/98-ferramentas.js` | logica | Caça-Bug — 40-ferramentas.js Abre cada ferramenta (Cirurgião, Projeto Lab, Triagem, Perito | — |
| 178 | `client/public/ferramentas/cacabug/js/45-organizar.js` | `js/98-organizar.js` | logica | Caça-Bug — 45-organizar.js Aba 🗂️ Organizar: pega o projeto em uso (aquela pasta "embolad | — |
| 179 | `client/public/ferramentas/cacabug/js/46-limpo.js` | `js/98-limpo.js` | logica | Caça-Bug 1.4 — 46-limpo.js · 🧼 ZIP LIMPO (16/11) Projeto baixado da Replit vem com tudo:  | — |
| 180 | `client/public/ferramentas/cacabug/js/47-abrir-github.js` | `js/98-abrir-github.js` | logica | Caça-Bug 2.0 — 47-abrir-github.js (03/12) ▶ ABRIR O APP: roda um projeto guardado (HTML, c | — |
| 181 | `client/public/ferramentas/cacabug/js/48-repo.js` | `js/98-repo.js` | logica | Caça-Bug — 48-repo.js (05/12): ☁️ o repositório do GitHub como banco (SK_REPO). ⬆ manda o  | — |
| 182 | `client/public/ferramentas/cacabug/js/50-relatorios.js` | `js/98-relatorios.js` | logica | Caça-Bug — 50-relatorios.js 📋 Relatórios guardados: cada análise fica salva no aparelho,  | — |
| 183 | `client/public/ferramentas/cacabug/js/60-comparar.js` | `js/98-comparar.js` | logica | Caça-Bug — 60-comparar.js ⚖️ Comparar versões: escolha 2 ou mais projetos guardados e veja | — |
| 184 | `client/public/ferramentas/cacabug/js/70-ia.js` | `js/98-ia.js` | logica | Caça-Bug — 70-ia.js · 🤖 IA O MEU CHAT aqui dentro: as suas chaves (Gemini, Groq, OpenRout | — |
| 185 | `client/public/ferramentas/cacabug/js/80-terminal.js` | `js/98-terminal.js` | logica | Caça-Bug 1.4 — 80-terminal.js · 💻 TERMINAL DE VERDADE (16/11) O mesmo terminal do Laborat | — |
| 186 | `client/public/ferramentas/cacabug/js/99-app.js` | css/app.css | logica | Caça-Bug — 99-app.js Liga tudo: abas de baixo, tela de Projetos e tela de Diagnóstico | — |
| 187 | `client/public/ferramentas/cacabug/js/janela-pc.js` | `js/98-janela-pc.js` | logica | 🖥 JANELA DO PC (18/11) — igual ao Mini SK para PC: um botão para a janela ir de 📱 cara d | — |
| 188 | `client/public/ferramentas/cacabug/js/lib/chat-eco.js` | `js/98-chat-eco.js` | logica | gerado por embutir.py: o app "eco" inteiro num texto, para abrir com srcdoc (funciona fora | — |
| 189 | `client/public/ferramentas/cacabug/js/lib/chat-oficial.js` | `js/98-chat-oficial.js` | logica | gerado por embutir.py: o app "oficial" inteiro num texto, para abrir com srcdoc (funciona  | — |
| 190 | `client/public/ferramentas/cacabug/js/lib/expo-core.js` | `js/98-expo-core.js` | logica | expo-core.js — ☁️ Consertar um projeto EXPO para gerar APK pelo EAS Usado pelo Caça-Bug (D | app.json |
| 191 | `client/public/ferramentas/cacabug/js/lib/kits-embutidos.js` | `js/98-kits-embutidos.js` | logica | Kits do terminal embutidos (gerado) — funcionam mesmo abrindo o Caça-Bug como arquivo | — |
| 192 | `client/public/ferramentas/cacabug/js/lib/organizar-core.js` | `js/98-organizar-core.js` | logica | base, dir, ext, norm | — |
| 193 | `client/public/ferramentas/cacabug/js/lib/plano-core.js` | `js/98-plano-core.js` | logica | ext, uniq, normRota, arvore | — |
| 194 | `client/public/ferramentas/cacabug/js/lib/sk-repo.js` | `js/98-sk-repo.js` | logica | ☁️ REPOSITÓRIO COMO BANCO — comum aos apps (05/12) Igual ao da Replit: você põe o token do | — |
| 195 | `client/public/ferramentas/cacabug/js/tema.js` | `js/98-tema.js` | logica | 🎨 TEMA — trocar as cores do app (18/11). O mesmo arquivo em todos os apps do Maikon. Escu | — |
| 196 | `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/00-base.js` | `js/98-base.js` | logica | Estúdio de Histórias — 00-base.js: peças comuns (banco no aparelho, avisos, abas) | — |
| 197 | `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/10-ia.js` | `js/98-ia.js` | logica | Estúdio de Histórias — 10-ia.js: chama a IA (Gemini, Groq, OpenRouter ou compatível) | — |
| 198 | `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/20-caso.js` | `js/98-caso.js` | logica | Estúdio de Histórias — 20-caso.js: contar o caso (falando ou escrevendo) e pedir o roteiro | — |
| 199 | `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/30-roteiro.js` | `js/98-roteiro.js` | logica | Estúdio de Histórias — 30-roteiro.js: ver e mudar as cenas do roteiro | — |
| 200 | `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/40-voz.js` | `js/98-voz.js` | logica | Estúdio de Histórias — 40-voz.js: quem narra cada cena. 🎙️ a sua voz (gravada no teleprom | — |
| 201 | `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/42-som.js` | `js/98-som.js` | logica | Estúdio de Histórias — 42-som.js: deixar a voz gravada limpa e "de locutor" (tudo no apare | — |
| 202 | `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/44-voz-ia.js` | `js/98-voz-ia.js` | logica | Estúdio de Histórias — 44-voz-ia.js: outras vozes para narrar. 🤖 Voz da IA do Google (Gem | — |
| 203 | `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/46-musica.js` | `js/98-musica.js` | logica | Estúdio de Histórias — 46-musica.js: música de fundo criada pelo próprio app, conforme o c | — |
| 204 | `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/47-voz-clonada.js` | `js/98-voz-clonada.js` | logica | Estúdio de Histórias — 47-voz-clonada.js: 🧬 a SUA voz falando qualquer texto (no PC, com  | — |
| 205 | `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/50-imagens.js` | `js/98-imagens.js` | logica | Estúdio de Histórias — 50-imagens.js: uma imagem para cada cena (criada com IA ou escolhid | — |
| 206 | `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/52-imagens-ia.js` | `js/98-imagens-ia.js` | logica | Estúdio de Histórias — 52-imagens-ia.js: criar imagens com IA, adaptadas ao caso de cada c | — |
| 207 | `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/60-video.js` | `js/98-video.js` | logica | Estúdio de Histórias — 60-video.js: junta voz + imagens + legenda e grava o vídeo (no próp | — |
| 208 | `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/70-config.js` | `js/98-config.js` | logica | Estúdio de Histórias — 70-config.js: chave da IA e projeto | — |
| 209 | `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/75-arrumar.js` | `js/98-arrumar.js` | logica | Estúdio de Histórias — 75-arrumar.js: 🧰 Arrumar tudo / 🧹 Faxina. PC (programa do Estúdio | — |
| 210 | `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/90-inicio.js` | `js/98-inicio.js` | logica | Estúdio de Histórias — 90-inicio.js: abre o último projeto e liga as abas | — |
| 211 | `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/voz-clonada.py` | `js/98-voz-clonada.js` | logica | -*- coding: utf-8 -*- | — |
| 212 | `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/voz-francisco.py` | `js/98-voz-francisco.js` | logica | !/usr/bin/env python3 -*- coding: utf-8 -*- | — |
| 213 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/00-casca.js` | `js/98-casca.js` | logica | js/00-casca.js | — |
| 214 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/02-importar.js` | `js/98-importar.js` | logica | js/02-importar.js | — |
| 215 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/03-dependencias.js` | `js/98-dependencias.js` | logica | js/03-dependencias.js | ${url} |
| 216 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/04-analisar.js` | `js/98-analisar.js` | logica | js/04-analisar.js | — |
| 217 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/05-plano.js` | `js/98-plano.js` | logica | js/05-plano.js | — |
| 218 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/05a-markdown.js` | `js/98-05a-markdown.js` | logica | js/05a-markdown.js | — |
| 219 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/06-scripts.js` | `js/98-scripts.js` | logica | js/06-scripts.js | — |
| 220 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/06b-scripts-fim.js` | `js/98-06b-scripts-fim.js` | logica | js/06b-scripts-fim.js | — |
| 221 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/07-terminal.js` | `js/98-terminal.js` | logica | js/07-terminal.js | — |
| 222 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/07a-busca-npm.js` | `js/98-07a-busca-npm.js` | logica | js/07a-busca-npm.js | — |
| 223 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/08-exportar.js` | `js/98-exportar.js` | logica | js/08-exportar.js | — |
| 224 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/09-integracao.js` | `js/98-integracao.js` | logica | js/09-integracao.js | — |
| 225 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/10-celular.js` | `js/98-celular.js` | logica | js/10-celular.js | — |
| 226 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/11-lab-base.js` | `js/98-lab-base.js` | logica | js/11-lab-base.js | — |
| 227 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/12-lab-mapa.js` | `js/98-lab-mapa.js` | logica | js/12-lab-mapa.js | — |
| 228 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/13-lab-previa.js` | `js/98-lab-previa.js` | logica | js/13-lab-previa.js | — |
| 229 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/14-lab-pesquisa.js` | `js/98-lab-pesquisa.js` | logica | js/14-lab-pesquisa.js | — |
| 230 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/15-lab-comparar.js` | `js/98-lab-comparar.js` | logica | js/15-lab-comparar.js | — |
| 231 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/15a-tar.js` | `js/98-15a-tar.js` | logica | js/15a-tar.js | — |
| 232 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/16-lab-ferramentas.js` | `js/98-lab-ferramentas.js` | logica | js/16-lab-ferramentas.js | — |
| 233 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/17-lab-termux.js` | `js/98-lab-termux.js` | logica | LABORATÓRIO 2 — 17-lab-termux.js · 💻 TERMINAL DE VERDADE (16/11) Trocado pelo terminal AT | — |
| 234 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/18-lab-desmontar.js` | `js/98-lab-desmontar.js` | logica | js/18-lab-desmontar.js | — |
| 235 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/00-base.js` | `js/98-base.js` | logica | Laboratório — 00-base.js: peças comuns (LB) | — |
| 236 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/10-banco.js` | `js/98-banco.js` | logica | Laboratório — 10-banco.js: os projetos guardados no aparelho (IndexedDB), cada um SEPARADO | — |
| 237 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/20-importar.js` | `js/98-importar.js` | logica | Laboratório — 20-importar.js: traz um projeto (.zip, .tar.gz, pasta, um HTML só, vários ar | — |
| 238 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/30-analise.js` | `js/98-analise.js` | logica | Laboratório — 30-analise.js: lê o projeto INTEIRO (vários arquivos ou um HTML só) e descob | — |
| 239 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/40-plano.js` | `js/98-plano.js` | logica | Laboratório — 40-plano.js: o PLANO MACRO do projeto, em .md (para ler aqui e para levar pa | — |
| 240 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/50-comparar.js` | `js/98-comparar.js` | logica | Laboratório — 50-comparar.js: ⚖️ A (o que funciona) × B (o que não funciona), lado a lado. | — |
| 241 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/60-ferramentas.js` | `js/98-ferramentas.js` | logica | Laboratório — 60-ferramentas.js: 🧰 AS SUAS FERRAMENTAS NUM LUGAR SÓ. Cada ferramenta é um | — |
| 242 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/70-ia.js` | `js/98-ia.js` | logica | Laboratório — 70-ia.js: 🤖 IA — o MEU CHAT aqui dentro (chat livre, do jeito da última ver | — |
| 243 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/75-memoria.js` | `js/98-memoria.js` | logica | Laboratório — 75-memoria.js: 📒 MEMÓRIA — o caderno de cada projeto (e um caderno geral).  | — |
| 244 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/80-terminal.js` | `js/98-terminal.js` | logica | Laboratório — 80-terminal.js: 💻 TERMINAL DE VERDADE — com a MESMA lógica do Mini SK (a qu | — |
| 245 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/90-lab-ponte.js` | `js/98-lab-ponte.js` | logica | Laboratório — 90-lab-ponte.js: a "tomada" que deixa as ferramentas do Laboratório ANTIGO ( | — |
| 246 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/91-lab-base.js` | `js/98-lab-base.js` | logica | 91-lab-base.js (veio do Laboratório antigo) — o que ele entende como "um arquivo chama o o | — |
| 247 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/92-lab-mapa.js` | `js/98-lab-mapa.js` | logica | js/12-lab-mapa.js | — |
| 248 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/93-lab-previa.js` | `js/98-lab-previa.js` | logica | js/13-lab-previa.js | — |
| 249 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/94-lab-desmontar.js` | `js/98-lab-desmontar.js` | logica | js/18-lab-desmontar.js | — |
| 250 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/95-fatiador.js` | `js/98-fatiador.js` | logica | Laboratório — 95-fatiador.js: ✂️ FATIADOR INTELIGENTE Pega um arquivo grande (HTML, JS, TS | — |
| 251 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/96-recuperar.js` | `js/98-recuperar.js` | logica | Laboratório — 96-recuperar.js: ♻️ RECUPERADOR DE BACKUP Abre os backups .json dos seus app | — |
| 252 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/96e-editar.js` | `js/98-96e-editar.js` | logica | Laboratório — 96e-editar.js: ✏️ EDITAR (04/12) O que faltava para CONSERTAR sozinho: abrir | — |
| 253 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/96f-ponte-studio.js` | `js/98-96f-ponte-studio.js` | logica | Laboratório — 96f-ponte-studio.js (04/12-C) Deixa o 💬 AI Studio (aba 🤖 IA) pegar o PROJE | — |
| 254 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/96g-repo.js` | `js/98-96g-repo.js` | logica | Laboratório — 96g-repo.js (05/12): ☁️ o repositório do GitHub como banco (SK_REPO). ⬆ mand | — |
| 255 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/97-brincar.js` | `js/98-brincar.js` | logica | Laboratório — 97-brincar.js: 🧸 BRINCAR (o laboratório de brinquedo, para APRENDER) 📥 Cai | — |
| 256 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/98-combinar.js` | `js/98-combinar.js` | logica | Laboratório — 98-combinar.js: 🧬 COMBINAR — pegar pedaços de códigos diferentes e montar u | estilos.css, pecas.js |
| 257 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/98w-desembrulhar.js` | `js/98-98w-desembrulhar.js` | logica | Laboratório — 98w-desembrulhar.js: 📦 DESEMBRULHAR — tira de volta os códigos HTML que um  | — |
| 258 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/98x-raiox.js` | `js/98-98x-raiox.js` | logica | Laboratório — 98x-raiox.js: 🔍 RAIO-X DE APK e de .EXE (e de zip de projeto) Abre um .apk  | — |
| 259 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/98x2-raiox-mais.js` | `js/98-98x2-raiox-mais.js` | logica | Laboratório — 98x2-raiox-mais.js: 🔍 RAIO-X, parte 2 (17/11) — tirar informação de BUILD e | — |
| 260 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/98y-grupos.js` | `js/98-98y-grupos.js` | logica | Laboratório — 98y-grupos.js: 🧩 GRUPOS — seus códigos HTML trabalhando JUNTOS (a ideia do  | — |
| 261 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/98z-navegar.js` | `js/98-98z-navegar.js` | logica | Laboratório — 98z-navegar.js: barrinha NO TOPO (ao lado da versão) com ⬅ voltar · ➡ avança | — |
| 262 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/99-app.js` | css/app.css | logica | Laboratório — 99-app.js: liga as telas. O projeto escolhido lá em cima vale para TODAS as  | — |
| 263 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/sk-repo.js` | `js/98-sk-repo.js` | logica | ☁️ REPOSITÓRIO COMO BANCO — comum aos apps (05/12) Igual ao da Replit: você põe o token do | — |
| 264 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/tema.js` | `js/98-tema.js` | logica | 🎨 TEMA — trocar as cores do app (18/11). O mesmo arquivo em todos os apps do Maikon. Escu | — |
| 265 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/juntar.py` | `js/98-juntar.js` | logica | -*- coding: utf-8 -*- | x.css, x.js |
| 266 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/kit-replit.cjs` | `js/98-kit-replit.js` | logica | !/usr/bin/env node | — |
| 267 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/organizar.py` | `js/98-organizar.js` | logica | -*- coding: utf-8 -*- | — |
| 268 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/receita-montar/js/40-ferramentas.js` | `js/98-ferramentas.js` | logica | Caça-Bug — 40-ferramentas.js Abre cada ferramenta (Cirurgião, Projeto Lab, Triagem, Perito | — |
| 269 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/receita-montar/montar.py` | `js/98-montar.js` | logica | -*- coding: utf-8 -*- | — |
| 270 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/servir.py` | `js/98-servir.js` | logica | -*- coding: utf-8 -*- | — |
| 271 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/voz-francisco.py` | `js/98-voz-francisco.js` | logica | !/usr/bin/env python3 -*- coding: utf-8 -*- | — |
| 272 | `client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/js/00-base.js` | `js/98-base.js` | logica | Navegador SK — 00-base.js: peças comuns | — |
| 273 | `client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/js/10-busca.js` | `js/98-busca.js` | logica | Navegador SK — 10-busca.js: busca o site. No APK: direto (o Android não tem o bloqueio do  | — |
| 274 | `client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/js/20-traducao.js` | `js/98-traducao.js` | logica | Navegador SK — 20-traducao.js: traduz para o português, de graça (tradutor do Google), man | — |
| 275 | `client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/js/30-leitura.js` | `js/98-leitura.js` | logica | Navegador SK — 30-leitura.js: tira só o texto principal da página (modo leitura) | — |
| 276 | `client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/js/40-pagina.js` | `js/98-pagina.js` | logica | Navegador SK — 40-pagina.js: mostra o site aqui dentro (🌐 Página) ou só o texto (📖 Leitu | — |
| 277 | `client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/js/50-guardar.js` | `js/98-guardar.js` | logica | Navegador SK — 50-guardar.js: favoritos, histórico, páginas guardadas e o menu ⋮ | — |
| 278 | `client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/js/90-inicio.js` | `js/98-inicio.js` | logica | Navegador SK — 90-inicio.js: liga os botões e reabre a última página (sem sumir nada) | — |
| 279 | `client/public/ferramentas/meu-chat/js/00-base.js` | `js/98-base.js` | logica | Meu Chat — 00-base.js: peças comuns (MC) | — |
| 280 | `client/public/ferramentas/meu-chat/js/10-banco.js` | `js/98-banco.js` | logica | Meu Chat — 10-banco.js: onde tudo fica guardado (IndexedDB do aparelho — não some ao fecha | — |
| 281 | `client/public/ferramentas/meu-chat/js/11-online.js` | `js/98-online.js` | logica | Meu Chat — 11-online.js · ☁️ MODO ONLINE (IGUAL À REPLIT) (19/11) Antes: cada aparelho gua | — |
| 282 | `client/public/ferramentas/meu-chat/js/12-nuvem.js` | `js/98-nuvem.js` | logica | Meu Chat — 12-nuvem.js · ☁️ NUVEM (Supabase) — 17/11 - O chat continua funcionando SEM int | — |
| 283 | `client/public/ferramentas/meu-chat/js/13-aovivo.js` | `js/98-aovivo.js` | logica | Meu Chat — 13-aovivo.js · ⚡ AO VIVO (20/11) O que você escreve num aparelho aparece no out | — |
| 284 | `client/public/ferramentas/meu-chat/js/14-entrada.js` | `js/98-entrada.js` | logica | Meu Chat — 14-entrada.js · 🔑 TELA DE LOGIN NA ENTRADA (17/11) Igual à Replit: abriu o Meu | — |
| 285 | `client/public/ferramentas/meu-chat/js/16-ver-nuvem.js` | `js/98-ver-nuvem.js` | logica | Meu Chat — 16-ver-nuvem.js · 📊 VER A NUVEM (20/11) Uma janela para CONFERIR o que está gu | — |
| 286 | `client/public/ferramentas/meu-chat/js/20-provedores.js` | `js/98-provedores.js` | logica | Meu Chat — 20-provedores.js: conversar com as IAs (Gemini, Groq, OpenRouter, OpenAI, DeepS | — |
| 287 | `client/public/ferramentas/meu-chat/js/30-memoria.js` | `js/98-memoria.js` | logica | Meu Chat — 30-memoria.js: 🧠 a memória que vai junto em TODA conversa. A IA guarda sozinha | — |
| 288 | `client/public/ferramentas/meu-chat/js/33-contextos.js` | `js/98-contextos.js` | logica | Meu Chat — 33-contextos.js: 📌 CONTEXTOS — "cartões" de assunto que você LIGA e DESLIGA. D | — |
| 289 | `client/public/ferramentas/meu-chat/js/34-guia.js` | `js/98-guia.js` | logica | 🧭 Painel do Guia (16/11): o que é cada app do Maikon, a versão atual e COMO USAR, passo a | — |
| 290 | `client/public/ferramentas/meu-chat/js/35-jeito.js` | `js/98-jeito.js` | logica | Meu Chat — 35-jeito.js: 🎭 O JEITO DE CADA IA. Para não ter "mudança drástica" quando troc | — |
| 291 | `client/public/ferramentas/meu-chat/js/36-gasto.js` | `js/98-gasto.js` | logica | Meu Chat — 36-gasto.js · 💰 QUANTO GASTOU (17/11) Igual ao da Monica: embaixo de cada resp | — |
| 292 | `client/public/ferramentas/meu-chat/js/37-arquivos.js` | `js/98-arquivos.js` | logica | Meu Chat — 37-arquivos.js · 📎 ARQUIVOS, 📦 ZIP e 🔤 ACENTOS (17/11) - 🔤 Lê qualquer text | — |
| 293 | `client/public/ferramentas/meu-chat/js/37-limpo.js` | `js/98-limpo.js` | logica | Meu Chat — 37-limpo.js (05/12) 🧹 SEM COMANDO INTERNO: um toque desliga tudo que o app col | — |
| 294 | `client/public/ferramentas/meu-chat/js/38-codigos.js` | `js/98-codigos.js` | logica | Meu Chat — 38-codigos.js · 🧪 MEUS CÓDIGOS (17/11) Igual ao playground do jurídico origina | — |
| 295 | `client/public/ferramentas/meu-chat/js/38-voz-conversa.js` | `js/98-voz-conversa.js` | logica | Meu Chat — 38-voz-conversa.js (05/12): liga o 🎙 Conversar por voz (SK_VOZ) no 💬 Chat ofi | — |
| 296 | `client/public/ferramentas/meu-chat/js/39-qr.js` | `js/98-qr.js` | logica | Meu Chat — 39-qr.js · 🔳 LER QR CODE (17/11) Aponta a câmera (ou escolhe um print) e o tex | — |
| 297 | `client/public/ferramentas/meu-chat/js/40-voz.js` | `js/98-voz.js` | logica | Meu Chat — 40-voz.js: 🎤 falar (ditado) e 🔊 ouvir a resposta. 🔊 DOIS "motores" de voz (⚙ | — |
| 298 | `client/public/ferramentas/meu-chat/js/41-pronto.js` | `js/98-pronto.js` | logica | Meu Chat — 41-pronto.js · 🔔 AVISO DE "RESPOSTA PRONTA" (18/11) Para o Ollama (ou qualquer | — |
| 299 | `client/public/ferramentas/meu-chat/js/42-testar.js` | `js/98-testar.js` | logica | Meu Chat — 42-testar.js · 🧪 TESTAR O CÓDIGO AQUI DENTRO (a "sandbox") (18/11) Sandbox = u | — |
| 300 | `client/public/ferramentas/meu-chat/js/43-links.js` | `js/98-links.js` | logica | Meu Chat — 43-links.js · 🔗 LINKS E NAVEGADOR INTERNO (18/11) Um "colador de links" aqui d | — |
| 301 | `client/public/ferramentas/meu-chat/js/44-docs.js` | `js/98-docs.js` | logica | Meu Chat — 44-docs.js · 📄 DOCUMENTAÇÃO DOS PROJETOS (18/11) Cada projeto tem um README.md | — |
| 302 | `client/public/ferramentas/meu-chat/js/45-mesa.js` | `js/98-mesa.js` | logica | Meu Chat — 45-mesa.js · 🧰 MESA DO LADO (18/11) — para tela grande (computador, .exe, tabl | — |
| 303 | `client/public/ferramentas/meu-chat/js/50-internet.js` | `js/98-internet.js` | logica | Meu Chat — 50-internet.js: 🌐 pesquisar e 🔗 ler links. - Gemini e Claude pesquisam sozinh | — |
| 304 | `client/public/ferramentas/meu-chat/js/60-previa.js` | `js/98-previa.js` | logica | Meu Chat — 60-previa.js: 👁 ver o código funcionando, na hora. - HTML: abre a página como  | — |
| 305 | `client/public/ferramentas/meu-chat/js/70-texto.js` | `js/98-texto.js` | logica | Meu Chat — 70-texto.js: mostra a resposta da IA bonitinha (negrito, listas, links, blocos  | — |
| 306 | `client/public/ferramentas/meu-chat/js/80-chat.js` | `js/98-chat.js` | logica | Meu Chat — 80-chat.js: a conversa (mensagens, fotos, mandar, parar, lista de conversas). C | — |
| 307 | `client/public/ferramentas/meu-chat/js/85-config.js` | `js/98-config.js` | logica | Meu Chat — 85-config.js: ⚙️ chaves das IAs, modelo, busca, voz, instruções, tema | — |
| 308 | `client/public/ferramentas/meu-chat/js/86-ver-arquivo.js` | `js/98-ver-arquivo.js` | logica | Meu Chat — 86-ver-arquivo.js (19/12-A) · 👁 VER O ARQUIVO INTEIRO, SEM GASTAR IA Arquivo d | — |
| 309 | `client/public/ferramentas/meu-chat/js/87-cofre.js` | `js/98-cofre.js` | logica | Meu Chat — 87-cofre.js: 🔐 Cofre de chaves. Mostra cada chave guardada (👁 ver, 📋 copiar) | — |
| 310 | `client/public/ferramentas/meu-chat/js/88-repo-terminal.js` | `js/98-repo-terminal.js` | logica | pausa, pCaixa, b64, deB64 | — |
| 311 | `client/public/ferramentas/meu-chat/js/89-kits.js` | `js/98-kits.js` | logica | Meu Chat — 89-kits.js (08/12-B) · 🧰 KITS NO TERMINAL + ✂️ DIVIDIR / 🔗 JUNTAR Na barra do | — |
| 312 | `client/public/ferramentas/meu-chat/js/90-backup.js` | `js/98-backup.js` | logica | Meu Chat — 90-backup.js: 💾 backup de tudo (conversas + memória + ajustes) e restaurar SEM | — |
| 313 | `client/public/ferramentas/meu-chat/js/91-restaurar.js` | `js/98-restaurar.js` | logica | Meu Chat — 91-restaurar.js · ♻️ RESTAURAR QUALQUER BACKUP (18/11) O ⤒ Restaurar agora ente | — |
| 314 | `client/public/ferramentas/meu-chat/js/95-ponte-lab.js` | `js/98-ponte-lab.js` | logica | 🔬 Ponte com o Laboratório: quando o Meu Chat está DENTRO do Laboratório (aba 🤖 IA), o La | — |
| 315 | `client/public/ferramentas/meu-chat/js/99-app.js` | css/app.css | logica | Meu Chat — 99-app.js: liga tudo quando abre | — |
| 316 | `client/public/ferramentas/meu-chat/js/janela-pc.js` | `js/98-janela-pc.js` | logica | 🖥 JANELA DO PC (18/11) — igual ao Mini SK para PC: um botão para a janela ir de 📱 cara d | — |
| 317 | `client/public/ferramentas/meu-chat/js/lib/cofre-arquivo.js` | `js/98-cofre-arquivo.js` | logica | 🔐 Arquivo de chaves do Maikon — o MESMO formato no Mini SK, no Meu Chat e no que vier dep | — |
| 318 | `client/public/ferramentas/meu-chat/js/lib/ferramentas-lista.js` | `js/98-ferramentas-lista.js` | logica | lista das ferramentas sem IA (20/11) — usada pela 🧰 Mesa | — |
| 319 | `client/public/ferramentas/meu-chat/js/lib/ferramentas-montadas.js` | `js/98-ferramentas-montadas.js` | logica | Meu Chat — ferramentas MONTADAS (04/12, Caça-Bug 2.9) Antes cada ferramenta era um .html s | — |
| 320 | `client/public/ferramentas/meu-chat/js/lib/guia-maikon.js` | `js/98-guia-maikon.js` | logica | 🧭 Guia das ferramentas do Maikon — o MESMO texto em todos os apps (Mini SK, Meu Chat…). A | — |
| 321 | `client/public/ferramentas/meu-chat/js/lib/guia-versoes.js` | `js/98-guia-versoes.js` | logica | 🧭 Guia das VERSÕES — o que é cada app do Maikon, qual a versão atual, e COMO USAR (passo  | — |
| 322 | `client/public/ferramentas/meu-chat/js/lib/kits-terminal.js` | `js/98-kits-terminal.js` | logica | Kits do terminal (Meu Chat): voz, servir, juntar, dividir, faxina — embutidos | — |
| 323 | `client/public/ferramentas/meu-chat/js/lib/nuvem-neon.js` | `js/98-nuvem-neon.js` | logica | 🐘 Nuvem pelo NEON (17/11) — usada pelo Meu Chat e pelo SK Jurídico HTML. Você cola o ende | — |
| 324 | `client/public/ferramentas/meu-chat/js/lib/playground-replit.js` | `js/98-playground-replit.js` | logica | ESC, App, completo, limparDoc | — |
| 325 | `client/public/ferramentas/meu-chat/js/lib/reconhecer.js` | `js/98-reconhecer.js` | logica | ♻️ RECONHECER (18/11) — a mesma peça no Meu Chat, no SK Jurídico HTML e no 🗄 Banco. Receb | — |
| 326 | `client/public/ferramentas/meu-chat/js/lib/saldo-comum.js` | `js/98-saldo-comum.js` | logica | 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você coloca QUANTO DE CRÉDIT | — |
| 327 | `client/public/ferramentas/meu-chat/js/lib/segredos.js` | `js/98-segredos.js` | logica | 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem parar no chat, na IA ne | — |
| 328 | `client/public/ferramentas/meu-chat/js/lib/voz-conversa.js` | `js/98-voz-conversa.js` | logica | 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/12) Igual ao do juríd | — |
| 329 | `client/public/ferramentas/meu-chat/js/nuvem-embutida.js` | `js/98-nuvem-embutida.js` | logica | ☁️ SUPABASE EMBUTIDO (17/11 · 20/11: projeto do Maikon, conta maikonmg1@hotmail.com, chave | — |
| 330 | `client/public/ferramentas/meu-chat/voz-francisco.py` | `js/98-voz-francisco.js` | logica | !/usr/bin/env python3 -*- coding: utf-8 -*- | — |
| 331 | `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/00-base.js` | `js/98-base.js` | logica | Estúdio de Histórias — 00-base.js: peças comuns (banco no aparelho, avisos, abas) | — |
| 332 | `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/10-ia.js` | `js/98-ia.js` | logica | Estúdio de Histórias — 10-ia.js: chama a IA (Gemini, Groq, OpenRouter ou compatível) | — |
| 333 | `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/20-caso.js` | `js/98-caso.js` | logica | Estúdio de Histórias — 20-caso.js: contar o caso (falando ou escrevendo) e pedir o roteiro | — |
| 334 | `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/30-roteiro.js` | `js/98-roteiro.js` | logica | Estúdio de Histórias — 30-roteiro.js: ver e mudar as cenas do roteiro | — |
| 335 | `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/40-voz.js` | `js/98-voz.js` | logica | Estúdio de Histórias — 40-voz.js: quem narra cada cena. 🎙️ a sua voz (gravada no teleprom | — |
| 336 | `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/42-som.js` | `js/98-som.js` | logica | Estúdio de Histórias — 42-som.js: deixar a voz gravada limpa e "de locutor" (tudo no apare | — |
| 337 | `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/44-voz-ia.js` | `js/98-voz-ia.js` | logica | Estúdio de Histórias — 44-voz-ia.js: outras vozes para narrar. 🤖 Voz da IA do Google (Gem | — |
| 338 | `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/46-musica.js` | `js/98-musica.js` | logica | Estúdio de Histórias — 46-musica.js: música de fundo criada pelo próprio app, conforme o c | — |
| 339 | `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/47-voz-clonada.js` | `js/98-voz-clonada.js` | logica | Estúdio de Histórias — 47-voz-clonada.js: 🧬 a SUA voz falando qualquer texto (no PC, com  | — |
| 340 | `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/50-imagens.js` | `js/98-imagens.js` | logica | Estúdio de Histórias — 50-imagens.js: uma imagem para cada cena (criada com IA ou escolhid | — |
| 341 | `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/52-imagens-ia.js` | `js/98-imagens-ia.js` | logica | Estúdio de Histórias — 52-imagens-ia.js: criar imagens com IA, adaptadas ao caso de cada c | — |
| 342 | `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/60-video.js` | `js/98-video.js` | logica | Estúdio de Histórias — 60-video.js: junta voz + imagens + legenda e grava o vídeo (no próp | — |
| 343 | `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/70-config.js` | `js/98-config.js` | logica | Estúdio de Histórias — 70-config.js: chave da IA e projeto | — |
| 344 | `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/75-arrumar.js` | `js/98-arrumar.js` | logica | Estúdio de Histórias — 75-arrumar.js: 🧰 Arrumar tudo / 🧹 Faxina. PC (programa do Estúdio | — |
| 345 | `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/90-inicio.js` | `js/98-inicio.js` | logica | Estúdio de Histórias — 90-inicio.js: abre o último projeto e liga as abas | — |
| 346 | `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/voz-clonada.py` | `js/98-voz-clonada.js` | logica | -*- coding: utf-8 -*- | — |
| 347 | `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/voz-francisco.py` | `js/98-voz-francisco.js` | logica | !/usr/bin/env python3 -*- coding: utf-8 -*- | — |
| 348 | `client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/js/00-base.js` | `js/98-base.js` | logica | Navegador SK — 00-base.js: peças comuns | — |
| 349 | `client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/js/10-busca.js` | `js/98-busca.js` | logica | Navegador SK — 10-busca.js: busca o site. No APK: direto (o Android não tem o bloqueio do  | — |
| 350 | `client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/js/20-traducao.js` | `js/98-traducao.js` | logica | Navegador SK — 20-traducao.js: traduz para o português, de graça (tradutor do Google), man | — |
| 351 | `client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/js/30-leitura.js` | `js/98-leitura.js` | logica | Navegador SK — 30-leitura.js: tira só o texto principal da página (modo leitura) | — |
| 352 | `client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/js/40-pagina.js` | `js/98-pagina.js` | logica | Navegador SK — 40-pagina.js: mostra o site aqui dentro (🌐 Página) ou só o texto (📖 Leitu | — |
| 353 | `client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/js/50-guardar.js` | `js/98-guardar.js` | logica | Navegador SK — 50-guardar.js: favoritos, histórico, páginas guardadas e o menu ⋮ | — |
| 354 | `client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/js/90-inicio.js` | `js/98-inicio.js` | logica | Navegador SK — 90-inicio.js: liga os botões e reabre a última página (sem sumir nada) | — |
| 355 | `client/public/ferramentas/mini-juridico/js/00-core.js` | css/app.css | logica | Assistente Jurídico — 00-core.js  (A LOCOMOTIVA: vem primeiro) Cria o "caixa comum" J que  | — |
| 356 | `client/public/ferramentas/mini-juridico/js/02-tema.js` | `js/98-tema.js` | logica | 15/12: 🌙/☀️ TROCAR COR — escuro (padrão) ou claro. Fica guardado neste aparelho. Só os do | — |
| 357 | `client/public/ferramentas/mini-juridico/js/10-ia.js` | `js/98-ia.js` | logica | Assistente Jurídico — 10-ia.js Fala com a IA. Principal: Google Gemini (chave grátis, AIza | — |
| 358 | `client/public/ferramentas/mini-juridico/js/11-saldo.js` | `js/98-saldo.js` | logica | Assistente Jurídico — 11-saldo.js (05/12) 💳 QUANTO CUSTOU E QUANTO RESTA: toda vez que a  | — |
| 359 | `client/public/ferramentas/mini-juridico/js/12-online.js` | `js/98-online.js` | logica | SK Jurídico HTML — 12-online.js · ☁️ MODO ONLINE (IGUAL À REPLIT) (19/11) Com a nuvem liga | — |
| 360 | `client/public/ferramentas/mini-juridico/js/12-voz.js` | `js/98-voz.js` | logica | Assistente Jurídico — 12-voz.js 🎤 Ditado (falar e virar texto) e 🔊 leitura em voz NATURA | — |
| 361 | `client/public/ferramentas/mini-juridico/js/13-nuvem.js` | `js/98-nuvem.js` | logica | SK Jurídico HTML — 13-nuvem.js · ☁️ NUVEM (Supabase) — 17/11 - O MESMO LOGIN e o MESMO Sup | — |
| 362 | `client/public/ferramentas/mini-juridico/js/14-entrada.js` | `js/98-entrada.js` | logica | SK Jurídico HTML — 14-entrada.js · 🔑 TELA DE LOGIN NA ENTRADA (17/11) Igual à Replit: abr | — |
| 363 | `client/public/ferramentas/mini-juridico/js/15-importar.js` | `js/98-importar.js` | logica | Assistente Jurídico — 15-importar.js Lê arquivos: PDF, Word (.docx), TXT, MD, RTF, HTML. P | — |
| 364 | `client/public/ferramentas/mini-juridico/js/16-internet.js` | `js/98-internet.js` | logica | Assistente Jurídico — 16-internet.js 🌐 Pesquisa na internet para QUALQUER IA (Ollama, Gro | — |
| 365 | `client/public/ferramentas/mini-juridico/js/17-banco.js` | `js/98-banco.js` | logica | SK Jurídico HTML — 17-banco.js · 🗄 BANCO (23/11) — igual ao painel do Neon Abre por ⚙️ Co | — |
| 366 | `client/public/ferramentas/mini-juridico/js/18-texto.js` | `js/98-texto.js` | logica | Assistente Jurídico — 18-texto.js Transforma o texto que a IA devolve (com ##, **negrito** | — |
| 367 | `client/public/ferramentas/mini-juridico/js/19-bd.js` | `js/98-bd.js` | logica | masc, conn, ligado, criarTabelas | — |
| 368 | `client/public/ferramentas/mini-juridico/js/20-processar.js` | `js/98-processar.js` | logica | Assistente Jurídico — 20-processar.js ⚡ Processar: cole/abra o texto do processo → escolha | — |
| 369 | `client/public/ferramentas/mini-juridico/js/21-motor.js` | `js/98-motor.js` | logica | SK Jurídico HTML — 21-motor.js · ⚙️ O MOTOR DO SEU JURÍDICO (17/11) Os textos abaixo viera | — |
| 370 | `client/public/ferramentas/mini-juridico/js/22-drive.js` | `js/98-drive.js` | logica | Assistente Jurídico — 22-drive.js ☁️ GOOGLE DRIVE DIRETO: manda e busca arquivos na SUA co | — |
| 371 | `client/public/ferramentas/mini-juridico/js/23-processar-abas.js` | `js/98-processar-abas.js` | logica | Assistente Jurídico — 23-processar-abas.js (17/12-AP) ⚡ PROCESSAR EM ABAS (igual o CodeLen | — |
| 372 | `client/public/ferramentas/mini-juridico/js/25-regras.js` | `js/98-regras.js` | logica | Assistente Jurídico — 25-regras.js 📜 O "cérebro" do seu escritório, que cresce com o temp | — |
| 373 | `client/public/ferramentas/mini-juridico/js/30-editor.js` | `js/98-editor.js` | logica | Assistente Jurídico — 30-editor.js ✏️ Editor com formatação de verdade (folha A4, padrão A | — |
| 374 | `client/public/ferramentas/mini-juridico/js/35-docx.js` | `js/98-docx.js` | logica | Assistente Jurídico — 35-docx.js ⬇ Word de VERDADE (.docx), feito aqui no aparelho, sem in | — |
| 375 | `client/public/ferramentas/mini-juridico/js/40-conversa.js` | `js/98-conversa.js` | logica | Assistente Jurídico — 40-conversa.js 💬 Conversa com a IA sobre o caso — por texto ou por  | — |
| 376 | `client/public/ferramentas/mini-juridico/js/42-voz-conversa.js` | `js/98-voz-conversa.js` | logica | ACOES_MOTOR, regrasAcoes, cfgConv, salvarCfg | — |
| 377 | `client/public/ferramentas/mini-juridico/js/45-clientes.js` | `js/98-clientes.js` | logica | Assistente Jurídico — 45-clientes.js  (02/12) 👥 Cadastro de clientes + documentos prontos | — |
| 378 | `client/public/ferramentas/mini-juridico/js/50-documentos.js` | `js/98-documentos.js` | logica | Assistente Jurídico — 50-documentos.js 📁 Documentos salvos no aparelho + 🕐 histórico do  | — |
| 379 | `client/public/ferramentas/mini-juridico/js/52-github.js` | `js/98-github.js` | logica | Assistente Jurídico — 52-github.js  (04/12) ☁️ GITHUB COMO "NUVEM" — sem banco de dados, s | — |
| 380 | `client/public/ferramentas/mini-juridico/js/55-biblioteca.js` | `js/98-biblioteca.js` | logica | Assistente Jurídico — 55-biblioteca.js 📐 Modelos (peças prontas com [CAMPOS]) e 📚 Ementa | — |
| 381 | `client/public/ferramentas/mini-juridico/js/56-restaurar.js` | `js/98-restaurar.js` | logica | SK Jurídico HTML — 56-restaurar.js · ♻️ RESTAURAR QUALQUER BACKUP (18/11) Escolha QUALQUER | — |
| 382 | `client/public/ferramentas/mini-juridico/js/60-codigos.js` | `js/98-codigos.js` | logica | Assistente Jurídico — 60-codigos.js 🧪 MEUS CÓDIGOS: playground que GUARDA. Para os seus c | — |
| 383 | `client/public/ferramentas/mini-juridico/js/70-ferramentas.js` | `js/98-ferramentas.js` | logica | Assistente Jurídico — 70-ferramentas.js 🧰 As ferramentas que já funcionam, cada uma no se | — |
| 384 | `client/public/ferramentas/mini-juridico/js/72-terminal-pc.js` | `js/98-terminal-pc.js` | logica | Assistente Jurídico — 72-terminal-pc.js (15/12) ⌨️ TERMINAL DO COMPUTADOR dentro do ⚡ Proc | — |
| 385 | `client/public/ferramentas/mini-juridico/js/80-config.js` | `js/98-config.js` | logica | Assistente Jurídico — 80-config.js ⚙️ Chave da IA (Gemini grátis + Groq de reserva), voz,  | — |
| 386 | `client/public/ferramentas/mini-juridico/js/99-app.js` | css/app.css | logica | Assistente Jurídico — 99-app.js  (O ÚLTIMO VAGÃO: vem por último) Monta cada módulo na sua | — |
| 387 | `client/public/ferramentas/mini-juridico/js/conta-neon-embutida.js` | `js/98-conta-neon-embutida.js` | logica | 🐘 CONTA NO NEON EMBUTIDA (26/11) — igual à Replit: abriu em qualquer aparelho → e-mail +  | — |
| 388 | `client/public/ferramentas/mini-juridico/js/janela-pc.js` | `js/98-janela-pc.js` | logica | 🖥 JANELA DO PC (18/11) — igual ao Mini SK para PC: um botão para a janela ir de 📱 cara d | — |
| 389 | `client/public/ferramentas/mini-juridico/js/lib/conta-neon.js` | `js/98-conta-neon.js` | logica | ativa, conn, sessao, guardarSessao | — |
| 390 | `client/public/ferramentas/mini-juridico/js/lib/ferr/banco-neon_html.js` | `js/98-banco-neon-html.js` | logica | vazio, quando, txtHtml, colunas | — |
| 391 | `client/public/ferramentas/mini-juridico/js/lib/ferr/calculadora-sentenca_html.js` | `js/98-calculadora-sentenca-html.js` | logica | setClock, log, avisar, fmtBRL | — |
| 392 | `client/public/ferramentas/mini-juridico/js/lib/ferr/colador_html.js` | `js/98-colador-html.js` | logica | uid, ler, gravar, nomeLista | — |
| 393 | `client/public/ferramentas/mini-juridico/js/lib/ferr/comunicacoes_html.js` | `js/98-comunicacoes-html.js` | logica | esc, PAI, carregarDados, iso | — |
| 394 | `client/public/ferramentas/mini-juridico/js/lib/ferr/conversor-indices_html.js` | `js/98-conversor-indices-html.js` | logica | num, ano, mesDe, chave | — |
| 395 | `client/public/ferramentas/mini-juridico/js/lib/ferr/datajud_html.js` | `js/98-datajud-html.js` | logica | esc, ler, gravar, mascara | — |
| 396 | `client/public/ferramentas/mini-juridico/js/lib/ferr/estudio-historias.js` | `js/98-estudio-historias.js` | logica | buscar, parar, sistema, roteiroModelo | — |
| 397 | `client/public/ferramentas/mini-juridico/js/lib/ferr/extrator_html.js` | `js/98-extrator-html.js` | logica | esc, LEITOR, hist, salvarHist | — |
| 398 | `client/public/ferramentas/mini-juridico/js/lib/ferr/extrator-juridico_html.js` | `js/98-extrator-juridico-html.js` | logica | qsa, esc, copyText, dlBlob | — |
| 399 | `client/public/ferramentas/mini-juridico/js/lib/ferr/extrator-regras_html.js` | `js/98-extrator-regras-html.js` | logica | nota, tipoSugerido, deCodigo, deJSON | — |
| 400 | `client/public/ferramentas/mini-juridico/js/lib/ferr/gerenciador-chaves_html.js` | `js/98-gerenciador-chaves-html.js` | logica | aviso, b64, de64, chaveDe | — |
| 401 | `client/public/ferramentas/mini-juridico/js/lib/ferr/leitor-md_html.js` | `js/98-leitor-md-html.js` | logica | ESC, mdHtml, inl, fechar | — |
| 402 | `client/public/ferramentas/mini-juridico/js/lib/ferr/limpador_html.js` | `js/98-limpador-html.js` | logica | esc, fmt, linhasDaPagina, lerPdf | — |
| 403 | `client/public/ferramentas/mini-juridico/js/lib/ferr/montador_html.js` | `js/98-montador-html.js` | logica | — | — |
| 404 | `client/public/ferramentas/mini-juridico/js/lib/ferr/montador-padroes_html.js` | `js/98-montador-padroes-html.js` | logica | esc, tipo, pedacos, forma | — |
| 405 | `client/public/ferramentas/mini-juridico/js/lib/ferr/navegador-sk.js` | `js/98-navegador-sk.js` | logica | comTempo, pareceHtml, lerTexto, tradTexto | — |
| 406 | `client/public/ferramentas/mini-juridico/js/lib/ferr/perito_html.js` | `js/98-perito-html.js` | logica | EMBUTIDO, esc, latin1, deLatin1 | — |
| 407 | `client/public/ferramentas/mini-juridico/js/lib/ferr/testar-ia_html.js` | `js/98-testar-ia-html.js` | logica | prov, pintarProv, passo, motivo | — |
| 408 | `client/public/ferramentas/mini-juridico/js/lib/ferr/token-pdpj_html.js` | `js/98-token-pdpj-html.js` | logica | ler, gravar, noPC, formatarPem | — |
| 409 | `client/public/ferramentas/mini-juridico/js/lib/ferr/transcrever_html.js` | `js/98-transcrever-html.js` | logica | chavesDoApp, lerLocal, gravarLocal, chave | — |
| 410 | `client/public/ferramentas/mini-juridico/js/lib/nuvem-neon.js` | `js/98-nuvem-neon.js` | logica | 🐘 Nuvem pelo NEON (17/11) — usada pelo Meu Chat e pelo SK Jurídico HTML. Você cola o ende | — |
| 411 | `client/public/ferramentas/mini-juridico/js/lib/playground-replit.js` | `js/98-playground-replit.js` | logica | ESC, App, completo, limparDoc | App.tsx, main.tsx |
| 412 | `client/public/ferramentas/mini-juridico/js/lib/previa-viva.js` | `js/98-previa-viva.js` | logica | AI Studio — previa-viva.js (11/12-A) · 👁 PRÉVIA QUE RODA PROJETO MODULAR Pega TODOS os ar | — |
| 413 | `client/public/ferramentas/mini-juridico/js/lib/receitas-guardar.js` | `js/98-receitas-guardar.js` | logica | 💾 GUARDAR E PUXAR AS RECEITAS — igual no AI Studio, no Caça-Bug, no Mini SK e no Jurídico | — |
| 414 | `client/public/ferramentas/mini-juridico/js/lib/receitas-leitor.js` | `js/98-receitas-leitor.js` | logica | receitas-leitor.js (13/12-A) · 📜 lê receita de QUALQUER jeito que a IA mandar Aceita: o . | — |
| 415 | `client/public/ferramentas/mini-juridico/js/lib/receitas-prontas.js` | `js/98-receitas-prontas.js` | logica | AI Studio — receitas-prontas.js (13/12): as receitas que já vêm dentro | — |
| 416 | `client/public/ferramentas/mini-juridico/js/lib/reconhecer.js` | `js/98-reconhecer.js` | logica | ♻️ RECONHECER (18/11) — a mesma peça no Meu Chat, no SK Jurídico HTML e no 🗄 Banco. Receb | — |
| 417 | `client/public/ferramentas/mini-juridico/js/lib/saldo-comum.js` | `js/98-saldo-comum.js` | logica | 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você coloca QUANTO DE CRÉDIT | — |
| 418 | `client/public/ferramentas/mini-juridico/js/lib/segredos.js` | `js/98-segredos.js` | logica | 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem parar no chat, na IA ne | — |
| 419 | `client/public/ferramentas/mini-juridico/js/lib/sk-backup.js` | `js/98-sk-backup.js` | logica | 💾 SK BACKUP + ♻️ RESTAURADOR (17/12) — o mesmo no Jurídico, no Mini SK e onde precisar •  | — |
| 420 | `client/public/ferramentas/mini-juridico/js/nuvem-embutida.js` | `js/98-nuvem-embutida.js` | logica | ☁️ SUPABASE EMBUTIDO (17/11 · 20/11: projeto do Maikon, conta maikonmg1@hotmail.com, chave | — |
| 421 | `client/public/ferramentas/mini-juridico/js/tema.js` | `js/98-tema.js` | logica | 🎨 TEMA — trocar as cores do app (18/11). O mesmo arquivo em todos os apps do Maikon. Escu | — |
| 422 | `client/public/ferramentas/mini-juridico/kits/voz-francisco.py` | `js/98-voz-francisco.js` | logica | !/usr/bin/env python3 -*- coding: utf-8 -*- | — |
| 423 | `client/public/ferramentas/mini-juridico/netlify/functions/datajud.js` | `js/98-datajud.js` | logica | 📡 Ponte do DataJud (CNJ) — a API pública não deixa ser chamada direto do navegador (CORS) | — |
| 424 | `client/public/ferramentas/mini-sk/js/00-core.js` | css/app.css | logica | Mini SK — 00-core.js Base de tudo: atalhos, eventos, avisos, janelas de confirmação e o ba | — |
| 425 | `client/public/ferramentas/mini-sk/js/00c-ferr-dentro.js` | `js/98-00c-ferr-dentro.js` | logica | Mini SK — 00c-ferr-dentro.js · 🧰 FERRAMENTAS QUE ABREM EM QUALQUER LUGAR (05/12) Quando o | ferr-embutidas.js |
| 426 | `client/public/ferramentas/mini-sk/js/04-conta.js` | `js/98-conta.js` | logica | Mini SK — 04-conta.js SEM login, SEM nuvem, SEM banco de dados. Tudo fica só neste aparelh | — |
| 427 | `client/public/ferramentas/mini-sk/js/10-fs.js` | `js/98-fs.js` | logica | Mini SK — 10-fs.js Projetos e arquivos. Cada projeto fica salvo no navegador (IndexedDB).  | — |
| 428 | `client/public/ferramentas/mini-sk/js/20-zip.js` | `js/98-zip.js` | logica | Mini SK — 20-zip.js Lê e cria arquivos .zip SEM biblioteca externa (funciona offline). Usa | — |
| 429 | `client/public/ferramentas/mini-sk/js/30-highlight.js` | `js/98-highlight.js` | logica | Mini SK — 30-highlight.js Cores do código (realce de sintaxe) para HTML, CSS, JavaScript/T | — |
| 430 | `client/public/ferramentas/mini-sk/js/40-editor.js` | `js/98-editor.js` | logica | Mini SK — 40-editor.js O editor de código: abas, cores, números de linha, Tab/Enter inteli | — |
| 431 | `client/public/ferramentas/mini-sk/js/50-tree.js` | `js/98-tree.js` | logica | Mini SK — 50-tree.js Árvore de arquivos: pastas dentro de pastas, criar, renomear, duplica | — |
| 432 | `client/public/ferramentas/mini-sk/js/60-preview.js` | `js/98-preview.js` | logica | Mini SK — 60-preview.js Preview ao vivo, sempre na parte de baixo (pode aumentar, diminuir | — |
| 433 | `client/public/ferramentas/mini-sk/js/61-tsx.js` | `js/98-tsx.js` | logica | Mini SK — 61-tsx.js ⚛️ Prévia de UM componente .tsx / .jsx (do jeito dos sites de "playgro | — |
| 434 | `client/public/ferramentas/mini-sk/js/70-search.js` | `js/98-search.js` | logica | Mini SK — 70-search.js Buscar (e trocar) em todos os arquivos do projeto. Cada resultado m | — |
| 435 | `client/public/ferramentas/mini-sk/js/80-ai.js` | `js/98-ai.js` | logica | Mini SK — 80-ai.js IA para ajudar a escrever código. - Chaves: cole qualquer chave, o prov | — |
| 436 | `client/public/ferramentas/mini-sk/js/80b-web.js` | `js/98-80b-web.js` | logica | 🌐 Internet para a IA do Mini SK: pesquisar (DuckDuckGo, grátis, sem chave) e ler links. O | — |
| 437 | `client/public/ferramentas/mini-sk/js/81-gasto.js` | `js/98-gasto.js` | logica | Mini SK — 81-gasto.js 💰 Quanto a IA está gastando. - Depois de cada resposta: tokens de e | — |
| 438 | `client/public/ferramentas/mini-sk/js/81b-pronto.js` | `js/98-81b-pronto.js` | logica | Mini SK — 81b-pronto.js · 🔔 AVISO DE "PRONTO" (18/11) A IA demorou (Ollama, código grande | — |
| 439 | `client/public/ferramentas/mini-sk/js/81c-saldo-voz.js` | `js/98-81c-saldo-voz.js` | logica | Mini SK — 81c-saldo-voz.js (05/12) 💳 CRÉDITO: cada resposta da IA já mostrava o custo; ag | — |
| 440 | `client/public/ferramentas/mini-sk/js/83-voz.js` | `js/98-voz.js` | logica | Mini SK — 83-voz.js 🗣️ Voz e modo conversa (igual ao jurídico): - Voz: Francisca (neural) | — |
| 441 | `client/public/ferramentas/mini-sk/js/84-ponte.js` | `js/98-ponte.js` | logica | Mini SK — 84-ponte.js 🔗 Ponte com os outros apps (cada um continua separado, sem bagunça) | — |
| 442 | `client/public/ferramentas/mini-sk/js/85-checkpoints.js` | `js/98-checkpoints.js` | logica | Mini SK — 85-checkpoints.js Pontos de volta. Uma "foto" de todos os arquivos do projeto. - | — |
| 443 | `client/public/ferramentas/mini-sk/js/86-terminal.js` | `js/98-terminal.js` | logica | Mini SK — 86-terminal.js ⌨️ Terminal leve, ligado à ÁRVORE do projeto. Funciona no celular | — |
| 444 | `client/public/ferramentas/mini-sk/js/86b-node.js` | `js/98-86b-node.js` | logica | ehSite, lacreLigado, registrarSW, ligarLacre | — |
| 445 | `client/public/ferramentas/mini-sk/js/86c-termux.js` | `js/98-86c-termux.js` | logica | telaCheia, sair, tecla, volta | — |
| 446 | `client/public/ferramentas/mini-sk/js/86d-kits.js` | `js/98-86d-kits.js` | logica | juntar, ler, css, img | — |
| 447 | `client/public/ferramentas/mini-sk/js/86e-atalhos.js` | `js/98-86e-atalhos.js` | logica | Mini SK — 86e-atalhos.js ⚡ Comandos prontos para os terminais (⚡ Node e 📱 Termux): um toq | — |
| 448 | `client/public/ferramentas/mini-sk/js/86f-pasta-viva.js` | `js/98-86f-pasta-viva.js` | logica | Mini SK — 86f-pasta-viva.js   (SÓ no Mini SK para PC) 📁 PASTA VIVA: igual ao VS Code. Cad | — |
| 449 | `client/public/ferramentas/mini-sk/js/86g-largura.js` | `js/98-86g-largura.js` | logica | Mini SK — 86g-largura.js ↔ Arraste a borda esquerda do painel (🤖 IA, 💻 Terminal…) para d | — |
| 450 | `client/public/ferramentas/mini-sk/js/86g-saude-pc.js` | `js/98-86g-saude-pc.js` | logica | 🩺 Saúde do computador (só no Mini SK para PC). Um toque: mostra discos, memória, quem est | — |
| 451 | `client/public/ferramentas/mini-sk/js/86h-navegador.js` | `js/98-86h-navegador.js` | logica | 🌐 Navegador de verdade — abre QUALQUER site sem sair do Mini SK (YouTube, GitHub, npm, Ne | — |
| 452 | `client/public/ferramentas/mini-sk/js/86h-node-extra.js` | `js/98-86h-node-extra.js` | logica | Mini SK — 86h-node-extra.js Botões a mais no ⚡ Node (peça separada: se der problema, o Nod | — |
| 453 | `client/public/ferramentas/mini-sk/js/86i-comandos-cb.js` | `js/98-86i-comandos-cb.js` | logica | Mini SK — 86i-comandos-cb.js · ⚡ OS BOTÕES DO CAÇA-BUG DENTRO DO MINI SK (20/11) Os mesmos | — |
| 454 | `client/public/ferramentas/mini-sk/js/86i-node-rodar.js` | `js/98-86i-node-rodar.js` | logica | Mini SK — 86i-node-rodar.js · ⚡ Node: RODAR COM UM TOQUE + PROCURAR BIBLIOTECA (05/12) Fic | — |
| 455 | `client/public/ferramentas/mini-sk/js/87-banco.js` | `js/98-banco.js` | logica | separar, nome, traduzir, ligarNeon | — |
| 456 | `client/public/ferramentas/mini-sk/js/87-links.js` | `js/98-links.js` | logica | Mini SK — 87-links.js 🔗 Meus Links: guarda os endereços dos seus PWAs e sites num lugar s | — |
| 457 | `client/public/ferramentas/mini-sk/js/87b-esquema.js` | `js/98-87b-esquema.js` | logica | Mini SK — 87b-esquema.js · 📐 ESQUEMA DO PROJETO + 🏷 TECNOLOGIAS (20/11) Lê o projeto abe | — |
| 458 | `client/public/ferramentas/mini-sk/js/87c-ferramentas.js` | `js/98-87c-ferramentas.js` | logica | Mini SK — 87c-ferramentas.js · 🧰 FERRAMENTAS SEM IA (20/11) As ferramentas que o outro Cl | — |
| 459 | `client/public/ferramentas/mini-sk/js/87d-ferr-projeto.js` | `js/98-87d-ferr-projeto.js` | logica | Mini SK — 87d-ferr-projeto.js · 🆕 FERRAMENTAS QUE USAM O PROJETO ABERTO (30/11) Entram no | — |
| 460 | `client/public/ferramentas/mini-sk/js/87e-ligar.js` | `js/98-87e-ligar.js` | logica | Mini SK — 87e-ligar.js · 🔗 LIGAR O PROJETO AO BANCO (05/12) O jeito novo, sem "porteiro"  | — |
| 461 | `client/public/ferramentas/mini-sk/js/87f-cofre-gh.js` | `js/98-87f-cofre-gh.js` | logica | Mini SK — 87f-cofre-gh.js · 🔐 COFRE em JS (o mesmo do Faxina SK): chaves trancadas com a  | — |
| 462 | `client/public/ferramentas/mini-sk/js/88-inventario.js` | `js/98-inventario.js` | logica | texto, limpaTag, familia, analisar | — |
| 463 | `client/public/ferramentas/mini-sk/js/89-config.js` | `js/98-config.js` | logica | Mini SK — 89-config.js ⚙️ Configuração: 🔑 Cofre de chaves (IA, GitHub e "Minhas chaves"). | — |
| 464 | `client/public/ferramentas/mini-sk/js/89b-cacador.js` | `js/98-89b-cacador.js` | logica | Mini SK — 89b-cacador.js 🐞 CAÇADOR DE ERROS (para qualquer app que você rodar aqui) Junta | — |
| 465 | `client/public/ferramentas/mini-sk/js/90-github.js` | `js/98-github.js` | logica | Mini SK — 90-github.js Repositório no GitHub, direto do navegador (sem servidor, sem Repli | — |
| 466 | `client/public/ferramentas/mini-sk/js/91-acoes.js` | `js/98-acoes.js` | logica | Mini SK — 91-acoes.js ⚙️ Execuções no GitHub (Actions) — dentro do painel 🐙 GitHub. Antes | — |
| 467 | `client/public/ferramentas/mini-sk/js/91b-publicar.js` | `js/98-91b-publicar.js` | logica | Mini SK — 91b-publicar.js 🚀 PUBLICAR — um botão para cada coisa (igual ao APK Builder): � | — |
| 468 | `client/public/ferramentas/mini-sk/js/91c-projetos-gh.js` | `js/98-91c-projetos-gh.js` | logica | Mini SK — 91c-projetos-gh.js 🐙 PROJETOS NO GITHUB — igual ao SK da Replit: - Com o token  | — |
| 469 | `client/public/ferramentas/mini-sk/js/92-playground.js` | `js/98-playground.js` | logica | Mini SK — 92-playground.js ▶️ Playground isolado, que abre ao lado (não é a primeira tela) | — |
| 470 | `client/public/ferramentas/mini-sk/js/92c-importar.js` | `js/98-92c-importar.js` | logica | Mini SK — 92c-importar.js 📥 IMPORTAR TUDO / ✂️ PICOTAR — o Picotador dentro do Mini SK. A | — |
| 471 | `client/public/ferramentas/mini-sk/js/93-conversa.js` | `js/98-conversa.js` | logica | Mini SK — 93-conversa.js 🧩 Desembaralhar conversa: lê uma conversa copiada do app de IA ( | — |
| 472 | `client/public/ferramentas/mini-sk/js/94-fatiador.js` | `js/98-fatiador.js` | logica | lineStates, nameOfJs, splitByStarts, pullComments | — |
| 473 | `client/public/ferramentas/mini-sk/js/95-pwa.js` | `js/98-pwa.js` | logica | gradFill, shapePath, hexA, content | favicon.ico, icon.svg, apple-touch-icon.png |
| 474 | `client/public/ferramentas/mini-sk/js/96-apk.js` | `js/98-apk.js` | logica | wfNome, receitas, MainActivity, Voz | package.json |
| 475 | `client/public/ferramentas/mini-sk/js/96b-eas.js` | `js/98-96b-eas.js` | logica | versaoBase, majorExpo, lerJson, conferir | app.json |
| 476 | `client/public/ferramentas/mini-sk/js/96c-preparar.js` | `js/98-96c-preparar.js` | logica | lerJSON, raizPkg, permissoes, analisar | — |
| 477 | `client/public/ferramentas/mini-sk/js/96d-exe-minisk.js` | `js/98-96d-exe-minisk.js` | logica | Mini SK — 96d-exe-minisk.js Quando o projeto aberto é o PRÓPRIO Mini SK, o .exe sai como o | ponte.cjs, terminal.cjs, saude.cjs, voz.cjs |
| 478 | `client/public/ferramentas/mini-sk/js/96e-exe-python.js` | `js/98-96e-exe-python.js` | logica | Mini SK — 96e-exe-python.js 🪶 Programa .exe LEVE (Python, um arquivo só) — igual ao do ju | — |
| 479 | `client/public/ferramentas/mini-sk/js/97-analise.js` | `js/98-analise.js` | logica | explain, scriptHelp, parseCatalog, analyze | — |
| 480 | `client/public/ferramentas/mini-sk/js/97b-cacabug.js` | `js/98-97b-cacabug.js` | logica | Mini SK — 97b-cacabug.js 🔬 Caça-Bug — DENTRO do Mini SK (não é um app separado): - 🔍 lê  | — |
| 481 | `client/public/ferramentas/mini-sk/js/97c-modularizar.js` | `js/98-97c-modularizar.js` | logica | dirDe, normalizar, juntarCaminho, relativo | ,  |
| 482 | `client/public/ferramentas/mini-sk/js/97d-faxina.js` | `js/98-97d-faxina.js` | logica | Mini SK — 97d-faxina.js  ·  🧹 Faxina do projeto (antes de importar) Para projetos grandes | — |
| 483 | `client/public/ferramentas/mini-sk/js/97f-faxina-pc.js` | `js/98-97f-faxina-pc.js` | logica | chamar, diagnosticar, somaLixo, somaNM | — |
| 484 | `client/public/ferramentas/mini-sk/js/98-api.js` | `js/98-api.js` | logica | Mini SK — 98-api.js 🧪 Testador da API do próprio projeto (o servidor rodando no seu PC, e | — |
| 485 | `client/public/ferramentas/mini-sk/js/98c-montar.js` | `js/98-98c-montar.js` | logica | slug, noFimDoBody, achar, receitaAuto | — |
| 486 | `client/public/ferramentas/mini-sk/js/98d-montar-painel.js` | `js/98-98d-montar-painel.js` | logica | Mini SK — 98d-montar-painel.js · 🧩 MONTAR COM UM TOQUE (05/12) O 🧩 Montar (o montar.py d | <id>.js |
| 487 | `client/public/ferramentas/mini-sk/js/98e-tocar-mudar.js` | `js/98-98e-tocar-mudar.js` | logica | 🎯 Tocar e mudar (laboratório visual) dentro do Mini SK (05/12) Abre o HTML do projeto, vo | — |
| 488 | `client/public/ferramentas/mini-sk/js/98f-simular.js` | `js/98-98f-simular.js` | logica | Mini SK — 98f-simular.js · 📱 SIMULAR COMO VAI FICAR (05/12) Sem mandar para o GitHub e se | — |
| 489 | `client/public/ferramentas/mini-sk/js/98g-tudo.js` | `js/98-98g-tudo.js` | logica | Mini SK — 98g-tudo.js · 🧰 TUDO NUM LUGAR (06/12) Um painel só, com um botão para cada coi | — |
| 490 | `client/public/ferramentas/mini-sk/js/98h-suas.js` | `js/98-98h-suas.js` | logica | Mini SK — 98h-suas.js (09/12) · ⭐ SUAS FERRAMENTAS + 📦 O PROJETO VAI PARA ELAS As ferrame | — |
| 491 | `client/public/ferramentas/mini-sk/js/98i-oficina.js` | `js/98-98i-oficina.js` | logica | Mini SK — 98i-oficina.js · ⚖️ OFICINA (11/12-B) Tudo num lugar, DENTRO do Mini SK (sem jan | — |
| 492 | `client/public/ferramentas/mini-sk/js/lib/sk-banco.js` | `js/98-sk-banco.js` | logica | uid, abrirIDB, ponte, chamar | — |
| 493 | `client/public/ferramentas/mini-sk/js/98j-banco-playground.js` | `js/98-98j-banco-playground.js` | logica | Mini SK — 98j-banco-playground.js (13/12-D) 🗄 Banco + 🔐 Cofre para os apps do ▶️ Playgro | sk-banco.js, sk-banco.js |
| 494 | `client/public/ferramentas/mini-sk/js/98k-versao-pronta.js` | `js/98-98k-versao-pronta.js` | logica | Mini SK — 98k-versao-pronta.js (15/12-G) · 📦 VERSÃO PRONTA DO 🧩 MONTAR Depois de 🧩 Mont | manifest.json,  |
| 495 | `client/public/ferramentas/mini-sk/js/98l-juntar.js` | `js/98-98l-juntar.js` | logica | Mini SK — 98l-juntar.js (15/12-H) · 🧱 JUNTAR DE VERDADE (molde Caça-Bug) Pega POUCAS ferr | manifest.json, app.css, , app.js |
| 496 | `client/public/ferramentas/mini-sk/js/99-app.js` | css/app.css | logica | Mini SK — 99-app.js Junta tudo: barra de cima, gavetas (Arquivos à esquerda; IA, Busca, Ch | estilo.css, app.js |
| 497 | `client/public/ferramentas/mini-sk/js/99b-ia-flutuante.js` | `js/98-99b-ia-flutuante.js` | logica | Mini SK — 99b-ia-flutuante.js (16/12) 🤖 BOTÃOZINHO FIXO DA IA: fica sempre na tela, em qu | — |
| 498 | `client/public/ferramentas/mini-sk/js/99c-criar-com-ia.js` | `js/98-99c-criar-com-ia.js` | logica | Mini SK — 99c-criar-com-ia.js (16/12) ✨ CRIAR PROJETO DO ZERO COM A IA (igual o "novo app" | — |
| 499 | `client/public/ferramentas/mini-sk/js/lib/banco-kit.js` | `js/98-banco-kit.js` | logica | Kit do banco que o Mini SK põe nos projetos (banco/conta.js e banco/entrar.js). Gerado em  | — |
| 500 | `client/public/ferramentas/mini-sk/js/lib/cofre-arquivo.js` | `js/98-cofre-arquivo.js` | logica | 🔐 Arquivo de chaves do Maikon — o MESMO formato no Mini SK, no Meu Chat e no que vier dep | — |
| 501 | `client/public/ferramentas/mini-sk/js/lib/expo-core.js` | `js/98-expo-core.js` | logica | expo-core.js — ☁️ Consertar um projeto EXPO para gerar APK pelo EAS Usado pelo Caça-Bug (D | app.json |
| 502 | `client/public/ferramentas/mini-sk/js/lib/ferr-embutidas.js` | `js/98-ferr-embutidas.js` | logica | Ferramentas do Mini SK embutidas (gerado). Só é carregado quando o Mini SK abre fora de um | — |
| 503 | `client/public/ferramentas/mini-sk/js/lib/guia-maikon.js` | `js/98-guia-maikon.js` | logica | 🧭 Guia das ferramentas do Maikon — o MESMO texto em todos os apps (Mini SK, Meu Chat…). A | — |
| 504 | `client/public/ferramentas/mini-sk/js/lib/junto-app-src.js` | `js/98-junto-app-src.js` | logica | o motor (js/app.js) do 🧱 app juntado | — |
| 505 | `client/public/ferramentas/mini-sk/js/lib/lab/30-analise.js` | `js/98-analise.js` | logica | Laboratório — 30-analise.js: lê o projeto INTEIRO (vários arquivos ou um HTML só) e descob | — |
| 506 | `client/public/ferramentas/mini-sk/js/lib/lab/50-comparar.js` | `js/98-comparar.js` | logica | Laboratório — 50-comparar.js: ⚖️ A (o que funciona) × B (o que não funciona), lado a lado. | — |
| 507 | `client/public/ferramentas/mini-sk/js/lib/nome-por-dentro.js` | `js/98-nome-por-dentro.js` | logica | nome-por-dentro.js (13/12-A) · 🏷 dá nome certo para arquivo de nome aleatório "file_123.h | — |
| 508 | `client/public/ferramentas/mini-sk/js/lib/oficina-motor.js` | `js/98-oficina-motor.js` | logica | Mini SK — oficina-motor.js (gerado): o motor do processo da Oficina SK (ler PDF/Word + sep | — |
| 509 | `client/public/ferramentas/mini-sk/js/lib/picotador/00-base.js` | `js/98-base.js` | logica | Picotador — 00-base.js: peças comuns (tela, avisos, baixar, tamanhos) | — |
| 510 | `client/public/ferramentas/mini-sk/js/lib/picotador/10-ler.js` | `js/98-ler.js` | logica | Picotador — 10-ler.js: descobre o que é o arquivo e transforma tudo num formato só. Conver | — |
| 511 | `client/public/ferramentas/mini-sk/js/lib/picotador/20-projetos.js` | `js/98-projetos.js` | logica | Picotador — 20-projetos.js: backup de tudo / projeto .zip → escolher projetos, refazer o . | — |
| 512 | `client/public/ferramentas/mini-sk/js/lib/picotador/30-mensagens.js` | `js/98-mensagens.js` | logica | Picotador — 30-mensagens.js: escolher a conversa, marcar só o pedaço que quer, dividir em  | — |
| 513 | `client/public/ferramentas/mini-sk/js/lib/plano-core.js` | `js/98-plano-core.js` | logica | ext, uniq, normRota, arvore | — |
| 514 | `client/public/ferramentas/mini-sk/js/lib/receita-core.js` | `js/98-receita-core.js` | logica | receita-core.js — 🧬 Receita para recriar um projeto (sem IA). Lê os arquivos, descobre o  | a.js, …, app.css |
| 515 | `client/public/ferramentas/mini-sk/js/lib/receitas-guardar.js` | `js/98-receitas-guardar.js` | logica | 💾 GUARDAR E PUXAR AS RECEITAS — igual no AI Studio, no Caça-Bug, no Mini SK e no Jurídico | — |
| 516 | `client/public/ferramentas/mini-sk/js/lib/receitas-leitor.js` | `js/98-receitas-leitor.js` | logica | receitas-leitor.js (13/12-A) · 📜 lê receita de QUALQUER jeito que a IA mandar Aceita: o . | — |
| 517 | `client/public/ferramentas/mini-sk/js/lib/receitas-prontas.js` | `js/98-receitas-prontas.js` | logica | Mini SK — receitas prontas (dados) | — |
| 518 | `client/public/ferramentas/mini-sk/js/lib/saldo-comum.js` | `js/98-saldo-comum.js` | logica | 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você coloca QUANTO DE CRÉDIT | — |
| 519 | `client/public/ferramentas/mini-sk/js/lib/selar.js` | `js/98-selar.js` | logica | Mini SK — js/lib/selar.js "Tranca" um segredo do jeito que o GitHub exige para guardar em  | — |
| 520 | `client/public/ferramentas/mini-sk/js/lib/sk-backup.js` | `js/98-sk-backup.js` | logica | 💾 SK BACKUP + ♻️ RESTAURADOR (17/12) — o mesmo no Jurídico, no Mini SK e onde precisar •  | — |
| 521 | `client/public/ferramentas/mini-sk/js/lib/sk-banco-src.js` | `js/98-sk-banco-src.js` | logica | o texto do sk-banco.js, para pôr nos apps do Playground e nos projetos | — |
| 522 | `client/public/ferramentas/mini-sk/js/lib/suas/comparador.js` | `js/98-comparador.js` | logica | init, switchTab, setupDragDrop, loadZip | — |
| 523 | `client/public/ferramentas/mini-sk/js/lib/suas/corretor.js` | `js/98-corretor.js` | logica | carregarArquivo, analisarECorrigir, injetarNoStyle, log | — |
| 524 | `client/public/ferramentas/mini-sk/js/lib/suas/faxina.js` | `js/98-faxina.js` | logica | — | — |
| 525 | `client/public/ferramentas/mini-sk/js/lib/suas/laboratorio.js` | `js/98-laboratorio.js` | logica | esc, msg, nome, resumo | — |
| 526 | `client/public/ferramentas/mini-sk/js/lib/suas/lista.js` | `js/98-lista.js` | logica | — | — |
| 527 | `client/public/ferramentas/mini-sk/js/lib/suas/organizador.js` | `js/98-organizador.js` | logica | fmtB, esc, u16, bytes | — |
| 528 | `client/public/ferramentas/mini-sk/js/lib/tabelas-apps-sql.js` | `js/98-tabelas-apps-sql.js` | logica | as 33 tabelas fixas do SK Jurídico + Meu Chat (só cria o que falta, não apaga nada) | — |
| 529 | `client/public/ferramentas/mini-sk/js/lib/voz-conversa.js` | `js/98-voz-conversa.js` | logica | 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/12) Igual ao do juríd | — |
| 530 | `client/public/ferramentas/mini-sk/js/tema.js` | `js/98-tema.js` | logica | 🎨 TEMA — trocar as cores do app (18/11). O mesmo arquivo em todos os apps do Maikon. Escu | — |
| 531 | `client/public/ferramentas/um-por-um/js/00-base.js` | `js/98-base.js` | logica | abrirDB | — |
| 532 | `client/public/ferramentas/um-por-um/js/10-projeto.js` | `js/98-projeto.js` | logica | 10-projeto | — |
| 533 | `client/public/ferramentas/um-por-um/js/20-mapa.js` | `js/98-mapa.js` | logica | dir, juntarCaminho, achar, resolver | — |
| 534 | `client/public/ferramentas/um-por-um/js/30-fatiar.js` | `js/98-fatiar.js` | logica | 30-fatiar | — |
| 535 | `client/public/ferramentas/um-por-um/js/40-ia.js` | `js/98-ia.js` | logica | detectarProv, cfg, salvarCfg, tkn | — |
| 536 | `client/public/ferramentas/um-por-um/js/41-voz-kit.js` | `js/98-voz-kit.js` | logica | 41-voz-kit — o servidorzinho de voz Francisco (voz-francisco.py) em base64, gravado no Ter | — |
| 537 | `client/public/ferramentas/um-por-um/js/45-rascunho.js` | `js/98-rascunho.js` | logica | 45-rascunho (20/12-G) · 📝 RASCUNHO — montar uma VERSÃO NOVA, arquivo por arquivo, com a I | — |
| 538 | `client/public/ferramentas/um-por-um/js/46-molde.js` | `js/98-molde.js` | logica | 46-molde (20/12-H) · 🧱 o MOLDE MODULAR SK (jeito do Caça-Bug): index + núcleo APP + impor | — |
| 539 | `client/public/ferramentas/um-por-um/js/47-nuvem.js` | `js/98-nuvem.js` | logica | 47-nuvem (22/12-J) · ☁️ BACKUP DE TUDO + GITHUB 22/12-J: o backup BAIXADO leva TUDO: conve | — |
| 540 | `client/public/ferramentas/um-por-um/js/50-converter.js` | `js/98-converter.js` | logica | 50-converter | — |
| 541 | `client/public/ferramentas/um-por-um/js/55-previa-viva.js` | `js/98-previa-viva.js` | logica | previa-viva | — |
| 542 | `client/public/ferramentas/um-por-um/js/60-previa.js` | `js/98-previa.js` | logica | 60-previa | , main.jsx |
| 543 | `client/public/ferramentas/um-por-um/js/70-terminal.js` | `js/98-terminal.js` | logica | 70-terminal | — |
| 544 | `client/public/ferramentas/um-por-um/js/99-app.js` | css/app.css | logica | pinta | — |
| 545 | `client/public/medidor.js` | `js/98-medidor.js` | logica | 📏 medidor.js (20/12) — mostra QUANTO vai para a IA em cada pedido, e deixa economizar. -  | — |
| 546 | `client/public/plano-b.js` | `js/98-plano-b.js` | logica | 🧩 PLANO B do SK Jurídico (28/10 · 18/12: qualquer chave, ler PDF/Word, Word ABNT, DataJud | plano-b.js |
| 547 | `client/public/sk-porteiro.js` | `js/98-sk-porteiro.js` | logica | anotar, lerT, gravarT, lerO | — |
| 548 | `client/src/hooks/use-mobile.tsx` | `js/98-use-mobile.js` | logica | useIsMobile, onChange | — |
| 549 | `client/src/hooks/use-toast.ts` | `js/98-use-toast.js` | logica | genId, addToRemoveQueue, dispatch, toast | toast |
| 550 | `client/src/lib/chaves.ts` | `js/98-chaves.js` | logica | 🔑 Chave própria: reconhece QUALQUER chave pelo começo dela (prefixo). Se um dia mudarem o | — |
| 551 | `client/src/lib/legal-formatter.ts` | `js/98-legal-formatter.js` | logica | Converts AI-generated plain text (legal documents) to properly formatted HTML following AB | — |
| 552 | `client/src/lib/queryClient.ts` | `js/98-queryclient.js` | logica | resolveUrl, buscar, throwIfResNotOk, apiRequest | — |
| 553 | `client/src/lib/sync-storage.ts` | `js/98-sync-storage.js` | logica | SyncStorage — Persistência local robusta Usa IndexedDB como armazenamento primário e local | — |
| 554 | `client/src/lib/utils.ts` | `js/98-utils.js` | logica | — | — |
| 555 | `client/src/App.tsx` | `js/98-app.js` | tela | ErrorBoundary, PageLoader, Router, App | ferramentas, queryClient.ts, toaster, tooltip |
| 556 | `client/src/main.tsx` | css/app.css | logica | — | App.tsx |
| 557 | `drizzle.config.ts` | `js/98-drizzle-config.js` | logica | Cria as tabelas no seu banco (Neon ou Supabase): coloque o endereço em DATABASE_URL e rode | — |
| 558 | `electron/antigo-preload.js` | `js/98-antigo-preload.js` | logica | SK Jurídico — Preload Electron Expõe APIs seguras para o renderer via contextBridge | — |
| 559 | `electron/main-antigo-1.7.0.js` | `js/98-main-antigo-1-7-0.js` | logica | SK Jurídico IA — Electron Main Process Versão: 1.7.0 Inicia o backend Express e abre a jan | — |
| 560 | `electron/ponte.cjs` | `js/98-ponte.js` | logica | Ponte de arquivos do Mini SK — no PC, o próprio programa liga (no celular, roda no Termux) | — |
| 561 | `electron/terminal.cjs` | `js/98-terminal.js` | logica | Terminal do computador para o Mini SK — fala o mesmo "idioma" do ttyd (o do Termux), então | — |
| 562 | `electron/voz.cjs` | `js/98-voz.js` | logica | 🗣 voz.cjs — a voz Francisco GRÁTIS, já DENTRO do programa do PC (não precisa de Python).  | — |
| 563 | `electron/main.cjs` | css/app.css | logica | ⚖️ SK Jurídico 1.7 para PC (.exe) — 19/12-A: liga o MOTOR, o 💻 TERMINAL DO PC e a ⇅ PONTE | ponte.cjs, terminal.cjs, voz.cjs |
| 564 | `electron/preload.cjs` | `js/98-preload.js` | logica | ⚖️ 19/12-A: conta para o jurídico (e para as ferramentas dentro dele: Mini Jurídico, Caça- | — |
| 565 | `ferramentas/permissoes-android.cjs` | `js/98-permissoes-android.js` | logica | 🔓 Coloca o KIT COMPLETO de autorizações no APK (o GitHub roda isto antes de montar). Fica | — |
| 566 | `ferramentas/voltar-android.cjs` | `js/98-voltar-android.js` | logica | ⬅ Botão VOLTAR do celular dentro do APK: volta a página DENTRO do app (como no navegador). | — |
| 567 | `iniciar.mjs` | `js/98-iniciar.js` | logica | ⚖️ npm run dev — liga o SK Jurídico inteiro com UM comando: o SERVIDOR (8080) e a TELA (51 | — |
| 568 | `shared/modelos-ia.ts` | `js/98-modelos-ia.js` | logica | 🤖 Nomes dos modelos de IA num lugar só (15/11). Quando o Google ou a Anthropic mudarem os | — |
| 569 | `vite.config.ts` | `js/98-vite-config.js` | logica | ⚖️ SK Jurídico 1.7.1 (versão simplificada) — a TELA. npm run tela   → abre em http://local | — |
| 570 | `client/public/ferramentas/cacabug/ferramentas/mapa-rotas.js` | `js/98-mapa-rotas.js` | servidor | Ferramenta do Caça-Bug 2.30 (16/12) | — |
| 571 | `client/public/ferramentas/cacabug/ferramentas/raiox-projetos.js` | `js/98-raiox-projetos.js` | servidor | Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: Raio-X  | importar, toolbar, chat |
| 572 | `client/public/ferramentas/mini-juridico/ferramentas/mapa-rotas.html` | `js/98-mapa-rotas.js` | servidor | Mapa de Rotas — 🧭 Mapa de Rotas🌙 | jszip.min.js |
| 573 | `client/public/ferramentas/mini-juridico/js/lib/ferr/mapa-rotas_html.js` | `js/98-mapa-rotas-html.js` | servidor | pintaTema, limparSegredos, juntar, mostrarArqs | — |
| 574 | `client/public/ferramentas/mini-sk/js/98b-rotas.js` | `js/98-98b-rotas.js` | servidor | Mini SK — 98b-rotas.js  ·  🧭 Mapa de Rotas (tela × servidor × manual) Para o "Failed to f | plano-b.js |
| 575 | `server/app.ts` | css/app.css | servidor | — | index.js, logger.js, local-config.js, storage.js |
| 576 | `server/cacador-erros.ts` | `js/98-cacador-erros.js` | servidor | 🐞 Caçador de erros — lado do SERVIDOR (só observa; não muda o funcionamento) - guarda os  | — |
| 577 | `server/file-storage.ts` | `js/98-file-storage.js` | servidor | SK Jurídico — FileStorage: armazenamento local em arquivo JSON Ativado automaticamente qua | storage.js, db.ts, local-config.js |
| 578 | `server/gemini-ponte.ts` | `js/98-gemini-ponte.js` | servidor | Ponte do Gemini — chave nova "AQ." (e a antiga "AIza"). O Google trocou o formato das chav | modelos-ia.ts |
| 579 | `server/gemini-reserva.ts` | `js/98-gemini-reserva.js` | servidor | 🛟 Reserva do Gemini (15/11): se o Google tirar um modelo do ar (erro 404 / NOT_FOUND), te | modelos-ia.ts |
| 580 | `server/lib/logger.ts` | `js/98-logger.js` | servidor | — | — |
| 581 | `server/index.ts` | `js/98-server.js` | servidor | — | app.ts, logger.ts |
| 582 | `server/local-config.ts` | `js/98-local-config.js` | servidor | detectKeyProvider, readLocalConfig, writeLocalConfig, getLocalConfig | — |
| 583 | `server/middleware/jwt-auth.ts` | `js/98-jwt-auth.js` | servidor | getJwtSecret, signToken, verifyToken, extractToken | — |
| 584 | `server/routes/ai.ts` | `js/98-ai.js` | servidor | GoogleGenAI, sanitizeKey, autoDetectProvider, truncateChatHistory | modelos-ia.ts, gemini-reserva.ts, storage.js, local-config.js |
| 585 | `server/routes/assinatura.ts` | `js/98-assinatura.js` | servidor | Assinatura Digital — BirdID + VIDaaS + A1/A3 (ITI) BirdID é uma plataforma de certificado  | storage.js, db.ts |
| 586 | `server/routes/auth-jwt.ts` | `js/98-auth-jwt.js` | servidor | Auth JWT — Autenticação multi-usuário com JWT POST /api/auth/escritorio/registro — Cria es | storage.js, db.ts, jwt-auth.js |
| 587 | `server/routes/colaborativo.ts` | `js/98-colaborativo.js` | servidor | SK Jurídico v1.6.0 — Modo Colaborativo (SSE + REST) Permite que múltiplos advogados editem | — |
| 588 | `server/routes/compat.ts` | `js/98-compat.js` | servidor | 🔧 compat.ts — rotas que a TELA do 1.7 chama e que o servidor do 1.7 não tinha (achadas pe | storage.js, db.ts |
| 589 | `server/routes/crud.ts` | `js/98-crud.js` | servidor | — | storage.js, db.ts |
| 590 | `server/routes/drive-sync.ts` | `js/98-drive-sync.js` | servidor | Google Drive Sync — Sincronização completa de documentos POST /api/drive/upload            | storage.js, db.ts |
| 591 | `server/routes/extra.ts` | `js/98-extra.js` | servidor | Extra routes migrated from ZIP2/routes.ts Covers: JWT, DataJud queries, Corporativo, PDPJ, | modelos-ia.ts, gemini-reserva.ts, storage.js, db.ts |
| 592 | `server/routes/health.ts` | `js/98-health.js` | servidor | — | — |
| 593 | `server/routes/index.ts` | `js/98-routes.js` | servidor | — | health.js, status.js, ai.js, upload.js |
| 594 | `server/routes/integracoes.ts` | `js/98-integracoes.js` | servidor | Integrações com sistemas jurídicos externos: e-SAJ, PROJUDI, SEEU, Eproc, PJud, PDPJ, CNJ  | storage.js, local-config.js |
| 595 | `server/routes/jurisprudencia.ts` | `js/98-jurisprudencia.js` | servidor | — | modelos-ia.ts, gemini-reserva.ts, storage.js |
| 596 | `server/routes/ollama.ts` | `js/98-ollama.js` | servidor | 🦙 Ollama — IA grátis rodando no PRÓPRIO computador (ou no Termux do celular). O servidor  | — |
| 597 | `server/routes/pje.ts` | `js/98-pje.js` | servidor | PJe — Processo Judicial Eletrônico Consulta de processos via API pública e WebService SOAP | storage.js |
| 598 | `server/routes/prazos.ts` | `js/98-prazos.js` | servidor | Prazos processuais + Push Notifications FCM GET    /api/prazos              — Lista prazos | storage.js, db.ts |
| 599 | `server/routes/settings.ts` | `js/98-settings.js` | servidor | sanitizeKey, flushBlock, isSensitive, maskValue | storage.js, local-config.js |
| 600 | `server/routes/status.ts` | `js/98-status.js` | servidor | Status e Health Check Estendido GET /api/status           — Status completo de todos os se | storage.js, db.ts |
| 601 | `server/routes/upload.ts` | `js/98-upload.js` | servidor | cleanHtml, extractRtf, extractOdt, extractEpub | storage.js |
| 602 | `server/storage.ts` | `js/98-storage.js` | servidor | reconnectDb, DatabaseStorage, uid, MemoryStorage | db.ts, local-config.js, file-storage.js |
| 603 | `client/404.html` | `js/98-404.js` | tela | SK Jurídico — Assistente IA | sk-porteiro.js, plano-b.js, medidor.js, cacador-erros.js |
| 604 | `client/index.html` | `js/98-client.js` | tela | SK Jurídico — Assistente IA | sk-porteiro.js, plano-b.js, medidor.js, cacador-erros.js |
| 605 | `client/public/ferramentas/ai-studio/index.html` | `js/98-ai-studio.js` | tela | AI Studio PC — Título | jszip.min.js, segredos.js, pc-extras.js, pc-acoes.js |
| 606 | `client/public/ferramentas/cacabug/ferramentas/ai-studio/index.html` | `js/98-ai-studio.js` | tela | AI Studio PC — Título | jszip.min.js, segredos.js, pc-extras.js, pc-acoes.js |
| 607 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/css/app.css` | css/app.css | estilo | 23/11: SEM "ESTICAR IGUAL CHICLETE" — o Android estica a tela quando passa da ponta (e às  | — |
| 608 | `client/public/ferramentas/cacabug/ferramentas/meu-chat/index.html` | `js/98-meu-chat.js` | tela | Meu Chat | manifest.json, icon-192.png, app.css, 00-base.js |
| 609 | `client/public/ferramentas/cacabug/css/app.css` | css/app.css | estilo | Caça-Bug — aparência. Cores do Mini SK (escuro), letras legíveis no celular | — |
| 610 | `client/public/ferramentas/cacabug/index.html` | `js/98-cacabug.js` | tela | Caça-Bug | manifest.json, icon-192.png, app.css, 00-core.js |
| 611 | `client/public/ferramentas/calculadora-sentenca.html` | `js/98-calculadora-sentenca.js` | tela | Calculadora da Sentença — Memória de cálculo | — |
| 612 | `client/public/ferramentas/colador.html` | `js/98-colador.js` | tela | Colador de Links — 🔗 Colador de Links | manifest.json |
| 613 | `client/public/ferramentas/colecionador-receitas.html` | `js/98-colecionador-receitas.js` | tela | Colecionador de Receitas — 📜 Colecionador de Receitas | — |
| 614 | `client/public/ferramentas/colecionador.html` | `js/98-colecionador.js` | tela | Colecionador de Comandos | — |
| 615 | `client/public/ferramentas/comparador.html` | `js/98-comparador.js` | tela | Comparador de Versões — ⚖️ Comparador de Versões | — |
| 616 | `client/public/ferramentas/juntador.html` | `js/98-juntador.js` | tela | Juntador de Arquivos — 🧩 Juntador de Arquivos | — |
| 617 | `client/public/ferramentas/laboratorio-sk/ferramentas/backup-pc.html` | `js/98-backup-pc.js` | tela | Backup para o HD | — |
| 618 | `client/public/ferramentas/laboratorio-sk/ferramentas/banco-neon.html` | `js/98-banco-neon.js` | tela | Banco de Dados (Neon) — 🗄 Banco de Dados (Neon) v27/11 | — |
| 619 | `client/public/ferramentas/laboratorio-sk/ferramentas/chat-leve.html` | `js/98-chat-leve.js` | tela | Chat Leve — 💬 Chat Leve | — |
| 620 | `client/public/ferramentas/laboratorio-sk/ferramentas/colador-links.html` | `js/98-colador-links.js` | tela | Colador de Links — 🔗 Colador de Links | manifest.json |
| 621 | `client/public/ferramentas/laboratorio-sk/ferramentas/colecionador.html` | `js/98-colecionador.js` | tela | Colecionador de Comandos | — |
| 622 | `client/public/ferramentas/laboratorio-sk/ferramentas/comparador.html` | `js/98-comparador.js` | tela | Comparador de Versões — ⚖️ Comparador de Versões | — |
| 623 | `client/public/ferramentas/laboratorio-sk/ferramentas/desmontador-backup.html` | `js/98-desmontador-backup.js` | tela | Restaurador Universal — ♻️ Restaurador Universal v21/11-A | — |
| 624 | `client/public/ferramentas/laboratorio-sk/ferramentas/desmontador-codigo.html` | `js/98-desmontador-codigo.js` | tela | Laboratório: mudar e desmontar — 🧪 Laboratório: mudar e desmontar | ,  |
| 625 | `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/css/estilo.css` | css/app.css | estilo | — | — |
| 626 | `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/index.html` | `js/98-estudio-historias.js` | tela | Estúdio de Histórias | manifest.json, icone.svg, estilo.css, 00-base.js |
| 627 | `client/public/ferramentas/laboratorio-sk/ferramentas/faxina-projetos.html` | `js/98-faxina-projetos.js` | tela | Faxina de Projetos — 🧹 Faxina de Projetos | — |
| 628 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/arrumador.html` | `js/98-arrumador.js` | tela | Arrumador de Backups — 🗃 Arrumador de Backups | — |
| 629 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/colador.html` | `js/98-colador.js` | tela | Colador de Links — 🔗 Colador de Links | manifest.json |
| 630 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/dissecador.html` | `js/98-dissecador.js` | tela | 🔬 Dissecador de Código — 🔬 Dissecador de Código | jszip.min.js |
| 631 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/dividir-juntar.html` | `js/98-dividir-juntar.js` | tela | ✂️ Dividir e Juntar — ✂️ Dividir e 🧩 Juntar | jszip.min.js |
| 632 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/faxina.html` | `js/98-faxina.js` | tela | 🧹 Faxina de Repetidos — 🧹 Faxina de Repetidos | — |
| 633 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/iara-suite.html` | `js/98-iara-suite.js` | tela | Iara Suite — Code Editor · APK Builder · Site Extractor — Olá, Mundo! | jszip.min.js |
| 634 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/juntador.html` | `js/98-juntador.js` | tela | Juntador de Arquivos — 🧩 Juntador de Arquivos | — |
| 635 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/index.html` | `js/98-laboratorio2.js` | tela | 🔬 Laboratório 2 — 🔬 Laboratório 2 | jszip.min.js, pako.min.js, acorn.min.js, 00-casca.js |
| 636 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/mapeador.html` | `js/98-mapeador.js` | tela | 🗺 Mapeador de Projeto | jszip.min.js |
| 637 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/meu-projeto.html` | `js/98-meu-projeto.js` | tela | 🚀 Meu Projeto — 🚀 Meu Projeto | jszip.min.js, estilo.css, app.js |
| 638 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/montador.html` | `js/98-montador.js` | tela | Montador Universal — 🧩 Montador Universal | — |
| 639 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/numerador.html` | `js/98-numerador.js` | tela | Numerador de Códigos — 🔢 Numerador de Códigos | — |
| 640 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/picotador.html` | `js/98-picotador.js` | tela | Picotador de Memória e Backup — ✂️ Picotador de Memória e Backup | — |
| 641 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/preparador.html` | `js/98-preparador.js` | tela | Preparador Universal — 🧰 Preparador Universal | package.json |
| 642 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/projeto-lab.html` | `js/98-projeto-lab.js` | tela | Projeto Lab | — |
| 643 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/replicador.html` | `js/98-replicador.js` | tela | Replicador de Projeto | jszip.min.js |
| 644 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/css/app.css` | css/app.css | estilo | — | — |
| 645 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/css/extra.css` | css/app.css | estilo | Laboratório 31/10 — abas novas: 🤖 IA, 📒 Memória, 💻 Terminal, 🧰 Ferramentas | — |
| 646 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/css/antigo.css` | css/app.css | estilo | Visual das ferramentas que vieram do Laboratório antigo (Desmontar, Mapa, Prévia), ligado  | — |
| 647 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/index.html` | `js/98-laboratorio-projetos.js` | tela | Laboratório — 🔬 Laboratório | app.css, extra.css, antigo.css, jszip.min.js |
| 648 | `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio.html` | `js/98-laboratorio.js` | tela | Laboratório HTML — Advocacia Previdenciária | — |
| 649 | `client/public/ferramentas/laboratorio-sk/ferramentas/meu-caminho.html` | `js/98-meu-caminho.js` | tela | Meu Caminho | — |
| 650 | `client/public/ferramentas/laboratorio-sk/ferramentas/monta-projeto.html` | `js/98-monta-projeto.js` | tela | Monta Projeto — 🧩 Monta Projeto | — |
| 651 | `client/public/ferramentas/laboratorio-sk/ferramentas/montador-universal.html` | `js/98-montador-universal.js` | tela | Montador Universal — 🧩 Montador Universal | — |
| 652 | `client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/css/estilo.css` | css/app.css | estilo | — | — |
| 653 | `client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/index.html` | `js/98-navegador-sk.js` | tela | Navegador SK | manifest.json, icone.svg, estilo.css, 00-base.js |
| 654 | `client/public/ferramentas/laboratorio-sk/ferramentas/organizador-codigos.html` | `js/98-organizador-codigos.js` | tela | Organizador de Códigos — 🗂 Organizador de Códigos | — |
| 655 | `client/public/ferramentas/laboratorio-sk/ferramentas/raio-x-zip.html` | `js/98-raio-x-zip.js` | tela | Raio-X de ZIP — 🩻 Raio-X de ZIP | — |
| 656 | `client/public/ferramentas/laboratorio-sk/ferramentas/testador-apis.html` | `js/98-testador-apis.js` | tela | Testador de APIs — 🧪 Testador de APIs | x |
| 657 | `client/public/ferramentas/laboratorio-sk/ferramentas/testar-ia.html` | `js/98-testar-ia.js` | tela | Testar IA — 🧪 Testar IA | — |
| 658 | `client/public/ferramentas/laboratorio-sk/index.html` | `js/98-laboratorio-sk.js` | tela | Laboratório SK — 🔬 Laboratório SK | manifest.json |
| 659 | `client/public/ferramentas/laboratorio.html` | `js/98-laboratorio.js` | tela | Laboratório HTML — Advocacia Previdenciária | — |
| 660 | `client/public/ferramentas/meu-chat/css/app.css` | css/app.css | estilo | 23/11: SEM "ESTICAR IGUAL CHICLETE" — o Android estica a tela quando passa da ponta (e às  | — |
| 661 | `client/public/ferramentas/meu-chat/index.html` | `js/98-meu-chat.js` | tela | Meu Chat | manifest.json, icon-192.png, app.css, 00-base.js |
| 662 | `client/public/ferramentas/mini-juridico/ferramentas/banco-neon.html` | `js/98-banco-neon.js` | tela | Banco de Dados (Neon) — 🗄 Banco de Dados (Neon) v27/11 | — |
| 663 | `client/public/ferramentas/mini-juridico/ferramentas/calculadora-sentenca.html` | `js/98-calculadora-sentenca.js` | tela | Calculadora de Sentença — Modelo Geral (v25/11-A) — Auditoria Financeira — Calculadora de  | — |
| 664 | `client/public/ferramentas/mini-juridico/ferramentas/colador.html` | `js/98-colador.js` | tela | Colador de Links — 🔗 Colador de Links | manifest.json |
| 665 | `client/public/ferramentas/mini-juridico/ferramentas/comunicacoes.html` | `js/98-comunicacoes.js` | tela | Comunicações Processuais — ⚖️ Comunicações Processuais | — |
| 666 | `client/public/ferramentas/mini-juridico/ferramentas/conversor-indices.html` | `js/98-conversor-indices.js` | tela | Conversor de Índices — Conversor de índices | — |
| 667 | `client/public/ferramentas/mini-juridico/ferramentas/datajud.html` | `js/98-datajud.js` | tela | Processos e Jurisprudência (CNJ) — Processos e jurisprudência | — |
| 668 | `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/css/estilo.css` | css/app.css | estilo | — | — |
| 669 | `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/index.html` | `js/98-estudio-historias.js` | tela | Estúdio de Histórias | manifest.json, icone.svg, estilo.css, 00-base.js |
| 670 | `client/public/ferramentas/mini-juridico/ferramentas/extrator-juridico.html` | `js/98-extrator-juridico.js` | tela | Extrator Jurídico — Maikon Caldeira OAB/MG 183712 | — |
| 671 | `client/public/ferramentas/mini-juridico/ferramentas/extrator-regras.html` | `js/98-extrator-regras.js` | tela | Extrator de Regras — 🧩 Extrator de Regras | jszip.min.js |
| 672 | `client/public/ferramentas/mini-juridico/ferramentas/extrator.html` | `js/98-extrator.js` | tela | Extrator de Sites — 🛠️ Extrator de Sites | — |
| 673 | `client/public/ferramentas/mini-juridico/ferramentas/gerenciador-chaves.html` | `js/98-gerenciador-chaves.js` | tela | Gerenciador de Chaves — 🔑 Gerenciador de Chaves 27/11 | — |
| 674 | `client/public/ferramentas/mini-juridico/ferramentas/leitor-md.html` | `js/98-leitor-md.js` | tela | Leitor MD | jszip.min.js |
| 675 | `client/public/ferramentas/mini-juridico/ferramentas/limpador.html` | `js/98-limpador.js` | tela | Limpador de Processos — Limpador de Processos | — |
| 676 | `client/public/ferramentas/mini-juridico/ferramentas/montador-padroes.html` | `js/98-montador-padroes.js` | tela | Montador de Padrões — 🧩 Montador de Padrões | — |
| 677 | `client/public/ferramentas/mini-juridico/ferramentas/montador.html` | `js/98-montador.js` | tela | Montador Universal — 🧩 Montador Universal | — |
| 678 | `client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/css/estilo.css` | css/app.css | estilo | — | — |
| 679 | `client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/index.html` | `js/98-navegador-sk.js` | tela | Navegador SK | manifest.json, icone.svg, estilo.css, 00-base.js |
| 680 | `client/public/ferramentas/mini-juridico/ferramentas/perito.html` | `js/98-perito.js` | tela | Perito de Metadados — Perito de Metadados | — |
| 681 | `client/public/ferramentas/mini-juridico/ferramentas/testar-ia.html` | `js/98-testar-ia.js` | tela | Testar chave de IA — 🔌 Testar chave de IA | — |
| 682 | `client/public/ferramentas/mini-juridico/ferramentas/token-pdpj.html` | `js/98-token-pdpj.js` | tela | Consulta PDPJ — chave PEM e token — 🔐 Consulta PDPJ — chave PEM | — |
| 683 | `client/public/ferramentas/mini-juridico/ferramentas/transcrever.html` | `js/98-transcrever.js` | tela | Transcrever Áudio — 🎙 Transcrever Áudio | — |
| 684 | `client/public/ferramentas/mini-juridico/ferramentas/um-por-um.html` | `js/98-um-por-um.js` | tela | SK Um por Um | , main.jsx |
| 685 | `client/public/ferramentas/mini-juridico/css/app.css` | css/app.css | estilo | 23/11: SEM "ESTICAR IGUAL CHICLETE" — o Android estica a tela quando passa da ponta (e às  | — |
| 686 | `client/public/ferramentas/mini-juridico/index.html` | `js/98-mini-juridico.js` | tela | SK Jurídico HTML | manifest.json, icon-192.png, app.css, jszip.min.js |
| 687 | `client/public/ferramentas/mini-sk/ferramentas/banco-neon.html` | `js/98-banco-neon.js` | tela | Banco de Dados (Neon) — 🗄 Banco de Dados (Neon) v27/11 | — |
| 688 | `client/public/ferramentas/mini-sk/ferramentas/cloud/analisador-v2.html` | `js/98-analisador-v2.js` | tela | Analisador Local de Projetos — V2 — Analisador Local de Projetos — V2 | — |
| 689 | `client/public/ferramentas/mini-sk/ferramentas/cloud/analisador.html` | `js/98-analisador.js` | tela | Analisador de Projetos — 🔍 Analisador | — |
| 690 | `client/public/ferramentas/mini-sk/ferramentas/cloud/caca-sql.html` | `js/98-caca-sql.js` | tela | 🔍 Caça Esquema SQL — 🔍 Caça Esquema SQL | — |
| 691 | `client/public/ferramentas/mini-sk/ferramentas/cloud/cofre-config.html` | `js/98-cofre-config.js` | tela | ⚖️ Cofre de Configurações — 🔐 Cofre de Configurações | — |
| 692 | `client/public/ferramentas/mini-sk/ferramentas/cloud/colecionador-codigo.html` | `js/98-colecionador-codigo.js` | tela | Colecionador de Código — 📦 Colecionador de Código | — |
| 693 | `client/public/ferramentas/mini-sk/ferramentas/cloud/comandos-termux.html` | `js/98-comandos-termux.js` | tela | 📦 Banco de Comandos Termux — 📦 Banco de Comandos Termux | — |
| 694 | `client/public/ferramentas/mini-sk/ferramentas/cloud/conversor-imagem.html` | `js/98-conversor-imagem.js` | tela | Conversor de Imagem Econômico — 🖼️ Conversor de Imagem Econômico | — |
| 695 | `client/public/ferramentas/mini-sk/ferramentas/cloud/desmontador-backup.html` | `js/98-desmontador-backup.js` | tela | Restaurador Universal — ♻️ Restaurador Universal v21/11-A | — |
| 696 | `client/public/ferramentas/mini-sk/ferramentas/cloud/destravar-html.html` | `js/98-destravar-html.js` | tela | 🔓 Destravar HTML — 🔓 Destravar HTML | — |
| 697 | `client/public/ferramentas/mini-sk/ferramentas/cloud/detector-api.html` | `js/98-detector-api.js` | tela | Detector e Corretor de API — 🔍 Detector de Problemas de API | — |
| 698 | `client/public/ferramentas/mini-sk/ferramentas/cloud/divisor-html.html` | `js/98-divisor-html.js` | tela | Divisor de HTML — ✂️ Divisor de HTML Gigante | — |
| 699 | `client/public/ferramentas/mini-sk/ferramentas/cloud/juntador-plus.html` | `js/98-juntador-plus.js` | tela | Juntador de Projetos — Plus — 🔧 Juntador de Projetos — Plus | — |
| 700 | `client/public/ferramentas/mini-sk/ferramentas/cloud/juntador.html` | `js/98-juntador.js` | tela | Juntador de Projetos HTML — 🔧 Juntador de Projetos HTML | — |
| 701 | `client/public/ferramentas/mini-sk/ferramentas/cloud/leitor-universal.html` | `js/98-leitor-universal.js` | tela | 📂 Leitor Universal de Arquivos — Leitor Universal de Arquivos | — |
| 702 | `client/public/ferramentas/mini-sk/ferramentas/cloud/monica-guia.html` | `js/98-monica-guia.js` | tela | API Monica — Guia Visual — 🤖 API Monica — Guia Visual | — |
| 703 | `client/public/ferramentas/mini-sk/ferramentas/cloud/monica-passo.html` | `js/98-monica-passo.js` | tela | Guia Monica API - Passo a Passo — 🔑 Guia Monica API | — |
| 704 | `client/public/ferramentas/mini-sk/ferramentas/cloud/monta-projeto.html` | `js/98-monta-projeto.js` | tela | Monta Projeto — 🧩 Monta Projeto | — |
| 705 | `client/public/ferramentas/mini-sk/ferramentas/cloud/montador-modulos.html` | `js/98-montador-modulos.js` | tela | 🧩 Montador de Módulos — PWA Jurídico — 🧩 Montador de Módulos PWA JURÍDICO — MAIKON CALDE | — |
| 706 | `client/public/ferramentas/mini-sk/ferramentas/cloud/oficina-processo.html` | `js/98-oficina-processo.js` | tela | Oficina SK — 📂 ' + e(titulo(r, nome)) + ' | — |
| 707 | `client/public/ferramentas/mini-sk/ferramentas/cloud/procurar-substituir.html` | `js/98-procurar-substituir.js` | tela | Procurar e Substituir — 🔍 Procurar e Substituir | — |
| 708 | `client/public/ferramentas/mini-sk/ferramentas/cloud/raio-x-pasta.html` | `js/98-raio-x-pasta.js` | tela | Raio-X da Pasta — 🗂 Raio-X da Pasta | — |
| 709 | `client/public/ferramentas/mini-sk/ferramentas/cloud/receitas-prontas.html` | `js/98-receitas-prontas.js` | tela | Receitas Prontas — 📜 Receitas Prontas | — |
| 710 | `client/public/ferramentas/mini-sk/ferramentas/cloud/sem-chiclete.html` | `js/98-sem-chiclete.js` | tela | Sem Chiclete — tira o esticar sem travar — 🫧 Sem Chiclete | — |
| 711 | `client/public/ferramentas/mini-sk/ferramentas/cloud/tsx-para-html.html` | `js/98-tsx-para-html.js` | tela | TSX para HTML — ⚛️ TSX → HTML (teste) | — |
| 712 | `client/public/ferramentas/mini-sk/ferramentas/dissecador.html` | `js/98-dissecador.js` | tela | 🔬 Dissecador de Código — 🔬 Dissecador de Código | jszip.min.js |
| 713 | `client/public/ferramentas/mini-sk/ferramentas/dividir-juntar.html` | `js/98-dividir-juntar.js` | tela | ✂️ Dividir e Juntar — ✂️ Dividir e 🧩 Juntar | jszip.min.js |
| 714 | `client/public/ferramentas/mini-sk/ferramentas/laboratorio-visual.html` | `js/98-laboratorio-visual.js` | tela | 🎯 Tocar e mudar | — |
| 715 | `client/public/ferramentas/mini-sk/ferramentas/mapeador.html` | `js/98-mapeador.js` | tela | 🗺 Mapeador de Projeto | jszip.min.js |
| 716 | `client/public/ferramentas/mini-sk/ferramentas/meu-projeto.html` | `js/98-meu-projeto.js` | tela | 🚀 Meu Projeto — 🚀 Meu Projeto | jszip.min.js, estilo.css, app.js |
| 717 | `client/public/ferramentas/mini-sk/ferramentas/passo-a-passo-neon.html` | `js/98-passo-a-passo-neon.js` | tela | Passo a passo do Neon — 📖 Ligar um projeto ao Neon (passo a passo) | — |
| 718 | `client/public/ferramentas/mini-sk/css/app.css` | css/app.css | estilo | 23/11: SEM "ESTICAR IGUAL CHICLETE" — o Android estica a tela quando passa da ponta (e às  | — |
| 719 | `client/public/ferramentas/mini-sk/index.html` | `js/98-mini-sk.js` | tela | Mini SK | manifest.json, icon-192.png, app.css, 00c-ferr-dentro.js |
| 720 | `client/public/ferramentas/montador-universal.html` | `js/98-montador-universal.js` | tela | Montador Universal — 🧩 Montador Universal | — |
| 721 | `client/public/ferramentas/organizador.html` | `js/98-organizador.js` | tela | Organizador de Documentos — 📑 Organizador de Documentos | — |
| 722 | `client/public/ferramentas/um-por-um/css/app.css` | css/app.css | estilo | SK Um por Um 20/12-E — estilos (antes estavam dentro do HTML) | — |
| 723 | `client/public/ferramentas/um-por-um/index.html` | `js/98-um-por-um.js` | tela | SK Um por Um | app.css, jszip.min.js, 00-base.js, 10-projeto.js |
| 724 | `client/public/ferramentas/verificador-citacoes.html` | `js/98-verificador-citacoes.js` | tela | Verificador de Citações | — |
| 725 | `client/public/ollama.html` | `js/98-ollama.js` | tela | 🦙 Ollama — SK Jurídico — 🦙 Ollama — IA grátis no seu aparelho | plano-b.js |
| 726 | `client/src/components/chave-ajuda.tsx` | `js/98-chave-ajuda.js` | tela | ChaveAjuda, escolher, ver | chaves |
| 727 | `client/src/components/ollama-card.tsx` | `js/98-ollama-card.js` | tela | 🦙 Ollama — IA grátis no próprio computador (ou no Termux do celular), sem chave e sem int | button, card, use-toast |
| 728 | `client/src/components/pwa-install.tsx` | `js/98-pwa-install.js` | tela | PwaInstallBanner, handler, handleInstall, handleDismiss | button |
| 729 | `client/src/components/theme-provider.tsx` | `js/98-theme-provider.js` | tela | ThemeProvider, toggleTheme, useTheme | — |
| 730 | `client/src/components/theme-toggle.tsx` | `js/98-theme-toggle.js` | tela | ThemeToggle | button, theme-provider |
| 731 | `client/src/components/tiptap-editor.tsx` | `js/98-tiptap-editor.js` | tela | parseExtraStyles, TipTapEditor | utils, button, toggle, dropdown-menu |
| 732 | `client/src/components/ui/accordion.tsx` | `js/98-accordion.js` | tela | — | utils |
| 733 | `client/src/components/ui/alert-dialog.tsx` | `js/98-alert-dialog.js` | tela | AlertDialogHeader, AlertDialogFooter | utils, button |
| 734 | `client/src/components/ui/alert.tsx` | `js/98-alert.js` | tela | — | utils |
| 735 | `client/src/components/ui/aspect-ratio.tsx` | `js/98-aspect-ratio.js` | tela | — | — |
| 736 | `client/src/components/ui/avatar.tsx` | `js/98-avatar.js` | tela | — | utils |
| 737 | `client/src/components/ui/badge.tsx` | `js/98-badge.js` | tela | Badge | utils |
| 738 | `client/src/components/ui/breadcrumb.tsx` | `js/98-breadcrumb.js` | tela | BreadcrumbSeparator, BreadcrumbEllipsis | utils |
| 739 | `client/src/components/ui/button-group.tsx` | `js/98-button-group.js` | tela | ButtonGroup, ButtonGroupText, ButtonGroupSeparator | utils, separator |
| 740 | `client/src/components/ui/button.tsx` | `js/98-button.js` | tela | — | utils |
| 741 | `client/src/components/ui/calendar.tsx` | `js/98-calendar.js` | tela | Calendar, CalendarDayButton | utils, button |
| 742 | `client/src/components/ui/card.tsx` | `js/98-card.js` | tela | — | utils |
| 743 | `client/src/components/ui/carousel.tsx` | `js/98-carousel.js` | tela | useCarousel | utils, button |
| 744 | `client/src/components/ui/chart.tsx` | `js/98-chart.js` | tela | useChart, ChartStyle, getPayloadConfigFromPayload | utils |
| 745 | `client/src/components/ui/checkbox.tsx` | `js/98-checkbox.js` | tela | — | utils |
| 746 | `client/src/components/ui/collapsible.tsx` | `js/98-collapsible.js` | tela | — | — |
| 747 | `client/src/components/ui/command.tsx` | `js/98-command.js` | tela | CommandDialog, CommandShortcut | utils, dialog |
| 748 | `client/src/components/ui/context-menu.tsx` | `js/98-context-menu.js` | tela | ContextMenuShortcut | utils |
| 749 | `client/src/components/ui/dialog.tsx` | `js/98-dialog.js` | tela | DialogHeader, DialogFooter | utils |
| 750 | `client/src/components/ui/drawer.tsx` | `js/98-drawer.js` | tela | Drawer, DrawerHeader, DrawerFooter | utils |
| 751 | `client/src/components/ui/dropdown-menu.tsx` | `js/98-dropdown-menu.js` | tela | DropdownMenuShortcut | utils |
| 752 | `client/src/components/ui/empty.tsx` | `js/98-empty.js` | tela | Empty, EmptyHeader, EmptyMedia, EmptyTitle | utils |
| 753 | `client/src/components/ui/field.tsx` | `js/98-field.js` | tela | FieldSet, FieldLegend, FieldGroup, Field | utils, label, separator |
| 754 | `client/src/components/ui/form.tsx` | `js/98-form.js` | tela | useFormField | utils, label |
| 755 | `client/src/components/ui/hover-card.tsx` | `js/98-hover-card.js` | tela | — | utils |
| 756 | `client/src/components/ui/input-group.tsx` | `js/98-input-group.js` | tela | InputGroup, InputGroupAddon, InputGroupButton, InputGroupText | utils, button, input, textarea |
| 757 | `client/src/components/ui/input-otp.tsx` | `js/98-input-otp.js` | tela | — | utils |
| 758 | `client/src/components/ui/input.tsx` | `js/98-input.js` | tela | — | utils |
| 759 | `client/src/components/ui/item.tsx` | `js/98-item.js` | tela | ItemGroup, ItemSeparator, Item, ItemMedia | utils, separator |
| 760 | `client/src/components/ui/kbd.tsx` | `js/98-kbd.js` | tela | Kbd, KbdGroup | utils |
| 761 | `client/src/components/ui/label.tsx` | `js/98-label.js` | tela | — | utils |
| 762 | `client/src/components/ui/menubar.tsx` | `js/98-menubar.js` | tela | MenubarMenu, MenubarGroup, MenubarPortal, MenubarRadioGroup | utils |
| 763 | `client/src/components/ui/navigation-menu.tsx` | `js/98-navigation-menu.js` | tela | — | utils |
| 764 | `client/src/components/ui/pagination.tsx` | `js/98-pagination.js` | tela | Pagination, PaginationLink, PaginationPrevious, PaginationNext | utils, button |
| 765 | `client/src/components/ui/popover.tsx` | `js/98-popover.js` | tela | — | utils |
| 766 | `client/src/components/ui/progress.tsx` | `js/98-progress.js` | tela | — | utils |
| 767 | `client/src/components/ui/radio-group.tsx` | `js/98-radio-group.js` | tela | — | utils |
| 768 | `client/src/components/ui/resizable.tsx` | `js/98-resizable.js` | tela | ResizablePanelGroup, ResizableHandle | utils |
| 769 | `client/src/components/ui/scroll-area.tsx` | `js/98-scroll-area.js` | tela | — | utils |
| 770 | `client/src/components/ui/select.tsx` | `js/98-select.js` | tela | — | utils |
| 771 | `client/src/components/ui/separator.tsx` | `js/98-separator.js` | tela | — | utils |
| 772 | `client/src/components/ui/sheet.tsx` | `js/98-sheet.js` | tela | SheetHeader, SheetFooter | utils |
| 773 | `client/src/components/ui/sidebar.tsx` | `js/98-sidebar.js` | tela | useSidebar, SidebarProvider, handleKeyDown, Sidebar | use-mobile, utils, button, input |
| 774 | `client/src/components/ui/skeleton.tsx` | `js/98-skeleton.js` | tela | Skeleton | utils |
| 775 | `client/src/components/ui/slider.tsx` | `js/98-slider.js` | tela | — | utils |
| 776 | `client/src/components/ui/sonner.tsx` | `js/98-sonner.js` | tela | Toaster | — |
| 777 | `client/src/components/ui/spinner.tsx` | `js/98-spinner.js` | tela | Spinner | utils |
| 778 | `client/src/components/ui/switch.tsx` | `js/98-switch.js` | tela | — | utils |
| 779 | `client/src/components/ui/table.tsx` | `js/98-table.js` | tela | — | utils |
| 780 | `client/src/components/ui/tabs.tsx` | `js/98-tabs.js` | tela | — | utils |
| 781 | `client/src/components/ui/textarea.tsx` | `js/98-textarea.js` | tela | — | utils |
| 782 | `client/src/components/ui/toast.tsx` | `js/98-toast.js` | tela | — | utils |
| 783 | `client/src/components/ui/toaster.tsx` | `js/98-toaster.js` | tela | Toaster | use-toast, toast |
| 784 | `client/src/components/ui/toggle-group.tsx` | `js/98-toggle-group.js` | tela | — | utils, toggle |
| 785 | `client/src/components/ui/toggle.tsx` | `js/98-toggle.js` | tela | — | utils |
| 786 | `client/src/components/ui/tooltip.tsx` | `js/98-tooltip.js` | tela | — | utils |
| 787 | `client/src/pages/admin.tsx` | `js/98-admin.js` | tela | AdminPage, loadAll, loadEnv, handleSetEnv | button, input, label, badge |
| 788 | `client/src/pages/assinatura.tsx` | `js/98-assinatura.js` | tela | AssinaturaPage, handleGerarHash, handleAutorizarBirdId, handleAssinarBirdId | button, input, label, card |
| 789 | `client/src/pages/auditoria-financeira.tsx` | `js/98-auditoria-financeira.js` | tela | AuditoriaFinanceira | button |
| 790 | `client/src/pages/codigo.tsx` | `js/98-codigo.js` | tela | detectProvider, CodeBlock, doCopy, RenderText | button, textarea, input, label |
| 791 | `client/src/pages/colaborativo.tsx` | `js/98-colaborativo.js` | tela | SK Jurídico v1.6.0 — Modo Colaborativo Múltiplos advogados editam o mesmo documento em tem | button, input, badge, card |
| 792 | `client/src/pages/comparador-juridico.tsx` | `js/98-comparador-juridico.js` | tela | ComparadorJuridico | button |
| 793 | `client/src/pages/comunicacoes-cnj.tsx` | `js/98-comunicacoes-cnj.js` | tela | parseItem, ComunicacoesCnj, buscar, toggleExpand | button, input, card, badge |
| 794 | `client/src/pages/configuracoes.tsx` | `js/98-configuracoes.js` | tela | Configuracoes, toggleShow, setField, handleSave | button, input, label, badge |
| 795 | `client/src/pages/consulta-corporativo.tsx` | `js/98-consulta-corporativo.js` | tela | ConsultaCorporativo, formatCpf, searchAdvogado, searchMagistrados | button, input, card, select |
| 796 | `client/src/pages/consulta-pdpj.tsx` | `js/98-consulta-pdpj.js` | tela | ConsultaPdpj, formatCpf, baseBody, testConnection | button, input, card, badge |
| 797 | `client/src/pages/consulta-processual.tsx` | `js/98-consulta-processual.js` | tela | formatDate, formatDateShort, formatProcessoNumber, ConsultaProcessual | button, input, card, select |
| 798 | `client/src/pages/ementas.tsx` | `js/98-ementas.js` | tela | Ementas, openNew, openEdit, handleSubmit | button, input, textarea, label |
| 799 | `client/src/pages/escritorio.tsx` | `js/98-escritorio.js` | tela | EscritorioPage, authHeaders, checkAuth, loadPerfil | button, input, label, card |
| 800 | `client/src/pages/ferramentas.tsx` | `js/98-ferramentas.js` | tela | base, Topo, FerramentasLista, FerramentaAberta | button |
| 801 | `client/src/pages/filtrador.tsx` | `js/98-filtrador.js` | tela | saveLS, loadLS, cleanMarkdownNoise, splitParagraphs | button, textarea, input, label |
| 802 | `client/src/pages/historico.tsx` | `js/98-historico.js` | tela | Historico, formatDate | button, input, badge, card |
| 803 | `client/src/pages/jurisprudencia.tsx` | `js/98-jurisprudencia.js` | tela | Jurisprudencia, updateFormat, handler, resetPromptTplForm | tiptap-editor, button, input, textarea |
| 804 | `client/src/pages/legal-assistant.tsx` | `js/98-legal-assistant.js` | tela | LegalAssistant, updateFormat, handler, iniciarDitado | chave-ajuda, chaves, tiptap-editor, button |
| 805 | `client/src/pages/login.tsx` | `js/98-login.js` | tela | LoginPage, handleSubmit | card, button, input, use-toast |
| 806 | `client/src/pages/not-found.tsx` | `js/98-not-found.js` | tela | NotFound | card, button |
| 807 | `client/src/pages/painel-processos.tsx` | `js/98-painel-processos.js` | tela | formatProcessoNumber, formatDate, formatDateTime, detectTribunal | button, input, card, badge |
| 808 | `client/src/pages/pje.tsx` | `js/98-pje.js` | tela | PjePage, handleBuscarNumero, handleBuscarPartes, handleCarregarMovimentos | button, input, label, card |
| 809 | `client/src/pages/playground.tsx` | `js/98-playground.js` | tela | lerLocais, gravarLocais, ehLocal, App | button, tabs, input, use-toast |
| 810 | `client/src/pages/prazos.tsx` | `js/98-prazos.js` | tela | diasRestantes, formatDate, PrazosPage, load | button, input, label, card |
| 811 | `client/src/pages/previdenciario.tsx` | `js/98-previdenciario.js` | tela | naturezaLabel, naturezaBadge, parseValorBR, fmtBR | use-toast, button, badge, theme-toggle |
| 812 | `client/src/pages/robo-djen.tsx` | `js/98-robo-djen.js` | tela | RoboDjenPage, gerarToken, copiarToken, buscarOAB | button, input, card, badge |
| 813 | `client/src/pages/status.tsx` | `js/98-status.js` | tela | StatusBadge, ConfigBadge, StatusPage, load | button, card, badge |
| 814 | `client/src/pages/templates-juridicos.tsx` | `js/98-templates-juridicos.js` | tela | TemplatesJuridicosPage, selecionarTemplate, copiarTemplate, usarNoEditor | button, input, badge, card |
| 815 | `client/src/pages/token-generator.tsx` | `js/98-token-generator.js` | tela | TokenGenerator, formatCpf, generateToken, copyToClipboard | button, input, card, badge |
| 816 | `client/src/pages/tramitacao.tsx` | `js/98-tramitacao.js` | tela | fmt, fmtPhone, TramitacaoPage, handleTestConnection | button, input, card, badge |
| 817 | `index.html` | `js/98-inicio.js` | tela | SK-Juridico-1-7-6-22-12-C-destravado — SK-Juridico-1-7-6-22-12-C-destravado | manifest.json, favicon.ico, icon.svg, apple-touch-icon.png |
| 818 | `client/src/index.css` | css/app.css | estilo | — | — |

## 4. Montar passo a passo (cada bloco é um pedido pronto: 📋 Copiar → colar na IA)

### Passo 0 — combinar as regras com a IA

```text
Vamos recriar o app "SK Jurídico — Assistente IA" como HTML MODULAR, que abre pelo index.html, sem servidor e sem nada da Replit.
Regras: (1) index.html chama os arquivos js/ na ordem, antes do </body>; (2) js/00-core.js cria window.APP com APP.registrar(modulo), APP.guardar(chave, valor) em IndexedDB/localStorage e APP.avisar(texto); (3) cada arquivo js/NN-nome.js cuida de UM assunto, começa com (function (APP) { e termina com })(window.APP); (4) js/99-app.js vem por último e monta a tela com os módulos registrados; (5) textos em português do Brasil.
Vou pedir UM arquivo por vez. Responda só com o arquivo completo, sem cortar nada. Primeiro: crie index.html, css/app.css e js/00-core.js.
```

### Passo 1 — `js/10-schema.js` (era `shared/schema.ts`, 254 linhas)

```text
Crie js/10-schema.js. Ele é uma parte de dados do app.
O original usava as bibliotecas drizzle-orm, drizzle-zod, zod: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 2 — `js/15-db.js` (era `shared/db.ts`, 19 linhas)

```text
Crie js/15-db.js. Ele é uma parte de dados do app.
Ele usa o que já foi criado em: js/10-schema.js (pelo APP).
O original usava as bibliotecas drizzle-orm, pg: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 3 — `js/20-build-server.js` (era `build-server.mjs`, 132 linhas)

```text
Crie js/20-build-server.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: buildAll.
O original usava as bibliotecas node:module, node:path, node:url, esbuild, esbuild-plugin-pino, node:fs: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 4 — `js/25-capacitor-config.js` (era `capacitor.config.ts`, 90 linhas)

```text
Crie js/25-capacitor-config.js. Ele é uma parte de logica do app.
O original usava as bibliotecas @capacitor/cli: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 5 — `js/30-cacador-erros.js` (era `client/public/cacador-erros.js`, 142 linhas)

```text
Crie js/30-cacador-erros.js. Ele faz: 🐞 CAÇADOR DE ERROS — só observa, não muda nada no Jurídico. Anota sozinho: - erros da página (vermelhos do console, falhas no código) - chamadas ao servidor que deram errado (/api…): o endereço, o código.
No app original ele tinha estas funções/partes: esconder, texto, anotar, explicar, buscarServidor, css, atualizarBotao, relatorio, esc, desenhar, montar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 6 — `js/35-ais-tudo.js` (era `client/public/ferramentas/ai-studio/js/ais-tudo.js`, 119 linhas)

```text
Crie js/35-ais-tudo.js. Ele faz: AI Studio — ais-tudo.js (08/12-L) 🌓 Claro/escuro com um toque (só os temas simples). 🧰 Kits na barra do ⌨️ terminal: 🌐 Servir · 🔗 Juntar · ✂️ Dividir · 🗣 Voz · 🦙 Ollama · 🧹 Faxina · 🚀 Forçar abrir · 👁 portas (celular: Termux; computador: o terminal do programa).
No app original ele tinha estas funções/partes: $id, toast, pausa, PCX, NO_PC, lerTema, aplicarTema, botaoTema, escolher, projeto, b64, ponte, mandar, garantir, arquivo, mandarProjeto, ver, kitsNoTerminal.
Ele chamava estes endereços: http://127.0.0.1:. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 7 — `js/40-baixar-seguro.js` (era `client/public/ferramentas/ai-studio/js/baixar-seguro.js`, 29 linhas)

```text
Crie js/40-baixar-seguro.js. Ele faz: AI Studio — baixar-seguro.js (11/12-A): todo "baixar" do app passa por aqui. No celular aparece: ⬇ Baixar  ou  📤 Enviar/Salvar (Drive, WhatsApp, Arquivos) — o que funcionar no seu aparelho.
No app original ele tinha estas funções/partes: fim.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 8 — `js/45-conversa-celular.js` (era `client/public/ferramentas/ai-studio/js/conversa-celular.js`, 86 linhas)

```text
Crie js/45-conversa-celular.js. Ele faz: AI Studio — conversa-celular.js · 🗨 CONVERSA MAIS FÁCIL NO CELULAR (05/12) 1) Código/arquivo GRANDE na resposta chega FECHADO (um "módulo"): 📄 nome · N linhas · ▸ Abrir · 📋 Copiar · 💾 Baixar · ↗ Editor. 2) Mensagem sua muito comprida (arquivo colado) aparece encurtada: ▾ Ver tudo.
No app original ele tinha estas funções/partes: nomeDo, embrulhar, encurtar, botao, comecar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 9 — `js/50-economico.js` (era `client/public/ferramentas/ai-studio/js/economico.js`, 76 linhas)

```text
Crie js/50-economico.js. Ele faz: 💰 Modo econômico — AI Studio (04/12) O que mais gastava crédito: mandar até 32 mil tokens de conversa antiga em CADA mensagem, 6 lembranças do cérebro e um resumo automático (que é mais uma chamada paga). Agora (uma vez só, sem mexer nas suas chaves): até 12 mil tokens por mensagem, 3 lembranças,.
No app original ele tinha estas funções/partes: limpo, aplicar, esc, tok, mostrar, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 10 — `js/55-editor-projeto.js` (era `client/public/ferramentas/ai-studio/js/editor-projeto.js`, 183 linhas)

```text
Crie js/55-editor-projeto.js. Ele faz: 💻 Editor ↔ Projeto ↔ Terminal — AI Studio (04/12) O 💻 Editor agora trabalha com PROJETO, não só com um arquivo: • 📦 Projeto: traz um zip, vários arquivos, uma pasta ou o projeto do Caça-Bug — CADA ARQUIVO VIRA UMA ABA com o caminho certo (css/estilo.css, js/app.js…), sem embolar. Projeto grande abre o 📑 índice para escolher.
No app original ele tinha estas funções/partes: toast, _pausa, _aviso, _grande, langDe, tirarPastaDeFora, lerArquivos, doCacaBug, carregarNoEditor, projetoDasAbas, rodar, baixarZip, noTerminal, trazerDoPC, indice, escolherFonte, temCB, lidar.
Ele chamava estes endereços: http://127.0.0.1:. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 11 — `js/60-ferramentas-extras.js` (era `client/public/ferramentas/ai-studio/js/ferramentas-extras.js`, 30 linhas)

```text
Crie js/60-ferramentas-extras.js. Ele faz: AI Studio — ferramentas-extras.js (10/12-G): as ferramentas soltas agora vêm DENTRO do app. Abrem numa aba própria (tela cheia), sem janelinha.
No app original ele tinha estas funções/partes: aviso, salvarMont, carregarZip, fechaChave, pedacos, add, pintarProj, verArquivo, etiqueta, sugerido, levar, pintarMont, editar, baixar, esc, norm, achar, resolver.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 12 — `js/65-github-projeto.js` (era `client/public/ferramentas/ai-studio/js/github-projeto.js`, 132 linhas)

```text
Crie js/65-github-projeto.js. Ele faz: AI Studio — github-projeto.js (10/12): 🐙 PROJETO DO GITHUB, igual ao ☁️ do Meu Chat. • 📦 Projeto → 🐙 Do GitHub: aparece a lista dos seus repositórios (os 100 mais recentes); toca num → cada arquivo vira uma ABA (o projeto fica separado em partes, do jeito que está no repositório). Nada fica guardado no aparelho além das abas. • ▶ Rodar (já existe) abre na tela ou manda para o PC/Termux.
No app original ele tinha estas funções/partes: esc, token, janela, pedirToken, abrir, pintar, arvoreDe, blob, baixarArq, tam, menuRepo, trazer, mandar, b64, botao, titulo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 13 — `js/70-juridico-motor.js` (era `client/public/ferramentas/ai-studio/js/juridico-motor.js`, 179 linhas)

```text
Crie js/70-juridico-motor.js. Ele faz: AI Studio — juridico-motor.js (gerado da Oficina SK; + regras regex): o motor do processo da Oficina SK (ler PDF/Word + separar peças, limpar, datar, ordenar). Mesmo código da Oficina, com um "OF" mínimo.
No app original ele tinha estas funções/partes: lerPdf, lerDocx, dataBr, escRe, trecho, organizar, limpar, titulo, paraIA, textoLimpo, paginaHtml.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 14 — `js/75-kits-terminal.js` (era `client/public/ferramentas/ai-studio/js/kits-terminal.js`, 3 linhas)

```text
Crie js/75-kits-terminal.js. Ele faz: Kits do terminal (Meu Chat): voz, servir, juntar, dividir, faxina — embutidos.
No app original ele tinha estas funções/partes: _listar, _falar, Voz, _cabecalhos, do_OPTIONS, _json, _pedido, do_GET, do_POST, _tratar, log_message, achar_site, porta_da_pasta, abrir_janela, main, Pagina, __init__, send_head.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 15 — `js/80-md-vivo.js` (era `client/public/ferramentas/ai-studio/js/md-vivo.js`, 45 linhas)

```text
Crie js/80-md-vivo.js. Ele faz: 📑 MD VIVO — AI Studio (17/12): o .md aparece arrumado (igual o Mini SK) e os blocos de comando ganham ⌨️ Terminal: aperta e vai para o terminal (PC ou Termux); Python roda mesmo sem terminal.
No app original ele tinha estas funções/partes: ESC, mdHtml, inl, fechar, terminal, toast.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 16 — `js/85-modo-juridico.js` (era `client/public/ferramentas/ai-studio/js/modo-juridico.js`, 277 linhas)

```text
Crie js/85-modo-juridico.js. Ele faz: AI Studio — modo-juridico.js (13/12-A) · ⚖️ MODO JURÍDICO O mesmo jeito do AI Studio (importar → rodar → IA), só que para PROCESSO: 📥 Entrada  — PDF (um ou vários), Word, .txt, imagens, .zip, ou do 🐙 repositório. Páginas que são FOTO: 📷 OCR (lê a imagem) aqui mesmo.
No app original ele tinha estas funções/partes: $id, toast, pausa, pdf, lerArquivo, semTexto, ocrPaginas, tokenGH, doRepositorio, temT, noPC, ehCel, ondeT, ligadoT, esperar, ligarT, PASTA, gravarNoTerminal.
Ele chamava estes endereços: https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 17 — `js/90-montar-app.js` (era `client/public/ferramentas/ai-studio/js/montar-app.js`, 57 linhas)

```text
Crie js/90-montar-app.js. Ele faz: AI Studio — montar-app.js (21/12-X) · 🧱 MONTAR APP: o jeito fácil de usar a receita "Montar modular". 1) jogue os códigos (HTML, JS, zip) e um print, se quiser · 2) escreva o que o app tem que fazer · 3) ▶ Montar. A receita roda no terminal: faz o PLANO com o DESENHO, depois um módulo por vez, com a cara do Caça-Bug (nome em cima, barra de abas embaixo, 📂 importar projeto que chega em todos os módulos).
No app original ele tinha estas funções/partes: $id, esc, aviso, painel, lista, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 18 — `js/91-pacotes.js` (era `client/public/ferramentas/ai-studio/js/pacotes.js`, 110 linhas)

```text
Crie js/91-pacotes.js. Ele faz: AI Studio — pacotes.js (05/12) 📚 PACOTES DE INSTRUÇÃO que você LIGA quando quer (desligados = não vai nada, não gasta): 🖥 Terminal — a IA já sabe escrever os comandos do jeito que o app roda (Windows no PC, Termux no celular). 📦 Montar projeto — a IA separa o projeto em arquivos, cada um com o nome, pronto para 🧩 Juntar e ▶ Rodar.
No app original ele tinha estas funções/partes: ler, gravar, noPC, tok, toast, textoLigado, painel, pintar, chip, chipSaldo, pausa, garantirTerminal, rodar, salvar, botoes.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 19 — `js/92-partes-juntar.js` (era `client/public/ferramentas/ai-studio/js/partes-juntar.js`, 108 linhas)

```text
Crie js/92-partes-juntar.js. Ele faz: AI Studio — partes-juntar.js · ✂️ DIVIDIR e 🧩 JUNTAR, DENTRO do chat (06/12) Substitui a 🧰 Ferramentas (que abria páginas HTML separadas e ficava branca). Tudo aqui é JS do próprio AI Studio — abre em qualquer lugar. ✂️ Dividir: texto/arquivo grande → partes do tamanho que você escolhe →.
No app original ele tinha estas funções/partes: toast, esc, lerTam, gravarTam, dividir, pCaixa, baixar, copiar, abrir, pintar, digitou, mudou, clique, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 20 — `js/93-pc-acoes.js` (era `client/public/ferramentas/ai-studio/js/pc-acoes.js`, 116 linhas)

```text
Crie js/93-pc-acoes.js. Ele faz: AI Studio — pc-acoes.js (01/12) ⚡ AÇÕES NO TERMINAL, num toque — o "terminal completo" do Laboratório, dentro do AI Studio: 📱 Celular (Termux): 🧰 Verificar e instalar · 🦙 Ligar Ollama · 🦙 Modelos · 🗣 Voz Francisco · 🧹 Faxina do celular · 📦 Kits 💻 PC: 🧰 Verificar e instalar · 🦙 Ligar Ollama · 🦙 Modelos · 🩺 Saúde do PC · 🧹 Limpar temporários / cache do npm · 📦 Kits.
No app original ele tinha estas funções/partes: $id, toast, pausa, ligado, mandar, escrever, b64, kit, escreverArquivo, precisaLigado, barra.
Ele chamava estes endereços: kits/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 21 — `js/94-pc-extras.js` (era `client/public/ferramentas/ai-studio/js/pc-extras.js`, 389 linhas)

```text
Crie js/94-pc-extras.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: $id, tokenTerm, virouPC, acharTerminalPC, fim, sondar, esc, lerPref, gravarPref, toast, decodificar, fotoEmTexto, carregarTesseract, ocr, registrar, tabelaDesempenho, vozNatural, limparTexto.
Ele chamava estes endereços: http://127.0.0.1:7790/falar. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 22 — `js/95-ponte-pai.js` (era `client/public/ferramentas/ai-studio/js/ponte-pai.js`, 28 linhas)

```text
Crie js/95-ponte-pai.js. Ele faz: 🔗 Ponte com quem abriu o AI Studio (Caça-Bug, jurídico…) — 04/12 Fala a mesma "língua" do Meu Chat: avisa {labChatPronto:true} quando abre e recebe {labMsg:{texto, juntar}} para pôr o texto na caixa. Também recebe {aisTexto:'...'}.
No app original ele tinha estas funções/partes: colar, avisar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 23 — `js/96-previa-viva.js` (era `client/public/ferramentas/ai-studio/js/previa-viva.js`, 128 linhas)

```text
Crie js/96-previa-viva.js. Ele faz: AI Studio — previa-viva.js (11/12-A) · 👁 PRÉVIA QUE RODA PROJETO MODULAR Pega TODOS os arquivos do projeto e monta UMA página que roda sozinha: - CSS (com imagens/fontes de dentro), scripts normais, na ordem do index; - módulos (import/export) que chamam outros módulos — inclusive .ts/.tsx/.jsx;.
No app original ele tinha estas funções/partes: ext, b64, carregarBabel, montar, dirDe, norm, achar, resolver, dataUri, cssCom, modulo, visita, aviso, bin.
Ele chamava estes endereços: dados/x.json. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 24 — `js/97-receitas-guardar.js` (era `client/public/ferramentas/ai-studio/js/receitas-guardar.js`, 128 linhas)

```text
Crie js/97-receitas-guardar.js. Ele faz: 💾 GUARDAR E PUXAR AS RECEITAS — igual no AI Studio, no Caça-Bug, no Mini SK e no Jurídico (15/12) ☁️ Nuvem: um arquivo só (receitas/minhas-receitas.json) no SEU repositório PRIVADO do GitHub (sk-dados), o mesmo do "☁️ Repositório" dos apps. Qualquer app puxa as mesmas receitas. Mandar e puxar SOMAM: nada some. 📋 Copiar · 📤 Compartilhar · ⬇ Baixar: para quando o celular não deixa baixar.
No app original ele tinha estas funções/partes: cfg, salvarCfg, temToken, esc, enc, dec, limpo, juntar, base, lerNuvem, mandarNuvem, auto, copiarTexto, copiarVelho, baixar, compartilhar, painel, nomeArq.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 25 — `js/98-receitas-leitor.js` (era `client/public/ferramentas/ai-studio/js/receitas-leitor.js`, 113 linhas)

```text
Crie js/98-receitas-leitor.js. Ele faz: receitas-leitor.js (13/12-A) · 📜 lê receita de QUALQUER jeito que a IA mandar Aceita: o .json do AI Studio · JSON "torto" da Monica/Claude (com ```json, comentários, vírgula sobrando, aspas curvas, {"receitas":[…]}, "script"/ "codigo"/"content" no lugar de "code") · texto com vários ```python ··· ```.
No app original ele tinha estas funções/partes: tipo, nomeDe, consertaJSON, deObjeto, deJSON, anda, deBlocos, ler, limpo, juntar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 26 — `js/98-receitas-prontas.js` (era `client/public/ferramentas/ai-studio/js/receitas-prontas.js`, 15 linhas)

```text
Crie js/98-receitas-prontas.js. Ele faz: AI Studio — receitas-prontas.js (13/12): as receitas que já vêm dentro.
No app original ele tinha estas funções/partes: escolher, abrir_pasta, garantir, limpar, trecho, data_br, pedir_chave, http, escolher_modelo, perguntar_ia, pegar_projeto, linha_de, padrao, existe, sec, roda.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 27 — `js/98-receitas.js` (era `client/public/ferramentas/ai-studio/js/receitas.js`, 431 linhas)

```text
Crie js/98-receitas.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: $id, toast, esc, pausa, ler, gravar, tipoDe, ehJsDePagina, nomeDe, noPC, temTerminal, ehCel, ligado, ligarTerminal, precisa, linhaInstalar, comandoDe, caixaSaida.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 28 — `js/98-repo-ais.js` (era `client/public/ferramentas/ai-studio/js/repo-ais.js`, 26 linhas)

```text
Crie js/98-repo-ais.js. Ele faz: AI Studio — repo-ais.js (05/12): ☁️ o repositório do GitHub como banco (SK_REPO). ⬆ manda o backup (conversas, memória, abas de código, ajustes — SEM as chaves); 📋 mostra só a lista; ⬇ traz o que você escolher e junta aqui.
No app original ele tinha estas funções/partes: dia.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 29 — `js/98-rodar-projeto.js` (era `client/public/ferramentas/ai-studio/js/rodar-projeto.js`, 261 linhas)

```text
Crie js/98-rodar-projeto.js. Ele faz: ▶ Rodar meu projeto · 🧩 Juntar num HTML — AI Studio (04/12) Um lugar só para jogar o código MODULAR (um .zip, vários arquivos ou uma pasta) e: • ▶ SERVIR (abrir rodando, como na Replit): - no PC: os arquivos vão para C:\Mini-SK\NOME e abrem pelo próprio programa (não precisa de Python);.
No app original ele tinha estas funções/partes: toast, pausa, termuxLigado, _pausa, _aviso, _grande, nomeProj, esc, b64u8, ler, cacaBug, doCacaBug, juntar, achar, dataUri, cssCom, servirPC, servirTermux.
O original usava as bibliotecas react, react-dom: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: kits/servir.py. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 30 — `js/98-saldo-comum.js` (era `client/public/ferramentas/ai-studio/js/saldo-comum.js`, 98 linhas)

```text
Crie js/98-saldo-comum.js. Ele faz: 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você coloca QUANTO DE CRÉDITO pôs em cada IA (ex.: US$ 5 no Claude). - A cada resposta: quanto custou (pelos tokens que a própria IA informa) e QUANTO AINDA RESTA. - 🔄 "Buscar preços de hoje": pega a tabela pública do OpenRouter (sem chave). Se não der, usa a tabela daqui.
No app original ele tinha estas funções/partes: ler, gravar, prov, norm, dolar, geminiPago, preco, registrar, fmt, reais, fmtR, restante, linha, atualizarPrecos, esc, painel, pintar.
Ele chamava estes endereços: https://openrouter.ai/api/v1/models. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 31 — `js/98-sk-repo.js` (era `client/public/ferramentas/ai-studio/js/sk-repo.js`, 90 linhas)

```text
Crie js/98-sk-repo.js. Ele faz: ☁️ REPOSITÓRIO COMO BANCO — comum aos apps (05/12) Igual ao da Replit: você põe o token do GitHub UMA vez, e: • ⬆ Mandar: guarda uma cópia (backup ou projeto) num repositório PRIVADO seu (sk-dados), numa pasta por app; • 📋 A lista: aparece só o NOME, o tamanho — nada é baixado, nada fica guardado no aparelho;.
No app original ele tinha estas funções/partes: ler, gravar, esc, tam, repoPronto, b64, mandar, listar, trazer, apagar, instalar, painel, pintar, msg, lista.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 32 — `js/98-tela-compacta.js` (era `client/public/ferramentas/ai-studio/js/tela-compacta.js`, 26 linhas)

```text
Crie js/98-tela-compacta.js. Ele faz: AI Studio — tela-compacta.js (06/12-J) Mais espaço para ver a conversa no celular: - a linha de opções (🌐 Web · 🔊 Ler · 🔀 Proxy · 🌡 criatividade · 📏 tamanho) fica escondida atrás do botão ⚙️ ao lado do ✂️ (toca e aparece; toca de novo e some). Lembra a escolha.
No app original ele tinha estas funções/partes: aberto, aplicar, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 33 — `js/98-terminal-chat.js` (era `client/public/ferramentas/ai-studio/js/terminal-chat.js`, 72 linhas)

```text
Crie js/98-terminal-chat.js. Ele faz: AI Studio — terminal-chat.js (06/12-I) · ⌨️ TERMINAL NO CHAT (liga e desliga) Ligado: o terminal (Termux no celular / cmd no PC) abre embaixo do chat e cada código de comando que a IA mandar ganha o botão ▶ Rodar no terminal. Depois, ↩ Saída manda o que apareceu no terminal de volta para a caixa do chat.
No app original ele tinha estas funções/partes: $id, toast, ligadoModo, comandos, rodar, enfeitar, aplicar, trocar, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 34 — `js/98-terminal-claro.js` (era `client/public/ferramentas/ai-studio/js/terminal-claro.js`, 23 linhas)

```text
Crie js/98-terminal-claro.js. Ele faz: AI Studio — terminal-claro.js (21/12-X) 1) No tema CLARO o terminal fica claro também (antes era sempre preto). 2) Botão ⤢ no terminal: tela cheia / metade (no celular, a metade era pouco).
No app original ele tinha estas funções/partes: botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 35 — `js/98-voz-ais.js` (era `client/public/ferramentas/ai-studio/js/voz-ais.js`, 21 linhas)

```text
Crie js/98-voz-ais.js. Ele faz: AI Studio — voz-ais.js (05/12): liga o 🎙 Conversar por voz (SK_VOZ) neste chat. Usa a IA escolhida aqui, o SEU System prompt, a voz do ⏱ (Francisco/Francisca) e mede o 💳 gasto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 36 — `js/98-voz-conversa.js` (era `client/public/ferramentas/ai-studio/js/voz-conversa.js`, 202 linhas)

```text
Crie js/98-voz-conversa.js. Ele faz: 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/12) Igual ao do jurídico: botão grandão com as ondas; você fala, ela responde FALANDO (a voz natural do app: Francisco/Francisca ou a melhor do aparelho) e volta a escutar sozinha. Só para quando você diz "pode parar", "chega", "tchau" — ou toca em ⏹.
No app original ele tinha estas funções/partes: cfg, gravar, usarGravador, esc, ehCaca, PCx, ACOES, saldoTexto, transcrever, escutar, fim, nivel, mandar, instalar, sistema, mudar, bolha, mini.
Ele chamava estes endereços: https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 37 — `js/98-zip-indice.js` (era `client/public/ferramentas/ai-studio/js/zip-indice.js`, 50 linhas)

```text
Crie js/98-zip-indice.js. Ele faz: 📑 Índice do zip — AI Studio (04/12) Antes de mandar um projeto .zip para a IA, mostra a lista dos arquivos com o tamanho (em tokens) e você marca só o que precisa. Mandar menos = gastar menos. Também dá para mandar só o índice (a árvore) e pedir os arquivos depois.
No app original ele tinha estas funções/partes: tok, visiveis, total, pintar, fim.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 38 — `js/98-juntar.js` (era `client/public/ferramentas/ai-studio/kits/juntar.py`, 67 linhas)

```text
Crie js/98-juntar.js. Ele faz: -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: juntar, ler, css, img.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 39 — `js/98-organizar.js` (era `client/public/ferramentas/ai-studio/kits/organizar.py`, 466 linhas)

```text
Crie js/98-organizar.js. Ele faz: -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: tipo_de, humano, onde, prioridade, ler_log, gravar_log, dentro, mover, resumo_hash, examinar, separar, arrumar_download, desfazer, revisar_info, apagar_copias, Pagina, log_message, responder.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 40 — `js/98-servir.js` (era `client/public/ferramentas/ai-studio/kits/servir.py`, 119 linhas)

```text
Crie js/98-servir.js. Ele faz: -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: achar_site, porta_da_pasta, abrir_janela, main, Pagina, __init__, send_head, end_headers, log_message.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 41 — `js/98-voz-francisco.js` (era `client/public/ferramentas/ai-studio/kits/voz-francisco.py`, 134 linhas)

```text
Crie js/98-voz-francisco.js. Ele faz: !/usr/bin/env python3 -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: _listar, _falar, Voz, _cabecalhos, do_OPTIONS, _json, _pedido, do_GET, do_POST, _tratar, log_message.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 42 — `js/98-segredos.js` (era `client/public/ferramentas/ai-studio/lib/segredos.js`, 47 linhas)

```text
Crie js/98-segredos.js. Ele faz: 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem parar no chat, na IA nem na nuvem. Usado pelo Meu Chat e pelo SK Jurídico HTML. - ehSecreta(chave): true se for a chave "service_role", "sb_secret_…", token "sbp_…" etc. (A palavra "service_role" fica ESCONDIDA dentro da chave eyJ…: é preciso abrir a chave para ver.).
No app original ele tinha estas funções/partes: papelJwt, achar, tampar, ehSecreta.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 43 — `js/98-ais-tudo.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/ais-tudo.js`, 119 linhas)

```text
Crie js/98-ais-tudo.js. Ele faz: AI Studio — ais-tudo.js (08/12-L) 🌓 Claro/escuro com um toque (só os temas simples). 🧰 Kits na barra do ⌨️ terminal: 🌐 Servir · 🔗 Juntar · ✂️ Dividir · 🗣 Voz · 🦙 Ollama · 🧹 Faxina · 🚀 Forçar abrir · 👁 portas (celular: Termux; computador: o terminal do programa).
No app original ele tinha estas funções/partes: $id, toast, pausa, PCX, NO_PC, lerTema, aplicarTema, botaoTema, escolher, projeto, b64, ponte, mandar, garantir, arquivo, mandarProjeto, ver, kitsNoTerminal.
Ele chamava estes endereços: http://127.0.0.1:. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 44 — `js/98-baixar-seguro.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/baixar-seguro.js`, 29 linhas)

```text
Crie js/98-baixar-seguro.js. Ele faz: AI Studio — baixar-seguro.js (11/12-A): todo "baixar" do app passa por aqui. No celular aparece: ⬇ Baixar  ou  📤 Enviar/Salvar (Drive, WhatsApp, Arquivos) — o que funcionar no seu aparelho.
No app original ele tinha estas funções/partes: fim.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 45 — `js/98-conversa-celular.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/conversa-celular.js`, 86 linhas)

```text
Crie js/98-conversa-celular.js. Ele faz: AI Studio — conversa-celular.js · 🗨 CONVERSA MAIS FÁCIL NO CELULAR (05/12) 1) Código/arquivo GRANDE na resposta chega FECHADO (um "módulo"): 📄 nome · N linhas · ▸ Abrir · 📋 Copiar · 💾 Baixar · ↗ Editor. 2) Mensagem sua muito comprida (arquivo colado) aparece encurtada: ▾ Ver tudo.
No app original ele tinha estas funções/partes: nomeDo, embrulhar, encurtar, botao, comecar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 46 — `js/98-economico.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/economico.js`, 76 linhas)

```text
Crie js/98-economico.js. Ele faz: 💰 Modo econômico — AI Studio (04/12) O que mais gastava crédito: mandar até 32 mil tokens de conversa antiga em CADA mensagem, 6 lembranças do cérebro e um resumo automático (que é mais uma chamada paga). Agora (uma vez só, sem mexer nas suas chaves): até 12 mil tokens por mensagem, 3 lembranças,.
No app original ele tinha estas funções/partes: limpo, aplicar, esc, tok, mostrar, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 47 — `js/98-editor-projeto.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/editor-projeto.js`, 183 linhas)

```text
Crie js/98-editor-projeto.js. Ele faz: 💻 Editor ↔ Projeto ↔ Terminal — AI Studio (04/12) O 💻 Editor agora trabalha com PROJETO, não só com um arquivo: • 📦 Projeto: traz um zip, vários arquivos, uma pasta ou o projeto do Caça-Bug — CADA ARQUIVO VIRA UMA ABA com o caminho certo (css/estilo.css, js/app.js…), sem embolar. Projeto grande abre o 📑 índice para escolher.
No app original ele tinha estas funções/partes: toast, _pausa, _aviso, _grande, langDe, tirarPastaDeFora, lerArquivos, doCacaBug, carregarNoEditor, projetoDasAbas, rodar, baixarZip, noTerminal, trazerDoPC, indice, escolherFonte, temCB, lidar.
Ele chamava estes endereços: http://127.0.0.1:. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 48 — `js/98-ferramentas-extras.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/ferramentas-extras.js`, 30 linhas)

```text
Crie js/98-ferramentas-extras.js. Ele faz: AI Studio — ferramentas-extras.js (10/12-G): as ferramentas soltas agora vêm DENTRO do app. Abrem numa aba própria (tela cheia), sem janelinha.
No app original ele tinha estas funções/partes: esc, norm, achar, resolver, ehPacote, pacoteDe, carregarBabel, b64, visita, useSk, createRoot, fazerMapa, usadas, montar, aviso, desc, pulo, fmt.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 49 — `js/98-github-projeto.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/github-projeto.js`, 132 linhas)

```text
Crie js/98-github-projeto.js. Ele faz: AI Studio — github-projeto.js (10/12): 🐙 PROJETO DO GITHUB, igual ao ☁️ do Meu Chat. • 📦 Projeto → 🐙 Do GitHub: aparece a lista dos seus repositórios (os 100 mais recentes); toca num → cada arquivo vira uma ABA (o projeto fica separado em partes, do jeito que está no repositório). Nada fica guardado no aparelho além das abas. • ▶ Rodar (já existe) abre na tela ou manda para o PC/Termux.
No app original ele tinha estas funções/partes: esc, token, janela, pedirToken, abrir, pintar, arvoreDe, blob, baixarArq, tam, menuRepo, trazer, mandar, b64, botao, titulo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 50 — `js/98-juridico-motor.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/juridico-motor.js`, 179 linhas)

```text
Crie js/98-juridico-motor.js. Ele faz: AI Studio — juridico-motor.js (gerado da Oficina SK; + regras regex): o motor do processo da Oficina SK (ler PDF/Word + separar peças, limpar, datar, ordenar). Mesmo código da Oficina, com um "OF" mínimo.
No app original ele tinha estas funções/partes: lerPdf, lerDocx, dataBr, escRe, trecho, organizar, limpar, titulo, paraIA, textoLimpo, paginaHtml.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 51 — `js/98-kits-terminal.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/kits-terminal.js`, 3 linhas)

```text
Crie js/98-kits-terminal.js. Ele faz: Kits do terminal (Meu Chat): voz, servir, juntar, dividir, faxina — embutidos.
No app original ele tinha estas funções/partes: _listar, _falar, Voz, _cabecalhos, do_OPTIONS, _json, _pedido, do_GET, do_POST, _tratar, log_message, achar_site, porta_da_pasta, abrir_janela, main, Pagina, __init__, send_head.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 52 — `js/98-md-vivo.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/md-vivo.js`, 45 linhas)

```text
Crie js/98-md-vivo.js. Ele faz: 📑 MD VIVO — AI Studio (17/12): o .md aparece arrumado (igual o Mini SK) e os blocos de comando ganham ⌨️ Terminal: aperta e vai para o terminal (PC ou Termux); Python roda mesmo sem terminal.
No app original ele tinha estas funções/partes: ESC, mdHtml, inl, fechar, terminal, toast.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 53 — `js/98-modo-juridico.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/modo-juridico.js`, 277 linhas)

```text
Crie js/98-modo-juridico.js. Ele faz: AI Studio — modo-juridico.js (13/12-A) · ⚖️ MODO JURÍDICO O mesmo jeito do AI Studio (importar → rodar → IA), só que para PROCESSO: 📥 Entrada  — PDF (um ou vários), Word, .txt, imagens, .zip, ou do 🐙 repositório. Páginas que são FOTO: 📷 OCR (lê a imagem) aqui mesmo.
No app original ele tinha estas funções/partes: $id, toast, pausa, pdf, lerArquivo, semTexto, ocrPaginas, tokenGH, doRepositorio, temT, noPC, ehCel, ondeT, ligadoT, esperar, ligarT, PASTA, gravarNoTerminal.
Ele chamava estes endereços: https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 54 — `js/98-pacotes.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/pacotes.js`, 110 linhas)

```text
Crie js/98-pacotes.js. Ele faz: AI Studio — pacotes.js (05/12) 📚 PACOTES DE INSTRUÇÃO que você LIGA quando quer (desligados = não vai nada, não gasta): 🖥 Terminal — a IA já sabe escrever os comandos do jeito que o app roda (Windows no PC, Termux no celular). 📦 Montar projeto — a IA separa o projeto em arquivos, cada um com o nome, pronto para 🧩 Juntar e ▶ Rodar.
No app original ele tinha estas funções/partes: ler, gravar, noPC, tok, toast, textoLigado, painel, pintar, chip, chipSaldo, pausa, garantirTerminal, rodar, salvar, botoes.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 55 — `js/98-partes-juntar.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/partes-juntar.js`, 108 linhas)

```text
Crie js/98-partes-juntar.js. Ele faz: AI Studio — partes-juntar.js · ✂️ DIVIDIR e 🧩 JUNTAR, DENTRO do chat (06/12) Substitui a 🧰 Ferramentas (que abria páginas HTML separadas e ficava branca). Tudo aqui é JS do próprio AI Studio — abre em qualquer lugar. ✂️ Dividir: texto/arquivo grande → partes do tamanho que você escolhe →.
No app original ele tinha estas funções/partes: toast, esc, lerTam, gravarTam, dividir, pCaixa, baixar, copiar, abrir, pintar, digitou, mudou, clique, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 56 — `js/98-pc-acoes.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/pc-acoes.js`, 116 linhas)

```text
Crie js/98-pc-acoes.js. Ele faz: AI Studio — pc-acoes.js (01/12) ⚡ AÇÕES NO TERMINAL, num toque — o "terminal completo" do Laboratório, dentro do AI Studio: 📱 Celular (Termux): 🧰 Verificar e instalar · 🦙 Ligar Ollama · 🦙 Modelos · 🗣 Voz Francisco · 🧹 Faxina do celular · 📦 Kits 💻 PC: 🧰 Verificar e instalar · 🦙 Ligar Ollama · 🦙 Modelos · 🩺 Saúde do PC · 🧹 Limpar temporários / cache do npm · 📦 Kits.
No app original ele tinha estas funções/partes: $id, toast, pausa, ligado, mandar, escrever, b64, kit, escreverArquivo, precisaLigado, barra.
Ele chamava estes endereços: kits/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 57 — `js/98-pc-extras.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/pc-extras.js`, 389 linhas)

```text
Crie js/98-pc-extras.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: $id, tokenTerm, virouPC, acharTerminalPC, fim, sondar, esc, lerPref, gravarPref, toast, decodificar, fotoEmTexto, carregarTesseract, ocr, registrar, tabelaDesempenho, vozNatural, limparTexto.
Ele chamava estes endereços: http://127.0.0.1:7790/falar. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 58 — `js/98-ponte-pai.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/ponte-pai.js`, 28 linhas)

```text
Crie js/98-ponte-pai.js. Ele faz: 🔗 Ponte com quem abriu o AI Studio (Caça-Bug, jurídico…) — 04/12 Fala a mesma "língua" do Meu Chat: avisa {labChatPronto:true} quando abre e recebe {labMsg:{texto, juntar}} para pôr o texto na caixa. Também recebe {aisTexto:'...'}.
No app original ele tinha estas funções/partes: colar, avisar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 59 — `js/98-previa-viva.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/previa-viva.js`, 128 linhas)

```text
Crie js/98-previa-viva.js. Ele faz: AI Studio — previa-viva.js (11/12-A) · 👁 PRÉVIA QUE RODA PROJETO MODULAR Pega TODOS os arquivos do projeto e monta UMA página que roda sozinha: - CSS (com imagens/fontes de dentro), scripts normais, na ordem do index; - módulos (import/export) que chamam outros módulos — inclusive .ts/.tsx/.jsx;.
No app original ele tinha estas funções/partes: ext, b64, carregarBabel, montar, dirDe, norm, achar, resolver, dataUri, cssCom, modulo, visita, aviso, bin.
Ele chamava estes endereços: dados/x.json. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 60 — `js/98-receitas-guardar.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/receitas-guardar.js`, 128 linhas)

```text
Crie js/98-receitas-guardar.js. Ele faz: 💾 GUARDAR E PUXAR AS RECEITAS — igual no AI Studio, no Caça-Bug, no Mini SK e no Jurídico (15/12) ☁️ Nuvem: um arquivo só (receitas/minhas-receitas.json) no SEU repositório PRIVADO do GitHub (sk-dados), o mesmo do "☁️ Repositório" dos apps. Qualquer app puxa as mesmas receitas. Mandar e puxar SOMAM: nada some. 📋 Copiar · 📤 Compartilhar · ⬇ Baixar: para quando o celular não deixa baixar.
No app original ele tinha estas funções/partes: cfg, salvarCfg, temToken, esc, enc, dec, limpo, juntar, base, lerNuvem, mandarNuvem, auto, copiarTexto, copiarVelho, baixar, compartilhar, painel, nomeArq.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 61 — `js/98-receitas-leitor.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/receitas-leitor.js`, 113 linhas)

```text
Crie js/98-receitas-leitor.js. Ele faz: receitas-leitor.js (13/12-A) · 📜 lê receita de QUALQUER jeito que a IA mandar Aceita: o .json do AI Studio · JSON "torto" da Monica/Claude (com ```json, comentários, vírgula sobrando, aspas curvas, {"receitas":[…]}, "script"/ "codigo"/"content" no lugar de "code") · texto com vários ```python ··· ```.
No app original ele tinha estas funções/partes: tipo, nomeDe, consertaJSON, deObjeto, deJSON, anda, deBlocos, ler, limpo, juntar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 62 — `js/98-receitas-prontas.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/receitas-prontas.js`, 12 linhas)

```text
Crie js/98-receitas-prontas.js. Ele faz: AI Studio — receitas-prontas.js (13/12): as receitas que já vêm dentro.
No app original ele tinha estas funções/partes: escolher, abrir_pasta, garantir, limpar, trecho, data_br, pedir_chave, http, escolher_modelo, perguntar_ia, pegar_projeto, linha_de, padrao, existe, sec, roda.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 63 — `js/98-receitas.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/receitas.js`, 431 linhas)

```text
Crie js/98-receitas.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: $id, toast, esc, pausa, ler, gravar, tipoDe, ehJsDePagina, nomeDe, noPC, temTerminal, ehCel, ligado, ligarTerminal, precisa, linhaInstalar, comandoDe, caixaSaida.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 64 — `js/98-repo-ais.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/repo-ais.js`, 26 linhas)

```text
Crie js/98-repo-ais.js. Ele faz: AI Studio — repo-ais.js (05/12): ☁️ o repositório do GitHub como banco (SK_REPO). ⬆ manda o backup (conversas, memória, abas de código, ajustes — SEM as chaves); 📋 mostra só a lista; ⬇ traz o que você escolher e junta aqui.
No app original ele tinha estas funções/partes: dia.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 65 — `js/98-rodar-projeto.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/rodar-projeto.js`, 261 linhas)

```text
Crie js/98-rodar-projeto.js. Ele faz: ▶ Rodar meu projeto · 🧩 Juntar num HTML — AI Studio (04/12) Um lugar só para jogar o código MODULAR (um .zip, vários arquivos ou uma pasta) e: • ▶ SERVIR (abrir rodando, como na Replit): - no PC: os arquivos vão para C:\Mini-SK\NOME e abrem pelo próprio programa (não precisa de Python);.
No app original ele tinha estas funções/partes: toast, pausa, termuxLigado, _pausa, _aviso, _grande, nomeProj, esc, b64u8, ler, cacaBug, doCacaBug, juntar, achar, dataUri, cssCom, servirPC, servirTermux.
O original usava as bibliotecas react, react-dom: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: kits/servir.py. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 66 — `js/98-saldo-comum.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/saldo-comum.js`, 98 linhas)

```text
Crie js/98-saldo-comum.js. Ele faz: 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você coloca QUANTO DE CRÉDITO pôs em cada IA (ex.: US$ 5 no Claude). - A cada resposta: quanto custou (pelos tokens que a própria IA informa) e QUANTO AINDA RESTA. - 🔄 "Buscar preços de hoje": pega a tabela pública do OpenRouter (sem chave). Se não der, usa a tabela daqui.
No app original ele tinha estas funções/partes: ler, gravar, prov, norm, dolar, geminiPago, preco, registrar, fmt, reais, fmtR, restante, linha, atualizarPrecos, esc, painel, pintar.
Ele chamava estes endereços: https://openrouter.ai/api/v1/models. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 67 — `js/98-sk-repo.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/sk-repo.js`, 90 linhas)

```text
Crie js/98-sk-repo.js. Ele faz: ☁️ REPOSITÓRIO COMO BANCO — comum aos apps (05/12) Igual ao da Replit: você põe o token do GitHub UMA vez, e: • ⬆ Mandar: guarda uma cópia (backup ou projeto) num repositório PRIVADO seu (sk-dados), numa pasta por app; • 📋 A lista: aparece só o NOME, o tamanho — nada é baixado, nada fica guardado no aparelho;.
No app original ele tinha estas funções/partes: ler, gravar, esc, tam, repoPronto, b64, mandar, listar, trazer, apagar, instalar, painel, pintar, msg, lista.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 68 — `js/98-tela-compacta.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/tela-compacta.js`, 26 linhas)

```text
Crie js/98-tela-compacta.js. Ele faz: AI Studio — tela-compacta.js (06/12-J) Mais espaço para ver a conversa no celular: - a linha de opções (🌐 Web · 🔊 Ler · 🔀 Proxy · 🌡 criatividade · 📏 tamanho) fica escondida atrás do botão ⚙️ ao lado do ✂️ (toca e aparece; toca de novo e some). Lembra a escolha.
No app original ele tinha estas funções/partes: aberto, aplicar, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 69 — `js/98-terminal-chat.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/terminal-chat.js`, 72 linhas)

```text
Crie js/98-terminal-chat.js. Ele faz: AI Studio — terminal-chat.js (06/12-I) · ⌨️ TERMINAL NO CHAT (liga e desliga) Ligado: o terminal (Termux no celular / cmd no PC) abre embaixo do chat e cada código de comando que a IA mandar ganha o botão ▶ Rodar no terminal. Depois, ↩ Saída manda o que apareceu no terminal de volta para a caixa do chat.
No app original ele tinha estas funções/partes: $id, toast, ligadoModo, comandos, rodar, enfeitar, aplicar, trocar, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 70 — `js/98-terminal-claro.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/terminal-claro.js`, 23 linhas)

```text
Crie js/98-terminal-claro.js. Ele faz: AI Studio — terminal-claro.js (18/12-U) 1) No tema CLARO o terminal fica claro também (antes era sempre preto). 2) Botão ⤢ no terminal: tela cheia / metade (no celular, a metade era pouco).
No app original ele tinha estas funções/partes: botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 71 — `js/98-voz-ais.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/voz-ais.js`, 21 linhas)

```text
Crie js/98-voz-ais.js. Ele faz: AI Studio — voz-ais.js (05/12): liga o 🎙 Conversar por voz (SK_VOZ) neste chat. Usa a IA escolhida aqui, o SEU System prompt, a voz do ⏱ (Francisco/Francisca) e mede o 💳 gasto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 72 — `js/98-voz-conversa.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/voz-conversa.js`, 202 linhas)

```text
Crie js/98-voz-conversa.js. Ele faz: 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/12) Igual ao do jurídico: botão grandão com as ondas; você fala, ela responde FALANDO (a voz natural do app: Francisco/Francisca ou a melhor do aparelho) e volta a escutar sozinha. Só para quando você diz "pode parar", "chega", "tchau" — ou toca em ⏹.
No app original ele tinha estas funções/partes: cfg, gravar, usarGravador, esc, ehCaca, PCx, ACOES, saldoTexto, transcrever, escutar, fim, nivel, mandar, instalar, sistema, mudar, bolha, mini.
Ele chamava estes endereços: https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 73 — `js/98-zip-indice.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/js/zip-indice.js`, 50 linhas)

```text
Crie js/98-zip-indice.js. Ele faz: 📑 Índice do zip — AI Studio (04/12) Antes de mandar um projeto .zip para a IA, mostra a lista dos arquivos com o tamanho (em tokens) e você marca só o que precisa. Mandar menos = gastar menos. Também dá para mandar só o índice (a árvore) e pedir os arquivos depois.
No app original ele tinha estas funções/partes: tok, visiveis, total, pintar, fim.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 74 — `js/98-juntar.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/kits/juntar.py`, 67 linhas)

```text
Crie js/98-juntar.js. Ele faz: -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: juntar, ler, css, img.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 75 — `js/98-organizar.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/kits/organizar.py`, 466 linhas)

```text
Crie js/98-organizar.js. Ele faz: -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: tipo_de, humano, onde, prioridade, ler_log, gravar_log, dentro, mover, resumo_hash, examinar, separar, arrumar_download, desfazer, revisar_info, apagar_copias, Pagina, log_message, responder.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 76 — `js/98-servir.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/kits/servir.py`, 119 linhas)

```text
Crie js/98-servir.js. Ele faz: -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: achar_site, porta_da_pasta, abrir_janela, main, Pagina, __init__, send_head, end_headers, log_message.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 77 — `js/98-voz-francisco.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/kits/voz-francisco.py`, 134 linhas)

```text
Crie js/98-voz-francisco.js. Ele faz: !/usr/bin/env python3 -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: _listar, _falar, Voz, _cabecalhos, do_OPTIONS, _json, _pedido, do_GET, do_POST, _tratar, log_message.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 78 — `js/98-segredos.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/lib/segredos.js`, 47 linhas)

```text
Crie js/98-segredos.js. Ele faz: 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem parar no chat, na IA nem na nuvem. Usado pelo Meu Chat e pelo SK Jurídico HTML. - ehSecreta(chave): true se for a chave "service_role", "sb_secret_…", token "sbp_…" etc. (A palavra "service_role" fica ESCONDIDA dentro da chave eyJ…: é preciso abrir a chave para ver.).
No app original ele tinha estas funções/partes: papelJwt, achar, tampar, ehSecreta.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 79 — `js/98-analisador-corretor.js` (era `client/public/ferramentas/cacabug/ferramentas/analisador-corretor.js`, 3 linhas)

```text
Crie js/98-analisador-corretor.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: 1 (2).html.
No app original ele tinha estas funções/partes: exemplo, inputs, escolhe.
Ele chamava estes endereços: https://api.anthropic.com/v1/messages, https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${this.aiKey}, https://api.openai.com/v1/chat/completions, https://api.groq.com/openai/v1/chat/completions. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 80 — `js/98-analisador-projeto.js` (era `client/public/ferramentas/cacabug/ferramentas/analisador-projeto.js`, 3 linhas)

```text
Crie js/98-analisador-projeto.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: AnalisadorProjeto-1.html.
No app original ele tinha estas funções/partes: analyze, runAnalysis, detectRoot, buildStats, buildTree, extBadge, printTree, buildPlano, buildCommands, buildFilesContent, detectTechs, describeStructure, getKeyFiles, guessFunction, getDeps, getScripts, getObservations, copyEl.
Ele chamava estes endereços: https://registry.npmjs.org/${pkg}/latest. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 81 — `js/98-analisador-universal.js` (era `client/public/ferramentas/cacabug/ferramentas/analisador-universal.js`, 3 linhas)

```text
Crie js/98-analisador-universal.js. Ele faz: Ferramenta do Caça-Bug — gerada a partir do HTML original (não edite aqui; edite o original e rode montar.py).
No app original ele tinha estas funções/partes: handleFileInput, importZip, handleFolderInput, tryDecodeText, renderTree, buildTree, renderNode, countFiles, toggleFolder, expandAll, collapseAll, filterFiles, getFileIcon, formatSize, openFile, closeTab, renderTabs, renderEditor.
O original usava as bibliotecas @capacitor/cli: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 82 — `js/98-banco-neon.js` (era `client/public/ferramentas/cacabug/ferramentas/banco-neon.js`, 3 linhas)

```text
Crie js/98-banco-neon.js. Ele faz: Ferramenta do Caça-Bug 2.9 — veio do AI Studio (estava solta lá, sem falar com nada).
No app original ele tinha estas funções/partes: vazio, quando, txtHtml, colunas, parse, pareceComando, media, deTabelas, detectar, formatoMarkdown, mostrarModelo, traduzir, listar, grade, cel, nomeSeguro, ver, baixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 83 — `js/98-caca-sql.js` (era `client/public/ferramentas/cacabug/ferramentas/caca-sql.js`, 3 linhas)

```text
Crie js/98-caca-sql.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: caca-sql.html.
No app original ele tinha estas funções/partes: processarZip, criarBloco, copiar, escapar, escaparHTML, mostrarStatus, inputs, escolhe.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 84 — `js/98-catalogador.js` (era `client/public/ferramentas/cacabug/ferramentas/catalogador.js`, 3 linhas)

```text
Crie js/98-catalogador.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: Catalogador-de-Codigos.html.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 85 — `js/98-chaves.js` (era `client/public/ferramentas/cacabug/ferramentas/chaves.js`, 3 linhas)

```text
Crie js/98-chaves.js. Ele faz: Ferramenta do Caça-Bug 2.9 — veio do AI Studio (estava solta lá, sem falar com nada).
No app original ele tinha estas funções/partes: aviso, b64, de64, chaveDe, ler, gravar, abrir, inicio, esconder, nomeTipo, pintar, limpar, buscar, testar, hoje, baixar, inputs, escolhe.
Ele chamava estes endereços: http://127.0.0.1:, https://corsproxy.io/?. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 86 — `js/98-cirurgiao-juridico.js` (era `client/public/ferramentas/cacabug/ferramentas/cirurgiao-juridico.js`, 3 linhas)

```text
Crie js/98-cirurgiao-juridico.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: 8 (2).html.
No app original ele tinha estas funções/partes: inputs, escolhe.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 87 — `js/98-cirurgiao.js` (era `client/public/ferramentas/cacabug/ferramentas/cirurgiao.js`, 3 linhas)

```text
Crie js/98-cirurgiao.js. Ele faz: Ferramenta do Caça-Bug — gerada a partir do HTML original (não edite aqui; edite o original e rode montar.py).
No app original ele tinha estas funções/partes: esc, fmtB, fmtN, usd, agora, pausa, tokensDe, extDe, decode, pareceBinario, inflate, lerZip, CRC, crc32, escreverZip, baixar, copiar, status.
Ele chamava estes endereços: ${c.base}/models/${encodeURIComponent(c.modelo)}:generateContent, ${c.base}/messages, ${c.base}/chat/completions, https://registry.npmjs.org/, https://registry.npmjs.org/-/v1/search?size=20&text=, https://pypi.org/pypi/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 88 — `js/98-colecionador-receitas.js` (era `client/public/ferramentas/cacabug/ferramentas/colecionador-receitas.js`, 3 linhas)

```text
Crie js/98-colecionador-receitas.js. Ele faz: Ferramenta do Caça-Bug 2.22.
No app original ele tinha estas funções/partes: tipo, nomeDe, consertaJSON, deObjeto, deJSON, anda, deBlocos, ler, limpo, juntar, crc, esc, gravar, aviso, arqDe, trazer, pintar, escolhidas.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 89 — `js/98-comparador-versoes.js` (era `client/public/ferramentas/cacabug/ferramentas/comparador-versoes.js`, 3 linhas)

```text
Crie js/98-comparador-versoes.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: 5.html.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 90 — `js/98-corretor-auto.js` (era `client/public/ferramentas/cacabug/ferramentas/corretor-auto.js`, 3 linhas)

```text
Crie js/98-corretor-auto.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: Corretor Autom#U00e1tico .html.
No app original ele tinha estas funções/partes: handleFile, generateFixes, generateJSFixes, getData, generateJSONFixes, generateHTMLFixes, displayResults, switchTab, toggleFix, updateSelectedCount, selectAllFixes, deselectAllFixes, selectAutoFixes, applySelectedFixes, displayApplyResults, downloadCorrectedFiles, downloadCorrectionReport, previewFile.
Ele chamava estes endereços: /api/data. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 91 — `js/98-dependencias.js` (era `client/public/ferramentas/cacabug/ferramentas/dependencias.js`, 3 linhas)

```text
Crie js/98-dependencias.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: 3 (2).html.
No app original ele tinha estas funções/partes: inputs, escolhe.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 92 — `js/98-desembrulhar.js` (era `client/public/ferramentas/cacabug/ferramentas/desembrulhar.js`, 3 linhas)

```text
Crie js/98-desembrulhar.js. Ele faz: Ferramenta do Caça-Bug — vinda do Laboratório (16/11).
No app original ele tinha estas funções/partes: ehHTML, pareceB64, deB64, tituloDe, procurarNoJS, andar, procurar, rec, desembrulhar, add, tela, rodar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 93 — `js/98-destravar-html.js` (era `client/public/ferramentas/cacabug/ferramentas/destravar-html.js`, 3 linhas)

```text
Crie js/98-destravar-html.js. Ele faz: Ferramenta do Caça-Bug 2.20 — veio do Mini SK (13/12).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 94 — `js/98-dissecador.js` (era `client/public/ferramentas/cacabug/ferramentas/dissecador.js`, 3 linhas)

```text
Crie js/98-dissecador.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: dissecador.html.
No app original ele tinha estas funções/partes: aviso, baixar, tamanho, tipoDe, quemConversa, topoJ, abrirArquivo, abrirZip, carregar, gerarIndice, palavra, rastrear, dissecar, analisar, pintar, irPara, cabecalho, copiar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 95 — `js/98-dividir-juntar.js` (era `client/public/ferramentas/cacabug/ferramentas/dividir-juntar.js`, 3 linhas)

```text
Crie js/98-dividir-juntar.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: dividir-juntar.html.
No app original ele tinha estas funções/partes: baixar, log, ext, b64, norm, lerProjeto, juntar, achar, dataUri, cssDentro, dividir, num, inputs, escolhe.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 96 — `js/98-gerador-eas.js` (era `client/public/ferramentas/cacabug/ferramentas/gerador-eas.js`, 3 linhas)

```text
Crie js/98-gerador-eas.js. Ele faz: Ferramenta do Caça-Bug — gerada a partir do HTML original (não edite aqui; edite o original e rode montar.py).
No app original ele tinha estas funções/partes: switchTab, autoId, atualizar, importarProjeto, preencherDados, gerarTudo, renderArquivos, copiar, exportarZip, fileIcon, esc, escHtml, loadJSZ.
O original usava as bibliotecas @capacitor/cli: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 97 — `js/98-imagem.js` (era `client/public/ferramentas/cacabug/ferramentas/imagem.js`, 3 linhas)

```text
Crie js/98-imagem.js. Ele faz: Ferramenta do Caça-Bug 2.9 — veio do AI Studio (estava solta lá, sem falar com nada).
No app original ele tinha estas funções/partes: fmt, caber, gemini, claude, openai, abrirImagem, versao, linhas, pintar, trocarAba, adicionarImagens, soltarArquivos, atualizarGrade, removerImagem, limparImagens, gerarMosaico, baixarMosaico, copiarMosaicoBase64.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 98 — `js/98-juntador-plus.js` (era `client/public/ferramentas/cacabug/ferramentas/juntador-plus.js`, 3 linhas)

```text
Crie js/98-juntador-plus.js. Ele faz: Ferramenta do Caça-Bug 2.20 — veio do Mini SK (13/12).
No app original ele tinha estas funções/partes: esc, fmt, ICO, por, adicionar, render, log, pega, resolver, acha, b64, rola, opcoesCor, corrigir, semChiclete, diagnosticar, embutirPagina, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 99 — `js/98-leitor-backup.js` (era `client/public/ferramentas/cacabug/ferramentas/leitor-backup.js`, 3 linhas)

```text
Crie js/98-leitor-backup.js. Ele faz: Ferramenta do Caça-Bug 2.9 — veio do AI Studio (estava solta lá, sem falar com nada).
No app original ele tinha estas funções/partes: processFile, detectFormat, renderAll, renderAIStudio, renderMsg, renderChatGPT, renderMessages, renderGenericJSON, renderText, renderRaw, showTab, toggleConv, resetApp, esc, escJS, fmtDate, formatBytes, infoBox.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 100 — `js/98-leitor-md.js` (era `client/public/ferramentas/cacabug/ferramentas/leitor-md.js`, 3 linhas)

```text
Crie js/98-leitor-md.js. Ele faz: Ferramenta do Caça-Bug 2.31 (17/12).
No app original ele tinha estas funções/partes: ESC, mdHtml, inl, fechar, mostrar, juntar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 101 — `js/98-leitor.js` (era `client/public/ferramentas/cacabug/ferramentas/leitor.js`, 3 linhas)

```text
Crie js/98-leitor.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: leitor-universal.html.
No app original ele tinha estas funções/partes: processFile, detectFormat, renderAll, renderAIStudio, renderMsg, renderChatGPT, renderMessages, renderGenericJSON, renderText, renderRaw, showTab, toggleConv, resetApp, esc, escJS, fmtDate, formatBytes, infoBox.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 102 — `js/98-limpa-projeto.js` (era `client/public/ferramentas/cacabug/ferramentas/limpa-projeto.js`, 3 linhas)

```text
Crie js/98-limpa-projeto.js. Ele faz: Ferramenta do Caça-Bug 2.20 — veio do Mini SK (13/12).
No app original ele tinha estas funções/partes: esc, fmt, pausa, indiceZip, u64, bytesDe, analisar, resolver, tentar, pintar, soma.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 103 — `js/98-mapeador.js` (era `client/public/ferramentas/cacabug/ferramentas/mapeador.js`, 3 linhas)

```text
Crie js/98-mapeador.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: mapeador.html.
No app original ele tinha estas funções/partes: redimensionar, norm, dorme, abrir, lerAliases, tem, importsDe, ehLocal, resolver, classe, icone, cor, selo, montar, arrumar, aplicarFiltro, listar, chipLista.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 104 — `js/98-markdown.js` (era `client/public/ferramentas/cacabug/ferramentas/markdown.js`, 3 linhas)

```text
Crie js/98-markdown.js. Ele faz: Ferramenta do Caça-Bug 2.9 — veio do AI Studio (estava solta lá, sem falar com nada).
No app original ele tinha estas funções/partes: loadFile, readFile, render, buildTOC, bindCodeCopies, copySection, copySectionMD, extractText, extractMarkdownSection, exportHTML, toggleSearch, clearSearch, doSearch, walkAndHighlight, searchKey, toggleTOC, escapeHTML, escapeAttr.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 105 — `js/98-base.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/00-base.js`, 43 linhas)

```text
Crie js/98-base.js. Ele faz: Meu Chat — 00-base.js: peças comuns (MC).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 106 — `js/98-banco.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/10-banco.js`, 26 linhas)

```text
Crie js/98-banco.js. Ele faz: Meu Chat — 10-banco.js: onde tudo fica guardado (IndexedDB do aparelho — não some ao fechar).
No app original ele tinha estas funções/partes: abrir, req, loja.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 107 — `js/98-online.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/11-online.js`, 156 linhas)

```text
Crie js/98-online.js. Ele faz: Meu Chat — 11-online.js · ☁️ MODO ONLINE (IGUAL À REPLIT) (19/11) Antes: cada aparelho guardava uma CÓPIA de todas as conversas (o app crescia e a nuvem gastava baixando tudo). AGORA, com a conta do Supabase ligada: • a lista de conversas vem da nuvem só com o NOME (leve);.
No app original ele tinha estas funções/partes: temFotos, semFotos, ligado, guardarSemInternet, subirPendentes, liberar, ocupa, codsDaNuvem, enxugar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 108 — `js/98-nuvem.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/12-nuvem.js`, 440 linhas)

```text
Crie js/98-nuvem.js. Ele faz: Meu Chat — 12-nuvem.js · ☁️ NUVEM (Supabase) — 17/11 - O chat continua funcionando SEM internet: tudo fica no aparelho (IndexedDB). - Com a nuvem ligada, ele COPIA para o Supabase e traz de volta em qualquer aparelho (celular, PC, outro celular) entrando com o mesmo e-mail e senha.
No app original ele tinha estas funções/partes: temEmb, secreta, cfg, salvarConfig, sessao, ehNeon, neonConn, logado, ligada, auth, traduzir, guardarSessao, token, tabDe, tipoDe, tituloDe, modoTabelas, restTabelas.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 109 — `js/98-aovivo.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/13-aovivo.js`, 50 linhas)

```text
Crie js/98-aovivo.js. Ele faz: Meu Chat — 13-aovivo.js · ⚡ AO VIVO (20/11) O que você escreve num aparelho aparece no outro NA HORA (igual à Replit / WhatsApp), sem recarregar. Usa o "Realtime" do Supabase: o app fica com um fio ligado na nuvem e ela avisa quando algo muda. Não baixa nada a mais e não guarda nada no aparelho.
No app original ele tinha estas funções/partes: pode, mandar, ligar, chegou, parar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 110 — `js/98-entrada.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/14-entrada.js`, 108 linhas)

```text
Crie js/98-entrada.js. Ele faz: Meu Chat — 14-entrada.js · 🔑 TELA DE LOGIN NA ENTRADA (17/11) Igual à Replit: abriu o Meu Chat em qualquer lugar (celular, PC, PWA, APK) → e-mail + senha → as conversas, a memória, os códigos guardados E as chaves de IA aparecem. Ninguém cola endereço. 19/11: aparece sempre que você ainda não entrou (sem precisar embutir): na 1ª vez, ⚙ cola a URL e a chave anon do Supabase ali mesmo e 📋 copia o comando que cria a tabela.
No app original ele tinha estas funções/partes: conferirEmail, dentro, dentroDeOutroApp, precisa, mostrar, msg, recuperacao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 111 — `js/98-ver-nuvem.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/16-ver-nuvem.js`, 76 linhas)

```text
Crie js/98-ver-nuvem.js. Ele faz: Meu Chat — 16-ver-nuvem.js · 📊 VER A NUVEM (20/11) Uma janela para CONFERIR o que está guardado no Supabase, sem ir no site: • o esquema (as colunas da tabela mc_itens); • quantas coisas tem de cada tipo (conversa, código, memória, configurações, cofre, jurídico);.
No app original ele tinha estas funções/partes: nomeTipo, data, abrir, resumo, linhas, clique.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 112 — `js/98-provedores.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/20-provedores.js`, 290 linhas)

```text
Crie js/98-provedores.js. Ele faz: Meu Chat — 20-provedores.js: conversar com as IAs (Gemini, Groq, OpenRouter, OpenAI, DeepSeek, Claude). - Várias chaves; quando uma acaba (limite/cota), passa sozinho para a próxima ("revezar"). - Busca a lista de modelos de verdade na hora de testar a chave (nada de nome velho chumbado). - As chaves ficam SÓ neste aparelho.
No app original ele tinha estas funções/partes: detectar, procurarOllama, chaves, salvarChaves, pontoGemini, listarModelos, pontoLivre, geracao, modeloDe, modelosMonica, testarChave, erroLegivel, buscarIA, corsAviso, ehLimite, cabAnthropic, lerSSE, estimar.
Ele chamava estes endereços: http://127.0.0.1:11434/api/tags, /proxy/ia, https://corsproxy.io/?. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 113 — `js/98-memoria.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/30-memoria.js`, 77 linhas)

```text
Crie js/98-memoria.js. Ele faz: Meu Chat — 30-memoria.js: 🧠 a memória que vai junto em TODA conversa. A IA guarda sozinha o que for importante escrevendo [[lembrar: …]] no fim da resposta (o app tira isso do texto, guarda e mostra "🧠 guardei"). [[esquecer: …]] apaga.
No app original ele tinha estas funções/partes: texto, salvar, lembrar, esquecer, aplicarMarcas, guiaParaPergunta, tamanhoTexto, sistema, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 114 — `js/98-contextos.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/33-contextos.js`, 178 linhas)

```text
Crie js/98-contextos.js. Ele faz: Meu Chat — 33-contextos.js: 📌 CONTEXTOS — "cartões" de assunto que você LIGA e DESLIGA. Diferente da 🧠 memória (que vale para sempre e vai em tudo): um contexto é o resumo de um assunto ou de uma conversa (por exemplo, o que você vinha fazendo com o Claude), para a IA não começar do zero. Ligado = vai junto em toda conversa. Desligado = fica guardado, sem gastar.
No app original ele tinha estas funções/partes: lista, gravar, semear, esconder, tokens, ligados, texto, pintarChip, pintar, novo, clique.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 115 — `js/98-guia.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/34-guia.js`, 39 linhas)

```text
Crie js/98-guia.js. Ele faz: 🧭 Painel do Guia (16/11): o que é cada app do Maikon, a versão atual e COMO USAR, passo a passo. 🔊 lê em voz alta (voz Francisco ou a do aparelho) · 🤖 Perguntar: o chat explica aquele app.
No app original ele tinha estas funções/partes: textoDe, pintar, iniciar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 116 — `js/98-jeito.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/35-jeito.js`, 56 linhas)

```text
Crie js/98-jeito.js. Ele faz: Meu Chat — 35-jeito.js: 🎭 O JEITO DE CADA IA. Para não ter "mudança drástica" quando troca de IA: um jeito de conversar que vale para TODAS (parceiro, calmo, honesto) e, se quiser, um jeito só de uma (ex.: o Perplexity como pesquisador jurídico que sempre traz as fontes). Tudo editável em ⚙️ → 🎭 Jeito de cada IA.
No app original ele tinha estas funções/partes: geral, deUma, texto, pintar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 117 — `js/98-gasto.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/36-gasto.js`, 107 linhas)

```text
Crie js/98-gasto.js. Ele faz: Meu Chat — 36-gasto.js · 💰 QUANTO GASTOU (17/11) Igual ao da Monica: embaixo de cada resposta aparece quantos "tokens" foram e quanto custou, e o painel 💰 mostra o gasto de hoje, da semana e do mês, por IA. - "Entrada" = tudo que vai junto na pergunta: regras, memória, guia, contextos e o HISTÓRICO da conversa.
No app original ele tinha estas funções/partes: tabela, dolar, geminiPago, preco, custo, mil, reais, texto, dia, registrar, somar, pintar, linhaT, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 118 — `js/98-arquivos.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/37-arquivos.js`, 100 linhas)

```text
Crie js/98-arquivos.js. Ele faz: Meu Chat — 37-arquivos.js · 📎 ARQUIVOS, 📦 ZIP e 🔤 ACENTOS (17/11) - 🔤 Lê qualquer texto com os acentos certos: tenta UTF-8 e, se não for, Windows-1252/Latin-1 (era o "negócio de UTF-8" que fazia outros sites não lerem o arquivo). - 📦 Projeto .zip: abre AQUI DENTRO, mostra a árvore, deixa ver cada arquivo e você marca.
No app original ele tinha estas funções/partes: lerTexto, textoDoArquivo, tokens, mil, item, abrirZip, abrirRepo, api, raw, janela, conta, pintar.
Ele chamava estes endereços: https://api.github.com/repos/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 119 — `js/98-limpo.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/37-limpo.js`, 67 linhas)

```text
Crie js/98-limpo.js. Ele faz: Meu Chat — 37-limpo.js (05/12) 🧹 SEM COMANDO INTERNO: um toque desliga tudo que o app colava sozinho na mensagem (regras, jeito, data, memória, guia, contextos e o resumo automático que gastava uma chamada a mais). Ligado = vai só o que VOCÊ escreveu em ⚙️ → Instruções, a conversa e o que você pediu (internet, anexo).
No app original ele tinha estas funções/partes: limpo, terminal, tok, noPC, PAC, embrulhar, folha, pintar, chip.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 120 — `js/98-codigos.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/38-codigos.js`, 71 linhas)

```text
Crie js/98-codigos.js. Ele faz: Meu Chat — 38-codigos.js · 🧪 MEUS CÓDIGOS (17/11) Igual ao playground do jurídico original: cada código que a IA fizer tem o botão 💾 Guardar. Ficam aqui, com nome, e vão para a nuvem (com o login, aparecem em qualquer aparelho). Abrir = abre no ▶ playground (ver funcionando e mexer). Nada some sem você confirmar.
No app original ele tinha estas funções/partes: todos, gravar, tituloDe, igual, guardar, pintar, clique, atualizar, abrir, playground.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 121 — `js/98-voz-conversa.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/38-voz-conversa.js`, 26 linhas)

```text
Crie js/98-voz-conversa.js. Ele faz: Meu Chat — 38-voz-conversa.js (05/12): liga o 🎙 Conversar por voz (SK_VOZ) no 💬 Chat oficial. Usa as chaves daqui (com revezamento), as suas ⚙️ Instruções, a voz escolhida em ⚙️ → Voz, e mede o 💳 gasto.
No app original ele tinha estas funções/partes: atualizar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 122 — `js/98-qr.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/39-qr.js`, 69 linhas)

```text
Crie js/98-qr.js. Ele faz: Meu Chat — 39-qr.js · 🔳 LER QR CODE (17/11) Aponta a câmera (ou escolhe um print) e o texto do QR vai para a caixa de mensagem. Entende os QR em sequência do Colecionador ("1 de 5, 2 de 5…"): junta sozinho, em qualquer ordem.
No app original ele tinha estas funções/partes: carregar, descompactar, detector, parar, entregar, juntar, abrir, laco.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 123 — `js/98-voz.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/40-voz.js`, 227 linhas)

```text
Crie js/98-voz.js. Ele faz: Meu Chat — 40-voz.js: 🎤 falar (ditado) e 🔊 ouvir a resposta. 🔊 DOIS "motores" de voz (⚙️ → Voz): - 📱 "Voz do aparelho" (o padrão): funciona com QUALQUER IA (Gemini, Groq, Claude, Ollama…), grátis e sem limite. Você escolhe a voz (as ⭐ são as naturais), a velocidade e o tom.
No app original ele tinha estas funções/partes: podeOuvir, ouvir, parar, marcar, paraFala, pedacos, noPC, motor, temAndroid, temNavegador, natural, vozesAparelho, cfgVoz, falarFrase, enfileirar, verificarFim, pararAparelho, fluxo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 124 — `js/98-pronto.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/41-pronto.js`, 57 linhas)

```text
Crie js/98-pronto.js. Ele faz: Meu Chat — 41-pronto.js · 🔔 AVISO DE "RESPOSTA PRONTA" (18/11) Para o Ollama (ou qualquer IA lenta): você manda a pergunta, vai mexer em outra coisa, e quando a resposta termina o celular/PC APITA, VIBRA e mostra uma NOTIFICAÇÃO. 🔆 "Tela acesa": enquanto ela escreve, o aparelho não apaga a tela (assim o Android.
No app original ele tinha estas funções/partes: ligado, telaAcesa, pedirPermissao, apito, comecou, terminou.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 125 — `js/98-testar.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/42-testar.js`, 75 linhas)

```text
Crie js/98-testar.js. Ele faz: Meu Chat — 42-testar.js · 🧪 TESTAR O CÓDIGO AQUI DENTRO (a "sandbox") (18/11) Sandbox = uma caixa FECHADA onde o código roda sem mexer em nada seu. - JavaScript: roda num "trabalhador" separado, com tempo máximo de 10 segundos (se travar num laço infinito, ele é desligado). Mostra o console.log e os erros.
No app original ele tinha estas funções/partes: ehJS, ehPy, podeTestar, trabalhadorJS, fmt, trabalhadorPy, rodar, testar, vai.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 126 — `js/98-links.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/43-links.js`, 75 linhas)

```text
Crie js/98-links.js. Ele faz: Meu Chat — 43-links.js · 🔗 LINKS E NAVEGADOR INTERNO (18/11) Um "colador de links" aqui dentro, que NÃO gasta nada da IA: - guarde os seus links (versões dos apps, repositórios, sites de tribunal…); - 🌐 Abrir aqui: abre o site numa janela dentro do Meu Chat (alguns sites não deixam: aí use ↗ Abrir fora);.
No app original ele tinha estas funções/partes: todos, salvar, normal, pintar, navegador, atual, trazer, guardar, clique, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 127 — `js/98-docs.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/44-docs.js`, 35 linhas)

```text
Crie js/98-docs.js. Ele faz: Meu Chat — 44-docs.js · 📄 DOCUMENTAÇÃO DOS PROJETOS (18/11) Cada projeto tem um README.md completo (o que é, recursos, onde ficam os dados, regras e o MAPA dos arquivos). Aqui você escolhe um e ele entra na conversa SÓ AGORA — não vai em toda mensagem. Serve para a IA (qualquer uma, inclusive o Claude) entender o projeto sem ler o código inteiro.
No app original ele tinha estas funções/partes: ler, abrir.
Ele chamava estes endereços: docs/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 128 — `js/98-mesa.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/45-mesa.js`, 133 linhas)

```text
Crie js/98-mesa.js. Ele faz: Meu Chat — 45-mesa.js · 🧰 MESA DO LADO (18/11) — para tela grande (computador, .exe, tablet deitado) No celular (20/11) a mesa abre por cima, na tela toda; o playground fica guardado; aba 🧰 com as ferramentas sem IA. O chat fica à esquerda, igual. À direita, uma MESA separada que NÃO gasta nada da IA: ▶ Playground  — o código que a IA fez vai para cá (botão ➡ Mesa nos blocos de código): mexa e veja funcionando.
No app original ele tinha estas funções/partes: LARGA, ligada, montar, guardarAtual, trocarAba, aplicar, cheia, alternar, carregarMontadas, abrirMontada, pintarFerr, rodar, receber, pintarLinks, urlBoa, pintarCodigos, clique.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 129 — `js/98-internet.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/50-internet.js`, 58 linhas)

```text
Crie js/98-internet.js. Ele faz: Meu Chat — 50-internet.js: 🌐 pesquisar e 🔗 ler links. - Gemini e Claude pesquisam sozinhos (a busca vem embutida neles). - As outras IAs: usa a SUA chave de busca (Serper, Tavily ou Brave), se tiver, e manda os resultados junto. - Link na mensagem: o app lê a página (pelo leitor r.jina.ai, grátis) e manda o texto para a IA.
No app original ele tinha estas funções/partes: buscar, lerLink, preparar.
Ele chamava estes endereços: https://google.serper.dev/search, https://api.tavily.com/search, https://api.search.brave.com/res/v1/web/search?count=8&country=BR&search_lang=pt-br&q=, https://r.jina.ai/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 130 — `js/98-previa.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/60-previa.js`, 88 linhas)

```text
Crie js/98-previa.js. Ele faz: Meu Chat — 60-previa.js: 👁 ver o código funcionando, na hora. - HTML: abre a página como ela é. - TSX / JSX (React): monta com React + Babel + Tailwind (pela internet) e mostra o componente. Os erros aparecem embaixo, em vermelho.
No app original ele tinha estas funções/partes: paginaHTML, paginaReact, falha, req, App, tipoDe, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 131 — `js/98-texto.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/70-texto.js`, 48 linhas)

```text
Crie js/98-texto.js. Ele faz: Meu Chat — 70-texto.js: mostra a resposta da IA bonitinha (negrito, listas, links, blocos de código com 📋 copiar, ⤓ baixar e 👁 ver funcionando).
No app original ele tinha estas funções/partes: inline, render, ligar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 132 — `js/98-chat.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/80-chat.js`, 330 linhas)

```text
Crie js/98-chat.js. Ele faz: Meu Chat — 80-chat.js: a conversa (mensagens, fotos, mandar, parar, lista de conversas). Cada conversa fica guardada no aparelho. Vai para a IA: a memória + as últimas mensagens.
No app original ele tinha estas funções/partes: nova, abrirConversa, guardar, reduzir, tokFoto, anexar, pintarAnexos, carregar, juntarFotos, ocrFotos, htmlMsg, dedup, hora, pintar, mandar, responder, depois, comparar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 133 — `js/98-config.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/85-config.js`, 117 linhas)

```text
Crie js/98-config.js. Ele faz: Meu Chat — 85-config.js: ⚙️ chaves das IAs, modelo, busca, voz, instruções, tema.
No app original ele tinha estas funções/partes: opcoesVoz, pintar, clique, mudou, aplicarTema, abrir.
Ele chamava estes endereços: voz-francisco.py. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 134 — `js/98-cofre.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/87-cofre.js`, 115 linhas)

```text
Crie js/98-cofre.js. Ele faz: Meu Chat — 87-cofre.js: 🔐 Cofre de chaves. Mostra cada chave guardada (👁 ver, 📋 copiar) e leva SÓ as chaves para outro app/aparelho num arquivo trancado com senha — o mesmo arquivo do Mini SK (js/lib/cofre-arquivo.js).
No app original ele tinha estas funções/partes: todas, pintar, guardar, mandarNuvem, status, conteudo, baixar, trazer, selarTexto, trazerTexto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 135 — `js/98-repo-terminal.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/88-repo-terminal.js`, 217 linhas)

```text
Crie js/98-repo-terminal.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: pausa, pCaixa, b64, deB64, enc, mandarArq, carregarArvore, painelRepo, mostrar, listar, mandarCodigo, ligado, termOn, escrever, conectar, mandar, estado, barra.
Ele chamava estes endereços: https://api.github.com, http://127.0.0.1:. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 136 — `js/98-kits.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/89-kits.js`, 167 linhas)

```text
Crie js/98-kits.js. Ele faz: Meu Chat — 89-kits.js (08/12-B) · 🧰 KITS NO TERMINAL + ✂️ DIVIDIR / 🔗 JUNTAR Na barra do ⌨️ terminal (toca e já faz, sem digitar): 🗣 Ligar a voz Francisco (instala o edge-tts se faltar e liga o servidorzinho, sem prender o terminal) 🌐 Abrir projeto como site: escolhe o ZIP (ou HTML) → manda para o terminal → liga na porta 8080 → abre.
No app original ele tinha estas funções/partes: pausa, zipLib, escolher, arquivosDoProjeto, mandarProjetoPC, mandarProjeto, ver, pintar, partes, pCaixa, painel, botao.
Ele chamava estes endereços: http://127.0.0.1:. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 137 — `js/98-backup.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/90-backup.js`, 44 linhas)

```text
Crie js/98-backup.js. Ele faz: Meu Chat — 90-backup.js: 💾 backup de tudo (conversas + memória + ajustes) e restaurar SEM APAGAR NADA.
No app original ele tinha estas funções/partes: gerar, baixar, restaurar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 138 — `js/98-restaurar.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/91-restaurar.js`, 53 linhas)

```text
Crie js/98-restaurar.js. Ele faz: Meu Chat — 91-restaurar.js · ♻️ RESTAURAR QUALQUER BACKUP (18/11) O ⤒ Restaurar agora entende QUALQUER arquivo dos seus apps: backup do Meu Chat, do SK Jurídico, o ⬇ backup do 🗄 Banco/Neon (tabela mc_itens), o banco antigo do SK Jurídico 1.7… Reconhece sozinho, mostra o que achou, traz o que é do Meu Chat (junta, não apaga).
No app original ele tinha estas funções/partes: ler, trazerMeuChat, janela, abrirArquivo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 139 — `js/98-ponte-lab.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/95-ponte-lab.js`, 20 linhas)

```text
Crie js/98-ponte-lab.js. Ele faz: 🔬 Ponte com o Laboratório: quando o Meu Chat está DENTRO do Laboratório (aba 🤖 IA), o Laboratório pode mandar texto para a caixa de escrever (o plano do projeto, a memória, a comparação A × B). Só aceita mensagens da própria página (mesmo endereço).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 140 — `js/98-janela-pc.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/janela-pc.js`, 20 linhas)

```text
Crie js/98-janela-pc.js. Ele faz: 🖥 JANELA DO PC (18/11) — igual ao Mini SK para PC: um botão para a janela ir de 📱 cara de celular → 📟 média → 🖥 tela cheia, e voltar. Só aparece no programa .exe.
No app original ele tinha estas funções/partes: ler, por, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 141 — `js/98-cofre-arquivo.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/cofre-arquivo.js`, 61 linhas)

```text
Crie js/98-cofre-arquivo.js. Ele faz: 🔐 Arquivo de chaves do Maikon — o MESMO formato no Mini SK, no Meu Chat e no que vier depois. Guarda SÓ as chaves (IA, GitHub, Expo, pesquisa e "Minhas chaves"), trancadas com uma senha sua (AES-GCM 256 + PBKDF2 com 250 mil voltas — sem a senha, o arquivo não abre). Assim dá para levar as chaves de um app/aparelho para outro sem passar pelo WhatsApp.
No app original ele tinha estas funções/partes: b64, deB64, chaveDaSenha, normal, selar, abrir, contar, mascara.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 142 — `js/98-ferramentas-lista.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/ferramentas-lista.js`, 3 linhas)

```text
Crie js/98-ferramentas-lista.js. Ele faz: lista das ferramentas sem IA (20/11) — usada pela 🧰 Mesa.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 143 — `js/98-ferramentas-montadas.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/ferramentas-montadas.js`, 5 linhas)

```text
Crie js/98-ferramentas-montadas.js. Ele faz: Meu Chat — ferramentas MONTADAS (04/12, Caça-Bug 2.9) Antes cada ferramenta era um .html solto e, no celular/APK, abria EM BRANCO. Agora vão aqui dentro e abrem por dentro do chat (srcdoc), igual as do Caça-Bug. Só carrega quando você abre o 🧰.
No app original ele tinha estas funções/partes: extension, normalize, setStatus, formatBytes, importFiles, renderFileList, openFile, updateEditorInfo, scheduleSave, saveProject, restoreProject, pasteCode, newFile, downloadCurrent, downloadBlob, createElement, heading, card.
Ele chamava estes endereços: http://127.0.0.1:, https://corsproxy.io/?. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 144 — `js/98-guia-maikon.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/guia-maikon.js`, 118 linhas)

```text
Crie js/98-guia-maikon.js. Ele faz: 🧭 Guia das ferramentas do Maikon — o MESMO texto em todos os apps (Mini SK, Meu Chat…). A IA de cada app lê isto sozinha: assim ela já sabe o que ele tem, para que serve cada coisa, e quando é melhor mandar para outra ferramenta ou "levar para o Claude". Para atualizar: troque este arquivo nos apps (o Claude manda a versão nova junto).
No app original ele tinha estas funções/partes: resumoParaClaude, esconder.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 145 — `js/98-guia-versoes.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/guia-versoes.js`, 179 linhas)

```text
Crie js/98-guia-versoes.js. Ele faz: 🧭 Guia das VERSÕES — o que é cada app do Maikon, qual a versão atual, e COMO USAR (passo a passo). Uma fonte só: o painel 🧭 do Meu Chat mostra isto para ele ler, e a IA recebe o mesmo texto (junto do guia-maikon.js) para saber explicar. Atualizado pelo Claude a cada versão nova.
No app original ele tinha estas funções/partes: texto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 146 — `js/98-kits-terminal.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/kits-terminal.js`, 3 linhas)

```text
Crie js/98-kits-terminal.js. Ele faz: Kits do terminal (Meu Chat): voz, servir, juntar, dividir, faxina — embutidos.
No app original ele tinha estas funções/partes: _listar, _falar, Voz, _cabecalhos, do_OPTIONS, _json, _pedido, do_GET, do_POST, _tratar, log_message, achar_site, porta_da_pasta, abrir_janela, main, Pagina, __init__, send_head.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 147 — `js/98-nuvem-neon.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/nuvem-neon.js`, 75 linhas)

```text
Crie js/98-nuvem-neon.js. Ele faz: 🐘 Nuvem pelo NEON (17/11) — usada pelo Meu Chat e pelo SK Jurídico HTML. Você cola o endereço do banco (a "connection string" postgresql://…) e pronto: o app cria a tabela SOZINHO (não precisa rodar nada em inglês no site do Neon). ⚠ Esse endereço tem a SENHA do banco: fica só no seu aparelho (como uma chave de IA),.
No app original ele tinha estas funções/partes: traduzir, preparar, upsert, listar, conv, consulta.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 148 — `js/98-playground-replit.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/playground-replit.js`, 198 linhas)

```text
Crie js/98-playground-replit.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: ESC, App, completo, limparDoc, detectar, preJSX, docHTML, docReact, documento, doZip, pasta, junta, achar, abrir, aviso, guardarLocal, abas, info.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 149 — `js/98-reconhecer.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/reconhecer.js`, 126 linhas)

```text
Crie js/98-reconhecer.js. Ele faz: ♻️ RECONHECER (18/11) — a mesma peça no Meu Chat, no SK Jurídico HTML e no 🗄 Banco. Recebe QUALQUER coisa que veio dos seus apps e diz sozinho O QUE É e PARA ONDE VAI: - backup do Meu Chat (.json) · backup do SK Jurídico HTML / Assistente Jurídico (.json) - o "⬇ backup" do 🗄 Banco (todas as tabelas) ou o próprio banco lido direto (Neon).
No app original ele tinha estas funções/partes: vazio, quando, txtHtml, colunas, parse, pareceComando, media, deTabelas, detectar, formatoMarkdown.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 150 — `js/98-saldo-comum.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/saldo-comum.js`, 98 linhas)

```text
Crie js/98-saldo-comum.js. Ele faz: 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você coloca QUANTO DE CRÉDITO pôs em cada IA (ex.: US$ 5 no Claude). - A cada resposta: quanto custou (pelos tokens que a própria IA informa) e QUANTO AINDA RESTA. - 🔄 "Buscar preços de hoje": pega a tabela pública do OpenRouter (sem chave). Se não der, usa a tabela daqui.
No app original ele tinha estas funções/partes: ler, gravar, prov, norm, dolar, geminiPago, preco, registrar, fmt, reais, fmtR, restante, linha, atualizarPrecos, esc, painel, pintar.
Ele chamava estes endereços: https://openrouter.ai/api/v1/models. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 151 — `js/98-segredos.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/segredos.js`, 47 linhas)

```text
Crie js/98-segredos.js. Ele faz: 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem parar no chat, na IA nem na nuvem. Usado pelo Meu Chat e pelo SK Jurídico HTML. - ehSecreta(chave): true se for a chave "service_role", "sb_secret_…", token "sbp_…" etc. (A palavra "service_role" fica ESCONDIDA dentro da chave eyJ…: é preciso abrir a chave para ver.).
No app original ele tinha estas funções/partes: papelJwt, achar, tampar, ehSecreta.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 152 — `js/98-voz-conversa.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/lib/voz-conversa.js`, 202 linhas)

```text
Crie js/98-voz-conversa.js. Ele faz: 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/12) Igual ao do jurídico: botão grandão com as ondas; você fala, ela responde FALANDO (a voz natural do app: Francisco/Francisca ou a melhor do aparelho) e volta a escutar sozinha. Só para quando você diz "pode parar", "chega", "tchau" — ou toca em ⏹.
No app original ele tinha estas funções/partes: cfg, gravar, usarGravador, esc, ehCaca, PCx, ACOES, saldoTexto, transcrever, escutar, fim, nivel, mandar, instalar, sistema, mudar, bolha, mini.
Ele chamava estes endereços: https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 153 — `js/98-nuvem-embutida.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/js/nuvem-embutida.js`, 11 linhas)

```text
Crie js/98-nuvem-embutida.js. Ele faz: ☁️ SUPABASE EMBUTIDO (17/11 · 20/11: projeto do Maikon, conta maikonmg1@hotmail.com, chave publishable) Estas duas informações são PÚBLICAS de propósito (todo site que usa Supabase tem elas dentro). Quem protege os seus dados é o LOGIN (e-mail e senha) e a regra "cada um vê o seu" da tabela. Com elas aqui dentro, em qualquer aparelho o app abre a tela de login: e-mail + senha e pronto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 154 — `js/98-voz-francisco.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/voz-francisco.py`, 134 linhas)

```text
Crie js/98-voz-francisco.js. Ele faz: !/usr/bin/env python3 -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: _listar, _falar, Voz, _cabecalhos, do_OPTIONS, _json, _pedido, do_GET, do_POST, _tratar, log_message.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 155 — `js/98-monta-projeto.js` (era `client/public/ferramentas/cacabug/ferramentas/monta-projeto.js`, 3 linhas)

```text
Crie js/98-monta-projeto.js. Ele faz: Ferramenta do Caça-Bug 2.20 — veio do Mini SK (13/12).
No app original ele tinha estas funções/partes: esc, limpa, ehTexto, por, extrair, atual, pintar, mover, renomear, principal, resolver, refsDe, relatorio, b64, dataUrl, embutir, abrirPagina, juntar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 156 — `js/98-montar.js` (era `client/public/ferramentas/cacabug/ferramentas/montar.py`, 81 linhas)

```text
Crie js/98-montar.js. Ele faz: Monta ferramentas/*.js do Caça-Bug a partir dos HTML originais (sem mexer neles). Uso: python3 montar.py   (os originais ficam em /home/claude/cacabug-fontes e /home/claude).
No app original ele tinha estas funções/partes: fim_body, inserir_antes, libs_locais, importFiles.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 157 — `js/98-oficina-v4.js` (era `client/public/ferramentas/cacabug/ferramentas/oficina-v4.js`, 3 linhas)

```text
Crie js/98-oficina-v4.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: SK v4.html.
No app original ele tinha estas funções/partes: showSection, showLoader, hideLoader, processZip, loadFromGitHub, renderFileList, checkSingleFileIsDirty, openFile, filterFiles, saveCurrentFileChanges, downloadModifiedZip, setExtractorUrl, fetchViaProxy, runWebExtractor, showExtSubTab, renderExtractorOverview, renderExtractorScripts, renderExtractorText.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 158 — `js/98-playground.js` (era `client/public/ferramentas/cacabug/ferramentas/playground.js`, 3 linhas)

```text
Crie js/98-playground.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: Playground 10.html.
No app original ele tinha estas funções/partes: App, updateLineNumbers, saveCurrentTab, loadEditorContent, switchTab, updateTabs, switchMode, startQuickEdit, applyQuickEdit, cancelQuickEdit, togglePreviewSize, buildDocument, run, updatePreview, toggleAuto, autoSave, getSnippets, setSnippets.
Ele chamava estes endereços: https://api.openai.com/v1/chat/completions. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 159 — `js/98-preparador.js` (era `client/public/ferramentas/cacabug/ferramentas/preparador.js`, 3 linhas)

```text
Crie js/98-preparador.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: preparador.html.
O original usava as bibliotecas electron, path, fs, http: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 160 — `js/98-procurar.js` (era `client/public/ferramentas/cacabug/ferramentas/procurar.js`, 3 linhas)

```text
Crie js/98-procurar.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: procurar-substituir.html.
No app original ele tinha estas funções/partes: trocarAba, preencherAtalho, contarOcorrencias, fazerSubstituicao, copiarResultado, copiarMulti, usarComoEntrada, limparTudo, adicionarPar, removerPar, fazerMultiplo, limparMultiplo, atualizarHistorico, limparHistorico, escapeRegex, inputs, escolhe.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 161 — `js/98-projeto-lab.js` (era `client/public/ferramentas/cacabug/ferramentas/projeto-lab.js`, 3 linhas)

```text
Crie js/98-projeto-lab.js. Ele faz: Ferramenta do Caça-Bug — gerada a partir do HTML original (não edite aqui; edite o original e rode montar.py).
No app original ele tinha estas funções/partes: esc, tick, fmtSize, fmtDate, normPath, dirname, basename, extOf, joinPath, hex, inflate, mask, lineFinder, parseLenientJSON, langOf, sniff, zipEntries, parsePax.
Ele chamava estes endereços: https://api.anthropic.com/v1/messages, https://api.anthropic.com/v1/models?limit=100. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 162 — `js/98-pwa.js` (era `client/public/ferramentas/cacabug/ferramentas/pwa.js`, 3 linhas)

```text
Crie js/98-pwa.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: Pwa 2 (1).html.
No app original ele tinha estas funções/partes: mostrarToast, mudarAba, mostrarHistorico, fecharModal, API, Auth, carregarTemplate, gerarCodigoCustom, exemplo, corrigirCodigo, refatorarCodigo, validarCodigo, formatarCodigo, analisarCodigo, salvarArquivo, salvarHistorico, carregarHistorico, renderizarHistorico.
O original usava as bibliotecas express: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 163 — `js/98-raio-x-pasta.js` (era `client/public/ferramentas/cacabug/ferramentas/raio-x-pasta.js`, 3 linhas)

```text
Crie js/98-raio-x-pasta.js. Ele faz: Ferramenta do Caça-Bug 2.20 — veio do Mini SK (13/12).
No app original ele tinha estas funções/partes: esc, fmt, pausa, indiceZip, u64, bytesDe, SUSPEITO, montar, somar, linhaArq, pintar, baixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 164 — `js/98-raiox-pacotes.js` (era `client/public/ferramentas/cacabug/ferramentas/raiox-pacotes.js`, 3 linhas)

```text
Crie js/98-raiox-pacotes.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: 9.html.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 165 — `js/98-raiox-zip.js` (era `client/public/ferramentas/cacabug/ferramentas/raiox-zip.js`, 3 linhas)

```text
Crie js/98-raiox-zip.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: raio-x-zip-v25-11-A.html.
No app original ele tinha estas funções/partes: fmtB, u16, bytes, indice, nome, dadosDe, tampar, CRC, crc32, zipar, raioX, status, visitar, inputs, escolhe.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 166 — `js/98-raiox.js` (era `client/public/ferramentas/cacabug/ferramentas/raiox.js`, 3 linhas)

```text
Crie js/98-raiox.js. Ele faz: Ferramenta do Caça-Bug — vinda do Laboratório (16/11).
No app original ele tinha estas funções/partes: mascara, examinar, tam, tem, inflar, textoAscii, examinarExe, busca, temTexto, tela, mostrar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 167 — `js/98-restaurador.js` (era `client/public/ferramentas/cacabug/ferramentas/restaurador.js`, 3 linhas)

```text
Crie js/98-restaurador.js. Ele faz: Ferramenta do Caça-Bug 2.9 — veio do AI Studio (estava solta lá, sem falar com nada).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 168 — `js/98-scanner-pro.js` (era `client/public/ferramentas/cacabug/ferramentas/scanner-pro.js`, 3 linhas)

```text
Crie js/98-scanner-pro.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: 7.html.
No app original ele tinha estas funções/partes: inputs, escolhe.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 169 — `js/98-sem-chiclete.js` (era `client/public/ferramentas/cacabug/ferramentas/sem-chiclete.js`, 3 linhas)

```text
Crie js/98-sem-chiclete.js. Ele faz: Ferramenta do Caça-Bug 2.20 — veio do Mini SK (13/12).
No app original ele tinha estas funções/partes: rola, esc, analisar, consertar, pintar, baixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 170 — `js/98-triagem.js` (era `client/public/ferramentas/cacabug/ferramentas/triagem.js`, 3 linhas)

```text
Crie js/98-triagem.js. Ele faz: Ferramenta do Caça-Bug — gerada a partir do HTML original (não edite aqui; edite o original e rode montar.py).
No app original ele tinha estas funções/partes: renderLista, abrirConversa, conversaAtiva, renderMensagens, enviarMensagem, formatarHora, salvar, extOf, normPath, findPaths, compatible, sniffType, looksWindows, extForType, fnNames, computeSig, jaccard, speakerOf.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 171 — `js/98-tsx-para-html.js` (era `client/public/ferramentas/cacabug/ferramentas/tsx-para-html.js`, 3 linhas)

```text
Crie js/98-tsx-para-html.js. Ele faz: Ferramenta do Caça-Bug 2.20 — veio do Mini SK (13/12).
No app original ele tinha estas funções/partes: esc, norm, achar, resolver, ehPacote, pacoteDe, carregarBabel, b64, visita, useSk, createRoot, fazerMapa, usadas, montar, aviso, desc, pulo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 172 — `js/98-um-por-um.js` (era `client/public/ferramentas/cacabug/ferramentas/um-por-um.js`, 3 linhas)

```text
Crie js/98-um-por-um.js. Ele faz: Ferramenta do Caça-Bug 2.32 (17/12).
No app original ele tinha estas funções/partes: abrir, lerZip, importar, ghTok, b64txt, importarRepo, pega, ligarGH, grupo, desenhar, dir, juntarCaminho, achar, resolver, aliasesDe, calcular, fatiar, cfg.
Ele chamava estes endereços: https://raw.githubusercontent.com/, /proxy/ia, dados/x.json, /pc/verificar, http://127.0.0.1:, /pc/preparar-exe. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 173 — `js/98-zip.js` (era `client/public/ferramentas/cacabug/js/20-zip.js`, 120 linhas)

```text
Crie js/98-zip.js. Ele faz: Caça-Bug — 20-zip.js (o mesmo do Mini SK) Lê e cria arquivos .zip SEM biblioteca externa (funciona offline). Usa o descompactador que já vem no navegador (DecompressionStream).
No app original ele tinha estas funções/partes: CRC_TABLE, crc32, streamThrough, read, write.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 174 — `js/98-projeto.js` (era `client/public/ferramentas/cacabug/js/30-projeto.js`, 215 linhas)

```text
Crie js/98-projeto.js. Ele faz: Caça-Bug — 30-projeto.js Projetos: importar (.zip, arquivos soltos ou pasta), guardar no aparelho, escolher o projeto ativo e fazer o DIAGNÓSTICO RÁPIDO: - que tipo de projeto é (Replit, Vite/React, Expo, Capacitor, servidor, PWA);.
No app original ele tinha estas funções/partes: listar, pegar, entradasDe, guardar, escolher, apagar, arquivoZip, semExt, importarArquivos, texto, raizComum, mascara, examinarIndex, diagnostico, tem, consertarCaminhos.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 175 — `js/98-ferramentas.js` (era `client/public/ferramentas/cacabug/js/40-ferramentas.js`, 188 linhas)

```text
Crie js/98-ferramentas.js. Ele faz: Caça-Bug — 40-ferramentas.js Abre cada ferramenta (Cirurgião, Projeto Lab, Triagem, Perito…) DENTRO do app, sem mexer no jeito delas funcionarem: - entrega o projeto ativo automaticamente (não precisa importar de novo);.
No app original ele tinha estas funções/partes: REG, baixar, tenta, comKit, lista, porId, esperarHub, olha, criarFrame, noFrame, alimentar, abrir, abrirComparacao, guardarRelatorio, baixou, parecidaDe, montarLista, cartao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 176 — `js/98-organizar.js` (era `client/public/ferramentas/cacabug/js/45-organizar.js`, 54 linhas)

```text
Crie js/98-organizar.js. Ele faz: Caça-Bug — 45-organizar.js Aba 🗂️ Organizar: pega o projeto em uso (aquela pasta "embolada") e devolve tudo separado — usa js/lib/organizar-core.js.
No app original ele tinha estas funções/partes: montar, analisar, num, zipar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 177 — `js/98-limpo.js` (era `client/public/ferramentas/cacabug/js/46-limpo.js`, 92 linhas)

```text
Crie js/98-limpo.js. Ele faz: Caça-Bug 1.4 — 46-limpo.js · 🧼 ZIP LIMPO (16/11) Projeto baixado da Replit vem com tudo: node_modules, .git, .cache, .local, .upm, restos da Replit, logs… e às vezes senhas (.env). Aqui você escolhe o que tirar e o Caça-Bug guarda uma CÓPIA limpa. O original NUNCA muda.
No app original ele tinha estas funções/partes: raizDe, medir, abrir, marcados, conta, gerar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 178 — `js/98-abrir-github.js` (era `client/public/ferramentas/cacabug/js/47-abrir-github.js`, 220 linhas)

```text
Crie js/98-abrir-github.js. Ele faz: Caça-Bug 2.0 — 47-abrir-github.js (03/12) ▶ ABRIR O APP: roda um projeto guardado (HTML, como o jurídico) aqui dentro, sem servidor: os arquivos vão para um "disco de mentira" que o service worker entrega (vfs/<projeto>/...). Funciona no celular (página/APK) e no PC.
No app original ele tinha estas funções/partes: tipo, raizDe, escolherIndex, peso, swPronto, abrirApp, ler, mostrar, b64, slug, formGithub, fim, guardarGithub, passo, trabalhar, u8de64, trazerGithub, pintar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 179 — `js/98-repo.js` (era `client/public/ferramentas/cacabug/js/48-repo.js`, 19 linhas)

```text
Crie js/98-repo.js. Ele faz: Caça-Bug — 48-repo.js (05/12): ☁️ o repositório do GitHub como banco (SK_REPO). ⬆ manda o PROJETO EM USO (.zip, sem senhas .env); 📋 só a lista; ⬇ traz o que escolher e vira projeto aqui.
No app original ele tinha estas funções/partes: dia.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 180 — `js/98-relatorios.js` (era `client/public/ferramentas/cacabug/js/50-relatorios.js`, 50 linhas)

```text
Crie js/98-relatorios.js. Ele faz: Caça-Bug — 50-relatorios.js 📋 Relatórios guardados: cada análise fica salva no aparelho, com data, ferramenta e projeto. Não some quando você sai da ferramenta. Abrir · copiar · baixar · mandar (Drive/WhatsApp) · apagar.
No app original ele tinha estas funções/partes: guardar, listar, nomeArq, cabecalho, montar, zipTodos.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 181 — `js/98-comparar.js` (era `client/public/ferramentas/cacabug/js/60-comparar.js`, 244 linhas)

```text
Crie js/98-comparar.js. Ele faz: Caça-Bug — 60-comparar.js ⚖️ Comparar versões: escolha 2 ou mais projetos guardados e veja - a tabela de RECURSOS por versão (IA, voz, PDF, Word, DJEN…) ✓ / — - arquivos: só numa, só na outra, mudaram, iguais.
No app original ele tinha estas funções/partes: raizComum, indice, difLinhas, soEm, comparar, textoRelatorio, bloco, montar, html, det, ligar, verDiferenca, mostra.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 182 — `js/98-ia.js` (era `client/public/ferramentas/cacabug/js/70-ia.js`, 116 linhas)

```text
Crie js/98-ia.js. Ele faz: Caça-Bug — 70-ia.js · 🤖 IA O MEU CHAT aqui dentro: as suas chaves (Gemini, Groq, OpenRouter…), o 🦙 Ollama sozinho quando estiver ligado (no PC ou no Termux), voz, internet e fotos. Os botões 📎 colocam na caixa do chat o DIAGNÓSTICO, o PLANO, um RELATÓRIO.
No app original ele tinha estas funções/partes: quadro, mandar, esconderChaves, colar, precisaProjeto, CHAT_URL, carregarQuadro, por, trocarChat, acao, escolher, pintar, ajustarAltura, montar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 183 — `js/98-terminal.js` (era `client/public/ferramentas/cacabug/js/80-terminal.js`, 505 linhas)

```text
Crie js/98-terminal.js. Ele faz: Caça-Bug 1.4 — 80-terminal.js · 💻 TERMINAL DE VERDADE (16/11) O mesmo terminal do Laboratório (o que não cai): ▶ Ligar tudo · 🚀 Rodar · ⏹ Parar · 🦙 Ollama · 🗣 Voz Francisco · 🧰 Verificar e instalar · 🩺 Terminal parado? + 🔎 Análise (git log/diff, achar lixo, arquivos grandes, pacotes sem uso) e 🧼 Zip limpo.
No app original ele tinha estas funções/partes: espera, status, pst, carregarScript, carregarCss, prepararTela, escreverTela, enviar, tamanho, ligado, conectar, desconectar, copiar, nome, dentro, responder, corpo, andar.
O original usava as bibliotecas http, fs, path, os: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: ferramentas/ai-studio/kits/voz-francisco.py. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 184 — `js/98-janela-pc.js` (era `client/public/ferramentas/cacabug/js/janela-pc.js`, 20 linhas)

```text
Crie js/98-janela-pc.js. Ele faz: 🖥 JANELA DO PC (18/11) — igual ao Mini SK para PC: um botão para a janela ir de 📱 cara de celular → 📟 média → 🖥 tela cheia, e voltar. Só aparece no programa .exe.
No app original ele tinha estas funções/partes: ler, por, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 185 — `js/98-chat-eco.js` (era `client/public/ferramentas/cacabug/js/lib/chat-eco.js`, 4 linhas)

```text
Crie js/98-chat-eco.js. Ele faz: gerado por embutir.py: o app "eco" inteiro num texto, para abrir com srcdoc (funciona fora de um site).
No app original ele tinha estas funções/partes: est, uid, isMobile, escapeHtml, copyText, activeConv, MODULE_Storage, pacote, idb, salvarIdb, lerIdb, marcarSalvo, save, carregarIdb, saveSoon, load, aplicar, normMemory.
Ele chamava estes endereços: https://api.anthropic.com/v1/messages, http://127.0.0.1:, https://corsproxy.io/?, https://api.anthropic.com/v1/models?limit=100, https://google.serper.dev/search, http://127.0.0.1:7790/falar, kits/, dados/x.json, kits/servir.py, https://openrouter.ai/api/v1/models, https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 186 — `js/98-chat-oficial.js` (era `client/public/ferramentas/cacabug/js/lib/chat-oficial.js`, 4 linhas)

```text
Crie js/98-chat-oficial.js. Ele faz: gerado por embutir.py: o app "oficial" inteiro num texto, para abrir com srcdoc (funciona fora de um site).
No app original ele tinha estas funções/partes: abrir, req, loja, temFotos, semFotos, ligado, guardarSemInternet, subirPendentes, liberar, ocupa, codsDaNuvem, enxugar, papelJwt, achar, tampar, ehSecreta, traduzir, preparar.
Ele chamava estes endereços: http://127.0.0.1:11434/api/tags, /proxy/ia, https://corsproxy.io/?, https://openrouter.ai/api/v1/models, https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, https://api.github.com/repos/, docs/, https://google.serper.dev/search, https://api.tavily.com/search, https://api.search.brave.com/res/v1/web/search?count=8&country=BR&search_lang=pt-br&q=, https://r.jina.ai/, http://127.0.0.1:, https://api.github.com, voz-francisco.py. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 187 — `js/98-expo-core.js` (era `client/public/ferramentas/cacabug/js/lib/expo-core.js`, 192 linhas)

```text
Crie js/98-expo-core.js. Ele faz: expo-core.js — ☁️ Consertar um projeto EXPO para gerar APK pelo EAS Usado pelo Caça-Bug (Diagnóstico) e pelo Mini SK (painel ☁️ EAS). Junta o que os geradores antigos faziam separado (app.json, eas.json, autorizações, receita do GitHub) + limpeza da Replit, numa passada só.
No app original ele tinha estas funções/partes: json, raizDe, slugDe, ler, permissoes, tem, consertar, existe, tirarImg, limpa, base.
O original usava as bibliotecas fs: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 188 — `js/98-kits-embutidos.js` (era `client/public/ferramentas/cacabug/js/lib/kits-embutidos.js`, 3 linhas)

```text
Crie js/98-kits-embutidos.js. Ele faz: Kits do terminal embutidos (gerado) — funcionam mesmo abrindo o Caça-Bug como arquivo.
No app original ele tinha estas funções/partes: achar_site, porta_da_pasta, abrir_janela, main, Pagina, __init__, send_head, end_headers, log_message, juntar, ler, css, img, tipo_de, humano, onde, prioridade, ler_log.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 189 — `js/98-organizar-core.js` (era `client/public/ferramentas/cacabug/js/lib/organizar-core.js`, 347 linhas)

```text
Crie js/98-organizar-core.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: base, dir, ext, norm, slug, chaveConteudo, hash, assuntoDe, incompleto, ehModuloES, sintaxe, conversaColada, tentarConsertar, resumo, cortar, add, analisar, relatorio.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 190 — `js/98-plano-core.js` (era `client/public/ferramentas/cacabug/js/lib/plano-core.js`, 171 linhas)

```text
Crie js/98-plano-core.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: ext, uniq, normRota, arvore, andar, gerar, chave, dedup, temRota, tem, markdown, tab.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 191 — `js/98-sk-repo.js` (era `client/public/ferramentas/cacabug/js/lib/sk-repo.js`, 90 linhas)

```text
Crie js/98-sk-repo.js. Ele faz: ☁️ REPOSITÓRIO COMO BANCO — comum aos apps (05/12) Igual ao da Replit: você põe o token do GitHub UMA vez, e: • ⬆ Mandar: guarda uma cópia (backup ou projeto) num repositório PRIVADO seu (sk-dados), numa pasta por app; • 📋 A lista: aparece só o NOME, o tamanho — nada é baixado, nada fica guardado no aparelho;.
No app original ele tinha estas funções/partes: ler, gravar, esc, tam, repoPronto, b64, mandar, listar, trazer, apagar, instalar, painel, pintar, msg, lista.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 192 — `js/98-tema.js` (era `client/public/ferramentas/cacabug/js/tema.js`, 44 linhas)

```text
Crie js/98-tema.js. Ele faz: 🎨 TEMA — trocar as cores do app (18/11). O mesmo arquivo em todos os apps do Maikon. Escuro (o de sempre) · Claro · Alto contraste (letra bem branca no preto) · Papel (sépia, cansa menos a vista). Cada app diz quais são as cores dele (window.TEMA_APP) e onde fica o botão 🎨. Fica guardado neste aparelho. Não muda nada do projeto, só as cores da tela.
No app original ele tinha estas funções/partes: ler, aplicar, menu, fora, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 193 — `js/98-base.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/00-base.js`, 95 linhas)

```text
Crie js/98-base.js. Ele faz: Estúdio de Histórias — 00-base.js: peças comuns (banco no aparelho, avisos, abas).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 194 — `js/98-ia.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/10-ia.js`, 73 linhas)

```text
Crie js/98-ia.js. Ele faz: Estúdio de Histórias — 10-ia.js: chama a IA (Gemini, Groq, OpenRouter ou compatível).
No app original ele tinha estas funções/partes: buscar.
Ele chamava estes endereços: /proxy/ia, https://corsproxy.io/?, https://generativelanguage.googleapis.com/v1beta/models/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 195 — `js/98-caso.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/20-caso.js`, 181 linhas)

```text
Crie js/98-caso.js. Ele faz: Estúdio de Histórias — 20-caso.js: contar o caso (falando ou escrevendo) e pedir o roteiro à IA.
No app original ele tinha estas funções/partes: parar, sistema, roteiroModelo, passo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 196 — `js/98-roteiro.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/30-roteiro.js`, 57 linhas)

```text
Crie js/98-roteiro.js. Ele faz: Estúdio de Histórias — 30-roteiro.js: ver e mudar as cenas do roteiro.
No app original ele tinha estas funções/partes: pintar, textoRoteiro.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 197 — `js/98-voz.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/40-voz.js`, 386 linhas)

```text
Crie js/98-voz.js. Ele faz: Estúdio de Histórias — 40-voz.js: quem narra cada cena. 🎙️ a sua voz (gravada no teleprompter e melhorada sozinha) · 🤖 voz da IA (Gemini) · 💻 vozes da Microsoft · 📂 áudio pronto.
No app original ele tinha estas funções/partes: limparUrls, modo, receita, autoMelhorar, porAudio, melhorarCena, voltarOriginal, painel, statusFrancisco, pintar, pararFluxo, tipoAudio, gravar, escolherArquivos, vozBoa, previa, lerGemini, gerarCena.
Ele chamava estes endereços: voz-francisco.py. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 198 — `js/98-som.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/42-som.js`, 146 linhas)

```text
Crie js/98-som.js. Ele faz: Estúdio de Histórias — 42-som.js: deixar a voz gravada limpa e "de locutor" (tudo no aparelho, sem internet). Passos: tira o ruído de fundo (aprende o chiado nos trechos mais baixos), corta os silêncios das pontas, equaliza (corpo, tira o "abafado", dá presença e brilho), comprime, iguala o volume e, se quiser, põe uma sala leve.
No app original ele tinha estas funções/partes: fft, tirarRuido, aparar, salaImpulso.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 199 — `js/98-voz-ia.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/44-voz-ia.js`, 203 linhas)

```text
Crie js/98-voz-ia.js. Ele faz: Estúdio de Histórias — 44-voz-ia.js: outras vozes para narrar. 🤖 Voz da IA do Google (Gemini TTS, direto no app, com a sua chave do Gemini) 💻 Vozes da Microsoft (Antonio, Francisca, Thalita) por um programinha no PC ou no Termux (edge-tts, grátis).
No app original ele tinha estas funções/partes: cfg, gerar, Ponte, cabecalhos, do_OPTIONS, do_GET, do_POST, log_message, pasta_saida, main.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 200 — `js/98-musica.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/46-musica.js`, 96 linhas)

```text
Crie js/98-musica.js. Ele faz: Estúdio de Histórias — 46-musica.js: música de fundo criada pelo próprio app, conforme o clima da história. É gerada na hora (sintetizador): não tem direitos autorais, pode usar no YouTube sem problema.
No app original ele tinha estas funções/partes: nota, sala, tom, piano.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 201 — `js/98-voz-clonada.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/47-voz-clonada.js`, 102 linhas)

```text
Crie js/98-voz-clonada.js. Ele faz: Estúdio de Histórias — 47-voz-clonada.js: 🧬 a SUA voz falando qualquer texto (no PC, com o voz-clonada.py). 1) grava uma amostra de ~40 s lendo o texto da tela; 2) o app limpa o ruído; 3) manda para o programa do PC; 4) qualquer cena sai com a sua voz, em português.
No app original ele tinha estas funções/partes: status.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 202 — `js/98-imagens.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/50-imagens.js`, 104 linhas)

```text
Crie js/98-imagens.js. Ele faz: Estúdio de Histórias — 50-imagens.js: uma imagem para cada cena (criada com IA ou escolhida por você).
No app original ele tinha estas funções/partes: painel, pintar, reduzir, porImagem.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 203 — `js/98-imagens-ia.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/52-imagens-ia.js`, 64 linhas)

```text
Crie js/98-imagens-ia.js. Ele faz: Estúdio de Histórias — 52-imagens-ia.js: criar imagens com IA, adaptadas ao caso de cada cena. 🎨 Pollinations (grátis, sem chave) ou 🍌 Gemini (com a sua chave do Gemini).
No app original ele tinha estas funções/partes: cfg, promptDaCena.
Ele chamava estes endereços: https://generativelanguage.googleapis.com/v1beta/models/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 204 — `js/98-video.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/60-video.js`, 255 linhas)

```text
Crie js/98-video.js. Ele faz: Estúdio de Histórias — 60-video.js: junta voz + imagens + legenda e grava o vídeo (no próprio aparelho).
No app original ele tinha estas funções/partes: palavras, durSemVoz, resumo, opcoesMusica, climaEscolhido, pedacosLegenda, tokensEnfase, desenharLegenda, desenharImagem, escurecerBaixo, desenharTitulo, tipoVideo, aviso, quadro.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 205 — `js/98-config.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/70-config.js`, 92 linhas)

```text
Crie js/98-config.js. Ele faz: Estúdio de Histórias — 70-config.js: chave da IA e projeto.
No app original ele tinha estas funções/partes: mostrar, baseOllama, mostrarOllama, gravar, pinta, add, ping.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 206 — `js/98-arrumar.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/75-arrumar.js`, 45 linhas)

```text
Crie js/98-arrumar.js. Ele faz: Estúdio de Histórias — 75-arrumar.js: 🧰 Arrumar tudo / 🧹 Faxina. PC (programa do Estúdio): abre uma janela preta que roda tudo. Celular: manda o programinha para o Termux (ttyd, porta 7681) e mostra a saída aqui.
No app original ele tinha estas funções/partes: msg, rodar, ensina, manda, espera.
Ele chamava estes endereços: kits/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 207 — `js/98-inicio.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/js/90-inicio.js`, 37 linhas)

```text
Crie js/98-inicio.js. Ele faz: Estúdio de Histórias — 90-inicio.js: abre o último projeto e liga as abas.
No app original ele tinha estas funções/partes: lista, abrir, novo, iniciar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 208 — `js/98-voz-clonada.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/voz-clonada.py`, 140 linhas)

```text
Crie js/98-voz-clonada.js. Ele faz: -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: carregar, partes, falar, Voz, cab, json, do_OPTIONS, do_GET, do_POST, log_message.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 209 — `js/98-voz-francisco.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/voz-francisco.py`, 134 linhas)

```text
Crie js/98-voz-francisco.js. Ele faz: !/usr/bin/env python3 -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: _listar, _falar, Voz, _cabecalhos, do_OPTIONS, _json, _pedido, do_GET, do_POST, _tratar, log_message.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 210 — `js/98-casca.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/00-casca.js`, 328 linhas)

```text
Crie js/98-casca.js. Ele faz: js/00-casca.js.
No app original ele tinha estas funções/partes: Shell, triggerAutoSave, restoreSession, navigate, openTab, activateTab, closeTab, renderTabs, toast, openModal, closeModal, updateStatusBar, updateBadges, updateSidebarInfo, startClock, tick, checkPreviousSession, setState.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 211 — `js/98-importar.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/02-importar.js`, 746 linhas)

```text
Crie js/98-importar.js. Ele faz: js/02-importar.js.
No app original ele tinha estas funções/partes: loadLibs, Importer, getIcon, isTextFile, formatSize, showProgress, logProgress, hideProgress, initDropZone, openFolderPicker, openFilePicker, processFolderFiles, processFiles, processZip, processTar, parseTar, readTarString, processGz.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 212 — `js/98-dependencias.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/03-dependencias.js`, 733 linhas)

```text
Crie js/98-dependencias.js. Ele faz: js/03-dependencias.js.
No app original ele tinha estas funções/partes: DepsAnalyzer, translateDesc, classifyDep, getCDNTag, hasCDN, analyze, addDep, renderSummary, setText, renderPkgTabs, setPkg, setFilter, filterDeps, renderDeps, renderDepCard, labelRelevance, showToolbar, showMonorepoBanner.
Ele chamava estes endereços: https://registry.npmjs.org/${dep.name}/latest, https://registry.npmjs.org/${name}/latest. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 213 — `js/98-analisar.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/04-analisar.js`, 816 linhas)

```text
Crie js/98-analisar.js. Ele faz: js/04-analisar.js.
No app original ele tinha estas funções/partes: CodeAnalyzer, analyze, detectFrameworks, detectBugs, detectConsoleLogs, detectRoutes, buildStructureMap, renderSummary, setText, renderFrameworks, renderBugs, labelBugType, setBugFilter, renderConsoleLogs, renderRoutes, renderRoutesPanel, routeCardHTML, setRouteFilter.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 214 — `js/98-plano.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/05-plano.js`, 717 linhas)

```text
Crie js/98-plano.js. Ele faz: js/05-plano.js.
No app original ele tinha estas funções/partes: Planner, setPlanType, toggleSection, setProgress, hideProgress, tick, generate, genOverview, genTech, genStructure, genDeps, row, genRoutes, genBugs, genModules, renderModulesMD, genSteps, genSetupScripts.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 215 — `js/98-05a-markdown.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/05a-markdown.js`, 70 linhas)

```text
Crie js/98-05a-markdown.js. Ele faz: js/05a-markdown.js.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 216 — `js/98-scripts.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/06-scripts.js`, 752 linhas)

```text
Crie js/98-scripts.js. Ele faz: js/06-scripts.js.
No app original ele tinha estas funções/partes: ScriptGen, toggleOpt, setTab, generate, collectDirs, collectKeyFiles, genBAT, genSH, genPS1, genMakefile, dirs_for_make, buildPackageJSON, buildGitignore, buildEnvExample, renderScript, highlightScript.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 217 — `js/98-06b-scripts-fim.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/06b-scripts-fim.js`, 188 linhas)

```text
Crie js/98-06b-scripts-fim.js. Ele faz: js/06b-scripts-fim.js.
No app original ele tinha estas funções/partes: patchScriptGen, highlightScript, copyScript, downloadBAT, downloadSH, downloadPS1, downloadMakefile, downloadAll, _dl.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 218 — `js/98-terminal.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/07-terminal.js`, 784 linhas)

```text
Crie js/98-terminal.js. Ele faz: js/07-terminal.js.
No app original ele tinha estas funções/partes: Terminal, initEnv, handleKey, runInput, runCmd, cmdHelp, cmdClear, cmdLs, cmdPwd, cmdCd, cmdCat, cmdEcho, cmdNode, cmdNpm, cmdNpx, cmdGit, cmdEnv, cmdWhoami.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 219 — `js/98-07a-busca-npm.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/07a-busca-npm.js`, 168 linhas)

```text
Crie js/98-07a-busca-npm.js. Ele faz: js/07a-busca-npm.js.
No app original ele tinha estas funções/partes: NpmSearch, search, renderResults, translateDesc, install, setupLiveSearch.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 220 — `js/98-exportar.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/08-exportar.js`, 774 linhas)

```text
Crie js/98-exportar.js. Ele faz: js/08-exportar.js.
No app original ele tinha estas funções/partes: Exporter, updateSummary, setProgress, hideProgress, tick, addHistory, renderHistory, exportPlan, copyPlan, exportBugs, copyBugs, exportDeps, exportDepsJSON, copyDeps, exportRoutes, exportRoutesJSON, copyRoutes, exportStructure.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 221 — `js/98-integracao.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/09-integracao.js`, 653 linhas)

```text
Crie js/98-integracao.js. Ele faz: js/09-integracao.js.
No app original ele tinha estas funções/partes: Integration, init, updateClock, updateStatusBar, setupKeyboardShortcuts, setupGlobalDrop, showDropOverlay, hideDropOverlay, setupStateWatcher, onStateChange, markFlowDone, updateWelcomeFlow, updateBugBadge, patchShellToast, showToast, closeToast, patchShellBadges, patchShellNavigate.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 222 — `js/98-celular.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/10-celular.js`, 20 linhas)

```text
Crie js/98-celular.js. Ele faz: js/10-celular.js.
No app original ele tinha estas funções/partes: celular, alternar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 223 — `js/98-lab-base.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/11-lab-base.js`, 149 linhas)

```text
Crie js/98-lab-base.js. Ele faz: js/11-lab-base.js.
No app original ele tinha estas funções/partes: ehBinario, arquivos, binarios, lista, tipo, pasta, normalizar, raizComum, resolver, raizDoArquivo, resolverApelido, achar, tem, nomePacote, referencias, add, refsJS, mapa.
O original usava as bibliotecas x: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 224 — `js/98-lab-mapa.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/12-lab-mapa.js`, 148 linhas)

```text
Crie js/98-lab-mapa.js. Ele faz: js/12-lab-mapa.js.
No app original ele tinha estas funções/partes: tela, listar, detalhe, link, arvore, extrair, mermaid, relatorio, verCodigo, desmontar, previa, pesquisar, ver.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 225 — `js/98-lab-previa.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/13-lab-previa.js`, 288 linhas)

```text
Crie js/98-lab-previa.js. Ele faz: js/13-lab-previa.js.
No app original ele tinha estas funções/partes: pegarConversor, temJSX, urlPacote, blobURL, urlBinario, urlDe, prepararJS, reescreverImports, ehTailwindCSS, prepararCSS, montarPagina, candidatos, tela, listarExtras, mostrarLog, mostrarConsole, rodar, rodarColado.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 226 — `js/98-lab-pesquisa.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/14-lab-pesquisa.js`, 160 linhas)

```text
Crie js/98-lab-pesquisa.js. Ele faz: js/14-lab-pesquisa.js.
No app original ele tinha estas funções/partes: mil, json, enc, semInternet, dados, pesquisar, info, cdn, comparar, col, linha, alternativas, substitutos, ajuda.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 227 — `js/98-lab-comparar.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/15-lab-comparar.js`, 208 linhas)

```text
Crie js/98-lab-comparar.js. Ele faz: js/15-lab-comparar.js.
No app original ele tinha estas funções/partes: diff, norm, trechos, htmlDiff, mdDiff, tela, opcoes, entrada, mostrar, arquivos, colados, semTopo, projetos, textoMD, baixarMD, copiarMD.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 228 — `js/98-15a-tar.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/15a-tar.js`, 45 linhas)

```text
Crie js/98-15a-tar.js. Ele faz: js/15a-tar.js.
No app original ele tinha estas funções/partes: ehTar, descompactar, texto, octal, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 229 — `js/98-lab-ferramentas.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/16-lab-ferramentas.js`, 82 linhas)

```text
Crie js/98-lab-ferramentas.js. Ele faz: js/16-lab-ferramentas.js.
No app original ele tinha estas funções/partes: bytes, tela, cartao, achar, abrirAqui, telaPropria, kit.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 230 — `js/98-lab-termux.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/17-lab-termux.js`, 379 linhas)

```text
Crie js/98-lab-termux.js. Ele faz: LABORATÓRIO 2 — 17-lab-termux.js · 💻 TERMINAL DE VERDADE (16/11) Trocado pelo terminal ATUAL do Laboratório (o que não cai): ▶ Ligar tudo · 🚀 Rodar · ⏹ Parar · 🦙 Ollama · 🗣 Voz Francisco · 🧰 Verificar e instalar · 🩺 Terminal parado? - No celular: Termux (ttyd ws://127.0.0.1:7681/ws + ponte de arquivos 7683).
No app original ele tinha estas funções/partes: espera, status, pst, carregarScript, carregarCss, prepararTela, escreverTela, enviar, tamanho, ligado, conectar, desconectar, copiar, nome, dentro, responder, corpo, andar.
O original usava as bibliotecas http, fs, path, os: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: ../../../ai-studio/kits/voz-francisco.py. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 231 — `js/98-lab-desmontar.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/js/18-lab-desmontar.js`, 462 linhas)

```text
Crie js/98-lab-desmontar.js. Ele faz: js/18-lab-desmontar.js.
No app original ele tinha estas funções/partes: comPonte, explicar, lerJS, ehBiblioteca, nomesDoTopo, analisar, linhaDe, slug, picar, pad, nomeDoPedaco, dividirScript, secaoDe, pedaco, agrupar, rodarEm, ouvir, plano.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 232 — `js/98-base.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/00-base.js`, 28 linhas)

```text
Crie js/98-base.js. Ele faz: Laboratório — 00-base.js: peças comuns (LB).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 233 — `js/98-banco.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/10-banco.js`, 25 linhas)

```text
Crie js/98-banco.js. Ele faz: Laboratório — 10-banco.js: os projetos guardados no aparelho (IndexedDB), cada um SEPARADO e com nome. Projeto = { id, nome, criado, origem, arquivos: { caminho: { t: texto } | { b: tamanho-binário } } }.
No app original ele tinha estas funções/partes: abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 234 — `js/98-importar.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/20-importar.js`, 65 linhas)

```text
Crie js/98-importar.js. Ele faz: Laboratório — 20-importar.js: traz um projeto (.zip, .tar.gz, pasta, um HTML só, vários arquivos, código colado).
No app original ele tinha estas funções/partes: decodificar, registro, semTopo, lerTar, str, deCompactado, guardar, nomeSem.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 235 — `js/98-analise.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/30-analise.js`, 178 linhas)

```text
Crie js/98-analise.js. Ele faz: Laboratório — 30-analise.js: lê o projeto INTEIRO (vários arquivos ou um HTML só) e descobre: os arquivos, como cada página carrega, as funções (o que fazem, quem chama quem), as ligações entre arquivos, dependências, rotas, e os problemas. O "motor" das funções é o do 🔪 Desmontar.
No app original ele tinha estas funções/partes: explicar, tipoArq, ehBiblioteca, linhaDe, lerJS, analisarCodigo, importsPorTexto, resolver, tenta, prob, tem.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 236 — `js/98-plano.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/40-plano.js`, 93 linhas)

```text
Crie js/98-plano.js. Ele faz: Laboratório — 40-plano.js: o PLANO MACRO do projeto, em .md (para ler aqui e para levar para a IA).
No app original ele tinha estas funções/partes: arvore, andar, inl, cel.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 237 — `js/98-comparar.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/50-comparar.js`, 119 linhas)

```text
Crie js/98-comparar.js. Ele faz: Laboratório — 50-comparar.js: ⚖️ A (o que funciona) × B (o que não funciona), lado a lado. Mostra arquivos novos/sumidos/mudados, as funções que mudaram e os problemas que só existem em B.
No app original ele tinha estas funções/partes: diff, norm, ladoAlado, lin, chave, linhaF.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 238 — `js/98-ferramentas.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/60-ferramentas.js`, 176 linhas)

```text
Crie js/98-ferramentas.js. Ele faz: Laboratório — 60-ferramentas.js: 🧰 AS SUAS FERRAMENTAS NUM LUGAR SÓ. Cada ferramenta é um HTML que funciona sozinho (pasta ferramentas/). Abre aqui dentro e continua guardando os próprios dados. "↗ Tela própria" abre numa aba só dela.
No app original ele tinha estas funções/partes: achar, cartao, tela, abrir, podeMandar, zipDoProjeto, soltos, tipo, mandar, encaixar, PCx, botaoRodar, rodar, kit.
Ele chamava estes endereços: kits/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 239 — `js/98-ia.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/70-ia.js`, 63 linhas)

```text
Crie js/98-ia.js. Ele faz: Laboratório — 70-ia.js: 🤖 IA — o MEU CHAT aqui dentro (chat livre, do jeito da última versão): as suas chaves (Gemini, Groq, OpenRouter…), o 🦙 Ollama sozinho quando estiver ligado, voz natural, memória, internet e fotos. Os botões 📎 colocam na caixa do chat o PLANO do projeto, a MEMÓRIA dele, a COMPARAÇÃO A × B.
No app original ele tinha estas funções/partes: quadro, mandar, esconderChaves, colar, tela, pintarNome, acao, pintar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 240 — `js/98-memoria.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/75-memoria.js`, 56 linhas)

```text
Crie js/98-memoria.js. Ele faz: Laboratório — 75-memoria.js: 📒 MEMÓRIA — o caderno de cada projeto (e um caderno geral). O que é o projeto, o que já funciona, o que falta, as decisões e os erros já resolvidos. Salva sozinho enquanto você escreve (fica guardado neste aparelho, neste navegador). 📎 manda para a 🤖 IA junto com a pergunta, para ela não se perder.
No app original ele tinha estas funções/partes: chave, ler, gravar, idAtual, tela.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 241 — `js/98-terminal.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/80-terminal.js`, 376 linhas)

```text
Crie js/98-terminal.js. Ele faz: Laboratório — 80-terminal.js: 💻 TERMINAL DE VERDADE — com a MESMA lógica do Mini SK (a que não cai): 📱 TERMUX (celular): conecta no ttyd (ws://127.0.0.1:7681/ws), religa sozinho se cair, e liga a ponte de arquivos em PEDACINHOS (antes ia numa linha gigante e o Termux derrubava a conexão); se a ponte cair, religa sozinha. Instala o Node sozinho na 1ª vez.
No app original ele tinha estas funções/partes: espera, status, pst, carregarScript, carregarCss, prepararTela, escreverTela, enviar, tamanho, ligado, conectar, desconectar, copiar, nome, dentro, responder, corpo, andar.
O original usava as bibliotecas http, fs, path, os: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: ../ai-studio/kits/voz-francisco.py. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 242 — `js/98-lab-ponte.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/90-lab-ponte.js`, 49 linhas)

```text
Crie js/98-lab-ponte.js. Ele faz: Laboratório — 90-lab-ponte.js: a "tomada" que deixa as ferramentas do Laboratório ANTIGO (19/10) — 🔪 Desmontar, 🗺️ Mapa e 🧪 Prévia de vários arquivos — funcionarem aqui dentro, sem mexer nelas. Elas pediam um "Shell" (o miolo do app antigo). Aqui o Shell é de mentirinha e conversa com o LB.
No app original ele tinha estas funções/partes: arquivosDoAtual, criarProjeto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 243 — `js/98-lab-base.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/91-lab-base.js`, 146 linhas)

```text
Crie js/98-lab-base.js. Ele faz: 91-lab-base.js (veio do Laboratório antigo) — o que ele entende como "um arquivo chama o outro": - HTML:  <script src>, <link href>, <img src>, <iframe src>, <a href="x.html"> - JS/TS: import … from 'x', import('x'), require('x'), export … from 'x' - CSS:   @import 'x', url(x).
No app original ele tinha estas funções/partes: ehBinario, arquivos, binarios, lista, tipo, pasta, normalizar, raizComum, resolver, raizDoArquivo, resolverApelido, achar, tem, nomePacote, referencias, add, refsJS, mapa.
O original usava as bibliotecas x: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 244 — `js/98-lab-mapa.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/92-lab-mapa.js`, 149 linhas)

```text
Crie js/98-lab-mapa.js. Ele faz: js/12-lab-mapa.js.
No app original ele tinha estas funções/partes: tela, listar, detalhe, link, arvore, extrair, mermaid, relatorio, verCodigo, desmontar, previa, pesquisar, ver.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 245 — `js/98-lab-previa.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/93-lab-previa.js`, 289 linhas)

```text
Crie js/98-lab-previa.js. Ele faz: js/13-lab-previa.js.
No app original ele tinha estas funções/partes: pegarConversor, temJSX, urlPacote, blobURL, urlBinario, urlDe, prepararJS, reescreverImports, ehTailwindCSS, prepararCSS, montarPagina, candidatos, tela, listarExtras, mostrarLog, mostrarConsole, rodar, rodarColado.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 246 — `js/98-lab-desmontar.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/94-lab-desmontar.js`, 463 linhas)

```text
Crie js/98-lab-desmontar.js. Ele faz: js/18-lab-desmontar.js.
No app original ele tinha estas funções/partes: comPonte, explicar, lerJS, ehBiblioteca, nomesDoTopo, analisar, linhaDe, slug, picar, pad, nomeDoPedaco, dividirScript, secaoDe, pedaco, agrupar, rodarEm, ouvir, plano.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 247 — `js/98-fatiador.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/95-fatiador.js`, 598 linhas)

```text
Crie js/98-fatiador.js. Ele faz: Laboratório — 95-fatiador.js: ✂️ FATIADOR INTELIGENTE Pega um arquivo grande (HTML, JS, TS, TSX, JSX, CSS, Python, MD) e corta em FATIAS do tamanho que você escolher (50 a 500 linhas), SEM cortar no meio de uma função: ele só corta entre um bloco e outro (a leitura dos blocos é a mesma do Fatiador do Mini SK, que sabe pular textos, comentários e regex).
No app original ele tinha estas funções/partes: lineStates, nameOfJs, splitByStarts, pullComments, splitJs, tryBase, short, splitCss, splitPy, splitMd, splitPlain, splitHtml, push, langOf, slice, rejoin, cerca, porDentro.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 248 — `js/98-recuperar.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/96-recuperar.js`, 178 linhas)

```text
Crie js/98-recuperar.js. Ele faz: Laboratório — 96-recuperar.js: ♻️ RECUPERADOR DE BACKUP Abre os backups .json dos seus apps antigos (Exportar Backup, LocalStorage, playground, Iara, SK Editor, AI Code Studio…) e o snippets.csv da Replit, ACHA os códigos, páginas e conversas guardados lá dentro e transforma em ARQUIVOS de verdade: vira projeto do Laboratório, .zip ou .md.
No app original ele tinha estas funções/partes: tirarSegredos, pareceCodigo, tipoDe, limpo, ehB64, deB64, talvezJSON, add, conversaMD, nomeDe, textoDe, linhaSecreta, andar, lerCSV, recuperar, tela, mostrar, pintar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 249 — `js/98-96e-editar.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/96e-editar.js`, 89 linhas)

```text
Crie js/98-96e-editar.js. Ele faz: Laboratório — 96e-editar.js: ✏️ EDITAR (04/12) O que faltava para CONSERTAR sozinho: abrir qualquer arquivo do projeto, mudar, salvar, procurar e trocar em TODOS os arquivos, criar/renomear/apagar arquivo, ver na 🧪 Prévia e BAIXAR O PROJETO CONSERTADO (.zip).
No app original ele tinha estas funções/partes: proj, textos, salvarProjeto, tela, pintarLista, abrir, achar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 250 — `js/98-96f-ponte-studio.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/96f-ponte-studio.js`, 21 linhas)

```text
Crie js/98-96f-ponte-studio.js. Ele faz: Laboratório — 96f-ponte-studio.js (04/12-C) Deixa o 💬 AI Studio (aba 🤖 IA) pegar o PROJETO ESCOLHIDO aqui em cima, do mesmo jeito que pega o do Caça-Bug: no código, 📦 Projeto → "📁 O projeto em uso". Só texto vai (o Laboratório não guarda imagens, só o tamanho delas).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 251 — `js/98-96g-repo.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/96g-repo.js`, 19 linhas)

```text
Crie js/98-96g-repo.js. Ele faz: Laboratório — 96g-repo.js (05/12): ☁️ o repositório do GitHub como banco (SK_REPO). ⬆ manda o PROJETO ESCOLHIDO (.zip dos arquivos de texto); 📋 só a lista; ⬇ traz o que escolher e vira projeto aqui.
No app original ele tinha estas funções/partes: dia.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 252 — `js/98-brincar.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/97-brincar.js`, 249 linhas)

```text
Crie js/98-brincar.js. Ele faz: Laboratório — 97-brincar.js: 🧸 BRINCAR (o laboratório de brinquedo, para APRENDER) 📥 Caixa: joga todos os seus códigos (arquivos, .zip, backups .json/.csv, o projeto escolhido) num lugar só. 🔁 Repetidos: acha os iguais e os QUASE iguais (versão 1, versão 2…) e marca ⭐ a mais completa. "Ficar só com a ⭐" manda as outras para a pasta lixeira/ da caixa — nada é apagado.
No app original ele tinha estas funções/partes: caixa, brinquedos, nomeCurto, limpo, ICONE, normal, guardar, familias, raiz, tri, simCurto, sim, ext, comoPagina, esc, tomada, injetar, memoriaDe.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 253 — `js/98-combinar.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/98-combinar.js`, 218 linhas)

```text
Crie js/98-combinar.js. Ele faz: Laboratório — 98-combinar.js: 🧬 COMBINAR — pegar pedaços de códigos diferentes e montar um código novo. 1) Ele lê TODOS os seus projetos do Laboratório (inclusive o que o 🔪 Desmontar e o ✂️ Fatiador separaram) e lista cada pedaço: funções, variáveis, classes — com o que cada um faz, o que ele USA e de quais elementos da tela (ids) ele precisa.
No app original ele tinha estas funções/partes: parse, nomesDoPadrao, usos, andar, explicar, idsUsados, scriptsDe, lerTudo, NAVEGADOR, resolver, fichaMD, linha, htmlDosProjetos, montar, tela, ler, pintar, pintarCesta.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 254 — `js/98-98w-desembrulhar.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/98w-desembrulhar.js`, 127 linhas)

```text
Crie js/98-98w-desembrulhar.js. Ele faz: Laboratório — 98w-desembrulhar.js: 📦 DESEMBRULHAR — tira de volta os códigos HTML que um "montador" guardou DENTRO de um HTML só (cada um virava uma aba). Serve para recuperar ferramentas que você só tem nesse formato juntado (o original separado se perdeu). Procura em todo lugar onde um montador costuma esconder:.
No app original ele tinha estas funções/partes: ehHTML, pareceB64, deB64, tituloDe, procurarNoJS, andar, procurar, rec, desembrulhar, add, tela, rodar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 255 — `js/98-98x-raiox.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/98x-raiox.js`, 236 linhas)

```text
Crie js/98-98x-raiox.js. Ele faz: Laboratório — 98x-raiox.js: 🔍 RAIO-X DE APK e de .EXE (e de zip de projeto) Abre um .apk (ou .zip/.aab) SEM instalar, olha por dentro e faz um RELATÓRIO em português: - que tipo de app é (Capacitor, Cordova, React Native, Flutter, site embrulhado…); - se ele só abre um SITE da internet (server.url) — aí "funciona sem servidor" porque usa o servidor de lá;.
No app original ele tinha estas funções/partes: mascara, examinar, tam, tem, inflar, textoAscii, examinarExe, busca, temTexto, tela, mostrar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 256 — `js/98-98x2-raiox-mais.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/98x2-raiox-mais.js`, 190 linhas)

```text
Crie js/98-98x2-raiox-mais.js. Ele faz: Laboratório — 98x2-raiox-mais.js: 🔍 RAIO-X, parte 2 (17/11) — tirar informação de BUILD e de APK O build (a pasta dist, ou a tela dentro do APK) vem "embolado": tudo espremido numa linha só, às vezes num arquivo, às vezes em 50. Mesmo assim dá para tirar muita coisa: 📖 Frases em português — os textos da tela, as mensagens de erro e de aviso (ficam legíveis no build).
No app original ele tinha estas funções/partes: literais, pareceClasse, frasesDe, promptsDe, limparCaminho, originaisDe, desembolar, ind, quebrou, analisar, andar, conjunto, dif, comparar, bloco.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 257 — `js/98-98y-grupos.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/98y-grupos.js`, 154 linhas)

```text
Crie js/98-98y-grupos.js. Ele faz: Laboratório — 98y-grupos.js: 🧩 GRUPOS — seus códigos HTML trabalhando JUNTOS (a ideia do Caça-Bug, sem montar.py). - Crie um grupo (ex.: 🧹 Limpeza, 💾 Backup, ⚖️ Comparação) e ponha nele os seus códigos .html. - Cada grupo tem uma 🧺 MESA: os arquivos que circulam entre os códigos. - 📤 ENTREGAR: pega um arquivo da mesa e coloca DENTRO do código, como se você tivesse tocado em.
No app original ele tinha estas funções/partes: grupos, grupo, ferramentas, mesa, nomeLimpo, ehTexto, salvar, cap, pega, comTomada, arquivoDaMesa, quadro, entregar, colarTexto, relatorio, tela, clique, pintar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 258 — `js/98-98z-navegar.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/98z-navegar.js`, 31 linhas)

```text
Crie js/98-98z-navegar.js. Ele faz: Laboratório — 98z-navegar.js: barrinha NO TOPO (ao lado da versão) com ⬅ voltar · ➡ avançar (entre as abas que você abriu) e 🔍− 🔍+ (diminuir/aumentar a tela inteira). O tamanho escolhido fica guardado neste aparelho.
No app original ele tinha estas funções/partes: aplicar, pintar, montar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 259 — `js/98-sk-repo.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/sk-repo.js`, 90 linhas)

```text
Crie js/98-sk-repo.js. Ele faz: ☁️ REPOSITÓRIO COMO BANCO — comum aos apps (05/12) Igual ao da Replit: você põe o token do GitHub UMA vez, e: • ⬆ Mandar: guarda uma cópia (backup ou projeto) num repositório PRIVADO seu (sk-dados), numa pasta por app; • 📋 A lista: aparece só o NOME, o tamanho — nada é baixado, nada fica guardado no aparelho;.
No app original ele tinha estas funções/partes: ler, gravar, esc, tam, repoPronto, b64, mandar, listar, trazer, apagar, instalar, painel, pintar, msg, lista.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 260 — `js/98-tema.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/js/tema.js`, 44 linhas)

```text
Crie js/98-tema.js. Ele faz: 🎨 TEMA — trocar as cores do app (18/11). O mesmo arquivo em todos os apps do Maikon. Escuro (o de sempre) · Claro · Alto contraste (letra bem branca no preto) · Papel (sépia, cansa menos a vista). Cada app diz quais são as cores dele (window.TEMA_APP) e onde fica o botão 🎨. Fica guardado neste aparelho. Não muda nada do projeto, só as cores da tela.
No app original ele tinha estas funções/partes: ler, aplicar, menu, fora, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 261 — `js/98-juntar.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/juntar.py`, 67 linhas)

```text
Crie js/98-juntar.js. Ele faz: -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: juntar, ler, css, img.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 262 — `js/98-kit-replit.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/kit-replit.cjs`, 168 linhas)

```text
Crie js/98-kit-replit.js. Ele faz: !/usr/bin/env node.
No app original ele tinha estas funções/partes: data, humano, rel, listar, lerJSON, examinar, TAB, crc32, criarZip, escreve, relatorio, pacoteLimpo, pacoteMontados, montarUm, pergunta.
O original usava as bibliotecas fs, path, zlib, readline, child_process: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 263 — `js/98-organizar.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/organizar.py`, 466 linhas)

```text
Crie js/98-organizar.js. Ele faz: -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: tipo_de, humano, onde, prioridade, ler_log, gravar_log, dentro, mover, resumo_hash, examinar, separar, arrumar_download, desfazer, revisar_info, apagar_copias, Pagina, log_message, responder.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 264 — `js/98-ferramentas.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/receita-montar/js/40-ferramentas.js`, 136 linhas)

```text
Crie js/98-ferramentas.js. Ele faz: Caça-Bug — 40-ferramentas.js Abre cada ferramenta (Cirurgião, Projeto Lab, Triagem, Perito…) DENTRO do app, sem mexer no jeito delas funcionarem: - entrega o projeto ativo automaticamente (não precisa importar de novo);.
No app original ele tinha estas funções/partes: REG, baixar, tenta, comKit, lista, porId, esperarHub, olha, criarFrame, noFrame, alimentar, abrir, abrirComparacao, guardarRelatorio, montarLista.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 265 — `js/98-montar.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/receita-montar/montar.py`, 93 linhas)

```text
Crie js/98-montar.js. Ele faz: -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: ler, no_fim_do_body, main.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 266 — `js/98-servir.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/servir.py`, 119 linhas)

```text
Crie js/98-servir.js. Ele faz: -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: achar_site, porta_da_pasta, abrir_janela, main, Pagina, __init__, send_head, end_headers, log_message.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 267 — `js/98-voz-francisco.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/kits/voz-francisco.py`, 134 linhas)

```text
Crie js/98-voz-francisco.js. Ele faz: !/usr/bin/env python3 -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: _listar, _falar, Voz, _cabecalhos, do_OPTIONS, _json, _pedido, do_GET, do_POST, _tratar, log_message.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 268 — `js/98-base.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/js/00-base.js`, 39 linhas)

```text
Crie js/98-base.js. Ele faz: Navegador SK — 00-base.js: peças comuns.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 269 — `js/98-busca.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/js/10-busca.js`, 69 linhas)

```text
Crie js/98-busca.js. Ele faz: Navegador SK — 10-busca.js: busca o site. No APK: direto (o Android não tem o bloqueio do navegador). No navegador: tenta direto e depois a CASCATA de proxies grátis (a mesma do extrator do Gemini, que funciona): AllOrigins → corsproxy.io → CodeTabs → AllOrigins (cru). Último recurso: leitor r.jina.ai (só o texto).
No app original ele tinha estas funções/partes: comTempo, pareceHtml, lerTexto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 270 — `js/98-traducao.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/js/20-traducao.js`, 47 linhas)

```text
Crie js/98-traducao.js. Ele faz: Navegador SK — 20-traducao.js: traduz para o português, de graça (tradutor do Google), mantendo a página.
No app original ele tinha estas funções/partes: tradTexto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 271 — `js/98-leitura.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/js/30-leitura.js`, 35 linhas)

```text
Crie js/98-leitura.js. Ele faz: Navegador SK — 30-leitura.js: tira só o texto principal da página (modo leitura).
No app original ele tinha estas funções/partes: limpa.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 272 — `js/98-pagina.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/js/40-pagina.js`, 120 linhas)

```text
Crie js/98-pagina.js. Ele faz: Navegador SK — 40-pagina.js: mostra o site aqui dentro (🌐 Página) ou só o texto (📖 Leitura), com tradução.
No app original ele tinha estas funções/partes: modo, traduzir, linkReal, montarPagina, montarLeitura, mostrar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 273 — `js/98-guardar.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/js/50-guardar.js`, 78 linhas)

```text
Crie js/98-guardar.js. Ele faz: Navegador SK — 50-guardar.js: favoritos, histórico, páginas guardadas e o menu ⋮.
No app original ele tinha estas funções/partes: favs, pintarFavs, textoAtual, titulo, precisa.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 274 — `js/98-inicio.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/js/90-inicio.js`, 22 linhas)

```text
Crie js/98-inicio.js. Ele faz: Navegador SK — 90-inicio.js: liga os botões e reabre a última página (sem sumir nada).
No app original ele tinha estas funções/partes: pintarModo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 275 — `js/98-base.js` (era `client/public/ferramentas/meu-chat/js/00-base.js`, 43 linhas)

```text
Crie js/98-base.js. Ele faz: Meu Chat — 00-base.js: peças comuns (MC).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 276 — `js/98-banco.js` (era `client/public/ferramentas/meu-chat/js/10-banco.js`, 26 linhas)

```text
Crie js/98-banco.js. Ele faz: Meu Chat — 10-banco.js: onde tudo fica guardado (IndexedDB do aparelho — não some ao fechar).
No app original ele tinha estas funções/partes: abrir, req, loja.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 277 — `js/98-online.js` (era `client/public/ferramentas/meu-chat/js/11-online.js`, 156 linhas)

```text
Crie js/98-online.js. Ele faz: Meu Chat — 11-online.js · ☁️ MODO ONLINE (IGUAL À REPLIT) (19/11) Antes: cada aparelho guardava uma CÓPIA de todas as conversas (o app crescia e a nuvem gastava baixando tudo). AGORA, com a conta do Supabase ligada: • a lista de conversas vem da nuvem só com o NOME (leve);.
No app original ele tinha estas funções/partes: temFotos, semFotos, ligado, guardarSemInternet, subirPendentes, liberar, ocupa, codsDaNuvem, enxugar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 278 — `js/98-nuvem.js` (era `client/public/ferramentas/meu-chat/js/12-nuvem.js`, 440 linhas)

```text
Crie js/98-nuvem.js. Ele faz: Meu Chat — 12-nuvem.js · ☁️ NUVEM (Supabase) — 17/11 - O chat continua funcionando SEM internet: tudo fica no aparelho (IndexedDB). - Com a nuvem ligada, ele COPIA para o Supabase e traz de volta em qualquer aparelho (celular, PC, outro celular) entrando com o mesmo e-mail e senha.
No app original ele tinha estas funções/partes: temEmb, secreta, cfg, salvarConfig, sessao, ehNeon, neonConn, logado, ligada, auth, traduzir, guardarSessao, token, tabDe, tipoDe, tituloDe, modoTabelas, restTabelas.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 279 — `js/98-aovivo.js` (era `client/public/ferramentas/meu-chat/js/13-aovivo.js`, 50 linhas)

```text
Crie js/98-aovivo.js. Ele faz: Meu Chat — 13-aovivo.js · ⚡ AO VIVO (20/11) O que você escreve num aparelho aparece no outro NA HORA (igual à Replit / WhatsApp), sem recarregar. Usa o "Realtime" do Supabase: o app fica com um fio ligado na nuvem e ela avisa quando algo muda. Não baixa nada a mais e não guarda nada no aparelho.
No app original ele tinha estas funções/partes: pode, mandar, ligar, chegou, parar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 280 — `js/98-entrada.js` (era `client/public/ferramentas/meu-chat/js/14-entrada.js`, 108 linhas)

```text
Crie js/98-entrada.js. Ele faz: Meu Chat — 14-entrada.js · 🔑 TELA DE LOGIN NA ENTRADA (17/11) Igual à Replit: abriu o Meu Chat em qualquer lugar (celular, PC, PWA, APK) → e-mail + senha → as conversas, a memória, os códigos guardados E as chaves de IA aparecem. Ninguém cola endereço. 19/11: aparece sempre que você ainda não entrou (sem precisar embutir): na 1ª vez, ⚙ cola a URL e a chave anon do Supabase ali mesmo e 📋 copia o comando que cria a tabela.
No app original ele tinha estas funções/partes: conferirEmail, dentro, dentroDeOutroApp, precisa, mostrar, msg, recuperacao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 281 — `js/98-ver-nuvem.js` (era `client/public/ferramentas/meu-chat/js/16-ver-nuvem.js`, 76 linhas)

```text
Crie js/98-ver-nuvem.js. Ele faz: Meu Chat — 16-ver-nuvem.js · 📊 VER A NUVEM (20/11) Uma janela para CONFERIR o que está guardado no Supabase, sem ir no site: • o esquema (as colunas da tabela mc_itens); • quantas coisas tem de cada tipo (conversa, código, memória, configurações, cofre, jurídico);.
No app original ele tinha estas funções/partes: nomeTipo, data, abrir, resumo, linhas, clique.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 282 — `js/98-provedores.js` (era `client/public/ferramentas/meu-chat/js/20-provedores.js`, 290 linhas)

```text
Crie js/98-provedores.js. Ele faz: Meu Chat — 20-provedores.js: conversar com as IAs (Gemini, Groq, OpenRouter, OpenAI, DeepSeek, Claude). - Várias chaves; quando uma acaba (limite/cota), passa sozinho para a próxima ("revezar"). - Busca a lista de modelos de verdade na hora de testar a chave (nada de nome velho chumbado). - As chaves ficam SÓ neste aparelho.
No app original ele tinha estas funções/partes: detectar, procurarOllama, chaves, salvarChaves, pontoGemini, listarModelos, pontoLivre, geracao, modeloDe, modelosMonica, testarChave, erroLegivel, buscarIA, corsAviso, ehLimite, cabAnthropic, lerSSE, estimar.
Ele chamava estes endereços: http://127.0.0.1:11434/api/tags, /proxy/ia, https://corsproxy.io/?. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 283 — `js/98-memoria.js` (era `client/public/ferramentas/meu-chat/js/30-memoria.js`, 77 linhas)

```text
Crie js/98-memoria.js. Ele faz: Meu Chat — 30-memoria.js: 🧠 a memória que vai junto em TODA conversa. A IA guarda sozinha o que for importante escrevendo [[lembrar: …]] no fim da resposta (o app tira isso do texto, guarda e mostra "🧠 guardei"). [[esquecer: …]] apaga.
No app original ele tinha estas funções/partes: texto, salvar, lembrar, esquecer, aplicarMarcas, guiaParaPergunta, tamanhoTexto, sistema, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 284 — `js/98-contextos.js` (era `client/public/ferramentas/meu-chat/js/33-contextos.js`, 178 linhas)

```text
Crie js/98-contextos.js. Ele faz: Meu Chat — 33-contextos.js: 📌 CONTEXTOS — "cartões" de assunto que você LIGA e DESLIGA. Diferente da 🧠 memória (que vale para sempre e vai em tudo): um contexto é o resumo de um assunto ou de uma conversa (por exemplo, o que você vinha fazendo com o Claude), para a IA não começar do zero. Ligado = vai junto em toda conversa. Desligado = fica guardado, sem gastar.
No app original ele tinha estas funções/partes: lista, gravar, semear, esconder, tokens, ligados, texto, pintarChip, pintar, novo, clique.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 285 — `js/98-guia.js` (era `client/public/ferramentas/meu-chat/js/34-guia.js`, 39 linhas)

```text
Crie js/98-guia.js. Ele faz: 🧭 Painel do Guia (16/11): o que é cada app do Maikon, a versão atual e COMO USAR, passo a passo. 🔊 lê em voz alta (voz Francisco ou a do aparelho) · 🤖 Perguntar: o chat explica aquele app.
No app original ele tinha estas funções/partes: textoDe, pintar, iniciar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 286 — `js/98-jeito.js` (era `client/public/ferramentas/meu-chat/js/35-jeito.js`, 56 linhas)

```text
Crie js/98-jeito.js. Ele faz: Meu Chat — 35-jeito.js: 🎭 O JEITO DE CADA IA. Para não ter "mudança drástica" quando troca de IA: um jeito de conversar que vale para TODAS (parceiro, calmo, honesto) e, se quiser, um jeito só de uma (ex.: o Perplexity como pesquisador jurídico que sempre traz as fontes). Tudo editável em ⚙️ → 🎭 Jeito de cada IA.
No app original ele tinha estas funções/partes: geral, deUma, texto, pintar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 287 — `js/98-gasto.js` (era `client/public/ferramentas/meu-chat/js/36-gasto.js`, 107 linhas)

```text
Crie js/98-gasto.js. Ele faz: Meu Chat — 36-gasto.js · 💰 QUANTO GASTOU (17/11) Igual ao da Monica: embaixo de cada resposta aparece quantos "tokens" foram e quanto custou, e o painel 💰 mostra o gasto de hoje, da semana e do mês, por IA. - "Entrada" = tudo que vai junto na pergunta: regras, memória, guia, contextos e o HISTÓRICO da conversa.
No app original ele tinha estas funções/partes: tabela, dolar, geminiPago, preco, custo, mil, reais, texto, dia, registrar, somar, pintar, linhaT, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 288 — `js/98-arquivos.js` (era `client/public/ferramentas/meu-chat/js/37-arquivos.js`, 100 linhas)

```text
Crie js/98-arquivos.js. Ele faz: Meu Chat — 37-arquivos.js · 📎 ARQUIVOS, 📦 ZIP e 🔤 ACENTOS (17/11) - 🔤 Lê qualquer texto com os acentos certos: tenta UTF-8 e, se não for, Windows-1252/Latin-1 (era o "negócio de UTF-8" que fazia outros sites não lerem o arquivo). - 📦 Projeto .zip: abre AQUI DENTRO, mostra a árvore, deixa ver cada arquivo e você marca.
No app original ele tinha estas funções/partes: lerTexto, textoDoArquivo, tokens, mil, item, abrirZip, abrirRepo, api, raw, janela, conta, pintar.
Ele chamava estes endereços: https://api.github.com/repos/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 289 — `js/98-limpo.js` (era `client/public/ferramentas/meu-chat/js/37-limpo.js`, 67 linhas)

```text
Crie js/98-limpo.js. Ele faz: Meu Chat — 37-limpo.js (05/12) 🧹 SEM COMANDO INTERNO: um toque desliga tudo que o app colava sozinho na mensagem (regras, jeito, data, memória, guia, contextos e o resumo automático que gastava uma chamada a mais). Ligado = vai só o que VOCÊ escreveu em ⚙️ → Instruções, a conversa e o que você pediu (internet, anexo).
No app original ele tinha estas funções/partes: limpo, terminal, tok, noPC, PAC, embrulhar, folha, pintar, chip.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 290 — `js/98-codigos.js` (era `client/public/ferramentas/meu-chat/js/38-codigos.js`, 71 linhas)

```text
Crie js/98-codigos.js. Ele faz: Meu Chat — 38-codigos.js · 🧪 MEUS CÓDIGOS (17/11) Igual ao playground do jurídico original: cada código que a IA fizer tem o botão 💾 Guardar. Ficam aqui, com nome, e vão para a nuvem (com o login, aparecem em qualquer aparelho). Abrir = abre no ▶ playground (ver funcionando e mexer). Nada some sem você confirmar.
No app original ele tinha estas funções/partes: todos, gravar, tituloDe, igual, guardar, pintar, clique, atualizar, abrir, playground.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 291 — `js/98-voz-conversa.js` (era `client/public/ferramentas/meu-chat/js/38-voz-conversa.js`, 26 linhas)

```text
Crie js/98-voz-conversa.js. Ele faz: Meu Chat — 38-voz-conversa.js (05/12): liga o 🎙 Conversar por voz (SK_VOZ) no 💬 Chat oficial. Usa as chaves daqui (com revezamento), as suas ⚙️ Instruções, a voz escolhida em ⚙️ → Voz, e mede o 💳 gasto.
No app original ele tinha estas funções/partes: atualizar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 292 — `js/98-qr.js` (era `client/public/ferramentas/meu-chat/js/39-qr.js`, 69 linhas)

```text
Crie js/98-qr.js. Ele faz: Meu Chat — 39-qr.js · 🔳 LER QR CODE (17/11) Aponta a câmera (ou escolhe um print) e o texto do QR vai para a caixa de mensagem. Entende os QR em sequência do Colecionador ("1 de 5, 2 de 5…"): junta sozinho, em qualquer ordem.
No app original ele tinha estas funções/partes: carregar, descompactar, detector, parar, entregar, juntar, abrir, laco.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 293 — `js/98-voz.js` (era `client/public/ferramentas/meu-chat/js/40-voz.js`, 227 linhas)

```text
Crie js/98-voz.js. Ele faz: Meu Chat — 40-voz.js: 🎤 falar (ditado) e 🔊 ouvir a resposta. 🔊 DOIS "motores" de voz (⚙️ → Voz): - 📱 "Voz do aparelho" (o padrão): funciona com QUALQUER IA (Gemini, Groq, Claude, Ollama…), grátis e sem limite. Você escolhe a voz (as ⭐ são as naturais), a velocidade e o tom.
No app original ele tinha estas funções/partes: podeOuvir, ouvir, parar, marcar, paraFala, pedacos, noPC, motor, temAndroid, temNavegador, natural, vozesAparelho, cfgVoz, falarFrase, enfileirar, verificarFim, pararAparelho, fluxo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 294 — `js/98-pronto.js` (era `client/public/ferramentas/meu-chat/js/41-pronto.js`, 57 linhas)

```text
Crie js/98-pronto.js. Ele faz: Meu Chat — 41-pronto.js · 🔔 AVISO DE "RESPOSTA PRONTA" (18/11) Para o Ollama (ou qualquer IA lenta): você manda a pergunta, vai mexer em outra coisa, e quando a resposta termina o celular/PC APITA, VIBRA e mostra uma NOTIFICAÇÃO. 🔆 "Tela acesa": enquanto ela escreve, o aparelho não apaga a tela (assim o Android.
No app original ele tinha estas funções/partes: ligado, telaAcesa, pedirPermissao, apito, comecou, terminou.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 295 — `js/98-testar.js` (era `client/public/ferramentas/meu-chat/js/42-testar.js`, 75 linhas)

```text
Crie js/98-testar.js. Ele faz: Meu Chat — 42-testar.js · 🧪 TESTAR O CÓDIGO AQUI DENTRO (a "sandbox") (18/11) Sandbox = uma caixa FECHADA onde o código roda sem mexer em nada seu. - JavaScript: roda num "trabalhador" separado, com tempo máximo de 10 segundos (se travar num laço infinito, ele é desligado). Mostra o console.log e os erros.
No app original ele tinha estas funções/partes: ehJS, ehPy, podeTestar, trabalhadorJS, fmt, trabalhadorPy, rodar, testar, vai.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 296 — `js/98-links.js` (era `client/public/ferramentas/meu-chat/js/43-links.js`, 75 linhas)

```text
Crie js/98-links.js. Ele faz: Meu Chat — 43-links.js · 🔗 LINKS E NAVEGADOR INTERNO (18/11) Um "colador de links" aqui dentro, que NÃO gasta nada da IA: - guarde os seus links (versões dos apps, repositórios, sites de tribunal…); - 🌐 Abrir aqui: abre o site numa janela dentro do Meu Chat (alguns sites não deixam: aí use ↗ Abrir fora);.
No app original ele tinha estas funções/partes: todos, salvar, normal, pintar, navegador, atual, trazer, guardar, clique, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 297 — `js/98-docs.js` (era `client/public/ferramentas/meu-chat/js/44-docs.js`, 35 linhas)

```text
Crie js/98-docs.js. Ele faz: Meu Chat — 44-docs.js · 📄 DOCUMENTAÇÃO DOS PROJETOS (18/11) Cada projeto tem um README.md completo (o que é, recursos, onde ficam os dados, regras e o MAPA dos arquivos). Aqui você escolhe um e ele entra na conversa SÓ AGORA — não vai em toda mensagem. Serve para a IA (qualquer uma, inclusive o Claude) entender o projeto sem ler o código inteiro.
No app original ele tinha estas funções/partes: ler, abrir.
Ele chamava estes endereços: docs/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 298 — `js/98-mesa.js` (era `client/public/ferramentas/meu-chat/js/45-mesa.js`, 133 linhas)

```text
Crie js/98-mesa.js. Ele faz: Meu Chat — 45-mesa.js · 🧰 MESA DO LADO (18/11) — para tela grande (computador, .exe, tablet deitado) No celular (20/11) a mesa abre por cima, na tela toda; o playground fica guardado; aba 🧰 com as ferramentas sem IA. O chat fica à esquerda, igual. À direita, uma MESA separada que NÃO gasta nada da IA: ▶ Playground  — o código que a IA fez vai para cá (botão ➡ Mesa nos blocos de código): mexa e veja funcionando.
No app original ele tinha estas funções/partes: LARGA, ligada, montar, guardarAtual, trocarAba, aplicar, cheia, alternar, carregarMontadas, abrirMontada, pintarFerr, rodar, receber, pintarLinks, urlBoa, pintarCodigos, clique.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 299 — `js/98-internet.js` (era `client/public/ferramentas/meu-chat/js/50-internet.js`, 58 linhas)

```text
Crie js/98-internet.js. Ele faz: Meu Chat — 50-internet.js: 🌐 pesquisar e 🔗 ler links. - Gemini e Claude pesquisam sozinhos (a busca vem embutida neles). - As outras IAs: usa a SUA chave de busca (Serper, Tavily ou Brave), se tiver, e manda os resultados junto. - Link na mensagem: o app lê a página (pelo leitor r.jina.ai, grátis) e manda o texto para a IA.
No app original ele tinha estas funções/partes: buscar, lerLink, preparar.
Ele chamava estes endereços: https://google.serper.dev/search, https://api.tavily.com/search, https://api.search.brave.com/res/v1/web/search?count=8&country=BR&search_lang=pt-br&q=, https://r.jina.ai/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 300 — `js/98-previa.js` (era `client/public/ferramentas/meu-chat/js/60-previa.js`, 88 linhas)

```text
Crie js/98-previa.js. Ele faz: Meu Chat — 60-previa.js: 👁 ver o código funcionando, na hora. - HTML: abre a página como ela é. - TSX / JSX (React): monta com React + Babel + Tailwind (pela internet) e mostra o componente. Os erros aparecem embaixo, em vermelho.
No app original ele tinha estas funções/partes: paginaHTML, paginaReact, falha, req, App, tipoDe, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 301 — `js/98-texto.js` (era `client/public/ferramentas/meu-chat/js/70-texto.js`, 48 linhas)

```text
Crie js/98-texto.js. Ele faz: Meu Chat — 70-texto.js: mostra a resposta da IA bonitinha (negrito, listas, links, blocos de código com 📋 copiar, ⤓ baixar e 👁 ver funcionando).
No app original ele tinha estas funções/partes: inline, render, ligar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 302 — `js/98-chat.js` (era `client/public/ferramentas/meu-chat/js/80-chat.js`, 330 linhas)

```text
Crie js/98-chat.js. Ele faz: Meu Chat — 80-chat.js: a conversa (mensagens, fotos, mandar, parar, lista de conversas). Cada conversa fica guardada no aparelho. Vai para a IA: a memória + as últimas mensagens.
No app original ele tinha estas funções/partes: nova, abrirConversa, guardar, reduzir, tokFoto, anexar, pintarAnexos, carregar, juntarFotos, ocrFotos, htmlMsg, dedup, hora, pintar, mandar, responder, depois, comparar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 303 — `js/98-config.js` (era `client/public/ferramentas/meu-chat/js/85-config.js`, 117 linhas)

```text
Crie js/98-config.js. Ele faz: Meu Chat — 85-config.js: ⚙️ chaves das IAs, modelo, busca, voz, instruções, tema.
No app original ele tinha estas funções/partes: opcoesVoz, pintar, clique, mudou, aplicarTema, abrir.
Ele chamava estes endereços: voz-francisco.py. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 304 — `js/98-ver-arquivo.js` (era `client/public/ferramentas/meu-chat/js/86-ver-arquivo.js`, 49 linhas)

```text
Crie js/98-ver-arquivo.js. Ele faz: Meu Chat — 86-ver-arquivo.js (19/12-A) · 👁 VER O ARQUIVO INTEIRO, SEM GASTAR IA Arquivo do repositório (☁️), do .zip ou do 📎 abre aqui por INTEIRO. Nada vai para a IA até você tocar. Daqui você escolhe: 📋 Copiar · ➡ Para a IA (vai para a caixa, você confere e envia).
No app original ele tinha estas funções/partes: pCaixa, ver, fechar, gravar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 305 — `js/98-cofre.js` (era `client/public/ferramentas/meu-chat/js/87-cofre.js`, 115 linhas)

```text
Crie js/98-cofre.js. Ele faz: Meu Chat — 87-cofre.js: 🔐 Cofre de chaves. Mostra cada chave guardada (👁 ver, 📋 copiar) e leva SÓ as chaves para outro app/aparelho num arquivo trancado com senha — o mesmo arquivo do Mini SK (js/lib/cofre-arquivo.js).
No app original ele tinha estas funções/partes: todas, pintar, guardar, mandarNuvem, status, conteudo, baixar, trazer, selarTexto, trazerTexto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 306 — `js/98-repo-terminal.js` (era `client/public/ferramentas/meu-chat/js/88-repo-terminal.js`, 225 linhas)

```text
Crie js/98-repo-terminal.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: pausa, pCaixa, b64, deB64, enc, mandarArq, carregarArvore, painelRepo, mostrar, listar, mandarCodigo, ligado, termOn, escrever, conectar, mandar, estado, barra.
Ele chamava estes endereços: https://api.github.com, http://127.0.0.1:. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 307 — `js/98-kits.js` (era `client/public/ferramentas/meu-chat/js/89-kits.js`, 167 linhas)

```text
Crie js/98-kits.js. Ele faz: Meu Chat — 89-kits.js (08/12-B) · 🧰 KITS NO TERMINAL + ✂️ DIVIDIR / 🔗 JUNTAR Na barra do ⌨️ terminal (toca e já faz, sem digitar): 🗣 Ligar a voz Francisco (instala o edge-tts se faltar e liga o servidorzinho, sem prender o terminal) 🌐 Abrir projeto como site: escolhe o ZIP (ou HTML) → manda para o terminal → liga na porta 8080 → abre.
No app original ele tinha estas funções/partes: pausa, zipLib, escolher, arquivosDoProjeto, mandarProjetoPC, mandarProjeto, ver, pintar, partes, pCaixa, painel, botao.
Ele chamava estes endereços: http://127.0.0.1:. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 308 — `js/98-backup.js` (era `client/public/ferramentas/meu-chat/js/90-backup.js`, 44 linhas)

```text
Crie js/98-backup.js. Ele faz: Meu Chat — 90-backup.js: 💾 backup de tudo (conversas + memória + ajustes) e restaurar SEM APAGAR NADA.
No app original ele tinha estas funções/partes: gerar, baixar, restaurar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 309 — `js/98-restaurar.js` (era `client/public/ferramentas/meu-chat/js/91-restaurar.js`, 53 linhas)

```text
Crie js/98-restaurar.js. Ele faz: Meu Chat — 91-restaurar.js · ♻️ RESTAURAR QUALQUER BACKUP (18/11) O ⤒ Restaurar agora entende QUALQUER arquivo dos seus apps: backup do Meu Chat, do SK Jurídico, o ⬇ backup do 🗄 Banco/Neon (tabela mc_itens), o banco antigo do SK Jurídico 1.7… Reconhece sozinho, mostra o que achou, traz o que é do Meu Chat (junta, não apaga).
No app original ele tinha estas funções/partes: ler, trazerMeuChat, janela, abrirArquivo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 310 — `js/98-ponte-lab.js` (era `client/public/ferramentas/meu-chat/js/95-ponte-lab.js`, 20 linhas)

```text
Crie js/98-ponte-lab.js. Ele faz: 🔬 Ponte com o Laboratório: quando o Meu Chat está DENTRO do Laboratório (aba 🤖 IA), o Laboratório pode mandar texto para a caixa de escrever (o plano do projeto, a memória, a comparação A × B). Só aceita mensagens da própria página (mesmo endereço).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 311 — `js/98-janela-pc.js` (era `client/public/ferramentas/meu-chat/js/janela-pc.js`, 20 linhas)

```text
Crie js/98-janela-pc.js. Ele faz: 🖥 JANELA DO PC (18/11) — igual ao Mini SK para PC: um botão para a janela ir de 📱 cara de celular → 📟 média → 🖥 tela cheia, e voltar. Só aparece no programa .exe.
No app original ele tinha estas funções/partes: ler, por, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 312 — `js/98-cofre-arquivo.js` (era `client/public/ferramentas/meu-chat/js/lib/cofre-arquivo.js`, 61 linhas)

```text
Crie js/98-cofre-arquivo.js. Ele faz: 🔐 Arquivo de chaves do Maikon — o MESMO formato no Mini SK, no Meu Chat e no que vier depois. Guarda SÓ as chaves (IA, GitHub, Expo, pesquisa e "Minhas chaves"), trancadas com uma senha sua (AES-GCM 256 + PBKDF2 com 250 mil voltas — sem a senha, o arquivo não abre). Assim dá para levar as chaves de um app/aparelho para outro sem passar pelo WhatsApp.
No app original ele tinha estas funções/partes: b64, deB64, chaveDaSenha, normal, selar, abrir, contar, mascara.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 313 — `js/98-ferramentas-lista.js` (era `client/public/ferramentas/meu-chat/js/lib/ferramentas-lista.js`, 3 linhas)

```text
Crie js/98-ferramentas-lista.js. Ele faz: lista das ferramentas sem IA (20/11) — usada pela 🧰 Mesa.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 314 — `js/98-ferramentas-montadas.js` (era `client/public/ferramentas/meu-chat/js/lib/ferramentas-montadas.js`, 5 linhas)

```text
Crie js/98-ferramentas-montadas.js. Ele faz: Meu Chat — ferramentas MONTADAS (04/12, Caça-Bug 2.9) Antes cada ferramenta era um .html solto e, no celular/APK, abria EM BRANCO. Agora vão aqui dentro e abrem por dentro do chat (srcdoc), igual as do Caça-Bug. Só carrega quando você abre o 🧰.
No app original ele tinha estas funções/partes: extension, normalize, setStatus, formatBytes, importFiles, renderFileList, openFile, updateEditorInfo, scheduleSave, saveProject, restoreProject, pasteCode, newFile, downloadCurrent, downloadBlob, createElement, heading, card.
Ele chamava estes endereços: http://127.0.0.1:, https://corsproxy.io/?. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 315 — `js/98-guia-maikon.js` (era `client/public/ferramentas/meu-chat/js/lib/guia-maikon.js`, 118 linhas)

```text
Crie js/98-guia-maikon.js. Ele faz: 🧭 Guia das ferramentas do Maikon — o MESMO texto em todos os apps (Mini SK, Meu Chat…). A IA de cada app lê isto sozinha: assim ela já sabe o que ele tem, para que serve cada coisa, e quando é melhor mandar para outra ferramenta ou "levar para o Claude". Para atualizar: troque este arquivo nos apps (o Claude manda a versão nova junto).
No app original ele tinha estas funções/partes: resumoParaClaude, esconder.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 316 — `js/98-guia-versoes.js` (era `client/public/ferramentas/meu-chat/js/lib/guia-versoes.js`, 179 linhas)

```text
Crie js/98-guia-versoes.js. Ele faz: 🧭 Guia das VERSÕES — o que é cada app do Maikon, qual a versão atual, e COMO USAR (passo a passo). Uma fonte só: o painel 🧭 do Meu Chat mostra isto para ele ler, e a IA recebe o mesmo texto (junto do guia-maikon.js) para saber explicar. Atualizado pelo Claude a cada versão nova.
No app original ele tinha estas funções/partes: texto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 317 — `js/98-kits-terminal.js` (era `client/public/ferramentas/meu-chat/js/lib/kits-terminal.js`, 3 linhas)

```text
Crie js/98-kits-terminal.js. Ele faz: Kits do terminal (Meu Chat): voz, servir, juntar, dividir, faxina — embutidos.
No app original ele tinha estas funções/partes: _listar, _falar, Voz, _cabecalhos, do_OPTIONS, _json, _pedido, do_GET, do_POST, _tratar, log_message, achar_site, porta_da_pasta, abrir_janela, main, Pagina, __init__, send_head.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 318 — `js/98-nuvem-neon.js` (era `client/public/ferramentas/meu-chat/js/lib/nuvem-neon.js`, 75 linhas)

```text
Crie js/98-nuvem-neon.js. Ele faz: 🐘 Nuvem pelo NEON (17/11) — usada pelo Meu Chat e pelo SK Jurídico HTML. Você cola o endereço do banco (a "connection string" postgresql://…) e pronto: o app cria a tabela SOZINHO (não precisa rodar nada em inglês no site do Neon). ⚠ Esse endereço tem a SENHA do banco: fica só no seu aparelho (como uma chave de IA),.
No app original ele tinha estas funções/partes: traduzir, preparar, upsert, listar, conv, consulta.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 319 — `js/98-playground-replit.js` (era `client/public/ferramentas/meu-chat/js/lib/playground-replit.js`, 198 linhas)

```text
Crie js/98-playground-replit.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: ESC, App, completo, limparDoc, detectar, preJSX, docHTML, docReact, documento, doZip, pasta, junta, achar, abrir, aviso, guardarLocal, abas, info.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 320 — `js/98-reconhecer.js` (era `client/public/ferramentas/meu-chat/js/lib/reconhecer.js`, 126 linhas)

```text
Crie js/98-reconhecer.js. Ele faz: ♻️ RECONHECER (18/11) — a mesma peça no Meu Chat, no SK Jurídico HTML e no 🗄 Banco. Recebe QUALQUER coisa que veio dos seus apps e diz sozinho O QUE É e PARA ONDE VAI: - backup do Meu Chat (.json) · backup do SK Jurídico HTML / Assistente Jurídico (.json) - o "⬇ backup" do 🗄 Banco (todas as tabelas) ou o próprio banco lido direto (Neon).
No app original ele tinha estas funções/partes: vazio, quando, txtHtml, colunas, parse, pareceComando, media, deTabelas, detectar, formatoMarkdown.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 321 — `js/98-saldo-comum.js` (era `client/public/ferramentas/meu-chat/js/lib/saldo-comum.js`, 98 linhas)

```text
Crie js/98-saldo-comum.js. Ele faz: 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você coloca QUANTO DE CRÉDITO pôs em cada IA (ex.: US$ 5 no Claude). - A cada resposta: quanto custou (pelos tokens que a própria IA informa) e QUANTO AINDA RESTA. - 🔄 "Buscar preços de hoje": pega a tabela pública do OpenRouter (sem chave). Se não der, usa a tabela daqui.
No app original ele tinha estas funções/partes: ler, gravar, prov, norm, dolar, geminiPago, preco, registrar, fmt, reais, fmtR, restante, linha, atualizarPrecos, esc, painel, pintar.
Ele chamava estes endereços: https://openrouter.ai/api/v1/models. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 322 — `js/98-segredos.js` (era `client/public/ferramentas/meu-chat/js/lib/segredos.js`, 47 linhas)

```text
Crie js/98-segredos.js. Ele faz: 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem parar no chat, na IA nem na nuvem. Usado pelo Meu Chat e pelo SK Jurídico HTML. - ehSecreta(chave): true se for a chave "service_role", "sb_secret_…", token "sbp_…" etc. (A palavra "service_role" fica ESCONDIDA dentro da chave eyJ…: é preciso abrir a chave para ver.).
No app original ele tinha estas funções/partes: papelJwt, achar, tampar, ehSecreta.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 323 — `js/98-voz-conversa.js` (era `client/public/ferramentas/meu-chat/js/lib/voz-conversa.js`, 202 linhas)

```text
Crie js/98-voz-conversa.js. Ele faz: 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/12) Igual ao do jurídico: botão grandão com as ondas; você fala, ela responde FALANDO (a voz natural do app: Francisco/Francisca ou a melhor do aparelho) e volta a escutar sozinha. Só para quando você diz "pode parar", "chega", "tchau" — ou toca em ⏹.
No app original ele tinha estas funções/partes: cfg, gravar, usarGravador, esc, ehCaca, PCx, ACOES, saldoTexto, transcrever, escutar, fim, nivel, mandar, instalar, sistema, mudar, bolha, mini.
Ele chamava estes endereços: https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 324 — `js/98-nuvem-embutida.js` (era `client/public/ferramentas/meu-chat/js/nuvem-embutida.js`, 11 linhas)

```text
Crie js/98-nuvem-embutida.js. Ele faz: ☁️ SUPABASE EMBUTIDO (17/11 · 20/11: projeto do Maikon, conta maikonmg1@hotmail.com, chave publishable) Estas duas informações são PÚBLICAS de propósito (todo site que usa Supabase tem elas dentro). Quem protege os seus dados é o LOGIN (e-mail e senha) e a regra "cada um vê o seu" da tabela. Com elas aqui dentro, em qualquer aparelho o app abre a tela de login: e-mail + senha e pronto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 325 — `js/98-voz-francisco.js` (era `client/public/ferramentas/meu-chat/voz-francisco.py`, 134 linhas)

```text
Crie js/98-voz-francisco.js. Ele faz: !/usr/bin/env python3 -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: _listar, _falar, Voz, _cabecalhos, do_OPTIONS, _json, _pedido, do_GET, do_POST, _tratar, log_message.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 326 — `js/98-base.js` (era `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/00-base.js`, 95 linhas)

```text
Crie js/98-base.js. Ele faz: Estúdio de Histórias — 00-base.js: peças comuns (banco no aparelho, avisos, abas).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 327 — `js/98-ia.js` (era `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/10-ia.js`, 73 linhas)

```text
Crie js/98-ia.js. Ele faz: Estúdio de Histórias — 10-ia.js: chama a IA (Gemini, Groq, OpenRouter ou compatível).
No app original ele tinha estas funções/partes: buscar.
Ele chamava estes endereços: /proxy/ia, https://corsproxy.io/?, https://generativelanguage.googleapis.com/v1beta/models/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 328 — `js/98-caso.js` (era `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/20-caso.js`, 181 linhas)

```text
Crie js/98-caso.js. Ele faz: Estúdio de Histórias — 20-caso.js: contar o caso (falando ou escrevendo) e pedir o roteiro à IA.
No app original ele tinha estas funções/partes: parar, sistema, roteiroModelo, passo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 329 — `js/98-roteiro.js` (era `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/30-roteiro.js`, 57 linhas)

```text
Crie js/98-roteiro.js. Ele faz: Estúdio de Histórias — 30-roteiro.js: ver e mudar as cenas do roteiro.
No app original ele tinha estas funções/partes: pintar, textoRoteiro.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 330 — `js/98-voz.js` (era `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/40-voz.js`, 386 linhas)

```text
Crie js/98-voz.js. Ele faz: Estúdio de Histórias — 40-voz.js: quem narra cada cena. 🎙️ a sua voz (gravada no teleprompter e melhorada sozinha) · 🤖 voz da IA (Gemini) · 💻 vozes da Microsoft · 📂 áudio pronto.
No app original ele tinha estas funções/partes: limparUrls, modo, receita, autoMelhorar, porAudio, melhorarCena, voltarOriginal, painel, statusFrancisco, pintar, pararFluxo, tipoAudio, gravar, escolherArquivos, vozBoa, previa, lerGemini, gerarCena.
Ele chamava estes endereços: voz-francisco.py. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 331 — `js/98-som.js` (era `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/42-som.js`, 146 linhas)

```text
Crie js/98-som.js. Ele faz: Estúdio de Histórias — 42-som.js: deixar a voz gravada limpa e "de locutor" (tudo no aparelho, sem internet). Passos: tira o ruído de fundo (aprende o chiado nos trechos mais baixos), corta os silêncios das pontas, equaliza (corpo, tira o "abafado", dá presença e brilho), comprime, iguala o volume e, se quiser, põe uma sala leve.
No app original ele tinha estas funções/partes: fft, tirarRuido, aparar, salaImpulso.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 332 — `js/98-voz-ia.js` (era `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/44-voz-ia.js`, 203 linhas)

```text
Crie js/98-voz-ia.js. Ele faz: Estúdio de Histórias — 44-voz-ia.js: outras vozes para narrar. 🤖 Voz da IA do Google (Gemini TTS, direto no app, com a sua chave do Gemini) 💻 Vozes da Microsoft (Antonio, Francisca, Thalita) por um programinha no PC ou no Termux (edge-tts, grátis).
No app original ele tinha estas funções/partes: cfg, gerar, Ponte, cabecalhos, do_OPTIONS, do_GET, do_POST, log_message, pasta_saida, main.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 333 — `js/98-musica.js` (era `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/46-musica.js`, 96 linhas)

```text
Crie js/98-musica.js. Ele faz: Estúdio de Histórias — 46-musica.js: música de fundo criada pelo próprio app, conforme o clima da história. É gerada na hora (sintetizador): não tem direitos autorais, pode usar no YouTube sem problema.
No app original ele tinha estas funções/partes: nota, sala, tom, piano.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 334 — `js/98-voz-clonada.js` (era `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/47-voz-clonada.js`, 102 linhas)

```text
Crie js/98-voz-clonada.js. Ele faz: Estúdio de Histórias — 47-voz-clonada.js: 🧬 a SUA voz falando qualquer texto (no PC, com o voz-clonada.py). 1) grava uma amostra de ~40 s lendo o texto da tela; 2) o app limpa o ruído; 3) manda para o programa do PC; 4) qualquer cena sai com a sua voz, em português.
No app original ele tinha estas funções/partes: status.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 335 — `js/98-imagens.js` (era `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/50-imagens.js`, 104 linhas)

```text
Crie js/98-imagens.js. Ele faz: Estúdio de Histórias — 50-imagens.js: uma imagem para cada cena (criada com IA ou escolhida por você).
No app original ele tinha estas funções/partes: painel, pintar, reduzir, porImagem.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 336 — `js/98-imagens-ia.js` (era `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/52-imagens-ia.js`, 64 linhas)

```text
Crie js/98-imagens-ia.js. Ele faz: Estúdio de Histórias — 52-imagens-ia.js: criar imagens com IA, adaptadas ao caso de cada cena. 🎨 Pollinations (grátis, sem chave) ou 🍌 Gemini (com a sua chave do Gemini).
No app original ele tinha estas funções/partes: cfg, promptDaCena.
Ele chamava estes endereços: https://generativelanguage.googleapis.com/v1beta/models/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 337 — `js/98-video.js` (era `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/60-video.js`, 255 linhas)

```text
Crie js/98-video.js. Ele faz: Estúdio de Histórias — 60-video.js: junta voz + imagens + legenda e grava o vídeo (no próprio aparelho).
No app original ele tinha estas funções/partes: palavras, durSemVoz, resumo, opcoesMusica, climaEscolhido, pedacosLegenda, tokensEnfase, desenharLegenda, desenharImagem, escurecerBaixo, desenharTitulo, tipoVideo, aviso, quadro.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 338 — `js/98-config.js` (era `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/70-config.js`, 92 linhas)

```text
Crie js/98-config.js. Ele faz: Estúdio de Histórias — 70-config.js: chave da IA e projeto.
No app original ele tinha estas funções/partes: mostrar, baseOllama, mostrarOllama, gravar, pinta, add, ping.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 339 — `js/98-arrumar.js` (era `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/75-arrumar.js`, 45 linhas)

```text
Crie js/98-arrumar.js. Ele faz: Estúdio de Histórias — 75-arrumar.js: 🧰 Arrumar tudo / 🧹 Faxina. PC (programa do Estúdio): abre uma janela preta que roda tudo. Celular: manda o programinha para o Termux (ttyd, porta 7681) e mostra a saída aqui.
No app original ele tinha estas funções/partes: msg, rodar, ensina, manda, espera.
Ele chamava estes endereços: kits/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 340 — `js/98-inicio.js` (era `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/js/90-inicio.js`, 37 linhas)

```text
Crie js/98-inicio.js. Ele faz: Estúdio de Histórias — 90-inicio.js: abre o último projeto e liga as abas.
No app original ele tinha estas funções/partes: lista, abrir, novo, iniciar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 341 — `js/98-voz-clonada.js` (era `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/voz-clonada.py`, 140 linhas)

```text
Crie js/98-voz-clonada.js. Ele faz: -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: carregar, partes, falar, Voz, cab, json, do_OPTIONS, do_GET, do_POST, log_message.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 342 — `js/98-voz-francisco.js` (era `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/voz-francisco.py`, 134 linhas)

```text
Crie js/98-voz-francisco.js. Ele faz: !/usr/bin/env python3 -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: _listar, _falar, Voz, _cabecalhos, do_OPTIONS, _json, _pedido, do_GET, do_POST, _tratar, log_message.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 343 — `js/98-base.js` (era `client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/js/00-base.js`, 39 linhas)

```text
Crie js/98-base.js. Ele faz: Navegador SK — 00-base.js: peças comuns.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 344 — `js/98-busca.js` (era `client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/js/10-busca.js`, 69 linhas)

```text
Crie js/98-busca.js. Ele faz: Navegador SK — 10-busca.js: busca o site. No APK: direto (o Android não tem o bloqueio do navegador). No navegador: tenta direto e depois a CASCATA de proxies grátis (a mesma do extrator do Gemini, que funciona): AllOrigins → corsproxy.io → CodeTabs → AllOrigins (cru). Último recurso: leitor r.jina.ai (só o texto).
No app original ele tinha estas funções/partes: comTempo, pareceHtml, lerTexto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 345 — `js/98-traducao.js` (era `client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/js/20-traducao.js`, 47 linhas)

```text
Crie js/98-traducao.js. Ele faz: Navegador SK — 20-traducao.js: traduz para o português, de graça (tradutor do Google), mantendo a página.
No app original ele tinha estas funções/partes: tradTexto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 346 — `js/98-leitura.js` (era `client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/js/30-leitura.js`, 35 linhas)

```text
Crie js/98-leitura.js. Ele faz: Navegador SK — 30-leitura.js: tira só o texto principal da página (modo leitura).
No app original ele tinha estas funções/partes: limpa.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 347 — `js/98-pagina.js` (era `client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/js/40-pagina.js`, 120 linhas)

```text
Crie js/98-pagina.js. Ele faz: Navegador SK — 40-pagina.js: mostra o site aqui dentro (🌐 Página) ou só o texto (📖 Leitura), com tradução.
No app original ele tinha estas funções/partes: modo, traduzir, linkReal, montarPagina, montarLeitura, mostrar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 348 — `js/98-guardar.js` (era `client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/js/50-guardar.js`, 78 linhas)

```text
Crie js/98-guardar.js. Ele faz: Navegador SK — 50-guardar.js: favoritos, histórico, páginas guardadas e o menu ⋮.
No app original ele tinha estas funções/partes: favs, pintarFavs, textoAtual, titulo, precisa.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 349 — `js/98-inicio.js` (era `client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/js/90-inicio.js`, 22 linhas)

```text
Crie js/98-inicio.js. Ele faz: Navegador SK — 90-inicio.js: liga os botões e reabre a última página (sem sumir nada).
No app original ele tinha estas funções/partes: pintarModo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 350 — `js/98-tema.js` (era `client/public/ferramentas/mini-juridico/js/02-tema.js`, 17 linhas)

```text
Crie js/98-tema.js. Ele faz: 15/12: 🌙/☀️ TROCAR COR — escuro (padrão) ou claro. Fica guardado neste aparelho. Só os dois temas simples.
No app original ele tinha estas funções/partes: pintar, trocar, ligar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 351 — `js/98-ia.js` (era `client/public/ferramentas/mini-juridico/js/10-ia.js`, 278 linhas)

```text
Crie js/98-ia.js. Ele faz: Assistente Jurídico — 10-ia.js Fala com a IA. Principal: Google Gemini (chave grátis, AIza… ou AQ.…). Reserva: Groq (grátis, chave gsk_…) — se o Gemini der "limite", troca sozinho. O modelo antigo (gemini-1.5-flash) foi desligado pelo Google: era um dos.
No app original ele tinha estas funções/partes: cfg, salvar, sistemaBase, textoDeErro, gFetch, corpoGemini, gemini, groq, ollamaPedir, ollama, ollamaInfo, compat, claude, modelosOpenRouter, temChaveDe, gerar, gerarUm, modelos.
Ele chamava estes endereços: /proxy/ia, https://corsproxy.io/?, https://api.anthropic.com/v1/messages, https://openrouter.ai/api/v1/models. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 352 — `js/98-saldo.js` (era `client/public/ferramentas/mini-juridico/js/11-saldo.js`, 47 linhas)

```text
Crie js/98-saldo.js. Ele faz: Assistente Jurídico — 11-saldo.js (05/12) 💳 QUANTO CUSTOU E QUANTO RESTA: toda vez que a IA responde (peça, resumo, conversa…), desconta do crédito que você pôs (💳 lá em cima). O mesmo cofrinho do 💬 Chat (AI Studio). Conta aproximada: o valor certo é sempre o do site da IA.
No app original ele tinha estas funções/partes: modeloDe, tok, chip.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 353 — `js/98-online.js` (era `client/public/ferramentas/mini-juridico/js/12-online.js`, 123 linhas)

```text
Crie js/98-online.js. Ele faz: SK Jurídico HTML — 12-online.js · ☁️ MODO ONLINE (IGUAL À REPLIT) (19/11) Com a nuvem ligada (Supabase com login OU o seu Neon), os documentos, modelos, ementas, conversas, regras e códigos ficam SÓ na nuvem — o aparelho (PWA/APK) não enche, e não existe mais "enviar e puxar": abriu em outro aparelho, está lá.
No app original ele tinha estas funções/partes: conta, ligado, neon, conn, limpaCache, nLista, nPega, nGrava, linhaDe, pendente, subirPendentes, liberar, subirOQueSoTemAqui, ocupa.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 354 — `js/98-voz.js` (era `client/public/ferramentas/mini-juridico/js/12-voz.js`, 228 linhas)

```text
Crie js/98-voz.js. Ele faz: Assistente Jurídico — 12-voz.js 🎤 Ditado (falar e virar texto) e 🔊 leitura em voz NATURAL. A voz é a do Gemini (gente de verdade, não robô) — usa a mesma chave grátis. Voz "de robô" do aparelho NUNCA é usada. No navegador Edge, as vozes.
No app original ele tinha estas funções/partes: noPC, cfg, audioFrancisco, francisco, limpar, pedacos, wav, audioGemini, parar, vozesNaturais, nat, falar, fim, usarGravador, transcrever, ditarGravando, nivel, umaFala.
Ele chamava estes endereços: https://api.groq.com/openai/v1/audio/transcriptions. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 355 — `js/98-nuvem.js` (era `client/public/ferramentas/mini-juridico/js/13-nuvem.js`, 393 linhas)

```text
Crie js/98-nuvem.js. Ele faz: SK Jurídico HTML — 13-nuvem.js · ☁️ NUVEM (Supabase) — 17/11 - O MESMO LOGIN e o MESMO Supabase do 💬 Meu Chat (entrou num, entrou no outro). - Tudo continua no aparelho (funciona sem internet); a nuvem COPIA e leva para o celular, o PC, outro aparelho.
No app original ele tinha estas funções/partes: MCK, lerMC, gravarMC, SQL_TABELAS, sqlCerto, temEmb, secreta, cfg, sessao, tipoNuvem, neonConn, ehNeon, logado, ligada, traduzir, auth, guardarSessao, token.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 356 — `js/98-entrada.js` (era `client/public/ferramentas/mini-juridico/js/14-entrada.js`, 143 linhas)

```text
Crie js/98-entrada.js. Ele faz: SK Jurídico HTML — 14-entrada.js · 🔑 TELA DE LOGIN NA ENTRADA (17/11) Igual à Replit: abriu o app em qualquer aparelho (celular, PC, PWA, APK) → e-mail + senha → os seus processos aparecem. Ninguém cola endereço nenhum. 19/11: aparece sempre que você ainda não entrou (sem embutir nada): na 1ª vez.
No app original ele tinha estas funções/partes: conferirEmail, dentro, comConta, precisa, mostrar, msg, campos, recuperacao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 357 — `js/98-importar.js` (era `client/public/ferramentas/mini-juridico/js/15-importar.js`, 60 linhas)

```text
Crie js/98-importar.js. Ele faz: Assistente Jurídico — 15-importar.js Lê arquivos: PDF, Word (.docx), TXT, MD, RTF, HTML. PDF e Word usam bibliotecas que vêm da internet só na 1ª vez. Foto/escaneado (precisa de OCR): use a ferramenta 🧹 Limpador.
No app original ele tinha estas funções/partes: pdf, docx, rtf, htmlParaTexto, lerArquivo, escolher.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 358 — `js/98-internet.js` (era `client/public/ferramentas/mini-juridico/js/16-internet.js`, 51 linhas)

```text
Crie js/98-internet.js. Ele faz: Assistente Jurídico — 16-internet.js 🌐 Pesquisa na internet para QUALQUER IA (Ollama, Groq, Claude, OpenAI…). O Gemini pesquisa sozinho. As outras usam a SUA chave de busca (Serper, Tavily ou Brave, todas com uso grátis) e recebem os resultados junto.
No app original ele tinha estas funções/partes: cfg, buscar, lerLink, preparar.
Ele chamava estes endereços: https://google.serper.dev/search, https://api.tavily.com/search, https://api.search.brave.com/res/v1/web/search?count=8&country=BR&search_lang=pt-br&q=, https://r.jina.ai/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 359 — `js/98-banco.js` (era `client/public/ferramentas/mini-juridico/js/17-banco.js`, 127 linhas)

```text
Crie js/98-banco.js. Ele faz: SK Jurídico HTML — 17-banco.js · 🗄 BANCO (23/11) — igual ao painel do Neon Abre por ⚙️ Config → ☁️ Nuvem → 🗄 Banco. Mostra, sem ir no site do Supabase: • 📐 o ESQUEMA: cada tabela, para que serve e as colunas; • 🔎 CONFERIR: quais tabelas existem e quais faltam, e quantas linhas cada uma tem;.
No app original ele tinha estas funções/partes: data, tabelas, linkSql, abrir, conferir, verLinhas, verConteudo, perguntar, clique.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 360 — `js/98-texto.js` (era `client/public/ferramentas/mini-juridico/js/18-texto.js`, 77 linhas)

```text
Crie js/98-texto.js. Ele faz: Assistente Jurídico — 18-texto.js Transforma o texto que a IA devolve (com ##, **negrito**, listas) em texto formatado de verdade — para mostrar na tela e para o Editor/Word.
No app original ele tinha estas funções/partes: inline, mdParaHtml, cel, htmlParaTexto, limparHtml, andar, textoParaHtml.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 361 — `js/98-bd.js` (era `client/public/ferramentas/mini-juridico/js/19-bd.js`, 319 linhas)

```text
Crie js/98-bd.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: masc, conn, ligado, criarTabelas, fila, porFila, aplicar, mandar, esvaziar, normal, clientesLocais, acharCliente, djen, datajud, b64, deB64, chaveDe, trancar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 362 — `js/98-processar.js` (era `client/public/ferramentas/mini-juridico/js/20-processar.js`, 156 linhas)

```text
Crie js/98-processar.js. Ele faz: Assistente Jurídico — 20-processar.js ⚡ Processar: cole/abra o texto do processo → escolha o que fazer → resultado formatado → Editor, Word, ouvir, salvar ou conversar sobre ele. As ações vieram do "Assistente Jurídico Pro" antigo (mesmos pedidos).
No app original ele tinha estas funções/partes: montar, pintarAcoes, conta, receber, tentar, executar, andamento, podar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 363 — `js/98-motor.js` (era `client/public/ferramentas/mini-juridico/js/21-motor.js`, 72 linhas)

```text
Crie js/98-motor.js. Ele faz: SK Jurídico HTML — 21-motor.js · ⚙️ O MOTOR DO SEU JURÍDICO (17/11) Os textos abaixo vieram PALAVRA POR PALAVRA do servidor do SK Jurídico 1.7.x (server/routes/ai.ts: SYSTEM_PROMPT_BASE, ACTION_PROMPTS e os níveis de esforço). Agora rodam aqui no aparelho, sem servidor: o texto vai direto para a IA que você escolheu.
No app original ele tinha estas funções/partes: editado, atual, montar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 364 — `js/98-drive.js` (era `client/public/ferramentas/mini-juridico/js/22-drive.js`, 87 linhas)

```text
Crie js/98-drive.js. Ele faz: Assistente Jurídico — 22-drive.js ☁️ GOOGLE DRIVE DIRETO: manda e busca arquivos na SUA conta do Drive, numa pasta "Assistente Jurídico", sem precisar do app do Drive. Precisa de um "ID do cliente" (Client ID) do Google — é de graça, faz uma.
No app original ele tinha estas funções/partes: cfg, salvar, configurado, conectar, api, pasta, enviar, listar, baixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 365 — `js/98-processar-abas.js` (era `client/public/ferramentas/mini-juridico/js/23-processar-abas.js`, 132 linhas)

```text
Crie js/98-processar-abas.js. Ele faz: Assistente Jurídico — 23-processar-abas.js (17/12-AP) ⚡ PROCESSAR EM ABAS (igual o CodeLens): em vez de tudo empilhado numa tela comprida, uma faixa de abas em cima: 📄 Processo · 📝 Resultado · 💬 Conversa · 📁 Arquivos · ⌨️ Terminal · ▦ Tudo.
No app original ele tinha estas funções/partes: agrupar, tem, recados, hospedar, grudar, contar, montar, ligarTerminal, comecar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 366 — `js/98-regras.js` (era `client/public/ferramentas/mini-juridico/js/25-regras.js`, 160 linhas)

```text
Crie js/98-regras.js. Ele faz: Assistente Jurídico — 25-regras.js 📜 O "cérebro" do seu escritório, que cresce com o tempo, SEM mexer no código: - Regras: como a IA deve escrever e processar (cole quantas quiser; liga/desliga). - Memória: o que a IA deve saber (dados do escritório, preferências, casos).
No app original ele tinha estas funções/partes: adicionarPacote, tirarRepetidas, carregar, paraIA, textoMotor, eEditado, ligarMotor, pintarSel, mostrar, montar, exportar, pintar, clique.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 367 — `js/98-editor.js` (era `client/public/ferramentas/mini-juridico/js/30-editor.js`, 133 linhas)

```text
Crie js/98-editor.js. Ele faz: Assistente Jurídico — 30-editor.js ✏️ Editor com formatação de verdade (folha A4, padrão ABNT): negrito, itálico, sublinhado, títulos, citação recuada, alinhamento, recuo da 1ª linha, listas, fonte e tamanho. Baixa em Word (.docx) de verdade.
No app original ele tinha estas funções/partes: montar, voltarSelecao, estilizar, marcarMudou, html, texto, nomeArquivo, paginaHtml, abrir, salvar, iaNaSelecao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 368 — `js/98-docx.js` (era `client/public/ferramentas/mini-juridico/js/35-docx.js`, 196 linhas)

```text
Crie js/98-docx.js. Ele faz: Assistente Jurídico — 35-docx.js ⬇ Word de VERDADE (.docx), feito aqui no aparelho, sem internet. Folha A4, margens ABNT (3/3/2/2 cm), Times 12, espaçamento 1,5, recuo de 2,5 cm na 1ª linha, citação recuada 4 cm em 10 pt,.
No app original ele tinha estas funções/partes: tamanhoMeioPonto, run, runs, paragrafo, alinhamento, corpo, bloco, filhos, despeja, timbrados, gerarComModelo, gerar, parTimbre, escolher, baixar, importarModelo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 369 — `js/98-conversa.js` (era `client/public/ferramentas/mini-juridico/js/40-conversa.js`, 166 linhas)

```text
Crie js/98-conversa.js. Ele faz: Assistente Jurídico — 40-conversa.js 💬 Conversa com a IA sobre o caso — por texto ou por VOZ. 📎 Contexto: o documento do Editor, o texto do Processar ou um arquivo. 🔁 Modo voz: você fala → a IA responde em voz natural → escuta de novo.
No app original ele tinha estas funções/partes: nova, montar, pintarAssunto, definirContexto, pintarContexto, listar, pintar, guardar, enviar, escutar, alternarModoVoz, pintarModo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 370 — `js/98-voz-conversa.js` (era `client/public/ferramentas/mini-juridico/js/42-voz-conversa.js`, 218 linhas)

```text
Crie js/98-voz-conversa.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: ACOES_MOTOR, regrasAcoes, cfgConv, salvarCfg, contexto, sistema, abrir, pintarVozes, mostrarVoz, mini, fechar, mudar, bolha, tocou, pararRec, ouvir, enviarAgora, responder.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 371 — `js/98-clientes.js` (era `client/public/ferramentas/mini-juridico/js/45-clientes.js`, 183 linhas)

```text
Crie js/98-clientes.js. Ele faz: Assistente Jurídico — 45-clientes.js  (02/12) 👥 Cadastro de clientes + documentos prontos (procuração, declaração de hipossuficiência, contrato de honorários). Cadastrou uma vez → gera o documento com os dados preenchidos, abre no ✏️ Editor ou baixa em Word.
No app original ele tinha estas funções/partes: abrirDB, req, todos, guardar, apagar, modelos, adv, dataExtenso, preencher, emHtml, montar, carregar, pintarLista, abrirFicha, lerFicha, salvarFicha, gerarDoc, ligarModelos.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 372 — `js/98-documentos.js` (era `client/public/ferramentas/mini-juridico/js/50-documentos.js`, 86 linhas)

```text
Crie js/98-documentos.js. Ele faz: Assistente Jurídico — 50-documentos.js 📁 Documentos salvos no aparelho + 🕐 histórico do que a IA fez. Abrir no Editor, baixar em Word, mandar ao Drive, duplicar, apagar. 💾 Backup de tudo num arquivo só (e restaurar em outro aparelho).
No app original ele tinha estas funções/partes: nomeArq, montar, casa, pintar, item, acao, backup, restaurar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 373 — `js/98-github.js` (era `client/public/ferramentas/mini-juridico/js/52-github.js`, 113 linhas)

```text
Crie js/98-github.js. Ele faz: Assistente Jurídico — 52-github.js  (04/12) ☁️ GITHUB COMO "NUVEM" — sem banco de dados, sem conta nova: • Mandar: faz o backup de tudo (documentos, modelos, ementas, conversas, clientes, regras) e guarda num repositório SEU e PRIVADO, com data e hora.
No app original ele tinha estas funções/partes: b64, explicar, pedir, fim, repoPronto, guardarArquivo, enviar, puxar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 374 — `js/98-biblioteca.js` (era `client/public/ferramentas/mini-juridico/js/55-biblioteca.js`, 87 linhas)

```text
Crie js/98-biblioteca.js. Ele faz: Assistente Jurídico — 55-biblioteca.js 📐 Modelos (peças prontas com [CAMPOS]) e 📚 Ementas (jurisprudência que VOCÊ guarda — a IA só usa as que você marcar; nada inventado). 🪄 Preencher modelo com o caso: a IA completa os [CAMPOS] com o texto do ⚡ Processar.
No app original ele tinha estas funções/partes: montar, pintarModelos, pintarEmentas, acao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 375 — `js/98-restaurar.js` (era `client/public/ferramentas/mini-juridico/js/56-restaurar.js`, 55 linhas)

```text
Crie js/98-restaurar.js. Ele faz: SK Jurídico HTML — 56-restaurar.js · ♻️ RESTAURAR QUALQUER BACKUP (18/11) Escolha QUALQUER arquivo dos seus apps (backup do SK Jurídico, do Meu Chat, o ⬇ backup do 🗄 Banco/Neon, o banco antigo do SK Jurídico 1.7 da Replit…). Ele RECONHECE sozinho o formato, mostra o que achou e traz para o lugar certo. Sempre JUNTA (não apaga nada do que já está aqui).
No app original ele tinha estas funções/partes: lerArquivo, janela, abrirArquivo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 376 — `js/98-codigos.js` (era `client/public/ferramentas/mini-juridico/js/60-codigos.js`, 135 linhas)

```text
Crie js/98-codigos.js. Ele faz: Assistente Jurídico — 60-codigos.js 🧪 MEUS CÓDIGOS: playground que GUARDA. Para os seus códigos jurídicos (calculadoras, modelos em HTML, ferramentas antigas…). Cole ou importe (vários de uma vez, inclusive .zip), rode ao vivo.
No app original ele tinha estas funções/partes: humano, tipoDe, chaveDe, jaTem, tirarRepetidos, ant, playground, montar, guarda, carregar, pintar, abrir, modo, rodar, fechar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 377 — `js/98-ferramentas.js` (era `client/public/ferramentas/mini-juridico/js/70-ferramentas.js`, 218 linhas)

```text
Crie js/98-ferramentas.js. Ele faz: Assistente Jurídico — 70-ferramentas.js 🧰 As ferramentas que já funcionam, cada uma no seu arquivo (ferramentas/), abertas aqui dentro. Ficam "vivas": trocar de aba não apaga o que estava sendo feito nelas.
No app original ele tinha estas funções/partes: montar, meus, abre, nuvem, paraHTML, idx, lerTexto, pintarMeus, abrirMeu, injetar, nota, paraTerminal, passarChave, tenta, carregarJS, por, abrir, mandarAIStudio.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 378 — `js/98-terminal-pc.js` (era `client/public/ferramentas/mini-juridico/js/72-terminal-pc.js`, 268 linhas)

```text
Crie js/98-terminal-pc.js. Ele faz: Assistente Jurídico — 72-terminal-pc.js (15/12) ⌨️ TERMINAL DO COMPUTADOR dentro do ⚡ Processar (sem AI Studio, sem Termux). Só aparece no programa do PC (SK-Juridico-PC.py → http://127.0.0.1:7720), que já liga o terminal. • 📤 manda o texto / os arquivos do processo para a pasta sk\processo do computador.
No app original ele tinha estas funções/partes: token, lerMinhas, gravarMinhas, ligado, win, pausa, sep, status, gravar, escrever, pintarStatus, conectar, fim, garantir, mandar, comando, prontas, tipoDe.
Ele chamava estes endereços: http://127.0.0.1:, /sk-status, /pc/gravar. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 379 — `js/98-config.js` (era `client/public/ferramentas/mini-juridico/js/80-config.js`, 321 linhas)

```text
Crie js/98-config.js. Ele faz: Assistente Jurídico — 80-config.js ⚙️ Chave da IA (Gemini grátis + Groq de reserva), voz, seus dados e regras do escritório (a IA segue sempre). Tudo fica só neste aparelho.
No app original ele tinha estas funções/partes: montar, pintarOutra, salvarO, pintarProv, salvarDr, preencherOl, olMsg, mostra, pega, rodarProg, msg, ensina, manda, espera, bindCp, pintarCat, guardarChave, linkBusca.
Ele chamava estes endereços: ollama/, ollama/faxina-termux.sh, ollama/faxina-pc.bat, ollama/arrumar-tudo-termux.sh, ollama/arrumar-tudo-pc.bat, ollama/consertar-ollama-termux.sh, ollama/consertar-ollama-pc.bat, kits/voz-francisco.py. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 380 — `js/98-conta-neon-embutida.js` (era `client/public/ferramentas/mini-juridico/js/conta-neon-embutida.js`, 16 linhas)

```text
Crie js/98-conta-neon-embutida.js. Ele faz: 🐘 CONTA NO NEON EMBUTIDA (26/11) — igual à Replit: abriu em qualquer aparelho → e-mail + senha → tudo lá. O que vai aqui é o endereço do SEU banco Neon com um usuário LIMITADO ("sk_app"). Esse usuário NÃO lê nem apaga tabela nenhuma: ele só consegue chamar as funções sk_… (entrar, listar e gravar SÓ as coisas da conta que entrou com e-mail e senha). É público de propósito, como a chave "publishable".
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 381 — `js/98-janela-pc.js` (era `client/public/ferramentas/mini-juridico/js/janela-pc.js`, 20 linhas)

```text
Crie js/98-janela-pc.js. Ele faz: 🖥 JANELA DO PC (18/11) — igual ao Mini SK para PC: um botão para a janela ir de 📱 cara de celular → 📟 média → 🖥 tela cheia, e voltar. Só aparece no programa .exe.
No app original ele tinha estas funções/partes: ler, por, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 382 — `js/98-conta-neon.js` (era `client/public/ferramentas/mini-juridico/js/lib/conta-neon.js`, 246 linhas)

```text
Crie js/98-conta-neon.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: ativa, conn, sessao, guardarSessao, traduzir, sk_, chamar, token, lista, pega, grava, trazerPrefs, mandarPrefs, b64, deB64, cadeado, trazerChaves, mandarChaves.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 383 — `js/98-banco-neon-html.js` (era `client/public/ferramentas/mini-juridico/js/lib/ferr/banco-neon_html.js`, 3 linhas)

```text
Crie js/98-banco-neon-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: vazio, quando, txtHtml, colunas, parse, pareceComando, media, deTabelas, detectar, formatoMarkdown, mostrarModelo, traduzir, listar, grade, cel, nomeSeguro, ver, baixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 384 — `js/98-calculadora-sentenca-html.js` (era `client/public/ferramentas/mini-juridico/js/lib/ferr/calculadora-sentenca_html.js`, 3 linhas)

```text
Crie js/98-calculadora-sentenca-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: setClock, log, avisar, fmtBRL, fmtPct, fmtFator, toNum, parseDateBR, dateToYM, listMonths, ymToLabel, mesNome, numU, anoU, lerTabelaMeses, lerColunasPorMes, tipoTabela, buscarSerie.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 385 — `js/98-colador-html.js` (era `client/public/ferramentas/mini-juridico/js/lib/ferr/colador_html.js`, 3 linhas)

```text
Crie js/98-colador-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: uid, ler, gravar, nomeLista, nomeDe, pintar, fixar, tirar, mover, recarregar, pintarJanela, iniciar, montar, salvar, daLista, contar, pintarListas, caixaDe.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 386 — `js/98-comunicacoes-html.js` (era `client/public/ferramentas/mini-juridico/js/lib/ferr/comunicacoes_html.js`, 3 linhas)

```text
Crie js/98-comunicacoes-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: esc, PAI, carregarDados, iso, periodo, limpar, fData, parse, paraData, sessao, soDig, lerClientes, cols, contaCli, clienteDo, aviso, blocoRobo, chave.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 387 — `js/98-conversor-indices-html.js` (era `client/public/ferramentas/mini-juridico/js/lib/ferr/conversor-indices_html.js`, 3 linhas)

```text
Crie js/98-conversor-indices-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: num, ano, mesDe, chave, fmtMes, ler, pos, lerColunasPorMes, proxMes, tipoAuto, converter, saida, grafico, calcular, render, copiar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 388 — `js/98-datajud-html.js` (era `client/public/ferramentas/mini-juridico/js/lib/ferr/datajud_html.js`, 3 linhas)

```text
Crie js/98-datajud-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: esc, ler, gravar, mascara, tribunal, chamar, dataBR, render, ultimaMov, paraBanco, consultar, lista.
Ele chamava estes endereços: https://api-publica.datajud.cnj.jus.br/api_publica_. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 389 — `js/98-estudio-historias.js` (era `client/public/ferramentas/mini-juridico/js/lib/ferr/estudio-historias.js`, 3 linhas)

```text
Crie js/98-estudio-historias.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: buscar, parar, sistema, roteiroModelo, passo, pintar, textoRoteiro, fft, tirarRuido, aparar, salaImpulso, cfg, gerar, Ponte, cabecalhos, do_OPTIONS, do_GET, do_POST.
Ele chamava estes endereços: /proxy/ia, https://corsproxy.io/?, https://generativelanguage.googleapis.com/v1beta/models/, voz-francisco.py, kits/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 390 — `js/98-extrator-html.js` (era `client/public/ferramentas/mini-juridico/js/lib/ferr/extrator_html.js`, 3 linhas)

```text
Crie js/98-extrator-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: esc, LEITOR, hist, salvarHist, renderHist, status, buscar, absoluto, analisar, addRec, extrair, realce, conteudoAba, mostrar, copiar, baixar, nomeBase, CRC.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 391 — `js/98-extrator-juridico-html.js` (era `client/public/ferramentas/mini-juridico/js/lib/ferr/extrator-juridico_html.js`, 3 linhas)

```text
Crie js/98-extrator-juridico-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: qsa, esc, copyText, dlBlob, toast, loadKeyFromStorage, detectKeyProvider, detectProvider, saveKey, updateKeyHint, iaJuridico, usarJur, callAI, toggleAI, clearAI, openKeyModal, closeKeyModal, addMsg.
Ele chamava estes endereços: https://api.anthropic.com/v1/messages, https://generativelanguage.googleapis.com/v1beta/models/${model||, ${base}/chat/completions. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 392 — `js/98-extrator-regras-html.js` (era `client/public/ferramentas/mini-juridico/js/lib/ferr/extrator-regras_html.js`, 3 linhas)

```text
Crie js/98-extrator-regras-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: nota, tipoSugerido, deCodigo, deJSON, anda, deTexto, ehTitulo, deDocx, lerUm, processar, visiveis, pintar, pega, resumir, levar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 393 — `js/98-gerenciador-chaves-html.js` (era `client/public/ferramentas/mini-juridico/js/lib/ferr/gerenciador-chaves_html.js`, 3 linhas)

```text
Crie js/98-gerenciador-chaves-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: aviso, b64, de64, chaveDe, ler, gravar, abrir, inicio, esconder, nomeTipo, pintar, limpar, buscar, testar, hoje, baixar.
Ele chamava estes endereços: http://127.0.0.1:, https://corsproxy.io/?. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 394 — `js/98-leitor-md-html.js` (era `client/public/ferramentas/mini-juridico/js/lib/ferr/leitor-md_html.js`, 3 linhas)

```text
Crie js/98-leitor-md-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: ESC, mdHtml, inl, fechar, mostrar, juntar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 395 — `js/98-limpador-html.js` (era `client/public/ferramentas/mini-juridico/js/lib/ferr/limpador_html.js`, 3 linhas)

```text
Crie js/98-limpador-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: esc, fmt, linhasDaPagina, lerPdf, lerTxt, progresso, adicionar, regrasAtivas, minhasRegras, normLinha, acharRepetidas, nivelLinha, nucleo, desembolar, limparPagina, indexarPecas, montarPecas, textoIndice.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 396 — `js/98-montador-html.js` (era `client/public/ferramentas/mini-juridico/js/lib/ferr/montador_html.js`, 3 linhas)

```text
Crie js/98-montador-html.js. Ele é uma parte de logica do app.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 397 — `js/98-montador-padroes-html.js` (era `client/public/ferramentas/mini-juridico/js/lib/ferr/montador-padroes_html.js`, 3 linhas)

```text
Crie js/98-montador-padroes-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: esc, tipo, pedacos, forma, semTexto, analisar, sugerir, escolher, pintarCols, normal, linhasDoPadrao, montar, fmt, num, saida, modelos, gravarModelos, pintarModelos.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 398 — `js/98-navegador-sk.js` (era `client/public/ferramentas/mini-juridico/js/lib/ferr/navegador-sk.js`, 3 linhas)

```text
Crie js/98-navegador-sk.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: comTempo, pareceHtml, lerTexto, tradTexto, limpa, modo, traduzir, linkReal, montarPagina, montarLeitura, mostrar, favs, pintarFavs, textoAtual, titulo, precisa, pintarModo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 399 — `js/98-perito-html.js` (era `client/public/ferramentas/mini-juridico/js/lib/ferr/perito_html.js`, 3 linhas)

```text
Crie js/98-perito-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: EMBUTIDO, esc, latin1, deLatin1, juntar, utf8, decTexto, tamanhoTxt, sha256js, sha256, inflar, inflarZlib, mkData, dataPdf, dataExif, dataIso, difTxt, num.
Ele chamava estes endereços: https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&q=. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 400 — `js/98-testar-ia-html.js` (era `client/public/ferramentas/mini-juridico/js/lib/ferr/testar-ia_html.js`, 3 linhas)

```text
Crie js/98-testar-ia-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: prov, pintarProv, passo, motivo, chamar.
Ele chamava estes endereços: /proxy/ia, https://corsproxy.io/?. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 401 — `js/98-token-pdpj-html.js` (era `client/public/ferramentas/mini-juridico/js/lib/ferr/token-pdpj_html.js`, 3 linhas)

```text
Crie js/98-token-pdpj-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: ler, gravar, noPC, formatarPem, derLen, der, pkcs1para8, bytesDaChave, hasAlgOid, b64u, txt64, chave, gerarToken, copiar, pintarAba, endereco, buscar.
Ele chamava estes endereços: /proxy/pdpj. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 402 — `js/98-transcrever-html.js` (era `client/public/ferramentas/mini-juridico/js/lib/ferr/transcrever_html.js`, 3 linhas)

```text
Crie js/98-transcrever-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: chavesDoApp, lerLocal, gravarLocal, chave, pintarChave, tamanho, relogio, sha256, duracao, tipoDe, pintar, transcrever, groq, gemini, texto, baixar.
Ele chamava estes endereços: https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 403 — `js/98-nuvem-neon.js` (era `client/public/ferramentas/mini-juridico/js/lib/nuvem-neon.js`, 75 linhas)

```text
Crie js/98-nuvem-neon.js. Ele faz: 🐘 Nuvem pelo NEON (17/11) — usada pelo Meu Chat e pelo SK Jurídico HTML. Você cola o endereço do banco (a "connection string" postgresql://…) e pronto: o app cria a tabela SOZINHO (não precisa rodar nada em inglês no site do Neon). ⚠ Esse endereço tem a SENHA do banco: fica só no seu aparelho (como uma chave de IA),.
No app original ele tinha estas funções/partes: traduzir, preparar, upsert, listar, conv, consulta.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 404 — `js/98-playground-replit.js` (era `client/public/ferramentas/mini-juridico/js/lib/playground-replit.js`, 251 linhas)

```text
Crie js/98-playground-replit.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: ESC, App, completo, limparDoc, detectar, preJSX, docHTML, docReact, mdHtml, inl, fechar, docReactViva, documento, doZip, pasta, junta, achar, abrir.
O original usava as bibliotecas react, react-dom: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 405 — `js/98-previa-viva.js` (era `client/public/ferramentas/mini-juridico/js/lib/previa-viva.js`, 128 linhas)

```text
Crie js/98-previa-viva.js. Ele faz: AI Studio — previa-viva.js (11/12-A) · 👁 PRÉVIA QUE RODA PROJETO MODULAR Pega TODOS os arquivos do projeto e monta UMA página que roda sozinha: - CSS (com imagens/fontes de dentro), scripts normais, na ordem do index; - módulos (import/export) que chamam outros módulos — inclusive .ts/.tsx/.jsx;.
No app original ele tinha estas funções/partes: ext, b64, carregarBabel, montar, dirDe, norm, achar, resolver, dataUri, cssCom, modulo, visita, aviso, bin.
Ele chamava estes endereços: dados/x.json. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 406 — `js/98-receitas-guardar.js` (era `client/public/ferramentas/mini-juridico/js/lib/receitas-guardar.js`, 128 linhas)

```text
Crie js/98-receitas-guardar.js. Ele faz: 💾 GUARDAR E PUXAR AS RECEITAS — igual no AI Studio, no Caça-Bug, no Mini SK e no Jurídico (15/12) ☁️ Nuvem: um arquivo só (receitas/minhas-receitas.json) no SEU repositório PRIVADO do GitHub (sk-dados), o mesmo do "☁️ Repositório" dos apps. Qualquer app puxa as mesmas receitas. Mandar e puxar SOMAM: nada some. 📋 Copiar · 📤 Compartilhar · ⬇ Baixar: para quando o celular não deixa baixar.
No app original ele tinha estas funções/partes: cfg, salvarCfg, temToken, esc, enc, dec, limpo, juntar, base, lerNuvem, mandarNuvem, auto, copiarTexto, copiarVelho, baixar, compartilhar, painel, nomeArq.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 407 — `js/98-receitas-leitor.js` (era `client/public/ferramentas/mini-juridico/js/lib/receitas-leitor.js`, 113 linhas)

```text
Crie js/98-receitas-leitor.js. Ele faz: receitas-leitor.js (13/12-A) · 📜 lê receita de QUALQUER jeito que a IA mandar Aceita: o .json do AI Studio · JSON "torto" da Monica/Claude (com ```json, comentários, vírgula sobrando, aspas curvas, {"receitas":[…]}, "script"/ "codigo"/"content" no lugar de "code") · texto com vários ```python ··· ```.
No app original ele tinha estas funções/partes: tipo, nomeDe, consertaJSON, deObjeto, deJSON, anda, deBlocos, ler, limpo, juntar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 408 — `js/98-receitas-prontas.js` (era `client/public/ferramentas/mini-juridico/js/lib/receitas-prontas.js`, 12 linhas)

```text
Crie js/98-receitas-prontas.js. Ele faz: AI Studio — receitas-prontas.js (13/12): as receitas que já vêm dentro.
No app original ele tinha estas funções/partes: escolher, abrir_pasta, garantir, limpar, trecho, data_br, pedir_chave, http, escolher_modelo, perguntar_ia, pegar_projeto, linha_de, padrao, existe, sec, roda.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 409 — `js/98-reconhecer.js` (era `client/public/ferramentas/mini-juridico/js/lib/reconhecer.js`, 126 linhas)

```text
Crie js/98-reconhecer.js. Ele faz: ♻️ RECONHECER (18/11) — a mesma peça no Meu Chat, no SK Jurídico HTML e no 🗄 Banco. Recebe QUALQUER coisa que veio dos seus apps e diz sozinho O QUE É e PARA ONDE VAI: - backup do Meu Chat (.json) · backup do SK Jurídico HTML / Assistente Jurídico (.json) - o "⬇ backup" do 🗄 Banco (todas as tabelas) ou o próprio banco lido direto (Neon).
No app original ele tinha estas funções/partes: vazio, quando, txtHtml, colunas, parse, pareceComando, media, deTabelas, detectar, formatoMarkdown.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 410 — `js/98-saldo-comum.js` (era `client/public/ferramentas/mini-juridico/js/lib/saldo-comum.js`, 98 linhas)

```text
Crie js/98-saldo-comum.js. Ele faz: 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você coloca QUANTO DE CRÉDITO pôs em cada IA (ex.: US$ 5 no Claude). - A cada resposta: quanto custou (pelos tokens que a própria IA informa) e QUANTO AINDA RESTA. - 🔄 "Buscar preços de hoje": pega a tabela pública do OpenRouter (sem chave). Se não der, usa a tabela daqui.
No app original ele tinha estas funções/partes: ler, gravar, prov, norm, dolar, geminiPago, preco, registrar, fmt, reais, fmtR, restante, linha, atualizarPrecos, esc, painel, pintar.
Ele chamava estes endereços: https://openrouter.ai/api/v1/models. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 411 — `js/98-segredos.js` (era `client/public/ferramentas/mini-juridico/js/lib/segredos.js`, 47 linhas)

```text
Crie js/98-segredos.js. Ele faz: 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem parar no chat, na IA nem na nuvem. Usado pelo Meu Chat e pelo SK Jurídico HTML. - ehSecreta(chave): true se for a chave "service" + "_role", "sb_secret_…", token "sbp_…" etc. (A palavra "service" + "_role" fica ESCONDIDA dentro da chave eyJ…: é preciso abrir a chave para ver.).
No app original ele tinha estas funções/partes: papelJwt, achar, tampar, ehSecreta.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 412 — `js/98-sk-backup.js` (era `client/public/ferramentas/mini-juridico/js/lib/sk-backup.js`, 192 linhas)

```text
Crie js/98-sk-backup.js. Ele faz: 💾 SK BACKUP + ♻️ RESTAURADOR (17/12) — o mesmo no Jurídico, no Mini SK e onde precisar • 💾 Guardar: escolha arquivos (do celular ou do PC) → vão num .zip para o SEU GitHub PRIVADO (repositório sk-dados, pasta backups/). Não enche o aparelho. Arquivo grande vai em partes. • ☁️ Meus backups: lista o que está guardado → 👁 ver → ⬇ baixar tudo ou só um arquivo.
No app original ele tinha estas funções/partes: cfg, salvarCfg, esc, tam, b64, unb64, repo, porArquivo, pegarArquivo, guardar, listar, abrirBackup, arquivosDoJSON, ext, visita, reconhecer, montar, pintaTk.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 413 — `js/98-nuvem-embutida.js` (era `client/public/ferramentas/mini-juridico/js/nuvem-embutida.js`, 11 linhas)

```text
Crie js/98-nuvem-embutida.js. Ele faz: ☁️ SUPABASE EMBUTIDO (17/11 · 20/11: projeto do Maikon, conta maikonmg1@hotmail.com, chave publishable) Estas duas informações são PÚBLICAS de propósito (todo site que usa Supabase tem elas dentro). Quem protege os seus dados é o LOGIN (e-mail e senha) e a regra "cada um vê o seu" da tabela. Com elas aqui dentro, em qualquer aparelho o app abre a tela de login: e-mail + senha e pronto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 414 — `js/98-tema.js` (era `client/public/ferramentas/mini-juridico/js/tema.js`, 44 linhas)

```text
Crie js/98-tema.js. Ele faz: 🎨 TEMA — trocar as cores do app (18/11). O mesmo arquivo em todos os apps do Maikon. Escuro (o de sempre) · Claro · Alto contraste (letra bem branca no preto) · Papel (sépia, cansa menos a vista). Cada app diz quais são as cores dele (window.TEMA_APP) e onde fica o botão 🎨. Fica guardado neste aparelho. Não muda nada do projeto, só as cores da tela.
No app original ele tinha estas funções/partes: ler, aplicar, menu, fora, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 415 — `js/98-voz-francisco.js` (era `client/public/ferramentas/mini-juridico/kits/voz-francisco.py`, 134 linhas)

```text
Crie js/98-voz-francisco.js. Ele faz: !/usr/bin/env python3 -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: _listar, _falar, Voz, _cabecalhos, do_OPTIONS, _json, _pedido, do_GET, do_POST, _tratar, log_message.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 416 — `js/98-datajud.js` (era `client/public/ferramentas/mini-juridico/netlify/functions/datajud.js`, 14 linhas)

```text
Crie js/98-datajud.js. Ele faz: 📡 Ponte do DataJud (CNJ) — a API pública não deixa ser chamada direto do navegador (CORS); esta função do Netlify chama por você. Chave PÚBLICA do CNJ (a mesma para todo mundo, divulgada na página da API Pública). Se o CNJ trocar, defina DATAJUD_KEY no Netlify.
Ele chamava estes endereços: https://api-publica.datajud.cnj.jus.br/api_publica_. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 417 — `js/98-00c-ferr-dentro.js` (era `client/public/ferramentas/mini-sk/js/00c-ferr-dentro.js`, 45 linhas)

```text
Crie js/98-00c-ferr-dentro.js. Ele faz: Mini SK — 00c-ferr-dentro.js · 🧰 FERRAMENTAS QUE ABREM EM QUALQUER LUGAR (05/12) Quando o Mini SK abre FORA de um site (direto do arquivo, ou dentro desses programas que "viram app"), o Android/Chrome proíbe uma página HTML de falar com outra — as ferramentas (🗄 Banco, 🎯 Tocar e mudar, 🧰…) ficavam brancas.
No app original ele tinha estas funções/partes: baixar, tenta, trocar, olhar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 418 — `js/98-conta.js` (era `client/public/ferramentas/mini-sk/js/04-conta.js`, 25 linhas)

```text
Crie js/98-conta.js. Ele faz: Mini SK — 04-conta.js SEM login, SEM nuvem, SEM banco de dados. Tudo fica só neste aparelho. Este arquivo só existe para os outros módulos continuarem funcionando: ele diz "não há nuvem" e limpa qualquer ligação antiga com o Supabase.
No app original ele tinha estas funções/partes: nada.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 419 — `js/98-fs.js` (era `client/public/ferramentas/mini-sk/js/10-fs.js`, 290 linhas)

```text
Crie js/98-fs.js. Ele faz: Mini SK — 10-fs.js Projetos e arquivos. Cada projeto fica salvo no navegador (IndexedDB). - Reconhece o tipo do arquivo pela extensão (HTML, CSS, JS, JSON, Python…) - Reconhece a codificação (UTF-8, UTF-8 com BOM, UTF-16, Windows-1252/Latin-1).
No app original ele tinha estas funções/partes: extOf, baseName, dirName, norm, typeOf, decodeBytes, looksBinary, toBase64, fromBase64, recordFromBytes, saveNow, touch, getDir, sort, ensureParents, commonRoot.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 420 — `js/98-zip.js` (era `client/public/ferramentas/mini-sk/js/20-zip.js`, 219 linhas)

```text
Crie js/98-zip.js. Ele faz: Mini SK — 20-zip.js Lê e cria arquivos .zip SEM biblioteca externa (funciona offline). Usa o descompactador que já vem no navegador (DecompressionStream).
No app original ele tinha estas funções/partes: CRC_TABLE, crc32, streamThrough, read, write, tipoPorBytes, tarCabecalhoOk, ehCompactado, nomeSemExt, formatoNaoAbre, lerTar, str, readAny.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 421 — `js/98-highlight.js` (era `client/public/ferramentas/mini-sk/js/30-highlight.js`, 127 linhas)

```text
Crie js/98-highlight.js. Ele faz: Mini SK — 30-highlight.js Cores do código (realce de sintaxe) para HTML, CSS, JavaScript/TypeScript, JSON, Python, Markdown, SQL, YAML/.env e Shell. Sem biblioteca externa.
No app original ele tinha estas funções/partes: esc, span, lex, html.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 422 — `js/98-editor.js` (era `client/public/ferramentas/mini-sk/js/40-editor.js`, 261 linhas)

```text
Crie js/98-editor.js. Ele faz: Mini SK — 40-editor.js O editor de código: abas, cores, números de linha, Tab/Enter inteligentes, ir para linha, selecionar um trecho (usado pela busca e pela IA). Imagens abrem como imagem; outros binários mostram tamanho e "Baixar".
No app original ele tinha estas funções/partes: build, applyPrefs, paint, paintSoon, syncScroll, renderTabs, updateStatus, open, close, showEmpty, onInput, insertText, onKey, goToLinePrompt, reveal.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 423 — `js/98-tree.js` (era `client/public/ferramentas/mini-sk/js/50-tree.js`, 240 linhas)

```text
Crie js/98-tree.js. Ele faz: Mini SK — 50-tree.js Árvore de arquivos: pastas dentro de pastas, criar, renomear, duplicar, mover (arrastando ou digitando o caminho), apagar, baixar, analisar com IA. Importa arquivos soltos, pasta inteira ou .zip.
No app original ele tinha estas funções/partes: build, render, walk, targetDir, onClick, toolbar, newFile, newDir, starter, expandTo, rename, moveAsk, move, remove, downloadNode, openMenu, popup, outside.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 424 — `js/98-preview.js` (era `client/public/ferramentas/mini-sk/js/60-preview.js`, 380 linhas)

```text
Crie js/98-preview.js. Ele faz: Mini SK — 60-preview.js Preview ao vivo, sempre na parte de baixo (pode aumentar, diminuir ou esconder arrastando a barrinha). Monta a página com TODOS os arquivos do projeto: CSS, JS, imagens, módulos (import/export) e até fetch('dados.json').
No app original ele tinha estas funções/partes: build, onClick, applySize, setupGrip, end, htmlFiles, pickTarget, fillSelect, isExternal, resolve, revokeAll, mkPage, fileURL, rewriteCss, rewriteModule, fix, consoleShim, buildHtml.
O original usava as bibliotecas  + q + u + q + : em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: dados.json. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 425 — `js/98-tsx.js` (era `client/public/ferramentas/mini-sk/js/61-tsx.js`, 133 linhas)

```text
Crie js/98-tsx.js. Ele faz: Mini SK — 61-tsx.js ⚛️ Prévia de UM componente .tsx / .jsx (do jeito dos sites de "playground"): - traduz o TSX para JavaScript (Babel, baixado uma vez da internet); - segue os imports do próprio projeto (./x, ../x, @/x) e traduz também;.
No app original ele tinha estas funções/partes: carregarBabel, acharArquivo, tentar, deFora, montar, urlDe, mostrarErro, Guarda.
O original usava as bibliotecas react, react-dom,  + JSON.stringify(principal) + : em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 426 — `js/98-search.js` (era `client/public/ferramentas/mini-sk/js/70-search.js`, 119 linhas)

```text
Crie js/98-search.js. Ele faz: Mini SK — 70-search.js Buscar (e trocar) em todos os arquivos do projeto. Cada resultado mostra arquivo e linha com o trecho DESTACADO; tocar abre o arquivo já com o trecho selecionado. "Trocar tudo" cria um checkpoint antes.
No app original ele tinha estas funções/partes: build, makeRegex, includeFilter, search, replaceAll.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 427 — `js/98-ai.js` (era `client/public/ferramentas/mini-sk/js/80-ai.js`, 1095 linhas)

```text
Crie js/98-ai.js. Ele faz: Mini SK — 80-ai.js IA para ajudar a escrever código. - Chaves: cole qualquer chave, o provedor é reconhecido sozinho (Groq gsk_, Gemini AIza, OpenAI sk-, Claude sk-ant-, OpenRouter sk-or-, xAI xai-).
No app original ele tinha estas funções/partes: detect, saveKeys, current, curInfo, tok, adjust, aiFetch, errorText, gFetch, geminiBody, listModels, paraAnthropic, paraOpenAI, temImagem, chat, finish, dicaImagem, readSSE.
Ele chamava estes endereços: https://api.anthropic.com/v1/models?limit=100, http://127.0.0.1:11434/api/version. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 428 — `js/98-80b-web.js` (era `client/public/ferramentas/mini-sk/js/80b-web.js`, 159 linhas)

```text
Crie js/98-80b-web.js. Ele faz: 🌐 Internet para a IA do Mini SK: pesquisar (DuckDuckGo, grátis, sem chave) e ler links. O navegador não deixa uma página ler outros sites direto (a trava "CORS"). Então tenta, nesta ordem: 1. 📦 dentro do APK: o próprio Android busca (AndroidBridge.buscar) 2. 💻 no Mini SK para PC: o programa busca (miniskPC.buscar).
No app original ele tinha estas funções/partes: porAndroid, comTempo, texto, limpar, linkReal, lerResultadosHTML, lerResultadosMD, wikipedia, pesquisar, lerPagina, blocoPesquisa, blocoLink.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 429 — `js/98-gasto.js` (era `client/public/ferramentas/mini-sk/js/81-gasto.js`, 142 linhas)

```text
Crie js/98-gasto.js. Ele faz: Mini SK — 81-gasto.js 💰 Quanto a IA está gastando. - Depois de cada resposta: tokens de entrada (↑ o que foi enviado), tokens de saída (↓ o que a IA escreveu) e o custo em reais.
No app original ele tinha estas funções/partes: dolar, limiteMes, avisoPedido, preco, brl, fmt, custo, registra, totais, antes, previa, resumoHTML, painel.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 430 — `js/98-81b-pronto.js` (era `client/public/ferramentas/mini-sk/js/81b-pronto.js`, 57 linhas)

```text
Crie js/98-81b-pronto.js. Ele faz: Mini SK — 81b-pronto.js · 🔔 AVISO DE "PRONTO" (18/11) A IA demorou (Ollama, código grande, agente)? Ligue 🔔 Avisar na barra da IA: quando ela terminar, o aparelho APITA, VIBRA e mostra uma NOTIFICAÇÃO — pode ir mexer em outra coisa. 🔆 Tela acesa: enquanto ela escreve, a tela não apaga (o Android não pausa o app no meio).
No app original ele tinha estas funções/partes: ligado, apito, avisar, pedir, botoes.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 431 — `js/98-81c-saldo-voz.js` (era `client/public/ferramentas/mini-sk/js/81c-saldo-voz.js`, 50 linhas)

```text
Crie js/98-81c-saldo-voz.js. Ele faz: Mini SK — 81c-saldo-voz.js (05/12) 💳 CRÉDITO: cada resposta da IA já mostrava o custo; agora mostra também QUANTO RESTA do crédito que você pôs (botão 💳 lá em cima). Mesma conta do Caça-Bug e do AI Studio. 🎙 CONVERSAR POR VOZ: botão grandão; ela responde falando e volta a escutar; para com "pode parar".
No app original ele tinha estas funções/partes: prov, chaveAtiva, chip, tok.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 432 — `js/98-voz.js` (era `client/public/ferramentas/mini-sk/js/83-voz.js`, 166 linhas)

```text
Crie js/98-voz.js. Ele faz: Mini SK — 83-voz.js 🗣️ Voz e modo conversa (igual ao jurídico): - Voz: Francisca (neural) quando existe no aparelho, velocidade 1,15, tom 0,95. No PC, pelo navegador Edge, aparece "Microsoft Francisca Online (Natural)".
No app original ele tinha estas funções/partes: salvar, carregarVozes, melhorVoz, limpar, pedacos, falar, parar, estado, ouvir, norm, ehEco, enviarFala, ligar, desligar, ajustesHTML, ligarAjustes.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 433 — `js/98-ponte.js` (era `client/public/ferramentas/mini-sk/js/84-ponte.js`, 68 linhas)

```text
Crie js/98-ponte.js. Ele faz: Mini SK — 84-ponte.js 🔗 Ponte com os outros apps (cada um continua separado, sem bagunça): - 🩺 Mandar o projeto aberto para o Cirurgião (detectar problemas, corrigir). - ↩️ Receber de volta só os arquivos que o Cirurgião corrigiu.
No app original ele tinha estas funções/partes: endereco, arquivosDoProjeto, mandarCirurgiao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 434 — `js/98-checkpoints.js` (era `client/public/ferramentas/mini-sk/js/85-checkpoints.js`, 148 linhas)

```text
Crie js/98-checkpoints.js. Ele faz: Mini SK — 85-checkpoints.js Pontos de volta. Uma "foto" de todos os arquivos do projeto. - Manual: você cria quando quiser (botão 📸 ou Ctrl+S duas vezes). - Automático: antes de apagar, importar, trocar tudo, aplicar código da IA,.
No app original ele tinha estas funções/partes: sizeOf, create, prune, list, restore, limpar, remove, diff, build, render, onClick, sec.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 435 — `js/98-terminal.js` (era `client/public/ferramentas/mini-sk/js/86-terminal.js`, 411 linhas)

```text
Crie js/98-terminal.js. Ele faz: Mini SK — 86-terminal.js ⌨️ Terminal leve, ligado à ÁRVORE do projeto. Funciona no celular, sem internet e sem instalar nada. Criou uma pasta aqui, ela aparece em ☰. Comandos: ls, cd, pwd, tree, cat, head, tail, wc, mkdir, touch, rm, mv, cp,.
No app original ele tinha estas funções/partes: resolve, isDir, isFile, children, allUnder, base, join, print, err, printHTML, promptText, words, flags, checkpoint, show, walk, encName, npmJSON.
Ele chamava estes endereços: https://registry.npmjs.org, https://api.npms.io/v2/search?size=15&q=. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 436 — `js/98-86b-node.js` (era `client/public/ferramentas/mini-sk/js/86b-node.js`, 229 linhas)

```text
Crie js/98-86b-node.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: ehSite, lacreLigado, registrarSW, ligarLacre, carregarScript, carregarCss, arvore, ligar, mostrarServidor, trazer, andar, status, teclas, build, rodar, mandar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 437 — `js/98-86c-termux.js` (era `client/public/ferramentas/mini-sk/js/86c-termux.js`, 595 linhas)

```text
Crie js/98-86c-termux.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: telaCheia, sair, tecla, volta, status, carregarScript, carregarCss, prepararTela, escreverTela, enviar, tamanho, conectar, desconectar, copiar, buildPC, pcDica, enderecoVer, letra.
O original usava as bibliotecas http, fs, path, os: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 438 — `js/98-86d-kits.js` (era `client/public/ferramentas/mini-sk/js/86d-kits.js`, 86 linhas)

```text
Crie js/98-86d-kits.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: juntar, ler, css, img, achar_site, porta_da_pasta, abrir_janela, main, Pagina, __init__, send_head, end_headers, log_message, tipo_de, humano, onde, prioridade, ler_log.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 439 — `js/98-86e-atalhos.js` (era `client/public/ferramentas/mini-sk/js/86e-atalhos.js`, 77 linhas)

```text
Crie js/98-86e-atalhos.js. Ele faz: Mini SK — 86e-atalhos.js ⚡ Comandos prontos para os terminais (⚡ Node e 📱 Termux): um toque e o comando vai. Lê o package.json do projeto e cria um botão para cada "npm run …" que existe nele. Usado por 86b-node.js e 86c-termux.js.
No app original ele tinha estas funções/partes: pacotes, montar, pintar, pre.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 440 — `js/98-86f-pasta-viva.js` (era `client/public/ferramentas/mini-sk/js/86f-pasta-viva.js`, 145 linhas)

```text
Crie js/98-86f-pasta-viva.js. Ele faz: Mini SK — 86f-pasta-viva.js   (SÓ no Mini SK para PC) 📁 PASTA VIVA: igual ao VS Code. Cada projeto é uma pasta de verdade no computador (Documentos\Mini-SK\NOME-DO-PROJETO) e fica SEMPRE igual à árvore: - você mexe na árvore/editor  → vai sozinho para a pasta;.
No app original ele tinha estas funções/partes: nomeProj, pasta, assin, assinRec, estado, chamar, item, mandar, iniciar, olhar, esvaziar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 441 — `js/98-86g-largura.js` (era `client/public/ferramentas/mini-sk/js/86g-largura.js`, 37 linhas)

```text
Crie js/98-86g-largura.js. Ele faz: Mini SK — 86g-largura.js ↔ Arraste a borda esquerda do painel (🤖 IA, 💻 Terminal…) para deixar mais largo ou mais estreito. Fica guardado. No PC, o 💻 Terminal já abre largo (antes ficava espremido em 400px e não dava para ler).
No app original ele tinha estas funções/partes: aplicar, ligar, mover, soltar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 442 — `js/98-86g-saude-pc.js` (era `client/public/ferramentas/mini-sk/js/86g-saude-pc.js`, 123 linhas)

```text
Crie js/98-86g-saude-pc.js. Ele faz: 🩺 Saúde do computador (só no Mini SK para PC). Um toque: mostra discos, memória, quem está usando cada porta, as peças instaladas (Node, npm, Git, Ollama), o tamanho das pastas dos projetos e o que dá para limpar. Faz backup dos projetos para outra pasta / HD externo. Também tem os botões 📱 Cara de celular / 💻 Tela grande para a janela.
No app original ele tinha estas funções/partes: esc, css, barra, pintar, peca, resumoTexto, analisar, montar, msg.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 443 — `js/98-86h-navegador.js` (era `client/public/ferramentas/mini-sk/js/86h-navegador.js`, 48 linhas)

```text
Crie js/98-86h-navegador.js. Ele faz: 🌐 Navegador de verdade — abre QUALQUER site sem sair do Mini SK (YouTube, GitHub, npm, Neon, Expo…). - 📦 no APK: é o navegador do próprio Android (AndroidBridge.navegar), com ◀ ▶, endereço e o voltar do celular. - 💻 no Mini SK para PC: uma janela de navegador própria (miniskPC.navegador). - 🌍 no PWA (navegador comum): os sites grandes proíbem aparecer dentro de outra página,.
No app original ele tinha estas funções/partes: temDeVerdade, arrumar, guardar, abrir, perguntar, ligar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 444 — `js/98-86h-node-extra.js` (era `client/public/ferramentas/mini-sk/js/86h-node-extra.js`, 68 linhas)

```text
Crie js/98-86h-node-extra.js. Ele faz: Mini SK — 86h-node-extra.js Botões a mais no ⚡ Node (peça separada: se der problema, o Node continua igual): 🔗 Árvore ligada — o que o Node cria/muda (dist, arquivos novos) aparece sozinho na árvore 🤖 Chamar a IA · 🦙 Usar o Ollama · 👁 Ver na tela o que o npm run dev ligou.
No app original ele tinha estas funções/partes: puxar, ligarArvore, montar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 445 — `js/98-86i-comandos-cb.js` (era `client/public/ferramentas/mini-sk/js/86i-comandos-cb.js`, 76 linhas)

```text
Crie js/98-86i-comandos-cb.js. Ele faz: Mini SK — 86i-comandos-cb.js · ⚡ OS BOTÕES DO CAÇA-BUG DENTRO DO MINI SK (20/11) Os mesmos comandos prontos do terminal do Caça-Bug, num toque, rodando NA PASTA DO PROJETO: 📦 npm install · 🏗 build · 🔢 versões · 📋 npm list · ⏫ desatualizados · 🛡 falhas · 🧪 testes · 🧹 pacotes sem uso 🐙 git status/log/diff · 📦 o que pesa · 🐘 arquivos grandes · 🗑 restos da Replit · 🧾 logs · 🔑 senhas esquecidas.
No app original ele tinha estas funções/partes: mandar, planoPublicar, publicar, botoes.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 446 — `js/98-86i-node-rodar.js` (era `client/public/ferramentas/mini-sk/js/86i-node-rodar.js`, 132 linhas)

```text
Crie js/98-86i-node-rodar.js. Ele faz: Mini SK — 86i-node-rodar.js · ⚡ Node: RODAR COM UM TOQUE + PROCURAR BIBLIOTECA (05/12) Fica no topo do painel ⚡ Node (peça separada: se der problema, o Node continua igual). 🚀 Rodar tudo: liga o lacre (se faltar — a página recarrega e CONTINUA sozinha), liga o Node, instala o que precisa e roda o comando certo do projeto.
No app original ele tinha estas funções/partes: pacote, comando, rodarTudo, procurar, porNoPackage, atualizar, secao, msg, rodar, buscar, instalar.
Ele chamava estes endereços: https://registry.npmjs.org/-/v1/search?size=15&text=. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 447 — `js/98-banco.js` (era `client/public/ferramentas/mini-sk/js/87-banco.js`, 315 linhas)

```text
Crie js/98-banco.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: separar, nome, traduzir, ligarNeon, buscarSupa, ligarSupabase, local, esquemaLocal, rodarLocal, ehPerigosoLocal, esquema, regras, grade, cel, abrir, campos, ligar, listar.
Ele chamava estes endereços: https://corsproxy.io/?. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 448 — `js/98-links.js` (era `client/public/ferramentas/mini-sk/js/87-links.js`, 210 linhas)

```text
Crie js/98-links.js. Ele faz: Mini SK — 87-links.js 🔗 Meus Links: guarda os endereços dos seus PWAs e sites num lugar só (eles não somem como os "instalados" que o celular apaga). - Colar um ou vários links de uma vez; nome e ícone automáticos.
No app original ele tinha estas funções/partes: salvarLocal, salvar, carregar, sincNuvem, icone, nomeDe, extrair, build, juntar, adicionar, render, onListClick, paginaHTML, criarPagina, conversa.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 449 — `js/98-87b-esquema.js` (era `client/public/ferramentas/mini-sk/js/87b-esquema.js`, 164 linhas)

```text
Crie js/98-87b-esquema.js. Ele faz: Mini SK — 87b-esquema.js · 📐 ESQUEMA DO PROJETO + 🏷 TECNOLOGIAS (20/11) Lê o projeto aberto (sem IA, sem gastar nada) e: 🏷 mostra as tecnologias que ele usa, em etiquetas coloridas (React, Express, SQLite, Neon…), como o CodeLens da Replit, e o comando para instalar o que ele pede;.
No app original ele tinha estas funções/partes: tecnologias, tem, blocoEntre, partirTopo, drizzle, prisma, sqlArquivos, lerEsquema, nomeDe, deps, visita, resumoParaIA, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 450 — `js/98-87c-ferramentas.js` (era `client/public/ferramentas/mini-sk/js/87c-ferramentas.js`, 26 linhas)

```text
Crie js/98-87c-ferramentas.js. Ele faz: Mini SK — 87c-ferramentas.js · 🧰 FERRAMENTAS SEM IA (20/11) As ferramentas que o outro Claude fez (divisor, juntador, conversor de imagem, leitor universal…) agora moram DENTRO do Mini SK: tocou, abre por cima, sem gastar nada de IA. ✕ volta para o editor.
No app original ele tinha estas funções/partes: abrirUma, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 451 — `js/98-87d-ferr-projeto.js` (era `client/public/ferramentas/mini-sk/js/87d-ferr-projeto.js`, 85 linhas)

```text
Crie js/98-87d-ferr-projeto.js. Ele faz: Mini SK — 87d-ferr-projeto.js · 🆕 FERRAMENTAS QUE USAM O PROJETO ABERTO (30/11) Entram no mesmo 🧰 de sempre, numa faixa no topo "🆕 Com o projeto aberto": 🗺 Mapeador · 🔬 Dissecador · ✂️ Dividir e Juntar · 🚀 Meu Projeto. Abrem em tela cheia; o botão azul lá em cima usa o projeto (ou o arquivo) aberto — sem exportar zip.
No app original ele tinha estas funções/partes: mandarParaIA, abrir, fechar, projetoComoArquivo, espera, usarAberto, faixa.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 452 — `js/98-87e-ligar.js` (era `client/public/ferramentas/mini-sk/js/87e-ligar.js`, 276 linhas)

```text
Crie js/98-87e-ligar.js. Ele faz: Mini SK — 87e-ligar.js · 🔗 LIGAR O PROJETO AO BANCO (05/12) O jeito novo, sem "porteiro" (servidor) para manter ligado: 🚪 Porta do usuário = os 2 endereços públicos do Neon (Auth + Data API). Vão dentro do projeto (banco/config.js). Não são segredo.
No app original ele tinha estas funções/partes: lerJ, gravarJ, conexaoDono, ligacao, semBarra, nomeLimpo, normalizar, lit, gerarSQL, sqlTexto, lerSpec, gravarSpec, iaDesenha, traduzir, auth, criarNoBanco, arquivosDoProjeto, porNoProjeto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 453 — `js/98-87f-cofre-gh.js` (era `client/public/ferramentas/mini-sk/js/87f-cofre-gh.js`, 101 linhas)

```text
Crie js/98-87f-cofre-gh.js. Ele faz: Mini SK — 87f-cofre-gh.js · 🔐 COFRE em JS (o mesmo do Faxina SK): chaves trancadas com a sua senha num repositório PRIVADO do seu GitHub. Abre em qualquer lugar. Dentro dele: 🔗 Ligar o projeto ao banco (Neon).
No app original ele tinha estas funções/partes: esc, ler, gravar, status, derivar, b64, deB64, trancar, abrirTranca, carregar, salvar, telaEntrar, entrar, telaCofre.
Ele chamava estes endereços: https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 454 — `js/98-inventario.js` (era `client/public/ferramentas/mini-sk/js/88-inventario.js`, 183 linhas)

```text
Crie js/98-inventario.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: texto, limpaTag, familia, analisar, lerArquivos, doProjeto, completude, grupos, oQueFaz, render, manualMD, pedirIA, build.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 455 — `js/98-config.js` (era `client/public/ferramentas/mini-sk/js/89-config.js`, 327 linhas)

```text
Crie js/98-config.js. Ele faz: Mini SK — 89-config.js ⚙️ Configuração: 🔑 Cofre de chaves (IA, GitHub e "Minhas chaves"). Tudo guardado SÓ neste aparelho. Sem login, sem nuvem.
No app original ele tinha estas funções/partes: extras, cofreLocal, aplicaCofre, auto, enviaProjeto, sincPlayground, setStatus, build, renderAll, renderConta, todasAsChaves, renderCofre, conteudoDoCofre, baixarCofre, trazerCofre, mask, renderBackup, renderNuvem.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 456 — `js/98-89b-cacador.js` (era `client/public/ferramentas/mini-sk/js/89b-cacador.js`, 123 linhas)

```text
Crie js/98-89b-cacador.js. Ele faz: Mini SK — 89b-cacador.js 🐞 CAÇADOR DE ERROS (para qualquer app que você rodar aqui) Junta num lugar só os erros da PRÉVIA (tela), das chamadas ao SERVIDOR e dos TERMINAIS (⚡ Node, 📱 Termux, 💻 PC). Diz em português se é normal,.
No app original ele tinha estas funções/partes: esconder, explicar, anotar, falou, diagnostico, pintarBotao, relatorio, pintar, abrir.
Ele chamava estes endereços: sw.js, http://127.0.0.1:. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 457 — `js/98-github.js` (era `client/public/ferramentas/mini-sk/js/90-github.js`, 369 linhas)

```text
Crie js/98-github.js. Ele faz: Mini SK — 90-github.js Repositório no GitHub, direto do navegador (sem servidor, sem Replit): - Cole seu token (github.com/settings/tokens — "Fine-grained", com acesso "Contents: Read and write" nos repositórios; para criar repositório.
No app original ele tinha estas funções/partes: explain, pool, worker, gitSha, parseRepo, linkKey, getLink, setLink, marcarSinc, status, importRepo, push, comPaciencia, createRepo, enablePages, ensureUser, repoSlug, resolveRepo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 458 — `js/98-acoes.js` (era `client/public/ferramentas/mini-sk/js/91-acoes.js`, 232 linhas)

```text
Crie js/98-acoes.js. Ele faz: Mini SK — 91-acoes.js ⚙️ Execuções no GitHub (Actions) — dentro do painel 🐙 GitHub. Antes o Mini SK só ENVIAVA. Agora ele também mostra o que o GitHub faz com o que foi enviado:.
No app original ele tinha estas funções/partes: stop, status, base, mount, pickRepo, load, renderWorkflows, renderRuns, onClick, follow, tick, detail, logExcerpt, downloads, afterPush.
Ele chamava estes endereços: https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 459 — `js/98-91b-publicar.js` (era `client/public/ferramentas/mini-sk/js/91b-publicar.js`, 127 linhas)

```text
Crie js/98-91b-publicar.js. Ele faz: Mini SK — 91b-publicar.js 🚀 PUBLICAR — um botão para cada coisa (igual ao APK Builder): 🌐 Site / PWA (GitHub Pages) · 📦 APK · 💻 .exe E a lista 📜 MINHAS PUBLICAÇÕES: o link fica guardado e NÃO some quando.
No app original ele tinha estas funções/partes: hist, guardar, pintarHist, publicarSite, ondePegar, tudo, build, rodar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 460 — `js/98-91c-projetos-gh.js` (era `client/public/ferramentas/mini-sk/js/91c-projetos-gh.js`, 200 linhas)

```text
Crie js/98-91c-projetos-gh.js. Ele faz: Mini SK — 91c-projetos-gh.js 🐙 PROJETOS NO GITHUB — igual ao SK da Replit: - Com o token do GitHub, a lista dos seus repositórios aparece em 🗂 Projetos (os 100 mais recentes primeiro + "Mais antigos" + 🔎 pesquisa em todos).
No app original ele tinha estas funções/partes: lerPref, linkDe, sincDe, situacao, selo, botoes, locaisPorRepo, carregar, pesquisar, pintar, abrirRepo, enviarProjeto, tirarDoAparelho, onClick, montar, ligarLista, atualizar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 461 — `js/98-playground.js` (era `client/public/ferramentas/mini-sk/js/92-playground.js`, 450 linhas)

```text
Crie js/98-playground.js. Ele faz: Mini SK — 92-playground.js ▶️ Playground isolado, que abre ao lado (não é a primeira tela). Vem do CodeLens, sem servidor: - HTML (+ CSS + JS), React (JSX) e Python (no próprio navegador).
No app original ele tinha estas funções/partes: App, fresh, esc, prepJSX, page, page0, add, comBanco, cleanPage, detectMode, build, slug, setMode, paintTabs, paintAll, clearCon, log, run.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 462 — `js/98-92c-importar.js` (era `client/public/ferramentas/mini-sk/js/92c-importar.js`, 85 linhas)

```text
Crie js/98-92c-importar.js. Ele faz: Mini SK — 92c-importar.js 📥 IMPORTAR TUDO / ✂️ PICOTAR — o Picotador dentro do Mini SK. Abre memória, backup de tudo, projeto .zip e conversas do ChatGPT/Claude, deixa escolher só o pedaço, e TRAZ DIRETO para o Mini SK (sem baixar nada):.
No app original ele tinha estas funções/partes: trazerProjetos, porMemoria, build.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 463 — `js/98-conversa.js` (era `client/public/ferramentas/mini-sk/js/93-conversa.js`, 144 linhas)

```text
Crie js/98-conversa.js. Ele faz: Mini SK — 93-conversa.js 🧩 Desembaralhar conversa: lê uma conversa copiada do app de IA (Monica, ChatGPT, Claude…) onde o código veio SEM marcação (sem ```), separa o que é texto e o que é código, e recupera cada arquivo:.
No app original ele tinha estas funções/partes: codeScore, sniff, slug, parse, startBlock, indexMD, cercaMD, langMD, blocoMD, toTXT.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 464 — `js/98-fatiador.js` (era `client/public/ferramentas/mini-sk/js/94-fatiador.js`, 392 linhas)

```text
Crie js/98-fatiador.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: lineStates, nameOfJs, splitByStarts, pullComments, splitJs, tryBase, short, splitCss, splitPy, splitMd, splitPlain, splitHtml, push, langOf, slice, rejoin, fence, slug.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 465 — `js/98-pwa.js` (era `client/public/ferramentas/mini-sk/js/95-pwa.js`, 613 linhas)

```text
Crie js/98-pwa.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: gradFill, shapePath, hexA, content, draw, render, toBytes, svg, ico, iconFiles, saveFiles, rel, resolveFrom, titleOf, slug, initials, colorOf, manifestOf.
Ele chamava estes endereços: ./. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 466 — `js/98-apk.js` (era `client/public/ferramentas/mini-sk/js/96-apk.js`, 1573 linhas)

```text
Crie js/98-apk.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: wfNome, receitas, MainActivity, Voz, Fala, Ponte, mandar, salvar, nomeDe, local, slug, pkgPart, readCfg, validPkg, prepare, servir, EXE_RECEITA, temServidor.
O original usava as bibliotecas electron, path, fs, http: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: https://api.github.com/repos/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 467 — `js/98-96b-eas.js` (era `client/public/ferramentas/mini-sk/js/96b-eas.js`, 330 linhas)

```text
Crie js/98-96b-eas.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: versaoBase, majorExpo, lerJson, conferir, add, corrigir, testarExpo, expoGQL, pegarNumero, repoOf, guardarSegredo, enviarEGerar, ultimo, parar, acompanhar, tick, status, build.
O original usava as bibliotecas fs: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: https://api.expo.dev/graphql. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 468 — `js/98-96c-preparar.js` (era `client/public/ferramentas/mini-sk/js/96c-preparar.js`, 554 linhas)

```text
Crie js/98-96c-preparar.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: lerJSON, raizPkg, permissoes, analisar, add, pastaDoBuild, nomeApp, idApp, receitaCap, criarCapacitor, MAIN_CJS, criarJanela, criarDesktop, receita, gerarPlano, tirarReplitDoCodigo, fazerTudo, quer.
O original usava as bibliotecas electron, path, fs, url: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 469 — `js/98-96d-exe-minisk.js` (era `client/public/ferramentas/mini-sk/js/96d-exe-minisk.js`, 27 linhas)

```text
Crie js/98-96d-exe-minisk.js. Ele faz: Mini SK — 96d-exe-minisk.js Quando o projeto aberto é o PRÓPRIO Mini SK, o .exe sai como o Mini SK para PC de verdade (com o terminal do computador, a ponte e a pasta viva), e não a "casca só de tela" (que abria o terminal pedindo Termux).
No app original ele tinha estas funções/partes: desligarPlaca, log, portaOcupada, portaLivre, rodarSaida, donoDaPorta, servirApp, ligarTudo, pedir, ollamaLigado, ligarOllama, abrirNavegador, lerJanela, guardarJanela, abrirJanela, vigiarTelaPreta, matar, iniciarTerminal.
O original usava as bibliotecas electron, child_process, path, fs, http, net, crypto, ws, os, msedge-tts: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 470 — `js/98-96e-exe-python.js` (era `client/public/ferramentas/mini-sk/js/96e-exe-python.js`, 33 linhas)

```text
Crie js/98-96e-exe-python.js. Ele faz: Mini SK — 96e-exe-python.js 🪶 Programa .exe LEVE (Python, um arquivo só) — igual ao do jurídico que funciona. Sem Electron: pequeno (uns 10 MB) e sem tela preta. Abre o app numa janela do Edge/Chrome. Para o próprio Mini SK, já vem com o "lacre" ligado.
No app original ele tinha estas funções/partes: Pagina, __init__, send_head, end_headers, log_message, ja_ligado, abrir_janela, main, pasta_documentos, log, ollama_ligado, ligar_ollama, desligar_ollama, responder, do_GET, do_POST, nome_proj, dentro.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 471 — `js/98-analise.js` (era `client/public/ferramentas/mini-sk/js/97-analise.js`, 455 linhas)

```text
Crie js/98-analise.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: explain, scriptHelp, parseCatalog, analyze, addUse, treeText, walk, planMD, unifiedPkg, sortObj, batText, cercaMD, langMD, blocoMD, aiPack, parseMarked, cleanViteConfig, rep.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 472 — `js/98-97b-cacabug.js` (era `client/public/ferramentas/mini-sk/js/97b-cacabug.js`, 185 linhas)

```text
Crie js/98-97b-cacabug.js. Ele faz: Mini SK — 97b-cacabug.js 🔬 Caça-Bug — DENTRO do Mini SK (não é um app separado): - 🔍 lê o projeto aberto inteiro (o motor do Laboratório) e acha os defeitos: nome declarado 2 vezes, erro de escrita, arquivo que não existe, botão que.
No app original ele tinha estas funções/partes: script, carregar, converter, atual, onde, abrirEm, paraIA, pedidoConserto, procurar, itemProblema, aoVivo, pintar, problemaDe, opcoesComparar, comparar, build, visivel, pintarVivos.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 473 — `js/98-97c-modularizar.js` (era `client/public/ferramentas/mini-sk/js/97c-modularizar.js`, 316 linhas)

```text
Crie js/98-97c-modularizar.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: dirDe, normalizar, juntarCaminho, relativo, externo, moverCss, fix, nomeLimpo, pad, linhas, idsDe, andar, declaradosNaHora, idsPadrao, partirScript, usaNaHora, dividir, tag.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 474 — `js/98-97d-faxina.js` (era `client/public/ferramentas/mini-sk/js/97d-faxina.js`, 201 linhas)

```text
Crie js/98-97d-faxina.js. Ele faz: Mini SK — 97d-faxina.js  ·  🧹 Faxina do projeto (antes de importar) Para projetos grandes (ex.: o jurídico do Replit). Olha o pacote/pasta SEM encher o Mini SK e mostra, em português: 1. 🗑 LIXO: node_modules, .git, caches do Replit… (quanto pesa cada um).
No app original ele tinha estas funções/partes: mascarar, tam, ehTexto, precisaLer, ehLixo, deArquivo, dePasta, doProjeto, tirarRaiz, analisar, add, pega, build, rodar, mostrar, acao, levarTalvez, zipLimpo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 475 — `js/98-97f-faxina-pc.js` (era `client/public/ferramentas/mini-sk/js/97f-faxina-pc.js`, 209 linhas)

```text
Crie js/98-97f-faxina-pc.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: chamar, diagnosticar, somaLixo, somaNM, somaDup, relatorio, mandarParaIA, build, pintar, corpo, telaOlhar, rodar, telaLimpar, verQt, telaHD, pintaPs, passo, telaZip.
Ele chamava estes endereços: http://127.0.0.1:. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 476 — `js/98-api.js` (era `client/public/ferramentas/mini-sk/js/98-api.js`, 150 linhas)

```text
Crie js/98-api.js. Ele faz: Mini SK — 98-api.js 🧪 Testador da API do próprio projeto (o servidor rodando no seu PC, ex.: http://localhost:8080 ou o EXE leve em 127.0.0.1:18633). - Acha sozinho as ROTAS do servidor no código (Express, Fastify, Hono,.
No app original ele tinha estas funções/partes: lineOf, analyze, toRe, fullPath, req, save, show, send, hint, allGet, build, scan, loc.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 477 — `js/98-98c-montar.js` (era `client/public/ferramentas/mini-sk/js/98c-montar.js`, 88 linhas)

```text
Crie js/98-98c-montar.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: slug, noFimDoBody, achar, receitaAuto, lerReceita, hubHTML, semChiclete, fazer.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 478 — `js/98-98d-montar-painel.js` (era `client/public/ferramentas/mini-sk/js/98d-montar-painel.js`, 79 linhas)

```text
Crie js/98-98d-montar-painel.js. Ele faz: Mini SK — 98d-montar-painel.js · 🧩 MONTAR COM UM TOQUE (05/12) O 🧩 Montar (o montar.py do Caça-Bug, feito em JS) só rodava quando a IA escrevia "MONTAR:" — e isso gasta crédito. Agora tem botão, SEM IA: 1) ponha os HTML soltos na pasta fontes/ (ou deixe soltos no projeto);.
No app original ele tinha estas funções/partes: secao, ligar, instalar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 479 — `js/98-98e-tocar-mudar.js` (era `client/public/ferramentas/mini-sk/js/98e-tocar-mudar.js`, 20 linhas)

```text
Crie js/98-98e-tocar-mudar.js. Ele faz: 🎯 Tocar e mudar (laboratório visual) dentro do Mini SK (05/12) Abre o HTML do projeto, você toca em cima de qualquer coisa e muda ali mesmo. A ferramenta é ferramentas/laboratorio-visual.html (também funciona sozinha).
No app original ele tinha estas funções/partes: abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 480 — `js/98-98f-simular.js` (era `client/public/ferramentas/mini-sk/js/98f-simular.js`, 167 linhas)

```text
Crie js/98-98f-simular.js. Ele faz: Mini SK — 98f-simular.js · 📱 SIMULAR COMO VAI FICAR (05/12) Sem mandar para o GitHub e sem baixar no celular a cada mudança: 1) mostra o app numa TELA DE CELULAR (pequeno / grande / tablet); 2) "🔎 Vai dar problema?" — olha o projeto e diz, para cada jeito de usar:.
No app original ele tinha estas funções/partes: desligar, rol, lista, ler, resolver, externo, examinar, add, consertar, montarPagina, dataURL, abrir, pintar, clique, mudou.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 481 — `js/98-98g-tudo.js` (era `client/public/ferramentas/mini-sk/js/98g-tudo.js`, 163 linhas)

```text
Crie js/98-98g-tudo.js. Ele faz: Mini SK — 98g-tudo.js · 🧰 TUDO NUM LUGAR (06/12) Um painel só, com um botão para cada coisa. Toca e já faz: SEM terminal (JS, funciona em qualquer lugar: PWA, arquivo, APK): 🔓 Destravar e sem cache · 🧩 Montar (ferramentas HTML → .js) · 🔗 Juntar num HTML.
No app original ele tinha estas funções/partes: precisa, ehHtml, texto, atualizar, desligar, rol, noHead, destravarHtml, destravar, caminho, htmlAlvo, juntar, dividir, backup, clicar, build, nomeProj.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 482 — `js/98-98h-suas.js` (era `client/public/ferramentas/mini-sk/js/98h-suas.js`, 110 linhas)

```text
Crie js/98-98h-suas.js. Ele faz: Mini SK — 98h-suas.js (09/12) · ⭐ SUAS FERRAMENTAS + 📦 O PROJETO VAI PARA ELAS As ferramentas que o Maikon mandou (Comparador Jurídico, Corretor de Tela, Organizador de Códigos, Laboratório HTML, Faxina SK) entram no 🧰 Ferramentas e no 🧰 Tudo, em JS (carregam só quando abre). Em QUALQUER ferramenta aberta (as de antes e estas), o botão 📦 Mandar o projeto coloca o.
No app original ele tinha estas funções/partes: LISTA, carregar, baixar, tenta, mandarProjeto, nota, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 483 — `js/98-98i-oficina.js` (era `client/public/ferramentas/mini-sk/js/98i-oficina.js`, 280 linhas)

```text
Crie js/98-98i-oficina.js. Ele faz: Mini SK — 98i-oficina.js · ⚖️ OFICINA (11/12-B) Tudo num lugar, DENTRO do Mini SK (sem janelinha): ⚖️ Processo  — PDF → peças em ordem, limpeza com filtros que têm nome, frases para tirar, ficar só com…, trecho decisivo, busca.
No app original ele tinha estas funções/partes: abrir, fechar, card, precisaProjeto, telaProcesso, organizar, pintarRes, escolhidos, aplicar, terminalLigado, lerMinhas, gravarMinhas, kDe, extDe, serve, usaArquivo, trazerReceitas, telaReceitas.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 484 — `js/98-sk-banco.js` (era `client/public/ferramentas/mini-sk/js/lib/sk-banco.js`, 125 linhas)

```text
Crie js/98-sk-banco.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: uid, abrirIDB, ponte, chamar, abrir, tabela, b64, chave.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 485 — `js/98-98j-banco-playground.js` (era `client/public/ferramentas/mini-sk/js/98j-banco-playground.js`, 82 linhas)

```text
Crie js/98-98j-banco-playground.js. Ele faz: Mini SK — 98j-banco-playground.js (13/12-D) 🗄 Banco + 🔐 Cofre para os apps do ▶️ Playground (e para levar no projeto): - O Playground roda numa caixa isolada; o SKBanco de dentro pede, e o Mini SK guarda de verdade (IndexedDB "skbanco-<app>"), uma tabela fixa para cada coisa.
No app original ele tinha estas funções/partes: painel, pintar, porNoProjeto, salvar, apagar, trancar, destrancar, abrirExemplo.
Ele usa o que já foi criado em: js/98-sk-banco.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 486 — `js/98-98k-versao-pronta.js` (era `client/public/ferramentas/mini-sk/js/98k-versao-pronta.js`, 153 linhas)

```text
Crie js/98-98k-versao-pronta.js. Ele faz: Mini SK — 98k-versao-pronta.js (15/12-G) · 📦 VERSÃO PRONTA DO 🧩 MONTAR Depois de 🧩 Montar, o projeto fica com tudo misturado (fontes/, os .js, o hub, os arquivos velhos). Aqui: 📦 Criar a versão pronta → pasta versao-pronta/ LIMPA, só com o que roda:.
No app original ele tinha estas funções/partes: fichas, ficha, base, peso, familias, nomeApp, indexHTML, esc, pintar, semChiclete, abrir, fechar, criar, ver, baixar, soAPronta, ligar, res.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 487 — `js/98-98l-juntar.js` (era `client/public/ferramentas/mini-sk/js/98l-juntar.js`, 145 linhas)

```text
Crie js/98-98l-juntar.js. Ele faz: Mini SK — 98l-juntar.js (15/12-H) · 🧱 JUNTAR DE VERDADE (molde Caça-Bug) Pega POUCAS ferramentas (3 a 8 é o ideal) e faz UM app, no visual do Caça-Bug: app-junto/index.html  ← barra de cima + telas + menu embaixo app-junto/css/app.css ← o visual (cores do Caça-Bug), uma vez só.
No app original ele tinha estas funções/partes: slug, INDEX, converter, telaJS, fichasDisponiveis, juntar, ligar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 488 — `js/98-99b-ia-flutuante.js` (era `client/public/ferramentas/mini-sk/js/99b-ia-flutuante.js`, 46 linhas)

```text
Crie js/98-99b-ia-flutuante.js. Ele faz: Mini SK — 99b-ia-flutuante.js (16/12) 🤖 BOTÃOZINHO FIXO DA IA: fica sempre na tela, em qualquer lugar do Mini SK (editor, Playground em tela cheia, Oficina, ferramentas…). Arraste para onde quiser. Tocar = a 🤖 IA abre por cima de tudo · tocar de novo (✖) = fecha.
No app original ele tinha estas funções/partes: iaAberta, pintar, alternar, criar, por.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 489 — `js/98-99c-criar-com-ia.js` (era `client/public/ferramentas/mini-sk/js/99c-criar-com-ia.js`, 78 linhas)

```text
Crie js/98-99c-criar-com-ia.js. Ele faz: Mini SK — 99c-criar-com-ia.js (16/12) ✨ CRIAR PROJETO DO ZERO COM A IA (igual o "novo app" da Replit): você conta o app que quer → o Mini SK cria um projeto novo e vazio → manda o pedido para a 🤖 IA, que devolve todos os arquivos (modular) →.
No app original ele tinha estas funções/partes: PEDIDO, perguntar, criar, botao, colocar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 490 — `js/98-banco-kit.js` (era `client/public/ferramentas/mini-sk/js/lib/banco-kit.js`, 6 linhas)

```text
Crie js/98-banco-kit.js. Ele faz: Kit do banco que o Mini SK põe nos projetos (banco/conta.js e banco/entrar.js). Gerado em 05/12.
No app original ele tinha estas funções/partes: ler, gravar, semBarra, cfg, configurado, salvarCfg, erroLegivel, pedir, auth, guardarSessao, pegarJwt, jwt, criarConta, entrar, sair, usuario, api, fazer.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 491 — `js/98-cofre-arquivo.js` (era `client/public/ferramentas/mini-sk/js/lib/cofre-arquivo.js`, 61 linhas)

```text
Crie js/98-cofre-arquivo.js. Ele faz: 🔐 Arquivo de chaves do Maikon — o MESMO formato no Mini SK, no Meu Chat e no que vier depois. Guarda SÓ as chaves (IA, GitHub, Expo, pesquisa e "Minhas chaves"), trancadas com uma senha sua (AES-GCM 256 + PBKDF2 com 250 mil voltas — sem a senha, o arquivo não abre). Assim dá para levar as chaves de um app/aparelho para outro sem passar pelo WhatsApp.
No app original ele tinha estas funções/partes: b64, deB64, chaveDaSenha, normal, selar, abrir, contar, mascara.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 492 — `js/98-expo-core.js` (era `client/public/ferramentas/mini-sk/js/lib/expo-core.js`, 208 linhas)

```text
Crie js/98-expo-core.js. Ele faz: expo-core.js — ☁️ Consertar um projeto EXPO para gerar APK pelo EAS Usado pelo Caça-Bug (Diagnóstico) e pelo Mini SK (painel ☁️ EAS). Junta o que os geradores antigos faziam separado (app.json, eas.json, autorizações, receita do GitHub) + limpeza da Replit, numa passada só.
No app original ele tinha estas funções/partes: json, raizDe, slugDe, ler, permissoes, tem, consertar, existe, tirarImg, limpa, base.
O original usava as bibliotecas fs: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 493 — `js/98-ferr-embutidas.js` (era `client/public/ferramentas/mini-sk/js/lib/ferr-embutidas.js`, 3 linhas)

```text
Crie js/98-ferr-embutidas.js. Ele faz: Ferramentas do Mini SK embutidas (gerado). Só é carregado quando o Mini SK abre fora de um site.
No app original ele tinha estas funções/partes: baixar, log, ext, b64, norm, lerProjeto, juntar, achar, dataUri, cssDentro, dividir, num, aviso, copiar, abrirDB, todos, gravar, tirar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 494 — `js/98-guia-maikon.js` (era `client/public/ferramentas/mini-sk/js/lib/guia-maikon.js`, 119 linhas)

```text
Crie js/98-guia-maikon.js. Ele faz: 🧭 Guia das ferramentas do Maikon — o MESMO texto em todos os apps (Mini SK, Meu Chat…). A IA de cada app lê isto sozinha: assim ela já sabe o que ele tem, para que serve cada coisa, e quando é melhor mandar para outra ferramenta ou "levar para o Claude". Para atualizar: troque este arquivo nos apps (o Claude manda a versão nova junto).
No app original ele tinha estas funções/partes: resumoParaClaude, esconder.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 495 — `js/98-junto-app-src.js` (era `client/public/ferramentas/mini-sk/js/lib/junto-app-src.js`, 3 linhas)

```text
Crie js/98-junto-app-src.js. Ele faz: o motor (js/app.js) do 🧱 app juntado.
No app original ele tinha estas funções/partes: esc, lerPref, pref, carregarLib, documentoDa, janelaDa, montar, abrir, visiveis, lista, iniciar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 496 — `js/98-analise.js` (era `client/public/ferramentas/mini-sk/js/lib/lab/30-analise.js`, 177 linhas)

```text
Crie js/98-analise.js. Ele faz: Laboratório — 30-analise.js: lê o projeto INTEIRO (vários arquivos ou um HTML só) e descobre: os arquivos, como cada página carrega, as funções (o que fazem, quem chama quem), as ligações entre arquivos, dependências, rotas, e os problemas. O "motor" das funções é o do 🔪 Desmontar.
No app original ele tinha estas funções/partes: explicar, tipoArq, ehBiblioteca, linhaDe, lerJS, analisarCodigo, importsPorTexto, resolver, tenta, prob, tem.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 497 — `js/98-comparar.js` (era `client/public/ferramentas/mini-sk/js/lib/lab/50-comparar.js`, 131 linhas)

```text
Crie js/98-comparar.js. Ele faz: Laboratório — 50-comparar.js: ⚖️ A (o que funciona) × B (o que não funciona), lado a lado. Mostra arquivos novos/sumidos/mudados, as funções que mudaram e os problemas que só existem em B.
No app original ele tinha estas funções/partes: diff, norm, ladoAlado, lin, chave, par, linhaF.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 498 — `js/98-nome-por-dentro.js` (era `client/public/ferramentas/mini-sk/js/lib/nome-por-dentro.js`, 59 linhas)

```text
Crie js/98-nome-por-dentro.js. Ele faz: nome-por-dentro.js (13/12-A) · 🏷 dá nome certo para arquivo de nome aleatório "file_123.html", "download (3).html", "Pasted-17349…", "a8f3c2e1….jsx", "code.js"… viram o nome que está DENTRO do código: // arquivo: painel.js   ·   <title>Calculadora de prazos</title>   ·   <h1>…</h1>.
No app original ele tinha estas funções/partes: Agenda, aleatorio, limpa, deDentro, sugerir, marca.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 499 — `js/98-oficina-motor.js` (era `client/public/ferramentas/mini-sk/js/lib/oficina-motor.js`, 178 linhas)

```text
Crie js/98-oficina-motor.js. Ele faz: Mini SK — oficina-motor.js (gerado): o motor do processo da Oficina SK (ler PDF/Word + separar peças, limpar, datar, ordenar). Mesmo código da Oficina, com um "OF" mínimo.
No app original ele tinha estas funções/partes: lerPdf, lerDocx, dataBr, escRe, trecho, organizar, limpar, titulo, paraIA, textoLimpo, paginaHtml.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 500 — `js/98-base.js` (era `client/public/ferramentas/mini-sk/js/lib/picotador/00-base.js`, 35 linhas)

```text
Crie js/98-base.js. Ele faz: Picotador — 00-base.js: peças comuns (tela, avisos, baixar, tamanhos).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 501 — `js/98-ler.js` (era `client/public/ferramentas/mini-sk/js/lib/picotador/10-ler.js`, 93 linhas)

```text
Crie js/98-ler.js. Ele faz: Picotador — 10-ler.js: descobre o que é o arquivo e transforma tudo num formato só. Conversa = { titulo, data, origem, mensagens: [{ role: 'user'|'assistant', content }], diario } Projeto  = { name, files: { caminho: { text } | { b64 } }, folders: [] , ...resto do Mini SK }.
No app original ele tinha estas funções/partes: ehMsg, doChatGPT, doClaude, doMarkdown, deJSON, deZip.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 502 — `js/98-projetos.js` (era `client/public/ferramentas/mini-sk/js/lib/picotador/20-projetos.js`, 82 linhas)

```text
Crie js/98-projetos.js. Ele faz: Picotador — 20-projetos.js: backup de tudo / projeto .zip → escolher projetos, refazer o .zip original, separar um backup por projeto e abrir a memória (.sk) de cada um para picotar.
No app original ele tinha estas funções/partes: nMem, resumo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 503 — `js/98-mensagens.js` (era `client/public/ferramentas/mini-sk/js/lib/picotador/30-mensagens.js`, 129 linhas)

```text
Crie js/98-mensagens.js. Ele faz: Picotador — 30-mensagens.js: escolher a conversa, marcar só o pedaço que quer, dividir em partes e baixar como memória do Mini SK, texto (.md) ou os códigos (.zip).
No app original ele tinha estas funções/partes: tokens, pintar, paraMD, paraMemoria, escolhidas, diario.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 504 — `js/98-plano-core.js` (era `client/public/ferramentas/mini-sk/js/lib/plano-core.js`, 171 linhas)

```text
Crie js/98-plano-core.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: ext, uniq, normRota, arvore, andar, gerar, chave, dedup, temRota, tem, markdown, tab.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 505 — `js/98-receita-core.js` (era `client/public/ferramentas/mini-sk/js/lib/receita-core.js`, 139 linhas)

```text
Crie js/98-receita-core.js. Ele faz: receita-core.js — 🧬 Receita para recriar um projeto (sem IA). Lê os arquivos, descobre o que cada um faz e monta: - RECEITA.md: visão geral, estrutura modular proposta, ordem de montagem e UM PEDIDO PRONTO POR ARQUIVO (para colar em qualquer IA, até as pequenas);.
No app original ele tinha estas funções/partes: slug, base, semExt, uniq, papel, descricao, itens, usa, rotasDe, chamadasDe, ordenar, visita, gerar, titulo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 506 — `js/98-receitas-guardar.js` (era `client/public/ferramentas/mini-sk/js/lib/receitas-guardar.js`, 128 linhas)

```text
Crie js/98-receitas-guardar.js. Ele faz: 💾 GUARDAR E PUXAR AS RECEITAS — igual no AI Studio, no Caça-Bug, no Mini SK e no Jurídico (15/12) ☁️ Nuvem: um arquivo só (receitas/minhas-receitas.json) no SEU repositório PRIVADO do GitHub (sk-dados), o mesmo do "☁️ Repositório" dos apps. Qualquer app puxa as mesmas receitas. Mandar e puxar SOMAM: nada some. 📋 Copiar · 📤 Compartilhar · ⬇ Baixar: para quando o celular não deixa baixar.
No app original ele tinha estas funções/partes: cfg, salvarCfg, temToken, esc, enc, dec, limpo, juntar, base, lerNuvem, mandarNuvem, auto, copiarTexto, copiarVelho, baixar, compartilhar, painel, nomeArq.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 507 — `js/98-receitas-leitor.js` (era `client/public/ferramentas/mini-sk/js/lib/receitas-leitor.js`, 113 linhas)

```text
Crie js/98-receitas-leitor.js. Ele faz: receitas-leitor.js (13/12-A) · 📜 lê receita de QUALQUER jeito que a IA mandar Aceita: o .json do AI Studio · JSON "torto" da Monica/Claude (com ```json, comentários, vírgula sobrando, aspas curvas, {"receitas":[…]}, "script"/ "codigo"/"content" no lugar de "code") · texto com vários ```python ··· ```.
No app original ele tinha estas funções/partes: tipo, nomeDe, consertaJSON, deObjeto, deJSON, anda, deBlocos, ler, limpo, juntar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 508 — `js/98-receitas-prontas.js` (era `client/public/ferramentas/mini-sk/js/lib/receitas-prontas.js`, 13 linhas)

```text
Crie js/98-receitas-prontas.js. Ele faz: Mini SK — receitas prontas (dados).
No app original ele tinha estas funções/partes: escolher, abrir_pasta, garantir, limpar, trecho, data_br, pedir_chave, http, escolher_modelo, perguntar_ia, pegar_projeto, linha_de, padrao, existe, sec, roda.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 509 — `js/98-saldo-comum.js` (era `client/public/ferramentas/mini-sk/js/lib/saldo-comum.js`, 98 linhas)

```text
Crie js/98-saldo-comum.js. Ele faz: 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você coloca QUANTO DE CRÉDITO pôs em cada IA (ex.: US$ 5 no Claude). - A cada resposta: quanto custou (pelos tokens que a própria IA informa) e QUANTO AINDA RESTA. - 🔄 "Buscar preços de hoje": pega a tabela pública do OpenRouter (sem chave). Se não der, usa a tabela daqui.
No app original ele tinha estas funções/partes: ler, gravar, prov, norm, dolar, geminiPago, preco, registrar, fmt, reais, fmtR, restante, linha, atualizarPrecos, esc, painel, pintar.
Ele chamava estes endereços: https://openrouter.ai/api/v1/models. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 510 — `js/98-selar.js` (era `client/public/ferramentas/mini-sk/js/lib/selar.js`, 94 linhas)

```text
Crie js/98-selar.js. Ele faz: Mini SK — js/lib/selar.js "Tranca" um segredo do jeito que o GitHub exige para guardar em Settings → Secrets (libsodium "sealed box"): chave temporária (X25519) + nonce = BLAKE2b(chaveTemp || chaveDoRepo, 24 bytes).
No app original ele tinha estas funções/partes: add64, add64c, compress, blake2b, b64para, paraB64, selar, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 511 — `js/98-sk-backup.js` (era `client/public/ferramentas/mini-sk/js/lib/sk-backup.js`, 192 linhas)

```text
Crie js/98-sk-backup.js. Ele faz: 💾 SK BACKUP + ♻️ RESTAURADOR (17/12) — o mesmo no Jurídico, no Mini SK e onde precisar • 💾 Guardar: escolha arquivos (do celular ou do PC) → vão num .zip para o SEU GitHub PRIVADO (repositório sk-dados, pasta backups/). Não enche o aparelho. Arquivo grande vai em partes. • ☁️ Meus backups: lista o que está guardado → 👁 ver → ⬇ baixar tudo ou só um arquivo.
No app original ele tinha estas funções/partes: cfg, salvarCfg, esc, tam, b64, unb64, repo, porArquivo, pegarArquivo, guardar, listar, abrirBackup, arquivosDoJSON, ext, visita, reconhecer, montar, pintaTk.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 512 — `js/98-sk-banco-src.js` (era `client/public/ferramentas/mini-sk/js/lib/sk-banco-src.js`, 3 linhas)

```text
Crie js/98-sk-banco-src.js. Ele faz: o texto do sk-banco.js, para pôr nos apps do Playground e nos projetos.
No app original ele tinha estas funções/partes: uid, abrirIDB, ponte, chamar, abrir, tabela, b64, chave.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 513 — `js/98-comparador.js` (era `client/public/ferramentas/mini-sk/js/lib/suas/comparador.js`, 3 linhas)

```text
Crie js/98-comparador.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: init, switchTab, setupDragDrop, loadZip, loadZipFile, normalPath, compareZips, renderList, showDiff, diffLines, esc, analyzeProject, analisarProjeto, analyzeComparison, renderAnalysis, populateFileSelector, showSideBySide, setupAutoSave.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 514 — `js/98-corretor.js` (era `client/public/ferramentas/mini-sk/js/lib/suas/corretor.js`, 3 linhas)

```text
Crie js/98-corretor.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: carregarArquivo, analisarECorrigir, injetarNoStyle, log, limparLog, copiarCorrigido, baixarCorrigido, setStatus, formatarTamanho.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 515 — `js/98-faxina.js` (era `client/public/ferramentas/mini-sk/js/lib/suas/faxina.js`, 3 linhas)

```text
Crie js/98-faxina.js. Ele é uma parte de logica do app.
Ele chamava estes endereços: https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 516 — `js/98-laboratorio.js` (era `client/public/ferramentas/mini-sk/js/lib/suas/laboratorio.js`, 3 linhas)

```text
Crie js/98-laboratorio.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: esc, msg, nome, resumo, marcar, naFonte, noPalco, palco, textoLimpo, carregar, montarParaVer, ler, mostrar, destacar, tirarRealce, ligarToque, alvoDe, bloqueia.
Ele chamava estes endereços: https://generativelanguage.googleapis.com/v1beta/models/, https://api.anthropic.com/v1/messages. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 517 — `js/98-lista.js` (era `client/public/ferramentas/mini-sk/js/lib/suas/lista.js`, 2 linhas)

```text
Crie js/98-lista.js. Ele é uma parte de logica do app.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 518 — `js/98-organizador.js` (era `client/public/ferramentas/mini-sk/js/lib/suas/organizador.js`, 3 linhas)

```text
Crie js/98-organizador.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: fmtB, esc, u16, bytes, indice, dadosDe, texto, tipoDe, tituloDe, funcoesDe, fnv, assinatura, parecido, adicionar, lerZip, analisar, raiz, pintar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 519 — `js/98-tabelas-apps-sql.js` (era `client/public/ferramentas/mini-sk/js/lib/tabelas-apps-sql.js`, 3 linhas)

```text
Crie js/98-tabelas-apps-sql.js. Ele faz: as 33 tabelas fixas do SK Jurídico + Meu Chat (só cria o que falta, não apaga nada).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 520 — `js/98-voz-conversa.js` (era `client/public/ferramentas/mini-sk/js/lib/voz-conversa.js`, 202 linhas)

```text
Crie js/98-voz-conversa.js. Ele faz: 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/12) Igual ao do jurídico: botão grandão com as ondas; você fala, ela responde FALANDO (a voz natural do app: Francisco/Francisca ou a melhor do aparelho) e volta a escutar sozinha. Só para quando você diz "pode parar", "chega", "tchau" — ou toca em ⏹.
No app original ele tinha estas funções/partes: cfg, gravar, usarGravador, esc, ehCaca, PCx, ACOES, saldoTexto, transcrever, escutar, fim, nivel, mandar, instalar, sistema, mudar, bolha, mini.
Ele chamava estes endereços: https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 521 — `js/98-tema.js` (era `client/public/ferramentas/mini-sk/js/tema.js`, 61 linhas)

```text
Crie js/98-tema.js. Ele faz: 🎨 TEMA — trocar as cores do app (18/11). O mesmo arquivo em todos os apps do Maikon. Escuro (o de sempre) · Claro · Alto contraste (letra bem branca no preto) · Papel (sépia, cansa menos a vista). Cada app diz quais são as cores dele (window.TEMA_APP) e onde fica o botão 🎨. Fica guardado neste aparelho. Não muda nada do projeto, só as cores da tela.
No app original ele tinha estas funções/partes: lerTam, celular, aplicarTam, ler, aplicar, menu, fora, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 522 — `js/98-base.js` (era `client/public/ferramentas/um-por-um/js/00-base.js`, 29 linhas)

```text
Crie js/98-base.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: abrirDB.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 523 — `js/98-projeto.js` (era `client/public/ferramentas/um-por-um/js/10-projeto.js`, 26 linhas)

```text
Crie js/98-projeto.js. Ele faz: 10-projeto.
No app original ele tinha estas funções/partes: lerZip, importar, ghTok, b64txt, importarRepo, pega, ligarGH, grupo, desenhar.
Ele chamava estes endereços: https://raw.githubusercontent.com/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 524 — `js/98-mapa.js` (era `client/public/ferramentas/um-por-um/js/20-mapa.js`, 21 linhas)

```text
Crie js/98-mapa.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: dir, juntarCaminho, achar, resolver, aliasesDe, calcular, desenhar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 525 — `js/98-fatiar.js` (era `client/public/ferramentas/um-por-um/js/30-fatiar.js`, 6 linhas)

```text
Crie js/98-fatiar.js. Ele faz: 30-fatiar.
No app original ele tinha estas funções/partes: fatiar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 526 — `js/98-ia.js` (era `client/public/ferramentas/um-por-um/js/40-ia.js`, 310 linhas)

```text
Crie js/98-ia.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: detectarProv, cfg, salvarCfg, tkn, medirPedido, anotarUso, pintarMedidor, abrirMedidor, chamar, revezar, trocavel, perguntar, perguntarUm, listarModelos, carregarTudo, salvarConversas, salvarCerebro, novaConversa.
Ele chamava estes endereços: /proxy/ia, https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, http://127.0.0.1:7790/ping, http://127.0.0.1:7790/falar, http://127.0.0.1:11434/api/tags. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 527 — `js/98-voz-kit.js` (era `client/public/ferramentas/um-por-um/js/41-voz-kit.js`, 3 linhas)

```text
Crie js/98-voz-kit.js. Ele faz: 41-voz-kit — o servidorzinho de voz Francisco (voz-francisco.py) em base64, gravado no Termux pelo botão 🗣 Ligar a voz.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 528 — `js/98-rascunho.js` (era `client/public/ferramentas/um-por-um/js/45-rascunho.js`, 85 linhas)

```text
Crie js/98-rascunho.js. Ele faz: 45-rascunho (20/12-G) · 📝 RASCUNHO — montar uma VERSÃO NOVA, arquivo por arquivo, com a IA Como funciona: 1. 📥 Pôr arquivos de base: os códigos de onde quer tirar funções (ex.: Chat Leve, Testar IA). 2. 📋 Pedido pronto: escreve na caixa da IA o jeito certo de pedir (um arquivo por resposta,.
No app original ele tinha estas funções/partes: ler, gravar, contar, atualizaBotao, nomeDoCodigo, guardar, abrir, linha, pega.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 529 — `js/98-molde.js` (era `client/public/ferramentas/um-por-um/js/46-molde.js`, 4 linhas)

```text
Crie js/98-molde.js. Ele faz: 46-molde (20/12-H) · 🧱 o MOLDE MODULAR SK (jeito do Caça-Bug): index + núcleo APP + importar + módulo de exemplo + docs/PADRAO.md. O 📝 Rascunho usa isto no botão "🧱 Começar do molde".
No app original ele tinha estas funções/partes: desenhar, menu, lerZip, lerLista.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 530 — `js/98-nuvem.js` (era `client/public/ferramentas/um-por-um/js/47-nuvem.js`, 80 linhas)

```text
Crie js/98-nuvem.js. Ele faz: 47-nuvem (22/12-J) · ☁️ BACKUP DE TUDO + GITHUB 22/12-J: o backup BAIXADO leva TUDO: conversas, cérebro, ajustes, prontos, rascunho, o projeto, as CONVERSÕES e — se você marcar — 🔑 as chaves de IA, o token do GitHub e o código do terminal, TRANCADOS COM SENHA (AES-GCM; sem a senha ninguém lê). Na NUVEM (GitHub) os segredos nunca vão.
No app original ele tinha estas funções/partes: ghTok, repoBk, b64, deb64, juntar, segredosAtuais, chaveDaSenha, paraB64, trancar, destrancar, aplicarSegredos, aplicar, baixar, mandar, slug, convMd, abrir, repo.
Ele chamava estes endereços: https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 531 — `js/98-converter.js` (era `client/public/ferramentas/um-por-um/js/50-converter.js`, 28 linhas)

```text
Crie js/98-converter.js. Ele faz: 50-converter.
No app original ele tinha estas funções/partes: TAM, nomeSaida, assinatura, pedido, codigoDe, linhas, guardar, preparar, desenhar, pacote.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 532 — `js/98-previa-viva.js` (era `client/public/ferramentas/um-por-um/js/55-previa-viva.js`, 26 linhas)

```text
Crie js/98-previa-viva.js. Ele faz: previa-viva.
No app original ele tinha estas funções/partes: ext, b64, carregarBabel, montar, dirDe, norm, achar, resolver, dataUri, cssCom, modulo, visita, aviso, bin.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 533 — `js/98-previa.js` (era `client/public/ferramentas/um-por-um/js/60-previa.js`, 17 linhas)

```text
Crie js/98-previa.js. Ele faz: 60-previa.
No app original ele tinha estas funções/partes: conjunto, lista, achaIndex, espiar, rodar, pintarLista, desenhar, paginaMontada.
O original usava as bibliotecas react, react-dom: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 534 — `js/98-terminal.js` (era `client/public/ferramentas/um-por-um/js/70-terminal.js`, 39 linhas)

```text
Crie js/98-terminal.js. Ele faz: 70-terminal.
No app original ele tinha estas funções/partes: auto, tok, ligado, escrever, status, conectar, mandar, cmd, levarProjeto, desenhar, rodar, verificar, gerarExe, __init__, log_message.
Ele chamava estes endereços: /pc/verificar, http://127.0.0.1:, /pc/preparar-exe. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 535 — `js/98-medidor.js` (era `client/public/medidor.js`, 93 linhas)

```text
Crie js/98-medidor.js. Ele faz: 📏 medidor.js (20/12) — mostra QUANTO vai para a IA em cada pedido, e deixa economizar. - Botãozinho 📏 no canto: toque para ver os últimos pedidos, separado em: seu texto, histórico escondido, ementas, conversa, e o pedido fixo do servidor (~660 tokens). - 🧠 Memória das respostas antigas: o jurídico mandava, em TODO pedido, as últimas 200 respostas.
No app original ele tinha estas funções/partes: economizar, medir, pintarBotao, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 536 — `js/98-plano-b.js` (era `client/public/plano-b.js`, 347 linhas)

```text
Crie js/98-plano-b.js. Ele faz: 🧩 PLANO B do SK Jurídico (28/10 · 18/12: qualquer chave, ler PDF/Word, Word ABNT, DataJud) — feito pelo Mini SK / Claude. Quando o SERVIDOR do jurídico não responde (APK, PWA, abrir pelo index, ou o servidor desligou), a própria tela responde: • guarda tudo NO APARELHO (IndexedDB "sk-juridico-plano-b");.
No app original ele tinha estas funções/partes: banco, ler, gravar, json, uid, neonUrl, neonSql, tabela, garantir, neonCrud, lerColecao, provedorDa, todasChaves, escolherIA, streamIA, chaveGemini, sistema, ementasTexto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 537 — `js/98-sk-porteiro.js` (era `client/public/sk-porteiro.js`, 316 linhas)

```text
Crie js/98-sk-porteiro.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: anotar, lerT, gravarT, lerO, gravarO, novoId, agora, json, erro, chaves, provedorDaChave, chave, mascarar, montarPedido, escolherIA, falarComIA, respostaSSE, mandar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 538 — `js/98-use-mobile.js` (era `client/src/hooks/use-mobile.tsx`, 20 linhas)

```text
Crie js/98-use-mobile.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: useIsMobile, onChange.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 539 — `js/98-use-toast.js` (era `client/src/hooks/use-toast.ts`, 192 linhas)

```text
Crie js/98-use-toast.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: genId, addToRemoveQueue, dispatch, toast, update, dismiss, useToast.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 540 — `js/98-chaves.js` (era `client/src/lib/chaves.ts`, 65 linhas)

```text
Crie js/98-chaves.js. Ele faz: 🔑 Chave própria: reconhece QUALQUER chave pelo começo dela (prefixo). Se um dia mudarem o começo das chaves (igual o Claude mudou), cadastre o novo prefixo na tela (🔑 → ✏️ Prefixos) — fica guardado no aparelho, sem mexer no código.
No app original ele tinha estas funções/partes: lerExtras, gravarExtras, extrasParaTexto, textoParaExtras, detectar, aplicarChave, listarModelos, migrar.
O original usava as bibliotecas @shared/modelos-ia: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: https://generativelanguage.googleapis.com/v1beta/models?pageSize=200. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 541 — `js/98-legal-formatter.js` (era `client/src/lib/legal-formatter.ts`, 131 linhas)

```text
Crie js/98-legal-formatter.js. Ele faz: Converts AI-generated plain text (legal documents) to properly formatted HTML following ABNT standards for legal documents. BUG FIX #4 & #5: The original app set plain text directly into TipTap which would make it all one block. This function properly converts each paragraph.
No app original ele tinha estas funções/partes: properly, plainTextToLegalHtml, escapeHtml, StreamingLegalFormatter.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 542 — `js/98-queryclient.js` (era `client/src/lib/queryClient.ts`, 76 linhas)

```text
Crie js/98-queryclient.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: resolveUrl, buscar, throwIfResNotOk, apiRequest.
O original usava as bibliotecas @tanstack/react-query: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 543 — `js/98-sync-storage.js` (era `client/src/lib/sync-storage.ts`, 271 linhas)

```text
Crie js/98-sync-storage.js. Ele faz: SyncStorage — Persistência local robusta Usa IndexedDB como armazenamento primário e localStorage como fallback. Garante que nenhum dado é perdido mesmo sem conexão.
No app original ele tinha estas funções/partes: openDb, initSyncStorage.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 544 — `js/98-utils.js` (era `client/src/lib/utils.ts`, 7 linhas)

```text
Crie js/98-utils.js. Ele é uma parte de logica do app.
O original usava as bibliotecas clsx, tailwind-merge: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 545 — `js/98-app.js` (era `client/src/App.tsx`, 181 linhas)

```text
Crie js/98-app.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ErrorBoundary, PageLoader, Router, App.
Ele usa o que já foi criado em: js/98-queryclient.js (pelo APP).
O original usava as bibliotecas react, wouter, @tanstack/react-query, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/auth/check. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 546 — `js/98-drizzle-config.js` (era `drizzle.config.ts`, 9 linhas)

```text
Crie js/98-drizzle-config.js. Ele faz: Cria as tabelas no seu banco (Neon ou Supabase): coloque o endereço em DATABASE_URL e rode  npm run banco (ou só cole o endereço em Configurações → Banco de dados, dentro do app).
O original usava as bibliotecas drizzle-kit, fs: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 547 — `js/98-antigo-preload.js` (era `electron/antigo-preload.js`, 61 linhas)

```text
Crie js/98-antigo-preload.js. Ele faz: SK Jurídico — Preload Electron Expõe APIs seguras para o renderer via contextBridge.
O original usava as bibliotecas electron, path, os: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 548 — `js/98-main-antigo-1-7-0.js` (era `electron/main-antigo-1.7.0.js`, 335 linhas)

```text
Crie js/98-main-antigo-1-7-0.js. Ele faz: SK Jurídico IA — Electron Main Process Versão: 1.7.0 Inicia o backend Express e abre a janela do app. Funciona 100% offline — sem dependência de Replit ou internet (exceto para a IA).
No app original ele tinha estas funções/partes: getResourcePath, startApiServer, waitForApi, check, createWindow, buildMenu, showAbout, createTray.
O original usava as bibliotecas electron, electron-updater, path, child_process, http, fs: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 549 — `js/98-ponte.js` (era `electron/ponte.cjs`, 81 linhas)

```text
Crie js/98-ponte.js. Ele faz: Ponte de arquivos do Mini SK — no PC, o próprio programa liga (no celular, roda no Termux). Leva o projeto da árvore para ~/minisk/NOME e traz de volta o que o terminal criou (dist, arquivos novos…). Só o próprio celular enxerga (127.0.0.1) e só quem tem o código entra.
No app original ele tinha estas funções/partes: nomeProj, dentro, responder, corpo, andar.
O original usava as bibliotecas http, fs, path, os: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 550 — `js/98-terminal.js` (era `electron/terminal.cjs`, 98 linhas)

```text
Crie js/98-terminal.js. Ele faz: Terminal do computador para o Mini SK — fala o mesmo "idioma" do ttyd (o do Termux), então o painel 📱/💻 do Mini SK funciona sem mudar nada. Cada linha que você digita roda como um comando (cmd no Windows). Ctrl+C para o comando que está rodando. "cd" muda de pasta.
No app original ele tinha estas funções/partes: matar, iniciarTerminal, mandar, curto, prompt, trocarLinha, parar, expandir, rodar, tecla.
O original usava as bibliotecas ws, child_process, path, fs, os: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 551 — `js/98-voz.js` (era `electron/voz.cjs`, 85 linhas)

```text
Crie js/98-voz.js. Ele faz: 🗣 voz.cjs — a voz Francisco GRÁTIS, já DENTRO do programa do PC (não precisa de Python). Liga sozinha junto com o programa, em http://127.0.0.1:7790 — o mesmo endereço do voz-francisco.py, então os apps (Meu Chat, Assistente Jurídico…) usam igualzinho: ⚙️ → Voz → 🗣 Francisco. Usa a voz do Microsoft Edge (pacote msedge-tts). Precisa de internet. Só aceita pedidos deste PC.
No app original ele tinha estas funções/partes: umAudio, falar, vozes, cabecalhos, json, ligar.
O original usava as bibliotecas http, msedge-tts: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 552 — `js/98-preload.js` (era `electron/preload.cjs`, 14 linhas)

```text
Crie js/98-preload.js. Ele faz: ⚖️ 19/12-A: conta para o jurídico (e para as ferramentas dentro dele: Mini Jurídico, Caça-Bug, Meu Chat, Laboratório…) que ele está no PC e onde estão o terminal e a ponte que o programa ligou.
No app original ele tinha estas funções/partes: arg.
O original usava as bibliotecas electron: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 553 — `js/98-permissoes-android.js` (era `ferramentas/permissoes-android.cjs`, 29 linhas)

```text
Crie js/98-permissoes-android.js. Ele faz: 🔓 Coloca o KIT COMPLETO de autorizações no APK (o GitHub roda isto antes de montar). Ficam de fora só SMS, ligações e contatos: com elas o Play Protect bloqueia o APK.
O original usava as bibliotecas fs: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 554 — `js/98-voltar-android.js` (era `ferramentas/voltar-android.cjs`, 33 linhas)

```text
Crie js/98-voltar-android.js. Ele faz: ⬅ Botão VOLTAR do celular dentro do APK: volta a página DENTRO do app (como no navegador). Na primeira página, em vez de fechar e perder tudo, o app só vai para o fundo (continua do mesmo jeito quando você volta). O GitHub roda isto depois do "npx cap add android".
No app original ele tinha estas funções/partes: achar, MainActivity.
O original usava as bibliotecas fs, path: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 555 — `js/98-iniciar.js` (era `iniciar.mjs`, 32 linhas)

```text
Crie js/98-iniciar.js. Ele faz: ⚖️ npm run dev — liga o SK Jurídico inteiro com UM comando: o SERVIDOR (8080) e a TELA (5173), juntos. Abra http://localhost:5173 Sem banco, salva no arquivo sk-juridico-local-data.json (aqui na pasta).
No app original ele tinha estas funções/partes: ligar, escrever, responde, parar.
O original usava as bibliotecas child_process, http: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 556 — `js/98-modelos-ia.js` (era `shared/modelos-ia.ts`, 39 linhas)

```text
Crie js/98-modelos-ia.js. Ele faz: 🤖 Nomes dos modelos de IA num lugar só (15/11). Quando o Google ou a Anthropic mudarem os nomes, troque AQUI (ou na tela: 🔑 Chave própria → 🔄 Ver modelos). No servidor também dá para trocar sem mexer no código: arquivo dados/.env  →  GEMINI_RAPIDO=... / GEMINI_FORTE=... / CLAUDE_MODELO=.
No app original ele tinha estas funções/partes: detectarChave.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 557 — `js/98-vite-config.js` (era `vite.config.ts`, 43 linhas)

```text
Crie js/98-vite-config.js. Ele faz: ⚖️ SK Jurídico 1.7.1 (versão simplificada) — a TELA. npm run tela   → abre em http://localhost:5173 (as chamadas /api vão para o servidor na 8080) npm run build  → dist/public (servida pelo próprio servidor).
O original usava as bibliotecas vite, @vitejs/plugin-react, @tailwindcss/vite, path, vite-plugin-singlefile: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 558 — `js/98-mapa-rotas.js` (era `client/public/ferramentas/cacabug/ferramentas/mapa-rotas.js`, 3 linhas)

```text
Crie js/98-mapa-rotas.js. Ele faz: Ferramenta do Caça-Bug 2.30 (16/12).
No app original ele tinha estas funções/partes: pintaTema, limparSegredos, juntar, mostrarArqs, normal, extrair, pegar, esc, situacao, montarMD, pintar, copiar, nomeArq, baixar.
No original isto era SERVIDOR com as rotas GET /api/x. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 559 — `js/98-raiox-projetos.js` (era `client/public/ferramentas/cacabug/ferramentas/raiox-projetos.js`, 3 linhas)

```text
Crie js/98-raiox-projetos.js. Ele faz: Ferramenta do Caça-Bug 2.0 — vinda dos códigos do Maikon (caca3, 03/12). Original: Raio-X de Projetos (1).html.
No app original ele tinha estas funções/partes: extOf, isTextPath, stripRoot, newProject, addFile, countLines, projectFromZip, projectFromFolder, projectFromObject, isMap, isMinified, isBuildPath, scan, snippetAt, maskSecret, stripJsonComments, parseJsonLoose, dirOf.
O original usava as bibliotecas @neondatabase/serverless, express, @workspace/db, mammoth, react, vite, path, @replit/vite-plugin-runtime-error-modal: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas GET /api/ementas, POST /api/ementas, POST /api/documentos, POST /api/importar, POST /api/ai/stream. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Ele chamava estes endereços: /api/documentos, /api/ementas/${id}, /api/export/docx, /api/ai/stream. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 560 — `js/98-mapa-rotas.js` (era `client/public/ferramentas/mini-juridico/ferramentas/mapa-rotas.html`, 222 linhas)

```text
Crie js/98-mapa-rotas.js. Ele faz: Mapa de Rotas — 🧭 Mapa de Rotas🌙.
No app original ele tinha estas funções/partes: pintaTema, limparSegredos, juntar, mostrarArqs, normal, extrair, pegar, esc, situacao, montarMD, pintar, copiar, nomeArq, baixar.
No original isto era SERVIDOR com as rotas GET /api/x, POST /api/x. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Ele chamava estes endereços: /api/x. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 561 — `js/98-mapa-rotas-html.js` (era `client/public/ferramentas/mini-juridico/js/lib/ferr/mapa-rotas_html.js`, 3 linhas)

```text
Crie js/98-mapa-rotas-html.js. Ele é uma parte de servidor do app.
No app original ele tinha estas funções/partes: pintaTema, limparSegredos, juntar, mostrarArqs, normal, extrair, pegar, esc, situacao, montarMD, pintar, copiar, nomeArq, baixar.
No original isto era SERVIDOR com as rotas GET /api/x. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 562 — `js/98-98b-rotas.js` (era `client/public/ferramentas/mini-sk/js/98b-rotas.js`, 312 linhas)

```text
Crie js/98-98b-rotas.js. Ele faz: Mini SK — 98b-rotas.js  ·  🧭 Mapa de Rotas (tela × servidor × manual) Para o "Failed to fetch" / "não encontrado" / tela azul: 1. Acha as CHAMADAS que a tela faz (/api/...), as ROTAS que o servidor tem e as rotas que o MANUAL/plano diz (arquivos .md ou texto colado).
No app original ele tinha estas funções/partes: semQuery, comParams, chave, casa, lev, metodoDe, rotasDoManual, mapear, metodoOk, prefixo, unicos, trocarNome, planoB, achar, banco, ler, gravar, json.
No original isto era SERVIDOR com as rotas GET /y, GET /x. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 563 — `js/98-cacador-erros.js` (era `server/cacador-erros.ts`, 62 linhas)

```text
Crie js/98-cacador-erros.js. Ele faz: 🐞 Caçador de erros — lado do SERVIDOR (só observa; não muda o funcionamento) - guarda os últimos erros do servidor (com a ROTA e o MOTIVO de verdade) - também grava em erros-servidor.log (na pasta de onde o servidor roda) - GET /api/_erros → a tela (botão 🐞) mostra junto com os erros dela.
No app original ele tinha estas funções/partes: esconder, texto, anotarErro, ligarCacador.
O original usava as bibliotecas async_hooks, fs, path, express: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas GET /api/_erros, DELETE /api/_erros. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 564 — `js/98-file-storage.js` (era `server/file-storage.ts`, 328 linhas)

```text
Crie js/98-file-storage.js. Ele faz: SK Jurídico — FileStorage: armazenamento local em arquivo JSON Ativado automaticamente quando DATABASE_URL não está configurado ou quando ELECTRON_MODE=1 ou LOCAL_MODE=1. Persiste todos os dados em ./sk-juridico-local-data.json — sem PostgreSQL,.
No app original ele tinha estas funções/partes: getDataFilePath, FileStorage.
Ele usa o que já foi criado em: js/15-db.js (pelo APP).
O original usava as bibliotecas fs, path, crypto: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 565 — `js/98-gemini-ponte.js` (era `server/gemini-ponte.ts`, 140 linhas)

```text
Crie js/98-gemini-ponte.js. Ele faz: Ponte do Gemini — chave nova "AQ." (e a antiga "AIza"). O Google trocou o formato das chaves (2026): as novas começam com "AQ." e são RECUSADAS no caminho "compatível com OpenAI" (…/v1beta/openai/…) quando vão como "Authorization: Bearer". No caminho próprio do Gemini elas funcionam.
No app original ele tinha estas funções/partes: partes, corpoNativo, erroOpenAI, chat, pedaco, modelos.
Ele usa o que já foi criado em: js/98-modelos-ia.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 566 — `js/98-gemini-reserva.js` (era `server/gemini-reserva.ts`, 41 linhas)

```text
Crie js/98-gemini-reserva.js. Ele faz: 🛟 Reserva do Gemini (15/11): se o Google tirar um modelo do ar (erro 404 / NOT_FOUND), tenta o próximo nome da lista GEMINI_RESERVA e GUARDA o que funcionou para as próximas vezes. Assim o jurídico não para de funcionar quando o Google muda os nomes.
No app original ele tinha estas funções/partes: texto, sumiu, semCota, comReserva.
Ele usa o que já foi criado em: js/98-modelos-ia.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 567 — `js/98-logger.js` (era `server/lib/logger.ts`, 21 linhas)

```text
Crie js/98-logger.js. Ele é uma parte de servidor do app.
O original usava as bibliotecas pino: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 568 — `js/98-server.js` (era `server/index.ts`, 20 linhas)

```text
Crie js/98-server.js. Ele é uma parte de servidor do app.
Ele usa o que já foi criado em: js/98-logger.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 569 — `js/98-local-config.js` (era `server/local-config.ts`, 176 linhas)

```text
Crie js/98-local-config.js. Ele é uma parte de servidor do app.
No app original ele tinha estas funções/partes: detectKeyProvider, readLocalConfig, writeLocalConfig, getLocalConfig, setLocalConfig, isConfigKey, applyLocalConfigToEnv.
O original usava as bibliotecas fs, path: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 570 — `js/98-jwt-auth.js` (era `server/middleware/jwt-auth.ts`, 64 linhas)

```text
Crie js/98-jwt-auth.js. Ele é uma parte de servidor do app.
No app original ele tinha estas funções/partes: getJwtSecret, signToken, verifyToken, extractToken, requireJwt, optionalJwt, requireAdmin.
O original usava as bibliotecas express, jsonwebtoken: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 571 — `js/98-ai.js` (era `server/routes/ai.ts`, 834 linhas)

```text
Crie js/98-ai.js. Ele é uma parte de servidor do app.
No app original ele tinha estas funções/partes: GoogleGenAI, sanitizeKey, autoDetectProvider, truncateChatHistory, geminiStreamWithKey, geminiStreamMessagesWithKey, openAiCompatStream, getGeminiCredentials, getUserGeminiKey.
Ele usa o que já foi criado em: js/98-modelos-ia.js, js/98-gemini-reserva.js (pelo APP).
O original usava as bibliotecas express, @google/genai, openai: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas POST /ai/process, POST /ai/refine, POST /code-assistant, POST /voice-chat, POST /demo-key-test, POST /ai-usage-credit. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Ele chamava estes endereços: ${url.replace(/\/chat\/completions\/?$/, , https://api.perplexity.ai/chat/completions, ${cUrl.replace(/\/$/, , ${testUrl}/chat/completions. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 572 — `js/98-assinatura.js` (era `server/routes/assinatura.ts`, 277 linhas)

```text
Crie js/98-assinatura.js. Ele faz: Assinatura Digital — BirdID + VIDaaS + A1/A3 (ITI) BirdID é uma plataforma de certificado digital em nuvem do grupo Soluti. Documentação: https://birdid.com.br/desenvolvedores POST /api/assinatura/birdid/token        — Autoriza usuário BirdID (OAuth2).
No app original ele tinha estas funções/partes: getBirdIdConfig, getVidaasConfig, sha256.
Ele usa o que já foi criado em: js/15-db.js (pelo APP).
O original usava as bibliotecas express, crypto, drizzle-orm: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas POST /assinatura/hash, POST /assinatura/birdid/authorize, POST /assinatura/birdid/token, GET /assinatura/birdid/certificado, POST /assinatura/birdid/assinar, POST /assinatura/vidaas/authorize, GET /assinatura/lista, POST /assinatura/verificar, GET /assinatura/config/status. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Ele chamava estes endereços: ${BIRDID_BASE}/oauth/token, ${BIRDID_BASE}/certificate, ${BIRDID_BASE}/sign/hash. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 573 — `js/98-auth-jwt.js` (era `server/routes/auth-jwt.ts`, 232 linhas)

```text
Crie js/98-auth-jwt.js. Ele faz: Auth JWT — Autenticação multi-usuário com JWT POST /api/auth/escritorio/registro — Cria escritório + admin POST /api/auth/escritorio/login   — Login com username/senha → JWT POST /api/auth/escritorio/usuario — Adiciona usuário ao escritório (admin only).
No app original ele tinha estas funções/partes: hashPassword, verifyPassword, sanitize.
Ele usa o que já foi criado em: js/15-db.js (pelo APP).
O original usava as bibliotecas express, crypto, util, drizzle-orm: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas POST /auth/escritorio/registro, POST /auth/escritorio/login, POST /auth/escritorio/refresh, POST /auth/escritorio/logout, GET /auth/escritorio/perfil, PUT /auth/escritorio/perfil, GET /auth/escritorio/usuarios, POST /auth/escritorio/usuario, DELETE /auth/escritorio/usuario/:id, GET /auth/escritorio/check. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 574 — `js/98-colaborativo.js` (era `server/routes/colaborativo.ts`, 262 linhas)

```text
Crie js/98-colaborativo.js. Ele faz: SK Jurídico v1.6.0 — Modo Colaborativo (SSE + REST) Permite que múltiplos advogados editem o mesmo documento em tempo real. Usa Server-Sent Events (SSE) para push de atualizações sem WebSocket. Rotas:.
No app original ele tinha estas funções/partes: broadcast, roomToPublic.
O original usava as bibliotecas express, crypto: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas GET /collab/rooms, POST /collab/rooms, GET /collab/rooms/:id, POST /collab/rooms/:id/join, POST /collab/rooms/:id/update, POST /collab/rooms/:id/cursor, GET /collab/rooms/:id/events, GET /collab/rooms/:id/history, DELETE /collab/rooms/:id/leave. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 575 — `js/98-compat.js` (era `server/routes/compat.ts`, 252 linhas)

```text
Crie js/98-compat.js. Ele faz: 🔧 compat.ts — rotas que a TELA do 1.7 chama e que o servidor do 1.7 não tinha (achadas pelo 🧭 Mapa de Rotas do Mini SK, 28/10). Trazidas da versão consertada que funcionava (Jurídico COMPLETO / Mini SK, 20/10). - /processos            → o Painel de Processos chama assim; o servidor só tinha.
No app original ele tinha estas funções/partes: lerLista, gravarLista, getDjenConfig, saveDjenConfig, gerarTokenJwt, obterToken, buscarPublicacoesDJEN, parseData, fmt, extrairDadosSessao, normalizarProcesso, dadosSimulados, addLog, salvarExec.
Ele usa o que já foi criado em: js/15-db.js (pelo APP).
O original usava as bibliotecas express, crypto, jsonwebtoken: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas GET /processos, GET /processos/:id, POST /processos, PATCH /processos/:id, DELETE /processos/:id, GET /djen/config, PUT /djen/config, POST /djen/gerar-token, GET /djen/clientes, POST /djen/clientes, DELETE /djen/clientes/:id, GET /djen/publicacoes, GET /djen/execucoes, POST /djen/executar, POST /tramitacao/sync-publicacoes. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Ele chamava estes endereços: ${DJEN_URL}?pagina=${pagina}&itensPorPagina=20, ${TRAMITACAO_BASE}${ep}. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 576 — `js/98-crud.js` (era `server/routes/crud.ts`, 247 linhas)

```text
Crie js/98-crud.js. Ele é uma parte de servidor do app.
Ele usa o que já foi criado em: js/15-db.js (pelo APP).
O original usava as bibliotecas express: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas GET /snippets, GET /snippets/:id, POST /snippets, PATCH /snippets/:id, DELETE /snippets/:id, GET /custom-actions, POST /custom-actions, PATCH /custom-actions/:id, DELETE /custom-actions/:id, GET /ementas, POST /ementas, PATCH /ementas/:id, DELETE /ementas/:id, GET /ai-history, POST /ai-history, DELETE /ai-history/:id, DELETE /ai-history, GET /prompt-templates, POST /prompt-templates, PATCH /prompt-templates/:id, DELETE /prompt-templates/:id, GET /doc-templates, POST /doc-templates, PATCH /doc-templates/:id, DELETE /doc-templates/:id, GET /processos-monitorados, POST /processos-monitorados, PATCH /processos-monitorados/:id, DELETE /processos-monitorados/:id, POST /share/parecer. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 577 — `js/98-drive-sync.js` (era `server/routes/drive-sync.ts`, 274 linhas)

```text
Crie js/98-drive-sync.js. Ele faz: Google Drive Sync — Sincronização completa de documentos POST /api/drive/upload           — Upload documento para Drive GET  /api/drive/listar           — Lista arquivos na pasta configurada GET  /api/drive/download/:fileId — Baixa conteúdo do arquivo.
No app original ele tinha estas funções/partes: getDriveConfig, refreshAccessToken, driveRequest.
Ele usa o que já foi criado em: js/15-db.js (pelo APP).
O original usava as bibliotecas express, crypto, drizzle-orm: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas POST /drive/upload, GET /drive/listar, GET /drive/download/:fileId, DELETE /drive/arquivo/:fileId, POST /drive/sync/push, POST /drive/oauth/refresh, GET /drive/sync/status, GET /drive/config/status. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Ele chamava estes endereços: ${req.protocol}://${req.get(. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 578 — `js/98-extra.js` (era `server/routes/extra.ts`, 1154 linhas)

```text
Crie js/98-extra.js. Ele faz: Extra routes migrated from ZIP2/routes.ts Covers: JWT, DataJud queries, Corporativo, PDPJ, CNJ, code/run, previdenciario, pesquisa/oab, djen, export/word, export/word-with-template, doc-templates/upload-docx, tramitacao proxy, settings/:key.
No app original ele tinha estas funções/partes: detectTribunalFromNumber, formatPemKey, generatePdpjToken, pdpjFetch, tentar, parseInlineRuns, htmlToDocxParagraphs, substituiVariaveis, pad, tramFetch.
Ele usa o que já foi criado em: js/98-modelos-ia.js, js/98-gemini-reserva.js, js/15-db.js (pelo APP).
O original usava as bibliotecas express, jsonwebtoken, multer, mammoth, docx, child_process, fs, path, os, util, @google/genai, jsdom, adm-zip: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas POST /jwt/generate, GET /jwt/status, GET /datajud/tribunais, POST /datajud/consulta, POST /datajud/consulta-oab, GET /corporativo/advogado/cpf/:cpf, GET /corporativo/advogado/oab/:uf/:inscricao, GET /corporativo/magistrados/:tribunal, GET /pdpj/status, POST /pdpj/test-connection, POST /pdpj/comunicacoes, POST /pdpj/representados, POST /pdpj/habilitacao, POST /pdpj/pessoa, POST /cnj/comunicacoes, POST /code/run, POST /previdenciario/extrair, GET /pesquisa/oab, GET /pesquisa/processo, GET /djen/config, POST /djen/gerar-token, POST /export/word, POST /template/vars/preview, GET /template/vars/lista, POST /export/word-with-template, POST /doc-templates/upload-docx, GET /tramitacao/test, GET /tramitacao/clientes, POST /tramitacao/clientes, GET /tramitacao/clientes/:id. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Ele chamava estes endereços: ${CORPORATIVO_BASE}/advogado/oab/${cpf}, ${CORPORATIVO_BASE}/advogado/oab/${uf.toUpperCase()}/${inscricao.replace(/\D/g, , ${CORPORATIVO_BASE}/magistrado?siglaTribunal=${tribunal}, ${prevUrl.replace(/\/$/, , https://api-publica.datajud.cnj.jus.br/${alias}/_search, https://api.dje.tjmg.jus.br/auth/login, ${TRAMITACAO_BASE}${path}. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 579 — `js/98-health.js` (era `server/routes/health.ts`, 11 linhas)

```text
Crie js/98-health.js. Ele é uma parte de servidor do app.
O original usava as bibliotecas express: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas GET /healthz. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 580 — `js/98-routes.js` (era `server/routes/index.ts`, 41 linhas)

```text
Crie js/98-routes.js. Ele é uma parte de servidor do app.
O original usava as bibliotecas express: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 581 — `js/98-integracoes.js` (era `server/routes/integracoes.ts`, 504 linhas)

```text
Crie js/98-integracoes.js. Ele faz: Integrações com sistemas jurídicos externos: e-SAJ, PROJUDI, SEEU, Eproc, PJud, PDPJ, CNJ Unificado Cada sistema requer credenciais configuradas pelo usuário. As credenciais são armazenadas via storage.setSetting() — nunca em env vars.
O original usava as bibliotecas express: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas GET /integracoes/status, POST /integracoes/credenciais, DELETE /integracoes/credenciais/:sistema, POST /integracoes/esaj/consulta, POST /integracoes/projudi/consulta, POST /integracoes/eproc/consulta, POST /integracoes/pjud/consulta, POST /settings/key-detect, GET /integracoes/sistemas, POST /integracoes/stf/buscar, POST /integracoes/stj/buscar, POST /integracoes/tjsp/processo, POST /integracoes/tst/buscar. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 582 — `js/98-jurisprudencia.js` (era `server/routes/jurisprudencia.ts`, 349 linhas)

```text
Crie js/98-jurisprudencia.js. Ele é uma parte de servidor do app.
Ele usa o que já foi criado em: js/98-modelos-ia.js, js/98-gemini-reserva.js (pelo APP).
O original usava as bibliotecas express, @google/genai, openai: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas GET /jurisprudencia/tribunais, POST /jurisprudencia/buscar, POST /jurisprudencia/processo, POST /jurisprudencia/buscar-ia. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 583 — `js/98-ollama.js` (era `server/routes/ollama.ts`, 83 linhas)

```text
Crie js/98-ollama.js. Ele faz: 🦙 Ollama — IA grátis rodando no PRÓPRIO computador (ou no Termux do celular). O servidor do jurídico fala com ele em http://127.0.0.1:11434 (sem chave, sem internet). Rotas: GET  /api/ollama/status         → está ligado? quais modelos tem?.
No app original ele tinha estas funções/partes: comTempo, status.
O original usava as bibliotecas express, child_process, path: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas GET /ollama/status, POST /ollama/ligar, POST /ollama/baixar. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 584 — `js/98-pje.js` (era `server/routes/pje.ts`, 211 linhas)

```text
Crie js/98-pje.js. Ele faz: PJe — Processo Judicial Eletrônico Consulta de processos via API pública e WebService SOAP GET /api/pje/consulta/:numero     — Consulta processo por número CNJ POST /api/pje/consulta            — Busca por parâmetros.
No app original ele tinha estas funções/partes: detectarTribunal, stateCode, trf, consultarDataJud.
O original usava as bibliotecas express: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas GET /pje/consulta/:numero, POST /pje/consulta, GET /pje/movimentos/:numero, GET /pje/tribunais, GET /pje/config/status. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Ele chamava estes endereços: https://api-publica.datajud.cnj.jus.br/${index}/_search, ${endpoint.restUrl}/processos?numeroProcesso=${encodeURIComponent(numero)}. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 585 — `js/98-prazos.js` (era `server/routes/prazos.ts`, 249 linhas)

```text
Crie js/98-prazos.js. Ele faz: Prazos processuais + Push Notifications FCM GET    /api/prazos              — Lista prazos POST   /api/prazos              — Cria prazo PUT    /api/prazos/:id          — Atualiza prazo.
No app original ele tinha estas funções/partes: getFcmConfig, sendFcmNotification, sendFcmToAll, semBanco, lerLocal, gravarLocal, checkPrazosAndNotify.
Ele usa o que já foi criado em: js/15-db.js (pelo APP).
O original usava as bibliotecas express, drizzle-orm: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas GET /prazos, GET /prazos/alertas, POST /prazos, PUT /prazos/:id, PUT /prazos/:id/status, DELETE /prazos/:id, POST /prazos/fcm/token, DELETE /prazos/fcm/token, POST /prazos/fcm/test. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Ele chamava estes endereços: https://fcm.googleapis.com/fcm/send. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 586 — `js/98-settings.js` (era `server/routes/settings.ts`, 603 linhas)

```text
Crie js/98-settings.js. Ele é uma parte de servidor do app.
No app original ele tinha estas funções/partes: sanitizeKey, flushBlock, isSensitive, maskValue, localCfg.
O original usava as bibliotecas express, child_process, util, fs, docx, pg: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas GET /auth/check, POST /auth/login, POST /auth/logout, GET /settings/ai-config, PUT /settings/ai-config, GET /settings/system-status, PUT /settings/app-password, POST /settings/database-reconnect, GET /demo-key-status, GET /demo-key-config, POST /demo-key-config, GET /perplexity-key-status, POST /tts, POST /export/docx, GET /ai-usage-summary, POST /git-push, GET /settings/db-status, POST /settings/db-test, POST /settings/db-init, GET /settings/app-info, GET /settings/env-list, POST /settings/env-set, POST /settings/db-query, POST /settings/db-query-admin, GET /settings/db-describe/:table, POST /settings/drive-upload. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Ele chamava estes endereços: https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 587 — `js/98-status.js` (era `server/routes/status.ts`, 196 linhas)

```text
Crie js/98-status.js. Ele faz: Status e Health Check Estendido GET /api/status           — Status completo de todos os serviços GET /api/health           — Health check simples (200 OK) GET /api/status/ia        — Status de todos os provedores de IA.
No app original ele tinha estas funções/partes: uptimeFormatted, checkProvider.
Ele usa o que já foi criado em: js/15-db.js (pelo APP).
O original usava as bibliotecas express, drizzle-orm: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas GET /health, GET /status, GET /status/ia, GET /status/banco, GET /status/integracoes. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Ele chamava estes endereços: https://api-publica.datajud.cnj.jus.br/, https://apiv2.birdid.com.br/, https://www.googleapis.com/, https://fcm.googleapis.com/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 588 — `js/98-upload.js` (era `server/routes/upload.ts`, 587 linhas)

```text
Crie js/98-upload.js. Ele é uma parte de servidor do app.
No app original ele tinha estas funções/partes: cleanHtml, extractRtf, extractOdt, extractEpub, ocrImageWithVision, extractTextFromPDF.
O original usava as bibliotecas express, multer, mammoth, path, html-entities, adm-zip, pdfjs-dist, url, module, tesseract.js, openai, fs, os, child_process, util: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
No original isto era SERVIDOR com as rotas POST /upload/extract-text, POST /extract-text, POST /import/url, POST /import-url, POST /upload/transcribe, POST /upload/ocr. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Ele chamava estes endereços: https://vision.googleapis.com/v1/images:annotate?key=${apiKey}. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 589 — `js/98-storage.js` (era `server/storage.ts`, 282 linhas)

```text
Crie js/98-storage.js. Ele é uma parte de servidor do app.
No app original ele tinha estas funções/partes: reconnectDb, DatabaseStorage, uid, MemoryStorage, checkDbAndInitStorage.
Ele usa o que já foi criado em: js/15-db.js (pelo APP).
O original usava as bibliotecas drizzle-orm, pg: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 590 — `js/98-404.js` (era `client/404.html`, 57 linhas)

```text
Crie js/98-404.js. Ele faz: SK Jurídico — Assistente IA.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 591 — `js/98-client.js` (era `client/index.html`, 57 linhas)

```text
Crie js/98-client.js. Ele faz: SK Jurídico — Assistente IA.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 592 — `js/98-ai-studio.js` (era `client/public/ferramentas/ai-studio/index.html`, 1957 linhas)

```text
Crie js/98-ai-studio.js. Ele faz: AI Studio PC — Título.
No app original ele tinha estas funções/partes: est, uid, isMobile, escapeHtml, copyText, activeConv, MODULE_Storage, pacote, idb, salvarIdb, lerIdb, marcarSalvo, save, carregarIdb, saveSoon, load, aplicar, normMemory.
Ele usa o que já foi criado em: js/98-segredos.js, js/94-pc-extras.js, js/93-pc-acoes.js, js/98-zip-indice.js, js/95-ponte-pai.js, js/40-baixar-seguro.js, js/96-previa-viva.js, js/98-rodar-projeto.js, js/55-editor-projeto.js, js/65-github-projeto.js, js/50-economico.js, js/98-saldo-comum.js, js/91-pacotes.js, js/98-voz-conversa.js, js/98-voz-ais.js, js/98-sk-repo.js, js/98-repo-ais.js, js/45-conversa-celular.js, js/92-partes-juntar.js, js/98-terminal-chat.js, js/98-receitas-prontas.js, js/98-receitas-leitor.js, js/80-md-vivo.js, js/97-receitas-guardar.js, js/98-receitas.js, js/60-ferramentas-extras.js, js/90-montar-app.js, js/70-juridico-motor.js, js/85-modo-juridico.js, js/98-tela-compacta.js, js/75-kits-terminal.js, js/35-ais-tudo.js, js/98-terminal-claro.js (pelo APP).
Ele chamava estes endereços: https://api.anthropic.com/v1/messages, http://127.0.0.1:, https://corsproxy.io/?, https://api.anthropic.com/v1/models?limit=100, https://google.serper.dev/search. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 593 — `js/98-ai-studio.js` (era `client/public/ferramentas/cacabug/ferramentas/ai-studio/index.html`, 1956 linhas)

```text
Crie js/98-ai-studio.js. Ele faz: AI Studio PC — Título.
No app original ele tinha estas funções/partes: est, uid, isMobile, escapeHtml, copyText, activeConv, MODULE_Storage, pacote, idb, salvarIdb, lerIdb, marcarSalvo, save, carregarIdb, saveSoon, load, aplicar, normMemory.
Ele usa o que já foi criado em: js/98-segredos.js, js/98-pc-extras.js, js/98-pc-acoes.js, js/98-zip-indice.js, js/98-ponte-pai.js, js/98-baixar-seguro.js, js/98-previa-viva.js, js/98-rodar-projeto.js, js/98-editor-projeto.js, js/98-github-projeto.js, js/98-economico.js, js/98-saldo-comum.js, js/98-pacotes.js, js/98-voz-conversa.js, js/98-voz-ais.js, js/98-sk-repo.js, js/98-repo-ais.js, js/98-conversa-celular.js, js/98-partes-juntar.js, js/98-terminal-chat.js, js/98-receitas-prontas.js, js/98-receitas-leitor.js, js/98-md-vivo.js, js/98-receitas-guardar.js, js/98-receitas.js, js/98-ferramentas-extras.js, js/98-juridico-motor.js, js/98-modo-juridico.js, js/98-tela-compacta.js, js/98-kits-terminal.js, js/98-ais-tudo.js, js/98-terminal-claro.js (pelo APP).
Ele chamava estes endereços: https://api.anthropic.com/v1/messages, http://127.0.0.1:, https://corsproxy.io/?, https://api.anthropic.com/v1/models?limit=100, https://google.serper.dev/search. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 594 — `js/98-meu-chat.js` (era `client/public/ferramentas/cacabug/ferramentas/meu-chat/index.html`, 174 linhas)

```text
Crie js/98-meu-chat.js. Ele faz: Meu Chat.
Ele usa o que já foi criado em: js/98-base.js, js/98-banco.js, js/98-online.js, js/98-segredos.js, js/98-nuvem-embutida.js, js/98-nuvem-neon.js, js/98-nuvem.js, js/98-aovivo.js, js/98-entrada.js, js/98-ver-nuvem.js, js/98-provedores.js, js/98-memoria.js, js/98-contextos.js, js/98-guia.js, js/98-jeito.js, js/98-saldo-comum.js, js/98-gasto.js, js/98-limpo.js, js/98-voz-conversa.js, js/98-voz-conversa.js, js/98-arquivos.js, js/98-playground-replit.js, js/98-codigos.js, js/98-qr.js, js/98-pronto.js, js/98-testar.js, js/98-links.js, js/98-docs.js, js/98-ferramentas-lista.js, js/98-mesa.js, js/98-voz.js, js/98-internet.js, js/98-previa.js, js/98-texto.js, js/98-chat.js, js/98-cofre-arquivo.js, js/98-kits-terminal.js, js/98-kits.js, js/98-repo-terminal.js, js/98-guia-versoes.js, js/98-guia-maikon.js, js/98-config.js, js/98-cofre.js, js/98-reconhecer.js, js/98-backup.js, js/98-restaurar.js, js/98-ponte-lab.js, js/98-janela-pc.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 595 — `js/98-cacabug.js` (era `client/public/ferramentas/cacabug/index.html`, 129 linhas)

```text
Crie js/98-cacabug.js. Ele faz: Caça-Bug.
No app original ele tinha estas funções/partes: desligar, rol.
Ele usa o que já foi criado em: js/98-zip.js, js/98-projeto.js, js/98-cirurgiao.js, js/98-projeto-lab.js, js/98-analisador-universal.js, js/98-triagem.js, js/98-gerador-eas.js, js/98-raiox.js, js/98-desembrulhar.js, js/98-scanner-pro.js, js/98-analisador-corretor.js, js/98-corretor-auto.js, js/98-cirurgiao-juridico.js, js/98-dependencias.js, js/98-mapeador.js, js/98-dissecador.js, js/98-raiox-projetos.js, js/98-analisador-projeto.js, js/98-comparador-versoes.js, js/98-catalogador.js, js/98-raiox-zip.js, js/98-raiox-pacotes.js, js/98-leitor.js, js/98-dividir-juntar.js, js/98-procurar.js, js/98-preparador.js, js/98-pwa.js, js/98-oficina-v4.js, js/98-caca-sql.js, js/98-playground.js, js/98-chaves.js, js/98-banco-neon.js, js/98-leitor-backup.js, js/98-restaurador.js, js/98-markdown.js, js/98-imagem.js, js/98-tsx-para-html.js, js/98-monta-projeto.js, js/98-juntador-plus.js, js/98-sem-chiclete.js, js/98-destravar-html.js, js/98-limpa-projeto.js, js/98-raio-x-pasta.js, js/98-colecionador-receitas.js, js/98-mapa-rotas.js, js/98-um-por-um.js, js/98-leitor-md.js, js/98-ferramentas.js, js/98-relatorios.js, js/98-comparar.js, js/98-plano-core.js, js/98-expo-core.js, js/98-organizar-core.js, js/98-organizar.js, js/98-limpo.js, js/98-abrir-github.js, js/98-sk-repo.js, js/98-repo.js, js/98-ia.js, js/98-kits-embutidos.js, js/98-terminal.js, js/98-tema.js, js/98-janela-pc.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 596 — `js/98-calculadora-sentenca.js` (era `client/public/ferramentas/calculadora-sentenca.html`, 516 linhas)

```text
Crie js/98-calculadora-sentenca.js. Ele faz: Calculadora da Sentença — Memória de cálculo.
No app original ele tinha estas funções/partes: num, brl, pct, ymDe, ymMais, ymLista, ymBR, dataBR, mesesEntre, esc, lerTela, porNaTela, salvar, carregar, mostrarCaixas, codigoJuros, pintarDados, periodo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 597 — `js/98-colador.js` (era `client/public/ferramentas/colador.html`, 799 linhas)

```text
Crie js/98-colador.js. Ele faz: Colador de Links — 🔗 Colador de Links.
No app original ele tinha estas funções/partes: uid, ler, gravar, nomeLista, nomeDe, pintar, fixar, tirar, mover, recarregar, pintarJanela, iniciar, montar, salvar, daLista, contar, pintarListas, caixaDe.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 598 — `js/98-colecionador-receitas.js` (era `client/public/ferramentas/colecionador-receitas.html`, 242 linhas)

```text
Crie js/98-colecionador-receitas.js. Ele faz: Colecionador de Receitas — 📜 Colecionador de Receitas.
No app original ele tinha estas funções/partes: tipo, nomeDe, consertaJSON, deObjeto, deJSON, anda, deBlocos, ler, limpo, juntar, crc, esc, gravar, aviso, arqDe, trazer, pintar, escolhidas.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 599 — `js/98-colecionador.js` (era `client/public/ferramentas/colecionador.html`, 1674 linhas)

```text
Crie js/98-colecionador.js. Ele faz: Colecionador de Comandos.
No app original ele tinha estas funções/partes: req, QR8bitByte, QRBitBuffer, QRPolynomial, QRRSBlock, QRCode, esc, semAcento, uid, toast, ler, salvar, copiar, adivinhar, desenharFiltros, desenhar, cartao, lembrete.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 600 — `js/98-comparador.js` (era `client/public/ferramentas/comparador.html`, 391 linhas)

```text
Crie js/98-comparador.js. Ele faz: Comparador de Versões — ⚖️ Comparador de Versões.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 601 — `js/98-juntador.js` (era `client/public/ferramentas/juntador.html`, 439 linhas)

```text
Crie js/98-juntador.js. Ele faz: Juntador de Arquivos — 🧩 Juntador de Arquivos.
No app original ele tinha estas funções/partes: esc, uid, toast, ext, lang, isTexto, bytesFmt, linhas, decode, pareceBinario, b64, unb64, inflate, lerZip, CRC, crc32, escreverZip, textoDocx.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 602 — `js/98-backup-pc.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/backup-pc.html`, 282 linhas)

```text
Crie js/98-backup-pc.js. Ele faz: Backup para o HD.
No app original ele tinha estas funções/partes: humano, log, paresTodos, parGuardar, parApagar, permissao, pintarEscolhas, escolher, listar, lerRegistro, gravarRegistro, existeNoDestino, calcular, copiarUm, executar, olhar, mesmaPasta, pintarPares.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 603 — `js/98-banco-neon.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/banco-neon.html`, 581 linhas)

```text
Crie js/98-banco-neon.js. Ele faz: Banco de Dados (Neon) — 🗄 Banco de Dados (Neon) v27/11.
No app original ele tinha estas funções/partes: vazio, quando, txtHtml, colunas, parse, pareceComando, media, deTabelas, detectar, formatoMarkdown, mostrarModelo, traduzir, listar, grade, cel, nomeSeguro, ver, baixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 604 — `js/98-chat-leve.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/chat-leve.html`, 468 linhas)

```text
Crie js/98-chat-leve.js. Ele faz: Chat Leve — 💬 Chat Leve.
No app original ele tinha estas funções/partes: aviso, chaves, provAtual, status, todos, nova, salvarConv, arquivarConv, desenharProntos, cliqueChip, limpaFala, desenhar, balao, copiar, explicar, ollamaUrl, perguntarIA, enviar.
Ele chamava estes endereços: https://generativelanguage.googleapis.com/v1beta/models/, http://127.0.0.1:7790/ping, http://127.0.0.1:7790/falar, https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, https://api.github.com/repos/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 605 — `js/98-colador-links.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/colador-links.html`, 799 linhas)

```text
Crie js/98-colador-links.js. Ele faz: Colador de Links — 🔗 Colador de Links.
No app original ele tinha estas funções/partes: uid, ler, gravar, nomeLista, nomeDe, pintar, fixar, tirar, mover, recarregar, pintarJanela, iniciar, montar, salvar, daLista, contar, pintarListas, caixaDe.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 606 — `js/98-colecionador.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/colecionador.html`, 1674 linhas)

```text
Crie js/98-colecionador.js. Ele faz: Colecionador de Comandos.
No app original ele tinha estas funções/partes: req, QR8bitByte, QRBitBuffer, QRPolynomial, QRRSBlock, QRCode, esc, semAcento, uid, toast, ler, salvar, copiar, adivinhar, desenharFiltros, desenhar, cartao, lembrete.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 607 — `js/98-comparador.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/comparador.html`, 391 linhas)

```text
Crie js/98-comparador.js. Ele faz: Comparador de Versões — ⚖️ Comparador de Versões.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 608 — `js/98-desmontador-backup.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/desmontador-backup.html`, 636 linhas)

```text
Crie js/98-desmontador-backup.js. Ele faz: Restaurador Universal — ♻️ Restaurador Universal v21/11-A.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 609 — `js/98-desmontador-codigo.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/desmontador-codigo.html`, 358 linhas)

```text
Crie js/98-desmontador-codigo.js. Ele faz: Laboratório: mudar e desmontar — 🧪 Laboratório: mudar e desmontar.
No app original ele tinha estas funções/partes: esc, texto, frasesJS, pulaTexto, fecha, usaNome, analisar, abrirArquivos, pintarLista, cam, escolherCodigo, renderVista, guardarPasso, mudou, elAtual, lerValores, elDoCaminho, descreve.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 610 — `js/98-estudio-historias.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/estudio-historias/index.html`, 224 linhas)

```text
Crie js/98-estudio-historias.js. Ele faz: Estúdio de Histórias.
Ele usa o que já foi criado em: js/98-base.js, js/98-ia.js, js/98-caso.js, js/98-roteiro.js, js/98-som.js, js/98-voz-ia.js, js/98-voz-clonada.js, js/98-voz.js, js/98-musica.js, js/98-imagens-ia.js, js/98-imagens.js, js/98-video.js, js/98-config.js, js/98-arrumar.js, js/98-inicio.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 611 — `js/98-faxina-projetos.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/faxina-projetos.html`, 185 linhas)

```text
Crie js/98-faxina-projetos.js. Ele faz: Faxina de Projetos — 🧹 Faxina de Projetos.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 612 — `js/98-arrumador.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/arrumador.html`, 406 linhas)

```text
Crie js/98-arrumador.js. Ele faz: Arrumador de Backups — 🗃 Arrumador de Backups.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 613 — `js/98-colador.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/colador.html`, 799 linhas)

```text
Crie js/98-colador.js. Ele faz: Colador de Links — 🔗 Colador de Links.
No app original ele tinha estas funções/partes: uid, ler, gravar, nomeLista, nomeDe, pintar, fixar, tirar, mover, recarregar, pintarJanela, iniciar, montar, salvar, daLista, contar, pintarListas, caixaDe.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 614 — `js/98-dissecador.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/dissecador.html`, 320 linhas)

```text
Crie js/98-dissecador.js. Ele faz: 🔬 Dissecador de Código — 🔬 Dissecador de Código.
No app original ele tinha estas funções/partes: aviso, baixar, tamanho, tipoDe, quemConversa, topoJ, abrirArquivo, abrirZip, carregar, gerarIndice, palavra, rastrear, dissecar, analisar, pintar, irPara, cabecalho, copiar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 615 — `js/98-dividir-juntar.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/dividir-juntar.html`, 201 linhas)

```text
Crie js/98-dividir-juntar.js. Ele faz: ✂️ Dividir e Juntar — ✂️ Dividir e 🧩 Juntar.
No app original ele tinha estas funções/partes: baixar, log, ext, b64, norm, lerProjeto, juntar, achar, dataUri, cssDentro, dividir, num.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 616 — `js/98-faxina.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/faxina.html`, 472 linhas)

```text
Crie js/98-faxina.js. Ele faz: 🧹 Faxina de Repetidos — 🧹 Faxina de Repetidos.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 617 — `js/98-iara-suite.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/iara-suite.html`, 1538 linhas)

```text
Crie js/98-iara-suite.js. Ele faz: Iara Suite — Code Editor · APK Builder · Site Extractor — Olá, Mundo!.
No app original ele tinha estas funções/partes: qsa, lsSet, switchTab, detectProvider, getActiveSlot, updateAIStatus, openKeyModal, closeKeyModal, renderSlots, autoDetectSlot, toggleSlotActive, saveSlots, callAI, initEditor, renderFileList, fileIcon, openFile, onCodeChange.
O original usava as bibliotecas @capacitor/cli, electron, path, react-native, react-native-webview: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: https://api.anthropic.com/v1/messages, https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 618 — `js/98-juntador.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/juntador.html`, 439 linhas)

```text
Crie js/98-juntador.js. Ele faz: Juntador de Arquivos — 🧩 Juntador de Arquivos.
No app original ele tinha estas funções/partes: esc, uid, toast, ext, lang, isTexto, bytesFmt, linhas, decode, pareceBinario, b64, unb64, inflate, lerZip, CRC, crc32, escreverZip, textoDocx.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 619 — `js/98-laboratorio2.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/laboratorio2/index.html`, 4114 linhas)

```text
Crie js/98-laboratorio2.js. Ele faz: 🔬 Laboratório 2 — 🔬 Laboratório 2.
Ele usa o que já foi criado em: js/98-casca.js, js/98-importar.js, js/98-dependencias.js, js/98-analisar.js, js/98-05a-markdown.js, js/98-plano.js, js/98-scripts.js, js/98-06b-scripts-fim.js, js/98-07a-busca-npm.js, js/98-terminal.js, js/98-exportar.js, js/98-integracao.js, js/98-celular.js, js/98-lab-base.js, js/98-lab-mapa.js, js/98-lab-previa.js, js/98-lab-pesquisa.js, js/98-15a-tar.js, js/98-lab-comparar.js, js/98-lab-ferramentas.js, js/98-lab-termux.js, js/98-lab-desmontar.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 620 — `js/98-mapeador.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/mapeador.html`, 412 linhas)

```text
Crie js/98-mapeador.js. Ele faz: 🗺 Mapeador de Projeto.
No app original ele tinha estas funções/partes: redimensionar, norm, dorme, abrir, lerAliases, tem, importsDe, ehLocal, resolver, classe, icone, cor, selo, montar, arrumar, aplicarFiltro, listar, chipLista.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 621 — `js/98-meu-projeto.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/meu-projeto.html`, 252 linhas)

```text
Crie js/98-meu-projeto.js. Ele faz: 🚀 Meu Projeto — 🚀 Meu Projeto.
No app original ele tinha estas funções/partes: aviso, baixar, copiar, abrirDB, todos, gravar, tirar, MODELO, proj, lembrar, ehBin, iniciar, pintarProjetos, importar, addBin, pintarArvore, pintarEditor, salvar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 622 — `js/98-montador.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/montador.html`, 954 linhas)

```text
Crie js/98-montador.js. Ele faz: Montador Universal — 🧩 Montador Universal.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 623 — `js/98-numerador.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/numerador.html`, 243 linhas)

```text
Crie js/98-numerador.js. Ele faz: Numerador de Códigos — 🔢 Numerador de Códigos.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 624 — `js/98-picotador.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/picotador.html`, 460 linhas)

```text
Crie js/98-picotador.js. Ele faz: Picotador de Memória e Backup — ✂️ Picotador de Memória e Backup.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 625 — `js/98-preparador.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/preparador.html`, 835 linhas)

```text
Crie js/98-preparador.js. Ele faz: Preparador Universal — 🧰 Preparador Universal.
O original usava as bibliotecas electron, path, fs, http: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 626 — `js/98-projeto-lab.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/projeto-lab.html`, 2008 linhas)

```text
Crie js/98-projeto-lab.js. Ele faz: Projeto Lab.
No app original ele tinha estas funções/partes: esc, tick, fmtSize, fmtDate, normPath, dirname, basename, extOf, joinPath, hex, inflate, mask, lineFinder, parseLenientJSON, langOf, sniff, zipEntries, parsePax.
Ele chamava estes endereços: https://api.anthropic.com/v1/messages, https://api.anthropic.com/v1/models?limit=100. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 627 — `js/98-replicador.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/ferramentas/replicador.html`, 807 linhas)

```text
Crie js/98-replicador.js. Ele faz: Replicador de Projeto.
No app original ele tinha estas funções/partes: goTab, toggleFilePanel, loadZip, processZip, root, renderFileList, filterFiles, openFile, copyViewer, downloadViewer, sendFileToAI, renderAnalysis, buildPkgJson, buildCommands, buildTree, print, refreshModels, saveKey.
Ele chamava estes endereços: https://registry.npmjs.org/${encodeURIComponent(pkg)}/latest, ${bases[provider]}/chat/completions. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 628 — `js/98-laboratorio-projetos.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio-projetos/index.html`, 136 linhas)

```text
Crie js/98-laboratorio-projetos.js. Ele faz: Laboratório — 🔬 Laboratório.
Ele usa o que já foi criado em: js/98-base.js, js/98-banco.js, js/98-importar.js, js/98-analise.js, js/98-plano.js, js/98-comparar.js, js/98-ferramentas.js, js/98-ia.js, js/98-memoria.js, js/98-terminal.js, js/98-lab-ponte.js, js/98-lab-base.js, js/98-lab-mapa.js, js/98-lab-previa.js, js/98-lab-desmontar.js, js/98-fatiador.js, js/98-recuperar.js, js/98-brincar.js, js/98-combinar.js, js/98-98w-desembrulhar.js, js/98-98x-raiox.js, js/98-98x2-raiox-mais.js, js/98-98y-grupos.js, js/98-98z-navegar.js, js/98-96e-editar.js, js/98-96f-ponte-studio.js, js/98-sk-repo.js, js/98-96g-repo.js, js/98-tema.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 629 — `js/98-laboratorio.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/laboratorio.html`, 825 linhas)

```text
Crie js/98-laboratorio.js. Ele faz: Laboratório HTML — Advocacia Previdenciária.
No app original ele tinha estas funções/partes: separar, ler, cssDosAjustes, regra, completo, guardar, caminho, limpo, info, marcar, pagina, quemE, hex, transparente, num, montar, carregar, enviar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 630 — `js/98-meu-caminho.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/meu-caminho.html`, 474 linhas)

```text
Crie js/98-meu-caminho.js. Ele faz: Meu Caminho.
No app original ele tinha estas funções/partes: pintar, reg, qualProv, cfg, jeito, promptDe, modelo, explicar, perguntar, lista, status, chaveDigitada, naoReconheci, texto, pedido, ics, fim, item.
Ele chamava estes endereços: https://generativelanguage.googleapis.com/v1beta/models?key=, https://api.groq.com/openai/v1/models, https://openrouter.ai/api/v1/models, https://generativelanguage.googleapis.com/v1beta/models/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 631 — `js/98-monta-projeto.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/monta-projeto.html`, 343 linhas)

```text
Crie js/98-monta-projeto.js. Ele faz: Monta Projeto — 🧩 Monta Projeto.
No app original ele tinha estas funções/partes: esc, limpa, ehTexto, por, extrair, atual, pintar, mover, renomear, principal, resolver, refsDe, relatorio, b64, dataUrl, embutir, abrirPagina, juntar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 632 — `js/98-montador-universal.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/montador-universal.html`, 1013 linhas)

```text
Crie js/98-montador-universal.js. Ele faz: Montador Universal — 🧩 Montador Universal.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 633 — `js/98-navegador-sk.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/navegador-sk/index.html`, 72 linhas)

```text
Crie js/98-navegador-sk.js. Ele faz: Navegador SK.
Ele usa o que já foi criado em: js/98-base.js, js/98-busca.js, js/98-traducao.js, js/98-leitura.js, js/98-pagina.js, js/98-guardar.js, js/98-inicio.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 634 — `js/98-organizador-codigos.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/organizador-codigos.html`, 257 linhas)

```text
Crie js/98-organizador-codigos.js. Ele faz: Organizador de Códigos — 🗂 Organizador de Códigos.
No app original ele tinha estas funções/partes: fmtB, esc, u16, bytes, indice, dadosDe, texto, tipoDe, tituloDe, funcoesDe, fnv, assinatura, parecido, adicionar, lerZip, analisar, raiz, pintar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 635 — `js/98-raio-x-zip.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/raio-x-zip.html`, 203 linhas)

```text
Crie js/98-raio-x-zip.js. Ele faz: Raio-X de ZIP — 🩻 Raio-X de ZIP.
No app original ele tinha estas funções/partes: fmtB, u16, bytes, indice, nome, dadosDe, tampar, CRC, crc32, zipar, raioX, status, visitar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 636 — `js/98-testador-apis.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/testador-apis.html`, 226 linhas)

```text
Crie js/98-testador-apis.js. Ele faz: Testador de APIs — 🧪 Testador de APIs.
No app original ele tinha estas funções/partes: aviso, carregarJSZip, lerZip, linhaDe, analisar, add, uniq, casa, problemas, desenharResumo, linhaRota, desenharLista, preencherParams, reception, abrirCaixa, pedirCaixa, classificar, testar.
Ele chamava estes endereços: https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, http://127.0.0.1:11434/api/tags. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 637 — `js/98-testar-ia.js` (era `client/public/ferramentas/laboratorio-sk/ferramentas/testar-ia.html`, 451 linhas)

```text
Crie js/98-testar-ia.js. Ele faz: Testar IA — 🧪 Testar IA.
No app original ele tinha estas funções/partes: anotar, lerT, gravarT, lerO, gravarO, novoId, agora, json, erro, chaves, provedorDaChave, chave, mascarar, montarPedido, escolherIA, falarComIA, respostaSSE, mandar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 638 — `js/98-laboratorio-sk.js` (era `client/public/ferramentas/laboratorio-sk/index.html`, 64 linhas)

```text
Crie js/98-laboratorio-sk.js. Ele faz: Laboratório SK — 🔬 Laboratório SK.
No app original ele tinha estas funções/partes: semEsticar, esc, pintar, abrir, fechar, avisoM, injetar, nota.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 639 — `js/98-laboratorio.js` (era `client/public/ferramentas/laboratorio.html`, 825 linhas)

```text
Crie js/98-laboratorio.js. Ele faz: Laboratório HTML — Advocacia Previdenciária.
No app original ele tinha estas funções/partes: separar, ler, cssDosAjustes, regra, completo, guardar, caminho, limpo, info, marcar, pagina, quemE, hex, transparente, num, montar, carregar, enviar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 640 — `js/98-meu-chat.js` (era `client/public/ferramentas/meu-chat/index.html`, 175 linhas)

```text
Crie js/98-meu-chat.js. Ele faz: Meu Chat.
Ele usa o que já foi criado em: js/98-base.js, js/98-banco.js, js/98-online.js, js/98-segredos.js, js/98-nuvem-embutida.js, js/98-nuvem-neon.js, js/98-nuvem.js, js/98-aovivo.js, js/98-entrada.js, js/98-ver-nuvem.js, js/98-provedores.js, js/98-memoria.js, js/98-contextos.js, js/98-guia.js, js/98-jeito.js, js/98-saldo-comum.js, js/98-gasto.js, js/98-limpo.js, js/98-voz-conversa.js, js/98-voz-conversa.js, js/98-arquivos.js, js/98-playground-replit.js, js/98-codigos.js, js/98-qr.js, js/98-pronto.js, js/98-testar.js, js/98-links.js, js/98-docs.js, js/98-ferramentas-lista.js, js/98-mesa.js, js/98-voz.js, js/98-internet.js, js/98-previa.js, js/98-texto.js, js/98-chat.js, js/98-cofre-arquivo.js, js/98-kits-terminal.js, js/98-kits.js, js/98-ver-arquivo.js, js/98-repo-terminal.js, js/98-guia-versoes.js, js/98-guia-maikon.js, js/98-config.js, js/98-cofre.js, js/98-reconhecer.js, js/98-backup.js, js/98-restaurar.js, js/98-ponte-lab.js, js/98-janela-pc.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 641 — `js/98-banco-neon.js` (era `client/public/ferramentas/mini-juridico/ferramentas/banco-neon.html`, 581 linhas)

```text
Crie js/98-banco-neon.js. Ele faz: Banco de Dados (Neon) — 🗄 Banco de Dados (Neon) v27/11.
No app original ele tinha estas funções/partes: vazio, quando, txtHtml, colunas, parse, pareceComando, media, deTabelas, detectar, formatoMarkdown, mostrarModelo, traduzir, listar, grade, cel, nomeSeguro, ver, baixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 642 — `js/98-calculadora-sentenca.js` (era `client/public/ferramentas/mini-juridico/ferramentas/calculadora-sentenca.html`, 1410 linhas)

```text
Crie js/98-calculadora-sentenca.js. Ele faz: Calculadora de Sentença — Modelo Geral (v25/11-A) — Auditoria Financeira — Calculadora de Sentença · Geral v25/11-A.
No app original ele tinha estas funções/partes: setClock, log, avisar, fmtBRL, fmtPct, fmtFator, toNum, parseDateBR, dateToYM, listMonths, ymToLabel, mesNome, numU, anoU, lerTabelaMeses, lerColunasPorMes, tipoTabela, buscarSerie.
Ele chamava estes endereços: https://api.bcb.gov.br/dados/serie/bcdata.sgs., /api/tjmg/fatores?startYear=. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 643 — `js/98-colador.js` (era `client/public/ferramentas/mini-juridico/ferramentas/colador.html`, 799 linhas)

```text
Crie js/98-colador.js. Ele faz: Colador de Links — 🔗 Colador de Links.
No app original ele tinha estas funções/partes: uid, ler, gravar, nomeLista, nomeDe, pintar, fixar, tirar, mover, recarregar, pintarJanela, iniciar, montar, salvar, daLista, contar, pintarListas, caixaDe.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 644 — `js/98-comunicacoes.js` (era `client/public/ferramentas/mini-juridico/ferramentas/comunicacoes.html`, 366 linhas)

```text
Crie js/98-comunicacoes.js. Ele faz: Comunicações Processuais — ⚖️ Comunicações Processuais.
No app original ele tinha estas funções/partes: esc, PAI, carregarDados, iso, periodo, limpar, fData, parse, paraData, sessao, soDig, lerClientes, cols, contaCli, clienteDo, aviso, blocoRobo, chave.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 645 — `js/98-conversor-indices.js` (era `client/public/ferramentas/mini-juridico/ferramentas/conversor-indices.html`, 295 linhas)

```text
Crie js/98-conversor-indices.js. Ele faz: Conversor de Índices — Conversor de índices.
No app original ele tinha estas funções/partes: num, ano, mesDe, chave, fmtMes, ler, pos, lerColunasPorMes, proxMes, tipoAuto, converter, saida, grafico, calcular, render, copiar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 646 — `js/98-datajud.js` (era `client/public/ferramentas/mini-juridico/ferramentas/datajud.html`, 168 linhas)

```text
Crie js/98-datajud.js. Ele faz: Processos e Jurisprudência (CNJ) — Processos e jurisprudência.
No app original ele tinha estas funções/partes: esc, ler, gravar, mascara, tribunal, chamar, dataBR, render, ultimaMov, paraBanco, consultar, lista.
Ele chamava estes endereços: https://api-publica.datajud.cnj.jus.br/api_publica_. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 647 — `js/98-estudio-historias.js` (era `client/public/ferramentas/mini-juridico/ferramentas/estudio-historias/index.html`, 224 linhas)

```text
Crie js/98-estudio-historias.js. Ele faz: Estúdio de Histórias.
Ele usa o que já foi criado em: js/98-base.js, js/98-ia.js, js/98-caso.js, js/98-roteiro.js, js/98-som.js, js/98-voz-ia.js, js/98-voz-clonada.js, js/98-voz.js, js/98-musica.js, js/98-imagens-ia.js, js/98-imagens.js, js/98-video.js, js/98-config.js, js/98-arrumar.js, js/98-inicio.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 648 — `js/98-extrator-juridico.js` (era `client/public/ferramentas/mini-juridico/ferramentas/extrator-juridico.html`, 1071 linhas)

```text
Crie js/98-extrator-juridico.js. Ele faz: Extrator Jurídico — Maikon Caldeira OAB/MG 183712.
No app original ele tinha estas funções/partes: qsa, esc, copyText, dlBlob, toast, loadKeyFromStorage, detectKeyProvider, detectProvider, saveKey, updateKeyHint, iaJuridico, usarJur, callAI, toggleAI, clearAI, openKeyModal, closeKeyModal, addMsg.
Ele chamava estes endereços: https://api.anthropic.com/v1/messages, https://generativelanguage.googleapis.com/v1beta/models/${model||, ${base}/chat/completions. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 649 — `js/98-extrator-regras.js` (era `client/public/ferramentas/mini-juridico/ferramentas/extrator-regras.html`, 207 linhas)

```text
Crie js/98-extrator-regras.js. Ele faz: Extrator de Regras — 🧩 Extrator de Regras.
No app original ele tinha estas funções/partes: nota, tipoSugerido, deCodigo, deJSON, anda, deTexto, ehTitulo, deDocx, lerUm, processar, visiveis, pintar, pega, resumir, levar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 650 — `js/98-extrator.js` (era `client/public/ferramentas/mini-juridico/ferramentas/extrator.html`, 267 linhas)

```text
Crie js/98-extrator.js. Ele faz: Extrator de Sites — 🛠️ Extrator de Sites.
No app original ele tinha estas funções/partes: esc, LEITOR, hist, salvarHist, renderHist, status, buscar, absoluto, analisar, addRec, extrair, realce, conteudoAba, mostrar, copiar, baixar, nomeBase, CRC.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 651 — `js/98-gerenciador-chaves.js` (era `client/public/ferramentas/mini-juridico/ferramentas/gerenciador-chaves.html`, 200 linhas)

```text
Crie js/98-gerenciador-chaves.js. Ele faz: Gerenciador de Chaves — 🔑 Gerenciador de Chaves 27/11.
No app original ele tinha estas funções/partes: aviso, b64, de64, chaveDe, ler, gravar, abrir, inicio, esconder, nomeTipo, pintar, limpar, buscar, testar, hoje, baixar.
Ele chamava estes endereços: http://127.0.0.1:, https://corsproxy.io/?. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 652 — `js/98-leitor-md.js` (era `client/public/ferramentas/mini-juridico/ferramentas/leitor-md.html`, 54 linhas)

```text
Crie js/98-leitor-md.js. Ele faz: Leitor MD.
No app original ele tinha estas funções/partes: ESC, mdHtml, inl, fechar, mostrar, juntar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 653 — `js/98-limpador.js` (era `client/public/ferramentas/mini-juridico/ferramentas/limpador.html`, 978 linhas)

```text
Crie js/98-limpador.js. Ele faz: Limpador de Processos — Limpador de Processos.
No app original ele tinha estas funções/partes: esc, fmt, linhasDaPagina, lerPdf, lerTxt, progresso, adicionar, regrasAtivas, minhasRegras, normLinha, acharRepetidas, nivelLinha, nucleo, desembolar, limparPagina, indexarPecas, montarPecas, textoIndice.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 654 — `js/98-montador-padroes.js` (era `client/public/ferramentas/mini-juridico/ferramentas/montador-padroes.html`, 238 linhas)

```text
Crie js/98-montador-padroes.js. Ele faz: Montador de Padrões — 🧩 Montador de Padrões.
No app original ele tinha estas funções/partes: esc, tipo, pedacos, forma, semTexto, analisar, sugerir, escolher, pintarCols, normal, linhasDoPadrao, montar, fmt, num, saida, modelos, gravarModelos, pintarModelos.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 655 — `js/98-montador.js` (era `client/public/ferramentas/mini-juridico/ferramentas/montador.html`, 1013 linhas)

```text
Crie js/98-montador.js. Ele faz: Montador Universal — 🧩 Montador Universal.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 656 — `js/98-navegador-sk.js` (era `client/public/ferramentas/mini-juridico/ferramentas/navegador-sk/index.html`, 72 linhas)

```text
Crie js/98-navegador-sk.js. Ele faz: Navegador SK.
Ele usa o que já foi criado em: js/98-base.js, js/98-busca.js, js/98-traducao.js, js/98-leitura.js, js/98-pagina.js, js/98-guardar.js, js/98-inicio.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 657 — `js/98-perito.js` (era `client/public/ferramentas/mini-juridico/ferramentas/perito.html`, 1144 linhas)

```text
Crie js/98-perito.js. Ele faz: Perito de Metadados — Perito de Metadados.
No app original ele tinha estas funções/partes: EMBUTIDO, esc, latin1, deLatin1, juntar, utf8, decTexto, tamanhoTxt, sha256js, sha256, inflar, inflarZlib, mkData, dataPdf, dataExif, dataIso, difTxt, num.
Ele chamava estes endereços: https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&q=. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 658 — `js/98-testar-ia.js` (era `client/public/ferramentas/mini-juridico/ferramentas/testar-ia.html`, 120 linhas)

```text
Crie js/98-testar-ia.js. Ele faz: Testar chave de IA — 🔌 Testar chave de IA.
No app original ele tinha estas funções/partes: prov, pintarProv, passo, motivo, chamar.
Ele chamava estes endereços: /proxy/ia, https://corsproxy.io/?. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 659 — `js/98-token-pdpj.js` (era `client/public/ferramentas/mini-juridico/ferramentas/token-pdpj.html`, 206 linhas)

```text
Crie js/98-token-pdpj.js. Ele faz: Consulta PDPJ — chave PEM e token — 🔐 Consulta PDPJ — chave PEM.
No app original ele tinha estas funções/partes: ler, gravar, noPC, formatarPem, derLen, der, pkcs1para8, bytesDaChave, hasAlgOid, b64u, txt64, chave, gerarToken, copiar, pintarAba, endereco, buscar.
Ele chamava estes endereços: /proxy/pdpj. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 660 — `js/98-transcrever.js` (era `client/public/ferramentas/mini-juridico/ferramentas/transcrever.html`, 197 linhas)

```text
Crie js/98-transcrever.js. Ele faz: Transcrever Áudio — 🎙 Transcrever Áudio.
No app original ele tinha estas funções/partes: chavesDoApp, lerLocal, gravarLocal, chave, pintarChave, tamanho, relogio, sha256, duracao, tipoDe, pintar, transcrever, groq, gemini, texto, baixar.
Ele chamava estes endereços: https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 661 — `js/98-um-por-um.js` (era `client/public/ferramentas/mini-juridico/ferramentas/um-por-um.html`, 923 linhas)

```text
Crie js/98-um-por-um.js. Ele faz: SK Um por Um.
No app original ele tinha estas funções/partes: abrir, lerZip, importar, ghTok, b64txt, importarRepo, pega, ligarGH, grupo, desenhar, dir, juntarCaminho, achar, resolver, aliasesDe, calcular, fatiar, cfg.
O original usava as bibliotecas react, react-dom: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: https://raw.githubusercontent.com/, /api/..., /proxy/ia, dados/x.json, /pc/verificar, http://127.0.0.1:, /pc/preparar-exe. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 662 — `js/98-mini-juridico.js` (era `client/public/ferramentas/mini-juridico/index.html`, 112 linhas)

```text
Crie js/98-mini-juridico.js. Ele faz: SK Jurídico HTML.
Ele usa o que já foi criado em: js/98-tema.js, js/98-ia.js, js/98-segredos.js, js/98-nuvem-embutida.js, js/98-nuvem-neon.js, js/98-conta-neon-embutida.js, js/98-conta-neon.js, js/98-reconhecer.js, js/98-online.js, js/98-nuvem.js, js/98-entrada.js, js/98-banco.js, js/98-saldo-comum.js, js/98-saldo.js, js/98-voz.js, js/98-internet.js, js/98-drive.js, js/98-importar.js, js/98-texto.js, js/98-regras.js, js/98-motor.js, js/98-processar.js, js/98-editor.js, js/98-docx.js, js/98-conversa.js, js/98-voz-conversa.js, js/98-clientes.js, js/98-bd.js, js/98-documentos.js, js/98-github.js, js/98-biblioteca.js, js/98-restaurar.js, js/98-previa-viva.js, js/98-playground-replit.js, js/98-codigos.js, js/98-ferramentas.js, js/98-config.js, js/98-receitas-prontas.js, js/98-receitas-leitor.js, js/98-receitas-guardar.js, js/98-terminal-pc.js, js/98-processar-abas.js, js/98-sk-backup.js, js/98-janela-pc.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 663 — `js/98-banco-neon.js` (era `client/public/ferramentas/mini-sk/ferramentas/banco-neon.html`, 582 linhas)

```text
Crie js/98-banco-neon.js. Ele faz: Banco de Dados (Neon) — 🗄 Banco de Dados (Neon) v27/11.
No app original ele tinha estas funções/partes: vazio, quando, txtHtml, colunas, parse, pareceComando, media, deTabelas, detectar, formatoMarkdown, mostrarModelo, traduzir, listar, grade, cel, nomeSeguro, ver, baixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 664 — `js/98-analisador-v2.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/analisador-v2.html`, 1483 linhas)

```text
Crie js/98-analisador-v2.js. Ele faz: Analisador Local de Projetos — V2 — Analisador Local de Projetos — V2.
No app original ele tinha estas funções/partes: extension, normalize, setStatus, formatBytes, importFiles, renderFileList, openFile, updateEditorInfo, scheduleSave, saveProject, restoreProject, pasteCode, newFile, downloadCurrent, downloadBlob, createElement, heading, card.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 665 — `js/98-analisador.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/analisador.html`, 1022 linhas)

```text
Crie js/98-analisador.js. Ele faz: Analisador de Projetos — 🔍 Analisador.
No app original ele tinha estas funções/partes: setupEventListeners, mudarPagina, carregarPagina, renderUpload, renderAnalise, renderPreview, renderEstrutura, renderExportar, analisarProjeto, gerarEstrutura, visualizar, remover, copiarEstrutura, exportarZip, exportarJSON, abrirModalNomeProjeto, confirmarNomeProjeto, abrirModal.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 666 — `js/98-caca-sql.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/caca-sql.html`, 338 linhas)

```text
Crie js/98-caca-sql.js. Ele faz: 🔍 Caça Esquema SQL — 🔍 Caça Esquema SQL.
No app original ele tinha estas funções/partes: processarZip, criarBloco, copiar, escapar, escaparHTML, mostrarStatus.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 667 — `js/98-cofre-config.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/cofre-config.html`, 637 linhas)

```text
Crie js/98-cofre-config.js. Ele faz: ⚖️ Cofre de Configurações — 🔐 Cofre de Configurações.
No app original ele tinha estas funções/partes: init, salvar, render, renderTabs, renderItems, renderStats, setAba, salvarAba, deletarAba, openModal, closeModal, preencherSelectAbas, salvarItem, editarItem, deletarItem, toggleOcultar, copiarValor, copiarExport.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 668 — `js/98-colecionador-codigo.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/colecionador-codigo.html`, 589 linhas)

```text
Crie js/98-colecionador-codigo.js. Ele faz: Colecionador de Código — 📦 Colecionador de Código.
No app original ele tinha estas funções/partes: adicionarArquivos, renderLista, remover, setModo, setP, lerArquivo, analisar, gerarCompleto, gerarRapido, gerarFuncoes, gerarMapa, extrairFuncoes, extrairEventos, extrairAPIs, extrairVariaveis, extrairSeletores, tentarDescreverFuncao, copiar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 669 — `js/98-comandos-termux.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/comandos-termux.html`, 308 linhas)

```text
Crie js/98-comandos-termux.js. Ele faz: 📦 Banco de Comandos Termux — 📦 Banco de Comandos Termux.
No app original ele tinha estas funções/partes: copiar, filtrar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 670 — `js/98-conversor-imagem.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/conversor-imagem.html`, 477 linhas)

```text
Crie js/98-conversor-imagem.js. Ele faz: Conversor de Imagem Econômico — 🖼️ Conversor de Imagem Econômico.
No app original ele tinha estas funções/partes: carregarImagem, setModo, processar, fazerOCR, fazerComprimir, setProgresso, copiarTexto, baixarImagem, limpar, formatBytes.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 671 — `js/98-desmontador-backup.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/desmontador-backup.html`, 627 linhas)

```text
Crie js/98-desmontador-backup.js. Ele faz: Restaurador Universal — ♻️ Restaurador Universal v21/11-A.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 672 — `js/98-destravar-html.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/destravar-html.html`, 195 linhas)

```text
Crie js/98-destravar-html.js. Ele faz: 🔓 Destravar HTML — 🔓 Destravar HTML.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 673 — `js/98-detector-api.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/detector-api.html`, 660 linhas)

```text
Crie js/98-detector-api.js. Ele faz: Detector e Corretor de API — 🔍 Detector de Problemas de API.
No app original ele tinha estas funções/partes: analisarCodigo, mostrarResultados, corrigirUm, corrigirTudo, copiarResultado, analisarNovamente, limparTudo, escapeRegex, escapeHtml.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 674 — `js/98-divisor-html.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/divisor-html.html`, 719 linhas)

```text
Crie js/98-divisor-html.js. Ele faz: Divisor de HTML — ✂️ Divisor de HTML Gigante.
No app original ele tinha estas funções/partes: estimarPartes, setModo, setProgresso, dividir, dividirAuto, dividirSoCSS, dividirSoJS, dividirSecoes, dividirLinhas, dividirHTMLporSecoes, gerarIndex, mostrarResultado, verPreview, baixarUma, baixarTodas, baixarZip, gerarCabecalho, getIconeTipo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 675 — `js/98-juntador-plus.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/juntador-plus.html`, 337 linhas)

```text
Crie js/98-juntador-plus.js. Ele faz: Juntador de Projetos — Plus — 🔧 Juntador de Projetos — Plus.
No app original ele tinha estas funções/partes: esc, fmt, ICO, por, adicionar, render, log, pega, resolver, acha, b64, rola, opcoesCor, corrigir, semChiclete, diagnosticar, embutirPagina, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 676 — `js/98-juntador.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/juntador.html`, 458 linhas)

```text
Crie js/98-juntador.js. Ele faz: Juntador de Projetos HTML — 🔧 Juntador de Projetos HTML.
No app original ele tinha estas funções/partes: adicionarArquivos, renderLista, remover, getIcone, getTipo, lerArquivo, addLog, juntar, baixar, copiarCodigo, limparTudo, formatBytes.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 677 — `js/98-leitor-universal.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/leitor-universal.html`, 1265 linhas)

```text
Crie js/98-leitor-universal.js. Ele faz: 📂 Leitor Universal de Arquivos — Leitor Universal de Arquivos.
No app original ele tinha estas funções/partes: processFile, detectFormat, renderAll, renderAIStudio, renderMsg, renderChatGPT, renderMessages, renderGenericJSON, renderText, renderRaw, showTab, toggleConv, resetApp, esc, escJS, fmtDate, formatBytes, infoBox.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 678 — `js/98-monica-guia.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/monica-guia.html`, 346 linhas)

```text
Crie js/98-monica-guia.js. Ele faz: API Monica — Guia Visual — 🤖 API Monica — Guia Visual.
No app original ele tinha estas funções/partes: renderModelos, selecionarModelo, filtrar, atualizarSelectCalc, calcular, fmt, fmtBRL.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 679 — `js/98-monica-passo.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/monica-passo.html`, 694 linhas)

```text
Crie js/98-monica-passo.js. Ele faz: Guia Monica API - Passo a Passo — 🔑 Guia Monica API.
No app original ele tinha estas funções/partes: trocarAba.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 680 — `js/98-monta-projeto.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/monta-projeto.html`, 343 linhas)

```text
Crie js/98-monta-projeto.js. Ele faz: Monta Projeto — 🧩 Monta Projeto.
No app original ele tinha estas funções/partes: esc, limpa, ehTexto, por, extrair, atual, pintar, mover, renomear, principal, resolver, refsDe, relatorio, b64, dataUrl, embutir, abrirPagina, juntar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 681 — `js/98-montador-modulos.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/montador-modulos.html`, 638 linhas)

```text
Crie js/98-montador-modulos.js. Ele faz: 🧩 Montador de Módulos — PWA Jurídico — 🧩 Montador de Módulos PWA JURÍDICO — MAIKON CALDEIRA.
No app original ele tinha estas funções/partes: getModules, setModules, getSelected, setSelected, showSection, showToast, saveModule, clearForm, renderModules, filterModules, deleteModule, copyModule, viewModule, editModule, renderBuildChecklist, toggleSelect, selectAll, deselectAll.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 682 — `js/98-oficina-processo.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/oficina-processo.html`, 500 linhas)

```text
Crie js/98-oficina-processo.js. Ele faz: Oficina SK — 📂 ' + e(titulo(r, nome)) + '.
No app original ele tinha estas funções/partes: lerPdf, lerDocx, dataBr, escRe, trecho, organizar, limpar, titulo, paraIA, textoLimpo, paginaHtml, filtros, pintar, escolhidos, aplicar, escolher, abrir_pasta, garantir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 683 — `js/98-procurar-substituir.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/procurar-substituir.html`, 711 linhas)

```text
Crie js/98-procurar-substituir.js. Ele faz: Procurar e Substituir — 🔍 Procurar e Substituir.
No app original ele tinha estas funções/partes: trocarAba, preencherAtalho, contarOcorrencias, fazerSubstituicao, copiarResultado, copiarMulti, usarComoEntrada, limparTudo, adicionarPar, removerPar, fazerMultiplo, limparMultiplo, atualizarHistorico, limparHistorico, escapeRegex.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 684 — `js/98-raio-x-pasta.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/raio-x-pasta.html`, 238 linhas)

```text
Crie js/98-raio-x-pasta.js. Ele faz: Raio-X da Pasta — 🗂 Raio-X da Pasta.
No app original ele tinha estas funções/partes: esc, fmt, pausa, indiceZip, u64, bytesDe, SUSPEITO, montar, somar, linhaArq, pintar, baixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 685 — `js/98-receitas-prontas.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/receitas-prontas.html`, 34 linhas)

```text
Crie js/98-receitas-prontas.js. Ele faz: Receitas Prontas — 📜 Receitas Prontas.
No app original ele tinha estas funções/partes: escolher, abrir_pasta, garantir, limpar, trecho, data_br, pegar_projeto, linha_de, padrao, existe, sec, roda.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 686 — `js/98-sem-chiclete.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/sem-chiclete.html`, 208 linhas)

```text
Crie js/98-sem-chiclete.js. Ele faz: Sem Chiclete — tira o esticar sem travar — 🫧 Sem Chiclete.
No app original ele tinha estas funções/partes: rola, esc, analisar, consertar, pintar, baixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 687 — `js/98-tsx-para-html.js` (era `client/public/ferramentas/mini-sk/ferramentas/cloud/tsx-para-html.html`, 256 linhas)

```text
Crie js/98-tsx-para-html.js. Ele faz: TSX para HTML — ⚛️ TSX → HTML (teste).
No app original ele tinha estas funções/partes: esc, norm, achar, resolver, ehPacote, pacoteDe, carregarBabel, b64, visita, useSk, createRoot, fazerMapa, usadas, montar, aviso, desc, pulo.
O original usava as bibliotecas sk-mod:, react-dom, react, wouter: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 688 — `js/98-dissecador.js` (era `client/public/ferramentas/mini-sk/ferramentas/dissecador.html`, 304 linhas)

```text
Crie js/98-dissecador.js. Ele faz: 🔬 Dissecador de Código — 🔬 Dissecador de Código.
No app original ele tinha estas funções/partes: aviso, baixar, tamanho, tipoDe, topoJ, abrirArquivo, abrirZip, carregar, gerarIndice, palavra, rastrear, dissecar, analisar, pintar, irPara, cabecalho, copiar, seguro.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 689 — `js/98-dividir-juntar.js` (era `client/public/ferramentas/mini-sk/ferramentas/dividir-juntar.html`, 202 linhas)

```text
Crie js/98-dividir-juntar.js. Ele faz: ✂️ Dividir e Juntar — ✂️ Dividir e 🧩 Juntar.
No app original ele tinha estas funções/partes: baixar, log, ext, b64, norm, lerProjeto, juntar, achar, dataUri, cssDentro, dividir, num.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 690 — `js/98-laboratorio-visual.js` (era `client/public/ferramentas/mini-sk/ferramentas/laboratorio-visual.html`, 450 linhas)

```text
Crie js/98-laboratorio-visual.js. Ele faz: 🎯 Tocar e mudar.
No app original ele tinha estas funções/partes: esc, msg, nome, resumo, marcar, naFonte, noPalco, palco, textoLimpo, carregar, montarParaVer, ler, mostrar, destacar, tirarRealce, ligarToque, alvoDe, bloqueia.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 691 — `js/98-mapeador.js` (era `client/public/ferramentas/mini-sk/ferramentas/mapeador.html`, 401 linhas)

```text
Crie js/98-mapeador.js. Ele faz: 🗺 Mapeador de Projeto.
No app original ele tinha estas funções/partes: redimensionar, norm, dorme, abrir, lerAliases, tem, importsDe, ehLocal, resolver, classe, icone, cor, selo, montar, arrumar, aplicarFiltro, listar, chipLista.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 692 — `js/98-meu-projeto.js` (era `client/public/ferramentas/mini-sk/ferramentas/meu-projeto.html`, 253 linhas)

```text
Crie js/98-meu-projeto.js. Ele faz: 🚀 Meu Projeto — 🚀 Meu Projeto.
No app original ele tinha estas funções/partes: aviso, baixar, copiar, abrirDB, todos, gravar, tirar, MODELO, proj, lembrar, ehBin, iniciar, pintarProjetos, importar, addBin, pintarArvore, pintarEditor, salvar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 693 — `js/98-passo-a-passo-neon.js` (era `client/public/ferramentas/mini-sk/ferramentas/passo-a-passo-neon.html`, 28 linhas)

```text
Crie js/98-passo-a-passo-neon.js. Ele faz: Passo a passo do Neon — 📖 Ligar um projeto ao Neon (passo a passo).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 694 — `js/98-mini-sk.js` (era `client/public/ferramentas/mini-sk/index.html`, 191 linhas)

```text
Crie js/98-mini-sk.js. Ele faz: Mini SK.
No app original ele tinha estas funções/partes: desligar, rol.
Ele usa o que já foi criado em: js/98-00c-ferr-dentro.js, js/98-conta.js, js/98-fs.js, js/98-zip.js, js/98-highlight.js, js/98-editor.js, js/98-tree.js, js/98-preview.js, js/98-tsx.js, js/98-search.js, js/98-ai.js, js/98-80b-web.js, js/98-gasto.js, js/98-81b-pronto.js, js/98-voz.js, js/98-ponte.js, js/98-checkpoints.js, js/98-terminal.js, js/98-86b-node.js, js/98-86h-node-extra.js, js/98-86i-node-rodar.js, js/98-86c-termux.js, js/98-86d-kits.js, js/98-86i-comandos-cb.js, js/98-86f-pasta-viva.js, js/98-86g-saude-pc.js, js/98-86h-navegador.js, js/98-86g-largura.js, js/98-base.js, js/98-ler.js, js/98-projetos.js, js/98-mensagens.js, js/98-92c-importar.js, js/98-91b-publicar.js, js/98-86e-atalhos.js, js/98-links.js, js/98-inventario.js, js/98-config.js, js/98-89b-cacador.js, js/98-github.js, js/98-91c-projetos-gh.js, js/98-acoes.js, js/98-nome-por-dentro.js, js/98-sk-banco.js, js/98-sk-banco-src.js, js/98-playground.js, js/98-conversa.js, js/98-fatiador.js, js/98-pwa.js, js/98-apk.js, js/98-96d-exe-minisk.js, js/98-96e-exe-python.js, js/98-selar.js, js/98-cofre-arquivo.js, js/98-guia-maikon.js, js/98-expo-core.js, js/98-96b-eas.js, js/98-plano-core.js, js/98-receita-core.js, js/98-96c-preparar.js, js/98-analise.js, js/98-97b-cacabug.js, js/98-97c-modularizar.js, js/98-97d-faxina.js, js/98-97f-faxina-pc.js, js/98-api.js, js/98-98b-rotas.js, js/98-98c-montar.js, js/98-98d-montar-painel.js, js/98-98e-tocar-mudar.js, js/98-98f-simular.js, js/98-87f-cofre-gh.js, js/98-lista.js, js/98-98g-tudo.js, js/98-98h-suas.js, js/98-oficina-motor.js, js/98-receitas-prontas.js, js/98-receitas-leitor.js, js/98-receitas-guardar.js, js/98-sk-backup.js, js/98-98i-oficina.js, js/98-98j-banco-playground.js, js/98-98k-versao-pronta.js, js/98-junto-app-src.js, js/98-98l-juntar.js, js/98-tabelas-apps-sql.js, js/98-banco.js, js/98-87b-esquema.js, js/98-banco-kit.js, js/98-87e-ligar.js, js/98-87c-ferramentas.js, js/98-87d-ferr-projeto.js, js/98-saldo-comum.js, js/98-voz-conversa.js, js/98-81c-saldo-voz.js, js/98-99b-ia-flutuante.js, js/98-99c-criar-com-ia.js, js/98-tema.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 695 — `js/98-montador-universal.js` (era `client/public/ferramentas/montador-universal.html`, 1013 linhas)

```text
Crie js/98-montador-universal.js. Ele faz: Montador Universal — 🧩 Montador Universal.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 696 — `js/98-organizador.js` (era `client/public/ferramentas/organizador.html`, 560 linhas)

```text
Crie js/98-organizador.js. Ele faz: Organizador de Documentos — 📑 Organizador de Documentos.
No app original ele tinha estas funções/partes: esc, tipoDe, compDe, numDe, moedaPorData, lerPdf, organizar, deTexto, moldeDe, bate, aplicar, camposUsados, status, tudo, renderLinhas, escolherRegra, renderRegras, fmtComp.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 697 — `js/98-um-por-um.js` (era `client/public/ferramentas/um-por-um/index.html`, 53 linhas)

```text
Crie js/98-um-por-um.js. Ele faz: SK Um por Um.
Ele usa o que já foi criado em: js/98-base.js, js/98-projeto.js, js/98-mapa.js, js/98-fatiar.js, js/98-voz-kit.js, js/98-ia.js, js/98-rascunho.js, js/98-molde.js, js/98-nuvem.js, js/98-converter.js, js/98-previa-viva.js, js/98-previa.js, js/98-terminal.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 698 — `js/98-verificador-citacoes.js` (era `client/public/ferramentas/verificador-citacoes.html`, 258 linhas)

```text
Crie js/98-verificador-citacoes.js. Ele faz: Verificador de Citações.
No app original ele tinha estas funções/partes: esc, linksPara, numeroEstranho, cnjConfere, verificar, add, temLinkPerto, pintar, aviso, carregarScript, tenta, lerDocx, lerPdf, rodar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 699 — `js/98-ollama.js` (era `client/public/ollama.html`, 123 linhas)

```text
Crie js/98-ollama.js. Ele faz: 🦙 Ollama — SK Jurídico — 🦙 Ollama — IA grátis no seu aparelho.
No app original ele tinha estas funções/partes: chamar, emUso, pintar, ocupado, ver.
Ele usa o que já foi criado em: js/98-plano-b.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 700 — `js/98-chave-ajuda.js` (era `client/src/components/chave-ajuda.tsx`, 50 linhas)

```text
Crie js/98-chave-ajuda.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ChaveAjuda, escolher, ver.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 701 — `js/98-ollama-card.js` (era `client/src/components/ollama-card.tsx`, 127 linhas)

```text
Crie js/98-ollama-card.js. Ele faz: 🦙 Ollama — IA grátis no próprio computador (ou no Termux do celular), sem chave e sem internet. Liga, mostra os modelos, baixa um modelo leve e põe o jurídico para usar ele ("Chave Própria").
No app original ele tinha estas funções/partes: chamar, OllamaCard, ver, ligar, baixar, usar, voltarGemini.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 702 — `js/98-pwa-install.js` (era `client/src/components/pwa-install.tsx`, 72 linhas)

```text
Crie js/98-pwa-install.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: PwaInstallBanner, handler, handleInstall, handleDismiss.
O original usava as bibliotecas react, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 703 — `js/98-theme-provider.js` (era `client/src/components/theme-provider.tsx`, 47 linhas)

```text
Crie js/98-theme-provider.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ThemeProvider, toggleTheme, useTheme.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 704 — `js/98-theme-toggle.js` (era `client/src/components/theme-toggle.tsx`, 19 linhas)

```text
Crie js/98-theme-toggle.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ThemeToggle.
O original usava as bibliotecas lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 705 — `js/98-tiptap-editor.js` (era `client/src/components/tiptap-editor.tsx`, 416 linhas)

```text
Crie js/98-tiptap-editor.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: parseExtraStyles, TipTapEditor.
O original usava as bibliotecas @tiptap/react, @tiptap/starter-kit, @tiptap/extension-paragraph, @tiptap/extension-heading, @tiptap/extension-text-align, @tiptap/extension-text-style, @tiptap/extension-color, @tiptap/extension-underline, @tiptap/extension-highlight, @tiptap/extension-link, @tiptap/extension-table, @tiptap/extension-table-row, @tiptap/extension-table-cell, @tiptap/extension-table-header, react, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 706 — `js/98-accordion.js` (era `client/src/components/ui/accordion.tsx`, 56 linhas)

```text
Crie js/98-accordion.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-accordion, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 707 — `js/98-alert-dialog.js` (era `client/src/components/ui/alert-dialog.tsx`, 140 linhas)

```text
Crie js/98-alert-dialog.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: AlertDialogHeader, AlertDialogFooter.
O original usava as bibliotecas react, @radix-ui/react-alert-dialog: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 708 — `js/98-alert.js` (era `client/src/components/ui/alert.tsx`, 60 linhas)

```text
Crie js/98-alert.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 709 — `js/98-aspect-ratio.js` (era `client/src/components/ui/aspect-ratio.tsx`, 6 linhas)

```text
Crie js/98-aspect-ratio.js. Ele é uma parte de tela do app.
O original usava as bibliotecas @radix-ui/react-aspect-ratio: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 710 — `js/98-avatar.js` (era `client/src/components/ui/avatar.tsx`, 51 linhas)

```text
Crie js/98-avatar.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-avatar: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 711 — `js/98-badge.js` (era `client/src/components/ui/badge.tsx`, 38 linhas)

```text
Crie js/98-badge.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Badge.
O original usava as bibliotecas react, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 712 — `js/98-breadcrumb.js` (era `client/src/components/ui/breadcrumb.tsx`, 116 linhas)

```text
Crie js/98-breadcrumb.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: BreadcrumbSeparator, BreadcrumbEllipsis.
O original usava as bibliotecas react, @radix-ui/react-slot, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 713 — `js/98-button-group.js` (era `client/src/components/ui/button-group.tsx`, 84 linhas)

```text
Crie js/98-button-group.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ButtonGroup, ButtonGroupText, ButtonGroupSeparator.
O original usava as bibliotecas @radix-ui/react-slot, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 714 — `js/98-button.js` (era `client/src/components/ui/button.tsx`, 59 linhas)

```text
Crie js/98-button.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-slot, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 715 — `js/98-calendar.js` (era `client/src/components/ui/calendar.tsx`, 214 linhas)

```text
Crie js/98-calendar.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Calendar, CalendarDayButton.
O original usava as bibliotecas react, lucide-react, react-day-picker: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 716 — `js/98-card.js` (era `client/src/components/ui/card.tsx`, 77 linhas)

```text
Crie js/98-card.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 717 — `js/98-carousel.js` (era `client/src/components/ui/carousel.tsx`, 261 linhas)

```text
Crie js/98-carousel.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: useCarousel.
O original usava as bibliotecas react, embla-carousel-react, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 718 — `js/98-chart.js` (era `client/src/components/ui/chart.tsx`, 368 linhas)

```text
Crie js/98-chart.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: useChart, ChartStyle, getPayloadConfigFromPayload.
O original usava as bibliotecas react, recharts: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 719 — `js/98-checkbox.js` (era `client/src/components/ui/checkbox.tsx`, 29 linhas)

```text
Crie js/98-checkbox.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-checkbox, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 720 — `js/98-collapsible.js` (era `client/src/components/ui/collapsible.tsx`, 12 linhas)

```text
Crie js/98-collapsible.js. Ele é uma parte de tela do app.
O original usava as bibliotecas @radix-ui/react-collapsible: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 721 — `js/98-command.js` (era `client/src/components/ui/command.tsx`, 154 linhas)

```text
Crie js/98-command.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: CommandDialog, CommandShortcut.
O original usava as bibliotecas react, @radix-ui/react-dialog, cmdk, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 722 — `js/98-context-menu.js` (era `client/src/components/ui/context-menu.tsx`, 199 linhas)

```text
Crie js/98-context-menu.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ContextMenuShortcut.
O original usava as bibliotecas react, @radix-ui/react-context-menu, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 723 — `js/98-dialog.js` (era `client/src/components/ui/dialog.tsx`, 121 linhas)

```text
Crie js/98-dialog.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: DialogHeader, DialogFooter.
O original usava as bibliotecas react, @radix-ui/react-dialog, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 724 — `js/98-drawer.js` (era `client/src/components/ui/drawer.tsx`, 117 linhas)

```text
Crie js/98-drawer.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Drawer, DrawerHeader, DrawerFooter.
O original usava as bibliotecas react, vaul: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 725 — `js/98-dropdown-menu.js` (era `client/src/components/ui/dropdown-menu.tsx`, 202 linhas)

```text
Crie js/98-dropdown-menu.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: DropdownMenuShortcut.
O original usava as bibliotecas react, @radix-ui/react-dropdown-menu, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 726 — `js/98-empty.js` (era `client/src/components/ui/empty.tsx`, 105 linhas)

```text
Crie js/98-empty.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent.
O original usava as bibliotecas class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 727 — `js/98-field.js` (era `client/src/components/ui/field.tsx`, 245 linhas)

```text
Crie js/98-field.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: FieldSet, FieldLegend, FieldGroup, Field, FieldContent, FieldLabel, FieldTitle, FieldDescription, FieldSeparator, FieldError.
O original usava as bibliotecas react, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 728 — `js/98-form.js` (era `client/src/components/ui/form.tsx`, 177 linhas)

```text
Crie js/98-form.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: useFormField.
O original usava as bibliotecas react, @radix-ui/react-label, @radix-ui/react-slot, react-hook-form: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 729 — `js/98-hover-card.js` (era `client/src/components/ui/hover-card.tsx`, 28 linhas)

```text
Crie js/98-hover-card.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-hover-card: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 730 — `js/98-input-group.js` (era `client/src/components/ui/input-group.tsx`, 169 linhas)

```text
Crie js/98-input-group.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupInput, InputGroupTextarea.
O original usava as bibliotecas react, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 731 — `js/98-input-otp.js` (era `client/src/components/ui/input-otp.tsx`, 70 linhas)

```text
Crie js/98-input-otp.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, input-otp, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 732 — `js/98-input.js` (era `client/src/components/ui/input.tsx`, 23 linhas)

```text
Crie js/98-input.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 733 — `js/98-item.js` (era `client/src/components/ui/item.tsx`, 194 linhas)

```text
Crie js/98-item.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ItemGroup, ItemSeparator, Item, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions, ItemHeader, ItemFooter.
O original usava as bibliotecas react, @radix-ui/react-slot, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 734 — `js/98-kbd.js` (era `client/src/components/ui/kbd.tsx`, 29 linhas)

```text
Crie js/98-kbd.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Kbd, KbdGroup.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 735 — `js/98-label.js` (era `client/src/components/ui/label.tsx`, 27 linhas)

```text
Crie js/98-label.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-label, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 736 — `js/98-menubar.js` (era `client/src/components/ui/menubar.tsx`, 255 linhas)

```text
Crie js/98-menubar.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: MenubarMenu, MenubarGroup, MenubarPortal, MenubarRadioGroup, MenubarSub, MenubarShortcut.
O original usava as bibliotecas react, @radix-ui/react-menubar, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 737 — `js/98-navigation-menu.js` (era `client/src/components/ui/navigation-menu.tsx`, 129 linhas)

```text
Crie js/98-navigation-menu.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-navigation-menu, class-variance-authority, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 738 — `js/98-pagination.js` (era `client/src/components/ui/pagination.tsx`, 118 linhas)

```text
Crie js/98-pagination.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Pagination, PaginationLink, PaginationPrevious, PaginationNext, PaginationEllipsis.
O original usava as bibliotecas react, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 739 — `js/98-popover.js` (era `client/src/components/ui/popover.tsx`, 32 linhas)

```text
Crie js/98-popover.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-popover: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 740 — `js/98-progress.js` (era `client/src/components/ui/progress.tsx`, 29 linhas)

```text
Crie js/98-progress.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-progress: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 741 — `js/98-radio-group.js` (era `client/src/components/ui/radio-group.tsx`, 43 linhas)

```text
Crie js/98-radio-group.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-radio-group, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 742 — `js/98-resizable.js` (era `client/src/components/ui/resizable.tsx`, 46 linhas)

```text
Crie js/98-resizable.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ResizablePanelGroup, ResizableHandle.
O original usava as bibliotecas lucide-react, react-resizable-panels: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 743 — `js/98-scroll-area.js` (era `client/src/components/ui/scroll-area.tsx`, 47 linhas)

```text
Crie js/98-scroll-area.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-scroll-area: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 744 — `js/98-select.js` (era `client/src/components/ui/select.tsx`, 160 linhas)

```text
Crie js/98-select.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-select, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 745 — `js/98-separator.js` (era `client/src/components/ui/separator.tsx`, 30 linhas)

```text
Crie js/98-separator.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-separator: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 746 — `js/98-sheet.js` (era `client/src/components/ui/sheet.tsx`, 141 linhas)

```text
Crie js/98-sheet.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: SheetHeader, SheetFooter.
O original usava as bibliotecas react, @radix-ui/react-dialog, class-variance-authority, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 747 — `js/98-sidebar.js` (era `client/src/components/ui/sidebar.tsx`, 728 linhas)

```text
Crie js/98-sidebar.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: useSidebar, SidebarProvider, handleKeyDown, Sidebar, SidebarTrigger, SidebarRail, SidebarInset, SidebarInput, SidebarHeader, SidebarFooter, SidebarSeparator, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupAction, SidebarGroupContent, SidebarMenu, SidebarMenuItem.
O original usava as bibliotecas react, @radix-ui/react-slot, class-variance-authority, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 748 — `js/98-skeleton.js` (era `client/src/components/ui/skeleton.tsx`, 16 linhas)

```text
Crie js/98-skeleton.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Skeleton.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 749 — `js/98-slider.js` (era `client/src/components/ui/slider.tsx`, 27 linhas)

```text
Crie js/98-slider.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-slider: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 750 — `js/98-sonner.js` (era `client/src/components/ui/sonner.tsx`, 32 linhas)

```text
Crie js/98-sonner.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Toaster.
O original usava as bibliotecas next-themes, sonner: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 751 — `js/98-spinner.js` (era `client/src/components/ui/spinner.tsx`, 17 linhas)

```text
Crie js/98-spinner.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Spinner.
O original usava as bibliotecas lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 752 — `js/98-switch.js` (era `client/src/components/ui/switch.tsx`, 28 linhas)

```text
Crie js/98-switch.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-switch: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 753 — `js/98-table.js` (era `client/src/components/ui/table.tsx`, 121 linhas)

```text
Crie js/98-table.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 754 — `js/98-tabs.js` (era `client/src/components/ui/tabs.tsx`, 54 linhas)

```text
Crie js/98-tabs.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-tabs: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 755 — `js/98-textarea.js` (era `client/src/components/ui/textarea.tsx`, 23 linhas)

```text
Crie js/98-textarea.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 756 — `js/98-toast.js` (era `client/src/components/ui/toast.tsx`, 128 linhas)

```text
Crie js/98-toast.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-toast, class-variance-authority, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 757 — `js/98-toaster.js` (era `client/src/components/ui/toaster.tsx`, 34 linhas)

```text
Crie js/98-toaster.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Toaster.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 758 — `js/98-toggle-group.js` (era `client/src/components/ui/toggle-group.tsx`, 62 linhas)

```text
Crie js/98-toggle-group.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-toggle-group, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 759 — `js/98-toggle.js` (era `client/src/components/ui/toggle.tsx`, 44 linhas)

```text
Crie js/98-toggle.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-toggle, class-variance-authority: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 760 — `js/98-tooltip.js` (era `client/src/components/ui/tooltip.tsx`, 33 linhas)

```text
Crie js/98-tooltip.js. Ele é uma parte de tela do app.
O original usava as bibliotecas react, @radix-ui/react-tooltip: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 761 — `js/98-admin.js` (era `client/src/pages/admin.tsx`, 384 linhas)

```text
Crie js/98-admin.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: AdminPage, loadAll, loadEnv, handleSetEnv, handleRunQuery, formatUptime.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: ${API}/settings/app-info, ${API}/settings/db-status, ${API}/settings/env-list, ${API}/settings/env-set, ${API}/settings/db-query. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 762 — `js/98-assinatura.js` (era `client/src/pages/assinatura.tsx`, 361 linhas)

```text
Crie js/98-assinatura.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: AssinaturaPage, handleGerarHash, handleAutorizarBirdId, handleAssinarBirdId, handleCarregarLista, handleVerificar, copyToClipboard.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: ${API}/assinatura/config/status, ${API}/assinatura/hash, ${API}/assinatura/birdid/authorize, ${API}/assinatura/birdid/assinar, ${API}/assinatura/lista, ${API}/assinatura/verificar. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 763 — `js/98-auditoria-financeira.js` (era `client/src/pages/auditoria-financeira.tsx`, 25 linhas)

```text
Crie js/98-auditoria-financeira.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: AuditoriaFinanceira.
O original usava as bibliotecas wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 764 — `js/98-codigo.js` (era `client/src/pages/codigo.tsx`, 990 linhas)

```text
Crie js/98-codigo.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: detectProvider, CodeBlock, doCopy, RenderText, RenderContent, CodeAssistant, applyKey, saveCurrentKey, loadKey, removeKey, stopGeneration, clearHistory, exportConversation, handleImport, copyMessage, copyTextOnly.
O original usava as bibliotecas react, lucide-react, wouter: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/tts, /api/code-assistant. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 765 — `js/98-colaborativo.js` (era `client/src/pages/colaborativo.tsx`, 450 linhas)

```text
Crie js/98-colaborativo.js. Ele faz: SK Jurídico v1.6.0 — Modo Colaborativo Múltiplos advogados editam o mesmo documento em tempo real via SSE + REST.
No app original ele tinha estas funções/partes: ColaborativoPage, createRoom, joinRoom, connectSSE, leaveRoom, handleDocChange, copiarLinkSala, copiarIdSala, joinById.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: ${API}/collab/rooms, ${API}/collab/rooms/${roomId}/join, ${API}/collab/rooms/${currentRoom.id}/leave, ${API}/collab/rooms/${currentRoom.id}/update, ${API}/collab/rooms/${joinId.trim()}, ${API}/collab/rooms/${salaId}. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 766 — `js/98-comparador-juridico.js` (era `client/src/pages/comparador-juridico.tsx`, 25 linhas)

```text
Crie js/98-comparador-juridico.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ComparadorJuridico.
O original usava as bibliotecas wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 767 — `js/98-comunicacoes-cnj.js` (era `client/src/pages/comunicacoes-cnj.tsx`, 403 linhas)

```text
Crie js/98-comunicacoes-cnj.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: parseItem, ComunicacoesCnj, buscar, toggleExpand, formatDate, cleanTexto.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: https://comunicaapi.pje.jus.br/api/v1/comunicacao?${params.toString()}, /api/cnj/comunicacoes. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 768 — `js/98-configuracoes.js` (era `client/src/pages/configuracoes.tsx`, 1586 linhas)

```text
Crie js/98-configuracoes.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Configuracoes, toggleShow, setField, handleSave, handleTestKey, handleDetectKey, handleTestDb, handleLoadTables, handleRunQuery, handleSavePassword, handleSaveServerUrl, handlePingServer, handleLoadEnvVars, handleAdminQuery, formatUptime, StatusBadge, KeyField.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: ${API}/settings/ai-config, ${API}/settings/system-status, ${API}/settings/db-status, ${API}/settings/app-info, ${API}/integracoes/status, ${API}/settings/env-set, ${API}/demo-key-test, ${API}/settings/key-detect, ${API}/settings/db-test, ${API}/settings/db-init, ${API}/settings/db-query, ${API}/settings/app-password, ${base}/api/settings/app-info, ${API}/settings/env-list, ${API}/settings/db-query-admin. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 769 — `js/98-consulta-corporativo.js` (era `client/src/pages/consulta-corporativo.tsx`, 479 linhas)

```text
Crie js/98-consulta-corporativo.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ConsultaCorporativo, formatCpf, searchAdvogado, searchMagistrados, copyToClipboard, formatAdvText.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/corporativo/advogado/cpf/${cpfClean}, /api/corporativo/advogado/oab/${oabUf}/${num}, /api/corporativo/magistrados/${magTribunal}. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 770 — `js/98-consulta-pdpj.js` (era `client/src/pages/consulta-pdpj.tsx`, 671 linhas)

```text
Crie js/98-consulta-pdpj.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: ConsultaPdpj, formatCpf, baseBody, testConnection, fetchComunicacoes, fetchRepresentados, checkHabilitacao, fetchPessoa, copyJson.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/pdpj/status, /api/pdpj/test-connection, /api/pdpj/comunicacoes, /api/pdpj/representados, /api/pdpj/habilitacao, /api/pdpj/pessoa. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 771 — `js/98-consulta-processual.js` (era `client/src/pages/consulta-processual.tsx`, 656 linhas)

```text
Crie js/98-consulta-processual.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: formatDate, formatDateShort, formatProcessoNumber, ConsultaProcessual.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/datajud/consulta, /api/datajud/consulta-oab. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 772 — `js/98-ementas.js` (era `client/src/pages/ementas.tsx`, 152 linhas)

```text
Crie js/98-ementas.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Ementas, openNew, openEdit, handleSubmit.
O original usava as bibliotecas react, wouter, @tanstack/react-query, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: ${API}/ementas, ${API}/ementas/${id}. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 773 — `js/98-escritorio.js` (era `client/src/pages/escritorio.tsx`, 359 linhas)

```text
Crie js/98-escritorio.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: EscritorioPage, authHeaders, checkAuth, loadPerfil, loadUsuarios, handleLogin, handleRegistro, handleLogout, handleSalvarPerfil, handleNovoUsuario, handleDesativarUsuario.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: ${API}/auth/escritorio/check, ${API}/auth/escritorio/perfil, ${API}/auth/escritorio/usuarios, ${API}/auth/escritorio/login, ${API}/auth/escritorio/registro, ${API}/auth/escritorio/usuario, ${API}/auth/escritorio/usuario/${id}. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 774 — `js/98-ferramentas.js` (era `client/src/pages/ferramentas.tsx`, 80 linhas)

```text
Crie js/98-ferramentas.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: base, Topo, FerramentasLista, FerramentaAberta.
O original usava as bibliotecas wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 775 — `js/98-filtrador.js` (era `client/src/pages/filtrador.tsx`, 732 linhas)

```text
Crie js/98-filtrador.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: saveLS, loadLS, cleanMarkdownNoise, splitParagraphs, normalizeForCompare, makeShingles, signature, jaccard, parseLines, buildRegexList, applyBanRules, applyCaptureRules, filterText, escapeHtml, download, FiltradorJuridico, walk, exportTxt.
O original usava as bibliotecas react, wouter, lucide-react, mammoth, pdfjs-dist: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 776 — `js/98-historico.js` (era `client/src/pages/historico.tsx`, 137 linhas)

```text
Crie js/98-historico.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Historico, formatDate.
O original usava as bibliotecas react, wouter, @tanstack/react-query, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: ${API}/ai-history, ${API}/ai-history/${id}. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 777 — `js/98-jurisprudencia.js` (era `client/src/pages/jurisprudencia.tsx`, 3837 linhas)

```text
Crie js/98-jurisprudencia.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: Jurisprudencia, updateFormat, handler, resetPromptTplForm, openNewPromptTpl, openEditPromptTpl, savePromptTpl, copyPromptTplToClipboard, resetDocTplForm, openNewDocTpl, openEditDocTpl, saveDocTpl, handleDocxTemplateUpload, loadFromHistory, resetModelForm, openNewModel, openEditModel, saveModel.
O original usava as bibliotecas react, wouter, @tanstack/react-query, @shared/schema, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/tts, /api/doc-templates/upload-docx, /api/export/word-with-template, /api/jurisprudencia/buscar, /api/import/url, /api/upload/extract-text, /api/upload/transcribe, /api/ai/process, /api/ai/refine. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 778 — `js/98-legal-assistant.js` (era `client/src/pages/legal-assistant.tsx`, 5432 linhas)

```text
Crie js/98-legal-assistant.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: LegalAssistant, updateFormat, handler, iniciarDitado, refreshDemoKeyStatus, startMic, resetPromptTplForm, openNewPromptTpl, openEditPromptTpl, savePromptTpl, copyPromptTplToClipboard, resetDocTplForm, openNewDocTpl, openEditDocTpl, saveDocTpl, handleDocxTemplateUpload, loadFromHistory, resetModelForm.
O original usava as bibliotecas react, wouter, @tanstack/react-query, @shared/schema, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/demo-key-status, /api/demo-key-config, /api/tts, /api/voice-chat, /api/doc-templates/upload-docx, /api/export/word-with-template, /api/jurisprudencia/buscar, /api/code-assistant, /api/import/url, /api/upload/extract-text, /api/upload/transcribe, /api/ai/process, /api/ai/refine, /api/settings/drive-upload, /api/ai-usage-summary, /api/ai-usage-credit, /api/demo-key-test. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 779 — `js/98-login.js` (era `client/src/pages/login.tsx`, 105 linhas)

```text
Crie js/98-login.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: LoginPage, handleSubmit.
O original usava as bibliotecas react, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/auth/login. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 780 — `js/98-not-found.js` (era `client/src/pages/not-found.tsx`, 33 linhas)

```text
Crie js/98-not-found.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: NotFound.
O original usava as bibliotecas lucide-react, wouter: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 781 — `js/98-painel-processos.js` (era `client/src/pages/painel-processos.tsx`, 758 linhas)

```text
Crie js/98-painel-processos.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: formatProcessoNumber, formatDate, formatDateTime, detectTribunal, PainelProcessos, searchByOab, addFromOabResult, addAllFromOab, addProcesso, refreshProcesso, toggleExpand, saveApelido, toggleStatus, copyAllData.
O original usava as bibliotecas react, @tanstack/react-query, wouter, @shared/schema, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/datajud/consulta-oab, /api/datajud/consulta. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 782 — `js/98-pje.js` (era `client/src/pages/pje.tsx`, 292 linhas)

```text
Crie js/98-pje.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: PjePage, handleBuscarNumero, handleBuscarPartes, handleCarregarMovimentos, formatDate.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: ${API}/pje/tribunais, ${API}/pje/config/status, ${API}/pje/consulta, ${API}/pje/movimentos/${encodeURIComponent(num)}. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 783 — `js/98-playground.js` (era `client/src/pages/playground.tsx`, 1505 linhas)

```text
Crie js/98-playground.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: lerLocais, gravarLocais, ehLocal, App, mostrarStatus, handleFile, processarDados, get, copiarWord, salvarLocal, excluir, Field, testarAPI, detectMode, preprocessJSX, Playground, runCodeWithAI, getContentForMode.
O original usava as bibliotecas react, wouter, lucide-react, @tanstack/react-query, @shared/schema: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/code/run. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 784 — `js/98-prazos.js` (era `client/src/pages/prazos.tsx`, 392 linhas)

```text
Crie js/98-prazos.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: diasRestantes, formatDate, PrazosPage, load, handleSolicitarNotificacoes, handleRegistrarFcm, handleTestarNotificacao, openNew, openEdit, handleSave, handleDelete, handleStatus.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: ${API}/prazos, ${API}/prazos/fcm/token, ${API}/prazos/fcm/test, ${API}/prazos/${id}, ${API}/prazos/${id}/status. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 785 — `js/98-previdenciario.js` (era `client/src/pages/previdenciario.tsx`, 770 linhas)

```text
Crie js/98-previdenciario.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: naturezaLabel, naturezaBadge, parseValorBR, fmtBR, extrairTextoPdf, extrairTextoOrdenado, parsearDtcCtc, UploadZone, SectionCard, InfoRow, PrevidenciarioPage, processarCnisOuCarta, processarDtcCtc, set, exportarCsv, exportarJson.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 786 — `js/98-robo-djen.js` (era `client/src/pages/robo-djen.tsx`, 1054 linhas)

```text
Crie js/98-robo-djen.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: RoboDjenPage, gerarToken, copiarToken, buscarOAB, buscarProcesso.
O original usava as bibliotecas react, @tanstack/react-query, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/djen/config, /api/djen/gerar-token, /api/pesquisa/oab?${params}, /api/pesquisa/processo?${params}. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 787 — `js/98-status.js` (era `client/src/pages/status.tsx`, 259 linhas)

```text
Crie js/98-status.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: StatusBadge, ConfigBadge, StatusPage, load.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: ${API}/status, ${API}/status/integracoes, ${API}/status/banco. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 788 — `js/98-templates-juridicos.js` (era `client/src/pages/templates-juridicos.tsx`, 1108 linhas)

```text
Crie js/98-templates-juridicos.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: TemplatesJuridicosPage, selecionarTemplate, copiarTemplate, usarNoEditor, salvarDocTemplate.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/doc-templates. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 789 — `js/98-token-generator.js` (era `client/src/pages/token-generator.tsx`, 450 linhas)

```text
Crie js/98-token-generator.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: TokenGenerator, formatCpf, generateToken, copyToClipboard.
O original usava as bibliotecas react, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/jwt/status, /api/jwt/generate. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 790 — `js/98-tramitacao.js` (era `client/src/pages/tramitacao.tsx`, 830 linhas)

```text
Crie js/98-tramitacao.js. Ele é uma parte de tela do app.
No app original ele tinha estas funções/partes: fmt, fmtPhone, TramitacaoPage, handleTestConnection.
O original usava as bibliotecas react, @tanstack/react-query, wouter, lucide-react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/tramitacao/test, /api/tramitacao/clientes?page=${clientePage}&per_page=20, /api/tramitacao/clientes/${selectedCliente.id}, /api/tramitacao/usuarios. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 791 — `js/98-inicio.js` (era `index.html`, 81 linhas)

```text
Crie js/98-inicio.js. Ele faz: SK-Juridico-1-7-6-22-12-C-destravado — SK-Juridico-1-7-6-22-12-C-destravado.
No app original ele tinha estas funções/partes: rec, esc, card, show.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 792 — `js/99-app.js` e conferir

```text
Crie js/99-app.js: ele olha APP.modulos e monta o menu/abas com um botão para cada módulo. Depois, me mande o index.html atualizado com todos os <script src="js/…"> na ordem certa: js/00-core.js, js/10-schema.js, js/15-db.js, js/20-build-server.js, js/25-capacitor-config.js, js/30-cacador-erros.js, js/35-ais-tudo.js, js/40-baixar-seguro.js, js/45-conversa-celular.js, js/50-economico.js, js/55-editor-projeto.js, js/60-ferramentas-extras.js, js/65-github-projeto.js, js/70-juridico-motor.js, js/75-kits-terminal.js, js/80-md-vivo.js, js/85-modo-juridico.js, js/90-montar-app.js, js/91-pacotes.js, js/92-partes-juntar.js, js/93-pc-acoes.js, js/94-pc-extras.js, js/95-ponte-pai.js, js/96-previa-viva.js, js/97-receitas-guardar.js, js/98-receitas-leitor.js, js/98-receitas-prontas.js, js/98-receitas.js, js/98-repo-ais.js, js/98-rodar-projeto.js, js/98-saldo-comum.js, js/98-sk-repo.js, js/98-tela-compacta.js, js/98-terminal-chat.js, js/98-terminal-claro.js, js/98-voz-ais.js, js/98-voz-conversa.js, js/98-zip-indice.js, js/98-juntar.js, js/98-organizar.js, js/98-servir.js, js/98-voz-francisco.js, js/98-segredos.js, js/98-ais-tudo.js, js/98-baixar-seguro.js, js/98-conversa-celular.js, js/98-economico.js, js/98-editor-projeto.js, js/98-ferramentas-extras.js, js/98-github-projeto.js, js/98-juridico-motor.js, js/98-kits-terminal.js, js/98-md-vivo.js, js/98-modo-juridico.js, js/98-pacotes.js, js/98-partes-juntar.js, js/98-pc-acoes.js, js/98-pc-extras.js, js/98-ponte-pai.js, js/98-previa-viva.js, js/98-receitas-guardar.js, js/98-receitas-leitor.js, js/98-receitas-prontas.js, js/98-receitas.js, js/98-repo-ais.js, js/98-rodar-projeto.js, js/98-saldo-comum.js, js/98-sk-repo.js, js/98-tela-compacta.js, js/98-terminal-chat.js, js/98-terminal-claro.js, js/98-voz-ais.js, js/98-voz-conversa.js, js/98-zip-indice.js, js/98-juntar.js, js/98-organizar.js, js/98-servir.js, js/98-voz-francisco.js, js/98-segredos.js, js/98-analisador-corretor.js, js/98-analisador-projeto.js, js/98-analisador-universal.js, js/98-banco-neon.js, js/98-caca-sql.js, js/98-catalogador.js, js/98-chaves.js, js/98-cirurgiao-juridico.js, js/98-cirurgiao.js, js/98-colecionador-receitas.js, js/98-comparador-versoes.js, js/98-corretor-auto.js, js/98-dependencias.js, js/98-desembrulhar.js, js/98-destravar-html.js, js/98-dissecador.js, js/98-dividir-juntar.js, js/98-gerador-eas.js, js/98-imagem.js, js/98-juntador-plus.js, js/98-leitor-backup.js, js/98-leitor-md.js, js/98-leitor.js, js/98-limpa-projeto.js, js/98-mapeador.js, js/98-markdown.js, js/98-base.js, js/98-banco.js, js/98-online.js, js/98-nuvem.js, js/98-aovivo.js, js/98-entrada.js, js/98-ver-nuvem.js, js/98-provedores.js, js/98-memoria.js, js/98-contextos.js, js/98-guia.js, js/98-jeito.js, js/98-gasto.js, js/98-arquivos.js, js/98-limpo.js, js/98-codigos.js, js/98-voz-conversa.js, js/98-qr.js, js/98-voz.js, js/98-pronto.js, js/98-testar.js, js/98-links.js, js/98-docs.js, js/98-mesa.js, js/98-internet.js, js/98-previa.js, js/98-texto.js, js/98-chat.js, js/98-config.js, js/98-cofre.js, js/98-repo-terminal.js, js/98-kits.js, js/98-backup.js, js/98-restaurar.js, js/98-ponte-lab.js, js/98-janela-pc.js, js/98-cofre-arquivo.js, js/98-ferramentas-lista.js, js/98-ferramentas-montadas.js, js/98-guia-maikon.js, js/98-guia-versoes.js, js/98-kits-terminal.js, js/98-nuvem-neon.js, js/98-playground-replit.js, js/98-reconhecer.js, js/98-saldo-comum.js, js/98-segredos.js, js/98-voz-conversa.js, js/98-nuvem-embutida.js, js/98-voz-francisco.js, js/98-monta-projeto.js, js/98-montar.js, js/98-oficina-v4.js, js/98-playground.js, js/98-preparador.js, js/98-procurar.js, js/98-projeto-lab.js, js/98-pwa.js, js/98-raio-x-pasta.js, js/98-raiox-pacotes.js, js/98-raiox-zip.js, js/98-raiox.js, js/98-restaurador.js, js/98-scanner-pro.js, js/98-sem-chiclete.js, js/98-triagem.js, js/98-tsx-para-html.js, js/98-um-por-um.js, js/98-zip.js, js/98-projeto.js, js/98-ferramentas.js, js/98-organizar.js, js/98-limpo.js, js/98-abrir-github.js, js/98-repo.js, js/98-relatorios.js, js/98-comparar.js, js/98-ia.js, js/98-terminal.js, js/98-janela-pc.js, js/98-chat-eco.js, js/98-chat-oficial.js, js/98-expo-core.js, js/98-kits-embutidos.js, js/98-organizar-core.js, js/98-plano-core.js, js/98-sk-repo.js, js/98-tema.js, js/98-base.js, js/98-ia.js, js/98-caso.js, js/98-roteiro.js, js/98-voz.js, js/98-som.js, js/98-voz-ia.js, js/98-musica.js, js/98-voz-clonada.js, js/98-imagens.js, js/98-imagens-ia.js, js/98-video.js, js/98-config.js, js/98-arrumar.js, js/98-inicio.js, js/98-voz-clonada.js, js/98-voz-francisco.js, js/98-casca.js, js/98-importar.js, js/98-dependencias.js, js/98-analisar.js, js/98-plano.js, js/98-05a-markdown.js, js/98-scripts.js, js/98-06b-scripts-fim.js, js/98-terminal.js, js/98-07a-busca-npm.js, js/98-exportar.js, js/98-integracao.js, js/98-celular.js, js/98-lab-base.js, js/98-lab-mapa.js, js/98-lab-previa.js, js/98-lab-pesquisa.js, js/98-lab-comparar.js, js/98-15a-tar.js, js/98-lab-ferramentas.js, js/98-lab-termux.js, js/98-lab-desmontar.js, js/98-base.js, js/98-banco.js, js/98-importar.js, js/98-analise.js, js/98-plano.js, js/98-comparar.js, js/98-ferramentas.js, js/98-ia.js, js/98-memoria.js, js/98-terminal.js, js/98-lab-ponte.js, js/98-lab-base.js, js/98-lab-mapa.js, js/98-lab-previa.js, js/98-lab-desmontar.js, js/98-fatiador.js, js/98-recuperar.js, js/98-96e-editar.js, js/98-96f-ponte-studio.js, js/98-96g-repo.js, js/98-brincar.js, js/98-combinar.js, js/98-98w-desembrulhar.js, js/98-98x-raiox.js, js/98-98x2-raiox-mais.js, js/98-98y-grupos.js, js/98-98z-navegar.js, js/98-sk-repo.js, js/98-tema.js, js/98-juntar.js, js/98-kit-replit.js, js/98-organizar.js, js/98-ferramentas.js, js/98-montar.js, js/98-servir.js, js/98-voz-francisco.js, js/98-base.js, js/98-busca.js, js/98-traducao.js, js/98-leitura.js, js/98-pagina.js, js/98-guardar.js, js/98-inicio.js, js/98-base.js, js/98-banco.js, js/98-online.js, js/98-nuvem.js, js/98-aovivo.js, js/98-entrada.js, js/98-ver-nuvem.js, js/98-provedores.js, js/98-memoria.js, js/98-contextos.js, js/98-guia.js, js/98-jeito.js, js/98-gasto.js, js/98-arquivos.js, js/98-limpo.js, js/98-codigos.js, js/98-voz-conversa.js, js/98-qr.js, js/98-voz.js, js/98-pronto.js, js/98-testar.js, js/98-links.js, js/98-docs.js, js/98-mesa.js, js/98-internet.js, js/98-previa.js, js/98-texto.js, js/98-chat.js, js/98-config.js, js/98-ver-arquivo.js, js/98-cofre.js, js/98-repo-terminal.js, js/98-kits.js, js/98-backup.js, js/98-restaurar.js, js/98-ponte-lab.js, js/98-janela-pc.js, js/98-cofre-arquivo.js, js/98-ferramentas-lista.js, js/98-ferramentas-montadas.js, js/98-guia-maikon.js, js/98-guia-versoes.js, js/98-kits-terminal.js, js/98-nuvem-neon.js, js/98-playground-replit.js, js/98-reconhecer.js, js/98-saldo-comum.js, js/98-segredos.js, js/98-voz-conversa.js, js/98-nuvem-embutida.js, js/98-voz-francisco.js, js/98-base.js, js/98-ia.js, js/98-caso.js, js/98-roteiro.js, js/98-voz.js, js/98-som.js, js/98-voz-ia.js, js/98-musica.js, js/98-voz-clonada.js, js/98-imagens.js, js/98-imagens-ia.js, js/98-video.js, js/98-config.js, js/98-arrumar.js, js/98-inicio.js, js/98-voz-clonada.js, js/98-voz-francisco.js, js/98-base.js, js/98-busca.js, js/98-traducao.js, js/98-leitura.js, js/98-pagina.js, js/98-guardar.js, js/98-inicio.js, js/98-tema.js, js/98-ia.js, js/98-saldo.js, js/98-online.js, js/98-voz.js, js/98-nuvem.js, js/98-entrada.js, js/98-importar.js, js/98-internet.js, js/98-banco.js, js/98-texto.js, js/98-bd.js, js/98-processar.js, js/98-motor.js, js/98-drive.js, js/98-processar-abas.js, js/98-regras.js, js/98-editor.js, js/98-docx.js, js/98-conversa.js, js/98-voz-conversa.js, js/98-clientes.js, js/98-documentos.js, js/98-github.js, js/98-biblioteca.js, js/98-restaurar.js, js/98-codigos.js, js/98-ferramentas.js, js/98-terminal-pc.js, js/98-config.js, js/98-conta-neon-embutida.js, js/98-janela-pc.js, js/98-conta-neon.js, js/98-banco-neon-html.js, js/98-calculadora-sentenca-html.js, js/98-colador-html.js, js/98-comunicacoes-html.js, js/98-conversor-indices-html.js, js/98-datajud-html.js, js/98-estudio-historias.js, js/98-extrator-html.js, js/98-extrator-juridico-html.js, js/98-extrator-regras-html.js, js/98-gerenciador-chaves-html.js, js/98-leitor-md-html.js, js/98-limpador-html.js, js/98-montador-html.js, js/98-montador-padroes-html.js, js/98-navegador-sk.js, js/98-perito-html.js, js/98-testar-ia-html.js, js/98-token-pdpj-html.js, js/98-transcrever-html.js, js/98-nuvem-neon.js, js/98-playground-replit.js, js/98-previa-viva.js, js/98-receitas-guardar.js, js/98-receitas-leitor.js, js/98-receitas-prontas.js, js/98-reconhecer.js, js/98-saldo-comum.js, js/98-segredos.js, js/98-sk-backup.js, js/98-nuvem-embutida.js, js/98-tema.js, js/98-voz-francisco.js, js/98-datajud.js, js/98-00c-ferr-dentro.js, js/98-conta.js, js/98-fs.js, js/98-zip.js, js/98-highlight.js, js/98-editor.js, js/98-tree.js, js/98-preview.js, js/98-tsx.js, js/98-search.js, js/98-ai.js, js/98-80b-web.js, js/98-gasto.js, js/98-81b-pronto.js, js/98-81c-saldo-voz.js, js/98-voz.js, js/98-ponte.js, js/98-checkpoints.js, js/98-terminal.js, js/98-86b-node.js, js/98-86c-termux.js, js/98-86d-kits.js, js/98-86e-atalhos.js, js/98-86f-pasta-viva.js, js/98-86g-largura.js, js/98-86g-saude-pc.js, js/98-86h-navegador.js, js/98-86h-node-extra.js, js/98-86i-comandos-cb.js, js/98-86i-node-rodar.js, js/98-banco.js, js/98-links.js, js/98-87b-esquema.js, js/98-87c-ferramentas.js, js/98-87d-ferr-projeto.js, js/98-87e-ligar.js, js/98-87f-cofre-gh.js, js/98-inventario.js, js/98-config.js, js/98-89b-cacador.js, js/98-github.js, js/98-acoes.js, js/98-91b-publicar.js, js/98-91c-projetos-gh.js, js/98-playground.js, js/98-92c-importar.js, js/98-conversa.js, js/98-fatiador.js, js/98-pwa.js, js/98-apk.js, js/98-96b-eas.js, js/98-96c-preparar.js, js/98-96d-exe-minisk.js, js/98-96e-exe-python.js, js/98-analise.js, js/98-97b-cacabug.js, js/98-97c-modularizar.js, js/98-97d-faxina.js, js/98-97f-faxina-pc.js, js/98-api.js, js/98-98c-montar.js, js/98-98d-montar-painel.js, js/98-98e-tocar-mudar.js, js/98-98f-simular.js, js/98-98g-tudo.js, js/98-98h-suas.js, js/98-98i-oficina.js, js/98-sk-banco.js, js/98-98j-banco-playground.js, js/98-98k-versao-pronta.js, js/98-98l-juntar.js, js/98-99b-ia-flutuante.js, js/98-99c-criar-com-ia.js, js/98-banco-kit.js, js/98-cofre-arquivo.js, js/98-expo-core.js, js/98-ferr-embutidas.js, js/98-guia-maikon.js, js/98-junto-app-src.js, js/98-analise.js, js/98-comparar.js, js/98-nome-por-dentro.js, js/98-oficina-motor.js, js/98-base.js, js/98-ler.js, js/98-projetos.js, js/98-mensagens.js, js/98-plano-core.js, js/98-receita-core.js, js/98-receitas-guardar.js, js/98-receitas-leitor.js, js/98-receitas-prontas.js, js/98-saldo-comum.js, js/98-selar.js, js/98-sk-backup.js, js/98-sk-banco-src.js, js/98-comparador.js, js/98-corretor.js, js/98-faxina.js, js/98-laboratorio.js, js/98-lista.js, js/98-organizador.js, js/98-tabelas-apps-sql.js, js/98-voz-conversa.js, js/98-tema.js, js/98-base.js, js/98-projeto.js, js/98-mapa.js, js/98-fatiar.js, js/98-ia.js, js/98-voz-kit.js, js/98-rascunho.js, js/98-molde.js, js/98-nuvem.js, js/98-converter.js, js/98-previa-viva.js, js/98-previa.js, js/98-terminal.js, js/98-medidor.js, js/98-plano-b.js, js/98-sk-porteiro.js, js/98-use-mobile.js, js/98-use-toast.js, js/98-chaves.js, js/98-legal-formatter.js, js/98-queryclient.js, js/98-sync-storage.js, js/98-utils.js, js/98-app.js, js/98-drizzle-config.js, js/98-antigo-preload.js, js/98-main-antigo-1-7-0.js, js/98-ponte.js, js/98-terminal.js, js/98-voz.js, js/98-preload.js, js/98-permissoes-android.js, js/98-voltar-android.js, js/98-iniciar.js, js/98-modelos-ia.js, js/98-vite-config.js, js/98-mapa-rotas.js, js/98-raiox-projetos.js, js/98-mapa-rotas.js, js/98-mapa-rotas-html.js, js/98-98b-rotas.js, js/98-cacador-erros.js, js/98-file-storage.js, js/98-gemini-ponte.js, js/98-gemini-reserva.js, js/98-logger.js, js/98-server.js, js/98-local-config.js, js/98-jwt-auth.js, js/98-ai.js, js/98-assinatura.js, js/98-auth-jwt.js, js/98-colaborativo.js, js/98-compat.js, js/98-crud.js, js/98-drive-sync.js, js/98-extra.js, js/98-health.js, js/98-routes.js, js/98-integracoes.js, js/98-jurisprudencia.js, js/98-ollama.js, js/98-pje.js, js/98-prazos.js, js/98-settings.js, js/98-status.js, js/98-upload.js, js/98-storage.js, js/98-404.js, js/98-client.js, js/98-ai-studio.js, js/98-ai-studio.js, js/98-meu-chat.js, js/98-cacabug.js, js/98-calculadora-sentenca.js, js/98-colador.js, js/98-colecionador-receitas.js, js/98-colecionador.js, js/98-comparador.js, js/98-juntador.js, js/98-backup-pc.js, js/98-banco-neon.js, js/98-chat-leve.js, js/98-colador-links.js, js/98-colecionador.js, js/98-comparador.js, js/98-desmontador-backup.js, js/98-desmontador-codigo.js, js/98-estudio-historias.js, js/98-faxina-projetos.js, js/98-arrumador.js, js/98-colador.js, js/98-dissecador.js, js/98-dividir-juntar.js, js/98-faxina.js, js/98-iara-suite.js, js/98-juntador.js, js/98-laboratorio2.js, js/98-mapeador.js, js/98-meu-projeto.js, js/98-montador.js, js/98-numerador.js, js/98-picotador.js, js/98-preparador.js, js/98-projeto-lab.js, js/98-replicador.js, js/98-laboratorio-projetos.js, js/98-laboratorio.js, js/98-meu-caminho.js, js/98-monta-projeto.js, js/98-montador-universal.js, js/98-navegador-sk.js, js/98-organizador-codigos.js, js/98-raio-x-zip.js, js/98-testador-apis.js, js/98-testar-ia.js, js/98-laboratorio-sk.js, js/98-laboratorio.js, js/98-meu-chat.js, js/98-banco-neon.js, js/98-calculadora-sentenca.js, js/98-colador.js, js/98-comunicacoes.js, js/98-conversor-indices.js, js/98-datajud.js, js/98-estudio-historias.js, js/98-extrator-juridico.js, js/98-extrator-regras.js, js/98-extrator.js, js/98-gerenciador-chaves.js, js/98-leitor-md.js, js/98-limpador.js, js/98-montador-padroes.js, js/98-montador.js, js/98-navegador-sk.js, js/98-perito.js, js/98-testar-ia.js, js/98-token-pdpj.js, js/98-transcrever.js, js/98-um-por-um.js, js/98-mini-juridico.js, js/98-banco-neon.js, js/98-analisador-v2.js, js/98-analisador.js, js/98-caca-sql.js, js/98-cofre-config.js, js/98-colecionador-codigo.js, js/98-comandos-termux.js, js/98-conversor-imagem.js, js/98-desmontador-backup.js, js/98-destravar-html.js, js/98-detector-api.js, js/98-divisor-html.js, js/98-juntador-plus.js, js/98-juntador.js, js/98-leitor-universal.js, js/98-monica-guia.js, js/98-monica-passo.js, js/98-monta-projeto.js, js/98-montador-modulos.js, js/98-oficina-processo.js, js/98-procurar-substituir.js, js/98-raio-x-pasta.js, js/98-receitas-prontas.js, js/98-sem-chiclete.js, js/98-tsx-para-html.js, js/98-dissecador.js, js/98-dividir-juntar.js, js/98-laboratorio-visual.js, js/98-mapeador.js, js/98-meu-projeto.js, js/98-passo-a-passo-neon.js, js/98-mini-sk.js, js/98-montador-universal.js, js/98-organizador.js, js/98-um-por-um.js, js/98-verificador-citacoes.js, js/98-ollama.js, js/98-chave-ajuda.js, js/98-ollama-card.js, js/98-pwa-install.js, js/98-theme-provider.js, js/98-theme-toggle.js, js/98-tiptap-editor.js, js/98-accordion.js, js/98-alert-dialog.js, js/98-alert.js, js/98-aspect-ratio.js, js/98-avatar.js, js/98-badge.js, js/98-breadcrumb.js, js/98-button-group.js, js/98-button.js, js/98-calendar.js, js/98-card.js, js/98-carousel.js, js/98-chart.js, js/98-checkbox.js, js/98-collapsible.js, js/98-command.js, js/98-context-menu.js, js/98-dialog.js, js/98-drawer.js, js/98-dropdown-menu.js, js/98-empty.js, js/98-field.js, js/98-form.js, js/98-hover-card.js, js/98-input-group.js, js/98-input-otp.js, js/98-input.js, js/98-item.js, js/98-kbd.js, js/98-label.js, js/98-menubar.js, js/98-navigation-menu.js, js/98-pagination.js, js/98-popover.js, js/98-progress.js, js/98-radio-group.js, js/98-resizable.js, js/98-scroll-area.js, js/98-select.js, js/98-separator.js, js/98-sheet.js, js/98-sidebar.js, js/98-skeleton.js, js/98-slider.js, js/98-sonner.js, js/98-spinner.js, js/98-switch.js, js/98-table.js, js/98-tabs.js, js/98-textarea.js, js/98-toast.js, js/98-toaster.js, js/98-toggle-group.js, js/98-toggle.js, js/98-tooltip.js, js/98-admin.js, js/98-assinatura.js, js/98-auditoria-financeira.js, js/98-codigo.js, js/98-colaborativo.js, js/98-comparador-juridico.js, js/98-comunicacoes-cnj.js, js/98-configuracoes.js, js/98-consulta-corporativo.js, js/98-consulta-pdpj.js, js/98-consulta-processual.js, js/98-ementas.js, js/98-escritorio.js, js/98-ferramentas.js, js/98-filtrador.js, js/98-historico.js, js/98-jurisprudencia.js, js/98-legal-assistant.js, js/98-login.js, js/98-not-found.js, js/98-painel-processos.js, js/98-pje.js, js/98-playground.js, js/98-prazos.js, js/98-previdenciario.js, js/98-robo-djen.js, js/98-status.js, js/98-templates-juridicos.js, js/98-token-generator.js, js/98-tramitacao.js, js/98-inicio.js, js/99-app.js.
```

## 5. Conferir no final

- [ ] Abrir o index.html na prévia: aparece a tela sem erro (▤ console vazio)?
- [ ] Cada botão abre a sua parte?
- [ ] Fechar e abrir de novo: os dados continuam?
- [ ] Nada com "replit", "REPL_", "@workspace" no código (🏗️ Preparar confere).
- [ ] 📱 PWA → deixar instalável; 📦 APK ou 🖥️ .exe.
