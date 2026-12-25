import Metadata from "@/components/metadata";
import PageShell from "@/components/pageShell";
import SectionHeader from "@/components/sectionHeader";
import Timeline from "@/components/timeline";
import Image from "next/image";

const opinions = [
  "Typescript over Javascript",
  "Self-hosted over Cloud base",
  "Containers over VMs",
  'Static sites over "react everywhere"',
  "Static typed languages over Dynamic / Duck typing languages",
  "CI/CD pipelines are MUST HAVE",
  "AI is just a tool",
  "Modern Java is fresh and cool",
  "PKL will be huge (mark my words)",
  "Zod is marvelous (Parse, do not validate)",
  "Testcontainers are awesome",
  "Union types are must have (☕😔)",
  "Postgres for (almost) everything",
  "Composition over Inheritance",
  "HTMX over SPAs (in 90% of cases)",
  "Boring technology wins",
  "Small PRs are a superpower",
];

const About = () => {
  return (
    <>
      <Metadata title="About" description="Fullstack developer working in TypeScript and Java: React Native apps, APIs on Cloudflare Workers and Spring Boot, PostgreSQL." path="/about" />
      <PageShell>
        <section className="px-4 py-16 sm:px-8">
          <Image src="/image.png" alt="Jakub Gradzewicz" width={72} height={72} className="mb-8 h-18 w-18 rounded-md bg-white object-cover" />
          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">Fullstack developer, TypeScript and Java</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            I build products end to end: mobile apps, APIs, databases and the pipelines that ship them. By day I work on
            employee benefits and voucher systems at Epassi in Łódź.
          </p>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">
            I learned the fundamentals by writing everything by hand. Now I work with AI agents and keep them reliable
            with typed contracts, regression suites and review gates.
          </p>
        </section>

        <Timeline />

        <SectionHeader title="IT opinions" />
        <ul className="hairline-grid sm:grid-cols-2">
          {opinions.map((opinion) => (
            <li key={opinion} className="px-4 py-3 text-sm text-muted sm:px-8">
              {opinion}
            </li>
          ))}
        </ul>
      </PageShell>
    </>
  );
};

export default About;
