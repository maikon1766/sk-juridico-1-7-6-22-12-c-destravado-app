import { Link, useParams } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * 🧰 Ferramentas — páginas HTML que funcionam sozinhas, abertas DENTRO do jurídico
 * (igual à Auditoria). Para colocar uma nova: copie o .html para client/public/ferramentas/
 * e acrescente uma linha na lista abaixo.
 */
export const FERRAMENTAS: { id: string; arquivo: string; rota?: string; icone: string; nome: string; descricao: string }[] = [
  { id: "meu-chat", arquivo: "meu-chat/index.html", icone: "💬", nome: "Meu Chat (chat profissional)", descricao: "O chat completo, versão 19/12-A: ☁️ repositório (puxar, ver o arquivo inteiro sem gastar IA, mandar backup), conversas salvas, ⌨️ terminal mínimo, ▶ rodar o código da IA, voz. Uma cópia só (não pesa)." },
  { id: "ai-studio", arquivo: "ai-studio/index.html", icone: "⚡", nome: "AI Studio (novo 21/12-X)", descricao: "Chat econômico com receitas, 🧱 Montar app (jeito Caça-Bug) e 🧰 Ferramentas com o ✂️ Recorta e Monta." },
  { id: "mini-sk", arquivo: "mini-sk/index.html", icone: "🧑‍💻", nome: "Mini SK (editor)", descricao: "O seu editor de códigos HTML modular (17/12-M): abrir projeto, editar, ver ao vivo, GitHub." },
  { id: "mini-juridico", arquivo: "mini-juridico/index.html", icone: "⚖️", nome: "Mini Jurídico (modular)", descricao: "O assistente jurídico modular: Processar, Editor A4 com Word, Conversa por voz, Documentos, Modelos e ementas, e as ferramentas dele (Limpador, Comunicações DJEN, Perito, Juntador…). Tem o 🦙 Ollama." },
  { id: "laboratorio-sk", arquivo: "laboratorio-sk/index.html", icone: "🔬", nome: "Laboratório SK (recebe projetos)", descricao: "Laboratório 2 (o do Claude 4.6), Caça-Bug, Montador Universal, Monta Projeto, Backup do PC, Faxina, Raio-X… Botão 📥 Mandar entrega o projeto à ferramenta. No PC, com o terminal do computador." },
  { id: "chat-leve", arquivo: "laboratorio-sk/ferramentas/chat-leve.html", icone: "💬", nome: "Chat Leve", descricao: "Chat simples e econômico: voz (🗣 Francisco), conversar falando, prontos, terminal, arquivos do projeto sem gastar IA, backup." },
  { id: "um-por-um", arquivo: "um-por-um/index.html", icone: "🔧", nome: "SK Um por Um", descricao: "Converte o projeto um arquivo por vez, com terminal, IA que vê o terminal e voz." },
  { id: "testador-apis", arquivo: "laboratorio-sk/ferramentas/testador-apis.html", icone: "🧪", nome: "Testador de APIs", descricao: "Importa o projeto, acha as rotas e as chamadas, testa no servidor ou na caixa de areia e faz o relatório." },
  { id: "testar-ia", arquivo: "laboratorio-sk/ferramentas/testar-ia.html", icone: "🧪", nome: "Testar IA (econômico)", descricao: "Prompt pronto, manda e pronto. Conversa livre e ⭐ seus prontos guardados. Chave AIza ou AQ." },
  { id: "meu-caminho", arquivo: "laboratorio-sk/ferramentas/meu-caminho.html", icone: "🌱", nome: "Meu Caminho", descricao: "Hoje, diário, roteiro, consultas e conversa: 💛 Apoio, 💬 Livre e ⚖️ Direito." },
  { id: "caca-bug", arquivo: "cacabug/index.html", icone: "🐞", nome: "Caça-Bug", descricao: "Acha e explica erros de projetos (com a 🤖 IA e o 🦙 Ollama)." },
  { id: "montador", arquivo: "montador-universal.html", icone: "🧩", nome: "Montador Universal", descricao: "Abre qualquer arquivo (PDF, Word, Excel…) e cria modelos de regras por linha." },
  { id: "colador", arquivo: "colador.html", icone: "🔗", nome: "Colador de Links", descricao: "Guarda e abre os links das suas versões e projetos, com dois visores e exportar em MD." },
  { id: "ollama", arquivo: "../ollama.html", icone: "🦙", nome: "Ollama — IA grátis", descricao: "Liga e escolhe a IA que roda no próprio computador ou celular." },
  { id: "extrator-juridico", arquivo: "mini-juridico/ferramentas/extrator-juridico.html", icone: "🔎", nome: "Extrator Jurídico", descricao: "Tira do processo (PDF) as partes, datas, valores e o que importa para a petição." },
  { id: "extrator-sites", arquivo: "mini-juridico/ferramentas/extrator.html", icone: "🌐", nome: "Extrator de Sites", descricao: "Puxa o texto e os scripts de um site (STJ, TJMG, INSS…)." },
  { id: "laboratorio", arquivo: "laboratorio.html", icone: "🧪", nome: "Laboratório HTML", descricao: "Abre, testa e mexe em códigos e projetos HTML (o laboratório antigo, de volta)." },
  { id: "juntador", arquivo: "juntador.html", icone: "📎", nome: "Juntador de Arquivos", descricao: "Junta vários arquivos num só." },
  { id: "organizador", arquivo: "organizador.html", icone: "🗂", nome: "Organizador de Documentos", descricao: "Organiza documentos por regras." },
  { id: "colecionador-receitas", arquivo: "colecionador-receitas.html", icone: "📜", nome: "Colecionador de Receitas", descricao: "Junta os scripts que as IAs fazem, tira os repetidos e baixa o pacote para o AI Studio → 📜 Receitas." },
  { id: "colecionador", arquivo: "colecionador.html", icone: "📚", nome: "Colecionador de Comandos", descricao: "Guarda os seus comandos (Termux, PC) e arquivos de script." },
  { id: "verificador", arquivo: "verificador-citacoes.html", icone: "🔎", nome: "Verificador de Citações", descricao: "Marca julgado inventado no texto da IA e dá os links para conferir." },
  { id: "calculadora", arquivo: "calculadora-sentenca.html", icone: "🧮", nome: "Calculadora da Sentença", descricao: "Conta mês a mês pelos critérios da sentença (Banco Central + tabela do TJMG) e calcula os honorários por cada base, com parecer, planilha e PDF." },
  { id: "comparador", arquivo: "", rota: "/comparador", icone: "⚖️", nome: "Comparador", descricao: "Compara dois textos e mostra o que mudou (tela própria do jurídico)." },
];

const base = () => (import.meta.env.BASE_URL || "/");

function Topo({ titulo, voltar }: { titulo: string; voltar: string }) {
  return (
    <div className="flex items-center gap-2 px-3 py-2 border-b bg-background">
      <Link href={voltar}>
        <Button size="icon" variant="ghost" aria-label="Voltar"><ArrowLeft className="w-4 h-4" /></Button>
      </Link>
      <span className="text-sm font-medium">{titulo}</span>
    </div>
  );
}

export function FerramentasLista() {
  return (
    <div className="min-h-screen bg-background">
      <Topo titulo="🧰 Ferramentas" voltar="/" />
      <div className="p-4 grid gap-3 sm:grid-cols-2 max-w-3xl mx-auto">
        {FERRAMENTAS.map((f) => (
          <Link key={f.id} href={f.rota || ("/ferramenta/" + f.id)} className="block rounded-xl border p-4 hover:bg-muted transition-colors" data-testid={"ferramenta-" + f.id}>
            <div className="text-lg font-semibold">{f.icone} {f.nome}</div>
            <div className="text-sm text-muted-foreground mt-1">{f.descricao}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function FerramentaAberta() {
  const { id } = useParams<{ id: string }>();
  const f = FERRAMENTAS.find((x) => x.id === id);
  if (!f) return <div className="p-6">Ferramenta não encontrada. <Link href="/ferramentas" className="underline">Voltar</Link></div>;
  const src = base() + "ferramentas/" + f.arquivo;
  return (
    <div className="h-screen flex flex-col">
      <Topo titulo={f.icone + " " + f.nome} voltar="/ferramentas" />
      <iframe src={src} className="flex-1 w-full border-0" title={f.nome}
        allow="microphone; camera; clipboard-read; clipboard-write; fullscreen; autoplay"
        data-testid={"iframe-" + f.id} />
    </div>
  );
}
