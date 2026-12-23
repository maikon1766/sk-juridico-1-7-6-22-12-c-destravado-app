# ⚖️ SK Jurídico 1.7.6 — 15/11: 🧰 Ferramentas dentro dele · 💬 Meu Chat · 🔗 Links fixos · chave de qualquer IA

- **Botões novos na tela principal:** 💬 **Meu Chat** (o chat livre completo), 🔗 **Links** (Colador com 📌 links fixos) e 🧰 **Ferramentas**.
  Cada um abre na sua janelinha (iframe), dentro do jurídico: Meu Chat, Mini Jurídico, Caça-Bug, Montador Universal, Colador, 🦙 Ollama, Verificador de Citações, Calculadora da Sentença (+ Auditoria e Comparador, que já eram telas dele).
- **🔑 Chave própria** reconhece qualquer chave pelo começo: Gemini (AIza… e a nova **AQ.…**), Claude (sk-ant-, antes era confundida com a do ChatGPT), Groq, OpenRouter, Perplexity, xAI, ChatGPT e `ollama`.
  - **🔄 Ver modelos**: pergunta ao provedor quais modelos existem hoje; toque no que quiser.
  - **✏️ Prefixos**: se mudarem o começo das chaves, cadastre o novo (uma linha: `começo | nome | endereço | modelo`). Fica no aparelho.
  - **🦙 Procurar o Ollama**: abre a página do Ollama (liga, baixa e escolhe o modelo).
- **Modelos novos num lugar só** (`shared/modelos-ia.ts`): Gemini 3.8 Flash, Gemini 3.1 Pro, Claude Sonnet 5.5. Sem mexer no código: `dados/.env` → `GEMINI_RAPIDO=` / `GEMINI_FORTE=` / `CLAUDE_MODELO=`.
- **🛟 Reserva do Gemini:** se o Google tirar um modelo do ar (erro 404), tenta o próximo da lista sozinho e guarda o que funcionou.
- Os nomes velhos guardados no aparelho (Gemini 2.0, Claude 3.5) são trocados sozinhos pelos novos.
- A chave nova do Gemini (**AQ.**) funciona em tudo (antes só a AIza).

---

# ⚖️ SK Jurídico 1.7.5 — 15/11: celular sem "falta servidor" e processo grande inteiro

- **No celular (Termux, pelo 💻 Terminal do Laboratório):** o `npm run dev` agora **espera o servidor ficar pronto** e só depois liga a tela. Antes a tela abria primeiro e tudo dava "falta servidor". Quando aparecer **✅ Servidor pronto**, abra a porta **5173** (👁 Visualizar → 5173).
- Se o servidor parar antes de ficar pronto, ele avisa com **❌** — mande um print das linhas amarelas `[servidor]`.
- **Importar PDF:** lia no máximo 500 páginas e cortava o resto. Agora lê o processo inteiro.

# ⚖️ SK Jurídico 1.7.4 — 14/11: botões de voltar/avançar e tela maior no PC

- No programa do PC aparece uma barrinha no canto de baixo: **⬅ voltar · ➡ avançar · 🔍− · 🔍+** (diminuir/aumentar a tela).
- A tela já abre **maior** (115%) e **maximizada**. O tamanho que você escolher fica guardado (SK-Juridico\tamanho-da-tela.txt).
- Atalhos: Ctrl + / Ctrl − / Ctrl 0 (tamanho) · Alt ← / Alt → (voltar/avançar).

# ⚖️ SK Jurídico 1.7.3 — 13/11: as regras do Dr. Maikon de volta na IA

A IA da versão final estava mandando fazer o contrário do que você quer: "no MÍNIMO 15 páginas",
"no mínimo 5 julgados com ementa" e "cite doutrina" — é isso que faz a IA INVENTAR jurisprudência.
Agora (arquivo `server/routes/ai.ts`):
- **No MÁXIMO 15 páginas**, objetiva e incisiva (sem enchimento).
- **Jurisprudência SÓ das ementas que você fornece**; se vierem várias, ela escolhe as **2 mais fortes**,
  cita tribunal, processo e data exatamente como vieram, resume e destaca o trecho principal.
  Sem ementa fornecida → ela escreve [INSERIR JURISPRUDÊNCIA: tema a pesquisar] e não cita nada.
- **Nada de doutrina, súmula ou tema inventado**: só lei e artigo que ela tem certeza que existem.
- A **minuta** primeiro identifica a área e a **peça adequada** ao momento do processo.

# (1.7.2) O PROGRAMA .exe liga o motor sozinho

**Por que antes dava "não existe servidor" em tudo:** o jurídico 1.7 tem duas partes — a **tela** (`client/`)
e o **motor** (`server/`, que salva, chama a IA e consulta os tribunais). Aberto só pela prévia, a tela aparece,
mas o motor fica desligado — aí todo botão fica vermelho. Agora o programa .exe **liga o motor por dentro**.

## 🪟 Como gerar o programa (igual aos outros)
1. No Mini SK: abra este zip como projeto → 🐙 GitHub → crie um repositório **privado** → enviar.
2. No GitHub: **Actions** → **Montar o SK Jurídico** → **Run workflow**.
3. O GitHub monta, **liga o programa de verdade e confere se o motor responde**. Verde ✔ →
   **Releases** → **SK-Juridico-Instalar.exe** (ou o `SK-Juridico-sem-instalar.exe`).
4. Abriu o programa → ele liga o motor → a tela aparece já funcionando. Sem terminal.

- **Seus dados:** `C:\Users\<você>\SK-Juridico\dados` (fácil de achar e de copiar para o HD).
  Sem banco, salva no arquivo `sk-juridico-local-data.json` dessa pasta. Com banco: **Configurações** → cole o endereço do Neon ou do Supabase.
- **Importar processo:** agora até **1 GB** por arquivo (antes 50 MB).
- **Voz Francisco grátis** já vem dentro.
- **Deu erro?** O programa avisa e guarda tudo em `SK-Juridico\registro.txt` — mande esse arquivo para a IA.

---

# ⚖️ SK Jurídico 1.7.1 — versão SIMPLIFICADA (28/10)

O mesmo jurídico 1.7 (com todos os consertos de 28/10 — veja `LEIA-ME-1.7.1.md`),
só que **arrumado do jeito simples**, igual às versões que funcionavam:

```
client/    a TELA (o que você vê)
server/    o MOTOR (salva, chama a IA, consulta tribunais)
shared/    as tabelas do banco
package.json   UM só, com npm (sem pnpm)
```
As pastas de modelos do Replit que não eram usadas foram para `_sobras-do-replit/` (nada foi apagado).
O `electron/` (programa .exe antigo) ficou guardado, ainda sem ajustar para esta arrumação.

## 📱 Jeito mais fácil (sem rodar nada pesado no celular): o GitHub monta
1. No Mini SK: abra este projeto → 🐙 GitHub → mande para um repositório seu.
2. No GitHub: **Actions** → **Montar o SK Jurídico** → **Run workflow**.
3. Verde ✔ → **Artifacts**:
   - **Juridico-abre-pelo-index** → um `index.html` que abre sozinho (celular, PWA, Netlify, pen drive).
   - **Juridico-APK** → o app Android.
   - **Juridico-computador** → a versão com servidor.
   Sem servidor, o 🧩 plano B salva no aparelho e a IA fala direto com o Gemini (pede a sua chave uma vez).

## 💻 No computador (Mini SK para PC → 💻 Terminal, dentro da pasta)
```
npm install
npm run dev
```
Abra **http://localhost:5173** (o servidor fica na 8080).
Sem banco: salva no arquivo `sk-juridico-local-data.json`, aqui na pasta.
Com banco: no app, **Configurações** → cole o endereço do **Neon** ou do **Supabase**; para criar as tabelas: `npm run banco`.

Outros comandos: `npm run index` (gera a versão "abre pelo index" em `dist/index`),
`npm run build` + `npm start` (um programa só, abre em http://localhost:8080).

Deu erro? Botão 🐞 → 📋 Copiar → mande para a IA.
