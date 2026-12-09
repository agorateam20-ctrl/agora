interface SectionHeadingProps { eyebrow: string; title: string; description?: string; align?: "left" | "center"; className?: string; }
export function SectionHeading({ eyebrow, title, description, className = "" }: SectionHeadingProps) {
  return <div className={`section-heading ${className}`}>
    <p className="section-eyebrow"><span className="section-star">✳</span> {eyebrow}</p>
    <div className="section-heading-main"><h2>{title}{!/[.!?]$/.test(title) && <span className="heading-dot">.</span>}</h2>{description && <p>{description}</p>}</div>
  </div>;
}
