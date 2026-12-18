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
  eager?: boolean;
}

export function ProductCard({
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
      <div className="relative aspect-video w-full">
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
      <CardHeader className="flex flex-1 flex-col gap-2 ">
        <CardTitle className="flex justify-between items-center">
          {name}
        </CardTitle>
        <CardDescription className="text-foreground">
          {description}
        </CardDescription>
      </CardHeader>
      <div className="flex justify-between gap-12 px-6">
        <p className="font-normal">{`In stock: ${stock}`}</p>
        <p className="font-medium">{price} kr</p>
      </div>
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
            "flex-1 duration-400 ease-in-out hover:cursor-pointer  hover:bg-olive-900 hover:text-zinc-100"
          }
        >
          Add to cart
        </Button>
      </CardFooter>
    </Card>
  );
}
