"use client";

import { ChatHubLayout } from "@/components/chats/chat-hub-layout";

export default function ChatsPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center gap-3 mb-8">
        <h1 className="text-2xl font-bold text-neutral-950">מרכז צ׳אטים</h1>
        <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
          HUB
        </span>
      </div>
      <ChatHubLayout />
    </section>
  );
}
