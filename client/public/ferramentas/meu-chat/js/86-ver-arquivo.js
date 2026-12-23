/* =========================================================================
   Meu Chat — 86-ver-arquivo.js (19/12-A) · 👁 VER O ARQUIVO INTEIRO, SEM GASTAR IA
   Arquivo do repositório (☁️), do .zip ou do 📎 abre aqui por INTEIRO. Nada vai para a IA
   até você tocar. Daqui você escolhe:
     📋 Copiar · ➡ Para a IA (vai para a caixa, você confere e envia)
     ⌨️ Para o terminal (grava o arquivo na pasta do terminal, sem IA)
     ▶ Rodar (.sh .py .js: grava e roda no terminal) · ☁️ Repositório · ⬇ Baixar
   ========================================================================= */
(function (MC) {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const RODA = { sh: 'bash', bash: 'bash', py: 'python3', js: 'node', mjs: 'node', cjs: 'node' };
  function pCaixa(t) { const c = $('#entrada'); if (!c) return; c.value += (c.value.trim() ? '\n\n' : '') + t; c.dispatchEvent(new Event('input', { bubbles: true })); MC.aviso('➡ Foi para a caixa (~' + Math.round(t.length / 4) + ' tokens). Confira e envie.', 'ok'); }
  function ver(nome, texto) {
    nome = String(nome || 'arquivo.txt'); texto = String(texto == null ? '' : texto);
    let p = $('#painel-ver');
    if (!p) { p = document.createElement('div'); p.id = 'painel-ver'; document.body.appendChild(p); }
    const ext = (nome.split('.').pop() || '').toLowerCase(), roda = RODA[ext];
    const curto = nome.split('/').pop();
    p.innerHTML = '<div class="pv-cab"><b title="' + MC.esc(nome) + '">👁 ' + MC.esc(curto) + '</b><small>' + texto.split('\n').length + ' linhas · ~' + Math.round(texto.length / 4) + ' tokens se for para a IA</small><button class="ic" id="pv-x" aria-label="Fechar">✕</button></div>' +
      '<div class="pv-bts"><button class="bt peq" id="pv-cp">📋 Copiar</button><button class="bt peq" id="pv-ia">➡ Para a IA</button><button class="bt peq" id="pv-term">⌨️ Para o terminal</button>' +
      (roda ? '<button class="bt peq" id="pv-rodar">▶ Rodar</button>' : '') + '<button class="bt peq" id="pv-repo">☁️ Repositório</button><button class="bt peq" id="pv-baixar">⬇ Baixar</button></div>' +
      '<pre class="pv-txt"></pre>';
    p.querySelector('.pv-txt').textContent = texto;
    p.hidden = false; document.body.classList.add('pv-on');
    const fechar = () => { p.hidden = true; document.body.classList.remove('pv-on'); };
    $('#pv-x').onclick = fechar;
    $('#pv-cp').onclick = () => MC.copiar(texto);
    $('#pv-ia').onclick = () => { pCaixa('// arquivo: ' + nome + '\n```' + ext + '\n' + texto + '\n```'); fechar(); if (MC.fecharPaineis) MC.fecharPaineis(); };
    const gravar = async () => {
      if (!MC.terminal) throw new Error('terminal não carregou');
      if (!(await MC.terminal.garantir())) return '';
      const onde = await MC.terminal.arquivo(curto, texto);
      MC.aviso('⌨️ Gravado no terminal: ' + onde, 'ok'); return onde;
    };
    $('#pv-term').onclick = async () => { try { await gravar(); } catch (e) { MC.aviso('⚠ ' + e.message, 'erro'); } };
    if (roda) $('#pv-rodar').onclick = async () => { try { const onde = await gravar(); if (onde) MC.terminal.rodar(roda + ' "' + onde.replace(/^~\//, '$HOME/') + '"'); } catch (e) { MC.aviso('⚠ ' + e.message, 'erro'); } };
    $('#pv-repo').onclick = () => { fechar(); if (MC.repo && MC.repo.preencher) MC.repo.preencher(nome, texto); };
    $('#pv-baixar').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([texto], { type: 'text/plain;charset=utf-8' })); a.download = curto; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
  }
  const st = document.createElement('style');
  st.textContent = '#painel-ver{position:fixed;inset:0;z-index:60;background:var(--bg2);color:var(--tx);display:flex;flex-direction:column;padding-top:env(safe-area-inset-top)}#painel-ver[hidden]{display:none}' +
    '.pv-cab{display:flex;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px solid var(--li)}.pv-cab b{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pv-cab small{flex:1;color:var(--mu)}' +
    '.pv-bts{display:flex;flex-wrap:wrap;gap:6px;padding:6px 10px;border-bottom:1px solid var(--li)}' +
    '.pv-txt{flex:1;margin:0;overflow:auto;padding:10px;font:12.5px/1.45 ui-monospace,Consolas,monospace;white-space:pre-wrap;word-break:break-word;background:var(--bg)}';
  document.head.appendChild(st);
  MC.verArquivo = ver;
})(window.MC);
