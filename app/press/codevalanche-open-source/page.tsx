import Link from "next/link";
import { createPageMetadata, SITE_URL } from "../../_lib/site-metadata";
import { PageSchema } from "../../_components/PageSchema";
import { DocPage } from "../../_components/DocPage";

const REPO = "https://github.com/Radovar-com/Codevalanche";

const page = {
  title: "Codevalanche is now open source",
  path: "/press/codevalanche-open-source/",
  description:
    "The code of the Codevalanche desktop app is now public on GitHub under the Apache License 2.0. Why we opened it, what it means for the people who use it and how to take part.",
};

export const metadata = createPageMetadata(page);

const article = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  "@id": `${SITE_URL}${page.path}#article`,
  headline: page.title,
  description: page.description,
  datePublished: "2026-12-20",
  dateModified: "2026-12-22",
  inLanguage: "en",
  author: { "@id": `${SITE_URL}/#organization` },
  publisher: { "@id": `${SITE_URL}/#organization` },
  mainEntityOfPage: `${SITE_URL}${page.path}`,
  about: ["Codevalanche", "Open source", "AI coding agents"],
};

export default function CodevalancheOpenSourcePage() {
  return (
    <DocPage
      kicker="Company · 20 December 2026"
      title="Codevalanche is now open source"
      intro="Today we published the code of the Codevalanche desktop app on GitHub, under the Apache License 2.0. Anyone can now read how the app works, check what it does on their computer, build on it and help make it better."
      updated="22 December 2026"
    >
      <PageSchema {...page} parent={{ title: "Updates", path: "/press/" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, "\\u003c") }} />

      <div className="note">
        <p>
          <strong>In short.</strong> The Codevalanche desktop app for Windows and Linux is open source. Its code is at{" "}
          <a href={REPO} rel="noopener">github.com/Radovar-com/Codevalanche</a>, under the Apache License 2.0. Nothing
          changes in how you download, install or update the app, and nothing changes in what it sends or keeps.
        </p>
      </div>

      <h2 id="why">Why we opened it</h2>
      <p>
        Codevalanche sits very close to your work. It opens your projects, starts AI agents on your computer, passes
        them your instructions and shows you every change they make. An app in that position asks for a lot of trust,
        and we do not think trust should rest on our word alone.
      </p>
      <p>
        Until today you could read what we say about Codevalanche: which addresses it connects to, what leaves your
        computer and when, what stays on disk. From today you can also check it. Every claim on our security and privacy
        pages now points at code that anyone can open, read and test. If something we wrote does not match what the
        code does, you can see it, and so can everyone else.
      </p>
      <p>
        We believe this is how software that acts on your behalf should be built. When an app can run agents on your
        machine, the people who use it deserve to know exactly what it does, without having to ask.
      </p>

      <h2 id="what">What is open</h2>
      <p>
        The whole desktop app: the interface you see, the engine that starts the agents and follows their work, the
        updater, the tests and the build scripts. The public code follows the versions we release. Right after a release
        it can be one version behind, until we have copied the changes over.
      </p>
      <ul>
        <li><strong>The licence is Apache 2.0.</strong> You may use the code, change it and share it, also in your own products, as long as you keep the licence and the notices that come with it. The licence also includes a patent grant from everyone who contributes.</li>
        <li><strong>The name stays with the project.</strong> The Codevalanche name and logo are not covered by the licence, so that people always know which builds come from us. If you make your own version, give it your own name.</li>
        <li><strong>The other open-source parts keep their licences.</strong> Codevalanche is built on many open-source projects, and the repository lists each of them with its licence.</li>
      </ul>

      <h2 id="unchanged">What does not change</h2>
      <p>
        If you already use Codevalanche, you do not need to do anything. You keep downloading it from{" "}
        <a href="https://codevalanche.com" data-analytics-action="product" data-analytics-section-id="resources" data-analytics-placement="inline">codevalanche.com</a>,
        and on Windows the app keeps updating itself. On Linux you install each new package yourself. Your projects stay where they are on your computer. Your conversations, files
        and code go from your computer to the AI provider you picked, or stay on your computer if you use a local model.
        Opening the code does not open your data: what is public is how the app works, never what you do with it.
      </p>

      <h2 id="community">A community that grows with the app</h2>
      <p>
        We are a small team, and the app has grown quickly. Opening the code is also an invitation. The people who use
        Codevalanche every day see things we miss, and from now on they can do more than tell us about them.
      </p>
      <ul>
        <li><strong>Report a problem</strong> or ask for something you need, in the open, where others can add what they see.</li>
        <li><strong>Propose a change.</strong> Every pull request is read and reviewed before it is merged, and the contribution guide in the repository explains how we work.</li>
        <li><strong>Learn from it.</strong> If you are building your own tools around AI agents, you can see how we solved the same problems, including the ones we are still working on.</li>
      </ul>
      <p>
        Security problems are the one exception: please do not report them in public. Write to{" "}
        <a href="mailto:security@radovar.com" data-analytics-action="contact" data-analytics-contact="security" data-analytics-placement="inline">security@radovar.com</a>,
        as described on our <Link href="/security/" data-analytics-action="anchor" data-analytics-target="security" data-analytics-placement="resources">security page</Link>.
      </p>

      <h2 id="next">What comes next</h2>
      <p>
        We are moving our daily work on Codevalanche into the public repository, so that new versions are made there, in the
        open. Until that move is finished, the changelog on codevalanche.com is the place to follow what changed in each one. We will keep doing what we
        did before, shipping often and saying plainly what changed, only now with everyone able to look over our
        shoulder. We think that will make Codevalanche better, and we are looking forward to building it together.
      </p>

      <h2 id="start">Where to start</h2>
      <p>
        The code, the licence and the contribution guide are at{" "}
        <a href={REPO} rel="noopener">github.com/Radovar-com/Codevalanche</a>. The app itself is at{" "}
        <a href="https://codevalanche.com" data-analytics-action="product" data-analytics-section-id="resources" data-analytics-placement="inline">codevalanche.com</a>.
      </p>
      <p>
        Radovar is the software company behind Codevalanche. Questions about this announcement:{" "}
        <a href="mailto:press@radovar.com" data-analytics-action="contact" data-analytics-contact="press" data-analytics-placement="inline">press@radovar.com</a>. More from us on the{" "}
        <Link href="/press/" data-analytics-action="anchor" data-analytics-target="press" data-analytics-placement="resources">Updates</Link> page.
      </p>
    </DocPage>
  );
}
