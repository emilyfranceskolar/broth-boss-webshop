import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  slug: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  imageAlt: string;
  eager?: boolean;
}

export function ProductCard({
  slug,
  name,
  description,
  price,
  stock,
  imageUrl,
  imageAlt,
  eager = false,
}: ProductCardProps) {
  return (
    <Card className="w-full pt-0 hover:bg-gray-100">
      <Link
        href={`/product/${slug}`}
        className="relative block aspect-video w-full"
      >
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </Link>
      <CardHeader className="flex flex-1 flex-col gap-2">
        <CardTitle className="flex justify-between items-center">
          <Link href={`/product/${slug}`}>{name}</Link>
        </CardTitle>
        <CardDescription className="text-foreground">
          {description}
        </CardDescription>
      </CardHeader>
      <div className="flex justify-between gap-12 px-6">
        <p className="font-normal">{`In stock: ${stock}`}</p>
        <p className="font-medium">{price / 100} kr</p>
      </div>
      <CardFooter>
        <Button
          variant="outline"
          size="lg"
          className={
            "h-12 flex-1 flex items-center gap-2 duration-200 ease-in-out hover:cursor-pointer hover:text-white hover:bg-olive-900 active:text-zinc-100 active:bg-olive-900 active:duration-0"
          }
        >
          Add to cart
        </Button>
      </CardFooter>
    </Card>
  );
}
