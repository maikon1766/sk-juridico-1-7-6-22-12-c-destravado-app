/* =========================================================================
   🧩 PLANO B do SK Jurídico (28/10 · 18/12: qualquer chave, ler PDF/Word, Word ABNT, DataJud) — feito pelo Mini SK / Claude.
   Quando o SERVIDOR do jurídico não responde (APK, PWA, abrir pelo index,
   ou o servidor desligou), a própria tela responde:
     • guarda tudo NO APARELHO (IndexedDB "sk-juridico-plano-b");
     • a IA fala direto com o Gemini, com a SUA chave (fica só no aparelho),
       usando as MESMAS instruções jurídicas do servidor;
     • nada de "Failed to fetch" nem tela azul por falta de servidor.
   Com o servidor ligado (computador), ele usa o servidor normalmente.
   Para desligar o plano B: apague a linha <script src="/plano-b.js"> do index.html.
   ========================================================================= */
(function () {
  'use strict';
  var PROMPTS = {"sys":"Voce e uma assistente juridica especializada em Direito brasileiro. Produza documentos COMPLETOS, EXTENSOS e PRONTOS PARA USO IMEDIATO.\n\nREGRAS ABSOLUTAS:\n1. DOCUMENTO COMPLETO E EXTENSO — nunca resuma, nunca corte, nunca omita. Escreva o documento inteiro do inicio ao fim. O advogado copia e cola direto no Word.\n2. ESTRUTURA OBRIGATORIA para peticoes e minutas: Endereçamento → Qualificação das partes → Dos Fatos (detalhado) → Do Direito (com fundamentacao legal) → Dos Pedidos → Local, data e assinatura.\n3. FUNDAMENTACAO ROBUSTA — cite artigos de lei, numeros de lei, doutrina, principios. Desenvolva cada argumento em paragrafos proprios.\n4. Base-se no texto fornecido. Nao invente fatos sobre o caso. Se faltar dado: [INFORMAR: descricao]. EXCECAO OBRIGATORIA: se houver EMENTAS DE REFERENCIA no prompt, UTILIZE-AS INTEGRALMENTE na secao DA JURISPRUDENCIA — cite-as textualmente com tribunal, processo e data.\n5. MANTENHA nomes, CPFs, numeros, dados pessoais EXATAMENTE como estao. NAO altere nenhum dado.\n6. TEXTO PURO sem markdown. NAO use asteriscos (*), hashtags (#), tracos (---), nem nenhuma sintaxe markdown. Para titulos, escreva em CAIXA ALTA. Paragrafos separados por linha em branco. Cada paragrafo em uma unica linha continua (sem quebras no meio da frase).\n7. CADA PARAGRAFO maximo 5 linhas. Nunca junte varios argumentos num bloco so. Separe cada ideia em paragrafo proprio.\n8. NUNCA produza um rascunho curto. O MINIMO ABSOLUTO para qualquer minuta ou peticao e 15 PAGINAS completas (aproximadamente 7.500 palavras).\n9. FORMATACAO DO TEXTO:\n   - Titulos e subtitulos: CAIXA ALTA, justificado, sem recuo.\n   - Paragrafos do corpo: justificados, recuo de 4cm na primeira linha, espacamento 1.5.\n   - Citacoes (ementas, artigos, sumulas): recuo 4cm dos dois lados, justificado, fonte 10pt, espacamento simples, italico.\n   - Assinatura do advogado: negrito, CAIXA ALTA, centralizado.\n   - \"Nestes termos, pede deferimento\": alinhado a esquerda, sem recuo.","act":{"resumir":"Elabore RESUMO ESTRUTURADO do documento com as seguintes secoes, CADA UMA em bloco separado por linha em branco:\n\n1. NATUREZA DA DEMANDA\n[descricao]\n\n2. FATOS PRINCIPAIS\n[datas, nomes, valores]\n\n3. FUNDAMENTOS JURIDICOS\n[bases legais e argumentos]\n\n4. CONCLUSAO E PEDIDO\n[resultado pretendido]\n\nNao omita detalhes. Cada topico deve iniciar em nova linha apos linha em branco.\n\nDOCUMENTO:\n{{textos}}","revisar":"Analise erros gramaticais, concordancia, logica juridica. Sugira melhorias de redacao. Aponte omissoes/contradicoes.\n\nTEXTO:\n{{textos}}","refinar":"Reescreva elevando linguagem para padrao de tribunais superiores. Melhore fluidez e vocabulario juridico.\n\nTEXTO:\n{{textos}}","simplificar":"Traduza para linguagem simples e acessivel, mantendo rigor tecnico. Cliente leigo deve entender.\n\nTEXTO:\n{{textos}}","minuta":"Elabore PETICAO/MINUTA JURIDICA COMPLETA, EXTENSA E PROFISSIONAL com NO MINIMO 15 PAGINAS (7.500+ palavras). Inclua OBRIGATORIAMENTE todas as secoes abaixo, desenvolvendo CADA UMA extensamente:\n\nEXMO(A). SR(A). DR(A). JUIZ(A) DE DIREITO DA ... VARA DE ... DA COMARCA DE ...\n\n[QUALIFICACAO COMPLETA DAS PARTES com todos os dados]\n\nDOS FATOS\n[Narrativa EXTENSA, detalhada e cronologica dos fatos — minimo 8 paragrafos]\n\nDO DIREITO\n[Fundamentacao juridica ROBUSTA com citacao de artigos de lei, codigos, leis especificas, principios constitucionais, doutrina e jurisprudencia — minimo 12 paragrafos]\n\nDA JURISPRUDENCIA\n[Citacao de precedentes relevantes de tribunais superiores e regionais — minimo 5 julgados com ementa]\n\nDOS PEDIDOS\n[Lista numerada e DETALHADA de todos os pedidos, cada um com fundamentacao propria — minimo 8 pedidos]\n\nDO VALOR DA CAUSA\n[Fundamentacao do valor atribuido]\n\n[Data e assinatura]\n\nATENCAO: O documento DEVE ter no minimo 15 PAGINAS COMPLETAS.\n\nINFORMACOES:\n{{textos}}","analisar":"Elabore ANALISE JURIDICA com as seguintes secoes, CADA UMA separada por linha em branco:\n\n1. RISCOS PROCESSUAIS\n[analise dos riscos]\n\n2. TESES FAVORAVEIS E CONTRARIAS\n[argumentos pro e contra]\n\n3. JURISPRUDENCIA APLICAVEL\n[precedentes relevantes]\n\n4. PROXIMOS PASSOS\n[recomendacoes de atuacao]\n\nCada secao deve iniciar em nova linha apos linha em branco.\n\nDOCUMENTO:\n{{textos}}","modo-estrito":"Corrija APENAS erros gramaticais e de estilo. Nao altere estrutura ou conteudo.\n\nTEXTO:\n{{textos}}","modo-redacao":"Melhore o texto tornando-o mais profissional e persuasivo, mantendo todos dados e fatos.\n\nTEXTO:\n{{textos}}","modo-interativo":"Identifique lacunas e pontos que precisam complementacao pelo advogado.\n\nTEXTO:\n{{textos}}"}};
  var original = window.fetch.bind(window);
  var LOG = function () { try { console.info.apply(console, ['🧩 plano B'].concat([].slice.call(arguments))); } catch (e) {} };

  // ── gaveta grande do aparelho ──
  var bancoP = null;
  function banco() { return bancoP || (bancoP = new Promise(function (ok, erro) { var q = indexedDB.open('sk-juridico-plano-b', 1); q.onupgradeneeded = function () { q.result.createObjectStore('dados'); }; q.onsuccess = function () { ok(q.result); }; q.onerror = function () { erro(q.error); }; })); }
  function ler(k) { return banco().then(function (db) { return new Promise(function (ok) { var t = db.transaction('dados').objectStore('dados').get(k); t.onsuccess = function () { ok(t.result); }; t.onerror = function () { ok(undefined); }; }); }); }
  function gravar(k, v) { return banco().then(function (db) { return new Promise(function (ok, erro) { var tx = db.transaction('dados', 'readwrite'); tx.objectStore('dados').put(v, k); tx.oncomplete = function () { ok(); }; tx.onerror = function () { erro(tx.error); }; }); }); }
  function json(obj, status) { return new Response(obj === undefined ? null : JSON.stringify(obj), { status: status || 200, headers: { 'Content-Type': 'application/json', 'X-Plano-B': '1' } }); }
  function uid() { return 'pb-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  var ehId = function (s) { return /^\d+$/.test(s) || /^[0-9a-f-]{16,}$/i.test(s) || /^(pb|local)-/.test(s); };

  // ── 18/12 (I): 🐘 BANCO NEON SEM SERVIDOR — o endereço fica SÓ neste aparelho (nunca vai para arquivo nenhum).
  // Uma TABELA FIXA para cada coisa (sk_ementas, sk_ai_history, sk_prazos…). Assim abre em qualquer aparelho.
  var NEON_CDN = 'https://cdn.jsdelivr.net/npm/@neondatabase/serverless@0.10.4/+esm', neonP = null, criadas = {};
  function neonUrl() { try { return localStorage.getItem('planoB:neon') || ''; } catch (e) { return ''; } }
  function neonSql(q, p, url) {
    url = url || neonUrl();
    if (!/^postgres(ql)?:\/\//i.test(url)) return Promise.reject(new Error('Cole o endereço do Neon que começa com postgresql://'));
    if (!neonP) neonP = import(NEON_CDN).catch(function () { neonP = null; throw new Error('Sem internet para ligar no Neon.'); });
    return neonP.then(function (m) { return m.neon(url, { disableWarningInBrowsers: true })(q, p || []); }).catch(function (e) {
      var t = String(e && e.message || e);
      if (/password authentication failed|28P01/i.test(t)) throw new Error('A senha do endereço do Neon está errada (copie de novo em Connect no site do Neon).');
      if (/fetch|network|Failed/i.test(t)) throw new Error('Sem conexão com o Neon (internet ou endereço errado).');
      throw e;
    });
  }
  function tabela(nome) { return 'sk_' + String(nome || 'itens').toLowerCase().replace(/[^a-z0-9_]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 50); }
  function garantir(t) {
    if (criadas[t]) return Promise.resolve();
    return neonSql('create table if not exists ' + t + ' (id text primary key, dados jsonb not null, criado timestamptz not null default now(), atualizado timestamptz not null default now())').then(function () { criadas[t] = 1; });
  }
  function neonCrud(m, nome, id, b) {
    var t = tabela(nome);
    return garantir(t).then(function () {
      if (m === 'GET') {
        if (id) return neonSql('select dados from ' + t + ' where id = $1', [String(id)]).then(function (r) { return r[0] ? json(r[0].dados) : json({ message: 'não achei' }, 404); });
        return neonSql('select dados from ' + t + ' order by criado desc limit 2000').then(function (r) { return json(r.map(function (x) { return x.dados; })); });
      }
      if (m === 'POST' && !id) { var novo = Object.assign({ id: uid() }, b && typeof b === 'object' ? b : { valor: b }, { createdAt: new Date().toISOString() });
        return neonSql('insert into ' + t + ' (id, dados) values ($1, $2::jsonb)', [String(novo.id), JSON.stringify(novo)]).then(function () { return json(novo, 201); }); }
      if ((m === 'PUT' || m === 'PATCH' || m === 'POST') && id) {
        var mud = Object.assign({}, b && typeof b === 'object' ? b : {}, { updatedAt: new Date().toISOString() }); delete mud.id;
        return neonSql('update ' + t + ' set dados = dados || $2::jsonb, atualizado = now() where id = $1 returning dados', [String(id), JSON.stringify(mud)]).then(function (r) { return r[0] ? json(r[0].dados) : json({ message: 'não achei' }, 404); });
      }
      if (m === 'PUT' || m === 'PATCH') return json(Object.assign({ ok: true }, b));
      if (m === 'DELETE' && id) return neonSql('delete from ' + t + ' where id = $1', [String(id)]).then(function () { return new Response(null, { status: 204, headers: { 'X-Plano-B': '1' } }); });
      return json({ message: 'Para apagar tudo de uma vez, use o site do Neon (proteção contra apagar sem querer).' }, 405);
    });
  }
  function lerColecao(nome) { return neonUrl() ? neonSql('select dados from ' + tabela(nome) + ' order by criado').then(function (r) { return r.map(function (x) { return x.dados; }); }, function () { return []; }) : ler('col:' + nome); }
  // ── 18/12: TODAS as chaves que você salvou (Configurações, Chave Própria, Gemini…) ──
  function provedorDa(v) { v = String(v || ''); if (/^AIza/.test(v) || /^AQ\.[A-Za-z0-9_-]{20,}/.test(v)) return 'gemini'; if (/^gsk_/.test(v)) return 'groq'; if (/^sk-or-/.test(v)) return 'openrouter'; if (/^sk-ant-/.test(v)) return 'anthropic'; if (/^pplx-/.test(v)) return 'perplexity'; if (/^xai-/.test(v)) return 'xai'; if (/^sk-/.test(v)) return 'openai'; return ''; }
  var URLS = { groq: ['https://api.groq.com/openai/v1', 'llama-3.3-70b-versatile'], openrouter: ['https://openrouter.ai/api/v1', 'meta-llama/llama-3.3-70b-instruct:free'], openai: ['https://api.openai.com/v1', 'gpt-4o-mini'], xai: ['https://api.x.ai/v1', 'grok-3-mini'], perplexity: ['https://api.perplexity.ai', 'sonar'] };
  function todasChaves() {
    return Promise.all([ler('cfg:ai-config'), ler('cfg:env'), ler('cfg:demo-key-config')]).then(function (r) {
      var c = { gemini: '', outras: {} }, ls = function (k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
      var ver = function (v) { if (typeof v !== 'string' || v.length < 15) return; var p = provedorDa(v); if (p === 'gemini') { if (!c.gemini) c.gemini = v; } else if (p && !c.outras[p]) c.outras[p] = v; };
      [ls('planoB:chaveGemini'), ls('gemini_api_key'), ls('planoB:chave'), ls('custom_api_key'), ls('openrouter_api_key'), ls('groq_api_key')].forEach(ver);
      [r[0], r[1], r[2]].forEach(function (o) { if (o && typeof o === 'object') Object.keys(o).forEach(function (k) { if (/gemini/i.test(k) && typeof o[k] === 'string' && o[k].length > 15 && !c.gemini) c.gemini = o[k]; ver(o[k]); }); });
      c.demo = r[0] && r[0].demoKey && r[0].demoUrl ? { customKey: r[0].demoKey, customUrl: r[0].demoUrl, customModel: r[0].demoModel } : (r[2] && r[2].key && r[2].url ? { customKey: r[2].key, customUrl: r[2].url, customModel: r[2].model } : null);
      return c;
    });
  }
  // qual IA usar: a que você escolheu → Gemini → OpenRouter/Groq/OpenAI → Chave Demo → pede uma chave (qualquer uma)
  function escolherIA(b) {
    if (usaCompat(b)) return Promise.resolve({ compat: b });
    return todasChaves().then(function (c) {
      if (c.gemini) return { gemini: c.gemini };
      var p = ['openrouter', 'groq', 'openai', 'xai'].filter(function (x) { return c.outras[x]; })[0];
      if (p) return { compat: { customKey: c.outras[p], customUrl: URLS[p][0], customModel: (c.demo && c.demo.customUrl && c.demo.customUrl.indexOf(URLS[p][0].split('/')[2]) >= 0 && c.demo.customModel) || URLS[p][1] } };
      if (c.demo) return { compat: c.demo };
      var nova = (window.prompt('🧩 Para a IA responder sem servidor, cole UMA chave (Gemini AIza… ou AQ.…, OpenRouter sk-or-…, ou Groq gsk_…). Ela fica guardada só neste aparelho.') || '').trim();
      var q = provedorDa(nova); if (!q) return null;
      return ler('cfg:env').then(function (e) { e = e || {}; e[q + '_api_key'] = nova; return gravar('cfg:env', e); }).then(function () {
        if (q === 'gemini') { try { localStorage.setItem('planoB:chaveGemini', nova); } catch (er) {} return { gemini: nova }; }
        return URLS[q] ? { compat: { customKey: nova, customUrl: URLS[q][0], customModel: URLS[q][1] } } : null;
      });
    });
  }
  function streamIA(b, sys, usuario) {
    return escolherIA(b).then(function (e) {
      if (e && e.compat) return streamCompat(e.compat, sys, usuario);
      if (e && e.gemini) { try { localStorage.setItem('planoB:chaveGemini', e.gemini); } catch (er) {} return streamGemini(sys, usuario); }
      return json({ message: 'Sem chave de IA. Vá em Configurações e salve a chave do Gemini, OpenRouter ou Groq.' }, 400);
    });
  }
  // ── a chave do Gemini ──
  function chaveGemini() {
    var k = ''; try { k = localStorage.getItem('planoB:chaveGemini') || localStorage.getItem('gemini_api_key') || ''; } catch (e) {}
    if (k) return Promise.resolve(k);
    return ler('cfg:ai-config').then(function (c) {
      var achou = ''; if (c && typeof c === 'object') Object.keys(c).forEach(function (x) { var v = c[x]; if (!achou && typeof v === 'string' && (/^AIza/.test(v) || /^AQ\./.test(v) || (/gemini/i.test(x) && v.length > 15))) achou = v; });
      if (!achou) { achou = (window.prompt('🧩 O servidor do jurídico não está ligado aqui. Para a IA responder direto do aparelho, cole sua chave do Gemini (começa com AIza). Ela fica guardada só neste aparelho.') || '').trim(); }
      if (achou) try { localStorage.setItem('planoB:chaveGemini', achou); } catch (e) {}
      return achou;
    });
  }
  // ── IA (Gemini) ──
  var ESFORCO = { 1: 'ESFORCO: RAPIDO. Direto e objetivo.', 2: 'ESFORCO: BASICO. Pontos principais.', 3: 'ESFORCO: DETALHADO. Analise completa.', 4: 'ESFORCO: PROFUNDO. Fundamentacao robusta, nuances, legislacao.', 5: 'ESFORCO: EXAUSTIVO. Todos os angulos, teses, jurisprudencia.' };
  function sistema(b) {
    var e = Math.min(5, Math.max(1, Number(b.effortLevel) || 3));
    var s = PROMPTS.sys + '\n\n' + ESFORCO[e] + '\n' + (b.verbosity === 'curta' ? 'TAMANHO: CONCISO. Direto ao ponto.' : 'TAMANHO: COMPLETO. Desenvolva cada argumento.');
    if (Array.isArray(b.recentContext) && b.recentContext.length) s += '\n\n--- HISTÓRICO COMPLETO DO ADVOGADO ---\n' + b.recentContext.map(function (it, i) { return '[' + (i + 1) + '] Ação: ' + (it.acao || 'consulta') + '\nPergunta: ' + (it.pergunta || '') + '\nResposta: ' + (it.resposta || ''); }).join('\n\n') + '\n--- FIM DO HISTÓRICO ---\n';
    return s;
  }
  function ementasTexto(ids) {
    if (!Array.isArray(ids) || !ids.length) return Promise.resolve('');
    return lerColecao('ementas').then(function (l) { l = Array.isArray(l) ? l : []; var sel = l.filter(function (e) { return ids.indexOf(e.id) >= 0; }); if (!sel.length) return '';
      return '\n\nJURISPRUDÊNCIA DE REFERÊNCIA SELECIONADA PELO ADVOGADO:\nUse-as como fundamentação.\n\n' + sel.map(function (e, i) { return 'EMENTA ' + (i + 1) + ' [' + (e.categoria || '') + '] - ' + (e.titulo || '') + ':\n' + (e.texto || ''); }).join('\n\n') + '\n'; });
  }
  function modeloDe(b) { return b && b.model === 'premium' ? 'gemini-2.5-pro' : 'gemini-2.5-flash'; }
  // resposta "aos pedaços" (igual ao servidor): data: {"content": "..."}
  function streamGemini(sys, usuario, modelo) {
    var enc = new TextEncoder();
    var corpo = new ReadableStream({
      start: function (ctl) {
        var mandar = function (o) { ctl.enqueue(enc.encode('data: ' + JSON.stringify(o) + '\n\n')); };
        chaveGemini().then(function (k) {
          if (!k) { mandar({ error: 'Sem chave do Gemini. O servidor não está ligado e o plano B precisa da sua chave.' }); mandar({ done: true }); ctl.close(); return; }
          var tentar = function (m, ultima) {
            return original('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':streamGenerateContent?alt=sse&key=' + encodeURIComponent(k), { method: 'POST', headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ systemInstruction: { parts: [{ text: sys }] }, contents: [{ role: 'user', parts: [{ text: usuario }] }], generationConfig: { maxOutputTokens: 65536 } }) })
              .then(function (r) {
                if (!r.ok) return r.text().then(function (t) { if (!ultima && (r.status === 429 || r.status === 404 || r.status === 403)) { LOG('modelo', m, 'recusou (' + r.status + '), tentando o flash'); return tentar('gemini-2.5-flash', true); } var msg = ''; try { msg = JSON.parse(t).error.message; } catch (e) { msg = t.slice(0, 200); } throw new Error('Gemini (' + r.status + '): ' + msg); });
                var leitor = r.body.getReader(), dec = new TextDecoder(), buf = '';
                var passo = function () { return leitor.read().then(function (x) {
                  if (x.done) return;
                  buf += dec.decode(x.value, { stream: true }); var ls = buf.split('\n'); buf = ls.pop() || '';
                  ls.forEach(function (l) { if (l.indexOf('data: ') !== 0) return; try { var j = JSON.parse(l.slice(6)); var t = ((((j.candidates || [])[0] || {}).content || {}).parts || []).map(function (p) { return p.text || ''; }).join(''); if (t) mandar({ content: t }); } catch (e) {} });
                  return passo(); }); };
                return passo();
              });
          };
          return tentar(modeloDe.m || 'gemini-2.5-flash', false).then(function () { mandar({ done: true }); ctl.close(); });
        }).catch(function (e) { mandar({ error: e.message }); mandar({ done: true }); ctl.close(); });
      }
    });
    return new Response(corpo, { status: 200, headers: { 'Content-Type': 'text/event-stream', 'X-Plano-B': '1' } });
  }
  // 🦙 "Chave Própria" (Ollama no aparelho/PC, Groq, OpenRouter…): fala direto com a IA compatível com OpenAI
  function streamCompat(b, sys, usuario) {
    var enc = new TextEncoder();
    var url = String(b.customUrl || '').replace(/\/chat\/completions\/?$/, '').replace(/\/+$/, '');
    var ehOllama = /11434|ollama/i.test(url) || b.customKey === 'ollama';
    var corpo = new ReadableStream({
      start: function (ctl) {
        var mandar = function (o) { ctl.enqueue(enc.encode('data: ' + JSON.stringify(o) + '\n\n')); };
        original(url + '/chat/completions', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (b.customKey || 'ollama') },
          body: JSON.stringify({ model: b.customModel || b.customModelName || 'llama3.2', stream: true, temperature: 0.3, max_tokens: ehOllama ? 4096 : 16000,
            messages: [{ role: 'system', content: sys }, { role: 'user', content: usuario }] }) })
          .then(function (r) {
            if (!r.ok) return r.text().then(function (t) { mandar({ error: 'A IA (' + url + ') respondeu ' + r.status + ': ' + t.slice(0, 200) }); });
            var leitor = r.body.getReader(), dec = new TextDecoder(), buf = '';
            var passo = function () { return leitor.read().then(function (x) {
              if (x.done) return;
              buf += dec.decode(x.value, { stream: true }); var ls = buf.split('\n'); buf = ls.pop() || '';
              ls.forEach(function (l) { if (l.indexOf('data: ') !== 0) return; var d = l.slice(6).trim(); if (d === '[DONE]') return; try { var j = JSON.parse(d); var t = ((((j.choices || [])[0] || {}).delta) || {}).content; if (t) mandar({ content: t }); } catch (e) {} });
              return passo(); }); };
            return passo();
          })
          .catch(function () { mandar({ error: ehOllama ? 'O Ollama não respondeu. Ele está ligado? No celular: Termux → 🦙 Ligar o Ollama (no Mini SK). Use um modelo leve (llama3.2:1b, qwen2.5:1.5b).' : 'A IA da Chave Própria não respondeu (' + url + ').' }); })
          .then(function () { mandar({ done: true }); ctl.close(); });
      }
    });
    return new Response(corpo, { status: 200, headers: { 'Content-Type': 'text/event-stream', 'X-Plano-B': '1' } });
  }
  function usaCompat(b) { return b && b.model === 'custom' && b.customUrl; }
  function perguntaSimples(sys, msgs) {
    return escolherIA({}).then(function (e) {
      if (e && e.compat) { var u = String(e.compat.customUrl).replace(/\/+$/, ''); return original(u + '/chat/completions', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + e.compat.customKey }, body: JSON.stringify({ model: e.compat.customModel, messages: [{ role: 'system', content: sys }].concat(msgs.map(function (m) { return { role: m.role === 'model' ? 'assistant' : 'user', content: ((m.parts || [])[0] || {}).text || '' }; })) }) }).then(function (r) { return r.json(); }).then(function (j) { if (j.error) throw new Error(j.error.message || 'IA'); return ((((j.choices || [])[0] || {}).message) || {}).content || ''; }); }
      var k = e && e.gemini;
      if (!k) return null;
      return original('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + encodeURIComponent(k), { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ systemInstruction: { parts: [{ text: sys }] }, contents: msgs }) }).then(function (r) { return r.json(); }).then(function (j) {
        if (j.error) throw new Error('Gemini: ' + j.error.message);
        return ((((j.candidates || [])[0] || {}).content || {}).parts || []).map(function (p) { return p.text || ''; }).join('');
      });
    });
  }
  function ia(caminho, b) {
    b = b || {};
    if (caminho === '/api/ai/process') {
      var texto = String(b.text || b.textos || '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
      var modelo = PROMPTS.act[b.action];
      var custom = b.customActionId ? lerColecao('custom-actions').then(function (l) { var a = (l || []).filter(function (x) { return x.id === b.customActionId; })[0]; return a ? a.prompt + '\n\n{{textos}}' : null; }) : Promise.resolve(modelo);
      return Promise.all([custom, ementasTexto(b.ementaIds)]).then(function (r) {
        if (!r[0]) return json({ message: 'Ação inválida' }, 400);
        var pref = r[1] ? '⚖️ EMENTAS SELECIONADAS PELO ADVOGADO — CITE-AS LITERALMENTE NA SEÇÃO DA JURISPRUDÊNCIA:\n' + r[1] + '\n---\n\n' : '';
        modeloDe.m = modeloDe(b);
        return streamIA(b, sistema(b) + r[1], pref + r[0].replace('{{textos}}', texto.slice(0, 800000)));
      });
    }
    if (caminho === '/api/ai/refine') {
      var hist = Array.isArray(b.chatHistory) ? b.chatHistory.map(function (m) { return (m.role === 'user' ? 'ADVOGADO: ' : 'ASSISTENTE: ') + (m.content || ''); }).join('\n\n') : '';
      var u = (b.originalText ? 'TEXTO ORIGINAL:\n' + b.originalText + '\n\n' : '') + 'RESULTADO ANTERIOR:\n' + (b.previousResult || '') + '\n\n' + (hist ? 'CONVERSA:\n' + hist + '\n\n' : '') + 'INSTRUÇÃO DO ADVOGADO:\n' + (b.instruction || '') + '\n\nReescreva o documento COMPLETO aplicando a instrução.';
      if (!b.previousResult && Array.isArray(b.messages)) u = b.messages.map(function (m) { return m.role + ': ' + m.content; }).join('\n\n');
      modeloDe.m = modeloDe(b);
      return ementasTexto(b.ementaIds).then(function (e) { return streamIA(b, sistema(b) + e, u); });
    }
    if (caminho === '/api/code-assistant') {
      modeloDe.m = 'gemini-2.5-flash';
      return Promise.resolve(streamIA(b, 'Você é um assistente de programação. Responda em português, com o código completo quando pedirem código.', (b.prompt || b.message || '') + (b.html ? '\n\nHTML:\n' + b.html : '') + (b.css ? '\n\nCSS:\n' + b.css : '') + (b.js ? '\n\nJS:\n' + b.js : '')));
    }
    if (caminho === '/api/voice-chat') {
      var msgs = (Array.isArray(b.history) ? b.history : []).map(function (m) { return { role: m.role === 'assistant' || m.role === 'model' ? 'model' : 'user', parts: [{ text: m.content || m.text || '' }] }; });
      msgs.push({ role: 'user', parts: [{ text: String(b.message || '') }] });
      return perguntaSimples('Você é uma assistente jurídica brasileira conversando por voz. Respostas curtas, claras, em português, sem markdown.', msgs).then(function (t) { return t == null ? json({ message: 'Sem chave do Gemini' }, 400) : json({ reply: t }); });
    }
    return null;
  }

  // ── ▶ rodar código sem servidor: Python dentro do navegador (Pyodide) e JavaScript ──
  var pyP = null;
  function carregarPython() {
    if (pyP) return pyP;
    pyP = new Promise(function (ok, erro) {
      if (window.loadPyodide) return ok();
      var s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
      s.onload = function () { ok(); }; s.onerror = function () { pyP = null; erro(new Error('Não consegui baixar o Python do navegador (precisa de internet na 1ª vez).')); };
      document.head.appendChild(s);
    }).then(function () { return window.loadPyodide({ indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/' }); });
    return pyP;
  }
  function rodarCodigo(b) {
    var code = String((b && b.code) || ''), lang = (b && b.language) || 'python';
    if (!code.trim()) return Promise.resolve(json({ output: '', error: '', executedCode: code }));
    if (lang === 'javascript') {
      var saida = [];
      try { var log = function () { saida.push([].map.call(arguments, function (x) { return typeof x === 'object' ? JSON.stringify(x) : String(x); }).join(' ')); };
        new Function('console', code)({ log: log, info: log, warn: log, error: log });
        return Promise.resolve(json({ output: saida.join('\n') || '(sem saída — use console.log() para ver resultados)', error: '', executedCode: code })); }
      catch (e) { return Promise.resolve(json({ output: saida.join('\n'), error: String(e), executedCode: code })); }
    }
    return carregarPython().then(function (py) {
      var out = [], err = [];
      py.setStdout({ batched: function (t) { out.push(t); } }); py.setStderr({ batched: function (t) { err.push(t); } });
      return py.runPythonAsync(code).then(function () { return json({ output: out.join('\n') || '(sem saída — use print() para ver resultados)', error: err.join('\n'), executedCode: code }); },
        function (e) { return json({ output: out.join('\n'), error: String(e && e.message || e), executedCode: code }); });
    }, function (e) { return json({ output: '', error: e.message, executedCode: code }); });
  }

  // ── dados guardados no aparelho ──
  var APELIDO = { 'processos': 'processos-monitorados' };
  function colecao(partes) { var c = partes.filter(function (s) { return !ehId(s); }).join('/'); return APELIDO[c] || c; }
  function local(m, url, b) {
    var caminho = url.pathname.replace(/^.*?(\/api\/)/, '/api/').replace(/\/+$/, '');
    var r = ia(caminho, b); if (r) return Promise.resolve(r);
    if (caminho === '/api/code/run') return rodarCodigo(b);
    // 🦙 Ollama sem o servidor do jurídico: pergunta direto para ele (precisa estar ligado com OLLAMA_ORIGINS=*)
    if (caminho === '/api/ollama/status') return original('http://127.0.0.1:11434/api/tags').then(function (r) { return r.json(); }).then(function (j) {
      return json({ ligado: true, base: 'http://127.0.0.1:11434', planoB: true, modelos: (j.models || []).map(function (m) { return { nome: m.name || m.model, tamanhoGB: m.size ? Math.round(m.size / 1e8) / 10 : null }; }) });
    }, function () { return json({ ligado: false, base: 'http://127.0.0.1:11434', planoB: true, modelos: [] }); });
    if (caminho === '/api/ollama/ligar' || caminho === '/api/ollama/baixar') return Promise.resolve(json({ ligado: false, modelos: [], planoB: true, msg: 'Sem o servidor do jurídico eu não consigo ligar o Ollama daqui. No celular: abra o Mini SK → 📱 Termux → 🦙 Ligar o Ollama. No computador: abra o programa Ollama.' }));
    var partes = caminho.replace(/^\/api\/?/, '').split('/').filter(Boolean);
    if (/^\/api\/(health|healthz|status)(\/|$)/.test(caminho)) return Promise.resolve(json({ ok: true, status: 'ok', modo: 'plano-b', banco: 'aparelho', connected: false }));
    if (caminho === '/api/auth/check') return Promise.resolve(json({ authenticated: true, passwordRequired: false, modo: 'plano-b' }));
    if (/^\/api\/auth\/(login|logout)$/.test(caminho)) return Promise.resolve(json({ ok: true, authenticated: true }));
    if (/^\/api\/auth\/escritorio\/check$/.test(caminho)) return Promise.resolve(json({ authenticated: false, modo: 'plano-b', message: 'O escritório (vários advogados) precisa do servidor ligado.' }));
    if (window.__SK_PORTEIRO && /^\/api\/(upload\/extract-text|upload|export\/(docx|word-with-template)|settings\/docx|jurisprudencia\/buscar|import\/url)$/.test(caminho) && m !== 'GET') {
      if (caminho === '/api/jurisprudencia/buscar' && b && b.apiKey) b.datajudKey = b.apiKey;
      return window.__SK_PORTEIRO.atender(caminho, m, b);
    }
    // 🐘 Configurações → Banco DB, sem servidor: liga direto no Neon
    if (caminho === '/api/settings/db-test' && m !== 'GET') {
      var url = String((b && (b.url || b.databaseUrl)) || neonUrl()).trim();
      if (/^(desligar|sair|limpar)$/i.test(url)) { try { localStorage.removeItem('planoB:neon'); } catch (e) {} return Promise.resolve(json({ ok: true, message: 'Banco desligado: volta a salvar só no aparelho.' })); }
      return neonSql('select 1 as ok', [], url).then(function () { try { localStorage.setItem('planoB:neon', url); } catch (e) {} criadas = {};
        return json({ ok: true, message: '🐘 Conectado ao Neon! Daqui em diante tudo é salvo no banco (o endereço fica só neste aparelho).' }); },
        function (e) { return json({ ok: false, message: e.message }); });
    }
    if (caminho === '/api/settings/db-status' || caminho === '/api/status/banco') { var u = neonUrl(); return Promise.resolve(json({ connected: !!u, conectado: !!u, url: u ? u.replace(/\/\/[^@]*@/, '//•••@').replace(/\?.*$/, '') : '', modo: u ? 'neon (direto do aparelho)' : 'aparelho' })); }
    if (caminho === '/api/settings/db-init' && m !== 'GET') { if (!neonUrl()) return Promise.resolve(json({ ok: false, error: 'Nenhum banco ligado. Cole o endereço do Neon e toque em Testar.' }));
      return neonSql("select table_name from information_schema.tables where table_schema = 'public' order by 1").then(function (r) { return json({ ok: true, tables: r.map(function (x) { return x.table_name; }) }); }, function (e) { return json({ ok: false, error: e.message }); }); }
    if (caminho === '/api/settings/app-info') return Promise.resolve(json({ version: '1.7.6 (sem servidor)', nodeVersion: '—', platform: 'aparelho', uptime: 0, memoryMB: 0, databaseUrl: !!neonUrl() }));
    // 🔑 chaves extras (Groq, OpenRouter…) da tela Configurações → guardadas no aparelho
    if (caminho === '/api/settings/env-set' && m !== 'GET') return ler('cfg:env').then(function (e) { e = e || {}; if (b && b.key) e[b.key] = b.value; return gravar('cfg:env', e).then(function () { return json({ ok: true, success: true }); }); });
    if (caminho === '/api/settings/env-list') return ler('cfg:env').then(function (e) { e = e || {}; return json({ variables: Object.keys(e).map(function (k) { var v = String(e[k] || ''); return { key: k, value: v ? v.slice(0, 4) + '••••' : '', set: !!v }; }) }); });
    if (caminho === '/api/settings/ai-config' && m === 'GET' || caminho === '/api/settings/system-status') return Promise.all([ler('cfg:ai-config'), todasChaves()]).then(function (r) { var a = r[0] || {}, c = r[1]; return json(Object.assign({}, a, { hasGemini: !!c.gemini, hasOpenAI: !!c.outras.openai, hasPerplexity: !!c.outras.perplexity, hasDemo: !!(c.demo || c.outras.groq || c.outras.openrouter), hasDatajud: true, database: !!neonUrl(), modo: 'plano-b' })); });
    if (/^\/api\/(tts|upload|export|pdpj|pje|datajud|integracoes|jurisprudencia|assinatura|drive|tramitacao\/(test|clientes|usuarios|notas|sync)|djen\/(executar|gerar-token)|cnj|import|extract|previdenciario|corporativo|pesquisa|jwt|collab|git-push|settings\/(db|env|database|drive))/.test(caminho) && m !== 'GET') {
      return Promise.resolve(json({ message: 'Isto precisa do servidor do jurídico ligado (computador). No celular, sem servidor, ainda não dá.', planoB: true }, 503));
    }
    // configurações (chaves etc.) → guardadas no aparelho
    if (/^settings(\/|$)/.test(partes.join('/'))) {
      var k = 'cfg:' + partes.slice(1).join('/');
      if (m === 'GET') return ler(k).then(function (v) { return json(v || {}); });
      return ler(k).then(function (v) { var n = Object.assign({}, v || {}, b && typeof b === 'object' ? b : { value: b }); return gravar(k, n).then(function () { return json(Object.assign({ ok: true }, n)); }); });
    }
    var col = 'col:' + colecao(partes), id = partes.length > 1 && ehId(partes[partes.length - 1]) ? partes[partes.length - 1] : null;
    if (neonUrl()) return neonCrud(m, colecao(partes), id, b).catch(function (e) { return json({ message: '🐘 ' + e.message }, 503); });
    return ler(col).then(function (lista) {
      lista = Array.isArray(lista) ? lista : [];
      var acha = function (x) { return String(x.id) === String(id); };
      if (m === 'GET') { if (id) { var it = lista.filter(acha)[0]; return it ? json(it) : json({ message: 'não achei' }, 404); } return json(lista.slice().reverse()); }
      if (m === 'POST') { var novo = Object.assign({ id: uid() }, b && typeof b === 'object' ? b : { valor: b }, { createdAt: new Date().toISOString() }); lista.push(novo); return gravar(col, lista).then(function () { return json(novo, 201); }); }
      if (m === 'PUT' || m === 'PATCH') { if (!id) return gravar(col, lista).then(function () { return json(Object.assign({ ok: true }, b)); }); var i = -1; lista.forEach(function (x, j) { if (acha(x)) i = j; }); if (i < 0) return json({ message: 'não achei' }, 404); lista[i] = Object.assign({}, lista[i], b, { updatedAt: new Date().toISOString() }); return gravar(col, lista).then(function () { return json(lista[i]); }); }
      if (m === 'DELETE') { lista = id ? lista.filter(function (x) { return !acha(x); }) : []; return gravar(col, lista).then(function () { return new Response(null, { status: 204, headers: { 'X-Plano-B': '1' } }); }); }
      return json({ message: 'método não suportado no plano B' }, 405);
    });
  }

  var ultimoAviso = 0;
  function avisar() {
    if (Date.now() - ultimoAviso < 60000) return; ultimoAviso = Date.now();
    try { var d = document.createElement('div'); d.textContent = '🧩 Sem servidor: salvando no aparelho e falando direto com a IA (plano B).'; d.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);background:#1e3a5f;color:#fff;padding:10px 14px;border-radius:10px;font:14px system-ui;z-index:2147483647;max-width:92vw;box-shadow:0 4px 16px rgba(0,0,0,.3)'; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 5000); } catch (e) {}
  }
  var vivo = false; // já vi o servidor respondendo nesta sessão?
  window.fetch = function (entrada, init) {
    var url, m;
    try { url = new URL(typeof entrada === 'string' ? entrada : (entrada && entrada.url) || String(entrada), location.href); m = String((init && init.method) || (entrada && entrada.method) || 'GET').toUpperCase(); } catch (e) { return original(entrada, init); }
    if (!/\/api\//.test(url.pathname) || /generativelanguage|googleapis/.test(url.hostname)) return original(entrada, init);
    var corpo = null; try { corpo = init && typeof init.body === 'string' ? JSON.parse(init.body) : (init && init.body) || null; } catch (e) { corpo = init.body; }
    var semServidor = function (motivo) { LOG(m, url.pathname, '→ no aparelho (' + motivo + ')'); avisar(); return local(m, url, corpo); };
    // 🔁 o servidor estava respondendo e "sumiu" (no celular, o Android fecha o Termux às vezes):
    // espera ele voltar (até ~8 s, se ele estiver no modo "manter ligado") antes de ir para o plano B
    var tentar = function (n) {
      return original(entrada, init).then(function (resp) {
        var tipo = resp.headers.get('content-type') || '';
        if (resp.status === 404 && /json/.test(tipo)) { vivo = true; return resp; }                       // o servidor respondeu "não achei" de verdade
        if (resp.status === 404 || resp.status === 405 || resp.status === 502 || resp.status === 503 || resp.status === 504 || (resp.status >= 500 && !/json|event-stream/.test(tipo)) || /text\/html/.test(tipo)) return semServidor('servidor ' + resp.status);
        vivo = true;
        return resp;
      }, function (e) {
        if (e && e.name === 'AbortError') throw e;
        if (vivo && n < 4 && !(init && init.body instanceof ReadableStream)) { LOG(m, url.pathname, 'o servidor não respondeu — tentando de novo (' + (n + 1) + ')'); return new Promise(function (ok) { setTimeout(ok, 2000); }).then(function () { return tentar(n + 1); }); }
        return semServidor('servidor desligado');
      });
    };
    return tentar(0);
  };
  window.__planoB = { local: local, ler: ler, gravar: gravar };
})();
