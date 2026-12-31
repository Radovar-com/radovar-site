import Link from "next/link";
import { CODEVALANCHE, createPageMetadata } from "../_lib/site-metadata";
import { PageSchema } from "../_components/PageSchema";
import { SiteHeader } from "../_components/SiteHeader";
import { SiteFooter } from "../_components/SiteFooter";
import "../site.css";

const page = {
  title: "Updates",
  path: "/press/",
  description: "Dated updates, company facts, logos and press contact for Radovar and Codevalanche.",
};

export const metadata = createPageMetadata(page);

const news: { date: string; iso: string; kind: string; href: string; target?: string; title: string; copy: string }[] = [
  { date: "31 December 2026", iso: "2026-12-31", kind: "Company", href: "/press/2026-year-in-review/", title: "2026, our year in review.", copy: "From the first early build in June to an arcade and a video editor in December: Radovar’s 2026 in two one-minute films, with every date written out." },
  { date: "29 December 2026", iso: "2026-12-29", kind: "Product", href: "/press/video-director/", title: "Your video now has a director that knows the project.", copy: "In Codevalanche 1.1.93 a video lives in a project with a goal, rules, a memory and a Coordinator. Ask that Coordinator to direct: plan the story, review your cut and propose edits you accept one by one." },
  { date: "28 December 2026", iso: "2026-12-28", kind: "Research", href: "/research/talking-portrait/", title: "Why did the talking portrait’s mouth snap shut?", copy: "We gave two versions of an AI portrait the same speech instructions, and one mouth snapped shut in a single frame. An offline experiment with a one-minute film, every measurement and its limits." },
  { date: "20 December 2026", iso: "2026-12-20", kind: "Company", href: "/press/codevalanche-open-source/", title: "Codevalanche is now open source.", copy: "The code of the Codevalanche desktop app is public on GitHub under the Apache License 2.0. Why we opened it, what changes for the people who use it, and how to take part." },
  { date: "13 November 2026", iso: "2026-11-13", kind: "Product", href: "/press/codevalanche-1-1-68/", title: "Codevalanche 1.1.68: from one conversation to a whole project.", copy: "Projects led by a Coordinator that runs several agents in parallel, local models in conversations, a natural voice, every AI account in one place and a lighter app. Available now for Windows." },
  { date: "16 October 2026", iso: "2026-10-16", kind: "Research", href: "/research/wave-ai/", title: "Can coupled oscillators act as memory for AI?", copy: "A month-long experiment, published in full: the setup, the controls, every result including the negative ones, and what we will not claim." },
  { date: "16 October 2026", iso: "2026-10-16", kind: "Company", href: "/company/", target: "company", title: "A new radovar.com.", copy: "The site now introduces Radovar as the company and Codevalanche as its first product. Codevalanche stays in early access for Windows. We are working on a new version, not yet published, and public downloads are in preparation." },
  { date: "2 July 2026", iso: "2026-07-02", kind: "Product", href: "/changelog/", target: "changelog_archive", title: "Codevalanche 0.1.31 published.", copy: "The most recent build in the June and July early-access archive, one of nine published that day." },
  { date: "17 June 2026", iso: "2026-06-17", kind: "Product", href: "/changelog/", target: "changelog_archive", title: "Early-access builds for Windows.", copy: "Windows installers with an update feed. Version 0.1.11 is the earliest build in the archive." },
  { date: "Guide", iso: "", kind: "Security", href: "/security/", target: "security", title: "Your files, providers and permissions.", copy: "What stays on your PC, what a hosted model can receive and how to report a vulnerability." },
];

export default function PressPage() {
  const base = process.env.BASE_PATH || "";
  return (
    <>
      <SiteHeader />
      <main id="top" className="site-page press-page">
        <section className="shell page-hero" data-analytics-section="intro" aria-labelledby="press-title">
          <p className="kicker">Updates</p>
          <h1 id="press-title">Radovar and Codevalanche: <em>the facts.</em></h1>
          <p className="page-hero__lead">Dated updates, a company overview, the names to use and the logos to download when you write about Radovar or Codevalanche.</p>
        </section>

        <div data-analytics-section="resources">
        <section className="shell band band--tight" aria-labelledby="news-title">
          <div className="band__head">
            <div>
              <p className="kicker">Latest</p>
              <h2 id="news-title">Updates, newest first.</h2>
            </div>
            <p>Every entry is dated. Product dates come from the published release history.</p>
          </div>
          <div className="news-list">
            {news.map((item) => (
              <Link href={item.href} key={item.title} data-analytics-action="anchor" data-analytics-target={item.target} data-analytics-placement="resources">
                {item.iso ? <time dateTime={item.iso}>{item.date}</time> : <span className="news-list__kind">{item.date}</span>}
                <span className="news-list__kind">{item.kind}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="band band--panel" data-analytics-section="company" aria-labelledby="facts-title">
          <div className="shell">
            <div className="band__head">
              <div>
                <p className="kicker">Press kit</p>
                <h2 id="facts-title">At a glance.</h2>
              </div>
              <p>Use the names as written, with an initial capital. Radovar is the company. Codevalanche is the product.</p>
            </div>
            <div className="facts">
              <dl>
                <div><dt>Company</dt><dd>Radovar, a software company building tools for working with AI agents.</dd></div>
                <div><dt>Mission</dt><dd>Make work with AI agents something people can understand, check and trust.</dd></div>
                <div><dt>Product</dt><dd>Codevalanche, an open-source desktop app for coding with AI agents.</dd></div>
                <div><dt>Status</dt><dd>Codevalanche is available for {CODEVALANCHE.platforms} from codevalanche.com. Version 1.0.1 was published on 20 October 2026; the current version, {CODEVALANCHE.version}, on {CODEVALANCHE.published}.</dd></div>
              </dl>
              <dl>
                <div><dt>What Codevalanche does</dt><dd>It works with projects on the user’s machine, connects supported coding agents and accounts such as Claude Code, Codex and local models, keeps each task’s conversation together and shows changed files and diffs before they are committed.</dd></div>
                <div><dt>Local-first, precisely</dt><dd>“Local-first” describes the project workspace. Hosted providers may receive prompts and relevant file context. It does not mean every model runs offline.</dd></div>
                <div><dt>Websites</dt><dd><a href="https://radovar.com">radovar.com</a> for the company. <a href="https://codevalanche.com" data-analytics-action="product" data-analytics-section-id="resources" data-analytics-placement="resources">codevalanche.com</a> for the product.</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section className="shell band" aria-labelledby="logos-title">
          <div className="band__head">
            <div>
              <p className="kicker">Logos</p>
              <h2 id="logos-title">Brand assets.</h2>
            </div>
            <p>Please use the logos as supplied, without redrawing, recolouring or stretching them.</p>
          </div>
          <div className="cards cards--two logo-cards">
            <a className="card" href={`${base}/radovar-logo.svg`} download="radovar-logo.svg"><div className="logo-tile"><img src={`${base}/radovar-logo.svg?v=20261016-original`} alt="" width={1184} height={230} /></div><span className="card__label">SVG</span><h3>Radovar wordmark</h3></a>
            <a className="card" href={`${base}/codevalanche-mark.svg`} download="codevalanche-mark.svg"><div className="logo-tile"><img src={`${base}/codevalanche-mark.svg`} alt="" width={1156} height={695} /></div><span className="card__label">SVG</span><h3>Codevalanche mark</h3></a>
          </div>
        </section>

        <section className="shell band band--tight" aria-labelledby="press-contact-title">
          <div className="band__head">
            <div>
              <p className="kicker">Contact</p>
              <h2 id="press-contact-title">Press enquiries.</h2>
            </div>
            <p>For questions, interviews or a factual check.</p>
          </div>
          <div className="contacts">
            <a href="mailto:press@radovar.com" data-analytics-action="contact" data-analytics-contact="press" data-analytics-placement="inline"><span>Press</span><strong>press@radovar.com</strong><p>Interviews, facts and product information.</p></a>
            <a href="mailto:info@radovar.com" data-analytics-action="contact" data-analytics-contact="info" data-analytics-placement="inline"><span>General</span><strong>info@radovar.com</strong><p>Everything else about Radovar.</p></a>
            <Link href="/company/" data-analytics-action="anchor" data-analytics-target="company" data-analytics-placement="resources"><span>Company</span><strong>About Radovar</strong><p>Our mission, principles and story so far.</p></Link>
          </div>
        </section>
        </div>
      </main>
      <PageSchema {...page} />
      <SiteFooter />
    </>
  );
}
