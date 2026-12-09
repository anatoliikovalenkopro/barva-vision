import { Link, contactLink } from "../router.jsx";

// A simple band with one button. (title / em are accepted but no longer shown.)
export default function CtaBand({ service = "", button = "Get a quote" }) {
  return (
    <section className="cta-band">
      <div className="wrap cta-inner">
        <Link className="btn" to={contactLink(service)}>{button}</Link>
      </div>
    </section>
  );
}
