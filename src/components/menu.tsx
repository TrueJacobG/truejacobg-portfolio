import Link from "next/link";
import { useRouter } from "next/router";

const navItems = [
  { href: "/", label: "projects" },
  { href: "/about", label: "about" },
  { href: "/contact", label: "contact" },
];

const Menu = () => {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink">
      <nav className="mx-auto flex h-14 max-w-5xl items-stretch justify-between border-x border-line font-mono text-sm">
        <Link href="/" aria-label="TrueJacobG, home" className="flex items-center px-4 sm:px-8 font-semibold text-text hover:text-mint">
          JG<span className="text-mint">_</span>
        </Link>
        <ul className="flex">
          {navItems.map(({ href, label }) => {
            const isActive = router.pathname === href;
            return (
              <li key={href} className="flex border-l border-line">
                <Link
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center px-3 sm:px-6 border-b-2 ${isActive ? "border-mint text-text" : "border-transparent text-muted hover:text-text hover:bg-panel"}`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
};

export default Menu;
