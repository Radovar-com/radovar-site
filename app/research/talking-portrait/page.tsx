import Link from "next/link";
import { createPageMetadata, SITE_URL } from "../../_lib/site-metadata";
import { PageSchema } from "../../_components/PageSchema";
import { DocPage } from "../../_components/DocPage";
import { LipFrames } from "../../_components/LipFrames";
import "../../research.css";

const page = {
  title: "Why did the talking portrait’s mouth snap shut?",
  path: "/research/talking-portrait/",
  description:
    "We gave two versions of an AI portrait the same speech instructions, and one mouth snapped shut in a single frame. An offline experiment with a one-minute film, every measurement and its limits.",
};

export const metadata = createPageMetadata({
  ...page,
  image: { url: "/research/buddy-social.png", alt: "Two portraits. One voice. Ada and Elena, two AI-generated portraits, in consecutive frames of a scripted offline film." },
});

const base = process.env.BASE_PATH || "";
const media = `${base}/media/research/buddy`;

const article = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  "@id": `${SITE_URL}${page.path}#article`,
  headline: page.title,
  description: page.description,
  image: `${SITE_URL}/research/buddy-social.png`,
  datePublished: "2026-12-28",
  inLanguage: "en",
  author: { "@id": `${SITE_URL}/#organization` },
  publisher: { "@id": `${SITE_URL}/#organization` },
  mainEntityOfPage: `${SITE_URL}${page.path}`,
  about: ["Portrait animation", "Speech animation", "Facial expression"],
};

const video = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "A word in motion",
  description: "A one-minute scripted offline demonstration with AI-generated portraits and a synthetic voice.",
  thumbnailUrl: `${SITE_URL}/research/buddy-social.png`,
  uploadDate: "2026-12-28T18:00:00Z",
  duration: "PT1M",
  contentUrl: `${SITE_URL}/media/research/buddy/a-word-in-motion.mp4`,
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const frames = [
  [2203, 12.33, 12.45], [2204, 12.27, 12.39], [2205, 12.2, 12.39], [2206, 12.13, 12.23], [2207, 12.01, 12.12],
  [2208, 10.32, 10.96], [2209, 7.53, 8.4], [2210, 0.44, 5.64], [2211, 0.17, 1.44], [2212, 0.23, 0.34],
  [2213, 0.08, 0.18], [2214, 0, 0.03], [2215, 0, 0], [2216, 0, 0], [2217, 0, 0],
].map(([frame, v14, v15]) => ({ frame, v14, v15 }));

const rows = [
  ["Largest change", "5.16 px", "7.09 px", "4.59 px"],
  ["Median change", "0.47 px", "0.46 px", "0.46 px"],
  ["95th percentile", "2.76 px", "2.79 px", "2.76 px"],
  ["Steps above 5 px", "2", "3", "0"],
  ["Steps above 4 px", "7", "11", "8"],
];

export default function TalkingPortraitPage() {
  return (
    <DocPage
      kicker="Research · 28 December 2026"
      title="Why did the talking portrait’s mouth snap shut?"
      intro="We gave two versions of an AI portrait exactly the same speech instructions. Their mouths moved differently, and one frame helped us find out why."
    >
      <PageSchema {...page} parent={{ title: "Research", path: "/research/" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(video).replace(/</g, "\\u003c") }} />

      <figure className="film">
        <video controls playsInline preload="none" poster={`${media}/poster.webp`} width={1440} height={810} aria-label="A word in motion, a one-minute film with captions in the picture">
          <source src={`${media}/a-word-in-motion.mp4`} type="video/mp4" />
        </video>
        <figcaption>A word in motion, 60 seconds, with sound and captions. Scripted and rendered offline. The faces and the voice are AI-generated.</figcaption>
      </figure>

      <div className="note">
        <p>
          <strong>What this is.</strong> A lab experiment, prepared in advance and rendered offline. It is not a live
          conversation and it is not a feature of Codevalanche. The project is called Buddy, and version 15 is the one
          you see at the start and the end of the film.
        </p>
      </div>

      <h2 id="problem">Two instructions for one mouth</h2>
      <p>
        To make a portrait speak, we tell the lips when to part, when to round and when to press together. To make it
        look sad, we also pull the corners of the mouth down. Both instructions reach the same part of the face.
      </p>
      <p>
        In version 14 we made the sadness easier to read. Pause the recording and you see the expression we were after.
        Play it, and something catches: at 36.83 seconds, the mouth snaps almost shut. Try it yourself.
      </p>
      <LipFrames frames={frames} start={2210} />
      <p>
        In version 14 the gap between the lips falls from 7.53 pixels to 0.44 in one frame. In version 15 it goes from
        8.40 to 5.64, then to 1.44 one frame later. The lips still close. They take one more step to get there.
      </p>

      <h2 id="cause">The mistake was about silence</h2>
      <p>
        In version 14, when the voice grew quieter and the mouth began to close, we let the expression take more control
        of the lower face. We had read a dip in sound as a sign that the lips were free.
      </p>
      <p>
        Say &ldquo;I can speak&rdquo; out loud. The sound stops for an instant when your lips meet for the p. Your mouth is busy
        even in that silence.
      </p>
      <p>
        Version 15 uses a signal that stays active across short dips in speech. While it is strong, we ease the extra
        pull around the mouth and leave most of the sadness to the brows.
      </p>

      <h2 id="results">What changed, and what did not</h2>
      <p>
        We ran the same 68.9-second recording through three versions and measured the lip gap in every frame. That gave
        1,211 frame-to-frame steps during speech for each version. Version 13 is the earlier baseline.
      </p>
      <table className="spec lip-table">
        <thead><tr><th scope="col">Change per frame</th><th scope="col">13</th><th scope="col">14</th><th scope="col">15</th></tr></thead>
        <tbody>{rows.map(([name, ...values]) => <tr key={name}><th scope="row">{name}</th>{values.map((value, i) => <td key={i}>{value}</td>)}</tr>)}</tbody>
      </table>
      <p>
        The worst jump got smaller. The typical movement barely changed. The threshold matters too: above five pixels
        version 15 has no steps at all, but above four it has eight, one more than the baseline.
      </p>
      <p>
        We also checked that we had not simply made the mouth move less. In the 164 frames where the lips should touch,
        the gap stayed below one pixel in every version.
      </p>

      <h2 id="switch">One voice, two portraits</h2>
      <p>
        Speech, gaze, expression and head movement share one timeline, separate from the picture. That is what the end of
        the film shows. Halfway through a sentence we switch from one portrait, Ada, to another, Elena. The voice keeps
        its place and the new face picks up the sentence. Both portraits were prepared in advance.
      </p>

      <h2 id="limits">What we do not claim</h2>
      <ul>
        <li><strong>Not that it looks more natural.</strong> We measured the distance between two estimated points. We have not asked viewers.</li>
        <li><strong>Not that it works everywhere.</strong> This was an investigation of something that went wrong, not an experiment planned in advance. We tuned and measured on the same recording, with one portrait. That recording is in another language; the English film is a separate performance.</li>
        <li><strong>Not that it runs live.</strong> In the version 15 run, 100 of 4,135 frames took 41 milliseconds or longer to render, before any other work a live conversation needs.</li>
      </ul>
      <p>
        The next test would hide the version numbers, use new lines and other speakers, and ask people two questions:
        where did the movement feel abrupt, and what emotion did you read? A smoother mouth would be a poor trade if the
        sadness disappeared with it.
      </p>

      <h2 id="made">How it was made</h2>
      <p>
        Our work was in deciding how the controls share the face and in checking the rendered images. We trained no
        models. We used these existing ones:
      </p>
      <ul>
        <li><a href="https://huggingface.co/KlingTeam/LivePortrait" rel="noopener">LivePortrait</a> to animate the portraits.</li>
        <li><a href="https://huggingface.co/Supertone/supertonic-3" rel="noopener">Supertonic 3</a> for the voice, one of its built-in synthetic voices. No real voice was recorded or cloned by us.</li>
        <li><a href="https://github.com/interviewflowai/talking-avatar" rel="noopener">Talking Avatar</a> and <a href="https://huggingface.co/3DAIGC/LAM_audio2exp" rel="noopener">LAM Audio2Expression</a>, through an <a href="https://huggingface.co/myned-ai/wav2arkit_cpu" rel="noopener">ONNX conversion</a>, for speech shapes and facial cues.</li>
        <li><a href="https://huggingface.co/google/gnm-v4" rel="noopener">GNM Head</a> for how facial movements combine, and <a href="https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker" rel="noopener">MediaPipe Face Landmarker</a> for the measurements.</li>
      </ul>
      <p>
        The two faces were generated with an OpenAI image model from written descriptions of fictional people. We used AI
        tools to help write, analyse and produce this study, and we take responsibility for what it says.
      </p>

      <h2 id="data">Check the numbers</h2>
      <p>
        <a href={`${base}/research/buddy-15-data.zip`} download>Download the data</a> (ZIP, 1 MB): all 12,405 frame
        measurements, the results by version, the method and a short script that recalculates the results.
      </p>
      <p>
        Radovar is the software company behind{" "}
        <Link href="/codevalanche/" data-analytics-action="anchor" data-analytics-target="codevalanche" data-analytics-placement="resources">Codevalanche</Link>, a desktop
        app for coding with AI agents. More research: <Link href="/research/" data-analytics-action="anchor" data-analytics-placement="resources">all articles</Link>. Questions about this work:{" "}
        <a href="mailto:info@radovar.com" data-analytics-action="contact" data-analytics-contact="info" data-analytics-placement="inline">info@radovar.com</a>.
      </p>
    </DocPage>
  );
}
