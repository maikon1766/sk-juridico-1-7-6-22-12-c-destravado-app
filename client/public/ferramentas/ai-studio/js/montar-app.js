/* AI Studio — montar-app.js (21/12-X) · 🧱 MONTAR APP: o jeito fácil de usar a receita "Montar modular".
   1) jogue os códigos (HTML, JS, zip) e um print, se quiser · 2) escreva o que o app tem que fazer · 3) ▶ Montar.
   A receita roda no terminal: faz o PLANO com o DESENHO, depois um módulo por vez, com a cara do Caça-Bug
   (nome em cima, barra de abas embaixo, 📂 importar projeto que chega em todos os módulos). */
(function () {
  'use strict';
  if (window.AIS_montarApp) return;
  const $id = (i) => document.getElementById(i);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const aviso = (t, tipo) => { try { toast(t, tipo || 'info'); } catch (e) { alert(t); } };
  let arquivos = [];
  function painel() {
    let w = $id('maPainel'); if (w) { w.remove(); return; }
    w = document.createElement('div'); w.id = 'maPainel'; w.className = 'rc-fundo';
    w.style.cssText = 'position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center';
    w.innerHTML = '<div class="rc-cx" style="max-height:92vh;overflow:auto"><div class="rc-top"><b style="flex:1">🧱 Montar app (jeito Caça-Bug)</b><button class="cb-btn" id="maX">✕</button></div>' +
      '<div style="font-size:13px;line-height:1.5;margin:4px 0 10px">A IA <b>entende que os seus códigos são EXEMPLO</b>: ela tira deles só as funções que servem e monta um app novo, sempre igual ao Caça-Bug — nome em cima, <b>barra de abas embaixo</b>, 📂 importar projeto que chega em todos os módulos. Primeiro ela mostra o <b>plano com o desenho</b>; só depois escreve.</div>' +
      '<b>1️⃣ Jogue os códigos de base</b><div style="font-size:12px;opacity:.85">HTML, JS, CSS ou .zip. Pode pôr um print (foto) de como quer a tela.</div>' +
      '<button class="cb-btn" id="maEsc" style="margin:6px 0">📂 Escolher arquivos</button><input type="file" id="maIn" multiple hidden><div id="maLista" style="font-size:12.5px;margin-bottom:10px"></div>' +
      '<b>2️⃣ O que o app tem que fazer?</b><textarea id="maQuero" rows="3" style="width:100%;margin:6px 0;padding:8px;border-radius:8px;box-sizing:border-box" placeholder="Ex.: chat simples com voz Francisco e os prontos do Testar IA"></textarea>' +
      '<input id="maNome" placeholder="Nome curto do app (ex.: meu-chat)" style="width:100%;padding:8px;border-radius:8px;box-sizing:border-box;margin-bottom:8px">' +
      '<label style="display:flex;gap:6px;align-items:center;font-size:13px;margin-bottom:10px"><input type="checkbox" id="maPerg" checked style="width:auto"> Perguntar antes de gastar (no terminal, digite <b>s</b> e Enter para seguir)</label>' +
      '<b>3️⃣</b> <button class="cb-btn" id="maIr" style="padding:10px 16px;font-weight:700">▶ Montar</button>' +
      '<div style="font-size:12px;opacity:.85;margin-top:10px">A chave da IA é a mesma das receitas (pedida no terminal só na 1ª vez, fica no aparelho). Aceita Gemini (AIza/AQ.), Claude Haiku (sk-ant-), Groq, OpenRouter ou "ollama". No fim sai a pasta <b>Download/modular-NOME</b> — veja com <b>▶ Rodar meu projeto</b>.</div></div>';
    document.body.appendChild(w);
    const lista = () => { $id('maLista').innerHTML = arquivos.length ? arquivos.map((f, i) => '📄 ' + esc(f.name) + ' <span style="opacity:.7">(' + Math.max(1, Math.round(f.size / 1024)) + ' KB)</span> <a href="#" data-tira="' + i + '">✕</a>').join('<br>') : '<span style="opacity:.7">nenhum ainda</span>'; };
    lista();
    w.onclick = (e) => {
      if (e.target === w || e.target.id === 'maX') return w.remove();
      const t = e.target.closest('[data-tira]'); if (t) { e.preventDefault(); arquivos.splice(+t.dataset.tira, 1); lista(); }
    };
    $id('maEsc').onclick = () => $id('maIn').click();
    $id('maIn').onchange = (e) => { arquivos = arquivos.concat([...e.target.files]); e.target.value = ''; lista(); };
    $id('maIr').onclick = () => {
      const quero = $id('maQuero').value.trim(), nome = $id('maNome').value.trim() || 'meu-app';
      if (!arquivos.length) return aviso('1️⃣ Escolha primeiro os códigos de base.', 'warn');
      if (!quero) return aviso('2️⃣ Escreva o que o app tem que fazer.', 'warn');
      const r = (window.AIS_RECEITAS_PRONTAS || []).find((x) => x.id === 'pr-montar_modular');
      if (!r || !window.AIS_receitas || !AIS_receitas.rodarNosArquivos) return aviso('A receita não carregou. Recarregue o AI Studio.', 'error');
      const topo = '# --- vindo da tela 🧱 Montar app ---\nimport os as _o\n_o.environ["SK_QUERO"] = ' + JSON.stringify(quero) + '\n_o.environ["SK_NOME"] = ' + JSON.stringify(nome) + '\n' + ($id('maPerg').checked ? '' : '_o.environ["SK_SIM"] = "1"\n');
      const linhas = r.code.split('\n'), r2 = Object.assign({}, r, { code: linhas[0] + '\n' + topo + linhas.slice(1).join('\n') });
      w.remove();
      aviso('🧱 Mandando para o terminal… acompanhe lá: primeiro o PLANO com o DESENHO.', 'success');
      Promise.resolve(AIS_receitas.rodarNosArquivos(r2, arquivos)).catch((er) => aviso('⚠ ' + er.message, 'error'));
    };
  }
  function botao() {
    const bar = document.querySelector('.chat-toolbar'); if (!bar) return setTimeout(botao, 500);
    if ($id('maBtn')) return;
    const b = document.createElement('button'); b.id = 'maBtn'; b.className = ($id('ftBtn') && $id('ftBtn').className) || 'cb-btn'; b.title = 'Montar um app novo, modular, jeito Caça-Bug';
    b.textContent = '🧱'; b.onclick = painel;
    const ft = $id('ftBtn'); if (ft) ft.after(b); else bar.appendChild(b);
  }
  window.AIS_montarApp = { painel };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', botao); else botao();
})();
