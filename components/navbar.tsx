import { ShoppingBag, UserRound } from "lucide-react";
import Link from "next/link";

export function NavBar() {
  return (
    <div>
      <nav className="px-24 py-12 font-inter">
        <ul className="flex justify-between items-center gap-6">
          <div className="flex justify-between items-center gap-0.5">
            {/* <Link href={"/"}>
              <Soup size={24} />
            </Link> */}
            <Link className="text-2xl font-medium uppercase " href={"/"}>
              Broth Boss
            </Link>
          </div>

          <div className="flex gap-3  uppercase font-semibold">
            <Link
              className="hover:underline underline-offset-8 transition decoration-1 p-3"
              href={"/"}
            >
              Products
            </Link>

            <Link
              className="hover:underline underline-offset-8 decoration-1 p-3"
              href={"/"}
            >
              About
            </Link>

            <Link
              className="hover:underline underline-offset-8 decoration-1 p-3"
              href={"/"}
            >
              FAQ
            </Link>

            <Link
              className="hover:underline underline-offset-8 decoration-1 p-3"
              href={"/"}
            >
              Learn
            </Link>

            <Link
              className="hover:underline underline-offset-8 decoration-1 p-3"
              href={"/"}
            >
              Contact
            </Link>
          </div>

          <div className="flex gap-2 justify-center items-center">
            <Link className="hover:bg-gray-200 p-3 rounded-md" href={"/"}>
              <UserRound size={24} />
            </Link>

            <Link className="hover:bg-gray-200 p-3 rounded-md" href={"/"}>
              <ShoppingBag size={24} />
            </Link>
          </div>
        </ul>
      </nav>
    </div>
  );
}
