export type Kind = "work" | "side" | "own";

export type BranchId = "main" | "bfa" | "study" | "trainbase" | "ff";

export type Branch = { id: BranchId; lane: number; kind: Kind; running: boolean };

export type LinkItem = { name: string; href: string };

export type Entry =
  | { type: "today"; title: string; note: string }
  | { type: "year"; year: string }
  | { type: "commit"; branch: BranchId; title: string; note?: string; href?: string; merges?: BranchId }
  | { type: "spur"; lane: number; kind: Kind; merged: boolean; title: string; note?: string; href: string }
  | { type: "fold"; title: string; links: LinkItem[] };

const GITHUB = "https://github.com/TrueJacobG";

export const branches: Branch[] = [
  { id: "main", lane: 0, kind: "work", running: true },
  { id: "bfa", lane: 1, kind: "side", running: true },
  { id: "study", lane: 2, kind: "work", running: false },
  { id: "trainbase", lane: 2, kind: "side", running: true },
  { id: "ff", lane: 3, kind: "own", running: true },
];

export const entries: Entry[] = [
  { type: "today", title: "Today", note: "Work, two side jobs and Full Framework, all running at once." },

  { type: "year", year: "2026" },
  { type: "commit", branch: "ff", title: "Full Framework", note: "One workflow for my AI agents on two Macs.", href: `${GITHUB}/full-agentic-workflow-framework` },
  { type: "spur", lane: 4, kind: "own", merged: true, title: "Chess Review", note: "Stockfish goes through your chess.com games.", href: "https://chess.jakub.gradzewi.cz" },
  {
    type: "fold",
    title: "2 open-source fixes",
    links: [
      { name: "pitest", href: "https://github.com/hcoles/pitest/pull/1485" },
      { name: "Android IP Camera", href: "https://github.com/DigitallyRefined/android-ip-camera/pull/182" },
    ],
  },
  { type: "fold", title: "1 experiment", links: [{ name: "Advent of Code", href: `${GITHUB}/advent-of-code-2026` }] },
  { type: "spur", lane: 4, kind: "own", merged: false, title: "AI RPG Game Maker", note: "Still a tech demo.", href: "https://rpg.jakub.gradzewi.cz/" },
  { type: "spur", lane: 4, kind: "own", merged: true, title: "Hidden Icons", note: "Tidies the macOS menu bar.", href: "https://hiddenicons.jakub.gradzewi.cz" },
  { type: "spur", lane: 4, kind: "own", merged: true, title: "EU Licence Plate Validator", href: "https://eu-licence.jakub.gradzewi.cz/" },
  { type: "commit", branch: "bfa", title: "BFA moves to TypeScript", note: "API, web and mobile share one set of types." },
  { type: "commit", branch: "bfa", title: "BFA lands on Google Play", href: "https://bfa.boats" },
  { type: "commit", branch: "main", title: "Software developer at Epassi", note: "From May. Employee benefits." },
  { type: "commit", branch: "trainbase", title: "Trainbase starts", note: "I co-founded it. Booking and payments for personal trainers.", href: "https://trainbase.net" },

  { type: "year", year: "2025" },
  { type: "spur", lane: 4, kind: "own", merged: true, title: "Emoji Picker", note: "My own take on the macOS one.", href: "https://emoji-picker.jakub.gradzewi.cz" },
  {
    type: "fold",
    title: "5 experiments",
    links: [
      { name: "All in one Lombok", href: `${GITHUB}/all-in-one-lombok` },
      { name: "All in One AssertJ", href: `${GITHUB}/all-in-one-assertj` },
      { name: "Hiragana and Katakana quiz", href: `${GITHUB}/japanese-hiragana-katakana-quiz` },
      { name: "Quarkus as a Fullstack", href: `${GITHUB}/quarkus-as-fullstack` },
      { name: "Advent of Code", href: `${GITHUB}/advent-of-code-2025` },
    ],
  },
  {
    type: "fold",
    title: "3 open-source fixes",
    links: [
      { name: "Cucumber JVM", href: "https://github.com/cucumber/cucumber-jvm/pull/2973" },
      { name: "AssertJ docs", href: "https://github.com/assertj/doc/pull/182" },
      { name: "Fast Ruby", href: "https://github.com/fastruby/fast-ruby/pull/231" },
    ],
  },

  { type: "year", year: "2024" },
  {
    type: "fold",
    title: "2 open-source fixes",
    links: [
      { name: "Datafaker", href: "https://github.com/datafaker-net/datafaker/pull/1434" },
      { name: "PrivateBin Java API", href: "https://github.com/InstantlyMoist/privatebin-java-api/pull/4" },
    ],
  },
  {
    type: "fold",
    title: "3 experiments",
    links: [
      { name: "Spring as a Fullstack", href: `${GITHUB}/spring-as-fullstack` },
      { name: "Spring Boot auth example", href: `${GITHUB}/java-spring-boot-3-security-example` },
      { name: "Advent of Code", href: `${GITHUB}/advent-of-code-2024` },
    ],
  },
  { type: "commit", branch: "main", merges: "study", title: "Degree in computer science", note: "University of Łódź, September." },
  { type: "commit", branch: "main", title: "Junior Java developer at Epassi", note: "From July. Java and Rails on the back, React and Next.js on the front." },
  { type: "spur", lane: 3, kind: "side", merged: true, title: "Quiz app for a psychology event", href: `${GITHUB}/pssiappka-2024` },

  { type: "year", year: "2023" },
  {
    type: "fold",
    title: "4 experiments",
    links: [
      { name: "Currency Hub", href: `${GITHUB}/currency-hub` },
      { name: "Cash Split", href: `${GITHUB}/io-project` },
      { name: "Emoji Splitter", href: `${GITHUB}/emoji-splitter` },
      { name: "Advent of Code", href: `${GITHUB}/advent-of-code-2023` },
    ],
  },
  { type: "commit", branch: "bfa", title: "BFA starts", note: "My bachelor's thesis idea turned into this." },
  { type: "commit", branch: "main", title: "Java developer intern at Commerzbank", note: "July 2023 to June 2024, on an internal banking tool." },

  { type: "year", year: "2022" },
  {
    type: "fold",
    title: "5 experiments",
    links: [
      { name: "Text Game Engine", href: `${GITHUB}/text-adventure-game-engine-old` },
      { name: "Sudoku Solver", href: `${GITHUB}/sudoku-solver` },
      { name: "Game of Life", href: `${GITHUB}/game-of-life` },
      { name: "mypy testing tool", href: `${GITHUB}/testing-tool` },
      { name: "Advent of Code", href: `${GITHUB}/advent-of-code-2022` },
    ],
  },
  { type: "commit", branch: "main", title: "First job at Billennium", note: "Intern from July, junior from September to December. A currency calculator on the National Bank of Poland API, then an internal tool for a medical company." },

  { type: "year", year: "2021" },
  { type: "fold", title: "1 experiment", links: [{ name: "Advent of Code", href: `${GITHUB}/advent-of-code-2021` }] },
  { type: "commit", branch: "study", title: "Computer science at the University of Łódź", note: "From October. Also trying Flutter, Go, Rust, Angular, C++ and Android." },

  { type: "year", year: "2020" },
  { type: "commit", branch: "main", title: "Started with Python", note: "And found out that I love coding." },
];
