// 🔑 Chave própria: reconhece QUALQUER chave pelo começo dela (prefixo).
// Se um dia mudarem o começo das chaves (igual o Claude mudou), cadastre o novo prefixo na tela
// (🔑 → ✏️ Prefixos) — fica guardado no aparelho, sem mexer no código.
import { detectarChave, PROVEDORES, GEMINI_RAPIDO, CLAUDE_MODELO, type Provedor } from "@shared/modelos-ia";
export { PROVEDORES };
export type { Provedor };

const K_EXTRAS = "sk:prefixos";
export function lerExtras(): Provedor[] {
  try { const v = JSON.parse(localStorage.getItem(K_EXTRAS) || "[]"); return Array.isArray(v) ? v : []; } catch { return []; }
}
export function gravarExtras(lista: Provedor[]) { try { localStorage.setItem(K_EXTRAS, JSON.stringify(lista)); } catch {} }
/** texto "prefixo | nome | url | modelo" (uma linha por provedor) ⇄ lista */
export function extrasParaTexto(l: Provedor[]) { return l.map((p) => [p.prefixo, p.nome, p.url, p.modelo].join(" | ")).join("\n"); }
export function textoParaExtras(t: string): Provedor[] {
  return t.split(/\r?\n/).map((l) => l.split("|").map((x) => x.trim())).filter((c) => c[0] && c[2])
    .map(([prefixo, nome, url, modelo]) => ({ prefixo, nome: nome || prefixo, url: url.replace(/\/+$/, ""), modelo: modelo || "" }));
}
export function detectar(chave: string): Provedor | null { return detectarChave(chave, lerExtras()); }

/** guarda chave + endereço + modelo do provedor reconhecido (força = troca mesmo se já tinha) */
export function aplicarChave(chave: string, forca = true): Provedor | null {
  const k = chave.trim();
  localStorage.setItem("custom_api_key", k);
  const p = detectar(k);
  if (p) {
    if (forca || !localStorage.getItem("custom_api_url")) localStorage.setItem("custom_api_url", p.url);
    if (forca || !localStorage.getItem("custom_api_model")) localStorage.setItem("custom_api_model", p.modelo);
  } else if (!k) { localStorage.removeItem("custom_api_url"); localStorage.removeItem("custom_api_model"); }
  return p;
}

/** 🔄 pergunta ao provedor quais modelos existem HOJE (assim não fica preso a nome velho) */
export async function listarModelos(chave: string, url: string): Promise<string[]> {
  const k = chave.trim(); const u = (url || "").replace(/\/+$/, "");
  if (!k || !u) throw new Error("Cole a chave primeiro.");
  let r: Response;
  if (/anthropic\.com/.test(u)) {
    r = await fetch(u + "/models?limit=100", { headers: { "x-api-key": k, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" } });
  } else if (/generativelanguage\.googleapis\.com/.test(u)) {
    r = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200", { headers: { "x-goog-api-key": k } });
  } else {
    r = await fetch(u + "/models", { headers: /^ollama/i.test(k) ? {} : { Authorization: "Bearer " + k } });
  }
  if (!r.ok) throw new Error("O provedor respondeu " + r.status + (r.status === 401 || r.status === 403 ? " (chave errada ou sem permissão)" : ""));
  const j: any = await r.json();
  const itens: any[] = j.data || j.models || [];
  return itens
    .filter((m) => !m.supportedGenerationMethods || m.supportedGenerationMethods.includes("generateContent"))
    .map((m) => String(m.id || m.name || "").replace(/^models\//, ""))
    .filter(Boolean)
    .sort((a, b) => (/flash|sonnet|mini|versatile/.test(b) ? 1 : 0) - (/flash|sonnet|mini|versatile/.test(a) ? 1 : 0) || a.localeCompare(b));
}

// 15/11: troca sozinho os nomes velhos que ficaram guardados no aparelho (Gemini 1.x/2.0 e Claude 3.x saíram do ar)
(function migrar() {
  try {
    for (const k of ["custom_api_model", "code_api_model"]) {
      const m = localStorage.getItem(k) || "";
      if (/^(models\/)?gemini-(1\.|2\.0)/.test(m)) localStorage.setItem(k, GEMINI_RAPIDO);
      else if (/^claude-(3|2|instant)/.test(m)) localStorage.setItem(k, CLAUDE_MODELO);
    }
  } catch {}
})();
