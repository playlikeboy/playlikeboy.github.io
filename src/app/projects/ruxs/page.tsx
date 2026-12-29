import type { Metadata } from "next";
import { CaseStudy, Part, caseStudyMetadata } from "../case-study";

export const metadata: Metadata = caseStudyMetadata(
  "ruxs",
  "RUXs: one app for your neighbourhood",
  "Kids' classes, the RUXs Store, and daily tiffin, water and milk on one monthly bill, built on a ledger nobody can edit. Founded, built and run by one engineer.",
);

export default function RuxsCaseStudy() {
  return (
    <CaseStudy
      id="ruxs"
      lede={<p>Kids&apos; classes and learning kits, the RUXs Store, and daily tiffin, water and milk, on one bill a month.</p>}
      fields={[
        ["Since", "2026"],
        ["Where it is", "Live at ruxs.in"],
        ["My part", "Founder and only engineer"],
        ["Built with", "Next.js, PostgreSQL, Cloudflare Workers, Drizzle, Capacitor, Playwright"],
      ]}
      links={[["How the ledger works", "/blog/append-only-paise-ledgers-in-ruxs"]]}
    >
      <Part title="The notebook it replaces">
        <p>In an Indian neighbourhood, tiffin, milk and 20-litre water cans run on WhatsApp chats and a paper notebook, the <em>khata</em>.</p>
        <p>A tiffin vendor with 80 customers settles every skip, extra meal and payment by hand, every evening. A mistake costs somebody money, and nobody trusts the other person&apos;s notebook.</p>
      </Part>
      <Part title="What each person gets">
        <ul>
          <li><strong>Households</strong> order, skip a day or add a meal before the daily cutoff. They don&apos;t need an account: one private link opens their khata and their bills.</li>
          <li><strong>Vendors</strong> get a run sheet in the morning, the number of meals to cook, a record of returnable cans, and monthly bills.</li>
          <li><strong>I</strong> get an admin console, and the unglamorous job of keeping all of it right.</li>
        </ul>
      </Part>
      <Part title="Money you can&apos;t edit">
        <p>Amounts are kept in whole paise, never as decimals. An entry can be added to the ledger but never changed, so a correction is another entry that everyone can see.</p>
        <p>Each delivery, fee, deposit and payment carries its own key. If a request is sent twice, it still counts once.</p>
      </Part>
      <Part title="What happens at the cutoff">
        <p>At the cutoff, one database statement fixes the number of meals for the kitchen. A skip that comes later changes the bill, not the food that is already being cooked.</p>
        <p>The database itself keeps tiffin, water, milk and classes apart, so a bug in one can&apos;t write into another.</p>
      </Part>
      <Part title="Decisions I&apos;d defend">
        <ul>
          <li>The vendor pays. Households and delivery staff use it free.</li>
          <li>Prices, schedules and delivery areas always come from the vendor, never from a default of mine.</li>
          <li>Before kids&apos; classes opened, I wrote a child-safeguarding policy and audited the app&apos;s security myself.</li>
        </ul>
      </Part>
      <Part title="What it taught me">
        <p>The hard part of local commerce isn&apos;t the catalogue. It&apos;s the day: who skipped, what arrived, what is owed. Get that right and a vendor trusts you.</p>
      </Part>
    </CaseStudy>
  );
}
