import { ShoppingBag, UserRound } from "lucide-react";
import Link from "next/link";
import { MobileMenu } from "./mobile-menu";
import { navLinks } from "./nav-links";

export function NavBar() {
  return (
    <div className="sticky top-0 z-50 bg-white">
      <nav className="relative px-6 py-3 lg:px-18 xl:px-24 font-inter border-b">
        <div className="flex justify-between items-center gap-6">
          <Link
            className="text-2xl font-medium uppercase min-w-9 p-2"
            href={"/"}
          >
            BrothBoss
          </Link>

          <div className="hidden md:flex gap-3 uppercase font-semibold">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:underline underline-offset-8 decoration-1 p-2"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex gap-2 justify-center items-center">
            <Link
              href={"/"}
              aria-label="Account"
              className="hidden md:block hover:bg-gray-100 p-2 rounded-md"
            >
              <UserRound size={24} aria-hidden="true" />
            </Link>

            <Link
              href={"/"}
              className="hover:bg-gray-100 p-2 rounded-md"
              aria-label="Shopping Cart"
            >
              <ShoppingBag size={24} aria-hidden="true" />
            </Link>

            <MobileMenu />
          </div>
        </div>
      </nav>
    </div>
  );
}
