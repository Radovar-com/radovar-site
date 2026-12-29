import Link from "next/link";
import Image from "next/image";
import { SiteHeader } from "./_components/SiteHeader";
import { SiteFooter } from "./_components/SiteFooter";
import { PageSchema } from "./_components/PageSchema";
import { CODEVALANCHE, SITE_DESCRIPTION, shotPath } from "./_lib/site-metadata";
import { AppShot, Terrain } from "./_components/AppShot";
import { LandscapeScene } from "./_components/LandscapeScene";
import { Flight } from "./_components/Motion";
import { WhileAgentsWork } from "./_components/WhileAgentsWork";
import { ProductExplorer } from "./_components/ProductExplorer";
import { Spot, type SpotName } from "./_components/Spot";
import "./site.css";
import "./home.css";

const latest: { id?: string; href: string; label: string; title: string; copy: string; spot: SpotName; tone: "sage" | "mist" | "sand" | "clay" }[] = [
  { href: "/press/video-director/", label: "Product · 29 December 2026", title: "Your video now has a director that knows the project.", copy: "A goal, rules, a memory and a Coordinator you can ask to direct. It proposes the edits, and you keep the final cut.", spot: "summit", tone: "clay" },
  { href: "/research/talking-portrait/", label: "Research · 28 December 2026", title: "Why did the talking portrait’s mouth snap shut?", copy: "An offline experiment with AI portraits: a one-minute film, the measurements and what we do not claim.", spot: "compass", tone: "sage" },
  { id: "press", href: "/press/codevalanche-open-source/", label: "Update · 20 December 2026", title: "Codevalanche is now open source.", copy: "The code of the desktop app is public on GitHub, so anyone can check what it does, build on it and help make it better.", spot: "news", tone: "sand" },
  { id: "security", href: "/security/", label: "Security", title: "Your files, providers and permissions.", copy: "What stays on your PC, and what a hosted model can receive.", spot: "shield", tone: "mist" },
];

export default function HomePage() {
  const base = process.env.BASE_PATH || "";
  return (
    <>
      <SiteHeader />
      <main id="top" className="company-home site-page">
        <section className="introduction" aria-labelledby="intro-title" data-analytics-section="intro">
          <LandscapeScene variant="hero" priority />
          <div className="shell introduction__content">
            <h1 id="intro-title"><span>Radovar keeps people</span> <em>in charge of AI agents.</em></h1>
            <div className="intro-row">
              <p className="intro-lead">We build software for working with AI agents: you see what they did, and you decide what stays. Our first product is Codevalanche, an open-source desktop app for {CODEVALANCHE.platforms}.</p>
              <div className="intro-actions">
                <a className="action-link action-link--primary" href={CODEVALANCHE.product} data-analytics-action="product" data-analytics-placement="intro" data-analytics-section-id="intro">Get Codevalanche</a>
                <a className="action-link" href={CODEVALANCHE.source} rel="noopener">Read the code</a>
              </div>
            </div>
            <AppShot
              className="intro-shot"
              src={shotPath("task-review-light.webp")}
              darkSrc={shotPath("task-review-dark.webp")}
              mobileSrc={shotPath("task-review-detail-light.webp")}
              mobileDarkSrc={shotPath("task-review-detail-dark.webp")}
              alt="Codevalanche with a sample project: the conversation with the agent and the changes it made, ready for review."
              priority
            />
          </div>
        </section>

        <section className="shell band band--tight" aria-label="Why Radovar exists">
          <div className="intro-story">
            <Terrain />
            <ol>
              <li><span className="intro-story__step">01 · The question</span><h2 className="intro-story__title">Who is in charge of the result?</h2><p>Agents can already do real work in a codebase. When they do, someone still has to answer for what changed.</p></li>
              <li><span className="intro-story__step">02 · Our answer</span><h2 className="intro-story__title">The person, every time.</h2><p>Software where you choose the agent, follow the steps it takes and review the changes before you decide what to keep.</p></li>
              <li><span className="intro-story__step">03 · Our first product</span><h2 className="intro-story__title">Codevalanche.</h2><p>An open-source desktop app for coding with AI agents, on {CODEVALANCHE.platforms}. The current version is {CODEVALANCHE.version}, published on {CODEVALANCHE.published}.</p></li>
            </ol>
          </div>
        </section>

        <WhileAgentsWork />

        <section className="band band--dark company-section flight-host" data-analytics-section="company" id="company" aria-labelledby="company-title">
          <Flight tone="light" />
          <div className="shell">
            <p className="kicker">Our mission</p>
            <h2 id="company-title" className="statement">Make work with AI agents something people can <em>understand, check and trust.</em></h2>
            <div className="statement-follow">
              <p>We think the tools around an agent matter as much as the agent itself: the project it works in, the conversation that guides it and the review that decides what stays.</p>
              <p>Three ideas guide what we build: people decide, the work stays visible, and you choose the agent and the model. Codevalanche is the first product built on them.</p>
            </div>
            <div className="company-actions">
              <Link className="action-link" href="/company/" data-analytics-action="anchor" data-analytics-target="company" data-analytics-placement="inline">About Radovar</Link>
              <Link className="action-link" href="/security/" data-analytics-action="anchor" data-analytics-target="security" data-analytics-placement="inline">Our approach to security</Link>
            </div>
          </div>
        </section>

        <section className="shell band" data-analytics-section="codevalanche" id="codevalanche" aria-labelledby="product-title">
          <div className="feature">
            <div>
              <p className="kicker">What we build</p>
              <h2 id="product-title"><Image src={`${base}/codevalanche-mark.svg`} alt="" width={1156} height={695} />Codevalanche</h2>
              <p className="feature__lead">Our first product is an open-source desktop app for coding with AI agents. Your projects, the agents you choose and the review of every change, together in one window.</p>
              <ul className="feature__points">
                <li>Cloud agents such as Claude Code and Codex, with your own accounts.</li>
                <li>Supported local models that run on your own hardware.</li>
                <li>Every changed file listed line by line, ready for your review.</li>
                <li>An arcade and a video editor, for the minutes your agents need.</li>
              </ul>
              <div className="feature__actions">
                <a className="action-link action-link--primary" href="https://codevalanche.com" data-analytics-action="product" data-analytics-placement="product_panel" data-analytics-section-id="codevalanche">Visit codevalanche.com</a>
                <Link className="action-link" href="/codevalanche/" data-analytics-action="anchor" data-analytics-target="codevalanche" data-analytics-placement="product_panel">Explore Codevalanche</Link>
              </div>
            </div>
            <AppShot
              className="feature__visual"
              src={shotPath("approval-detail.webp")}
              darkSrc={shotPath("approval-detail-dark.webp")}
              width={1467}
              height={1224}
              alt="Codevalanche asks for approval before the agent runs a terminal command, with Allow once and Deny buttons."
              caption="You choose when an agent has to ask before it runs a command."
            />
          </div>
          <div className="how-heading">
            <p className="kicker">How a task works</p>
            <h2>From a request to a change you understand.</h2>
          </div>
          <ProductExplorer />
        </section>


        <section className="shell band" aria-labelledby="latest-title" data-analytics-section="resources">
          <div className="band__head">
            <div>
              <p className="kicker">Latest</p>
              <h2 id="latest-title">From Radovar.</h2>
            </div>
            <div className="band__head-action"><Link className="action-link" href="/press/" data-analytics-action="anchor" data-analytics-target="press" data-analytics-placement="resources">All updates</Link></div>
          </div>
          <div className="cards cards--four">
            {latest.map((item) => (
              <Link className="card" href={item.href} key={item.href} data-analytics-action="anchor" data-analytics-target={item.id} data-analytics-placement="resources">
                <Spot name={item.spot} tone={item.tone} />
                <span className="card__label">{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </Link>
            ))}
          </div>
          <div className="closing home-closing flight-host">
            <Flight tone="light" />
            <div>
              <h2>Codevalanche is available for {CODEVALANCHE.platforms}.</h2>
              <p>Download it from codevalanche.com, which also shows what it does and which agents it supports.</p>
            </div>
            <div className="closing__actions">
              <a className="action-link action-link--primary" href="https://codevalanche.com" data-analytics-action="product" data-analytics-placement="resources" data-analytics-section-id="resources">Visit codevalanche.com</a>
              <Link className="action-link" href="/codevalanche/" data-analytics-action="anchor" data-analytics-target="codevalanche" data-analytics-placement="resources">Explore Codevalanche</Link>
            </div>
          </div>
        </section>
      </main>
      <PageSchema title="Radovar" path="/" description={SITE_DESCRIPTION} />
      <SiteFooter plain />
    </>
  );
}
