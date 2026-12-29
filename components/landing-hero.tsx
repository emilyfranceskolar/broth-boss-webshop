import Image from "next/image";

export default function LandingHero() {
  return (
    <div className="flex flex-col items-center gap-4">
      <section className="relative w-full h-64 md:h-80 lg:h-96 xl:h-112">
        <Image
          src={"/images/landing-page-hero.avif"}
          alt={"pic of warm broth"}
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center text-white">
          <h1 className="text-4xl font-bold md:text-8xl mb-6">
            Delicious (Bone) Broth
          </h1>
          <p className="font-bold">Made from seasonal and local produce. </p>
        </div>
      </section>
    </div>
  );
}
