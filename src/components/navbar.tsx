import Link from "next/link";
import { Mark } from "@/components/logos";
import { ScrollRoad } from "@/components/motion";
import { NavActions } from "@/components/nav-actions";

const NAV = [
  { href: "/projects", label: "Projects" },
  { href: "/open-source", label: "Open source" },
  { href: "/blog", label: "Writing" },
  { href: "/timeline", label: "Timeline" },
  { href: "/story", label: "Story" },
] as const;

export default function Navbar() {
  return (
    <header className="sign-yellow sticky top-0 z-50 print:hidden">
      <nav aria-label="Site" className="shell flex flex-wrap items-center gap-x-3 max-[379px]:gap-x-1 pb-4 pt-2.5 lg:gap-x-8 lg:min-h-16 lg:flex-nowrap lg:py-2">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-xl font-extrabold leading-none tracking-tight max-[379px]:text-[1.0625rem] max-[359px]:text-base">
          <Mark tone="ink" className="!w-9 sm:!w-10" />
          <span className="pt-1">Shaswat Raj</span>
        </Link>
        <ul className="order-last flex w-full justify-between gap-x-2 pt-1.5 max-[359px]:gap-x-1 sm:justify-start sm:gap-x-7 lg:order-none lg:w-auto lg:flex-1 lg:pt-0">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-block whitespace-nowrap py-1 text-[0.875rem] max-[359px]:text-[0.8125rem] font-semibold decoration-2 underline-offset-[6px] hover:underline sm:text-base lg:pt-2"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          <NavActions />
          <a href="/resume.pdf" className="btn btn-solid ml-1 !min-h-10 px-3 max-[379px]:px-2.5 sm:ml-2 sm:px-4 text-[0.9375rem]">
            Résumé
          </a>
        </div>
      </nav>
      <ScrollRoad />
    </header>
  );
}
