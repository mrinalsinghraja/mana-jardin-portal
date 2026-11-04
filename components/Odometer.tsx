/**
 * A water-meter style readout: black digit wheels for whole kilolitres and a
 * magenta wheel for the tenth, like the red litre wheels on a real meter.
 * Wheels roll up from zero once on load with a CSS animation, so the server-rendered
 * markup already holds the right digits (skipped when reduced motion is set).
 */
export function Odometer({
  value,
  minDigits = 4,
  size = "lg",
  label,
}: {
  value: number;
  minDigits?: number;
  size?: "lg" | "md";
  label: string;
}) {
  const tenths = Math.round(value * 10);
  const whole = Math.floor(tenths / 10).toString().padStart(minDigits, "0");
  const dec = (tenths % 10).toString();
  const digits = [...whole.split("").map((d) => ({ d: Number(d), frac: false })), { d: Number(dec), frac: true }];

  return (
    <div className={`odo odo-${size}`} role="img" aria-label={label}>
      {digits.map((g, i) => (
        <span key={i} className={`wheel${g.frac ? " wheel-frac" : ""}${i === digits.length - 1 ? " wheel-last" : ""}`} aria-hidden="true">
          <span className="strip" style={{ "--d": g.d, "--i": i } as React.CSSProperties}>
            {Array.from({ length: 10 }, (_, n) => (
              <span key={n}>{n}</span>
            ))}
          </span>
        </span>
      ))}
      <span className="odo-unit" aria-hidden="true">kL</span>
    </div>
  );
}
