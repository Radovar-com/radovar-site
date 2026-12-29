import Link from "next/link";
import { createPageMetadata, SITE_URL } from "../../_lib/site-metadata";
import { PageSchema } from "../../_components/PageSchema";
import { DocPage } from "../../_components/DocPage";
import { AppShot } from "../../_components/AppShot";
import "../../site.css";
import "../../research.css";

const page = {
  title: "Your video now has a director that knows the project",
  path: "/press/video-director/",
  description:
    "In Codevalanche 1.1.93 a video lives in a project with a goal, rules, a memory and a Coordinator. Ask that Coordinator to direct: plan the story, review your cut and propose edits you accept one by one.",
};

const share = { url: "/press/video-director-social.png", alt: "The video editor in Codevalanche, open next to the project’s Coordinator, with three suggested edits waiting for a decision." };

export const metadata = createPageMetadata({ ...page, image: share });

const media = "/media/press/video-director";
const film = `${process.env.BASE_PATH || ""}${media}`;

const article = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  "@id": `${SITE_URL}${page.path}#article`,
  headline: page.title,
  description: page.description,
  image: `${SITE_URL}${share.url}`,
  datePublished: "2026-12-29",
  inLanguage: "en",
  author: { "@id": `${SITE_URL}/#organization` },
  publisher: { "@id": `${SITE_URL}/#organization` },
  mainEntityOfPage: `${SITE_URL}${page.path}`,
  about: ["Codevalanche", "Video editing", "AI agents"],
};

export default function VideoDirectorPage() {
  return (
    <DocPage
      kicker="Product · 29 December 2026"
      title="Your video now has a director that knows the project"
      intro="A good director remembers why you are making the film. In Codevalanche 1.1.93 your video lives in a project with a goal, rules, a memory and a Coordinator, and you can ask that Coordinator to direct."
    >
      <PageSchema {...page} parent={{ title: "Updates", path: "/press/" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, "\\u003c") }} />

      <AppShot
        src={`${media}/coordinator-light.webp`}
        darkSrc={`${media}/coordinator-dark.webp`}
        mobileSrc={`${media}/coordinator-phone-light.webp`}
        mobileDarkSrc={`${media}/coordinator-phone-dark.webp`}
        width={2000}
        height={1250}
        alt="The video editor in Codevalanche, open next to the project’s Coordinator. Three suggested edits, two titles and a change of volume, wait for a decision."
        caption="Three suggested edits in the timeline, asked for in the Coordinator’s conversation. This is the real app with a sample project; the agent’s replies were written in advance."
        priority
      />

      <div className="note">
        <p>
          <strong>A first we are proud of.</strong> As far as we know, Codevalanche is the first coding app to put an
          arcade and a multi-track video editor next to your agents, with a Coordinator that keeps the project’s context.
          We looked at other apps on 29 December 2026 and did not find this combination.
        </p>
      </div>

      <h2 id="why">An editor knows the clip. A director knows the story.</h2>
      <p>
        Open a video in most editors and you start with an empty timeline. Who the film is for, what you promised last
        week, which opening you already tried and dropped: all of that is in your head, and you explain it again to every
        tool you use.
      </p>
      <p>
        A project already holds those answers. So we put the video there, next to the code, the pages and the agents that
        work on the same thing.
      </p>

      <h2 id="project">Start with a project, get a crew</h2>
      <p>
        Choose <strong>New project</strong>, then <strong>Video</strong>, and pick a format: TikTok, Reels, Shorts or
        YouTube. Write what the film is for. The Coordinator is switched on from the start and begins with that goal,
        and the editor opens beside its conversation. The director and the film are on one screen.
      </p>
      <ul>
        <li><strong>A goal.</strong> One place that says what the video has to achieve.</li>
        <li><strong>Rules.</strong> How you like things done, in your own words.</li>
        <li><strong>A memory.</strong> Decisions and lessons that stay after the conversation ends.</li>
        <li><strong>A Coordinator.</strong> One agent that carries all of this, answers you, and can start other agents and check what they bring back.</li>
      </ul>

      <h2 id="director">Put the Coordinator in the director’s chair</h2>
      <p>You ask for it in plain words. For example:</p>
      <ul>
        <li><strong>Plan the film.</strong> “Direct a 30-second launch trailer. Start from the goal of this project and give me the story, scene by scene.”</li>
        <li><strong>Change the cut.</strong> “Add a title over the second scene and lower the music while it is on screen.” Send it with “Add to chat” from the editor, and the answer arrives as edits you can preview in the timeline.</li>
        <li><strong>Check the story.</strong> Write a note on a scene in the <strong>Director</strong> panel, such as “the hero now wears a red coat”, and mark the scenes that depend on it. You see how many seconds are affected, and you can ask for a review of story, continuity, camera, timing and sound.</li>
        <li><strong>Send the crew to work.</strong> “While I cut, have one agent write the launch post and another update the page the video links to.” They start with your instructions, your rules and the decisions still in force.</li>
      </ul>
      <AppShot
        src={`${media}/director-light.webp`}
        darkSrc={`${media}/director-dark.webp`}
        mobileSrc={`${media}/director-phone-light.webp`}
        mobileDarkSrc={`${media}/director-phone-dark.webp`}
        width={1604}
        height={1704}
        alt="The Director panel next to the preview: a note on scene two, the two affected scenes marked in a list, and their total length of about eight seconds."
        caption="The Director panel. A note on one scene shows which other scenes it touches, and how many seconds that is."
      />

      <h2 id="memory">Say it once</h2>
      <p>
        Tell the Coordinator “titles stay under five words” and ask it to remember. It keeps the rule in your words, in a
        plain text file, and has it at hand each time you write. The project has separate
        files for rules, the goal, lessons and any subject that needs its own.
      </p>
      <p>
        That is what makes the second video easier than the first. The Coordinator already knows your style, what you
        decided and what did not work. And because the memory is made of files on your computer, you can open them, read
        them and correct them.
      </p>

      <h2 id="you">You keep the final cut</h2>
      <p>The Coordinator proposes. Nothing changes in your film until you accept it.</p>
      <ul>
        <li><strong>Edit by edit.</strong> Preview the suggestions, compare them with your version, and tick only the ones you want.</li>
        <li><strong>Locked means locked.</strong> Use “Protect from AI” on a track and suggestions leave it alone.</li>
        <li><strong>Change your mind later.</strong> Remove a set of AI edits and keep the work you did after it. The history holds up to 100 steps.</li>
      </ul>
      <figure className="film">
        <video controls playsInline muted preload="none" poster={`${film}/edits-poster.webp`} width={1440} height={900} style={{ aspectRatio: "16 / 10", background: "#000" }} aria-label="The video editor in Codevalanche. A short silent recording: a title is placed, the clip is split, a section is removed and the result plays.">
          <source src={`${film}/edits.mp4`} type="video/mp4" />
        </video>
        <figcaption>You can do everything by hand too. Recorded in the real app, without sound.</figcaption>
      </figure>

      <h2 id="editor">A real timeline underneath</h2>
      <p>
        The editor has layers for video, images, sound, titles and effects. You can split, trim, change the speed, add
        transitions and mix the sound. One edit serves four formats, so the wide version for YouTube and the tall ones for
        TikTok, Reels and Shorts stay together. Your footage stays on your computer.
      </p>

      <h2 id="arcade">And while the crew works, you play</h2>
      <p>
        The same version brings Arcade: twelve small games that work offline and open right in the app. You can also
        describe a game and have your agent build it, and the app checks that it can be won. Your video, your code and
        your break are in the same window.
      </p>

      <h2 id="limits">What to know before you start</h2>
      <ul>
        <li><strong>It does not watch your footage.</strong> For edits, the agent gets a text summary: track types, times and cuts. For a scene review, it gets the notes you wrote. File names and pictures are not part of either. Good notes make a better director.</li>
        <li><strong>Text goes to the AI you chose.</strong> What you send in the conversation reaches that provider, unless you use a local model.</li>
        <li><strong>Windows has the full set.</strong> MP4 export, recording a window and turning speech into captions work on Windows only for now. On Linux some effects may also be missing.</li>
        <li><strong>Short films.</strong> A montage can be up to five minutes long.</li>
        <li><strong>The director comes with the project.</strong> A video you add from Pages opens next to an ordinary conversation. For one led by a Coordinator, start with New project.</li>
      </ul>

      <h2 id="start">Try it</h2>
      <p>
        Codevalanche 1.1.93 is available for Windows and Linux at{" "}
        <a href="https://codevalanche.com" data-analytics-action="product" data-analytics-section-id="resources" data-analytics-placement="inline">codevalanche.com</a>.
        Create a video project, tell the Coordinator what the film is for, and ask it to direct.
      </p>
      <p>
        Radovar is the software company behind{" "}
        <Link href="/codevalanche/" data-analytics-action="anchor" data-analytics-target="codevalanche" data-analytics-placement="resources">Codevalanche</Link>. Questions about this article:{" "}
        <a href="mailto:press@radovar.com" data-analytics-action="contact" data-analytics-contact="press" data-analytics-placement="inline">press@radovar.com</a>. More from us on the{" "}
        <Link href="/press/" data-analytics-action="anchor" data-analytics-target="press" data-analytics-placement="resources">Updates</Link> page.
      </p>
    </DocPage>
  );
}
