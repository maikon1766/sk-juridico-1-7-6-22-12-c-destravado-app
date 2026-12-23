/* 📏 medidor.js (20/12) — mostra QUANTO vai para a IA em cada pedido, e deixa economizar.
   - Botãozinho 📏 no canto: toque para ver os últimos pedidos, separado em: seu texto, histórico
     escondido, ementas, conversa, e o pedido fixo do servidor (~660 tokens).
   - 🧠 Memória das respostas antigas: o jurídico mandava, em TODO pedido, as últimas 200 respostas
     inteiras ("HISTÓRICO COMPLETO DO ADVOGADO"). Aqui você escolhe: Desligada (padrão, mais barato),
     Últimas 3 (resumidas) ou Tudo (como era antes).
   Não guarda nem mostra chaves. Fica só neste aparelho. */
(function () {
  'use strict';
  if (window.__SK_MEDIDOR) return; window.__SK_MEDIDOR = true;
  var BASE_SERVIDOR = 660; // tokens do pedido fixo que o servidor junta (SYSTEM_PROMPT_BASE + instrução da ação)
  var tk = function (n) { return Math.round((n || 0) / 4); };
  var L = { get: function (k, d) { try { var v = localStorage.getItem('sk_medidor_' + k); return v == null ? d : v; } catch (e) { return d; } },
            set: function (k, v) { try { localStorage.setItem('sk_medidor_' + k, v); } catch (e) {} } };
  var memoria = function () { return L.get('memoria', 'off'); }; // off | 3 | tudo
  var reg = [];
  var tam = function (x) { if (x == null || x === '' || (Array.isArray(x) && !x.length)) return 0; try { return typeof x === 'string' ? x.length : JSON.stringify(x || '').length; } catch (e) { return 0; } };

  function economizar(corpo) {
    var m = memoria(), antes = tam(corpo.recentContext);
    if (Array.isArray(corpo.recentContext)) {
      if (m === 'off') delete corpo.recentContext;
      else if (m === '3') corpo.recentContext = corpo.recentContext.slice(0, 3).map(function (h) {
        return { acao: h.acao, pergunta: String(h.pergunta || '').slice(0, 300), resposta: String(h.resposta || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 1200) };
      });
    }
    return antes - tam(corpo.recentContext);
  }
  function medir(url, corpo, poupou) {
    var partes = [], total = 0, add = function (nome, n) { if (n > 0) { partes.push([nome, tk(n)]); total += tk(n); } };
    var ehServidor = /\/api\/ai\//.test(url);
    if (corpo && typeof corpo === 'object') {
      add('seu texto', tam(corpo.text || corpo.textos || corpo.message || corpo.prompt || corpo.instruction || ''));
      add('documento anterior', tam(corpo.previousResult || '') + tam(corpo.originalText || ''));
      add('🧠 histórico escondido', tam(corpo.recentContext));
      add('conversa', tam(corpo.messages || corpo.history || corpo.chatHistory || corpo.contents));
      if (corpo.ementaIds && corpo.ementaIds.length) partes.push(['ementas escolhidas', corpo.ementaIds.length + ' (o servidor junta o texto delas)']);
      add('instrução do sistema', tam(corpo.system || corpo.systemInstruction || ''));
      if (!partes.length) add('pedido', tam(corpo));
    }
    if (ehServidor && /process|refine|stream/.test(url)) { partes.push(['pedido fixo do servidor', BASE_SERVIDOR]); total += BASE_SERVIDOR; }
    reg.unshift({ quando: new Date(), url: url.replace(/^https?:\/\/[^/]+/, '').replace(/[?&]key=[^&]+/, '').slice(0, 60), total: total, partes: partes, poupou: tk(poupou) });
    reg = reg.slice(0, 15); pintarBotao();
  }

  var original = window.fetch.bind(window);
  window.fetch = function (entrada, init) {
    try {
      var url = typeof entrada === 'string' ? entrada : (entrada && entrada.url) || '';
      var ehIA = /\/api\/ai\/|\/api\/chat|\/api\/code-assistant|generativelanguage\.googleapis|\/chat\/completions|anthropic\.com\/v1\/messages/.test(url);
      if (ehIA && init && typeof init.body === 'string' && /^\s*\{/.test(init.body)) {
        var corpo = JSON.parse(init.body), poupou = economizar(corpo);
        init = Object.assign({}, init, { body: JSON.stringify(corpo) });
        medir(url, corpo, poupou);
      }
    } catch (e) {}
    return original(entrada, init);
  };

  /* ---------- botãozinho e painel ---------- */
  var bt, painel;
  function pintarBotao() {
    if (!document.body) return;
    if (!bt) {
      bt = document.createElement('button'); bt.type = 'button'; bt.title = 'Quanto vai para a IA (toque)';
      bt.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:99998;font:600 12px system-ui,sans-serif;padding:5px 9px;border-radius:999px;border:1px solid #d0d7de;background:#fff;color:#1f2328;box-shadow:0 1px 4px rgba(0,0,0,.15);opacity:.9';
      bt.onclick = abrir; document.body.appendChild(bt);
    }
    var u = reg[0]; bt.textContent = '📏 ' + (u ? '~' + u.total.toLocaleString('pt-BR') + ' tokens' : 'medidor');
    if (painel && painel.style.display !== 'none') abrir(true);
  }
  function abrir(soAtualiza) {
    if (!painel) { painel = document.createElement('div'); painel.style.cssText = 'position:fixed;left:8px;right:8px;bottom:44px;max-width:520px;max-height:70vh;overflow:auto;z-index:99999;background:#fff;color:#1f2328;border:1px solid #d0d7de;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.2);padding:12px;font:14px/1.45 system-ui,sans-serif'; document.body.appendChild(painel); }
    else if (soAtualiza !== true && painel.style.display !== 'none') { painel.style.display = 'none'; return; }
    painel.style.display = 'block';
    var m = memoria(), op = function (v, t) { return '<label style="display:block;margin:3px 0"><input type="radio" name="skmem" value="' + v + '"' + (m === v ? ' checked' : '') + '> ' + t + '</label>'; };
    var h = '<div style="display:flex;align-items:center;gap:8px"><b style="flex:1">📏 Quanto vai para a IA</b><button type="button" data-x style="border:1px solid #d0d7de;background:#fff;border-radius:8px;padding:2px 8px">✕</button></div>' +
      '<div style="margin:8px 0;padding:8px;border:1px solid #d0d7de;border-radius:10px;background:#f6f8fa"><b>🧠 Memória das respostas antigas</b><div style="font-size:12px;color:#57606a">O jurídico mandava, em TODO pedido, as respostas antigas inteiras. Isso gasta muito e pode travar.</div>' +
      op('off', '<b>Desligada</b> — mais barato (recomendado)') + op('3', 'Só as <b>últimas 3</b>, resumidas') + op('tudo', 'Tudo, como era antes (caro)') + '</div>';
    if (!reg.length) h += '<p style="color:#57606a">Ainda nenhum pedido. Mande algo para a IA e toque 📏 de novo.</p>';
    reg.forEach(function (r, i) {
      h += '<div style="border-top:1px solid #eef1f4;padding:6px 0' + (i ? ';opacity:.75' : '') + '"><b>~' + r.total.toLocaleString('pt-BR') + ' tokens</b> <span style="color:#57606a;font-size:12px">' + r.quando.toLocaleTimeString('pt-BR') + ' · ' + r.url.replace(/[<>&]/g, '') + '</span>' +
        (r.poupou > 0 ? '<div style="color:#1a7f37;font-size:12px">✂️ economizou ~' + r.poupou.toLocaleString('pt-BR') + ' tokens de histórico</div>' : '') +
        '<div style="font-size:12.5px">' + r.partes.map(function (p) { return p[0] + ': <b>' + (typeof p[1] === 'number' ? '~' + p[1].toLocaleString('pt-BR') : p[1]) + '</b>'; }).join(' · ') + '</div></div>';
    });
    h += '<p style="color:#57606a;font-size:12px;margin:8px 0 0">1 token ≈ 4 letras. Gemini grátis aguenta bem até ~30 mil por pedido. Para dúvida rápida, use o Campo Livre ou o 💬 Chat Leve (manda só o que você escreve).</p>';
    painel.innerHTML = h;
    painel.querySelector('[data-x]').onclick = function () { painel.style.display = 'none'; };
    [].forEach.call(painel.querySelectorAll('input[name=skmem]'), function (r) { r.onchange = function () { L.set('memoria', r.value); }; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pintarBotao); else pintarBotao();
})();
