import Link from "next/link";
import { createPageMetadata, SITE_URL } from "../../_lib/site-metadata";
import { PageSchema } from "../../_components/PageSchema";
import { DocPage } from "../../_components/DocPage";
import "../../site.css";
import "../../research.css";

const page = {
  title: "2026, our year in review",
  path: "/press/2026-year-in-review/",
  description:
    "From the first early build in June to an arcade and a video editor in December: Radovar’s 2026 in two one-minute films, with every date written out.",
};

const share = { url: "/press/2026-social.png", alt: "2026, our year in review. The Radovar wordmark above an engraved mountain valley with a stone bridge." };

export const metadata = createPageMetadata({ ...page, image: share });

const media = "/media/press/2026";
const film = `${process.env.BASE_PATH || ""}${media}`;
const organization = { "@id": `${SITE_URL}/#organization` };

const article = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  "@id": `${SITE_URL}${page.path}#article`,
  headline: page.title,
  description: page.description,
  image: `${SITE_URL}${share.url}`,
  datePublished: "2026-12-31",
  inLanguage: "en",
  author: organization,
  publisher: organization,
  mainEntityOfPage: `${SITE_URL}${page.path}`,
  about: ["Radovar", "Codevalanche", "Year in review"],
};

const films = [
  {
    file: "radovar",
    name: "Radovar 2026: our year in review",
    description: "One minute about Radovar in 2026: the first early build, a month of research, the public release of Codevalanche, Linux and open source.",
    duration: "PT1M",
  },
  {
    file: "codevalanche",
    name: "Codevalanche 2026: our year in review",
    description: "Codevalanche in 2026: 28 public releases in 10 weeks, a team of agents, local models that see images, Linux, open source, 66 languages, an arcade and a video editor.",
    duration: "PT58S",
  },
].map(item => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: item.name,
  description: item.description,
  thumbnailUrl: `${SITE_URL}${media}/${item.file}.webp`,
  uploadDate: "2026-12-31T17:00:00Z",
  duration: item.duration,
  contentUrl: `${SITE_URL}${media}/${item.file}.mp4`,
  publisher: organization,
}));

export default function YearInReview2026Page() {
  return (
    <DocPage
      kicker="Company · 31 December 2026"
      title="2026, our year in review"
      intro="In June we shipped our first early build. By December, Codevalanche was open source, ran on Windows and Linux, and spoke 66 languages. Here is the year in two short films, and in writing."
    >
      <PageSchema {...page} parent={{ title: "Updates", path: "/press/" }} />
      {[article, ...films].map((data, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      ))}

      <h2 id="radovar">Radovar in one minute</h2>
      <figure className="film">
        <video controls playsInline preload="none" poster={`${film}/radovar.webp`} width={1600} height={900} aria-label="Radovar 2026, our year in review. A one-minute film with music. Its text is written out below.">
          <source src={`${film}/radovar.mp4`} type="video/mp4" />
        </video>
        <figcaption>60 seconds, with music and no speech. The portrait in the research scene is AI-generated.</figcaption>
      </figure>
      <ul>
        <li><strong>June.</strong> We published our first early-access build for Windows on 17 June, and nineteen more by 2 July. We pulled one of them after we found a problem, and the <Link href="/changelog/" data-analytics-action="anchor" data-analytics-target="changelog_archive" data-analytics-placement="inline">release history</Link> still lists it.</li>
        <li><strong>September.</strong> We spent a month testing whether <Link href="/research/wave-ai/">coupled oscillators can act as memory for AI</Link>. We published all seven probes, including the ones that failed.</li>
        <li><strong>20 October.</strong> Codevalanche opened to everyone, as a public download for Windows.</li>
        <li><strong>19 December.</strong> Codevalanche arrived on Linux.</li>
        <li><strong>20 December.</strong> The code of the app became <Link href="/press/codevalanche-open-source/">public on GitHub</Link> under the Apache License 2.0.</li>
        <li><strong>28 December.</strong> We explained why <Link href="/research/talking-portrait/">an AI portrait’s mouth snapped shut</Link>, after comparing three versions over 12,405 measured frames.</li>
        <li><strong>29 December.</strong> A video in Codevalanche got <Link href="/press/video-director/">a director that knows the project</Link>. It proposes the edits, and you accept them one by one.</li>
      </ul>

      <h2 id="codevalanche">Codevalanche in one minute</h2>
      <figure className="film">
        <video controls playsInline preload="none" poster={`${film}/codevalanche.webp`} width={1600} height={900} aria-label="Codevalanche 2026, our year in review. A 58-second film with music. Its text is written out below.">
          <source src={`${film}/codevalanche.mp4`} type="video/mp4" />
        </video>
        <figcaption>58 seconds, with music and no speech. The app scenes are recordings of the real app. <a href="https://www.youtube.com/watch?v=yXdFI7YGjKg" rel="noopener">Watch it on YouTube</a>.</figcaption>
      </figure>
      <ul>
        <li><strong>28 public releases in 10 weeks,</strong> from 1.0.0 on 20 October to 1.1.93 on 29 December.</li>
        <li><strong>A team of agents.</strong> You make one request, and a Coordinator starts several agents and brings their work back to you.</li>
        <li><strong>Repairs you can check.</strong> When an agent adds or changes a test, Codevalanche can run it on the old code and on the new code, and tell you what it saw.</li>
        <li><strong>Local models that see your images,</strong> on your own computer.</li>
        <li><strong>A voice.</strong> You can talk with your agent and interrupt it when you want.</li>
        <li><strong>66 languages.</strong> The translations are automatic, and anyone can correct a text on GitHub.</li>
        <li><strong>An arcade and a video editor,</strong> next to the agents that work on your project.</li>
      </ul>

      <h2 id="next">See you in 2027</h2>
      <p>
        Agents move fast. People decide. That was the idea behind everything we made this year, and it stays the idea
        for the next one. Thank you to everyone who tried an early build, reported a problem or read a page like this one.
      </p>
      <p>
        We plan to write one of these every year. Codevalanche is free, for Windows and Linux, at{" "}
        <a href="https://codevalanche.com" data-analytics-action="product" data-analytics-section-id="resources" data-analytics-placement="inline">codevalanche.com</a>. More from us on the{" "}
        <Link href="/press/" data-analytics-action="anchor" data-analytics-target="press" data-analytics-placement="resources">Updates</Link> page.
      </p>
    </DocPage>
  );
}
