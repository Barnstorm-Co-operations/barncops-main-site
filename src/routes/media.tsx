import { Link, createFileRoute } from "@tanstack/react-router";
import { PERSON_ID, alternateLinks, breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";

const SITE = "https://www.barncops.in";
const PAGE_URL = SITE + "/media";
const TITLE = "Media & Appearances | Shubh Tiwari, Barnstorm";
const DESCRIPTION =
  "Press and broadcast appearances of Shubh Tiwari, election strategist and data analyst and Founder & Director of Barnstorm Co-operations: Dainik Bhaskar, Doordarshan Madhya Pradesh and Daily Line.";

const BHASKAR_URL =
  "https://www.bhaskar.com/local/mp/news/election-companies-are-deciding-the-statements-speeches-and-activities-of-the-leaders-131731298.html";

const DD_PUBLISHER = {
  "@type": "Organization",
  name: "Doordarshan Madhya Pradesh",
  alternateName: "दूरदर्शन मध्य प्रदेश",
  url: "https://www.youtube.com/@DDMadhyaPradesh",
};

const DAILY_LINE_PUBLISHER = {
  "@type": "Organization",
  name: "Daily Line",
  url: "https://www.youtube.com/@DailyLineLive",
};

type Segment = { start: number; end: number; label: string };

type Video = {
  id: string;
  name: string;
  uploadDate: string;
  dateLabel: string;
  duration: string;
  durationLabel: string;
  role: string;
  publisher: "dd" | "daily";
  thumbnailSlug: string;
  segments?: Segment[];
  iframeTitle: string;
};

/** Slugs with a 1280×720 JPG in public/images/media/ (add slug when a new file ships). */
const LIVE_CUSTOM_THUMBNAILS = new Set<string>([
  "ddmp-jan-sarokar-2022",
  "ddmp-namaskar-mp-vidhik-sahayata-2022",
  "ddmp-namaskar-mp-paryavaran-2022",
  "ddmp-namaskar-mp-4-july-2022",
]);

const SEGMENTS_BY_ID: Record<string, Segment[]> = {
  "5tnBJxqOPVc": [
    { start: 0, end: 290, label: "0:00–4:50" },
    { start: 1172, end: 1623, label: "19:32–27:03" },
    { start: 1957, end: 2025, label: "32:37–33:45" },
    { start: 2235, end: 2330, label: "37:15–38:50" },
  ],
  SsndLPKVebk: [
    { start: 460, end: 754, label: "7:40–12:34" },
    { start: 1100, end: 1172, label: "18:20–19:32" },
    { start: 2228, end: 2510, label: "37:08–41:50" },
    { start: 2600, end: 2632, label: "43:20–43:52" },
  ],
  "5LZm934v1Mw": [
    { start: 389, end: 734, label: "6:29–12:14" },
    { start: 1239, end: 1368, label: "20:39–22:48" },
    { start: 1515, end: 1616, label: "25:15–26:56" },
    { start: 1963, end: 2261, label: "32:43–37:41" },
    { start: 2769, end: 3215, label: "46:09–53:35" },
    { start: 3465, end: 3690, label: "57:45–1:01:30" },
  ],
};

const DD_VIDEOS: Video[] = [
  {
    id: "1IuAeY0reDs",
    name: "कार्यक्रम - जन सरोकार",
    uploadDate: "2022-05-24",
    dateLabel: "24 May 2022",
    duration: "PT20M25S",
    durationLabel: "20 min 25 sec",
    role: "Anchor",
    publisher: "dd",
    thumbnailSlug: "ddmp-jan-sarokar-2022",
    iframeTitle: "Shubh Tiwari on Doordarshan Madhya Pradesh — Jan Sarokar",
  },
  {
    id: "Vt-TmNoDqE8",
    name: "नमस्कार एम.पी : विधिक सहायता और जनजागरूकता |",
    uploadDate: "2022-06-07",
    dateLabel: "7 June 2022",
    duration: "PT51M31S",
    durationLabel: "51 min 31 sec",
    role: "Co-anchor (credited as 'Shubh')",
    publisher: "dd",
    thumbnailSlug: "ddmp-namaskar-mp-vidhik-sahayata-2022",
    iframeTitle: "Shubh Tiwari on Doordarshan Madhya Pradesh — Namaskar MP (legal aid)",
  },
  {
    id: "CKCtyEGw74g",
    name: "नमस्कार एम पी : पर्यावरण और हम",
    uploadDate: "2022-06-21",
    dateLabel: "21 June 2022",
    duration: "PT56M43S",
    durationLabel: "56 min 43 sec",
    role: "Co-anchor (credited as 'Shubh')",
    publisher: "dd",
    thumbnailSlug: "ddmp-namaskar-mp-paryavaran-2022",
    iframeTitle: "Shubh Tiwari on Doordarshan Madhya Pradesh — Namaskar MP (environment)",
  },
  {
    id: "D7IuYHxtgW4",
    name: "नमस्कार एम.पी  4 जुलाई 2022",
    uploadDate: "2022-07-04",
    dateLabel: "4 July 2022",
    duration: "PT54M37S",
    durationLabel: "54 min 37 sec",
    role: "Anchor",
    publisher: "dd",
    thumbnailSlug: "ddmp-namaskar-mp-4-july-2022",
    iframeTitle: "Shubh Tiwari on Doordarshan Madhya Pradesh — Namaskar MP, 4 July 2022",
  },
];

const DAILY_LINE_VIDEOS: Video[] = [
  {
    id: "5tnBJxqOPVc",
    name: "Assembly election 2023 | मध्यप्रदेश और छत्तीसगढ़ मे किसकी बनेगी सरकार | DailyLine",
    uploadDate: "2023-11-15",
    dateLabel: "15 November 2023",
    duration: "PT39M27S",
    durationLabel: "39 min 27 sec",
    role: "Guest",
    publisher: "daily",
    thumbnailSlug: "daily-line-mp-chhattisgarh-election-2023",
    iframeTitle: "Shubh Tiwari on Daily Line — MP and Chhattisgarh election 2023",
    segments: SEGMENTS_BY_ID["5tnBJxqOPVc"],
  },
  {
    id: "SsndLPKVebk",
    name: "Madhya Pradesh और Rajasthan में CM Face पर फंसा पेंच,टेंशन में BJP-Congress? | Election 2023",
    uploadDate: "2023-10-16",
    dateLabel: "16 October 2023",
    duration: "PT44M39S",
    durationLabel: "44 min 39 sec",
    role: "Guest",
    publisher: "daily",
    thumbnailSlug: "daily-line-mp-rajasthan-cm-face-2023",
    iframeTitle: "Shubh Tiwari on Daily Line — MP and Rajasthan CM face, Election 2023",
    segments: SEGMENTS_BY_ID.SsndLPKVebk,
  },
  {
    id: "5LZm934v1Mw",
    name: "Assembly Election 2023: Madhya Pradesh-Chhattisgarh Election में किसकी सरकार ? | Daily Debate",
    uploadDate: "2023-11-17",
    dateLabel: "17 November 2023",
    duration: "PT67M28S",
    durationLabel: "67 min 28 sec",
    role: "Guest",
    publisher: "daily",
    thumbnailSlug: "daily-debate-mp-chhattisgarh-election-2023",
    iframeTitle: "Shubh Tiwari on Daily Line — MP–Chhattisgarh Daily Debate 2023",
    segments: SEGMENTS_BY_ID["5LZm934v1Mw"],
  },
  {
    id: "mh2seWrZQIg",
    name: "Loksabha Election 2024 से पहले  PM Modi का प्लान MP | Daily Debate",
    uploadDate: "2023-09-26",
    dateLabel: "26 September 2023",
    duration: "PT36M46S",
    durationLabel: "36 min 46 sec",
    role: "Guest",
    publisher: "daily",
    thumbnailSlug: "daily-debate-loksabha-2024-modi-plan-mp",
    iframeTitle: "Shubh Tiwari on Daily Line — Lok Sabha 2024 and Madhya Pradesh",
  },
];

function uploadDateIso(date: string): string {
  return `${date}T00:00:00+05:30`;
}

function youtubeThumbnail(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

function thumbnailUrlForSchema(video: Video): string | string[] {
  const yt = youtubeThumbnail(video.id);
  if (LIVE_CUSTOM_THUMBNAILS.has(video.thumbnailSlug)) {
    return [`${SITE}/images/media/${video.thumbnailSlug}.jpg`, yt];
  }
  return yt;
}

function videoDescription(video: Video): string {
  if (video.publisher === "dd") {
    const role =
      video.role === "Anchor"
        ? "anchor"
        : video.role === "Co-anchor (credited as 'Shubh')"
          ? "co-anchor (credited as 'Shubh')"
          : video.role.toLowerCase();
    return `Episode of ${video.name} on Doordarshan Madhya Pradesh in which Shubh Tiwari appeared as ${role}.`;
  }
  return `Daily Line episode in which Shubh Tiwari appeared as a guest: ${video.name}.`;
}

function clipSchema(segments: Segment[], videoId: string) {
  return segments.map((seg, index) => ({
    "@type": "Clip",
    name: `Shubh Tiwari segment ${index + 1} (${seg.label})`,
    startOffset: seg.start,
    endOffset: seg.end,
    url: `https://www.youtube.com/watch?v=${videoId}&t=${seg.start}s`,
  }));
}

function videoObject(video: Video) {
  const base = {
    "@type": "VideoObject",
    name: video.name,
    description: videoDescription(video),
    thumbnailUrl: thumbnailUrlForSchema(video),
    uploadDate: uploadDateIso(video.uploadDate),
    duration: video.duration,
    embedUrl: `https://www.youtube.com/embed/${video.id}`,
    ...(video.publisher === "dd"
      ? { publisher: DD_PUBLISHER, actor: { "@id": PERSON_ID } }
      : { publisher: DAILY_LINE_PUBLISHER, contributor: { "@id": PERSON_ID } }),
  };
  if (video.segments?.length) {
    return { ...base, hasPart: clipSchema(video.segments, video.id) };
  }
  return base;
}

const ALL_VIDEOS = [...DD_VIDEOS, ...DAILY_LINE_VIDEOS];

const pressArticle = {
  "@type": "NewsArticle",
  headline:
    "कंसल्टेंट कंपनियां सुधार रही नेताओं की इमेज: सर्वे कर बता रहीं किसे कब क्या बोलना है; शिवराज-कमलनाथ भी भांप रहे जनता का मूड",
  datePublished: "2023-08-24",
  author: { "@type": "Person", name: "योगेश पाण्डे" },
  publisher: { "@type": "Organization", name: "Dainik Bhaskar" },
  url: BHASKAR_URL,
  about: { "@id": PERSON_ID },
  mentions: { "@id": PERSON_ID },
};

const items = [pressArticle, ...ALL_VIDEOS.map(videoObject)];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": PAGE_URL + "#page",
  url: PAGE_URL,
  name: TITLE,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item,
    })),
  },
};

function embedSrc(video: Video): string {
  const base = `https://www.youtube-nocookie.com/embed/${video.id}`;
  if (video.segments?.length) {
    const first = video.segments[0];
    return `${base}?start=${first.start}&end=${first.end}&rel=0`;
  }
  return `${base}?rel=0`;
}

function initialIframeTitle(video: Video): string {
  if (video.segments?.length) {
    const first = video.segments[0];
    return `${video.iframeTitle}, part 1 (${first.label})`;
  }
  return video.iframeTitle;
}

function MediaVideoArticle({ video }: { video: Video }) {
  const watchUrl = `https://www.youtube.com/watch?v=${video.id}`;
  return (
    <article className="media-video space-y-4" data-youtube-id={video.id}>
      <h3 className="text-base font-medium text-fg sm:text-lg">{video.name}</h3>
      <p className="text-sm text-muted">
        {video.dateLabel} · {video.durationLabel} · {video.role}
      </p>

      <div className="media-player w-full overflow-hidden rounded-sm border border-border bg-black" style={{ aspectRatio: "16 / 9" }}>
        <iframe
          id={`player-${video.id}`}
          title={initialIframeTitle(video)}
          src={embedSrc(video)}
          width={1280}
          height={720}
          loading="lazy"
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>

      {video.segments && video.segments.length > 0 ? (
        <>
          <p className="text-sm text-muted">Shubh Tiwari&apos;s segments in this episode:</p>
          <ul className="media-parts flex flex-wrap gap-2">
            {video.segments.map((seg, index) => (
              <li key={seg.start}>
                <button
                  type="button"
                  data-start={String(seg.start)}
                  data-end={String(seg.end)}
                  aria-pressed={index === 0 ? "true" : "false"}
                  className="rounded-sm border border-border bg-bg px-3 py-1.5 text-sm text-fg transition-colors hover:bg-slate-800/80 aria-pressed:border-teal-400/60 aria-pressed:bg-slate-800"
                >
                  Part {index + 1} ({seg.label})
                </button>
                <a
                  className="part-fallback sr-only"
                  href={`https://www.youtube.com/watch?v=${video.id}&t=${seg.start}s`}
                >
                  {seg.label} on YouTube
                </a>
              </li>
            ))}
          </ul>
        </>
      ) : null}

      <p>
        <a href={watchUrl} className="text-fg underline-offset-4 hover:underline" rel="noopener noreferrer" target="_blank">
          Watch full episode on YouTube
        </a>
      </p>
    </article>
  );
}

export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index,follow" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Barnstorm Co-operations" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: PAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }, ...alternateLinks(PAGE_URL)],
    scripts: [jsonLdScript(jsonLd), jsonLdScript(breadcrumbJsonLd([["Media & Appearances", "/media"]]))],
  }),
  component: MediaPage,
});

function MediaPage() {
  return (
    <main>
      <section className="border-b border-border">
        <div className="relative z-10 mx-auto max-w-3xl px-6 py-16 md:px-12 md:py-24">
          <p className="text-sm text-muted">
            <Link to="/shubh-tiwari" className="text-fg underline-offset-4 hover:underline">
              Shubh Tiwari
            </Link>
            {" · Founder & Director, Barnstorm Co-operations"}
          </p>
          <h1 className="type-section mt-4 text-fg">Media &amp; Appearances</h1>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="relative z-10 mx-auto max-w-3xl space-y-12 px-6 py-16 text-sm leading-relaxed text-muted sm:text-base md:px-12 md:py-24">
          <div>
            <h2 className="type-section text-fg">Press: Dainik Bhaskar</h2>
            <p className="mt-4">24 August 2023 · योगेश पाण्डे</p>
            <p className="mt-2">
              <a
                href={BHASKAR_URL}
                className="text-fg underline-offset-4 hover:underline"
                rel="noopener noreferrer"
                target="_blank"
              >
                कंसल्टेंट कंपनियां सुधार रही नेताओं की इमेज
              </a>
            </p>
            <p className="mt-2">
              Quoted on sentiment analysis in Dainik Bhaskar&apos;s report on election-consultant firms.
            </p>
          </div>

          <div className="space-y-10">
            <h2 className="type-section text-fg">Public broadcaster: Doordarshan Madhya Pradesh</h2>
            <p className="text-muted">4 episodes, 2022</p>
            {DD_VIDEOS.map((video) => (
              <MediaVideoArticle key={video.id} video={video} />
            ))}
          </div>

          <div className="space-y-10">
            <h2 className="type-section text-fg">Daily Line debates (guest, 2023)</h2>
            {DAILY_LINE_VIDEOS.map((video) => (
              <MediaVideoArticle key={video.id} video={video} />
            ))}
          </div>
        </div>
      </section>
      <script src="/media-parts.js" defer />
    </main>
  );
}