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

type Video = {
  id: string;
  name: string;
  uploadDate: string;
  dateLabel: string;
  duration: string;
  durationLabel: string;
  role: string;
  publisher: "dd" | "daily";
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
  },
];

/** Midnight IST on the calendar upload date (Schema.org datetime with timezone). */
function uploadDateIso(date: string): string {
  return `${date}T00:00:00+05:30`;
}

function youtubeThumbnail(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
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
  },
  {
    id: "mh2seWrZQIg",
    name: "Loksabha Election 2024 से पहले  PM Modi का प्लान MP | Daily Debate | Daily Debtae",
    uploadDate: "2023-09-26",
    dateLabel: "26 September 2023",
    duration: "PT36M46S",
    durationLabel: "36 min 46 sec",
    role: "Guest",
    publisher: "daily",
  },
];

function videoObject(video: Video) {
  return {
    "@type": "VideoObject",
    name: video.name,
    description: videoDescription(video),
    thumbnailUrl: youtubeThumbnail(video.id),
    uploadDate: uploadDateIso(video.uploadDate),
    duration: video.duration,
    embedUrl: `https://www.youtube.com/embed/${video.id}`,
    ...(video.publisher === "dd"
      ? { publisher: DD_PUBLISHER, actor: { "@id": PERSON_ID } }
      : { publisher: DAILY_LINE_PUBLISHER, contributor: { "@id": PERSON_ID } }),
  };
}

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

const items = [pressArticle, ...DD_VIDEOS.map(videoObject), ...DAILY_LINE_VIDEOS.map(videoObject)];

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

function VideoList({ videos }: { videos: Video[] }) {
  return (
    <ul className="space-y-6">
      {videos.map((video) => (
        <li key={video.id}>
          <a
            href={`https://www.youtube.com/watch?v=${video.id}`}
            className="text-fg underline-offset-4 hover:underline"
            rel="noopener noreferrer"
            target="_blank"
          >
            {video.name}
          </a>
          <p className="mt-1 text-sm text-muted">
            {video.dateLabel} · {video.durationLabel} · {video.role}
          </p>
        </li>
      ))}
    </ul>
  );
}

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
        <div className="relative z-10 mx-auto max-w-3xl space-y-8 px-6 py-16 text-sm leading-relaxed text-muted sm:text-base md:px-12 md:py-24">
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

          <div>
            <h2 className="type-section text-fg">Public broadcaster: Doordarshan Madhya Pradesh</h2>
            <p className="mt-4">4 episodes, 2022</p>
            <div className="mt-4">
              <VideoList videos={DD_VIDEOS} />
            </div>
          </div>

          <div>
            <h2 className="type-section text-fg">Daily Line debates (guest, 2023)</h2>
            <div className="mt-4">
              <VideoList videos={DAILY_LINE_VIDEOS} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
