import Link from "next/link";
import type { Metadata } from "next";
import { CaseStudy, caseStudyMetadata } from "../case-study";
import { shots } from "@/data/shots";
import { State } from "@/components/sign";

export const metadata: Metadata = caseStudyMetadata(
  "ruxs",
  "RUXs: the operating layer for everyday household life",
  "Dual-sided platform for recurring neighbourhood tiffins, 20L returnable water cans, milk, and local services — built with integer-paise append-only ledgers, IST cutoffs, Postgres vendor-type triggers, and Cloudflare Hyperdrive.",
);

export default function RuxsCaseStudy() {
  return (
    <CaseStudy
      shot={shots.ruxs}
      title="RUXs: replacing a vendor's WhatsApp chats and paper khata"
      fields={[
        ["Date", "2026 – present"],
        ["Status", <span key="s"><State state="live" /> ruxs.in</span>],
        ["Stack", "Next.js 16, Cloudflare Workers (OpenNext), Hyperdrive Postgres, Drizzle ORM, Bun, Capacitor Android, Playwright"],
        ["Role", "Founder; sole engineer"],
      ]}
      lede={
        <p>
          In Indian neighbourhoods, daily tiffins, milk, and 20-litre returnable water cans run on WhatsApp chats and
          paper <em>khata</em> notebooks. RUXs turns that routine into four focused surfaces — public discovery,
          household subscriptions (<code>/app</code> + passwordless <code>/c/[token]</code>), merchant operations (
          <code>/merchant-panel</code>), and admin (<code>/admin</code>) — backed by strict integer-paise accounting.
        </p>
      }
      links={[
        ["Live", "https://ruxs.in"],
        ["Code", "https://github.com/playlikeboy/ruxs", "playlikeboy/ruxs"],
        ["Deep-dive", "/blog/append-only-paise-ledgers-in-ruxs", "Append-only paise ledgers & IST cutoffs"],
      ]}
    >
      <h2>The problem</h2>
      <p>
        A tiffin vendor with 80 customers reconciles skips, extra meals and payments by hand every evening. Mistakes cost
        money on both sides, and nobody trusts the other&apos;s notebook.
      </p>

      <h2>What I built</h2>
      <ul>
        <li>
          <strong>Four isolated surfaces + Android wrapper:</strong> static edge-cached public site, household app (
          <code>/app</code> + private link <code>/c/[token]</code>), merchant ops portal (morning run sheets, kitchen
          counts, returnable can deposits, monthly billing), admin console, and a Capacitor Android wrapper.
        </li>
        <li>
          <strong>Append-only integer-paise ledger:</strong> money never uses floats or mutable balances; every
          delivery, late fee, deposit, and Razorpay webhook write carries a unique idempotency key inside{" "}
          <code>ledger_entries</code>.
        </li>
        <li>
          <strong>IST daily cutoff state machine &amp; SQL triggers:</strong> at cutoff, one idempotent{" "}
          <code>INSERT ... SELECT</code> freezes kitchen counts while post-cutoff skips adjust ledger charges separately;
          PostgreSQL triggers enforce polymorphic <code>vendor_type</code> isolation across verticals (tiffin, water,
          milk, fitness, physio, stores, kids).
        </li>
        <li>
          Per-request Cloudflare Hyperdrive PostgreSQL pooling (<code>maxUses: 1</code>), Worker cron ticks, and
          Playwright end-to-end tests. See <Link href="/blog/append-only-paise-ledgers-in-ruxs" className="a-link">the ledger architecture write-up</Link>.
        </li>
      </ul>

      <h2>Decisions</h2>
      <ul>
        <li>
          The vendor pays; households and delivery staff use it free. Households don&apos;t even need an account: they get
          one private link to their khata and bills.
        </li>
        <li>
          Money and fulfilment correctness come before visual polish. Prices, schedules and service areas always come from
          the provider, never a platform-wide default.
        </li>
        <li>
          Kids&apos; services shipped with a written child-safeguarding policy, and I ran my own security and route audits
          before opening them up.
        </li>
      </ul>

      <h2>What I took from it</h2>
      <p>
        The hard part of local commerce is not the catalogue. It is the daily state machine: who skipped, what got
        delivered, what is owed. Getting that right is what earns a vendor&apos;s trust.
      </p>
    </CaseStudy>
  );
}
