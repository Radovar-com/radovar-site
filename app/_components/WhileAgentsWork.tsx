/* The Arcade and the video editor, new in Codevalanche 1.1.93. Used on the home page and on /codevalanche/.
   Pictures and clips were taken in the app, with a sample project. */
import { CODEVALANCHE, shotPath } from "../_lib/site-metadata";
import { AppShot } from "./AppShot";

const features = [
  {
    id: "arcade",
    image: "arcade",
    height: 1228,
    kicker: "Arcade",
    title: "Play while they work.",
    lead: "Start a long task, then press Play. When an agent has finished or needs an answer, Arcade tells you. Leave whenever you like: the game waits.",
    points: [
      "Twelve games, and every one of them works offline.",
      "A new challenge every day, with a streak to keep.",
      "Describe a puzzle and an agent builds it. A solver checks that it can be won before you play.",
    ],
    link: { href: "https://codevalanche.com/docs/app/arcade/", label: "How Arcade works" },
    alt: "Arcade in Codevalanche: the picked game Bloomfall with a Play button, and the first games of the library below it.",
    caption: "One picked game, and the library below it.",
    clip: { file: "arcade", label: "Choosing a game in Arcade and playing a round of it", caption: "From the library to a round of a game. 18 seconds, no sound." },
  },
  {
    id: "video-editor",
    image: "video-editor",
    height: 1156,
    kicker: "Video editor",
    title: "Built it? Now show it.",
    lead: "Cut the video about your work in the window where the work happened, next to the conversation with your agents.",
    points: [
      "Tracks for video, pictures, titles, sound and effects.",
      "Formats for TikTok, Reels, Shorts and YouTube from one edit.",
      "An agent can suggest edits. You take them one at a time.",
    ],
    link: { href: "https://codevalanche.com/docs/app/video-editor/", label: "How the video editor works" },
    alt: "The video editor in Codevalanche: a preview with a title over the picture, and a timeline with a title track, a picture track and the video below it.",
    caption: "A title and a picture over the video, each on its own track. MP4 export is on Windows for now.",
    clip: { file: "video", label: "Cutting a clip on the timeline of the video editor and moving a title", caption: "A cut, a title and the result in the preview. 17 seconds, no sound." },
  },
];

export function WhileAgentsWork({ clips = false }: { clips?: boolean }) {
  const base = process.env.BASE_PATH || "";
  return (
    <section className="shell band while-work" id="new" aria-labelledby="while-work-title">
      <div className="band__head">
        <div>
          <p className="kicker">New in Codevalanche {CODEVALANCHE.version}</p>
          <h2 id="while-work-title">Your agents work. You play, or cut the launch video.</h2>
        </div>
        <p>As far as we know, Codevalanche is the first coding app to put an arcade and a multi-track video editor next to your agents, with a Coordinator that keeps the project&rsquo;s context.</p>
      </div>
      <div className="while-work__list">
        {features.map((item) => (
          <article className="feature while-work__item" id={item.id} key={item.id}>
            <div>
              <p className="kicker">{item.kicker}</p>
              <h3>{item.title}</h3>
              <p className="feature__lead">{item.lead}</p>
              <ul className="feature__points">{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
              <div className="feature__actions"><a className="action-link" href={item.link.href}>{item.link.label}</a></div>
            </div>
            <AppShot
              className="feature__visual"
              src={shotPath(`${item.image}-detail-light.webp`)}
              darkSrc={shotPath(`${item.image}-detail-dark.webp`)}
              width={1467}
              height={item.height}
              alt={item.alt}
              caption={item.caption}
            />
          </article>
        ))}
      </div>
      {clips ? (
        <div className="while-work__clips">
          {features.map(({ id, clip }) => (
            <figure key={id}>
              <video controls muted playsInline preload="none" width={1440} height={900} poster={`${base}${shotPath(`clips/${clip.file}.webp`)}`} aria-label={clip.label}>
                <source src={`${base}${shotPath(`clips/${clip.file}.mp4`)}`} type="video/mp4" />
              </video>
              <figcaption>{clip.caption}</figcaption>
            </figure>
          ))}
        </div>
      ) : null}
    </section>
  );
}
