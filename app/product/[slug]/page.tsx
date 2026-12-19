import { Button } from "@/components/ui/button";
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
  return Product.findOne({ slug, isActive: true }).select("-_id").lean();
}

export async function generateStaticParams() {
  await connectDB();
  const products = await Product.find({ isActive: true }).select("slug").lean();
  return products.map((product) => ({ slug: product.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export default function SingleProductPage({ params }: Props) {
  return (
    <div className="p-8">
      <Link href="/product">
        <Button variant="outline" className="flex gap-2 border-0 ">
          <ChevronLeft data-icon="inline-start" />
          All products
        </Button>
      </Link>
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
    <main className="mt-6 grid gap-8 md:grid-cols-2 md:gap-16">
      <div className="relative aspect-square overflow-hidden rounded-lg">
        <Image
          src={product.image.url}
          alt={product.image.alt}
          fill
          sizes="(min-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-6 p-4">
        <h1 className="text-4xl">{product.name}</h1>
        <p>{product.description}</p>
        <p>{product.price / 100} kr</p>
        <p>In stock: {product.stock}</p>
      </div>
    </main>
  );
}
