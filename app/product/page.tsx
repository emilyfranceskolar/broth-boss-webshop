import connectDB from "@/lib/mongodb";
import Product from "@/models/product";

export default async function ProductPage() {
  "use cache";
  await connectDB();
  // .lean() = Mongoose only returns plain JavaScript objects
  const products = await Product.find({ isActive: true }).lean();

  return (
    <div className="flex flex-col items-center p-8  ">
      <h1 className="text-4xl">All Products</h1>
      <div className="p-8 flex items-center justify-center gap-4">
        {products.map((product) => (
          <div key={product.slug} className="">
            {product.name}
          </div>
        ))}
      </div>
    </div>
  );
}
