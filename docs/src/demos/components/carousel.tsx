"use client";

import * as Card from "@liquid-glass/registry/components/card";
import * as Carousel from "@liquid-glass/registry/components/carousel";

export default function CarouselDemo() {
  return (
    <Carousel.Carousel className="w-[min(21rem,calc(100%-4rem))]" aria-label="Field notes">
      <Carousel.CarouselContent>
        {["Field notes", "Studio index", "Color studies"].map((title) => (
          <Carousel.CarouselItem key={title}>
            <Card.Card className="m-1 min-h-28 justify-center text-center" variant="flat">
              <Card.CardContent>{title}</Card.CardContent>
            </Card.Card>
          </Carousel.CarouselItem>
        ))}
      </Carousel.CarouselContent>
      <Carousel.CarouselPrevious />
      <Carousel.CarouselNext />
    </Carousel.Carousel>
  );
}
