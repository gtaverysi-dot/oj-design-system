"use client"

import { ChevronDownIcon } from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import type { FaqGroup } from "./content"

export function Faq({ groups }: { groups: FaqGroup[] }) {
  return (
    <div className="flex w-full max-w-[700px] flex-col gap-8">
      {groups.map((group) => (
        <section key={group.title} className="flex flex-col gap-4">
          <h3 className="type-h6 text-muted-foreground uppercase">{group.title}</h3>
          <div className="flex flex-col gap-4">
            {group.items.map((item) => (
              <Collapsible
                key={item.q}
                className="group/faq rounded-lg bg-secondary"
              >
                <CollapsibleTrigger className="flex w-full items-center justify-between gap-4 rounded-lg px-5 py-3.5 text-left type-h6 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/20">
                  {item.q}
                  <ChevronDownIcon
                    aria-hidden
                    className="size-5 shrink-0 text-muted-foreground transition-transform group-data-[state=open]/faq:rotate-180"
                  />
                </CollapsibleTrigger>
                <CollapsibleContent className="px-5 pb-4 type-body text-muted-foreground">
                  {item.a}
                </CollapsibleContent>
              </Collapsible>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
