import Metadata from "@/components/metadata";
import PageHeader from "@/components/pageHeader";
import PageShell from "@/components/pageShell";
import SectionHeader from "@/components/sectionHeader";
import SquareBox from "@/components/squareBox";
import Link from "next/link";

const aocYears = [
  { year: "2026", language: "Rust", link: "https://github.com/TrueJacobG/advent-of-code-2026" },
  { year: "2025", language: "Kotlin", link: "https://github.com/TrueJacobG/advent-of-code-2025" },
  { year: "2024", language: "TypeScript", link: "https://github.com/TrueJacobG/advent-of-code-2024" },
  { year: "2023", language: "Java", link: "https://github.com/TrueJacobG/advent-of-code-2023" },
  { year: "2022", language: "Java", link: "https://github.com/TrueJacobG/advent-of-code-2022" },
  { year: "2021", language: "Python", link: "https://github.com/TrueJacobG/advent-of-code-2021" },
];

const Projects = () => {
  return (
    <>
      <Metadata title="Projects" description="Projects by Jakub Gradzewicz: Trainbase, BFA, macOS apps, open-source contributions and experiments." path="/" />
      <PageShell>
        <PageHeader title="Things I&apos;ve built">
          Apps, experiments and a few fixes to other people&apos;s code. Some of it is even finished.
        </PageHeader>

        <div className="space-y-12">
          <section>
            <SectionHeader title="The big ones" subtitle="What I care about most" />
            <div className="hairline-grid">
              <SquareBox
                featured
                title="BFA"
                logo="/bfa.webp"
                badge="Work in progress"
                description="I believe that all of us had that moment (perhaps after watching &quot;The Social Network&quot;) in life that made us love coding... and not just coding another calculator or weather app (yeah, I've made a couple of those myself 😅). I've been meaning to code something BIG. And I believe this is that project for me. The greatest source of knowledge for every fisherman in the WORLD (or just Poland, let's start down-to-earth). Today it's a fishing logbook for your trips, catches, tackle and stats, shared with friends."
                tech={["React Native", "Expo", "Fastify", "PostgreSQL"]}
                link="https://bfa.boats"
                linkText="Visit site"
              />
              <SquareBox
                featured
                title="Trainbase"
                logo="/trainbase.webp"
                badge="Work in progress"
                tech={["React Native", "Expo", "Hono", "Cloudflare Workers", "PostgreSQL"]}
                description="An app for finding a personal trainer or instructor in Poland, live on Android and iOS. You pick one, book, pay and keep your own private training diary. Trainers get their schedule, clients, settlements and weekly payouts in one place, and there's no subscription. Behind it there's also the unglamorous stuff: a web admin panel, monthly invoices and complaints and disputes. It speaks Polish, English and Ukrainian."
                link="https://trainbase.net"
                linkText="Visit site"
              />
              <SquareBox
                featured
                title="Full Framework"
                logo="/ff.svg"
                badge="Work in progress"
                description="I kept setting up the same coding rules on two Macs, so I made one workflow for Claude Code, Codex, GitHub Copilot and Antigravity. Each Mac still keeps its own permissions and private notes."
                tech={["Python", "Markdown", "macOS"]}
                link="https://github.com/TrueJacobG/full-agentic-workflow-framework"
                linkText="View on GitHub"
              />
              <SquareBox
                featured
                title="Emoji Picker"
                logo="/emoji-picker.webp"
                tech={["Swift", "SwiftUI"]}
                description="My own replacement for the macOS emoji picker. Press §, grab an emoji, paste it wherever you want."
                link="https://emoji-picker.jakub.gradzewi.cz"
              />
              <SquareBox
                featured
                title="Hidden Icons"
                logo="/hidden-icons.svg"
                tech={["Swift", "AppKit"]}
                description="Hidden Bar, but much lighter on memory. One click and the extra menu bar icons on your Mac are gone. It's free, open source and doesn't even ask for permissions."
                link="https://hiddenicons.jakub.gradzewi.cz"
                linkText="Visit site"
              />
              <SquareBox
                featured
                title="Chess Review"
                logo="/chess-review.svg"
                description="Played a game on chess.com? Find yourself or anyone else, open a game and step through it while Stockfish tells you what went wrong. You get accuracy, each mistake with the better move and the engine line, and stats on openings, game phases and time trouble. Online, Stockfish runs right in your browser as WebAssembly. You can also run the open-source version on your own machine."
                tech={["TypeScript", "React", "Fastify", "PostgreSQL", "Stockfish WASM"]}
                link="https://chess.jakub.gradzewi.cz"
                linkText="View site"
                sourceLink="https://github.com/TrueJacobG/chess-review"
              />
            </div>
          </section>

          <section>
            <SectionHeader title="Tech demos" subtitle="Not finished, still fun" />
            <div className="hairline-grid sm:grid-cols-2">
              <SquareBox
                title="AI RPG Game Maker"
                description="Run a tabletop RPG without drowning in paperwork. A tablet on the table listens to what the players decide, everyone scans a QR code to get their character on their phone, and an AI assistant helps you stick to your own plot. It's an open-source framework on Cloudflare Workers. The story stays yours."
                link="https://rpg.jakub.gradzewi.cz/"
                linkText="Visit site"
              />
              <SquareBox
                title="EU Car Licence Plate Validator"
                description="Checks whether a car licence plate is valid, for every EU country and its formats. Open source, with libraries for Python, Java, TypeScript, Go and Ruby."
                link="https://eu-licence.jakub.gradzewi.cz/"
              />
              <SquareBox
                title="Java Spring Boot 3 - Auth Example"
                description="Simple example of stateless token auth with Spring Boot 3 + Spring Security 6"
                link="https://github.com/TrueJacobG/java-spring-boot-3-security-example"
              />
              <SquareBox
                title="Spring as a Fullstack"
                description="React is fantastic, but sometimes we just need a simple frontend. Alpine.js and HTMX inside Spring."
                link="https://github.com/TrueJacobG/spring-as-fullstack"
              />
              <SquareBox
                title="Quarkus as a Fullstack"
                description="Can Quarkus do both the API and the frontend? I built this to find out."
                link="https://github.com/TrueJacobG/quarkus-as-fullstack"
              />
            </div>
          </section>

          <section>
            <SectionHeader title="Open source" subtitle="Changes I sent to other projects" />
            <div className="hairline-grid sm:grid-cols-2">
              <SquareBox
                title="pitest"
                description="Fixed the BigDecimal and BigInteger mutators for Java 25"
                link="https://github.com/hcoles/pitest"
              />
              <SquareBox
                title="Android IP Camera"
                description="The control panel was broken on iOS Safari. Now the live preview plays, and audio works on WebKit browsers through Web Audio"
                link="https://github.com/DigitallyRefined/android-ip-camera"
              />
              <SquareBox
                title="Datafaker"
                description="Fixed a couple of bugs related to 🇸🇪 Swedish SSN generation and validation"
                link="https://github.com/datafaker-net/datafaker"
              />
              <SquareBox
                title="PrivateBin Java Api"
                description="Updated a JSON dependency that had a known vulnerability"
                link="https://github.com/InstantlyMoist/privatebin-java-api"
              />
              <SquareBox
                title="Cucumber JVM"
                description="Documented how to run a single feature with Gradle"
                link="https://github.com/cucumber/cucumber-jvm"
              />
              <SquareBox
                title="Fast Ruby"
                description="Removed a dead link from the README"
                link="https://github.com/fastruby/fast-ruby"
              />
              <SquareBox
                title="AssertJ"
                description="Fixed the Gradle setup and a typo in the docs"
                link="https://github.com/assertj/doc"
              />
            </div>
          </section>

          <details className="group">
            <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <SectionHeader title="Finished" subtitle="Done and shipped" />
              <p className="px-4 pb-5 font-mono text-xs text-mint group-open:hidden sm:px-8">Show projects</p>
            </summary>
            <div className="hairline-grid sm:grid-cols-2">
              <SquareBox
                title="All in one Lombok"
                description="Part of my Java journey. Everything about Lombok you might need"
                link="https://github.com/TrueJacobG/all-in-one-lombok"
              />
              <SquareBox
                title="All in One AssertJ"
                description="The Java journey continues. This time I dug through the AssertJ docs for every interesting thing that testing framework can do"
                link="https://github.com/TrueJacobG/all-in-one-assertj"
              />
              <SquareBox
                title="Hiragana and Katakana quiz"
                description="A little tool to use next to Anki, for testing your hiragana and katakana."
                link="https://github.com/TrueJacobG/japanese-hiragana-katakana-quiz"
              />
              <SquareBox
                title="Quiz for a psychology event"
                description='Built for "Polskie Stowarzyszenie Studentów i Absolwentów Psychologii" and their 2024 event in Łódź'
                link="https://github.com/TrueJacobG/pssiappka-2024"
              />
              <SquareBox
                title="Emoji Splitter"
                description="Write some text, select an emoji and your message is ready to become a spam 😈"
                link="https://github.com/TrueJacobG/emoji-splitter"
              />
              <SquareBox
                title="Sudoku Solver"
                description="Just another sudoku solver... but with a GUI"
                link="https://github.com/TrueJacobG/sudoku-solver"
              />
              <SquareBox
                title="Test your Python files with mypy"
                description="An old school library for testing inputs and outputs, with mypy type checks"
                link="https://github.com/TrueJacobG/testing-tool"
              />
              <SquareBox
                title="Game of Life"
                description="Just another game of life... but with a GUI"
                link="https://github.com/TrueJacobG/game-of-life"
              />
            </div>
          </details>

          <details className="group">
            <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <SectionHeader title="Old but finished" subtitle="University projects and early experiments" />
              <p className="px-4 pb-5 font-mono text-xs text-mint group-open:hidden sm:px-8">Show projects</p>
            </summary>
            <div className="hairline-grid sm:grid-cols-2">
              <SquareBox
                title="Currency Hub"
                description="A university course project. Exchange currencies and see how the rates changed over time"
                link="https://github.com/TrueJacobG/currency-hub"
              />
              <SquareBox
                title="Cash Split"
                description="Track all expenses during a trip with friends and split everything equally after. University of Łódź project."
                link="https://github.com/TrueJacobG/io-project"
              />
              <SquareBox
                title="Text Game Engine"
                description="Inspired by Otchlan. (Sort of) game engine for text games"
                link="https://github.com/TrueJacobG/text-adventure-game-engine-old"
              />
            </div>
          </details>

          <section>
            <SectionHeader title="Advent of Code" subtitle="One repository a year" />
            <div className="hairline-grid grid-cols-3 sm:grid-cols-6">
              {aocYears.map(({ year, language, link }) => (
                <Link
                  key={year}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col gap-1 px-4 py-4 font-mono text-sm text-text hover:text-mint sm:px-6"
                >
                  <span>{year}</span>
                  <span className="text-xs text-muted">{language}</span>
                </Link>
              ))}
            </div>
          </section>

          <p className="px-4 text-sm text-muted sm:px-8">
            There are a few more on{" "}
            <Link href="https://github.com/TrueJacobG" target="_blank" rel="noopener noreferrer" className="text-mint underline-offset-4 hover:underline">
              my GitHub
            </Link>
            .
          </p>
        </div>
      </PageShell>
    </>
  );
};

export default Projects;
