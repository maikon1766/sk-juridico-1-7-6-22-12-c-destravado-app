/* =========================================================================
   Assistente Jurídico — 23-processar-abas.js (17/12-AP)
   ⚡ PROCESSAR EM ABAS (igual o CodeLens): em vez de tudo empilhado numa
   tela comprida, uma faixa de abas em cima:
     📄 Processo · 📝 Resultado · 💬 Conversa · 📁 Arquivos · ⌨️ Terminal · ▦ Tudo
   • Cada aba mostra só a sua parte; trocar ESCONDE a outra, e ao voltar ela
     está do jeito que ficou (o texto, o resultado, o terminal ligado).
   • Quando a IA começa a escrever, ele pula sozinho para 📝 Resultado.
   • 💬 Conversa e 📁 Arquivos são as mesmas de antes (as suas conversas e
     os seus documentos), só que aqui dentro, sem sair do processo.
   • ▦ Tudo = o jeito antigo (tudo empilhado).
   ========================================================================= */
(function (J) {
  'use strict';
  const ABAS = [['processo', '📄', 'Processo'], ['resultado', '📝', 'Resultado'], ['conversa', '💬', 'Conversa'], ['arquivos', '📁', 'Arquivos'], ['terminal', '⌨️', 'Terminal'], ['tudo', '▦', 'Tudo']];
  const HOSPEDES = { conversa: 'painel-conversa', arquivos: 'painel-documentos' };
  let painel = null, atual = J.pref.get('processarAba2', 'tudo'), faixa = null;

  const st = document.createElement('style');
  st.textContent =
    '.pa-faixa{position:sticky;top:0;z-index:30;display:flex;gap:4px;overflow-x:auto;padding:6px 2px;margin:-4px 0 10px;background:var(--bg);border-bottom:1px solid var(--linha);scrollbar-width:none}' +
    '.pa-faixa::-webkit-scrollbar{display:none}' +
    '.pa-faixa button{flex:0 0 auto;display:flex;align-items:center;gap:5px;padding:8px 12px;border-radius:10px 10px 0 0;border:1px solid transparent;border-bottom:0;background:none;color:inherit;font:inherit;font-size:14px;opacity:.75;cursor:pointer;white-space:nowrap}' +
    '.pa-faixa button.on{opacity:1;font-weight:700;border-color:var(--linha);background:var(--papel);box-shadow:inset 0 3px 0 var(--ouro)}' +
    '.pa-faixa button .pa-n{font-size:11px;padding:0 6px;border-radius:9px;background:var(--ouro);color:#000}' +
    '#painel-processar:not([data-pa=tudo]) > [data-pa-g]{display:none}' +
    '#painel-processar[data-pa=processo] > [data-pa-g=processo],#painel-processar[data-pa=resultado] > [data-pa-g=resultado],#painel-processar[data-pa=terminal] > [data-pa-g=terminal],#painel-processar[data-pa=conversa] > [data-pa-g=conversa],#painel-processar[data-pa=arquivos] > [data-pa-g=arquivos]{display:block}' +
    '#painel-processar[data-pa=tudo] > [data-pa-g=conversa],#painel-processar[data-pa=tudo] > [data-pa-g=arquivos],#painel-processar[data-pa=tudo] > [data-pa-g=vazio],#painel-processar[data-pa=tudo] > #pa-vazio-resultado,#painel-processar[data-pa=tudo] > #pa-vazio-terminal{display:none}' +
        '#painel-processar[data-pa=resultado] #pr-saida[hidden]{display:none}';
  document.head.appendChild(st);

  // cada pedaço do ⚡ Processar ganha o seu grupo (aba)
  function agrupar() {
    if (!painel) return;
    [...painel.children].forEach((c) => {
      if (c === faixa || c.dataset.paG) return;
      if (c.id === 'pr-saida') c.dataset.paG = 'resultado';
      else if (c.id === 'tp-card') c.dataset.paG = 'terminal';
      else if (c.id === 'pa-vazio-resultado') c.dataset.paG = 'vazio';
      else if (c.id === 'pa-vazio-terminal') c.dataset.paG = 'terminal';
      else c.dataset.paG = 'processo';
    });
    const tem = (id) => { const e = document.getElementById(id); return e && painel.contains(e); };
    // aba sem nada ainda: um recadinho no lugar
    const v = document.getElementById('pa-vazio-resultado'), saida = document.getElementById('pr-saida');
    if (v) v.dataset.paG = saida && !saida.hidden ? 'vazio' : 'resultado';
    const vt = document.getElementById('pa-vazio-terminal');
    if (vt) vt.dataset.paG = tem('tp-card') ? 'vazio' : 'terminal';
  }

  function recados() {
    if (!document.getElementById('pa-vazio-resultado')) {
      const d = document.createElement('div'); d.className = 'cartao'; d.id = 'pa-vazio-resultado';
      d.innerHTML = '<h2>📝 Resultado</h2><p class="mut">Ainda não tem resultado. Vá em <b>📄 Processo</b>, cole o texto e toque num botão (ex.: Resumo). Quando a IA começar a escrever, esta aba abre sozinha.</p><button class="bt" data-pa-ir="processo">📄 Ir para o Processo</button>';
      painel.appendChild(d);
    }
    if (!document.getElementById('pa-vazio-terminal')) {
      const d = document.createElement('div'); d.className = 'cartao'; d.id = 'pa-vazio-terminal';
      d.innerHTML = '<h2>⌨️ Terminal</h2><p class="mut">O terminal de verdade aparece aqui quando o jurídico é aberto pelo <b>programa do PC</b> (ícone na Área de Trabalho). No celular, o terminal é o do <b>⚡ AI Studio</b> (Termux).</p><button class="bt forte" id="pa-ais-term">⚡ Abrir o terminal do AI Studio</button>';
      painel.appendChild(d);
      d.querySelector('#pa-ais-term').onclick = () => {
        J.ferramentas.abrir('aistudio');
        let n = 0; const t = () => { const f = document.querySelector('iframe[data-arq*="ai-studio"]'); try { const w = f && f.contentWindow; if (w && w.PC_EXTRAS) { if (!w.document.getElementById('pcTerm')) w.PC_EXTRAS.abrirTerminal(); return; } } catch (e) {} if (++n < 20) setTimeout(t, 300); }; setTimeout(t, 600);
      };
    }
  }

  // 💬 Conversa e 📁 Arquivos: as partes de sempre, hospedadas aqui dentro
  function hospedar() {
    for (const [g, id] of Object.entries(HOSPEDES)) {
      const s = document.getElementById(id); if (!s || s.parentNode === painel) continue;
      s.dataset.paG = g; painel.appendChild(s);
    }
  }

  function ir(nova) {
    if (!painel) return;
    atual = nova; J.pref.set('processarAba2', nova);
    hospedar(); agrupar();
    painel.dataset.pa = nova;
    for (const id of Object.values(HOSPEDES)) { const s = document.getElementById(id); if (s) s.classList.add('ativo'); }
    faixa.querySelectorAll('[data-pa]').forEach((b) => b.classList.toggle('on', b.dataset.pa === nova));
    const b = faixa.querySelector('[data-pa="' + nova + '"]'); if (b) b.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    if (nova === 'conversa') { const i = document.querySelector('#painel-conversa textarea'); if (i && matchMedia('(min-width:800px)').matches) i.focus(); }
  }

  function grudar() {
    if (!faixa) return; const t = document.querySelector('.topo'), a = document.getElementById('abas');
    let h = 0; [t, a].forEach((e) => { if (e && getComputedStyle(e).position === 'sticky') h = Math.max(h, e.getBoundingClientRect().bottom); });
    faixa.style.top = Math.max(0, Math.round(h)) + 'px';
  }
  function contar() {
    const s = document.getElementById('pr-saida'), b = faixa && faixa.querySelector('[data-pa=resultado] .pa-n');
    if (b) b.hidden = !(s && !s.hidden);
  }

  function montar() {
    painel = document.getElementById('painel-processar');
    if (!painel || faixa) return;
    faixa = document.createElement('div'); faixa.className = 'pa-faixa'; faixa.setAttribute('role', 'tablist');
    faixa.innerHTML = ABAS.map(([k, i, t]) => '<button type="button" data-pa="' + k + '" role="tab">' + i + ' ' + t + (k === 'resultado' ? ' <span class="pa-n" hidden>1</span>' : '') + '</button>').join('');
    painel.insertBefore(faixa, painel.firstChild);
    faixa.onclick = (e) => { const b = e.target.closest('[data-pa]'); if (b) ir(b.dataset.pa); };
    painel.addEventListener('click', (e) => { const b = e.target.closest('[data-pa-ir]'); if (b) ir(b.dataset.paIr); });
    recados(); hospedar(); agrupar();
    // 📝 quando a IA começa a escrever, pula para o Resultado
    const saida = document.getElementById('pr-saida');
    if (saida) new MutationObserver(() => { agrupar(); contar(); if (!saida.hidden && atual !== 'tudo' && atual !== 'resultado') ir('resultado'); }).observe(saida, { attributes: true, attributeFilter: ['hidden'] });
    // pedaços que chegam depois (⌨️ terminal do PC…) entram na aba certa
    new MutationObserver(() => agrupar()).observe(painel, { childList: true });
    ir(ABAS.some((a) => a[0] === atual) ? atual : 'processo'); contar(); grudar();
    addEventListener('resize', grudar); J.on('aba', () => setTimeout(grudar, 30));
  }

  // 💬 Conversa e 📁 Documentos (a aba de cima) abrem aqui dentro
  const orig = J.abrirAba;
  J.abrirAba = (nome) => {
    if (painel && (nome === 'conversa' || nome === 'documentos')) { orig('processar'); return ir(nome === 'conversa' ? 'conversa' : 'arquivos'); }
    orig(nome);
    if (nome === 'processar' && painel) ir(atual);
  };
  // ⌨️ "abrir o terminal" (botões, receitas, ⌨️ de comando) → aba Terminal
  function ligarTerminal() {
    const T = J.terminalPC; if (!T || T._paAbas) return; T._paAbas = 1;
    const o = T.abrir; T.abrir = function () { const r = o.apply(this, arguments); if (painel && !(document.getElementById('tp-card') || {}).dataset?.flutua) ir('terminal'); return r; };
  }

  J.processarAbas = { ir, atual: () => atual };
  const comecar = () => { montar(); ligarTerminal(); setTimeout(() => { agrupar(); ligarTerminal(); }, 600); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(comecar, 120)); else setTimeout(comecar, 120);
})(window.J);
