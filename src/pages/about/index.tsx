import Metadata from "@/components/metadata";
import opinions from "@/components/opinions";
import PageShell from "@/components/pageShell";
import SectionHeader from "@/components/sectionHeader";
import Timeline from "@/components/timeline";
import Image from "next/image";

const About = () => {
  return (
    <>
      <Metadata title="About" description="Jakub Gradzewicz makes mobile apps and backends in TypeScript and Java. The whole story, year by year." path="/about" />
      <PageShell>
        <section className="px-4 py-16 sm:px-8">
          <Image src="/image.png" alt="Jakub Gradzewicz" width={72} height={72} className="mb-8 h-18 w-18 rounded-md bg-white object-cover" />
          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">Fullstack developer, TypeScript and Java</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            I make mobile apps, and then all the backend stuff they turn out to need. At work it&apos;s employee benefits
            at Epassi in Łódź.
          </p>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">
            I learned by writing everything by hand. With AI agents I get to build far more of my ideas.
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
