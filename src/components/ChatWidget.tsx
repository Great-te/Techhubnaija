import { useMemo, useState } from "react";
import { Headphones, MessageCircle, Send, X, LoaderCircle, Bot } from "lucide-react";

type ChatMessage = { role: "user" | "assistant"; content: string };

const FUNCTION_URL = "https://jqvlukbigjaeqsrgculs.supabase.co/functions/v1/techhub-chat";
const WHATSAPP_NUMBER = "2348165772892";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: "Hi! Welcome to TechHub Naija 👋 I’m your shopping assistant. Ask me about products, orders, delivery, payments, or anything else." },
  ]);
  const latestQuestion = useMemo(
    () => [...messages].reverse().find((message) => message.role === "user")?.content ?? "Hello, I need help with TechHub Naija.",
    [messages],
  );

  const speakToAgent = () => {
    const message = `Hello TechHub Naija, I need help. My question: ${latestQuestion}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const sendMessage = async () => {
    const content = draft.trim();
    if (!content || sending) return;
    const nextMessages: ChatMessage[] = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setDraft("");
    setSending(true);
    try {
      const response = await fetch(FUNCTION_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.slice(-12) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "The assistant is temporarily unavailable.");
      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((current) => [...current, {
        role: "assistant",
        content: "Sorry, I can’t reach the AI assistant right now. You can tap “Speak to an Agent” and chat with our team directly on WhatsApp.",
      }]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[90] flex flex-col items-end gap-3">
      {open && (
        <section className="flex h-[min( min(620px,calc(100dvh-110px)),560px)] w-[min( calc(100vw-32px),380px)] flex-col overflow-hidden rounded-2xl border bg-background shadow-2xl" aria-label="TechHub Naija chat assistant">
          <header className="flex items-center justify-between bg-primary px-4 py-4 text-primary-foreground">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15"><Bot className="h-5 w-5" /></span>
              <div><p className="font-semibold">TechHub Naija Assistant</p><p className="text-xs text-primary-foreground/80">Here to help you shop</p></div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-full p-2 hover:bg-white/15"><X className="h-5 w-5" /></button>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto bg-muted/30 p-4">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${message.role === "user" ? "rounded-br-md bg-primary text-primary-foreground" : "rounded-bl-md border bg-background text-foreground"}`}>
                  {message.content}
                </div>
              </div>
            ))}
            {sending && <div className="flex items-center gap-2 text-xs text-muted-foreground"><LoaderCircle className="h-4 w-4 animate-spin" /> Thinking…</div>}
          </div>
          <div className="space-y-3 border-t bg-background p-3">
            <button onClick={speakToAgent} className="flex w-full items-center justify-center gap-2 rounded-xl border border-green-600/30 bg-green-600/10 px-3 py-2.5 text-sm font-semibold text-green-700 transition hover:bg-green-600/15 dark:text-green-400">
              <Headphones className="h-4 w-4" /> Speak to an Agent on WhatsApp
            </button>
            <form onSubmit={(event) => { event.preventDefault(); void sendMessage(); }} className="flex items-center gap-2">
              <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Type your message…" maxLength={1200} className="h-11 min-w-0 flex-1 rounded-xl border bg-muted/40 px-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
              <button type="submit" disabled={!draft.trim() || sending} aria-label="Send message" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"><Send className="h-4 w-4" /></button>
            </form>
            <p className="text-center text-[10px] text-muted-foreground">AI assistant · For personal support, contact our team on WhatsApp.</p>
          </div>
        </section>
      )}
      <button onClick={() => setOpen((value) => !value)} aria-label={open ? "Close chat" : "Open chat"} className="relative flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl transition hover:scale-105">
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        {!open && <span className="absolute right-0 top-0 h-3.5 w-3.5 rounded-full border-2 border-background bg-green-500" />}
      </button>
    </div>
  );
}
