import Link from "next/link";
import { Ext } from "@/components/sign";

const GROUPS: { title: string; links: [string, string][] }[] = [
  {
    title: "Find me",
    links: [
      ["GitHub", "https://github.com/playlikeboy"],
      ["LinkedIn", "https://www.linkedin.com/in/sh20raj/"],
      ["Peerlist", "https://peerlist.io/sh20raj"],
      ["Dev.to", "https://dev.to/sh20raj"],
      ["GitLab", "https://gitlab.com/SH20RAJ"],
      ["Codolio", "https://codolio.com/profile/sh20raj"],
    ],
  },
  {
    title: "Look around",
    links: [
      ["Projects", "/projects"],
      ["Writing", "/blog"],
      ["Timeline", "/timeline"],
      ["Exploring", "/exploring"],
      ["Ride the road", "/ride"],
    ],
  },
  {
    title: "Check my work",
    links: [
      ["Proof for every claim", "/proof"],
      ["Bug journal", "/bugs"],
      ["Product uptime", "/status"],
      ["Résumé online", "/resume"],
    ],
  },
  {
    title: "Support my work",
    links: [
      ["Razorpay (INR)", "https://razorpay.me/@iamsh"],
      ["PayPal (international)", "https://paypal.me/sh20raj"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="sign-yellow sheet mt-28 print:hidden">
      <div className="shell pb-12 pt-16 sm:pt-24">
        <p className="pave text-[length:var(--pave-3)] !leading-[1.12]">Hiring?<br />Write to me</p>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-x-16 gap-y-8 border-t-4 border-ink pt-8">
          <a
            href="mailto:sh20raj@gmail.com"
            className="text-[length:clamp(1.6rem,1rem+3vw,3.5rem)] font-extrabold leading-none tracking-tight underline decoration-[3px] underline-offset-[0.22em] hover:decoration-[6px]"
          >
            sh20raj@gmail.com
          </a>
          <p className="max-w-[44ch] text-lg leading-snug">
            Open to SDE, forward-deployed and DevOps internships and new-grad roles. B.Tech CSE at BIT Mesra, graduating May 2028. Based in Ranchi,
            India.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
          {GROUPS.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <p className="text-lg font-extrabold">{g.title}</p>
              <ul className="mt-2">
                {g.links.map(([label, href]) => (
                  <li key={href}>
                    {href.startsWith("/") ? (
                      <Link href={href} className="inline-block py-1 underline-offset-4 hover:underline">{label}</Link>
                    ) : (
                      <Ext href={href} className="inline-block py-1 underline-offset-4 hover:underline">{label}</Ext>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
    </footer>
  );
}
