interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

const SectionHeader = ({ title, subtitle }: SectionHeaderProps) => {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-line px-4 pb-5 pt-10 sm:px-8">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      {subtitle && <p className="font-mono text-xs text-muted">{subtitle}</p>}
    </div>
  );
};

export default SectionHeader;
