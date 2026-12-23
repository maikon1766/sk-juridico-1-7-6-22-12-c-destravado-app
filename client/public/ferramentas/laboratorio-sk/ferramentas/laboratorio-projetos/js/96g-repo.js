/* Laboratório — 96g-repo.js (05/12): ☁️ o repositório do GitHub como banco (SK_REPO).
   ⬆ manda o PROJETO ESCOLHIDO (.zip dos arquivos de texto); 📋 só a lista; ⬇ traz o que escolher e vira projeto aqui. */
(function (LB) {
  'use strict';
  if (!window.SK_REPO || !LB) return;
  const dia = () => { const d = new Date(), z = (n) => String(n).padStart(2, '0'); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + '_' + z(d.getHours()) + z(d.getMinutes()); };
  SK_REPO.instalar({
    pasta: 'laboratorio', nome: 'Laboratório', oQue: 'o projeto escolhido',
    async pacote() {
      const p = LB.projeto(LB.atual); if (!p) { LB.aviso('Escolha um projeto lá em cima primeiro.', 'erro'); return null; }
      if (!window.JSZip) throw new Error('O leitor de zip não carregou.');
      const z = new JSZip(); Object.keys(p.arquivos || {}).forEach((k) => { const a = p.arquivos[k]; if (a && a.t != null && !/(^|\/)\.env/.test(k)) z.file(k, a.t); });
      return { nome: (p.nome || 'projeto').replace(/[^\w.\- ]+/g, '_') + '_' + dia() + '.zip', blob: await z.generateAsync({ type: 'blob', compression: 'DEFLATE' }) };
    },
    async receber(nome, blob) { await LB.importarCompactado(new File([blob], nome, { type: 'application/zip' })); return nome + ' entrou no Laboratório.'; },
    botaoAntes: () => document.querySelector('[data-t="projetos"]'), classeBotao: 'aba', rotulo: '☁️ GitHub',
  });
})(window.LB);
