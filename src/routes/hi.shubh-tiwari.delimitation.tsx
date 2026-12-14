import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/layout/page-hero";
import { DELIMITATION_HUB_COPY } from "@/lib/content/delimitation/hub-copy";
import { absoluteUrl, alternateLinksBilingual } from "@/lib/seo";

const TITLE = "शुभ तिवारी: परिसीमन विशेषज्ञ और चुनाव रणनीतिकार";
const DESCRIPTION =
  "शुभ तिवारी (Barnstorm Co-operations) का परिसीमन विश्लेषण: 50% बढ़ोतरी बनाम आबादी का फ़ॉर्मूला, कानून, राज्यवार सीटें। बात करें।";
const PATH = "/hi/shubh-tiwari/delimitation";
const EN_PATH = "/shubh-tiwari/delimitation";

export const Route = createFileRoute("/hi/shubh-tiwari/delimitation")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex,nofollow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: absoluteUrl(PATH) },
      { property: "og:locale", content: "hi_IN" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl(PATH) }, ...alternateLinksBilingual(EN_PATH, PATH)],
  }),
  component: D20Hi,
});

const PROSE = "max-w-3xl text-sm leading-relaxed text-muted sm:text-base [&_a]:text-fg [&_a]:underline-offset-4 hover:[&_a]:underline";

function D20Hi() {
  return (
    <main>
      <PageHero
        kicker="शुभ तिवारी"
        title="शुभ तिवारी: परिसीमन विशेषज्ञ और चुनाव रणनीतिकार"
        lede="Election Strategist & Data Analyst, संस्थापक, Barnstorm Co-operations · अंतिम अपडेट: 14 दिसंबर 2026, IST"
      />
      <section className="border-b border-border">
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-16">
          <blockquote className={`${PROSE} border-l-2 border-accent pl-4 font-medium text-fg`}>
            शुभ तिवारी भोपाल के चुनाव रणनीतिकार और डेटा विश्लेषक हैं और Barnstorm Co-operations के संस्थापक हैं। वे
            परिसीमन पर काम करते हैं: लोकसभा और विधानसभा सीटें कैसे गिनी और दोबारा खींची जाती हैं, कानून क्या अनुमति
            देता है, और अलग फ़ॉर्मूले का हर राज्य पर क्या असर होगा।
          </blockquote>
          <p className={`${PROSE} mt-6`}>
            स्थिति (14 दिसंबर 2026)। संविधान (132वां संशोधन) विधेयक, 2026 अब संविधान (एक सौ सातवां संशोधन) अधिनियम, 2026
            है और परिसीमन (द्वितीय) विधेयक, 2026 अब परिसीमन (द्वितीय) अधिनियम, 2026 है। राष्ट्रपति द्रौपदी मुर्मू ने 12
            दिसंबर 2026 को मंजूरी दी। अब परिसीमन आयोग बनना है। स्रोत: PIB, 12 दिसंबर 2026।
          </p>
          <p className={`${PROSE} mt-6`}>
            <Link to={DELIMITATION_HUB_COPY.hi.path}>परिसीमन 2026 हब</Link> ·{" "}
            <a href="https://atlas.barncops.in/delimitation/">Atlas डेटा और तरीका</a> ·{" "}
            <Link to="/contact">BarnCops से संपर्क</Link>
          </p>
          <p className={`${PROSE} mt-4 text-subtle`}>
            यह पेज अभी इंडेक्स नहीं है। पूरी प्रोफ़ाइल कॉपी Shubh के गो-लाइव अनुमोदन के बाद लाइव होगी।
          </p>
        </div>
      </section>
    </main>
  );
}