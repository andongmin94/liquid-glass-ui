"use client";

import * as Accordion from "@liquid-glass/registry/components/accordion";

export default function AccordionDemo() {
  return (
    <Accordion.Accordion defaultValue={["material"]} className="w-full max-w-sm">
      <Accordion.AccordionItem value="material">
        <Accordion.AccordionTrigger>When should I use glass?</Accordion.AccordionTrigger>
        <Accordion.AccordionContent>
          Use it on floating controls that sit above moving content.
        </Accordion.AccordionContent>
      </Accordion.AccordionItem>
      <Accordion.AccordionItem value="keyboard">
        <Accordion.AccordionTrigger>Can I use a keyboard?</Accordion.AccordionTrigger>
        <Accordion.AccordionContent>
          Focus a header and press Enter or Space to expand it.
        </Accordion.AccordionContent>
      </Accordion.AccordionItem>
    </Accordion.Accordion>
  );
}
