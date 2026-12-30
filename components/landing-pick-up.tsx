import { LandingCarousel } from "./landing-carousel";
import { Button } from "./ui/button";

export default function LandingPickUp() {
  return (
    <div className="flex flex-col">
      <section className="flex flex-col gap-6 place-items-center bg-zinc-200 w-full p-8 md:p-12 lg:p-20">
        <h1 className="text-4xl">Pick Up in Göteborg</h1>
        <p>
          As of now, pick up available only in Gothenburg. <br />
          Order <strong>before Wednesday for same week pick-up</strong>.
        </p>
        <Button
          variant="default"
          size="lg"
          className={
            "duration-200 ease-in-out p-4 bg-green-800 text-white  hover:cursor-pointer hover:bg-green-900 hover:text-white active:text-zinc-100 active:bg-green-900 active:duration-0"
          }
        >
          Learn more
        </Button>
      </section>

      <section className="flex flex-col gap-6 w-full items-start p-8 md:p-12 lg:p-20">
        <p className="capitalize">loved by our customers</p>

        <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-2 items-center">
          <h2 className="text-4xl xl:text-8xl capitalize">
            what customers say
          </h2>
          <LandingCarousel />
        </div>
      </section>
    </div>
  );
}
