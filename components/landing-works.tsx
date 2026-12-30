import { Anchor, FlaskConicalOff, Leaf, Soup } from "lucide-react";

export default function LandingWorks() {
  return (
    <div className="flex flex-col place-items-center">
      <section className="grid w-full grid-cols-1 p-6 lg:p-20 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col place-items-center gap-4 p-6">
          <Anchor />
          <p className="">Hand made in Göteborg</p>
        </div>
        <div className="flex flex-col place-items-center gap-4 p-6">
          <Leaf />
          <p className="">Local & seasonal produce</p>
        </div>
        <div className="flex flex-col place-items-center gap-4 p-6">
          <Soup />
          <p className="">Slow-simmered for hrs</p>
        </div>
        <div className="flex flex-col place-items-center gap-4 p-6">
          <FlaskConicalOff />
          <p className="">No preservatives</p>
        </div>
      </section>

      <section className="w-full">Hello hello</section>
    </div>
  );
}
