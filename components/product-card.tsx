import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";

interface ProductCardProps {
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  imageAlt: string;
}

export function ProductCard({
  name,
  description,
  price,
  stock,
  imageUrl,
  imageAlt,
}: ProductCardProps) {
  return (
    <Card className="w-full pt-0 hover:bg-gray-100">
      <div className="relative aspect-video w-full">
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
      <CardHeader className="flex-col gap-4">
        <CardTitle>{name}</CardTitle>
        <CardDescription className="text-foreground">
          {description}
        </CardDescription>
        <div className="flex justify-between gap-2">
          <p className="text-lg font-medium">{stock} st</p>
          <p className="text-lg font-medium">{price} kr</p>
        </div>
      </CardHeader>
      <CardFooter className="flex gap-2 justify-between">
        {/* <Button
          variant="outline"
          size="lg"
          className={
            "flex-1 hover:cursor-pointer hover:bg-olive-900 hover:text-zinc-100"
          }
        >
          View product
        </Button> */}
        <Button
          variant="outline"
          size="lg"
          className={
            "flex-1 hover:cursor-pointer  hover:bg-olive-900 hover:text-zinc-100 hover:transition-discrete"
          }
        >
          Add to cart
        </Button>
      </CardFooter>
    </Card>
  );
}
