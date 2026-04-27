"use client";

import { useEffect, useRef, useState } from "react";
import { sendChatMessage, clearChatHistory } from "@/lib/api";
import type { ChatMessage } from "@/types";
import { useUser } from "@/hooks/useUser";
import { useDemo } from '@/components/DemoProvider';
import { DEMO_APP } from '@/data/demoData';



const SUGGESTED = [
  "Analyse mes décisions d'investissement",
  "Quels sont les risques de mon portefeuille ?",
  "Comment réduire ma concentration ?",
  "Quel est l'impact fiscal de mes trades ?",
  "Conseille-moi sur ma prochaine allocation",
];

export default function ChatPage() {
  const { userId } = useUser();
  const { isDemoMode } = useDemo();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async (text?: string) => {
    const content = (text ?? input).trim();
    if (!content || loading || !userId) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content }]);
    setLoading(true);

    try {
      if (isDemoMode) {
        const reply = buildDemoReply(content);
        setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
        return;
      }

      const reply = await sendChatMessage(userId, content);
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (e: any) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: `Erreur : ${e.message}` },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const handleClear = async () => {
    if (isDemoMode) {
      setMessages([]);
      return;
    }

    if (!userId) return;
    await clearChatHistory(userId);
    setMessages([]);
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div className="border-b border-zinc-800 px-6 py-4 flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-base font-semibold text-white flex items-center gap-2">
            <span className="text-green-400">✦</span>
            Conseiller IA
          </h1>
          <p className="text-xs text-zinc-500">
            {isDemoMode ? 'Analyse démo basée sur les données fictives' : 'Analyse votre portefeuille · FR / EN'}
          </p>
        </div>
        <button onClick={handleClear} className="btn-ghost text-xs px-3 py-1.5">
          Effacer l'historique
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full space-y-6 pb-16">
            <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center">
              <span className="text-2xl text-green-400">✦</span>
            </div>
            <div className="text-center space-y-1">
              <p className="text-white font-medium">
                {isDemoMode ? 'Bonjour, voici un assistant de démonstration' : 'Bonjour, je suis votre conseiller IA'}
              </p>
              <p className="text-sm text-zinc-500 max-w-sm">
                {isDemoMode
                  ? 'Le chat fonctionne hors ligne et s’appuie sur les données de démonstration chargées dans l’application.'
                  : "Posez-moi des questions sur votre portefeuille, vos risques, ou vos décisions d'investissement."}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center max-w-lg">
              {SUGGESTED.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="text-xs border border-zinc-700 hover:border-green-500/50 hover:text-green-400 text-zinc-400 px-3 py-1.5 rounded-full transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "assistant" && (
              <div className="w-7 h-7 rounded-full bg-green-500/10 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-xs text-green-400">✦</span>
              </div>
            )}
            <div
              className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-green-500 text-black rounded-br-sm"
                  : "bg-zinc-800 text-zinc-200 rounded-bl-sm"
              }`}
            >
              <MessageContent content={msg.content} />
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 justify-start">
            <div className="w-7 h-7 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
              <span className="text-xs text-green-400">✦</span>
            </div>
            <div className="bg-zinc-800 rounded-2xl rounded-bl-sm px-4 py-3">
              <div className="flex gap-1 items-center h-4">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t border-zinc-800 px-4 py-4 shrink-0">
        <div className="flex gap-3 items-end max-w-4xl mx-auto">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isDemoMode ? 'Posez une question sur la démo… (Entrée pour envoyer)' : 'Posez une question sur votre portefeuille… (Entrée pour envoyer)'}
            rows={1}
            className="flex-1 bg-zinc-900 border border-zinc-700 focus:border-green-500 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 resize-none focus:outline-none transition-colors"
            style={{ maxHeight: 120 }}
          />
          <button
            onClick={() => send()}
            disabled={!input.trim() || loading}
            className="btn-primary px-4 py-3 shrink-0 disabled:opacity-50"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M14 8L2 2L5 8L2 14L14 8Z" fill="currentColor" />
            </svg>
          </button>
        </div>
        <p className="text-center text-xs text-zinc-600 mt-2">
          {isDemoMode ? 'Réponses générées localement à partir des données de démonstration' : 'Analyse basée sur vos relevés importés · Pas de conseil financier officiel'}
        </p>
      </div>
    </div>
  );
}

// Render markdown-style bold/bullets in AI messages
function MessageContent({ content }: { content: string }) {
  const lines = content.split("\n");
  return (
    <>
      {lines.map((line, i) => {
        if (line.startsWith("**") && line.endsWith("**")) {
          return (
            <p key={i} className="font-semibold mt-2 first:mt-0">
              {line.slice(2, -2)}
            </p>
          );
        }
        if (line.startsWith("- ") || line.startsWith("• ")) {
          return (
            <p key={i} className="flex gap-2 mt-1">
              <span className="text-green-400 shrink-0">•</span>
              <span
                dangerouslySetInnerHTML={{ __html: boldInline(line.slice(2)) }}
              />
            </p>
          );
        }
        if (line.trim() === "") return <br key={i} />;
        return (
          <p
            key={i}
            className="mt-1 first:mt-0"
            dangerouslySetInnerHTML={{ __html: boldInline(line) }}
          />
        );
      })}
    </>
  );
}

function boldInline(text: string): string {
  return text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

function buildDemoReply(content: string): string {
  const query = content.toLowerCase();
  const kpis = DEMO_APP.kpis;

  if (query.includes('risque')) {
    return [
      '**Mode démo - risque**',
      `Score global: ${kpis.riskScore.overall}/100 (${kpis.riskScore.label})`,
      'La concentration sur IWDA reste à surveiller et TSLA pèse encore sur la volatilité.',
      '- Réduisez la concentration sur un seul ETF',
      '- Gardez une part d’ETF obligataires pour amortir la volatilité',
    ].join('\n');
  }

  if (query.includes('décision') || query.includes('trade')) {
    return [
      '**Mode démo - décisions**',
      'Les ventes sur VUSA, AAPL et IWDA ressortent comme les meilleures sorties de la période.',
      '- Bonne discipline sur les prises de profit',
      '- La perte sur TSLA reste l’alerte principale',
      '- Un plan DCA régulier rendrait la trajectoire plus stable',
    ].join('\n');
  }

  return [
    '**Mode démo - synthèse**',
    `P&L net: +${kpis.pnlPercent.toFixed(2)}%`,
    `Intérêts gagnés: ${kpis.totalInterestEarned.toFixed(2)} €`,
    `Dividendes: ${kpis.totalDividendsEarned.toFixed(2)} €`,
    `Le portefeuille affiche ${DEMO_APP.holdings.length} positions ouvertes avec une concentration modérée à surveiller.`,
  ].join('\n');
}
