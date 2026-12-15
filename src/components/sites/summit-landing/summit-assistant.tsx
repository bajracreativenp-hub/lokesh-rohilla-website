"use client";

import { useState, type FormEvent } from "react";
import { ChatCircleText, PaperPlaneTilt, X } from "@phosphor-icons/react/dist/ssr";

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
          className="w-[calc(100vw-2rem)] max-w-80 overflow-hidden rounded-lg border border-[#0B1730]/15 bg-white shadow-xl"
        >
          <div className="flex items-center justify-between bg-[#0B1730] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <ChatCircleText weight="regular" className="size-5 text-[#9DB8FF]" aria-hidden="true" />
              <div>
                <p className="font-headline text-[13px] font-semibold">Summit Desk</p>
                <p className="text-[11px] font-medium text-[#B6C2D6]">
                  Magh 15&ndash;17 &middot; Kathmandu Marriott
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Summit Assistant"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X weight="bold" className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col gap-2.5 bg-[#F6F8FB] p-4">
            <div className="rounded-md border border-[#0B1730]/10 bg-white p-3">
              <p className="text-[13px] leading-5 text-[#0B1730]">
                Ask anything about the 3-Day Business Summit at Kathmandu Marriott Hotel (Magh 15, 16 &amp; 17).
              </p>
            </div>

            {replyText ? (
              <div
                id="chatbot-reply"
                className="rounded-md border border-[#0052CC]/30 bg-[#E8EEFC] p-3"
              >
                <p className="text-[13px] leading-5 text-[#0B1730]">{replyText}</p>
              </div>
            ) : null}

            <div className="flex flex-wrap gap-1.5">
              {Object.keys(CHAT_QUICK_ANSWERS).map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => handleQuickPrompt(label)}
                  className="cursor-pointer rounded-md border border-[#0B1730]/15 bg-white px-2.5 py-1 text-xs font-medium text-[#0B1730] transition-colors hover:border-[#0052CC] hover:text-[#0052CC]"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#0B1730]/10 bg-white px-2.5 py-2"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask a question..."
              aria-label="Ask a question"
              className="flex-1 border-0 bg-transparent px-2 py-1 text-[13px] text-[#0B1730] placeholder:text-[#5D6679] focus:ring-0 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md bg-[#0B1730] text-white transition-colors hover:bg-[#0052CC]"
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
        className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0B1730] text-white shadow-lg transition-all duration-150 hover:bg-[#0052CC] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2"
      >
        {open ? (
          <X weight="bold" className="size-5" aria-hidden="true" />
        ) : (
          <ChatCircleText weight="regular" className="size-5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
