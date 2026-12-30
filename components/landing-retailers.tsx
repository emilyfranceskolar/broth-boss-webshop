import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function LandingRetailers() {
  return (
    <div className="flex flex-col gap-8 w-full">
      <section className="flex flex-col gap-6 p-8 md:p-12 lg:p-20">
        <h3 className="text-3xl xl:text-6xl capitalize">Our Retailers</h3>

        <div className="grid grid-cols-1 gap-12 items-start md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <div className="relative aspect-3/2">
              <Image
                src={"/images/landing-barabramat.jpg"}
                alt={"picture of Barabramat"}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                loading="eager"
                className="object-cover rounded-lg"
              />
            </div>

            <p className="font-bold uppercase">Bara Bra Mat</p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="relative aspect-3/2">
              <Image
                src={"/images/landing-slakthuset.jpg"}
                alt={"picture of SakhusetsmKöttboden"}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                loading="eager"
                className="object-cover rounded-lg"
              />
            </div>

            <p className="font-bold uppercase">Slakthuset Köttboden</p>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-6 w-full bg-green-900 justify-center items-center text- text-white p-8 md:p-12 lg:p-20">
        <p className="uppercase text-white font-bold text-2xl">Stay in Touch</p>
        <p>No nonsense. Reach out anytime. </p>
        <Button
          variant="default"
          size="lg"
          className={
            "duration-200 ease-in-out p-4 bg-white text-black  hover:cursor-pointer hover:bg-zinc-200 active:bg-zinc-200 active:duration-0"
          }
        >
          Contact Us
        </Button>
      </section>
    </div>
  );
}
