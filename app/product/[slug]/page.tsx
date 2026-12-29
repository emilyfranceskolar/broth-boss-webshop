import { CounterButton } from "@/components/shadcnblocks/counter-button";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import connectDB from "@/lib/mongodb";
import Product from "@/models/product";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

async function getProduct(slug: string) {
  "use cache";
  await connectDB();
  // .lean() = Mongoose only returns plain JavaScript objects
  const product = await Product.findOne({ slug, isActive: true }).lean();

  if (!product) return null;

  return { ...product, _id: product._id.toString() };
}

export async function generateStaticParams() {
  await connectDB();
  const products = await Product.find({ isActive: true }).select("slug").lean();

  return products.map((product) => ({ slug: product.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export default function SlugProductPage({ params }: Props) {
  return (
    <div className="p-8 lg:px-18 xl:px-26">
      <Suspense fallback={<p>Loading product...</p>}>
        <ProductDetails params={params} />
      </Suspense>
    </div>
  );
}

async function ProductDetails({ params }: Props) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) notFound();

  return (
    <>
      <Link
        href="/product"
        className="flex items-center gap-2 hover:underline hover:underline-offset-8 hover:decoration-2"
      >
        <ChevronLeft />
        All products
      </Link>

      <div className="grid lg:grid-cols-2 place-items-center gap-8 lg:gap-16 text-lg py-8">
        <div className="relative aspect-square w-full rounded-lg overflow-hidden order-first lg:order-0">
          <Image
            src={product.image.url}
            alt={product.image.alt}
            loading="eager"
            fill
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-8 w-full lg:w-3/4">
          <h1 className="text-4xl">{product.name}</h1>
          <div className="">
            <p>Description: {product.description}</p>
            <div className="flex flex-col gap-6 mt-12 lg:mt-8">
              <div className="flex justify-between">
                <p>Weight:</p>
                <p> {product.sizeMl} ml</p>
              </div>
              <div className="flex justify-between">
                <p>Price </p>
                <p> {product.price / 100} kr</p>
              </div>
              <p className="text-sm text-zinc-500">Article nr: {product._id}</p>
            </div>
          </div>

          <Separator />

          <div className="flex flex-wrap gap-6 justify-between items-center text-base/4">
            <CounterButton />
            <div className="flex flex-1 gap-2 justify-start items-center">
              <label className="flex items-center gap-2">
                <Checkbox /> 1 portion
              </label>

              <label className="flex items-center gap-2">
                <Checkbox /> Box (6*{product.sizeMl})ml
              </label>
            </div>
          </div>
          <Button
            variant="outline"
            size="lg"
            className={
              "duration-400 ease-in-out hover:cursor-pointer hover:text-white hover:bg-olive-900 active:text-zinc-100 active:bg-olive-900 active:duration-0"
            }
          >
            Add to cart
          </Button>

          <Separator />
        </div>
      </div>
    </>
  );
}
