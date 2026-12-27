# Shaun Barry — Mortgage × AI

Personal site for [Shaun Barry](https://shaun-barry-portfolio.vercel.app), a mortgage loan originator with 25+ years in home lending, now building borrower-first AI for the mortgage industry. Based in Clarkston, Michigan.

**Live site:** [https://shaun-barry-portfolio.vercel.app](https://shaun-barry-portfolio.vercel.app)

## What's on the site

- **Background** — origination experience at Quicken Loans, AmeriSave Mortgage Corp, Perry Johnson Mortgage, and Refi.com / Veterans United, with earlier roles at Wells Fargo, Home Quarters, and Citizens Mortgage.
- **Credentials** — NMLS ID 30170; currently licensed in 36 states plus DC (NMLS #30170); a full certifications list (45: 37 AI certifications from IBM, IBM SkillsBuild, Claude Academy, OpenAI Academy, Google, Google Skills, Pragmatic AI Labs and edX, plus 8 Bitcoin & economics certifications including Certified Bitcoin Professional (CBP), UC Berkeley CS198.1x via edX (Jan 2023) and Saylor University courses), with a link to LinkedIn; and Cincinnati State coursework in Marketing.
- **[MortgageEval](https://mortgageeval.com)** — a public site, live at [MortgageEval.com](https://mortgageeval.com), where anyone can test a mortgage AI against an open-source 78-question mortgage benchmark (November 2026). Grading uses Grok 4.7 as the primary grader and the ChatGPT model gpt-6.1-sol as the secondary grader. On the live leaderboard, GPT-6.1 Sol leads at 71.3% and Claude Opus 5.5 follows at 70.4% (strict two-grader scoring); partial runs and earlier-method scores are listed separately. It has a test-first homepage, a leaderboard, a category weight toggle, and no-gate PDF results checked against a licensed loan officer's answer key. Prussian Night and Coral design. Research paper: [MortgageEval: Methodology and Preliminary Findings](https://mortgageeval.com/paper) (DOI: [10.5281/zenodo.25400892](https://doi.org/10.5281/zenodo.25400892)).
- **[Loan Estimate Check (LoanEstimateEval)](https://loanestimatecheck.com)** (live at loanestimatecheck.com and loanestimateeval.com), a TRID compliance checker that reads a Loan Estimate in the browser, explains fees in plain English, and cites the regulation on each finding. Measured on 200 synthetic Loan Estimate and Closing Disclosure documents with answer keys (not live borrower PDFs). A 10-step improvement loop uses a never-worse rule and a stop-at-perfection rule. Latest synthetic-200 scorecard (Nov 25, 2026): 59 of 59 planted TRID problems caught (up from 53 of 59), signature checks 8/8, fees and key fields 100%, and 0 false findings on 160 valid documents. Scanned or photographed documents may need manual review.
- **[Loan Estimate Advisor](https://shaun-barry-portfolio.vercel.app/loan-estimate-advisor)** — an interactive demo that explains a sample Loan Estimate in plain English, with lender questions and side-by-side offer comparison.
- **[Mortgage Borrower Advice Eval](https://shaun-barry-portfolio.vercel.app/mortgage-advice-eval)**: an open, loan-officer-reviewed AI-safety eval (v1.1, 78 items) covering Loan Estimate/TRID literacy, closing wire fraud, application fraud, fair lending, and over-refusal. It includes a hand-graded gold set. The repo is [mortgageeval-open-questions](https://github.com/XBitcoinBytes/mortgageeval-open-questions).
- **[Mortgage AI Eval](https://shaun-barry-portfolio.vercel.app/mortgage-ai-eval)**: the open-source 78-question mortgage benchmark, with a larger private question bank (922 questions) used for vendor testing. The private bank stays unpublished; the repository is available on request.
- **[Mortgage Compliance Glossary](https://mortgagecomplianceglossary.com)** (live): 393 terms in English and Spanish with Loan Estimate and Closing Disclosure examples, regulation citations, and a Borrower / Professional toggle.
- **Lender AI Roadmap** — an interactive guide (draft) at `/lender-ai-roadmap`: a compliance-aware, step-by-step plan for mortgage lenders, with one path for lenders new to AI and one for lenders scaling AI they already use.
- **BitcoinBytes** — a live education side project: sound, accurate, unbiased Bitcoin information in small pieces, with a website (a fee-honest Bitcoin purchase comparison tool), 25+ financial education podcast episodes on YouTube, a daily companion account on X, and the Clarkston Bitcoin Meetup Group offline. See [bitcoinbytes.org](https://bitcoinbytes.org), the [GitHub repo](https://github.com/XBitcoinBytes/BitcoinBytes), [YouTube @MyBitcoinBytes](https://www.youtube.com/@MyBitcoinBytes), and [X @xbitcoinbytes](https://x.com/xbitcoinbytes).

- **[Bot Tracker](https://bot-tracker-bitcoin-bytes-travel.vercel.app)** — a live animated office view of Shaun's AI agent team at their desks, with messages passing between them. It is a replay modeled on the real work of the bot team, essentially finished, with a few more bots possibly added later. Repo: [XBitcoinBytes/bot-tracker](https://github.com/XBitcoinBytes/bot-tracker).
- **[Bot Dashboard design blueprint](https://shaun-barry-portfolio.vercel.app/bot-dashboard-design)** — a product-design case study: the questions, decisions and open items from the design file behind Bot Tracker.
- **HomeTask** — an in-progress iPhone-friendly household-task PWA (not a native App Store app). Repo: [XBitcoinBytes/HomeTask](https://github.com/XBitcoinBytes/HomeTask).
- **England Trip Companion** — a side project: a reservation-aware travel guide built with ChatGPT for an eight-person family trip. Live site: [england-trip-companion.netlify.app](https://england-trip-companion.netlify.app/). Repo: [XBitcoinBytes/england-trip-companion](https://github.com/XBitcoinBytes/england-trip-companion).

A résumé PDF is included in [`public/Shaun-Barry-Resume.pdf`](public/Shaun-Barry-Resume.pdf).

## Tech stack

- [Next.js](https://nextjs.org/) (App Router) and TypeScript
- Tailwind CSS v4
- Deployed on [Vercel](https://vercel.com/)

Site copy lives in [`src/content/profile.ts`](src/content/profile.ts). The Loan Estimate demo uses a clearly labeled sample file, not a real borrower's disclosure.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Related repositories

- [mortgageeval-open-questions](https://github.com/XBitcoinBytes/mortgageeval-open-questions) — v1.1 eval for safe vs. unsafe mortgage borrower advice (loan-officer-reviewed; holds the 78 open questions, CC BY 4.0). The README records the strict two-grader results and archives earlier single-judge scores as historical.
- [acadia-dark-sky-planner](https://github.com/XBitcoinBytes/acadia-dark-sky-planner) — dark-sky vacation-rental planner for the Acadia, Maine area
- [youtube-channel-audit](https://github.com/XBitcoinBytes/youtube-channel-audit) — packaging audit tools and summaries for YouTube channels

## Contact

- Email: [keeptheclient@yahoo.com](mailto:keeptheclient@yahoo.com)
- LinkedIn: [linkedin.com/in/barryshaun](https://www.linkedin.com/in/barryshaun/)
- GitHub: [github.com/XBitcoinBytes](https://github.com/XBitcoinBytes)
