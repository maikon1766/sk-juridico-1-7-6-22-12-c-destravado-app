/* AI Studio — terminal-claro.js (21/12-X)
   1) No tema CLARO o terminal fica claro também (antes era sempre preto).
   2) Botão ⤢ no terminal: tela cheia / metade (no celular, a metade era pouco). */
(function () {
  'use strict';
  const st = document.createElement('style');
  st.textContent =
    ':root[data-tema="claro"] #pcTerm{background:#ffffff!important;color:#1f2328!important}' +
    ':root[data-tema="claro"] #pcTerm>div,:root[data-tema="claro"] #pcTerm .sk-acoes,:root[data-tema="claro"] #pcTerm #ptNav,:root[data-tema="claro"] #pcTerm #aisKits{background:#f3f5f8!important;color:#1f2328!important;border-color:#d0d7de!important}' +
    ':root[data-tema="claro"] #pcTerm #ptSaida{background:#ffffff!important;color:#1f2328!important}' +
    '#pcTerm.cheio{top:0!important;height:auto!important}';
  document.head.appendChild(st);
  function botao() {
    const t = document.getElementById('pcTerm'); if (!t || document.getElementById('ptCheio')) return;
    const b = document.createElement('button'); b.className = 'btn sm'; b.id = 'ptCheio'; b.textContent = '⤢'; b.title = 'Tela cheia / metade';
    let cheio = false; try { cheio = localStorage.getItem('ais_term_cheio') === '1'; } catch (e) {}
    t.classList.toggle('cheio', cheio);
    b.onclick = () => { const c = t.classList.toggle('cheio'); try { localStorage.setItem('ais_term_cheio', c ? '1' : '0'); } catch (e) {} };
    const cab = t.firstElementChild; if (cab) cab.insertBefore(b, cab.children[1] || null);
  }
  new MutationObserver(() => setTimeout(botao, 30)).observe(document.body, { childList: true });
})();
