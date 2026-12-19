type ComparisonProps = {
  caption: string;
  rows: readonly { label: string; percent: number }[];
};

export function Comparison({ caption, rows }: ComparisonProps) {
  return (
    <figure className="comparison">
      <figcaption>{caption}</figcaption>
      {rows.map((row) => (
        <div key={row.label}>
          <span>{row.label}</span>
          <strong>{row.percent}%</strong>
          <div className="comparison-track" aria-hidden="true">
            <div style={{ width: row.percent + "%" }} />
          </div>
        </div>
      ))}
    </figure>
  );
}
