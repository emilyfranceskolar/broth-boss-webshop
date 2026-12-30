import Image from "next/image";
import { Button } from "./ui/button";

export default function LandingHero() {
  return (
    <div className="flex flex-col items-center gap-4">
      <section className="relative w-full h-72 xl:h-112">
        <Image
          src={"/images/landing-page-hero.avif"}
          alt={"pic of warm broth"}
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 z-10 flex flex-col place-items-center justify-center gap-6 px-4 text-center text-white">
          <h1 className="text-4xl font-bold md:text-8xl">Delicious Broth</h1>
          <p className="font-bold">Made from seasonal and local produce. </p>

          <div className="flex justify-center w-1/2 gap-8">
            <Button
              variant="secondary"
              size="lg"
              className={
                "duration-200 ease-in-out p-4 bg-green-800 text-white  hover:cursor-pointer hover:bg-green-900 hover:text-white active:text-zinc-100 active:bg-green-900 active:duration-0"
              }
            >
              Shop Now
            </Button>
            <Button
              variant="default"
              size="lg"
              className={
                "duration-200 ease-in-out p-4 bg-white text-black  hover:cursor-pointer hover:bg-zinc-200 active:bg-zinc-200 active:duration-0"
              }
            >
              Learn more
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
