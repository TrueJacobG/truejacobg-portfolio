interface PageHeaderProps {
  title: string;
  children: React.ReactNode;
}

const PageHeader = ({ title, children }: PageHeaderProps) => {
  return (
    <section className="px-4 py-16 sm:px-8 sm:py-24">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{children}</p>
    </section>
  );
};

export default PageHeader;
