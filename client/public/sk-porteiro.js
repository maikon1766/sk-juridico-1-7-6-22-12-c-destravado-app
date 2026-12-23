/* =========================================================================
   SK Jurídico — sk-porteiro.js  (18/12-A)
   O "PORTEIRO": faz o papel do servidor DENTRO do app (HTML / APK).
   Fica na entrada do app (antes de tudo). Quando a tela pede /api/...,
   ele responde ali mesmo, no formato que o MANUAL descreve:
     • IA (process, stream, refine, chat, code…) → chama a IA direto com a
       chave guardada no aparelho, e devolve aos pedaços (SSE) igual o servidor.
     • Ementas, snippets, modelos, histórico, processos… → guarda no aparelho.
     • Chaves (settings/keys) → guarda no aparelho (nunca vão para o código).
     • Ler arquivo (upload/extract-text) → PDF, DOCX, TXT, HTML lidos no aparelho.
     • Jurisprudência (DataJud) → no APK sai direto; no navegador pode ser bloqueado.
     • Rota que ainda não foi convertida → devolve um ERRO ESCRITO (JSON),
       em vez da página que travava a tela.
   Nada de servidor, PM2, Docker ou nginx.
   ========================================================================= */
(function () {
  'use strict';
  if (window.__SK_PORTEIRO) return;
  const VERSAO = 'porteiro 18/12-C';
  const fetchOriginal = window.fetch.bind(window);
  const LOG = [];
  const anotar = (m, r, s) => { LOG.unshift({ quando: new Date().toLocaleTimeString('pt-BR'), m, r, s }); LOG.length = Math.min(LOG.length, 80); };

  // ───────── guardar no aparelho (tabelas fixas, uma por assunto) ─────────
  const P = 'skp:';
  const lerT = (t) => { try { return JSON.parse(localStorage.getItem(P + t) || '[]'); } catch (e) { return []; } };
  const gravarT = (t, v) => { try { localStorage.setItem(P + t, JSON.stringify(v)); } catch (e) { throw new Error('memória do aparelho cheia'); } };
  const lerO = (k, d) => { try { const v = localStorage.getItem(P + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const gravarO = (k, v) => { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch (e) {} };
  const novoId = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
  const agora = () => new Date().toISOString();

  // ───────── respostas ─────────
  const json = (obj, status) => new Response(JSON.stringify(obj), { status: status || 200, headers: { 'Content-Type': 'application/json; charset=utf-8' } });
  const erro = (msg, status) => json({ error: msg, message: msg, ok: false }, status || 400);

  // ───────── chaves ─────────
  function chaves() { return lerO('chaves', {}); }
  // manual 1.3: descobre a IA pelo começo da chave (AIza, gsk_, sk-or-, sk-ant-, pplx-, xai-…)
  function provedorDaChave(v) {
    v = String(v || '');
    if (/^AIza/.test(v) || /^AQ\.[A-Za-z0-9_-]{20,}/.test(v)) return 'gemini'; if (/^gsk_/.test(v)) return 'groq'; if (/^sk-or-/.test(v)) return 'openrouter';
    if (/^sk-ant-/.test(v)) return 'anthropic'; if (/^pplx-/.test(v)) return 'perplexity'; if (/^xai-/.test(v)) return 'xai';
    if (/^together-/.test(v)) return 'together'; if (/^sk-/.test(v)) return 'openai'; return '';
  }
  function chave(...nomes) {
    const c = chaves();
    for (const n of nomes) for (const k of Object.keys(c)) if (provedorDaChave(c[k]) === n && c[k]) return c[k];
    for (const n of nomes) { for (const k of Object.keys(c)) if (k.toLowerCase().replace(/[^a-z]/g, '').includes(n)) if (c[k]) return c[k]; }
    return '';
  }
  const mascarar = (v) => (v ? v.slice(0, 4) + '••••' + v.slice(-4) : '');

  // ───────── IA ─────────
  const ACOES = {
    minuta: 'Redija a peça/minuta completa, pronta para protocolo, com endereçamento, qualificação, DOS FATOS, DO DIREITO, DA JURISPRUDÊNCIA (se houver ementas fornecidas) e DOS PEDIDOS.',
    resumir: 'Faça um resumo estruturado: natureza, partes, fatos, fundamentos, pedidos e situação atual.',
    revisar: 'Faça uma revisão crítica: erros, pontos fracos, riscos e sugestões de melhoria.',
    refinar: 'Reescreva com linguagem jurídica mais técnica e precisa, sem mudar o sentido.',
    analisar: 'Analise riscos, teses possíveis, provas necessárias e próximos passos.',
    simplificar: 'Explique em linguagem simples, para um cliente leigo entender.',
    corrigir: 'Corrija gramática, ortografia e estilo, mantendo o conteúdo.',
    lacunas: 'Aponte omissões, lacunas e o que falta complementar.',
    'modo-estrito': 'Responda EXCLUSIVAMENTE com base no texto fornecido.',
    'modo-redacao': 'Eleve a redação ao padrão de tribunal superior.',
  };
  const AVISO_JURIS = 'Nunca invente jurisprudência, número de processo, relator ou data. Use só as ementas fornecidas; se não houver, não cite julgados.';

  function montarPedido(b) {
    let texto = b.text || b.texto || b.prompt || b.message || b.mensagem || b.input || '';
    if (!texto && Array.isArray(b.messages)) { const u = [...b.messages].reverse().find((m) => m.role === 'user'); texto = u ? (u.content || '') : ''; }
    const acao = b.action || b.acao || '';
    let instr = ACOES[acao] || '';
    if (b.customActionId) { const ca = lerT('custom-actions').find((x) => x.id === b.customActionId); if (ca) instr = ca.prompt || ca.instrucao || ca.texto || instr; }
    const ids = b.ementaIds || b.ementas || [];
    let ementas = '';
    if (Array.isArray(ids) && ids.length) {
      const todas = lerT('ementas'); const usar = ids.map((id) => (typeof id === 'object' ? id : todas.find((e) => e.id === id))).filter(Boolean);
      if (usar.length) ementas = '\n\n=== EMENTAS DE REFERÊNCIA — CITE-AS LITERALMENTE NA SEÇÃO DA JURISPRUDÊNCIA ===\n' + usar.map((e, i) => (i + 1) + '. ' + (e.titulo ? e.titulo + ' — ' : '') + (e.texto || e.ementa || '')).join('\n\n') + '\n=== FIM DAS EMENTAS ===';
    }
    if (b.documento || b.document || b.currentText) texto = 'DOCUMENTO ATUAL:\n' + (b.documento || b.document || b.currentText) + '\n\nPEDIDO DE AJUSTE:\n' + texto;
    const sistema = [b.system || b.systemPrompt || lerO('systemPrompt', ''), instr, AVISO_JURIS, b.verbosity === 'curta' ? 'Seja conciso.' : ''].filter(Boolean).join('\n');
    const historico = Array.isArray(b.messages) ? b.messages.filter((m) => m.role !== 'system').slice(0, -1) : [];
    return { sistema, texto: texto + ementas, historico };
  }

  function escolherIA(b) {
    const m = b.model || b.modelo || lerO('modeloPadrao', 'economico');
    if (m === 'custom' || b.customKey || b.customUrl) return { tipo: 'oai', url: (b.customUrl || lerO('customUrl', '') || 'https://openrouter.ai/api/v1').replace(/\/+$/, ''), chave: b.customKey || chave('custom', 'demo', 'openrouter', 'groq', 'openai'), modelo: b.customModel || lerO('customModel', '') || 'openrouter/auto' };
    if (m === 'perplexity') return { tipo: 'oai', url: 'https://api.perplexity.ai', chave: b.perplexityKey || chave('perplexity', 'pplx'), modelo: 'sonar' };
    if (m === 'groq') return { tipo: 'oai', url: 'https://api.groq.com/openai/v1', chave: chave('groq'), modelo: 'llama-3.3-70b-versatile' };
    if (m === 'openai') return { tipo: 'oai', url: 'https://api.openai.com/v1', chave: chave('openai'), modelo: 'gpt-4o-mini' };
    if (m === 'anthropic' || m === 'claude') return { tipo: 'anthropic', chave: chave('anthropic', 'claude'), modelo: b.anthropicModel || 'claude-sonnet-4-5' };
    if (m === 'xai' || m === 'grok') return { tipo: 'oai', url: 'https://api.x.ai/v1', chave: chave('xai', 'grok'), modelo: 'grok-3-mini' };
    if (m === 'openrouter') return { tipo: 'oai', url: 'https://openrouter.ai/api/v1', chave: chave('openrouter'), modelo: lerO('customModel', '') || 'openrouter/auto' };
    if (m === 'mistral') return { tipo: 'oai', url: 'https://api.mistral.ai/v1', chave: chave('mistral'), modelo: 'mistral-small-latest' };
    if (m === 'together') return { tipo: 'oai', url: 'https://api.together.xyz/v1', chave: chave('together'), modelo: 'meta-llama/Llama-3.3-70B-Instruct-Turbo' };
    if (m === 'ollama') return { tipo: 'oai', url: (lerO('ollamaUrl', 'http://127.0.0.1:11434') + '/v1'), chave: 'ollama', modelo: b.ollamaModel || lerO('ollamaModel', 'llama3.2') };
    const gk = chave('gemini', 'google');
    if (!gk) { const alt = chave('custom', 'demo', 'openrouter'); if (alt) return { tipo: 'oai', url: (lerO('customUrl', '') || 'https://openrouter.ai/api/v1').replace(/\/+$/, ''), chave: alt, modelo: lerO('customModel', '') || 'openrouter/auto' }; const gq = chave('groq'); if (gq) return { tipo: 'oai', url: 'https://api.groq.com/openai/v1', chave: gq, modelo: 'llama-3.3-70b-versatile' }; }
    return { tipo: 'gemini', chave: gk, modelo: m === 'premium' ? 'gemini-2.5-pro' : (lerO('geminiModel', '') || 'gemini-2.5-flash') };
  }

  // lê a IA aos pedaços e chama aoPedaco(texto) para cada pedaço
  async function falarComIA(b, aoPedaco) {
    const ia = escolherIA(b), { sistema, texto, historico } = montarPedido(b);
    if (!ia.chave) throw new Error('Falta a chave da IA. Vá em Configurações → Chaves de API e salve a chave (Gemini grátis em aistudio.google.com, ou OpenRouter/Groq).');
    if (!texto.trim()) throw new Error('Texto vazio.');
    let r;
    if (ia.tipo === 'gemini') {
      const contents = historico.map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: String(m.content || '') }] }));
      contents.push({ role: 'user', parts: [{ text: texto }] });
      r = await fetchOriginal('https://generativelanguage.googleapis.com/v1beta/models/' + ia.modelo + ':streamGenerateContent?alt=sse&key=' + encodeURIComponent(ia.chave), {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents, systemInstruction: sistema ? { parts: [{ text: sistema }] } : undefined }),
      });
    } else if (ia.tipo === 'anthropic') {
      r = await fetchOriginal('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-api-key': ia.chave, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({ model: ia.modelo, max_tokens: 8000, stream: true, system: sistema || undefined, messages: historico.map((m) => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content || '') })).concat([{ role: 'user', content: texto }]) }) });
    } else {
      const messages = (sistema ? [{ role: 'system', content: sistema }] : []).concat(historico.map((m) => ({ role: m.role, content: String(m.content || '') })), [{ role: 'user', content: texto }]);
      r = await fetchOriginal(ia.url + '/chat/completions', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + ia.chave }, body: JSON.stringify({ model: ia.modelo, messages, stream: true }) });
    }
    if (!r.ok) { let t = ''; try { t = await r.text(); } catch (e) {} let msg = t; try { const j = JSON.parse(t); msg = (j.error && (j.error.message || j.error)) || j.message || t; } catch (e) {} throw new Error('IA respondeu ' + r.status + ': ' + String(msg).slice(0, 300)); }
    const leitor = r.body.getReader(), dec = new TextDecoder(); let buf = '', tudo = '';
    for (;;) {
      const { value, done } = await leitor.read(); if (done) break;
      buf += dec.decode(value, { stream: true });
      let i; while ((i = buf.indexOf('\n')) >= 0) {
        const linha = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
        if (!linha.startsWith('data:')) continue; const d = linha.slice(5).trim(); if (!d || d === '[DONE]') continue;
        try {
          const j = JSON.parse(d);
          const p = ia.tipo === 'anthropic' ? (j.type === 'content_block_delta' && j.delta && j.delta.text) || '' : ia.tipo === 'gemini' ? ((j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || []).map((x) => x.text || '').join('') : ((j.choices && j.choices[0] && (j.choices[0].delta || j.choices[0].message)) || {}).content || '';
          if (p) { tudo += p; aoPedaco(p); }
        } catch (e) {}
      }
    }
    return { texto: tudo, ia };
  }

  // devolve como o servidor devolvia: SSE  data: {"type":"chunk","content":"..."}
  function respostaSSE(b, salvarHistorico) {
    const enc = new TextEncoder();
    const corpo = new ReadableStream({
      async start(ctl) {
        const mandar = (o) => ctl.enqueue(enc.encode('data: ' + JSON.stringify(o) + '\n\n'));
        try {
          const { texto, ia } = await falarComIA(b, (p) => mandar({ type: 'chunk', content: p, text: p, delta: p }));
          if (salvarHistorico && texto) { const h = lerT('ai-history'); h.unshift({ id: novoId(), action: b.action || 'chat', input: String(b.text || b.prompt || '').slice(0, 300), result: texto, model: ia.modelo, createdAt: agora() }); gravarT('ai-history', h.slice(0, 50)); }
          mandar({ type: 'done', done: true });
        } catch (e) { mandar({ type: 'error', message: e.message, error: e.message }); }
        ctl.close();
      },
    });
    return new Response(corpo, { status: 200, headers: { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-cache' } });
  }

  // ───────── CRUD genérico (cada assunto na sua tabela) ─────────
  const TABELAS = ['ementas', 'snippets', 'custom-actions', 'ai-history', 'prompt-templates', 'doc-templates', 'processos', 'prazos', 'tags', 'tramitacao/clientes', 'tramitacao/notas', 'tramitacao/publicacoes', 'djen/clientes'];
  function crud(caminho, metodo, b) {
    for (const t of TABELAS) {
      if (caminho !== '/api/' + t && !caminho.startsWith('/api/' + t + '/')) continue;
      const resto = caminho.slice(('/api/' + t).length).replace(/^\//, ''); const id = decodeURIComponent(resto.split('/')[0] || '');
      let lista = lerT(t);
      if (metodo === 'GET') { if (!id) return json(lista); const it = lista.find((x) => String(x.id) === id); return it ? json(it) : erro('não encontrado', 404); }
      if (metodo === 'POST' && !id) { const it = Object.assign({ id: novoId(), createdAt: agora() }, b || {}); lista.unshift(it); gravarT(t, lista); return json(it, 201); }
      if ((metodo === 'PATCH' || metodo === 'PUT' || metodo === 'POST') && id) {
        const i = lista.findIndex((x) => String(x.id) === id); if (i < 0) return erro('não encontrado', 404);
        const extra = resto.split('/')[1]; if (extra === 'status' || extra === 'lida') lista[i][extra === 'lida' ? 'lida' : 'status'] = b && b.status != null ? b.status : true;
        else lista[i] = Object.assign({}, lista[i], b || {}, { id: lista[i].id, updatedAt: agora() });
        gravarT(t, lista); return json(lista[i]);
      }
      if (metodo === 'DELETE' && id) { gravarT(t, lista.filter((x) => String(x.id) !== id)); return json({ ok: true, success: true }); }
      return erro('método ' + metodo + ' não usado em /api/' + t, 405);
    }
    return null;
  }

  // ───────── ler arquivos no aparelho ─────────
  const carregados = {};
  function script(url, nome) {
    if (window[nome]) return Promise.resolve(window[nome]);
    return carregados[url] || (carregados[url] = new Promise((ok, falha) => { const s = document.createElement('script'); s.src = url; s.onload = () => ok(window[nome]); s.onerror = () => falha(new Error('sem internet para carregar o leitor (' + nome + ')')); document.head.appendChild(s); }));
  }
  async function lerArquivo(f) {
    const n = (f.name || '').toLowerCase();
    if (n.endsWith('.pdf')) {
      const pdfjs = await script('https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js', 'pdfjsLib');
      pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
      const doc = await pdfjs.getDocument({ data: await f.arrayBuffer() }).promise; let t = '';
      for (let i = 1; i <= doc.numPages; i++) { const pg = await doc.getPage(i); const c = await pg.getTextContent(); t += c.items.map((x) => x.str + (x.hasEOL ? '\n' : ' ')).join('') + '\n\n'; }
      return { text: t.trim(), pages: doc.numPages };
    }
    if (n.endsWith('.docx')) { const m = await script('https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js', 'mammoth'); const r = await m.extractRawText({ arrayBuffer: await f.arrayBuffer() }); return { text: r.value, pages: 0 }; }
    let t = await f.text();
    if (/\.(html?|xml)$/.test(n)) { const d = new DOMParser().parseFromString(t, n.endsWith('.xml') ? 'text/xml' : 'text/html'); t = (d.body || d.documentElement).textContent || ''; }
    if (n.endsWith('.rtf')) t = t.replace(/\\par[d]?/g, '\n').replace(/\{\*?\\[^{}]+}|[{}]|\\\n?[A-Za-z]+\n?(?:-?\d+)?[ ]?/g, '');
    return { text: t, pages: 0 };
  }

  // ───────── jurisprudência (DataJud CNJ) ─────────
  const CHAVE_DATAJUD_PUBLICA = 'cDZHYzlZa0JadVREZDJCendQbXY6SkJlTzNjLV9TRENyQk1RdnFKZGRQdw==';
  const INDICES = { STJ: 'api_publica_stj', STF: 'api_publica_stf', TST: 'api_publica_tst', TSE: 'api_publica_tse', STM: 'api_publica_stm', 'TRF1': 'api_publica_trf1', 'TRF2': 'api_publica_trf2', 'TRF3': 'api_publica_trf3', 'TRF4': 'api_publica_trf4', 'TRF5': 'api_publica_trf5', 'TRF6': 'api_publica_trf6', 'TJMG': 'api_publica_tjmg', 'TJSP': 'api_publica_tjsp', 'TJ-SP': 'api_publica_tjsp', 'TJ-MG': 'api_publica_tjmg' };
  async function postarFora(url, headers, corpo) {
    const CH = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.CapacitorHttp;
    if (CH) { const r = await CH.post({ url, headers, data: corpo }); return r.data; } // no APK: sem bloqueio do navegador
    const r = await fetchOriginal(url, { method: 'POST', headers, body: JSON.stringify(corpo) }); if (!r.ok) throw new Error('DataJud ' + r.status); return r.json();
  }
  async function buscarJuris(b) {
    const q = b.query || b.termo || b.q || ''; const tribs = (b.tribunais && b.tribunais.length ? b.tribunais : [b.tribunal || 'STJ']).map((t) => String(t).toUpperCase());
    const k = b.datajudKey || chave('datajud') || CHAVE_DATAJUD_PUBLICA; const res = [];
    for (const t of tribs) {
      const ind = INDICES[t] || ('api_publica_' + t.toLowerCase().replace(/[^a-z0-9]/g, ''));
      const d = await postarFora('https://api-publica.datajud.cnj.jus.br/' + ind + '/_search', { 'Content-Type': 'application/json', Authorization: 'APIKey ' + k }, { size: b.tamanho || 10, from: ((b.pagina || 1) - 1) * (b.tamanho || 10), query: /^\d[\d.\-]{14,}$/.test(q) ? { match: { numeroProcesso: q.replace(/\D/g, '') } } : { query_string: { query: q || '*' } } });
      ((d && d.hits && d.hits.hits) || []).forEach((h) => res.push(Object.assign({ tribunal: t, fonte: 'DataJud CNJ' }, h._source)));
    }
    return { resultados: res, results: res, total: res.length };
  }

  // ───────── a portaria: cada rota ─────────
  async function atender(caminho, metodo, b, original) {
    // saúde / status
    if (/^\/api\/(health|export\/health)$/.test(caminho)) return json({ status: 'ok', ok: true, modo: 'sem servidor', porteiro: VERSAO });
    if (/^\/api\/status(\/.*)?$/.test(caminho) || caminho === '/api/settings/system-status') return json({ ok: true, servidor: 'porteiro (dentro do app)', banco: 'aparelho', ia: !!(chave('gemini', 'google', 'custom', 'openrouter', 'groq', 'openai')), porteiro: VERSAO });
    if (caminho === '/api/settings/app-info') return json({ version: VERSAO, nodeVersion: 'sem servidor', platform: navigator.platform, uptime: Math.round(performance.now() / 1000), memoryMB: 0, databaseUrl: false });
    if (caminho === '/api/settings/db-status' || caminho === '/api/status/banco') return json({ connected: false, conectado: false, modo: 'aparelho', message: 'Sem banco: os dados ficam guardados neste aparelho.' });
    // chaves
    if (caminho === '/api/settings/keys' && metodo === 'GET') { const c = chaves(); return json(Object.keys(c).map((n) => ({ name: n, nome: n, value: mascarar(c[n]), masked: mascarar(c[n]), configured: !!c[n] }))); }
    if (caminho === '/api/settings/keys' && metodo === 'POST') { const c = chaves(); const v = b.value || b.valor || b.apiKey || (b.key && !b.name && /^(AIza|gsk_|sk-|pplx-|xai-|together-)/.test(b.key) ? b.key : ''); const n = b.name || b.nome || (b.key !== v && b.key) || b.chave || provedorDaChave(v) || 'custom'; if (!n) return erro('falta o nome da chave'); c[n] = v || ''; gravarO('chaves', c); return json({ ok: true, success: true, name: n }); }
    if (caminho.startsWith('/api/settings/keys/') && metodo === 'DELETE') { const c = chaves(); delete c[decodeURIComponent(caminho.split('/').pop())]; gravarO('chaves', c); return json({ ok: true }); }
    if (caminho === '/api/settings/ai-config') { if (metodo === 'GET') return json(lerO('aiConfig', {})); gravarO('aiConfig', Object.assign(lerO('aiConfig', {}), b)); ['customUrl', 'customModel', 'geminiModel', 'systemPrompt', 'modeloPadrao'].forEach((k) => { if (b[k] != null) gravarO(k, b[k]); }); if (b.customKey) { const c = chaves(); c.custom = b.customKey; gravarO('chaves', c); } return json({ ok: true }); }
    if (/^\/api\/settings\/(tts|doc-template|template)$/.test(caminho)) { const k = caminho.split('/').pop(); if (metodo === 'GET') return json(lerO(k, {})); gravarO(k, b); return json({ ok: true }); }
    // senha / login (no aparelho não precisa: está sempre "entrado")
    if (/^\/api\/(settings\/(password|app-password)|auth\/check|auth\/escritorio\/check)$/.test(caminho) && metodo === 'GET') return json({ configured: false, hasPassword: false, authenticated: true, ok: true, logado: true });
    if (/^\/api\/(settings\/(login|logout|password|app-password)|auth\/logout)$/.test(caminho)) return json({ ok: true, success: true, authenticated: true });
    // manual 1.4: conta (no aparelho: um usuário só, sempre entrado)
    if (/^\/api\/auth\/(register|login|refresh)$/.test(caminho)) { const u = Object.assign(lerO('usuario', { id: 'local', nome: 'Advogado' }), b.nome || b.name ? { nome: b.nome || b.name } : {}, b.email ? { email: b.email } : {}); delete u.senha; delete u.password; gravarO('usuario', u); return json({ ok: true, token: 'aparelho', user: u, usuario: u }); }
    if (caminho === '/api/auth/me' || caminho === '/api/auth/escritorio/perfil') return json(Object.assign({ id: 'local', nome: 'Advogado' }, lerO('usuario', {})));
    if (caminho === '/api/prazos/alertas') { const lim = Date.now() + 48 * 3600e3; return json(lerT('prazos').filter((p) => { const d = Date.parse(p.dataLimite || p.data || p.prazo || ''); return d && d <= lim && p.status !== 'cumprido'; })); }
    if (/^\/api\/(prazos\/notificar|fcm\/subscribe|prazos\/fcm\/token)$/.test(caminho)) return json({ ok: true, aviso: 'Aviso no celular (push) precisa de servidor; os prazos ficam salvos aqui.' });
    // IA aos pedaços
    if (/^\/api\/(ai\/(process|stream|refine|code|code-refine|chat)|chat|code-assistant)$/.test(caminho)) return respostaSSE(b, /process|stream/.test(caminho));
    if (/^\/api\/ai\/(voice-query|translate|analyze-risk|suggest-actions)$/.test(caminho) || caminho === '/api/ai') {
      const extra = { 'voice-query': 'Responda de forma curta, como numa conversa.', translate: 'Traduza o texto.', 'analyze-risk': 'Analise os riscos contratuais.', 'suggest-actions': 'Sugira as próximas ações processuais.' }[caminho.split('/').pop()] || '';
      const { texto } = await falarComIA(Object.assign({}, b, { system: [b.system, extra].filter(Boolean).join('\n') }), () => {});
      return json({ text: texto, result: texto, response: texto, content: texto });
    }
    if (caminho === '/api/ai/models') { const ia = escolherIA(b); return json({ models: [ia.modelo], modelos: [ia.modelo] }); }
    // ler arquivo
    if (caminho === '/api/upload/extract-text' || caminho === '/api/upload' || caminho === '/api/previdenciario/extrair') {
      let fs = [];
      if (b instanceof FormData) fs = [...b.getAll('files[]'), ...b.getAll('files'), ...b.getAll('file')].filter((x) => x && x.name);
      if (!fs.length) return erro('nenhum arquivo recebido');
      const partes = []; let pages = 0;
      for (const f of fs) { const r = await lerArquivo(f); partes.push(r.text); pages += r.pages; }
      return json({ text: partes.join('\n\n'), texto: partes.join('\n\n'), filename: fs[0].name, pages });
    }
    // jurisprudência
    if (/^\/api\/(jurisprudencia\/(buscar|search)|datajud\/consulta)$/.test(caminho)) { try { return json(await buscarJuris(b)); } catch (e) { return erro('A busca no DataJud foi bloqueada pelo navegador (CORS). No APK ela funciona direto. Detalhe: ' + e.message, 502); } }
    // ollama (roda no próprio aparelho/PC)
    if (caminho === '/api/ollama/status') { try { const r = await fetchOriginal(lerO('ollamaUrl', 'http://127.0.0.1:11434') + '/api/tags'); const j = await r.json(); return json({ ok: true, rodando: true, running: true, models: (j.models || []).map((m) => m.name) }); } catch (e) { return json({ ok: false, rodando: false, running: false }); } }
    // Word (.docx) gerado no aparelho, com margens ABNT
    if (/^\/api\/(export\/docx|settings\/docx|export\/word-with-template)$/.test(caminho)) {
      const h = b.html || b.content || b.conteudo || b.texto || '';
      if (!h) return erro('nenhum conteúdo para o Word');
      const lib = await script('https://cdn.jsdelivr.net/npm/html-docx-js@0.3.1/dist/html-docx.js', 'htmlDocx');
      const doc = '<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:"Times New Roman";font-size:12pt;line-height:1.5}p{text-align:justify}</style></head><body>' + h + '</body></html>';
      const blob = lib.asBlob(doc, { margins: { top: 1701, left: 1701, right: 1134, bottom: 1134 } });
      return new Response(blob, { status: 200, headers: { 'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'Content-Disposition': 'attachment; filename="' + (b.filename || b.nome || 'documento') + '.docx"' } });
    }
    // texto de um site
    if (caminho === '/api/import/url') {
      const alvo = b.url || b.link; if (!alvo) return erro('falta o endereço (url)');
      const CH = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.CapacitorHttp;
      let h = '';
      try { if (CH) h = String((await CH.get({ url: alvo })).data || ''); else h = await (await fetchOriginal(alvo)).text(); }
      catch (e) { return erro('O navegador bloqueou a leitura deste site (CORS). No APK funciona.', 502); }
      const d = new DOMParser().parseFromString(h, 'text/html'); d.querySelectorAll('script,style,noscript').forEach((x) => x.remove());
      return json({ text: (d.body ? d.body.innerText || d.body.textContent : '').replace(/\n{3,}/g, '\n\n').trim(), title: d.title, url: alvo });
    }
    // dados (CRUD)
    const c = crud(caminho, metodo, b); if (c) return c;
    // ainda não convertida: erro ESCRITO (não trava a tela com HTML)
    return erro('Esta parte ainda não funciona sem servidor (' + metodo + ' ' + caminho + '). Ela precisa ser convertida pelo manual.', 501);
  }

  async function lerCorpo(input, init) {
    const corpo = init && init.body != null ? init.body : (input instanceof Request ? await input.clone().text().catch(() => '') : '');
    if (corpo instanceof FormData) return corpo;
    if (typeof corpo === 'string' && corpo) { try { return JSON.parse(corpo); } catch (e) { return { text: corpo }; } }
    if (corpo instanceof Blob) { try { return JSON.parse(await corpo.text()); } catch (e) { return {}; } }
    if (corpo && typeof corpo === 'object' && !(corpo instanceof ArrayBuffer)) return corpo;
    return {};
  }

  if (!window.__SK_PORTEIRO_SO_FUNCOES) window.fetch = async function (input, init) {
    let url = typeof input === 'string' ? input : input instanceof URL ? input.href : (input && input.url) || '';
    let u; try { u = new URL(url, location.href); } catch (e) { return fetchOriginal(input, init); }
    const mesmoLugar = u.origin === location.origin || u.protocol === 'file:' || /^(capacitor|http):\/\/localhost$/.test(u.origin) || /replit\.(app|dev)$/.test(u.hostname);
    const i = u.pathname.indexOf('/api/');
    if (!mesmoLugar || i < 0) return fetchOriginal(input, init);
    const caminho = u.pathname.slice(i).replace(/\/+$/, '') || '/api';
    const metodo = ((init && init.method) || (input instanceof Request ? input.method : 'GET') || 'GET').toUpperCase();
    try {
      const b = metodo === 'GET' || metodo === 'HEAD' ? Object.fromEntries(u.searchParams) : await lerCorpo(input, init);
      const r = await atender(caminho, metodo, b, input);
      anotar(metodo, caminho, r.status); return r;
    } catch (e) { anotar(metodo, caminho, 'erro: ' + e.message); return erro(e.message, 500); }
  };

  // EventSource para /api/... (algumas telas usam) → avisa em vez de travar
  window.__SK_PORTEIRO = { VERSAO, LOG, chaves: { salvar(n, v) { const c = chaves(); c[n] = v; gravarO('chaves', c); }, lista: () => Object.keys(chaves()) }, atender };
  try { console.info('🚪 ' + VERSAO + ' ligado: as rotas /api/ são respondidas dentro do app.'); } catch (e) {}
})();
