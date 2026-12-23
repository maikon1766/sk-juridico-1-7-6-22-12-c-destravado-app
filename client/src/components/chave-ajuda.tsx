import { useEffect, useState } from "react";
import { detectar, listarModelos, lerExtras, gravarExtras, extrasParaTexto, textoParaExtras } from "@/lib/chaves";

/** Fica embaixo do campo 🔑 Chave própria: mostra quem foi reconhecido, 🔄 Ver modelos, ✏️ Prefixos e 🦙 Ollama. */
export function ChaveAjuda({ urlTestId = "input-custom-url", modeloTestId = "input-custom-model" }: { urlTestId?: string; modeloTestId?: string }) {
  const [, setTique] = useState(0);
  const [modelos, setModelos] = useState<string[]>([]);
  const [msg, setMsg] = useState("");
  const [editar, setEditar] = useState(false);
  const [texto, setTexto] = useState(() => extrasParaTexto(lerExtras()));
  useEffect(() => { const f = () => setTique((n) => n + 1); window.addEventListener("sk-chave", f); const t = setInterval(f, 1500); return () => { window.removeEventListener("sk-chave", f); clearInterval(t); }; }, []);
  const chave = localStorage.getItem("custom_api_key") || "";
  const url = localStorage.getItem("custom_api_url") || "";
  const modelo = localStorage.getItem("custom_api_model") || "";
  const p = detectar(chave);
  const pôr = (testId: string, v: string) => { const el = document.querySelector(`[data-testid='${testId}']`) as HTMLInputElement | null; if (el) el.value = v; };
  const escolher = (m: string) => { localStorage.setItem("custom_api_model", m); pôr(modeloTestId, m); setMsg("✅ Modelo escolhido: " + m); setModelos([]); window.dispatchEvent(new Event("sk-chave")); };
  const ver = async () => {
    setMsg("🔄 Perguntando ao provedor quais modelos existem hoje…"); setModelos([]);
    try { const l = await listarModelos(chave, url || (p && p.url) || ""); setModelos(l); setMsg(l.length ? "Toque num modelo para usar:" : "O provedor não mandou a lista."); }
    catch (e: any) { setMsg("⚠ " + (e?.message || e) + (/Failed to fetch|NetworkError/i.test(String(e?.message)) ? " — sem internet, ou este provedor não deixa listar pelo navegador. Escreva o modelo à mão." : "")); }
  };
  const base = (import.meta.env.BASE_URL || "/");
  return (
    <div className="mt-1 space-y-1 text-[11px]" data-testid="chave-ajuda">
      <div className={p ? "text-green-700 dark:text-green-400" : "text-amber-700 dark:text-amber-400"}>
        {chave ? (p ? <>✅ Reconhecida: <b>{p.nome}</b>{modelo ? <> · modelo <code>{modelo}</code></> : null}</> : <>⚠ Não reconheci o começo desta chave. Preencha a URL e o modelo abaixo, ou cadastre em ✏️ Prefixos.</>) : <>Cole qualquer chave: Gemini (AIza…/AQ.…), Claude (sk-ant-…), Groq (gsk_…), OpenRouter (sk-or-…), ChatGPT (sk-…), ou escreva <code>ollama</code>.</>}
      </div>
      <div className="flex flex-wrap gap-1">
        <button type="button" className="border rounded px-2 py-0.5 hover:bg-muted" onClick={ver} data-testid="btn-ver-modelos">🔄 Ver modelos</button>
        <button type="button" className="border rounded px-2 py-0.5 hover:bg-muted" onClick={() => setEditar((v) => !v)} data-testid="btn-prefixos">✏️ Prefixos</button>
        <a className="border rounded px-2 py-0.5 hover:bg-muted" href={base + "ollama.html"} data-testid="link-ollama">🦙 Procurar o Ollama</a>
      </div>
      {msg && <div className="text-muted-foreground">{msg}</div>}
      {modelos.length > 0 && (
        <div className="flex flex-wrap gap-1 max-h-40 overflow-auto">
          {modelos.map((m) => <button key={m} type="button" onClick={() => escolher(m)} className={"border rounded px-1.5 py-0.5 font-mono " + (m === modelo ? "bg-green-100 dark:bg-green-900" : "hover:bg-muted")}>{m}</button>)}
        </div>
      )}
      {editar && (
        <div className="space-y-1 border rounded p-2">
          <div className="text-muted-foreground">Um por linha: <code>começo da chave | nome | endereço | modelo</code>. Estes são olhados <b>antes</b> dos que já vêm prontos. Ex.: <code>sk-ant-api04- | Claude novo | https://api.anthropic.com/v1 | claude-sonnet-5-5</code></div>
          <textarea className="w-full min-h-[70px] font-mono text-[11px] border rounded p-1 bg-background" value={texto} onChange={(e) => setTexto(e.target.value)} data-testid="txt-prefixos" />
          <button type="button" className="border rounded px-2 py-0.5 hover:bg-muted" onClick={() => { const l = textoParaExtras(texto); gravarExtras(l); setMsg("✅ " + l.length + " prefixo(s) guardado(s) neste aparelho. Cole a chave de novo para reconhecer."); window.dispatchEvent(new Event("sk-chave")); }}>💾 Guardar prefixos</button>
        </div>
      )}
    </div>
  );
}
