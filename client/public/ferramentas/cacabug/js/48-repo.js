/* Caça-Bug — 48-repo.js (05/12): ☁️ o repositório do GitHub como banco (SK_REPO).
   ⬆ manda o PROJETO EM USO (.zip, sem senhas .env); 📋 só a lista; ⬇ traz o que escolher e vira projeto aqui. */
(function (SK) {
  'use strict';
  if (!window.SK_REPO) return;
  const SEGREDO = /(^|\/)(\.env(\.[\w-]+)?|.*\.(pem|key|p12|keystore|jks))$/i;
  const dia = () => { const d = new Date(), z = (n) => String(n).padStart(2, '0'); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + '_' + z(d.getHours()) + z(d.getMinutes()); };
  SK_REPO.instalar({
    pasta: 'caca-bug', nome: 'Caça-Bug', oQue: 'o projeto em uso',
    async pacote() {
      const p = SK.projeto.ativo; if (!p) { SK.toast('Escolha um projeto em 📁 Projetos primeiro.', 'error'); return null; }
      const ent = (await SK.projeto.entradasDe(p.id)).filter((e) => !SEGREDO.test(e.name) && !/(^|\/)node_modules\//.test(e.name));
      return { nome: (p.nome || 'projeto').replace(/\.zip$/i, '') + '_' + dia() + '.zip', blob: await SK.zip.write(ent) };
    },
    async receber(nome, blob) { await window.__receber(new File([blob], nome, { type: 'application/zip' })); return nome + ' virou projeto aqui (está em uso).'; },
    botaoAntes: () => document.getElementById('topo-proj'), classeBotao: 'chip', rotulo: '☁️',
  });
})(window.SK);
