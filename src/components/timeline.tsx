import Link from "next/link";

const GITHUB = "https://github.com/TrueJacobG";

const years = [
  {
    year: "2026",
    story: "Building Trainbase, BFA and Full Framework. I use AI agents daily.",
    built: [
      { name: "Trainbase", href: "https://trainbase.net" },
      { name: "BFA", href: "https://bfa.boats" },
      { name: "Full Framework", href: `${GITHUB}/full-agentic-workflow-framework` },
      { name: "Chess Review", href: "https://chess.jakub.gradzewi.cz" },
      { name: "AI RPG Game Maker", href: "https://rpg.jakub.gradzewi.cz/" },
      { name: "Hidden Icons", href: "https://hiddenicons.jakub.gradzewi.cz" },
      { name: "EU Licence Plate Validator", href: "https://eu-licence.jakub.gradzewi.cz/" },
      { name: "Android IP Camera fixes", href: "https://github.com/DigitallyRefined/android-ip-camera/pull/182" },
      { name: "pitest fix", href: "https://github.com/hcoles/pitest/pull/1485" },
      { name: "Advent of Code", href: `${GITHUB}/advent-of-code-2026` },
    ],
    used: ["TypeScript", "React Native", "Expo", "Hono", "Fastify", "Cloudflare Workers", "PostgreSQL", "Rust", "Swift", "Go"],
  },
  {
    year: "2025",
    story: "Fullstack work with Java and Next.js.",
    built: [
      { name: "Emoji Picker", href: "https://emoji-picker.jakub.gradzewi.cz" },
      { name: "All in one Lombok", href: `${GITHUB}/all-in-one-lombok` },
      { name: "All in One AssertJ", href: `${GITHUB}/all-in-one-assertj` },
      { name: "Hiragana and Katakana quiz", href: `${GITHUB}/japanese-hiragana-katakana-quiz` },
      { name: "Quarkus as a Fullstack", href: `${GITHUB}/quarkus-as-fullstack` },
      { name: "Cucumber JVM docs", href: "https://github.com/cucumber/cucumber-jvm/pull/2973" },
      { name: "AssertJ docs", href: "https://github.com/assertj/doc/pull/182" },
      { name: "Fast Ruby fix", href: "https://github.com/fastruby/fast-ruby/pull/231" },
      { name: "Advent of Code", href: `${GITHUB}/advent-of-code-2025` },
    ],
    used: ["Java", "Next.js", "TypeScript", "Quarkus", "Kotlin", "Swift"],
  },
  {
    year: "2024",
    story: "React Native, plus fullstack work with Java and React.",
    built: [
      { name: "Quiz app for a psychology event", href: `${GITHUB}/pssiappka-2024` },
      { name: "Spring as a Fullstack", href: `${GITHUB}/spring-as-fullstack` },
      { name: "Spring Boot auth example", href: `${GITHUB}/java-spring-boot-3-security-example` },
      { name: "Datafaker fixes", href: "https://github.com/datafaker-net/datafaker/pull/1434" },
      { name: "PrivateBin Java API fix", href: "https://github.com/InstantlyMoist/privatebin-java-api/pull/4" },
      { name: "Advent of Code", href: `${GITHUB}/advent-of-code-2024` },
    ],
    used: ["Java", "Spring Boot", "React", "React Native", "TypeScript", "HTMX"],
  },
  {
    year: "2023",
    story: "Fullstack work with Java and React.",
    built: [
      { name: "Currency Hub", href: `${GITHUB}/currency-hub` },
      { name: "Cash Split", href: `${GITHUB}/io-project` },
      { name: "Emoji Splitter", href: `${GITHUB}/emoji-splitter` },
      { name: "Advent of Code", href: `${GITHUB}/advent-of-code-2023` },
    ],
    used: ["Java", "React", "TypeScript", "Docker"],
  },
  {
    year: "2022",
    story: "Java, and my first job.",
    built: [
      { name: "Text Game Engine", href: `${GITHUB}/text-adventure-game-engine-old` },
      { name: "Sudoku Solver", href: `${GITHUB}/sudoku-solver` },
      { name: "Game of Life", href: `${GITHUB}/game-of-life` },
      { name: "mypy testing tool", href: `${GITHUB}/testing-tool` },
      { name: "Advent of Code", href: `${GITHUB}/advent-of-code-2022` },
    ],
    used: ["Java", "Python"],
  },
  {
    year: "2021",
    story: "A year of experiments.",
    built: [{ name: "Advent of Code", href: `${GITHUB}/advent-of-code-2021` }],
    used: ["Python", "Flutter", "Go", "Rust", "Angular", "C++", "Android"],
  },
  {
    year: "2020",
    story: "I started with Python and found out that I love coding.",
    built: [],
    used: ["Python"],
  },
];

const Timeline = () => {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {years.map(({ year, story, built, used }) => (
        <li key={year} className="grid gap-4 px-4 py-8 sm:px-8 md:grid-cols-[15rem_1fr] md:gap-10">
          <h2 className="font-mono text-4xl leading-none tracking-tight">{year}</h2>
          <div className="flex flex-col gap-4">
            <p className="max-w-2xl leading-relaxed">{story}</p>
            {built.length > 0 && (
              <ul aria-label={`Built in ${year}`} className="flex flex-wrap gap-x-5 gap-y-2">
                {built.map(({ name, href }) => (
                  <li key={name}>
                    <Link href={href} target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-mint underline-offset-4 hover:underline">
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <ul aria-label={`Used in ${year}`} className="flex flex-wrap gap-2">
              {used.map((item) => (
                <li key={item} className="border border-line px-2 py-1 font-mono text-xs text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
};

export default Timeline;
