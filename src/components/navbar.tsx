import Link from "next/link";
import { NavActions } from "@/components/nav-actions";

const NAV = [
  { href: "/projects", label: "Projects" },
  { href: "/open-source", label: "Open source" },
  { href: "/blog", label: "Writing" },
  { href: "/story", label: "Story" },
] as const;

export default function Navbar() {
  return (
    <header className="sign-yellow sticky top-0 z-50 print:hidden">
      <nav aria-label="Site" className="shell flex flex-wrap items-center gap-x-8 pb-2 pt-2.5 sm:min-h-16 sm:flex-nowrap sm:py-2">
        <Link href="/" className="shrink-0 pt-1 text-xl font-extrabold leading-none tracking-tight">
          Shaswat Raj
        </Link>
        <ul className="order-last flex w-full gap-x-5 pt-1.5 sm:order-none sm:w-auto sm:flex-1 sm:gap-x-7 sm:pt-0">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-block whitespace-nowrap py-1 text-[0.9375rem] font-semibold decoration-2 underline-offset-[6px] hover:underline sm:pt-2 sm:text-base"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-1 sm:ml-0">
          <NavActions />
          <a href="/resume.pdf" className="btn btn-solid ml-2 !min-h-10 px-4 text-[0.9375rem]">
            Résumé
          </a>
        </div>
      </nav>
    </header>
  );
}
