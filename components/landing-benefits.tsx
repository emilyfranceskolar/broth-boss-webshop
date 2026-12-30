import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function LandingBenefits() {
  return (
    <div className="flex flex-col items-center justify-center">
      <section>
        <p className="p-14 md:p-18 lg:p-20 flex-wrap">
          Slow-simmered bones (<strong> or no bones</strong> if you prefer),
          vegetables and herbs. A warm, nourishing cup that supports all round
          energy.
        </p>
      </section>

      <section className="w-full">
        <div className="grid grid-cols-1 items-start md:grid-cols-2">
          <div className="bg-green-900 text-white flex flex-col gap-8 items-start p-8 md:p-16 lg:p-18 xl:p-24">
            <p className="capitalize">Why bone broth</p>
            <h1 className="capitalize text-5xl md:text-6xl lg:text-7xl -ml-1.5">
              Benefits
            </h1>
            <p className="flex-wrap">
              Naturally rich in protein, collagen, minerals and vitamins. <br />{" "}
              Bone broth supports energy, recovery and wellbeing. <br /> Nothing
              added that you would not cook with at home.
            </p>
            <Button
              variant="default"
              size="lg"
              className={
                "duration-200 ease-in-out p-4 bg-white text-black  hover:cursor-pointer hover:bg-zinc-200 active:bg-zinc-200 active:duration-0"
              }
            >
              Read more
            </Button>
          </div>
          <div className="relative aspect-3/2 w-full md:aspect-auto md:h-full">
            <Image
              src={"/images/landing-benefits.avif"}
              alt={"pic of warm broth"}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              loading="eager"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
