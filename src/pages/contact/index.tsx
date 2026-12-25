import Metadata from "@/components/metadata";
import PageHeader from "@/components/pageHeader";
import PageShell from "@/components/pageShell";
import Link from "next/link";
import { FaArrowUpRightFromSquare, FaGithub, FaLinkedin } from "react-icons/fa6";

const socialLinks = [
  {
    href: "https://github.com/TrueJacobG",
    label: "GitHub",
    handle: "@TrueJacobG",
    icon: FaGithub,
  },
  {
    href: "https://www.linkedin.com/in/jakub-gradzewicz/",
    label: "LinkedIn",
    handle: "jakub-gradzewicz",
    icon: FaLinkedin,
  },
];

const Contact = () => {
  return (
    <>
      <Metadata title="Contact" description="Find Jakub Gradzewicz on GitHub and LinkedIn." path="/contact" />
      <PageShell>
        <PageHeader title="Let&apos;s connect">Always happy to talk about code, coffee or fishing.</PageHeader>

        <ul className="border-t border-line">
          {socialLinks.map(({ href, label, handle, icon: Icon }) => (
            <li key={href} className="border-b border-line">
              <Link href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 px-4 py-7 hover:bg-panel sm:px-8">
                <Icon className="text-2xl text-muted group-hover:text-mint" />
                <span className="text-xl font-semibold tracking-tight">{label}</span>
                <span className="ml-auto truncate font-mono text-sm text-muted">{handle}</span>
                <FaArrowUpRightFromSquare className="shrink-0 text-xs text-mint" />
              </Link>
            </li>
          ))}
        </ul>
      </PageShell>
    </>
  );
};

export default Contact;
