import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { CODEVALANCHE, createPageMetadata, shotPath } from "../_lib/site-metadata";
import { PageSchema } from "../_components/PageSchema";
import { SiteHeader } from "../_components/SiteHeader";
import { SiteFooter } from "../_components/SiteFooter";
import { AppShot } from "../_components/AppShot";
import { Flight } from "../_components/Motion";
import { WhileAgentsWork } from "../_components/WhileAgentsWork";
import { ProductExplorer } from "../_components/ProductExplorer";
import { Spot } from "../_components/Spot";
import "../site.css";
import "../home.css";

const page = {
  title: "Codevalanche",
  path: "/codevalanche/",
  description: "Codevalanche is a desktop app for coding with AI agents: your local projects, cloud agents or local models, a review of every change, an arcade and a video editor in one window.",
};

export const metadata = createPageMetadata(page);

const strengths = [
  { spot: "parallel" as const, tone: "mist" as const, title: "Several tasks at once.", copy: "Each task keeps its own conversation, agent and changes. See which one is working, which one needs you and which one is ready for review." },
  { spot: "review" as const, tone: "sage" as const, title: "You decide what stays.", copy: "Read every file change and run the checks before you keep the result. A confident answer is where the review starts." },
  { spot: "archive" as const, tone: "sand" as const, title: "Your project, where it already is.", copy: "Open the repository that is already on your PC, with its files, folders and version control. Nothing to import or rebuild." },
];

/* One source for the visible answers and the FAQPage data, so the two never drift. */
const questions: { q: string; a: string; more?: ReactNode }[] = [
  { q: "What is Codevalanche?", a: "An open-source desktop app for Windows and Linux for coding with AI agents. It opens a project on your computer, lets you give a task to an agent or a local model, keeps the conversation for each task together and shows the changed files and diffs before you keep them." },
  { q: "Who makes Codevalanche?", a: "Radovar, the software company behind this website. Codevalanche is its first product, and codevalanche.com is the product's own website." },
  { q: "How is it different from using Claude Code or Codex directly?", a: "Claude Code and Codex are agents. Codevalanche is the workspace around them: your projects, the choice of agent or local model for each task, the conversation that guided the work and the review of what changed, in one window." },
  { q: "Can I use an existing project?", a: "Yes. Open a local folder or repository and start with a focused task. Keep important work in version control and review changes before committing them." },
  { q: "Which agents can I connect?", a: "The agents and accounts supported by your installed build. Codevalanche is designed around tools such as Claude Code, Codex and supported local models." },
  { q: "What are Arcade and the video editor for?", a: "Arcade has twelve offline games for the minutes in which your agents work, and it tells you when an agent has finished or needs an answer. You can also describe a puzzle and have an agent build it. The video editor has tracks for video, pictures, titles, sound and effects, so you can cut a video about your work next to the conversation. MP4 export, window recording and captions from speech are on Windows for now." },
  { q: "Does my code leave my computer?", a: "Your repository stays on disk. A hosted model can still receive prompts and relevant file context, so the provider and runtime you choose determine those boundaries. A supported local model runs on your own hardware.", more: <Link href="/security/" data-analytics-action="anchor" data-analytics-target="security" data-analytics-placement="resources">Read more about security</Link> },
  { q: "Where can I download it?", a: `From codevalanche.com, for Windows and for 64-bit Linux systems based on Debian or Ubuntu. The current version, ${CODEVALANCHE.version}, was published on ${CODEVALANCHE.published}. Some features are available only on Windows for now.`, more: <>Radovar keeps the <Link href="/changelog/" data-analytics-action="anchor" data-analytics-target="changelog_archive" data-analytics-placement="resources">early-access release history</Link>.</> },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://radovar.com/codevalanche/#faq",
  mainEntity: questions.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
};

export default function CodevalanchePage() {
  const base = process.env.BASE_PATH || "";
  return (
    <>
      <SiteHeader />
      <main id="top" className="site-page product-page">
        <section className="shell page-hero" data-analytics-section="intro" aria-labelledby="product-page-title">
          <div className="page-hero--split">
            <div>
              <p className="kicker"><Image src={`${base}/codevalanche-mark.svg`} alt="" width={1156} height={695} />Codevalanche</p>
              <h1 id="product-page-title">One place to work with <em>AI coding agents.</em></h1>
            </div>
            <div>
              <p className="page-hero__lead">Open your project, give a task to the agent you choose and follow it from the first message to a change you have checked. In the cloud or on your own PC.</p>
              <div className="page-hero__actions">
                <a className="action-link action-link--primary" href="https://codevalanche.com" data-analytics-action="product" data-analytics-placement="intro" data-analytics-section-id="codevalanche">Visit codevalanche.com</a>
                <Link className="action-link" href="/docs/" data-analytics-action="anchor" data-analytics-target="docs" data-analytics-placement="intro">Read the guide</Link>
              </div>
              <p className="page-hero__meta">Available for {CODEVALANCHE.platforms}. Current version {CODEVALANCHE.version}, published {CODEVALANCHE.published}.</p>
            </div>
          </div>
        </section>
        <div className="shell">
          <AppShot
            stage
            priority
            src={shotPath("task-review-light.webp")}
            darkSrc={shotPath("task-review-dark.webp")}
            mobileSrc={shotPath("task-review-detail-light.webp")}
            mobileDarkSrc={shotPath("task-review-detail-dark.webp")}
            alt="Codevalanche with a finished task in a sample project. The agent sums up what it did on the left, and the two files it changed are open for review on the right."
            caption="Codevalanche working on a sample project."
          />
        </div>

        <WhileAgentsWork clips />

        <section className="shell band" data-analytics-section="codevalanche" aria-labelledby="choice-title">
          <div className="band__head">
            <div>
              <p className="kicker">Your choice of agent</p>
              <h2 id="choice-title">In the cloud or on your PC. Per task.</h2>
            </div>
            <p>The project, the conversation and the review stay in the same place when the agent changes.</p>
          </div>
          <div className="runtime-choice">
            <article className="runtime-card runtime-card--cloud">
              <p className="runtime-card__where">In the cloud</p>
              <h3>Use the coding agents you already have.</h3>
              <p>Sign in with your own accounts for supported agents such as Claude Code and Codex. They work on your project from inside Codevalanche.</p>
              <ul aria-label="Examples of cloud agents"><li>Claude Code</li><li>Codex</li><li>More by build</li></ul>
            </article>
            <article className="runtime-card runtime-card--local">
              <p className="runtime-card__where">On your PC</p>
              <h3>Run a model on your own hardware.</h3>
              <p>When a task should stay on your machine, give it to a supported local model. Same project, same conversation, same review.</p>
              <ul aria-label="Local model support"><li>Local models</li><li>Where supported</li></ul>
            </article>
          </div>

          <div className="how-heading">
            <p className="kicker">How a task works</p>
            <h2>From a request to a change you understand.</h2>
          </div>
          <ProductExplorer />

          <div className="cards product-strengths">
            {strengths.map((item) => (
              <article className="card" key={item.title}>
                <Spot name={item.spot} tone={item.tone} />
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="band band--panel" data-analytics-section="resources" aria-labelledby="questions-title">
          <div className="shell reader-questions reader-questions--plain">
            <h2 id="questions-title">Questions and answers.</h2>
            <dl>
              {questions.map((item) => (
                <div key={item.q}><dt>{item.q}</dt><dd>{item.a}{item.more ? <> {item.more}</> : null}</dd></div>
              ))}
            </dl>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
          </div>
          <div className="shell">
            <div className="closing product-closing flight-host">
              <Flight tone="light" />
              <div>
                <h2>See Codevalanche for yourself.</h2>
                <p>Current availability, supported agents and downloads are on the product website.</p>
              </div>
              <div className="closing__actions">
                <a className="action-link action-link--primary" href="https://codevalanche.com" data-analytics-action="product" data-analytics-placement="resources" data-analytics-section-id="resources">Visit codevalanche.com</a>
                <Link className="action-link" href="/docs/" data-analytics-action="anchor" data-analytics-target="docs" data-analytics-placement="resources">Read the guide</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <PageSchema {...page} />
      <SiteFooter />
    </>
  );
}
