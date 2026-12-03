// The heading block every section opens with: a small numbered label, the
// title with its last words under the highlighter, and an optional line below.
export default function SectionHead({
  index,
  label,
  title,
  marked,
  sub,
}: {
  index: string;
  label: string;
  title: string;
  marked?: string;
  sub?: string;
}) {
  return (
    <div className="sec-head">
      <span className="eb">
        {index} / {label}
      </span>
      <h2 className="sec-title">
        {title}
        {marked && (
          <>
            {" "}
            <span className="hl">{marked}</span>
          </>
        )}
      </h2>
      {sub && <p className="sec-sub">{sub}</p>}
    </div>
  );
}
