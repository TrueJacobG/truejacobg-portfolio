import Link from "next/link";
import { branches, entries, type Entry, type Kind } from "@/components/timelineData";

const DOT = 14;
const FORK = 16;

const color: Record<Kind, string> = { work: "text-text", side: "text-mint", own: "text-muted" };
const legend: Record<Kind, string> = { work: "work and study", side: "side jobs", own: "my projects" };
const kinds: Kind[] = ["work", "side", "own"];

const extents = branches.map((branch) => {
  const own = entries.flatMap((entry, index) => (entry.type === "commit" && entry.branch === branch.id ? [index] : []));
  const merge = entries.findIndex((entry) => entry.type === "commit" && entry.merges === branch.id);
  return { ...branch, top: branch.running ? 0 : merge, bottom: own[own.length - 1] };
});

const x = (lane: number) => `calc(var(--gap) * ${lane} + var(--gap) / 2)`;
const reach = (lane: number) => `calc(var(--gap) * ${lane} + 1px)`;

interface LaneProps {
  lane: number;
  kind: Kind;
}

interface SegmentProps extends LaneProps {
  from: number;
  to?: number;
}

const segment = (from: number, to?: number) =>
  to === undefined ? { top: from, bottom: 0 } : { top: from, height: to - from };

const Line = ({ lane, kind, from, to }: SegmentProps) => (
  <span className={`absolute w-0.5 -translate-x-1/2 bg-current ${color[kind]}`} style={{ left: x(lane), ...segment(from, to) }} />
);

const Fork = ({ lane, kind }: LaneProps) => (
  <span
    className={`absolute rounded-br-lg border-b-2 border-r-2 border-current ${color[kind]}`}
    style={{ left: x(0), width: reach(lane), top: DOT, height: FORK }}
  />
);

const Merge = ({ lane, kind, from, to }: SegmentProps) => (
  <span
    className={`absolute rounded-tr-lg border-r-2 border-t-2 border-current ${color[kind]}`}
    style={{ left: x(0), width: reach(lane), ...segment(from, to) }}
  />
);

const Dot = ({ lane, kind, hollow = false }: LaneProps & { hollow?: boolean }) => (
  <span
    className={`absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 border-2 border-current ${hollow ? "bg-ink" : "bg-current"} ${color[kind]}`}
    style={{ left: x(lane), top: DOT }}
  />
);

const Graph = ({ entry, index }: { entry: Entry; index: number }) => {
  const visible = extents.filter(({ top, bottom }) => index >= top && index <= bottom);

  return (
    <div aria-hidden="true" className="relative w-[calc(var(--gap)*5)] shrink-0">
      {visible.map(({ id, lane, kind, running, top, bottom }) => {
        if (!running && index === top) return <Merge key={id} lane={lane} kind={kind} from={DOT - 1} />;
        return (
          <span key={id}>
            {index === bottom && lane > 0 && <Fork lane={lane} kind={kind} />}
            <Line lane={lane} kind={kind} from={running && index === 0 ? DOT : 0} to={index === bottom ? DOT : undefined} />
          </span>
        );
      })}
      {entry.type === "spur" && (
        <>
          {entry.merged && <Merge lane={entry.lane} kind={entry.kind} from={0} to={DOT} />}
          <Fork lane={entry.lane} kind={entry.kind} />
          <Dot lane={entry.lane} kind={entry.kind} />
        </>
      )}
      {visible.map(({ id, lane, kind, running }) => {
        const hasDot = (entry.type === "commit" && entry.branch === id) || (entry.type === "today" && running);
        return hasDot && <Dot key={id} lane={lane} kind={kind} />;
      })}
      {entry.type === "fold" && <Dot lane={0} kind="work" hollow />}
    </div>
  );
};

const External = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
    {children}
  </Link>
);

const kindOf = (entry: Entry) => {
  if (entry.type === "spur") return entry.kind;
  if (entry.type === "commit") return branches.find(({ id }) => id === entry.branch)?.kind;
  return undefined;
};

const Content = ({ entry }: { entry: Entry }) => {
  if (entry.type === "year") {
    return <h2 className="pb-5 pt-6 font-mono text-3xl leading-none tracking-tight">{entry.year}</h2>;
  }

  if (entry.type === "fold") {
    return (
      <details>
        <summary className="w-fit cursor-pointer font-mono text-xs leading-6 text-muted hover:text-text">{entry.title}</summary>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 pt-2 font-mono text-xs text-mint">
          {entry.links.map(({ name, href }) => (
            <li key={name}>
              <External href={href}>{name}</External>
            </li>
          ))}
        </ul>
      </details>
    );
  }

  const kind = kindOf(entry);
  const href = "href" in entry ? entry.href : undefined;

  return (
    <>
      <p className="text-sm font-semibold leading-6 tracking-tight sm:text-base">
        {href ? <External href={href}>{entry.title}</External> : entry.title}
        {kind && <span className="sr-only">, {legend[kind]}</span>}
      </p>
      {entry.note && <p className="max-w-xl text-sm leading-relaxed text-muted">{entry.note}</p>}
    </>
  );
};

const Timeline = () => {
  return (
    <section className="border-t border-line px-4 py-8 sm:px-8">
      <ul aria-label="Colours" className="mb-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-muted">
        {kinds.map((kind) => (
          <li key={kind} className="flex items-center gap-2">
            <span aria-hidden="true" className={`h-0.5 w-5 bg-current ${color[kind]}`} />
            {legend[kind]}
          </li>
        ))}
      </ul>
      <ol className="[--gap:14px] sm:[--gap:28px]">
        {entries.map((entry, index) => (
          <li key={index} className="flex gap-3 sm:gap-6">
            <Graph entry={entry} index={index} />
            <div className={`min-w-0 flex-1 ${entry.type === "year" ? "" : "pb-5 pt-0.5"}`}>
              <Content entry={entry} />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Timeline;
