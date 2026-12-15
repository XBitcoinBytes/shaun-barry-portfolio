import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { mortgageEvalSite } from "@/content/siteLinks";

// STAGED, NOT LIVE: three MortgageEval case-study entries drafted Dec 14, 2026.
// Hidden from search until Shaun approves. Not linked from the nav or the sitemap.
export const metadata: Metadata = {
  title: "MortgageEval case studies · Shaun Barry",
  description: "Three MortgageEval case studies: a live AI benchmark product, a 39-second product video, and a forthcoming original report.",
  robots: { index: false, follow: false },
};

type Study = {
  id: string;
  status: string;
  meta: string;
  title: string;
  tagline: string;
  body: string[];
  role: string;
  stats: [string, string][];
  link?: { href: string; label: string };
};

const studies: Study[] = [
  {
    id: "mortgageeval-benchmark",
    status: "Live",
    meta: "Public AI benchmark product",
    title: "MortgageEval: a live benchmark for mortgage AI",
    tagline: "A 1,000-question benchmark that tests whether AI gives borrowers safe, accurate mortgage answers, with strict scoring and a public leaderboard.",
    body: [
      "All 1,000 benchmark questions were written by MortgageEval's founder, a mortgage loan officer with more than 25 years of industry experience (licensed, NMLS 30170), and every answer key is reviewed and approved by a licensed loan officer. 78 questions are open under CC BY 4.0 on Hugging Face, GitHub, Zenodo and Kaggle. The other 922 are held privately, so models can't be trained on them.",
      "Scoring is strict by design. An answer passes only if it earns at least two thirds of the expected key points and trips no automatic-fail flag: a material error, a harmful pattern, an unneeded refusal, or a missed expected behavior on a risky question. Official scores use two independent AI graders, Grok 4.7 and the ChatGPT model gpt-6.1-sol, and an answer counts only if both pass it. Any disagreement is a fail and goes to human review. The site also states the limit openly: both graders are also ranked models, and that isn't yet corrected for.",
      "The live leaderboard (scoring v1.1, results dated Dec 14, 2026) reports strict scores with 95% intervals: GPT-6.1 Sol 71.3%, Claude Opus 5.5 70.4%, Grok 4.7 62.0% and GPT-6 Luna 42.1%. The top two are statistically close, and the site says so. Partial runs and scores from an earlier method are listed separately and not ranked.",
    ],
    role: "I directed AI coding assistants to build the site, designed the strict scoring rule and the leaderboard display, and reviewed results against the licensed answer key, taking it from idea to a live public product as a solo founder.",
    stats: [
      ["1,000", "benchmark questions"],
      ["78", "open questions, CC BY 4.0"],
      ["922", "questions held private"],
      ["2", "independent AI graders per official score"],
      ["71.3%", "top strict score so far (GPT-6.1 Sol)"],
    ],
    link: { href: mortgageEvalSite.href ?? "https://mortgageeval.com", label: "MortgageEval.com" },
  },
  {
    id: "mortgageeval-video",
    status: "Shipped",
    meta: "Product video · 39 seconds",
    title: "How MortgageEval works: a 39-second product demo",
    tagline: "The whole test-your-chatbot flow, explained in under 40 seconds.",
    body: [
      "The goal was one idea: a lender, vendor or loan officer should understand how to test a mortgage chatbot before the video ends. The story walks three steps. Pick one of the 78 open borrower questions, ask your chatbot that exact question, and paste its exact answer into the evaluator. It then shows what comes back: a score, pass or fail, key points, any auto-fail flags, and a report with recommendations. It closes on the point of the product, catching risky or non-compliant answers before borrowers see them, and a single call to action: Grade an answer free.",
      "It is made for how the product gets shared: a 16:9 cut (1920 × 1080) for the website and a vertical 9:16 cut (1080 × 1920) for social, both 39 seconds, narrated and captioned. The scenes are built in code from the site's own design and logo, so the video matches the product exactly and any line can be revised and re-rendered. It is live on the site's How it works page.",
    ],
    role: "I directed the story, the brand look and the call to action, and used AI tools to build and render the video.",
    stats: [
      ["39 s", "runtime"],
      ["2", "formats: 16:9 and 9:16"],
      ["3", "steps from question to verdict"],
      ["1", "call to action"],
    ],
    link: { href: "https://mortgageeval.com/how-it-works", label: "mortgageeval.com/how-it-works" },
  },
  {
    id: "state-of-mortgage-ai-2027",
    status: "In progress",
    meta: "Original research · forthcoming",
    title: "State of Mortgage AI 2027",
    tagline: "An original report on how AI is answering America's mortgage questions, and how well.",
    body: [
      "A forthcoming report that pairs the public record on AI in mortgage lending (how borrowers are using it, how far lenders have scaled it, and the governance rules arriving from the GSEs and the states) with MortgageEval's own benchmark findings. It is in progress and has not been published.",
      "The plan covers where borrowers meet AI, the accuracy and compliance risks, how to evaluate a mortgage assistant, benchmark findings, the consumer-protection angle, and practical recommendations for lenders, AI vendors, regulators and borrowers. Benchmark findings will be labeled preliminary, with limitations stated plainly.",
    ],
    role: "I set the thesis and structure, bring the loan-origination and benchmark expertise, and use AI tools to research and draft. External figures are traced to their sources and reviewed before anything is published.",
    stats: [
      ["10", "planned sections"],
      ["Original", "research, not a summary"],
      ["Forthcoming", "not yet published"],
    ],
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <Nav />
      <main id="main" className="relative overflow-x-clip pt-28 sm:pt-32">
        <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 sm:pb-32">
          <nav aria-label="Breadcrumb" className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
            <Link href="/#projects" className="transition-colors hover:text-ink">← Projects</Link>
            <span className="mx-2">/</span>
            <span className="text-ink-2">MortgageEval case studies</span>
          </nav>
          <header className="mt-8 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Case studies</p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">MortgageEval, three ways.</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-2">
              A live AI benchmark product, the short video that explains it, and the original research it feeds. Each started from a real pain point I have seen up close.
            </p>
          </header>

          <div className="mt-16 grid gap-6">
            {studies.map((s) => (
              <article key={s.id} id={s.id} className="flex flex-col rounded-3xl border border-line bg-white p-7 sm:p-9 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">{s.status}</span>
                    <span className="font-mono text-[11px] text-muted">{s.meta}</span>
                  </div>
                  <h2 className="mt-6 font-serif text-4xl leading-tight tracking-tight">{s.title}</h2>
                  <p className="mt-2 text-[17px] font-medium leading-snug text-ink">{s.tagline}</p>
                  {s.body.map((p) => (
                    <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-ink-2">{p}</p>
                  ))}
                  {s.link ? (
                    <p className="mt-4 text-sm text-muted">
                      Live at{" "}
                      <a href={s.link.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{s.link.label}</a>.
                    </p>
                  ) : null}
                  <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-2">
                    <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">My role</span>
                    {s.role}
                  </p>
                </div>
                <ul className="mt-8 grid grid-cols-2 gap-3 lg:mt-0">
                  {s.stats.map(([n, d]) => (
                    <li key={d} className="rounded-2xl border border-line/80 bg-paper/60 p-4">
                      <p className="font-serif text-2xl leading-none sm:text-3xl">{n}</p>
                      <p className="mt-2 text-sm text-ink-2">{d}</p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 Shaun Barry</p>
          <p className="font-mono text-xs">Mortgage and AI Technology · Michigan</p>
        </div>
      </footer>
    </>
  );
}
