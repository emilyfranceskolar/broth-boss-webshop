import { ProductCard } from "@/components/product-card";
import connectDB from "@/lib/mongodb";
import Product from "@/models/product";
import Image from "next/image";

export default async function ProductPage() {
  "use cache";
  await connectDB();
  // .lean() = Mongoose only returns plain JavaScript objects
  const products = await Product.find({ isActive: true }).lean();

  return (
    <div className="flex flex-col items-center gap-4">
      <section className="relative w-full md:h-80 lg:h-96 xl:h-112">
        <h1
          className="text-center text-2xl font-bold mt-8 px-4 md:mt-0
               md:absolute md:inset-0 md:z-10 md:flex md:items-center md:justify-center
               md:text-8xl md:text-white"
        >
          Our Products
        </h1>
        <Image
          src={"/images/hero.avif"}
          alt={"txt for pic"}
          fill
          loading="eager"
          sizes="(min-width: 768px) 100vw, 50vw"
          className="hidden md:block object-cover"
        />
      </section>

      {products.length === 0 ? (
        <p className="mt-8 text-center">
          No products available at the moment. Check back soon!
        </p>
      ) : (
        <div className="mx-auto grid w-full auto-rows-fr grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-4 px-8">
          {products.map((product, index) => (
            <ProductCard
              key={product.slug}
              slug={product.slug}
              eager={index === 0}
              name={product.name}
              description={product.description}
              price={product.price}
              stock={product.stock}
              imageUrl={product.image.url}
              imageAlt={product.image.alt}
            />
          ))}
        </div>
      )}
    </div>
  );
}
