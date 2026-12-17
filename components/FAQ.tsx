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
  return (
    <div className="border-t border-border-subtle">
      {items.map((item, index) => (
        <details
          key={`${item.q}-${index}`}
          className="group border-b border-border-subtle"
          data-testid={`faq-item-${index}`}
        >
          <summary className="flex min-h-[68px] cursor-pointer list-none items-center justify-between gap-5 py-5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:min-h-[76px] sm:py-6 [&::-webkit-details-marker]:hidden">
            <span className="font-sans text-base font-medium leading-snug text-foreground transition-colors duration-200 group-open:text-brand sm:text-lg">
              {item.q}
            </span>

            <span
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-background-secondary text-foreground transition-colors duration-200 group-hover:bg-brand/10 group-hover:text-brand group-open:bg-brand group-open:text-white"
              aria-hidden="true"
            >
              <Plus
                size={16}
                strokeWidth={1.7}
                className="block group-open:hidden"
              />
              <Minus
                size={16}
                strokeWidth={1.7}
                className="hidden group-open:block"
              />
            </span>
          </summary>

          <div className="pb-6 pr-10 sm:pb-7 sm:pr-14">
            <p className="whitespace-pre-line font-sans text-[15px] font-normal leading-[1.8] text-foreground-muted sm:text-base">
              {item.a}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
