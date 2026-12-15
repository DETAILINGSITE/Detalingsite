import { Phone } from "lucide-react";
import Link from "next/link";
import { business } from "@/config/business";
import { buttonVariants } from "@/components/ui/button";
import { NAV } from "@/lib/site/nav";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";

export function Header({ minimal = false }: { minimal?: boolean }) {
  return (
    <header
      className="sticky top-0 z-50 border-b border-white/10 bg-[#0d0d0d]/92 backdrop-blur-xl"
      style={{ viewTransitionName: "site-header" }}
    >
      <div className="container-site flex h-[var(--header-h)] items-center justify-between gap-4">
        <Link href="/" aria-label={`${business.name} — home`} className="shrink-0">
          <Logo />
        </Link>
        {!minimal && (
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center px-3.5 text-[0.78rem] font-semibold tracking-[0.1em] text-fg-muted uppercase transition-colors duration-300 hover:text-fg"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div className="flex items-center gap-2">
          <a
            href={`tel:${business.contact.phone}`}
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "hidden tracking-normal normal-case md:inline-flex")}
          >
            <Phone aria-hidden="true" />
            {/* Logo, nav and full number don't fit on small laptops: icon only there. */}
            <span className="tabular lg:max-xl:sr-only">{business.contact.phoneDisplay}</span>
          </a>
          <Link href="/book" className={cn(buttonVariants({ size: "sm" }), "hidden min-h-11 sm:inline-flex")}>
            Book Now
          </Link>
          {!minimal && <MobileMenu phone={business.contact.phone} phoneDisplay={business.contact.phoneDisplay} />}
        </div>
      </div>
    </header>
  );
}
