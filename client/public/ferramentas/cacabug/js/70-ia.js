/* =========================================================================
   Caça-Bug — 70-ia.js · 🤖 IA
   O MEU CHAT aqui dentro: as suas chaves (Gemini, Groq, OpenRouter…), o 🦙 Ollama
   sozinho quando estiver ligado (no PC ou no Termux), voz, internet e fotos.
   Os botões 📎 colocam na caixa do chat o DIAGNÓSTICO, o PLANO, um RELATÓRIO
   guardado ou um ARQUIVO do projeto — aí é só perguntar "o que está errado?".
   ========================================================================= */
(function (SK) {
  'use strict';
  let pronto = false, fila = [], box = null;
  const quadro = () => box && box.querySelector('#ia-quadro');
  window.addEventListener('message', (e) => {
    const q0 = quadro(); if (!e.data || !e.data.labChatPronto || !q0 || e.source !== q0.contentWindow) return; // 2.17: só o nosso chat
    pronto = true; const f = fila; fila = []; f.forEach(mandar);
  });
  function mandar(msg) { const q = quadro(); if (!q || !pronto) { fila.push(msg); return; } q.contentWindow.postMessage({ labMsg: msg }, '*'); } // vai só para o nosso quadro (srcdoc/arquivo não tem endereço)

  // 🔒 chaves e senhas que aparecerem no texto vão escondidas para a IA
  const esconderChaves = (t) => String(t || '').replace(/\b(AIza[0-9A-Za-z_\-]{20,}|AQ\.[0-9A-Za-z_\-]{20,}|sk-(?:ant-|proj-|or-v1-)?[0-9A-Za-z_\-]{16,}|gsk_[0-9A-Za-z]{20,}|ghp_[0-9A-Za-z]{20,}|github_pat_[0-9A-Za-z_]{20,}|xai-[0-9A-Za-z]{20,}|pplx-[0-9A-Za-z]{20,}|eyJ[0-9A-Za-z_\-]{20,}\.[0-9A-Za-z_\-]{10,}\.[0-9A-Za-z_\-]{10,})/g, (k) => k.slice(0, 4) + '•••(escondida)')
    .replace(/(postgres(?:ql)?:\/\/[^:\s]+:)[^@\s]+@/gi, '$1•••@');
  /** Coloca o texto na caixa do chat (abre a aba 🤖 IA se precisar). */
  function colar(titulo, texto) {
    if (!box || box.closest('.tela').hidden) SK.app.irPara('ia');
    texto = esconderChaves(texto); const n = texto.length;
    const aviso = n > 60000 ? '\n\n(⚠ texto grande: ' + Math.round(n / 1000) + ' mil letras — o 🦙 Ollama pequeno pode não aguentar tudo; o Gemini aguenta)' : '';
    mandar({ texto: '### ' + titulo + '\n\n' + texto + aviso + '\n\n---\nMinha pergunta: o que está errado e como conserto? (passos simples)', juntar: true });
    SK.toast('📎 ' + titulo + ' foi para a caixa do chat. Agora é só mandar (ou mudar a pergunta).', 'ok');
  }

  const DEC = new TextDecoder('utf-8');
  const BIN = /\.(png|jpe?g|gif|webp|ico|bmp|avif|mp3|wav|ogg|m4a|mp4|webm|mov|pdf|zip|gz|rar|7z|apk|aab|exe|dll|so|woff2?|ttf|otf|eot|wasm|db|sqlite|docx|xlsx|pptx|jar|keystore|jks)$/i;
  function precisaProjeto() { const P = SK.projeto.ativo; if (!P) throw new Error('Escolha um projeto primeiro (aba 📁 Projetos → Usar este).'); return P; }

  // 04/12: o chat agora é o AI STUDIO (econômico, com Claude, Gemini, Groq, Ollama, Monica…),
  // com ⚖️ regras + 📌 mini resumo e o 📑 índice do zip. Dentro do Laboratório continua o Meu Chat de lá.
  // 2.9: DOIS chats, cada um com o seu papel (um só de cada, nada repetido):
  //  💬 Chat oficial = Meu Chat (memória, conversas guardadas) · ⚡ Econômico = AI Studio (vai só o que você escreve)
  const CHATS = { oficial: { url: 'ferramentas/meu-chat/index.html', nome: '💬 Chat oficial' }, eco: { url: 'ferramentas/ai-studio/index.html', nome: '⚡ Econômico' } };
  let qual = SK.pref.get('ia:chat', 'oficial'); if (!CHATS[qual]) qual = 'oficial';
  const CHAT_URL = () => CHATS[qual].url;
  // 2.17: os chats viram UM texto dentro de um .js (js/lib/chat-*.js) e abrem com srcdoc.
  // Assim funcionam fora de um site (visualizador de arquivos, file://, PWA) — antes ficavam brancos.
  const CHAT_JS = { oficial: 'js/lib/chat-oficial.js', eco: 'js/lib/chat-eco.js' };
  function carregarQuadro(q) {
    const k = qual;
    const por = () => { if (k !== qual) return; const h = window.CB_CHAT && window.CB_CHAT[k]; if (h) { q.removeAttribute('src'); q.srcdoc = h; } else q.src = CHAT_URL(); };
    if (window.CB_CHAT && window.CB_CHAT[k]) return por();
    const s = document.createElement('script'); s.src = CHAT_JS[k]; s.onload = por; s.onerror = por; document.head.appendChild(s);
  }
  function trocarChat(novo) {
    if (!CHATS[novo] || novo === qual) return; qual = novo; SK.pref.set('ia:chat', novo);
    pronto = false; const q = quadro(); if (q) { q.title = CHATS[novo].nome; carregarQuadro(q); }
    if (box) box.querySelectorAll('[data-chat]').forEach((b) => b.classList.toggle('primary', b.dataset.chat === novo));
    SK.toast(novo === 'eco' ? '⚡ Econômico (AI Studio): vai para a IA só o que você escreve e o que você 📎 mandar.' : '💬 Chat oficial (Meu Chat): com memória e conversas guardadas. Gasta mais.', 'ok');
  }
  async function acao(a) {
    if (a === 'fora') return window.open(CHAT_URL(), '_blank');
    if (a === 'diag') { const P = precisaProjeto(); const D = await SK.projeto.diagnostico(P.id); return colar('Diagnóstico do projeto "' + P.nome + '"', SK.app.textoDiag(P, D)); }
    if (a === 'plano') {
      const P = precisaProjeto(); SK.toast('⏳ Lendo todos os arquivos…');
      const D = await SK.projeto.diagnostico(P.id); const raiz = D.raiz || '';
      const ent = await SK.projeto.entradasDe(P.id);
      const arqs = ent.map((e) => ({ path: e.name.slice(raiz.length), text: BIN.test(e.name) || e.data.length > 3e6 ? null : DEC.decode(e.data) }));
      return colar('Plano do projeto "' + P.nome + '"', PlanoProjeto.gerar(arqs, P.nome).md);
    }
    if (a === 'rel') {
      const L = await SK.relatorios.listar();
      if (!L.length) throw new Error('Nenhum relatório guardado ainda.');
      return escolher('📎 Qual relatório?', L.map((r) => ({ rotulo: r.ferramenta + ' · ' + r.projetoNome + ' · ' + new Date(r.data).toLocaleString('pt-BR'), fazer: () => colar(r.ferramenta + ' — ' + r.projetoNome, r.texto) })));
    }
    if (a === 'arq') {
      const P = precisaProjeto();
      const ent = (await SK.projeto.entradasDe(P.id)).filter((e) => !BIN.test(e.name) && e.data.length < 1.5e6);
      return escolher('📎 Qual arquivo?', ent.map((e) => ({ rotulo: e.name + ' (' + SK.bytes(e.data.length) + ')', fazer: () => colar('Arquivo ' + e.name + ' (projeto "' + P.nome + '")', '```\n' + DEC.decode(e.data) + '\n```') })), true);
    }
  }
  function escolher(titulo, itens, comBusca) {
    const w = document.createElement('div'); w.className = 'modal-wrap';
    w.innerHTML = '<div class="modal ia-escolha"><h3>' + SK.esc(titulo) + '</h3>' + (comBusca ? '<input class="inp" placeholder="Procurar…">' : '') + '<div class="ia-lista"></div><div class="row end"><button class="btn" data-x="no">Fechar</button></div></div>';
    document.body.appendChild(w);
    const lista = w.querySelector('.ia-lista'), busca = w.querySelector('input');
    const pintar = () => { const q = busca ? busca.value.toLowerCase() : ''; lista.innerHTML = itens.map((it, i) => it.rotulo.toLowerCase().includes(q) ? '<button class="btn small ia-item" data-i="' + i + '">' + SK.esc(it.rotulo) + '</button>' : '').join('') || '<p class="muted">Nada.</p>'; };
    if (busca) busca.oninput = pintar; pintar();
    w.addEventListener('click', (e) => {
      const b = e.target.closest('[data-i]'); if (b) { w.remove(); itens[+b.dataset.i].fazer(); return; }
      if (e.target === w || e.target.closest('[data-x]')) w.remove();
    });
  }

  // 04/12: a aba IA é o AI Studio OCUPANDO A TELA TODA (antes a explicação comia metade e o resto ficava escondido atrás da barra de baixo)
  function ajustarAltura() {
    const q = quadro(); if (!q || !box || box.closest('.tela').hidden) return;
    const nav = document.getElementById('abas');
    const baixo = nav ? nav.getBoundingClientRect().height : 0;
    const topo = q.getBoundingClientRect().top;
    q.style.height = Math.max(380, window.innerHeight - topo - baixo - 6) + 'px';
  }
  function montar(el) {
    box = el; if (el.dataset.montado) { setTimeout(ajustarAltura, 50); return; } el.dataset.montado = '1';
    el.innerHTML = '<div class="ia-barra" style="display:flex;gap:6px;overflow-x:auto;padding:2px 0 6px;scrollbar-width:none">' +
      Object.keys(CHATS).map((k) => '<button class="btn small' + (k === qual ? ' primary' : '') + '" data-chat="' + k + '">' + CHATS[k].nome + '</button>').join('') +
      '<button class="btn small" data-ia="diag" title="Põe o diagnóstico do projeto na caixa do chat">📎 Diagnóstico</button><button class="btn small" data-ia="plano">📎 Plano</button><button class="btn small" data-ia="rel">📎 Relatório</button><button class="btn small" data-ia="arq">📎 Arquivo</button><button class="btn small" data-ia="fora" title="Abrir o AI Studio sozinho, na tela inteira">↗ Tela própria</button><button class="btn small" data-ia="ajuda">❓</button></div>' +
      '<iframe id="ia-quadro" class="ia-quadro" title="' + CHATS[qual].nome + '" allow="microphone; camera; clipboard-read; clipboard-write; autoplay; fullscreen; web-share" style="min-height:0;margin:0"></iframe>';
    carregarQuadro(el.querySelector('#ia-quadro'));
    el.addEventListener('click', (e) => {
      const c = e.target.closest('[data-chat]'); if (c) return trocarChat(c.dataset.chat);
      const b = e.target.closest('[data-ia]'); if (!b) return;
      if (b.dataset.ia === 'ajuda') return SK.toast('São dois chats: 💬 Chat oficial (Meu Chat, com memória) e ⚡ Econômico (AI Studio, vai só o que você escreve). Cada um guarda as chaves no ⚙️ dele. Os 📎 põem o diagnóstico, o plano, um relatório ou um arquivo do projeto na caixa do chat. No 💻 Editor dele, 📦 Projeto abre o projeto do Caça-Bug em abas, e ▶ Rodar faz ele funcionar.', 'ok');
      acao(b.dataset.ia).catch((er) => SK.toast(er.message, 'error'));
    });
    window.addEventListener('resize', ajustarAltura);
    setTimeout(ajustarAltura, 50); setTimeout(ajustarAltura, 600);
  }
  SK.ia = { montar, colar };
})(window.SK);
