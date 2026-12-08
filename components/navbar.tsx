import { ShoppingBag, Soup, UserRound } from "lucide-react";
import Link from "next/link";

export function NavBar() {
  return (
    <div>
      <nav className="p-8">
        <ul className="flex justify-between items-center gap-6">
          <div className="flex justify-between items-center gap-1">
            <Link href={"/"}>
              <Soup size={24} />
            </Link>
            <Link className="text-2xl font-semibold" href={"/"}>
              Broth Boss
            </Link>
          </div>

          <div className="flex gap-6 font-medium ">
            <Link
              className="hover:underline underline-offset-8 transition duration-300 ease-in"
              href={"/"}
            >
              Products
            </Link>

            <Link className="hover:underline underline-offset-8" href={"/"}>
              About
            </Link>

            <Link className="hover:underline underline-offset-8" href={"/"}>
              FAQ
            </Link>

            <Link className="hover:underline underline-offset-8" href={"/"}>
              Contact
            </Link>
          </div>

          <div className="flex gap-4">
            <Link href={"/"}>
              <UserRound size={24} />
            </Link>

            <Link href={"/"}>
              <ShoppingBag size={24} />
            </Link>
          </div>
        </ul>
      </nav>
    </div>
  );
}
