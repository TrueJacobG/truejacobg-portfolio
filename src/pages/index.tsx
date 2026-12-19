import Metadata from "@/components/metadata";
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
        <section className="text-center mb-20 animate-fade-up">
          <p className="text-emerald-400/80 text-sm font-mono tracking-widest uppercase mb-4">Portfolio</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Things I&apos;ve <span className="gradient-text">built</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
            From fullstack apps to open-source contributions — a collection of projects, experiments, and side quests in code.
          </p>
        </section>

        <div className="space-y-24">
          <section>
            <SectionHeader title="The Big Ones" subtitle="Ambitious projects I'm pouring my heart into" />
            <div className="grid gap-6">
              <SquareBox
                featured
                title="BFA"
                logo="/bfa.webp"
                badge="Work In Progress"
                description="I believe that all of us had that moment (perhaps after watching &quot;The Social Network&quot;) in life that just made love coding... and not just coding another calculator or weather app (yeah, I've made a couple of those by myself 😅). I've meant to code something BIG. And I believe this is that project for me. The greatest source of knowledge for every fisherman in the WORLD (or just Poland, let's start down-to-earth)"
                tech={["React Native", "Expo", "Fastify", "PostgreSQL"]}
                link="https://bfa.boats"
                linkText="Visit Site"
              />
              <SquareBox
                featured
                title="Trainbase"
                logo="/trainbase.webp"
                badge="Work In Progress"
                tech={["React Native", "Expo", "Hono", "Cloudflare Workers", "PostgreSQL"]}
                description="A marketplace app for personal trainers and instructors in Poland, live on Android and iOS. Clients find a trainer, book and pay for sessions, and keep a private training diary. Trainers get their schedule, clients, settlements and weekly payouts in one place, with no subscription. Also a web admin panel, monthly invoicing, and complaints and disputes handling, all in Polish, English and Ukrainian."
                link="https://trainbase.net"
                linkText="Visit Site"
              />
              <SquareBox
                featured
                title="Full Framework"
                logo="/ff.svg"
                description="I kept setting up the same coding rules on two Macs. Full Framework lets me share one workflow across Claude Code, Codex, GitHub Copilot and Antigravity, while keeping permissions and private notes separate on each machine."
                tech={["Python", "Markdown", "macOS"]}
                link="https://github.com/TrueJacobG/full-agentic-workflow-framework"
                linkText="View on GitHub"
              />
              <SquareBox
                featured
                title="Emoji Picker"
                logo="/emoji-picker.webp"
                tech={["Swift", "SwiftUI"]}
                description="Simple emoji picker for MACOS built with SwiftUI. Replacement for native solution. Click § → Select emoji → Paste Emoji whenever you want"
                link="https://emoji-picker.jakub.gradzewi.cz"
              />
              <SquareBox
                featured
                title="Hidden Icons"
                logo="/hidden-icons.svg"
                tech={["Swift", "AppKit"]}
                description="A featherweight Hidden Bar alternative for MACOS. Declutter the menu bar in one click while using a fraction of the memory. Free & open source, no permissions needed."
                link="https://hiddenicons.jakub.gradzewi.cz"
                linkText="Visit Site"
              />
              <SquareBox
                featured
                title="Chess Review"
                logo="/chess-review.svg"
                description="Game review for chess.com players. Search any player, browse their history, and open a game: Stockfish analyzes it while you step through the moves. You get accuracy, every mistake with the better move and the engine line, plus stats on openings, game phases and time trouble. Try it online, where Stockfish runs in your browser as WebAssembly, or run the open-source version on your own machine."
                tech={["TypeScript", "React", "Fastify", "PostgreSQL", "Stockfish WASM"]}
                link="https://chess.jakub.gradzewi.cz"
                linkText="View Site"
                sourceLink="https://github.com/TrueJacobG/chess-review"
              />
            </div>
          </section>

          <section>
            <SectionHeader title="Tech Demo" subtitle="Not finished, but interesting experiments" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <SquareBox
                title="AI RPG Game Maker"
                description="Run a tabletop RPG as the game master without the paperwork. A tablet on the table listens to the players' decisions, every player gets their character on a phone by scanning a QR code, and an AI assistant helps you stick to your own plot. Open-source framework on Cloudflare Workers, the story stays yours."
                link="https://rpg.jakub.gradzewi.cz/"
                linkText="Visit Site"
              />
              <SquareBox
                title="EU Car Licence Plate Validator"
                description="Open-source project for validating EU car licence plates. It can be used as a library for various of languages (python, java, typescript, go, ruby). It supports all EU countries and their licence plate formats."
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
                description="Can Quarkus be an all-in-one solution — API and frontend? This repo tries to validate that idea."
                link="https://github.com/TrueJacobG/quarkus-as-fullstack"
              />
            </div>
          </section>

          <section>
            <SectionHeader title="Open-source Contributions" subtitle="Giving back to the community" />
            <div className="grid sm:grid-cols-2 gap-4">
              <SquareBox
                title="Android IP Camera"
                description="Fixed the control panel on iOS Safari: the live preview now plays, and audio goes through Web Audio on WebKit browsers"
                link="https://github.com/DigitallyRefined/android-ip-camera"
              />
              <SquareBox
                title="Datafaker"
                description="Fixed a couple of bugs related to 🇸🇪 Swedish SSN generation and validation"
                link="https://github.com/datafaker-net/datafaker"
              />
              <SquareBox
                title="PrivateBin Java Api"
                description="Small contribution to the private bin - API for Java"
                link="https://github.com/InstantlyMoist/privatebin-java-api"
              />
              <SquareBox
                title="Cucumber JVM"
                description="Small contribution to the cucumber testing framework"
                link="https://github.com/cucumber/cucumber-jvm"
              />
              <SquareBox
                title="Fast Ruby"
                description="Small contribution to the fast ruby repository"
                link="https://github.com/fastruby/fast-ruby"
              />
              <SquareBox
                title="AssertJ"
                description="Small contribution to the assertJ/doc repository"
                link="https://github.com/assertj/doc"
              />
            </div>
          </section>

          <details className="group">
            <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <SectionHeader title="Accomplished" subtitle="Shipped and done — the greatest hits" />
              <p className="-mt-6 mb-8 text-center text-xs font-mono text-emerald-400/80 group-open:hidden">Show projects</p>
            </summary>
            <div className="grid sm:grid-cols-2 gap-4">
              <SquareBox
                title="All in one Lombok"
                description="The part of Java journey. Every Lombok related knowledge you might need"
                link="https://github.com/TrueJacobG/all-in-one-lombok"
              />
              <SquareBox
                title="All in One AssertJ"
                description="Java journey continues. This time I dived into AssertJ docs and I tried to find every interesting piece of knowledge in that testing framework"
                link="https://github.com/TrueJacobG/all-in-one-assertj"
              />
              <SquareBox
                title="Quiz for Japanese Hiragana and Katakana studying"
                description="Additional resource for Anki. Test your Hiragana&Katakana knowledge with this simple tool."
                link="https://github.com/TrueJacobG/japanese-hiragana-katakana-quiz"
              />
              <SquareBox
                title="Quiz application for Psychological Event"
                description='Application for "Polskie Stowarzyszenie Studentów i Absolwentów Psychologii", Event located in Łódź, 2024'
                link="https://github.com/TrueJacobG/pssiappka-2024"
              />
              <SquareBox
                title="Emoji Splitter"
                description="Write some text, select an emoji and your message is ready to become a spam 😈"
                link="https://github.com/TrueJacobG/emoji-splitter"
              />
              <SquareBox
                title="Sudoku Solver"
                description="Just another sudoku solver... but with GUI"
                link="https://github.com/TrueJacobG/sudoku-solver"
              />
              <SquareBox
                title="Test your python files in with mypy"
                description="Old school testing library for testing input-outputs and type checking with mypy"
                link="https://github.com/TrueJacobG/testing-tool"
              />
              <SquareBox
                title="Game of Life"
                description="Just another game of life implementation... but with GUI"
                link="https://github.com/TrueJacobG/game-of-life"
              />
            </div>
          </details>

          <details className="group">
            <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <SectionHeader title="Accomplished but Legacy" subtitle="University projects and early experiments" />
              <p className="-mt-6 mb-8 text-center text-xs font-mono text-emerald-400/80 group-open:hidden">Show projects</p>
            </summary>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <SquareBox
                title="Currency Hub"
                description="Application for one of the courses at University of Lodz. Currency exchange with historical exchange rate tracker"
                link="https://github.com/TrueJacobG/currency-hub"
              />
              <SquareBox
                title="Cash Split"
                description="Track all expenses during a trip with friends and split everything equally after. University of Lodz project."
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
            <SectionHeader title="Advent of Code" subtitle="Annual puzzle-solving ritual" />
            <div className="flex flex-wrap justify-center gap-3">
              {aocYears.map(({ year, language, link }) => (
                <Link
                  key={year}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card rounded-lg px-5 py-3 text-sm font-mono font-medium text-zinc-300 hover:text-emerald-400 min-w-[5rem] text-center flex flex-col items-center gap-1"
                >
                  <span>{year}</span>
                  <span className="text-xs font-normal text-zinc-500">{language}</span>
                </Link>
              ))}
            </div>
          </section>

          <p className="text-center text-zinc-500 text-sm pb-4">
            ...and a couple more you can find on{" "}
            <Link
              href="https://github.com/TrueJacobG"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400/80 hover:text-emerald-400 transition-colors"
            >
              my GitHub
            </Link>{" "}
            😄
          </p>
        </div>
      </PageShell>
    </>
  );
};

export default Projects;
