"use client";

import { useState, type FormEvent } from "react";
import { PaperPlaneTilt, Robot, X } from "@phosphor-icons/react/dist/ssr";

import { CHAT_QUICK_ANSWERS } from "@/components/sites/summit-landing/data";

export function SummitAssistant() {
  const [open, setOpen] = useState(false);
  const [replyText, setReplyText] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  function handleQuickPrompt(promptKey: string) {
    setReplyText(
      CHAT_QUICK_ANSWERS[promptKey] ||
        "Email connect@lokeshrohilla.com for full summit details.",
    );
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const val = query.trim();
    if (!val) return;
    setReplyText(
      `Thanks for asking about "${val}". Click Book Now, message us on WhatsApp (+977 971-4639963), or email connect@lokeshrohilla.com and our team will reply promptly.`,
    );
    setQuery("");
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6">
      {open ? (
        <div
          id="chatbot-panel"
          role="dialog"
          aria-label="Summit Assistant"
          className="w-[calc(100vw-2rem)] max-w-80 overflow-hidden rounded-lg border border-[#D0D7E2] bg-white shadow-xl"
        >
          <div className="flex items-center justify-between bg-[#0052CC] px-4 py-2.5 text-white">
            <div className="flex items-center gap-2">
              <Robot weight="regular" className="size-5" aria-hidden="true" />
              <div>
                <p className="font-headline text-[13px] font-semibold">Summit Assistant</p>
                <p className="text-[11px] font-medium text-[#DAE2FF]">
                  Magh 15, 16 &amp; 17 &bull; Crowne Plaza Pulchowk
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Summit Assistant"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:bg-[#003D9B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X weight="bold" className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col gap-2 bg-[#F5F7FA] p-4">
            <div className="rounded border border-[#D0D7E2] bg-white p-2.5">
              <p className="text-[13px] leading-5 text-[#1A1C1C]">
                Hi! Ask anything about the 3-Days Business Growth Summit at Crowne Plaza Kathmandu Pulchowk by IHG (Magh 15, 16 &amp; 17).
              </p>
            </div>

            {replyText ? (
              <div
                id="chatbot-reply"
                className="rounded border border-[#0052CC] bg-[#DAE2FF] p-2.5"
              >
                <p className="text-[13px] leading-5 text-[#001848]">{replyText}</p>
              </div>
            ) : null}

            <div className="flex flex-wrap gap-1.5">
              {Object.keys(CHAT_QUICK_ANSWERS).map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => handleQuickPrompt(label)}
                  className="cursor-pointer rounded-full border border-[#D0D7E2] bg-white px-3 py-1 text-xs font-semibold text-[#1A1C1C] transition-colors hover:bg-[#EEF2F6]"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#D0D7E2] bg-white px-2.5 py-2"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask a question..."
              aria-label="Ask a question"
              className="flex-1 border-0 bg-transparent px-2 py-1 text-[13px] text-[#1A1C1C] placeholder:text-[#5D6679] focus:ring-0 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#0052CC] text-white transition-colors hover:bg-[#003D9B]"
            >
              <PaperPlaneTilt weight="fill" className="size-3.5" aria-hidden="true" />
            </button>
          </form>
        </div>
      ) : null}

      <button
        id="chatbot-toggle-btn"
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open Summit Assistant chat"
        aria-expanded={open}
        aria-controls="chatbot-panel"
        className="inline-flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-[#0052CC] text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#003D9B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2"
      >
        {open ? (
          <X weight="bold" className="size-6" aria-hidden="true" />
        ) : (
          <Robot weight="regular" className="size-6" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
