import Viewer from "../print/Viewer";
import { BRAND, BRAND_LOGO, TRUST } from "../landing/content";
import { FLYER } from "./content";
import "./flyer.css";

/* The one-page A4 flyer, drawn like the LinkedIn carousels: a brand-green
   top with rays and Evo, a chunky white card with the four parts of an
   exam, then Evo, the facts and the offer. See DESIGN.md §8 for the print rules.

   Two themes: light for paper, dark for screens (email, chat, a
   projector). On screen it follows the site's theme; Save as PDF asks
   which to save.

   It is shown in the shared print viewer (src/print/Viewer.jsx), which
   saves through the browser's own print to PDF: the text stays text and
   the links work. */
const DOC_TITLE = { light: FLYER.title, dark: FLYER.titleDark };

export default function Flyer() {
  const site = `https://${BRAND.domain}`;

  return (
    <Viewer title="Flyer" docTitle={DOC_TITLE}>
      {(dark) => (
        <article className={`fl-sheet${dark ? " fl-sheet--dark" : ""}`}>
          <section className="fl-top">
            <header className="fl-mast">
              <span className="fl-brand">
                <img src={BRAND_LOGO.markDark} alt="" />
                {BRAND.name}
              </span>
              <a className="fl-tag" href={site}>{BRAND.domain}</a>
            </header>

            <div className="fl-hero">
              <h1 className="fl-h1">
                {FLYER.headline.map((line) => <span key={line}>{line}</span>)}
              </h1>
              <img className="fl-evo" src="/evo/evo-on-green.svg" alt="Evo" />
            </div>
            <p className="fl-sub">{FLYER.sub}</p>

            <div className="fl-card">
              <h2 className="fl-label">{FLYER.stepsLabel}</h2>
              <ol>
                {FLYER.steps.map((x) => (
                  <li key={x.n}>
                    <b>{x.n}</b>
                    <h3>{x.title}</h3>
                    <p>{x.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="fl-mid">
            <div className="fl-evoline">
              <img src="/evo/evo.svg" alt="" />
              <div>
                <h2 className="fl-h2">{FLYER.evo.title}</h2>
                <p>{FLYER.evo.body}</p>
              </div>
            </div>

            <p className="fl-also">
              {FLYER.also.map((x) => <span key={x}>{x}</span>)}
            </p>

            <div className="fl-figs">
              <span className="fl-org">
                {FLYER.inUse}
                <img src={TRUST.logo} alt={TRUST.org} />
              </span>
              {TRUST.figures.map((f) => (
                <span className="fl-fig" key={f.l}>
                  <b>{f.n}</b>
                  {f.l.toLowerCase()}
                </span>
              ))}
            </div>
            <p className="fl-hosting">{FLYER.hosting}</p>
          </section>

          <footer className="fl-cta">
            <div>
              <span className="fl-label">{FLYER.cta.kicker}</span>
              <p>{FLYER.cta.text}</p>
              <div className="fl-contact">
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                <a href={site}>{BRAND.domain}</a>
              </div>
            </div>
            <a className="fl-qr" href={site}><img src={FLYER.qr} alt={`QR code for ${BRAND.domain}`} /></a>
          </footer>
        </article>
      )}
    </Viewer>
  );
}
