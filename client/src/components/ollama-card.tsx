// 🦙 Ollama — IA grátis no próprio computador (ou no Termux do celular), sem chave e sem internet.
// Liga, mostra os modelos, baixa um modelo leve e põe o jurídico para usar ele ("Chave Própria").
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

type Status = { ligado: boolean; base?: string; modelos: Array<{ nome: string; tamanhoGB?: number | null }>; msg?: string; planoB?: boolean };

const SUGESTOES = [
  { nome: "llama3.2:3b", onde: "computador", nota: "bom em português, rápido (2 GB)" },
  { nome: "qwen2.5:7b", onde: "computador bom", nota: "melhor texto jurídico, precisa de 8 GB de memória (4,7 GB)" },
  { nome: "llama3.2:1b", onde: "celular", nota: "bem leve (1,3 GB)" },
  { nome: "qwen2.5:1.5b", onde: "celular", nota: "leve, bom em português (1 GB)" },
];

const BASE = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
async function chamar(caminho: string, metodo = "GET", corpo?: any): Promise<any> {
  const r = await fetch(BASE + caminho, { method: metodo, headers: corpo ? { "Content-Type": "application/json" } : {}, body: corpo ? JSON.stringify(corpo) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok && !("ligado" in j)) throw new Error(j.erro || j.message || "HTTP " + r.status);
  return j;
}

export function OllamaCard() {
  const { toast } = useToast();
  const [st, setSt] = useState<Status | null>(null);
  const [ocupado, setOcupado] = useState("");
  const [modelo, setModelo] = useState(localStorage.getItem("custom_api_key") === "ollama" ? localStorage.getItem("custom_api_model") || "" : "");
  const usando = localStorage.getItem("custom_api_key") === "ollama" && localStorage.getItem("legal_model_choice") === "custom";

  async function ver() {
    setOcupado("ver");
    try { const s = await chamar("/api/ollama/status"); setSt(s); if (s.modelos?.length && !modelo) setModelo(s.modelos[0].nome); }
    catch (e: any) { setSt({ ligado: false, modelos: [], msg: e.message }); }
    setOcupado("");
  }
  useEffect(() => { ver(); }, []);

  async function ligar() {
    setOcupado("ligar");
    try { const s = await chamar("/api/ollama/ligar", "POST"); setSt(s); toast({ title: s.msg || (s.ligado ? "Ollama ligado" : "Não liguei") }); if (s.modelos?.length && !modelo) setModelo(s.modelos[0].nome); }
    catch (e: any) { toast({ title: "Não consegui ligar", description: e.message, variant: "destructive" }); }
    setOcupado("");
  }
  async function baixar(nome: string) {
    setOcupado("baixar:" + nome);
    toast({ title: "⬇ Baixando " + nome + "…", description: "Pode demorar alguns minutos. Não feche o jurídico." });
    try { const s = await chamar("/api/ollama/baixar", "POST", { modelo: nome }); setSt(s); setModelo(nome); toast({ title: s.msg || "Baixado" }); }
    catch (e: any) { toast({ title: "Não baixou", description: e.message, variant: "destructive" }); }
    setOcupado("");
  }
  function usar() {
    if (!st?.ligado || !modelo) return;
    localStorage.setItem("custom_api_key", "ollama");
    localStorage.setItem("custom_api_url", (st.base || "http://127.0.0.1:11434") + "/v1");
    localStorage.setItem("custom_api_model", modelo);
    localStorage.setItem("legal_model_choice", "custom");
    toast({ title: "🦙 Pronto! O jurídico vai usar o Ollama (" + modelo + ")", description: "Volte para a tela principal. No seletor de IA aparece \"Chave Própria\"." });
    setSt({ ...st });
  }
  function voltarGemini() {
    localStorage.setItem("legal_model_choice", "economico");
    toast({ title: "Voltei para o Gemini" });
    setSt(st ? { ...st } : st);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">🦙 Ollama — IA grátis no seu computador</CardTitle>
        <CardDescription>
          Roda no próprio aparelho: sem chave, sem limite, sem internet. Bom para limpar e organizar processo, resumir, revisar.
          No celular use só modelo leve (o Android fecha o Termux se for pesado). Petição longa sai melhor no Gemini.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={st?.ligado ? "text-green-600 font-medium" : "text-muted-foreground"}>
            {st === null ? "Verificando…" : st.ligado ? "✅ Ligado" + (st.modelos.length ? " · " + st.modelos.length + " modelo(s)" : " · nenhum modelo baixado") : "⭕ Desligado"}
          </span>
          {usando && <span className="text-xs rounded bg-green-100 dark:bg-green-900 px-2 py-0.5">em uso no jurídico</span>}
        </div>
        {st?.msg && <p className="text-xs text-muted-foreground">{st.msg}</p>}
        <div className="flex gap-2 flex-wrap">
          <Button size="sm" variant="outline" onClick={ver} disabled={!!ocupado}>🔄 Verificar</Button>
          {!st?.ligado && <Button size="sm" onClick={ligar} disabled={!!ocupado}>{ocupado === "ligar" ? "Ligando…" : "🦙 Ligar o Ollama"}</Button>}
        </div>

        {st?.ligado && st.modelos.length > 0 && (
          <div className="space-y-2">
            <label className="text-xs font-medium block">Modelo</label>
            <select className="w-full border rounded px-2 py-1.5 bg-background" value={modelo} onChange={(e) => setModelo(e.target.value)}>
              {st.modelos.map((m) => <option key={m.nome} value={m.nome}>{m.nome}{m.tamanhoGB ? " (" + m.tamanhoGB + " GB)" : ""}</option>)}
            </select>
            <div className="flex gap-2 flex-wrap">
              <Button size="sm" onClick={usar}>✅ Usar o Ollama no jurídico</Button>
              {usando && <Button size="sm" variant="outline" onClick={voltarGemini}>↩ Voltar para o Gemini</Button>}
            </div>
          </div>
        )}

        {st?.ligado && !st.planoB && (
          <details className="text-xs">
            <summary className="cursor-pointer">⬇ Baixar um modelo</summary>
            <div className="mt-2 space-y-1.5">
              {SUGESTOES.map((s) => (
                <div key={s.nome} className="flex items-center gap-2 justify-between border rounded p-2">
                  <span><b>{s.nome}</b> — {s.onde}: {s.nota}</span>
                  <Button size="sm" variant="outline" disabled={!!ocupado} onClick={() => baixar(s.nome)}>{ocupado === "baixar:" + s.nome ? "Baixando…" : "⬇"}</Button>
                </div>
              ))}
            </div>
          </details>
        )}

        {!st?.ligado && (
          <p className="text-xs text-muted-foreground">
            Não tem o Ollama? No computador: instale em <a className="underline" href="https://ollama.com/download" target="_blank" rel="noopener">ollama.com/download</a> e toque em 🦙 Ligar.
            No celular: no Mini SK → 📱 Termux → 🦙 Ligar o Ollama, depois 🔄 Verificar aqui.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
