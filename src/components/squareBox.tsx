import Image from "next/image";
import Link from "next/link";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

interface Props {
  title: string;
  description: string;
  link: string;
  linkText?: string;
  badge?: string;
  featured?: boolean;
  tech?: string[];
  sourceLink?: string;
  logo?: string;
}

const ExternalLink = ({ href, text }: { href: string; text: string }) => (
  <Link href={href} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 font-mono text-sm text-mint underline-offset-4 hover:underline">
    {text}
    <FaArrowUpRightFromSquare className="text-[0.65rem]" />
  </Link>
);

const SquareBox = ({ title, description, link, linkText = "View project", badge, featured = false, tech, sourceLink, logo }: Props) => {
  return (
    <article className={featured ? "grid gap-5 px-4 py-8 sm:px-8 md:grid-cols-[15rem_1fr] md:gap-10" : "flex flex-col gap-4 px-4 py-6 sm:px-8"}>
      <div className="flex items-start gap-4 md:flex-col">
        {logo && <Image src={logo} alt="" width={44} height={44} className="shrink-0 rounded-md" />}
        <div>
          <h3 className={`font-semibold tracking-tight ${featured ? "text-2xl" : "text-base"}`}>{title}</h3>
          {badge && (
            <p className="mt-1 flex items-center gap-2 font-mono text-xs text-muted">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-mint" />
              {badge}
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4">
        <p className="max-w-2xl flex-1 text-sm leading-relaxed text-muted">{description}</p>
        {tech && (
          <ul className="flex flex-wrap gap-2">
            {tech.map((item) => (
              <li key={item} className="border border-line px-2 py-1 font-mono text-xs text-text">
                {item}
              </li>
            ))}
          </ul>
        )}
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <ExternalLink href={link} text={linkText} />
          {sourceLink && <ExternalLink href={sourceLink} text="Source" />}
        </div>
      </div>
    </article>
  );
};

export default SquareBox;
