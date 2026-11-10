"use client"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel,
} from "@/components/ui/carousel"
import { reviews } from "./content"

function Arrow({ dir }: { dir: "prev" | "next" }) {
  const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } = useCarousel()
  const prev = dir === "prev"
  return (
    <button
      type="button"
      onClick={prev ? scrollPrev : scrollNext}
      disabled={prev ? !canScrollPrev : !canScrollNext}
      aria-label={prev ? "Previous review" : "Next review"}
      className="absolute top-1/2 hidden -translate-y-1/2 rounded-lg p-2 opacity-20 transition-opacity outline-none hover:opacity-60 focus-visible:ring-2 focus-visible:ring-ring/20 disabled:hover:opacity-20 lg:block data-[dir=prev]:-left-14 data-[dir=next]:-right-14"
      data-dir={dir}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={prev ? "/pricing/arrow-left.svg" : "/pricing/arrow-right.svg"}
        alt=""
        width={15}
        height={38}
      />
    </button>
  )
}

export function Reviews() {
  return (
    <Carousel opts={{ align: "start" }} className="w-full max-w-[940px]">
      <CarouselContent className="-ml-5 pt-10">
        {reviews.map((r) => (
          <CarouselItem key={r.name} className="basis-full pl-5 sm:basis-1/2 lg:basis-1/3">
            <figure className="relative flex h-[248px] flex-col rounded-lg bg-background px-6 pt-14 pb-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={r.photo}
                alt=""
                width={80}
                height={80}
                className="absolute -top-10 left-1/2 size-20 -translate-x-1/2 rounded-full object-cover"
              />
              <div aria-hidden className="absolute top-8 left-6 flex gap-1.5 opacity-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/pricing/quote-mark-1.svg" alt="" width={17} height={35} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/pricing/quote-mark-2.svg" alt="" width={17} height={35} />
              </div>
              <blockquote className="relative type-body text-foreground">{r.quote}</blockquote>
              <figcaption className="relative mt-6 type-body text-foreground">— {r.name}</figcaption>
            </figure>
          </CarouselItem>
        ))}
      </CarouselContent>
      <Arrow dir="prev" />
      <Arrow dir="next" />
    </Carousel>
  )
}
