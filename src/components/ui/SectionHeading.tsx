interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`section-heading section-heading-${align} ${className}`}>
      <p className="section-eyebrow"><span className="section-marker" aria-hidden="true" />{eyebrow}</p>
      <div className="section-heading-main">
        <h2>{title}{!/[.!?]$/.test(title) && <span className="heading-dot">.</span>}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}
