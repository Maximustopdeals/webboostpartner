"use client";

import { useId, useState } from "react";
import { Plus, Minus } from "lucide-react";

interface FAQItem {
  q: string;
  a: string;
}

interface FAQProps {
  items: FAQItem[];
  schemaId?: string;
}

export default function FAQ({ items }: FAQProps) {
  const [open, setOpen] = useState<number>(0);
  const instanceId = useId();

  return (
    <div className="border-t border-border-subtle">
      {items.map((item: FAQItem, index: number) => {
        const isOpen = open === index;
        const answerId = `${instanceId}-faq-answer-${index}`;
        const buttonId = `${instanceId}-faq-button-${index}`;

        return (
          <div
            key={index}
            className="border-b border-border-subtle transition-all duration-200"
            data-testid={`faq-item-${index}`}
          >
            <button
              id={buttonId}
              type="button"
              onClick={() => setOpen(isOpen ? -1 : index)}
              className="group flex w-full items-center justify-between gap-6 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-expanded={isOpen}
              aria-controls={answerId}
            >
              <span
                className={`font-sans text-lg font-medium transition-colors sm:text-xl ${
                  isOpen
                    ? "text-brand-accessible"
                    : "text-foreground group-hover:text-brand-accessible"
                }`}
              >
                {item.q}
              </span>

              <span
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                  isOpen
                    ? "rotate-180 bg-brand-accessible text-white"
                    : "bg-background-secondary text-foreground group-hover:bg-brand-accessible group-hover:text-white"
                }`}
                aria-hidden="true"
              >
                {isOpen ? (
                  <Minus size={16} strokeWidth={2} />
                ) : (
                  <Plus size={16} strokeWidth={2} />
                )}
              </span>
            </button>

            <div
              id={answerId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
              aria-hidden={!isOpen}
              inert={!isOpen}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="whitespace-pre-line pb-6 pr-12 font-sans text-base leading-relaxed text-foreground-muted">
                  {item.a}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
