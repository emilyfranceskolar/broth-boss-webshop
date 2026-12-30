import Image from "next/image";

export default function LandingRetailers() {
  return (
    <div className="flex flex-col gap-8 p-8 md:p-12 lg:p-20">
      <section className="w-full">
        <h3 className="text-4xl xl:text-6xl capitalize">Our Retailers</h3>
      </section>
      <section className="flex flex-col gap-6">
        <div className="relative h-64">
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
        <div className="relative h-64">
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
      </section>
    </div>
  );
}
