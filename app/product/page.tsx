import { ProductCard } from "@/components/ui/product-card";
import connectDB from "@/lib/mongodb";
import Product from "@/models/product";

export default async function ProductPage() {
  "use cache";
  await connectDB();
  // .lean() = Mongoose only returns plain JavaScript objects
  const products = await Product.find({ isActive: true }).lean();

  return (
    <div className="flex flex-col items-center p-8 ">
      <h1 className="text-4xl">BrothBoss Products</h1>

      <div className="mx-auto grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-4">
        {products.map((product) => (
          <ProductCard
            key={product.slug}
            name={product.name}
            description={product.description}
            price={product.price}
            stock={product.stock}
            imageUrl={product.image.url}
            imageAlt={product.image.alt}
          />
        ))}
      </div>
    </div>
  );
}
