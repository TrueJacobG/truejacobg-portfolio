import Metadata from "@/components/metadata";
import PageShell from "@/components/pageShell";
import SectionHeader from "@/components/sectionHeader";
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
          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">Fullstack Developer, TypeScript & Java</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            I build products end to end: mobile apps, APIs, databases and the pipelines that ship them.
          </p>
        </section>

        <section className="border-t border-line px-4 py-10 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="leading-relaxed text-muted">
              Currently building <span className="font-medium text-text">Trainbase</span>, a booking and payments app
              for personal trainers, and <span className="font-medium text-text">BFA</span>, a knowledge base for
              anglers. Both are TypeScript end to end: React Native with Expo on mobile, Hono and Fastify APIs, and
              PostgreSQL.
            </p>
            <p className="leading-relaxed text-muted">
              My core expertise lies in architecting robust backend solutions using Java 21 and Spring Boot. I thrive in
              microservices environments, managing complex data across PostgreSQL and MySQL while ensuring system
              reliability through Jenkins CI/CD pipelines and comprehensive testing with JUnit, Spock, and Cucumber. On the
              frontend, I bridge the gap between logic and design using TypeScript and React. I am a firm believer in the
              clean code philosophy, constantly exploring emerging technologies to solve complex problems with elegant,
              maintainable solutions, and I use AI agents daily as part of that workflow.
            </p>
          </div>
        </section>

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
