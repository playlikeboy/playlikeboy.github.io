import { board, mergesByMonth } from "@/lib/series";
import { Flap } from "@/components/flap";

const TOP = Math.max(...mergesByMonth.map((m) => m.count));

/** The counts on the green sign, by project or by month. Radio buttons and CSS, like the product stage. */
export function MergeBoard() {
  return (
    <div className="merge-board">
      <fieldset className="switch">
        <legend className="sr-only">Show merged pull requests</legend>
        <input type="radio" name="merge-view" id="by-project" defaultChecked className="sr-only" />
        <label htmlFor="by-project">By project</label>
        <input type="radio" name="merge-view" id="by-month" className="sr-only" />
        <label htmlFor="by-month">By month</label>
      </fieldset>

      <div className="merge-views">
        <table className="merge-project w-full border-collapse self-start">
          <caption className="sr-only">Merged pull requests by project</caption>
          <thead className="sr-only">
            <tr><th scope="col">Project</th><th scope="col">Merged pull requests</th></tr>
          </thead>
          <tbody>
            {board.rows.map((r) => (
              <tr key={r.name} className="border-b border-border">
                <th scope="row" className="py-2.5 text-left">
                  <span className="block text-2xl font-bold leading-tight tracking-tight sm:text-[1.7rem]">{r.name}</span>
                  <span className="block text-[0.9375rem] font-normal leading-snug text-muted-foreground">{r.about}</span>
                </th>
                <td className="py-2.5 pl-4 text-right align-middle"><Flap value={r.count} pad={2} /></td>
              </tr>
            ))}
            <tr>
              <th scope="row" className="pt-3 text-left text-xl font-semibold leading-tight">{board.others.projects} other projects</th>
              <td className="pt-3 pl-4 text-right"><Flap value={board.others.count} pad={2} /></td>
            </tr>
          </tbody>
        </table>

        <table className="merge-month" data-motion="">
          <caption>
            Merged pull requests by month, 2026
          </caption>
          <thead className="sr-only">
            <tr><th scope="col">Month</th><th scope="col">Merged pull requests</th></tr>
          </thead>
          <tbody>
            {mergesByMonth.map((m) => (
              <tr key={m.month}>
                <th scope="row"><abbr title={m.long} className="no-underline">{m.short}</abbr></th>
                <td>
                  <span className="bar" style={{ height: `${(m.count / TOP) * 100}%` }} aria-hidden="true" />
                  <span className={m.count ? "bar-n" : "bar-n bar-zero"} style={{ bottom: `${(m.count / TOP) * 100}%` }}>{m.count}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
