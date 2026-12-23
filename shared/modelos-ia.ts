// 🤖 Nomes dos modelos de IA num lugar só (15/11).
// Quando o Google ou a Anthropic mudarem os nomes, troque AQUI (ou na tela: 🔑 Chave própria → 🔄 Ver modelos).
// No servidor também dá para trocar sem mexer no código: arquivo dados/.env  →  GEMINI_RAPIDO=... / GEMINI_FORTE=... / CLAUDE_MODELO=...
const env = (typeof process !== "undefined" && (process as any).env) || {};
export const GEMINI_RAPIDO: string = env.GEMINI_RAPIDO || "gemini-3.8-flash";
export const GEMINI_FORTE: string = env.GEMINI_FORTE || "gemini-3.1-pro-preview";
export const CLAUDE_MODELO: string = env.CLAUDE_MODELO || "claude-sonnet-5-5";
// se um nome não existir mais (erro 404), tenta estes, um de cada vez
export const GEMINI_RESERVA: string[] = ["gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite", "gemini-3-flash-preview", "gemini-2.5-flash", "gemini-flash-latest"];

export type Provedor = { prefixo: string; nome: string; url: string; modelo: string };
// A ORDEM IMPORTA: o mais comprido primeiro (sk-ant- e sk-or- antes de sk-)
export const PROVEDORES: Provedor[] = [
  { prefixo: "ollama", nome: "🦙 Ollama (grátis no aparelho)", url: "http://127.0.0.1:11434/v1", modelo: "phi4-mini" },
  { prefixo: "sk-ant-", nome: "Claude (Anthropic)", url: "https://api.anthropic.com/v1", modelo: CLAUDE_MODELO },
  { prefixo: "sk-or-", nome: "OpenRouter", url: "https://openrouter.ai/api/v1", modelo: "openai/gpt-4o-mini" },
  { prefixo: "sk-proj-", nome: "OpenAI (ChatGPT)", url: "https://api.openai.com/v1", modelo: "gpt-4o-mini" },
  { prefixo: "gsk_", nome: "Groq", url: "https://api.groq.com/openai/v1", modelo: "llama-3.3-70b-versatile" },
  { prefixo: "pplx-", nome: "Perplexity", url: "https://api.perplexity.ai", modelo: "sonar-pro" },
  { prefixo: "AIza", nome: "Google Gemini", url: "https://generativelanguage.googleapis.com/v1beta/openai", modelo: GEMINI_RAPIDO },
  { prefixo: "AQ.", nome: "Google Gemini", url: "https://generativelanguage.googleapis.com/v1beta/openai", modelo: GEMINI_RAPIDO },
  { prefixo: "xai-", nome: "xAI (Grok)", url: "https://api.x.ai/v1", modelo: "grok-4" },
  { prefixo: "sk-", nome: "OpenAI (ChatGPT)", url: "https://api.openai.com/v1", modelo: "gpt-4o-mini" },
];

/** Acha o provedor pelo começo da chave. `extras` (os que você cadastrou) são olhados primeiro. */
export function detectarChave(chave: string, extras: Provedor[] = []): Provedor | null {
  const k = String(chave || "").split(/[\r\n]+/).map((l) => l.trim()).filter(Boolean)[0] || "";
  if (!k) return null;
  const todos = [...extras.filter((p) => p && p.prefixo), ...PROVEDORES].sort((a, b) => b.prefixo.length - a.prefixo.length);
  for (const p of todos) {
    if (p.prefixo === "ollama" ? /^ollama(:|$)/i.test(k) : k.startsWith(p.prefixo)) {
      if (p.prefixo === "ollama") return { ...p, modelo: k.split(":").slice(1).join(":") || p.modelo };
      return p;
    }
  }
  return null;
}
