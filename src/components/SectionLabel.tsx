/** Small-caps section label preceded by a hairline rule. */
export default function SectionLabel({
  children,
  index,
}: {
  children: string;
  index?: string;
}) {
  return (
    <span className="eyebrow">
      <span className="h-px w-8 bg-ink-300" />
      {index && <span>{index}</span>}
      {children}
    </span>
  );
}
