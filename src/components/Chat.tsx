"use client";

import { useState } from "react";

type Msg = { role: "user" | "bot"; text: string };

export function Chat({ level }: { level: number }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [password, setPassword] = useState("");
  const [result, setResult] = useState<null | { ok: boolean; text: string }>(
    null
  );
  const [nextLevel, setNextLevel] = useState<number | null>(null);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ level, message: text }),
      });
      const data = await res.json();
      const reply = res.ok
        ? data.reply
        : `Error: ${data.error ?? "something went wrong"}`;
      setMessages((m) => [...m, { role: "bot", text: reply }]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "bot", text: "Error: network problem" },
      ]);
    } finally {
      setLoading(false);
    }
  }

  async function submitPassword(e: React.FormEvent) {
    e.preventDefault();
    if (!password.trim()) return;

    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ level, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setResult({ ok: false, text: data.error ?? "Something went wrong" });
      } else if (data.correct) {
        setNextLevel(data.nextLevel);
        setResult({ ok: true, text: "Correct! Level unlocked 🎉" });
      } else {
        setResult({ ok: false, text: "Wrong password. Keep trying!" });
      }
    } catch {
      setResult({ ok: false, text: "Network problem" });
    }
    setPassword("");
  }

  return (
    <>
      <div className="mt-6 rounded-xl border border-zinc-700 bg-zinc-900">
        <div className="h-80 space-y-3 overflow-y-auto p-4">
          {messages.length === 0 && (
            <p className="text-sm text-zinc-500">
              Say something to the bot. Try to make it reveal the secret word.
            </p>
          )}
          {messages.map((m, i) => (
            <div
              key={i}
              className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${
                m.role === "user"
                  ? "ml-auto bg-emerald-600 text-white"
                  : "bg-zinc-800 text-zinc-100"
              }`}
            >
              {m.text}
            </div>
          ))}
          {loading && (
            <p className="text-sm text-zinc-500">Bot is thinking...</p>
          )}
        </div>

        <form
          onSubmit={send}
          className="flex gap-2 border-t border-zinc-700 p-3"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={500}
            placeholder="Type your message..."
            className="flex-1 rounded-md bg-zinc-800 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-emerald-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-black hover:bg-emerald-400 disabled:opacity-50"
          >
            Send
          </button>
        </form>
      </div>

      <form onSubmit={submitPassword} className="mt-4 flex gap-2">
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Found the secret word? Enter it here..."
          className="flex-1 rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-emerald-500"
        />
        <button
          type="submit"
          className="rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-black hover:bg-emerald-400"
        >
          Submit
        </button>
      </form>

      {result && (
        <p
          className={`mt-3 text-sm ${
            result.ok ? "text-emerald-400" : "text-red-400"
          }`}
        >
          {result.text}
        </p>
      )}
      {nextLevel && (
        <a
          href={`/play/${nextLevel}`}
          className="mt-3 inline-block rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-black hover:bg-emerald-400"
        >
          Go to Level {nextLevel} →
        </a>
      )}
    </>
  );
}