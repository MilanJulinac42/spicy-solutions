"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

/**
 * One expandable question. The answer is always in the page, only collapsed:
 * search engines and AI answers read it, which they couldn't when it was
 * rendered on click.
 */
export function FaqItem({ question, answer, defaultOpen = false }: { question: string; answer: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div>
      <h3>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="group flex w-full cursor-pointer items-center gap-6 py-6 text-left"
        >
          <span className="flex-1 text-base font-medium text-foreground transition-colors group-hover:text-spicy-100 md:text-lg">{question}</span>
          <ChevronDown className={`h-5 w-5 shrink-0 text-spicy-300 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>
      </h3>
      <div inert={!open} className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <p className="pb-6 pr-10 text-[15px] leading-relaxed text-foreground-muted md:text-base">{answer}</p>
        </div>
      </div>
    </div>
  );
}
