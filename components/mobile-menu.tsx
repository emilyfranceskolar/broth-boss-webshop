"use client";

import { ArrowRight, Menu, XLineTop } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { accountLink, navLinks } from "./nav-links";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex md:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={"mobile-menu"}
        className=""
      >
        {open ? <XLineTop size={24} /> : <Menu size={24} />}
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute left-0 right-0 top-full z-10 px-3 flex flex-col gap-1 border-b bg-white uppercase font-semibold"
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b p-3"
            >
              <div className="flex justify-between">
                {link.label}
                <ArrowRight />
              </div>
            </Link>
          ))}
          <div className="flex justify-between p-3">
            <Link href={accountLink.href}>{accountLink.label}</Link>
            <ArrowRight />
          </div>
          {/* <Link href="/" className="p-3" onClick={() => setOpen(false)}>
            Account
          </Link> */}
        </div>
      )}
    </div>
  );
}
