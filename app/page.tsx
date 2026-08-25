"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

type Message = {
  role: "user" | "assistant";
  content: string;
  time: string;
};

export default function WhatsAppChatWithVideo() {
  // Gantikan VIDEO_ID dengan ID YouTube pilihan anda (cth: dQw4w9WgXcQ)
  const YOUTUBE_VIDEO_ID = "dQw4w9WgXcQ";

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hai! Tiara kat sini. Kenapa ya?",
      time: "10:00 AM",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input;
    const userMsg: Message = {
      role: "user",
      content: userText,
      time: getCurrentTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText }),
      });

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply || "Tiara blur jap... Cuba tanya lagi.",
          time: getCurrentTime(),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Line sangkut la wei... cuba lagi japgi.",
          time: getCurrentTime(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
  <main className="flex flex-col lg:flex-row h-screen w-full bg-black/40 backdrop-blur-sm overflow-hidden">
    {/* SEKSYEN KIRI: Video Player Autoplay */}
    <section className="flex-1 flex flex-col justify-center items-center p-4 bg-black/30 lg:border-r border-[#202c33]/50">
      <div className="w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black relative">
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${YOUTUBE_VIDEO_ID}&controls=1&rel=0`}
          title="Auto Playing Video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <div className="mt-3 text-center">
        <p className="text-xs text-zinc-300 drop-shadow">
          *Video dimainkan automatik secara senyap (unmute di pelayar jika mahu audio).
        </p>
      </div>
    </section>

    {/* SEKSYEN KANAN: WhatsApp Chatbot UI */}
    <section className="flex flex-col w-full lg:w-[460px] h-full bg-[#0b141a]/85 backdrop-blur-md relative border-l border-white/10">
      {/* Header Profil */}
      <header className="flex items-center justify-between px-4 py-3 bg-[#202c33]/90 text-[#e9edef] z-10 shadow-md border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#8696a0]/30">
            <Image
              src="/tiara.jpg"
              alt="Tiara"
              fill
              sizes="40px"
              className="object-cover"
              priority
            />
          </div>
          <div>
            <h2 className="text-sm font-semibold leading-tight">Tiara</h2>
            <p className="text-[11px] text-[#8696a0]">
              {loading ? "sedang menaip..." : "dalam talian"}
            </p>
          </div>
        </div>
      </header>

      {/* Bahagian Mesej */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2.5 bg-transparent">
        {messages.map((m, index) => {
          const isUser = m.role === "user";
          return (
            <div
              key={index}
              className={`flex ${isUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`relative max-w-[80%] px-3.5 py-2 rounded-xl text-[13.5px] leading-relaxed shadow-sm ${
                  isUser
                    ? "bg-[#005c4b]/95 text-[#e9edef] rounded-tr-none"
                    : "bg-[#202c33]/95 text-[#e9edef] rounded-tl-none border border-zinc-700/40"
                }`}
              >
                <p className="pr-10 whitespace-pre-wrap">{m.content}</p>
                <div className="flex items-center justify-end gap-1 mt-1 text-right">
                  <span className="text-[10px] text-[#8696a0]">{m.time}</span>
                  {isUser && <span className="text-[#53bdeb] text-xs">✓✓</span>}
                </div>
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-[#202c33]/90 text-[#8696a0] px-3.5 py-2 rounded-xl text-xs italic rounded-tl-none border border-zinc-700/40 animate-pulse">
              Tiara sedang menaip...
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Bar */}
      <form
        onSubmit={sendMessage}
        className="flex items-center gap-2 p-3 bg-[#202c33]/90 border-t border-white/5"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Mesej"
          className="flex-1 bg-[#2a3942]/90 text-[#d1d7db] placeholder-[#8696a0] px-4 py-2.5 rounded-xl text-sm focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="bg-[#00a884] hover:bg-[#06cf9c] disabled:opacity-40 text-[#111b21] p-2.5 rounded-full transition flex items-center justify-center shadow"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
          </svg>
        </button>
      </form>
    </section>
  </main>
);
}