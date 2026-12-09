import { useState } from "react";
import { FILMS, PHOTOS } from "../../shared/siteData.js";
import VideoLightbox from "./VideoLightbox.jsx";
import { thumb } from "./Work.jsx";
import { Link, contactLink } from "../router.jsx";
import Icon from "./Icon.jsx";
import { SERVICE_LINKS } from "./Header.jsx";

const ICONS = SERVICE_LINKS;

const latest = (cat) => FILMS.find((f) => f.cat === cat);

// Collage of real stills from the latest work. The play button opens the newest video.
function ReelStack({ onPlay }) {
  const music = latest("Music Video");
  const live = latest("Concert");
  const frames = [
    { cls: "rs-music", label: "Music video", img: music && thumb(music.id), film: music },
    { cls: "rs-live", label: "Live show", img: live ? thumb(live.id) : PHOTOS.live?.[0]?.sm, film: live },
    { cls: "rs-wedding", label: "Studio", img: PHOTOS.studio?.[0]?.sm },
    { cls: "rs-events", label: "Portrait", img: PHOTOS.portraits?.[0]?.sm },
  ].filter((f) => f.img);
  return (
    <div className="reel-stack">
      {frames.map((f) => (
        <button key={f.cls} className={`rs-frame rs-photo ${f.cls}`} onClick={() => (f.film ? onPlay(f.film) : null)} tabIndex={f.film ? 0 : -1} aria-label={f.film ? `Play ${f.film.artist}, ${f.film.song}` : f.label}>
          <img src={f.img} alt="" />
          <span className="rs-label">{f.label}</span>
        </button>
      ))}
      <button className="rs-play" onClick={() => onPlay(FILMS[0])} aria-label="Play latest video"><Icon name="play" /><small>Latest work</small></button>
    </div>
  );
}

export default function HomeHero() {
  const [hasPhoto, setHasPhoto] = useState(true);
  const [playing, setPlaying] = useState(null);
  return (
    <section className="home-hero">
      <div className="hh-bg" aria-hidden="true">
        <span className="hh-haze" />
        {hasPhoto && <img className="hh-photo" src="/images/hero.jpg" alt="" onError={() => setHasPhoto(false)} />}
        <span className="hh-fade" />
      </div>
      <span className="hh-bracket top" aria-hidden="true" /><span className="hh-bracket bottom" aria-hidden="true" />

      <div className="wrap hh-inner">
        <ReelStack onPlay={setPlaying} />
        <div className="hh-kicker"><span className="red-line" />VIDEO PRODUCTION <span className="sep">/</span> ALBERTA &amp; CANADA</div>
        <h1 className="hh-title">Bring Your<br />Story to Screen<span className="red-dot">.</span></h1>
        <p className="hh-lead">
          Cinematic music videos, live shows, events and weddings. Based in Alberta, filming across
          Canada.
        </p>
        <div className="hh-actions">
          <Link className="btn btn-red" to="/contact"><Icon name="play" />Start your project</Link>
          <button className="btn btn-outline" onClick={() => setPlaying(FILMS[0])}><Icon name="play" />Watch latest work</button>
        </div>
        <div className="hh-icons">
          {ICONS.map((s) => (
            <Link key={s.label} to={s.path} className="hh-icon">
              <Icon name={s.icon} />
              <span>{s.label}</span>
            </Link>
          ))}
        </div>
      </div>
      <div className="hh-caption" aria-hidden="true">FILM <span>/</span> PHOTOGRAPHY <span>/</span> SOUND <i className="red-line" /></div>
      <VideoLightbox film={playing} onClose={() => setPlaying(null)} />
    </section>
  );
}
