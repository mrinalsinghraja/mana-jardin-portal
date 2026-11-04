import { FLOORS, floorName, fmt } from "@/lib/stats";

/**
 * Floor by floor, drawn as the building in section: top floor at the top, a riser pipe on the left
 * feeding each floor, and each floor's pipe filled to its average use.
 */
export function FloorPipes({ groups }: { groups: { group: string; flats: number; avg: number }[] }) {
  const order = FLOORS.map((f) => f.code);
  const rows = [...groups].sort((a, b) => order.indexOf(b.group) - order.indexOf(a.group));
  const max = Math.max(1, ...rows.map((g) => g.avg));
  const top = rows.reduce((a, b) => (b.avg > a.avg ? b : a), rows[0]);

  return (
    <ul className="building" aria-label="Average kL per flat per month, by floor, top floor first">
      {rows.map((g) => (
        <li key={g.group} className={g === top ? "fl fl-top" : "fl"}>
          <span className="fl-code" aria-hidden="true">{g.group}</span>
          <span className="fl-text">
            <span className="fl-name">{floorName(g.group)}</span>
            <span className="fl-n">{g.flats} flats</span>
          </span>
          <span className="pipe" aria-hidden="true">
            <span className="pipe-water" style={{ width: `${(g.avg / max) * 100}%` }} />
          </span>
          <span className="fl-val">
            {fmt(g.avg)}
            <small> kL</small>
          </span>
        </li>
      ))}
    </ul>
  );
}
