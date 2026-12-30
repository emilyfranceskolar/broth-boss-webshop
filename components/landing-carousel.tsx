"use client";

import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

const quotes = [
  { text: "Quote from a customer", name: "Customer 1" },
  { text: "Another quote", name: "Customer 2" },
  { text: "A third quote", name: "Customer 3" },
];

export function LandingCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <div className="w-full px-12">
      <Carousel setApi={setApi} className="w-full">
        <CarouselContent>
          {quotes.map((quote) => (
            <CarouselItem key={quote.name}>
              <Card className="m-px">
                <CardContent className="flex min-h-64 flex-col items-center justify-center gap-4 p-6 text-center">
                  <p className="text-2xl">&ldquo;{quote.text}&rdquo;</p>
                  <p className="text-sm text-muted-foreground">{quote.name}</p>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
      <div className="py-2 text-center text-sm text-muted-foreground">
        Slide {current} of {quotes.length}
      </div>
    </div>
  );
}
