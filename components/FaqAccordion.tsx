"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { HOME_FAQS } from "@/lib/menu-data";
import { LUXURY_EASE, Reveal } from "@/components/MotionPrimitives";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {HOME_FAQS.map((faq, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <Reveal key={faq.question} delay={index * 0.08}>
            <div className="glass-card-interactive overflow-hidden">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-serif text-lg font-semibold tracking-tight text-[#120E0B] transition-colors hover:text-[#1C1612] active:scale-[0.995] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A27B]"
              >
                <span>{faq.question}</span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  className="shrink-0 text-[#C8A27B]"
                >
                  <ChevronDown className="h-5 w-5" aria-hidden="true" />
                </motion.span>
              </button>

              <motion.div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                initial={false}
                animate={{
                  height: isOpen ? "auto" : 0,
                  opacity: isOpen ? 1 : 0,
                }}
                transition={{
                  height: { duration: 0.4, ease: LUXURY_EASE },
                  opacity: { duration: 0.3, ease: LUXURY_EASE },
                }}
                className="overflow-hidden"
              >
                <div className="border-t border-[#C8A27B]/20 px-6 pb-5 pt-4 text-sm leading-relaxed text-[#1C1612]/85">
                  {faq.answer}
                </div>
              </motion.div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
