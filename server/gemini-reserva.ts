// 🛟 Reserva do Gemini (15/11): se o Google tirar um modelo do ar (erro 404 / NOT_FOUND),
// tenta o próximo nome da lista GEMINI_RESERVA e GUARDA o que funcionou para as próximas vezes.
// Assim o jurídico não para de funcionar quando o Google muda os nomes.
import { GEMINI_RESERVA } from "../shared/modelos-ia";

const troca = new Map<string, string>(); // modelo pedido → modelo que funcionou
const texto = (e: any) => String((e && (e.message || e.status || e.code)) || e) + " " + String((e && e.status) || "");
const sumiu = (e: any) => /404|NOT_FOUND|not found|is not supported|no longer available|deprecated/i.test(texto(e));
// 20/12: chave GRÁTIS não usa o modelo Pro ("premium") → 429 / RESOURCE_EXHAUSTED / limit: 0 / 403.
// Nesses casos tenta o próximo modelo da lista, mas NÃO guarda a troca (a cota volta depois).
const semCota = (e: any) => /429|RESOURCE_EXHAUSTED|quota|limit: ?0|PERMISSION_DENIED|403|free tier|billing/i.test(texto(e));

export function comReserva<T extends { models: any }>(cliente: T): T {
  const m = cliente.models;
  for (const nome of ["generateContent", "generateContentStream"]) {
    const original = m[nome] && m[nome].bind(m);
    if (!original) continue;
    m[nome] = async (pedido: any) => {
      const pedidoModelo = String(pedido && pedido.model || "");
      const primeiro = troca.get(pedidoModelo) || pedidoModelo;
      const fila = [primeiro, ...GEMINI_RESERVA.filter((x) => x !== primeiro)];
      let ultimo: any, teveCota = false;
      for (const modelo of fila) {
        try {
          const r = await original({ ...pedido, model: modelo });
          if (modelo !== pedidoModelo) { if (!teveCota) { troca.set(pedidoModelo, modelo); console.log("[gemini] o modelo " + pedidoModelo + " não existe mais; usando " + modelo); } else console.log("[gemini] usando " + modelo + " desta vez (o " + pedidoModelo + " está sem cota)"); }
          return r;
        } catch (e) {
          ultimo = e;
          if (!/^gemini/.test(modelo)) throw e;
          if (sumiu(e)) continue;
          if (semCota(e)) { teveCota = true; console.log("[gemini] " + modelo + " sem cota nesta chave; tentando o próximo"); continue; }
          throw e;
        }
      }
      throw ultimo;
    };
  }
  return cliente;
}
