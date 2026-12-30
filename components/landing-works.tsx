import { Anchor, FlaskConicalOff, Leaf, Soup } from "lucide-react";
import Image from "next/image";
import { Badge } from "./ui/badge";

export default function LandingWorks() {
  return (
    <div className="flex flex-col place-items-center">
      <section className="grid w-full grid-cols-1 p-2 lg:p-20 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col place-items-center gap-4 p-6">
          <Anchor />
          <p>Hand made in Göteborg</p>
        </div>
        <div className="flex flex-col place-items-center gap-4 p-6">
          <Leaf />
          <p>Local & seasonal produce</p>
        </div>
        <div className="flex flex-col place-items-center gap-4 p-6">
          <Soup />
          <p>Slow-simmered for hrs</p>
        </div>
        <div className="flex flex-col place-items-center gap-4 p-6">
          <FlaskConicalOff />
          <p>No preservatives</p>
        </div>
      </section>

      <section className="flex w-full flex-col items-start gap-4 p-8 md:p-12 lg:p-20">
        <p className="capitalize text-sm">Simple: from freezer to pot/cup</p>
        <h1 className="capitalize text-4xl">How it works</h1>

        <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* card 1 */}
          <div className="flex flex-col gap-4">
            <div className="relative h-64">
              <Image
                src={"/images/landing-pick-up.avif"}
                alt={"picture of pick-up window"}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                loading="eager"
                className="object-cover rounded-lg"
              />
            </div>
            <Badge variant="secondary" className="bg-zinc-200 size-8">
              1
            </Badge>
            <p className="">Available for pick-up Monday-Saturday </p>
          </div>
          {/* card 3 */}
          <div className="flex flex-col gap-4">
            <div className="relative h-64">
              <Image
                src={"/images/landing-frozen.avif"}
                alt={"picture of frozen food tuper-ware"}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                loading="eager"
                className="object-cover rounded-lg"
              />
            </div>
            <Badge variant="secondary" className="bg-zinc-200 size-8">
              2
            </Badge>
            <p className="">
              Keeps 1 year in the freezer, 1 week in the fridge{" "}
            </p>
          </div>
          {/* card 3 */}
          <div className="flex flex-col gap-4">
            <div className="relative h-64">
              <Image
                src={"/images/landing-pot-on-stove.avif"}
                alt={"picture of pot on hot stove"}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                loading="eager"
                className="object-cover rounded-lg"
              />
            </div>
            <Badge variant="secondary" className="bg-zinc-200 size-8">
              3
            </Badge>
            <p className="">Heat in a pot or microwave </p>
          </div>
          {/* card 4 */}
          <div className="flex flex-col gap-4">
            <div className="relative h-64">
              <Image
                src={"/images/landing-enjoy.avif"}
                alt={"picture of a cup of broth"}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                loading="eager"
                className="object-cover rounded-lg"
              />
            </div>
            <Badge variant="secondary" className="bg-zinc-200 size-8">
              4
            </Badge>
            <p className="">Enjoy as is, or use as a base </p>
          </div>
        </div>
      </section>
    </div>
  );
}
