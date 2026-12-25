import Menu from "@/components/menu";

interface PageShellProps {
  children: React.ReactNode;
}

const PageShell = ({ children }: PageShellProps) => {
  return (
    <div className="flex min-h-screen flex-col">
      <Menu />
      <main className="mx-auto w-full max-w-5xl flex-1 border-x border-line pb-16">{children}</main>
    </div>
  );
};

export default PageShell;
