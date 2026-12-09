import { FILMS, PHOTOS, WEDDING_SERVICES } from "../../shared/siteData.js";
import PhotoGallery from "../components/PhotoGallery.jsx";
import { Link } from "../router.jsx";
import { SERVICE_PAGES } from "./servicePages.js";
import Reveal from "../components/Reveal.jsx";
import HomeHero from "../components/HomeHero.jsx";
import FeaturedWork from "../components/FeaturedWork.jsx";
import PageHero from "../components/PageHero.jsx";
import { MusicHero, LiveHero, EventsHero } from "../components/ThemedHeroes.jsx";
import Services from "../components/Services.jsx";
import Work, { thumb } from "../components/Work.jsx";
import Process, { WEDDING_STEPS } from "../components/Process.jsx";
import Prices from "../components/Prices.jsx";
import Contact from "../components/Contact.jsx";
import CtaBand from "../components/CtaBand.jsx";
import WeddingHero from "../components/WeddingHero.jsx";
import Booking from "../components/Booking.jsx";
import Plan from "../components/Plan.jsx";


const filmThumb = (cat) => {
  const f = FILMS.find((x) => x.cat === cat);
  return f ? thumb(f.id) : null;
};
const HOME_TILES = [
  { to: "/music-videos", title: "Music Video", text: "Performance, story and visual-led videos that look like your sound.", size: "t-big", img: filmThumb("Music Video") },
  { to: "/live-shows", title: "Live Shows", text: "Concerts, gigs and festivals, filmed multi-angle and synced with your mix.", size: "t-wide", img: filmThumb("Concert") || PHOTOS.live?.[0]?.src },
  { to: "/events", title: "Events", text: "Launches, parties and corporate nights.", size: "t-small", img: PHOTOS.events?.[0]?.src || null },
  { to: "/weddings", title: "Weddings", text: "Soft, honest films. 2027 launch rates.", size: "t-small", img: PHOTOS.weddings?.[0]?.src || null },
];

export function HomePage() {
  return (
    <>
      <HomeHero />
      <FeaturedWork />

      <section className="section" id="what-we-film">
        <div className="wrap">
          <Reveal className="section-head center">
            <div className="eyebrow"><span className="rule" />WHAT WE FILM<span className="rule" /></div>
            <h2>What are we <em>making?</em></h2>
          </Reveal>
          <div className="bento">
            {HOME_TILES.map((t) => (
              <Link key={t.to} to={t.to} className={`bento-tile ${t.size}${t.img ? " photo" : " plain"}`} style={t.img ? { backgroundImage: `url(${t.img})` } : undefined}>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                <span className="bento-go">Explore →</span>
              </Link>
            ))}
            <Link to="/contact" className="bento-tile b-else">
              <div>
                <h3>Something else in mind?</h3>
                <p>Documentary, content for socials, a creative idea. If it needs a camera, tell us about it.</p>
              </div>
              <span className="btn">Tell us your idea</span>
            </Link>
          </div>
        </div>
      </section>

      <Process />
      <CtaBand />
    </>
  );
}

export function ServicePage({ path }) {
  const p = SERVICE_PAGES[path];
  const hasPhotos = (PHOTOS[p.photos?.key] || []).length > 0;
  const Hero = { music: MusicHero, live: LiveHero, events: EventsHero }[p.theme];
  return (
    <>
      <Hero {...p} />
      {(FILMS.some((f) => f.cat === p.cat) || !hasPhotos) && (
        <Work cat={p.cat} tint="tint-sage" title="Recent" em="work" reelName={`${p.eyebrow.toLowerCase()} reel`} service={p.service} />
      )}
      {hasPhotos && p.photos.first && <PhotoGallery photos={PHOTOS[p.photos.key]} title={p.photos.title} em={p.photos.em} lead={p.photos.lead} />}
      {p.kinds && <Services items={p.kinds} eyebrow={p.eyebrow} title={p.kindsTitle} em={p.kindsEm} />}
      {hasPhotos && !p.photos.first && <PhotoGallery photos={PHOTOS[p.photos.key]} title={p.photos.title} em={p.photos.em} lead={p.photos.lead} showPrice={!p.morePhotos} />}
      {p.morePhotos && PHOTOS[p.morePhotos.key]?.length > 0 && (
        <PhotoGallery photos={PHOTOS[p.morePhotos.key]} id={p.morePhotos.key} title={p.morePhotos.title} em={p.morePhotos.em} lead={p.morePhotos.lead} />
      )}
      <Process />
      <Prices ids={[p.priceId]} title="Pricing" em="" lead="Starting price below. We confirm the final quote after a quick chat." />
      <CtaBand service={p.service} />
    </>
  );
}

export function WeddingsPage({ onPrefill }) {
  return (
    <>
      <WeddingHero />
      <Booking />
      <Services
        items={WEDDING_SERVICES}
        title="Everything your day"
        em="deserves"
        lead="From the first look to the last dance: wedding films made with care, colour and a lot of heart."
      />
      <Plan onPrefill={onPrefill} />
      {PHOTOS.weddings?.length > 0 && (
        <PhotoGallery photos={PHOTOS.weddings} id="photos" title="Wedding" em="moments" lead="Photos from weddings we have filmed and photographed." />
      )}
      <Work cat="Wedding Film" title="Stories we've" em="filmed" reelName="wedding reel" service="Wedding Film" />
      <Process steps={WEDDING_STEPS} />
      <Prices
        ids={["wedding-films", "addons"]}
        lead="Starting rates. Every wedding is a little different, so every project is quoted to fit."
      />
      <CtaBand title="Tell us about" em="your day." service="Wedding Film" button="Check your date" />
    </>
  );
}

export function PricesPage() {
  return (
    <>
      <PageHero eyebrow="PRICES" title="Clear, honest" em="pricing." visual={false}
        lead="Music videos from C$250, live shows C$250 for up to 5 songs or C$500 for 6 to 10, events C$200/hour, photography C$150/hour, and wedding films from C$400 at 2027 launch rates." />
      <Prices title="All" em="services" lead="" tint="" />
      <CtaBand />
    </>
  );
}

export function ContactPage({ prefill }) {
  return (
    <>
      <PageHero eyebrow="ABOUT & CONTACT" title="Let's make it" em="happen." visual={false} small
        lead="A small, hands-on studio based in Alberta, filming across Canada. Tell us the idea and the date and we'll reply personally, usually within a day or two." />
      <Contact prefill={prefill} about />
    </>
  );
}
