import { ArrowDown, ArrowRight, Leaf, PackageCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const benefits = [
  { icon: Sparkles, title: "Considered things", text: "Useful, beautiful, and made to be part of your everyday." },
  { icon: Leaf, title: "A lighter footprint", text: "We choose better materials and thoughtful makers whenever we can." },
  { icon: PackageCheck, title: "A little extra care", text: "Every order is packed with care and sent on its way with love." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> THE EVERYDAY EDIT — NO. 01</p>
          <h1>Make room<br />for <em>good things.</em></h1>
          <p className="hero-description">
            Objects for the way you live. Thoughtfully picked, easy to love, and ready for wherever your day takes you.
          </p>
          <Link className="button button-dark" to="/products">Shop the collection <ArrowRight size={17} /></Link>
          <div className="hero-note"><ArrowDown size={15} /> A FEW OF OUR FAVORITE THINGS</div>
        </div>
        <div className="hero-art" aria-label="A curated collection of everyday goods">
          <div className="hero-art-shape shape-one" />
          <div className="hero-art-shape shape-two" />
          <div className="hero-art-circle" />
          <div className="hero-art-caption"><span>THE OBJECTS<br />WE KEEP CLOSE</span><span>01 / 04</span></div>
          <div className="hero-sticker">GOOD<br />THINGS<br /><span>INSIDE</span></div>
        </div>
        <div className="hero-index"><span>01</span> — 04</div>
      </section>

      <section className="intro-strip">
        <span className="eyebrow">A THOUGHTFUL LITTLE SHOP</span>
        <p>Everyday essentials, <em>extraordinary</em> details.</p>
        <Link to="/products" aria-label="Browse all products"><ArrowRight size={19} /></Link>
      </section>

      <section className="benefits-section">
        <div className="section-heading">
          <p className="eyebrow">THE EVERYDAY PROMISE</p>
          <h2>Small things.<br /><em>Better days.</em></h2>
        </div>
        <div className="benefit-list">
          {benefits.map(({ icon: Icon, title, text }, index) => (
            <article className="benefit-item" key={title}>
              <span className="benefit-number">0{index + 1}</span>
              <span className="benefit-icon"><Icon size={20} strokeWidth={1.5} /></span>
              <div><h3>{title}</h3><p>{text}</p></div>
              <ArrowRight className="benefit-arrow" size={17} />
            </article>
          ))}
        </div>
      </section>

      <section className="home-cta">
        <p className="eyebrow">YOUR NEXT FAVORITE THING IS HERE</p>
        <h2>Go on, take a look.</h2>
        <Link className="button button-light" to="/products">Explore all the good stuff <ArrowRight size={17} /></Link>
      </section>
    </>
  );
}
