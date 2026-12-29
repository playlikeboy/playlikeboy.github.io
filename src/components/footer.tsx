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
    <footer className="sign-yellow mt-24 print:hidden">
      <div className="shell grid gap-12 pb-12 pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <p className="max-w-[16ch] text-[length:var(--step-3)] font-extrabold leading-[1.05] tracking-tight">Hiring? Write to me.</p>
          <a
            href="mailto:sh20raj@gmail.com"
            className="mt-6 inline-block text-[length:var(--step-1)] font-bold underline decoration-2 underline-offset-[6px] hover:decoration-4 sm:text-3xl"
          >
            sh20raj@gmail.com
          </a>
          <p className="mt-6 max-w-[46ch]">
            Open to SDE, forward-deployed and DevOps internships and new-grad roles. B.Tech CSE at BIT Mesra, graduating May 2028. Based in Ranchi,
            India.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
          {GROUPS.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <p className="font-extrabold">{g.title}</p>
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
