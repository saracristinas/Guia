import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function AccordionSection({ items, defaultOpen }) {
  return (
    <Accordion type="multiple" defaultValue={defaultOpen ? [defaultOpen] : []}>
      {items.map((item, i) => (
        <AccordionItem key={i} value={`item-${i}`} className="border-border">
          <AccordionTrigger className="text-sm font-medium text-foreground hover:text-accent hover:no-underline py-4">
            {item.title}
          </AccordionTrigger>
          <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
            {typeof item.content === 'string' ? <p>{item.content}</p> : item.content}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
