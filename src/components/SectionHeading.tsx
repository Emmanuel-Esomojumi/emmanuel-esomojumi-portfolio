interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ index, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-10 md:mb-12">
      <div className="flex items-center gap-3 mb-3">
        <span className="font-mono text-xs tracking-widest uppercase text-sky-400">
          {index}
        </span>
        <span className="h-px w-8 bg-sky-400/40" aria-hidden="true" />
      </div>
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-slate-400 max-w-2xl text-base leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
