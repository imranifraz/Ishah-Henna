import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { MessageCircle, ArrowLeft } from "lucide-react";
import { waLink } from "./content.js";
import "./story.css";

const ease = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: i * 0.1, ease },
  }),
};

function Reveal({ children, i = 0, className = "", as = "div" }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={reduce ? undefined : fadeUp}
      custom={i}
      initial={reduce ? false : "hidden"}
      whileInView={reduce ? undefined : "show"}
      viewport={{ once: true, margin: "-8% 0px" }}
    >
      {children}
    </Tag>
  );
}

// Full-resolution photos (exported at 2000px on the long edge).
const img = (name) => `/images/hq/${name}.jpg`;
const HERO = img("hands-beach");
const VOICE = img("hands-group");
// One scene per chapter, in chapter order.
const SCENES = [
  img("hands-beach-2"), // the humble beginning
  img("arm-floral"), // getting every detail right
  img("palm-heart"), // awareness: how a natural stain develops
  img("hands-circle"), // trust, cone by cone
  img("hands-teal"), // not only for Ramadan
  img("hands-sky"), // her own hands
];

// Highlights the founder's name inside story text.
const NAME_RE = /(Rubina Tasleem|روبینہ تسلیم|Rubina|روبینہ)/g;
function withName(text) {
  return text.split(NAME_RE).map((part, i) => {
    if (part === "Rubina Tasleem" || part === "روبینہ تسلیم") {
      return (
        <mark className="cin-name" key={i}>
          {part}
        </mark>
      );
    }
    if (part === "Rubina" || part === "روبینہ") {
      return (
        <strong className="cin-first" key={i}>
          {part}
        </strong>
      );
    }
    return part;
  });
}

// A photo frame with a chamfered cut and HUD corner brackets.
function Frame({ className = "", children }) {
  return (
    <figure className={`cin-frame ${className}`}>
      <div className="cin-frame__img">{children}</div>
      <i className="cin-frame__c cin-frame__c--tl" aria-hidden="true" />
      <i className="cin-frame__c cin-frame__c--tr" aria-hidden="true" />
      <i className="cin-frame__c cin-frame__c--bl" aria-hidden="true" />
      <i className="cin-frame__c cin-frame__c--br" aria-hidden="true" />
    </figure>
  );
}

function Hero({ s }) {
  const words = s.title.split(" ");
  return (
    <header className="cin-hero">
      <div className="cin-hero__bg" aria-hidden="true" style={{ backgroundImage: `url(${HERO})` }} />
      <div className="cin-hero__veil" aria-hidden="true" />
      <div className="cin-gridlines" aria-hidden="true" />
      <div className="cin-grain" aria-hidden="true" />
      <div className="cin-hero__inner">
        <div className="cin-hero__copy">
          <ul className="cin-tags cin-rise" style={{ "--i": 0 }}>
            {s.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <p className="cin-eyebrow cin-rise" style={{ "--i": 1 }}>{s.eyebrow}</p>
          <h1 className="cin-title" aria-label={s.title}>
            {words.map((w, i) => (
              <span className="cin-title__w" key={i} aria-hidden="true">
                <span style={{ "--i": 2 + i }}>{w}</span>
              </span>
            ))}
          </h1>
          <p className="cin-kicker cin-rise" style={{ "--i": 5 }}>{s.kicker}</p>
          <p className="cin-lead cin-rise" style={{ "--i": 6 }}>{withName(s.lead)}</p>
          <p className="cin-byline cin-rise" style={{ "--i": 7 }}>{withName(s.byline)}</p>
        </div>
        <Frame className="cin-hero__frame">
          <img src={HERO} alt="" fetchPriority="high" decoding="async" />
        </Frame>
      </div>
      <div className="cin-scroll" aria-hidden="true">
        <span>{s.scroll}</span>
        <i />
      </div>
    </header>
  );
}

// Seconds between one timeline point lighting up and the next.
const STEP = 1.6;
// Bar length for each milestone (10 → 150 → ~450 cones, scaled to 500).
const MILE_SCALE = [0.04, 0.32, 0.92];

// Counts "10", "150" or a range like "400–500" up from zero and stops on the final value.
function CountUp({ value, start, delay, reduce }) {
  const parts = String(value).split(/(\d+)/);
  const targets = parts.filter((p) => /^\d+$/.test(p)).map(Number);
  const [live, setLive] = useState(targets);
  useEffect(() => {
    if (reduce) return;
    setLive(targets.map(() => 0));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!start || reduce) return;
    const controls = animate(0, 1, {
      duration: 1.8,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (p) => setLive(targets.map((t) => Math.round(t * p))),
      onComplete: () => setLive(targets),
    });
    return () => controls.stop();
  }, [start, delay, reduce]); // eslint-disable-line react-hooks/exhaustive-deps
  let n = -1;
  const text = parts.map((p) => (/^\d+$/.test(p) ? live[++n] : p)).join("");
  return (
    <strong className="count">
      <span className="count__ghost" aria-hidden="true">{value}</span>
      <span className="count__live" aria-hidden="true">{text}</span>
      <span className="sr-only">{value}</span>
    </strong>
  );
}

function Growth({ s }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [armed, setArmed] = useState(false);
  useEffect(() => setArmed(true), []);
  const last = s.milestones.length - 1;
  return (
    <section className="story__growth" aria-label={s.kicker}>
      <div className="wrap">
        <p className="story__metric">{s.metric}</p>
        <ol
          ref={ref}
          className={`story__miles${armed && !reduce ? " is-armed" : ""}${inView ? " is-live" : ""}`}
        >
          {s.milestones.map((m, i) => {
            const d = i * STEP;
            return (
              <li key={m.l} className="story__mile" style={{ "--d": `${d}s` }}>
                <span className="story__node" aria-hidden="true" />
                {i < last && <i className="story__seg" aria-hidden="true" />}
                <CountUp value={m.n} start={inView} delay={d + 0.15} reduce={reduce} />
                <span className="story__label">{m.l}</span>
                <div className="story__bar" aria-hidden="true">
                  <i style={{ width: `${MILE_SCALE[i] * 100}%` }} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

// Sticky "scenes": the stage stays on screen while the photo and the chapter change as you scroll.
function Scenes({ s }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const n = s.chapters.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.max(0, Math.min(n - 1, Math.floor(v * n * 0.9999)));
    setActive((prev) => (prev === i ? prev : i));
  });
  const c = s.chapters[active];
  const pad = (k) => String(k).padStart(2, "0");
  return (
    <section className="cin-scenes" ref={ref} style={{ height: `${n * 85 + 15}svh` }}>
      {/* Full text for screen readers and search engines (the stage below shows one chapter at a time). */}
      <ol className="sr-only">
        {s.chapters.map((ch) => (
          <li key={ch.t}>
            <h2>{ch.t}</h2>
            <p>{ch.d}</p>
          </li>
        ))}
      </ol>
      <div className="cin-stage" aria-hidden="true">
        {SCENES.map((src, i) => (
          <div
            key={src}
            className={`cin-stage__bg${i === active ? " is-on" : ""}`}
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
        <div className="cin-stage__veil" />
        <div className="cin-gridlines" />
        <div className="cin-grain" />
        <div className="cin-stage__inner">
          <aside className="cin-rail">
            <p className="cin-rail__count">
              <b>{pad(active + 1)}</b>
              <span> / {pad(n)}</span>
            </p>
            <ul className="cin-rail__ticks">
              {s.chapters.map((ch, i) => (
                <li key={ch.t} className={i === active ? "is-on" : i < active ? "is-past" : ""} />
              ))}
            </ul>
          </aside>
          <div className="cin-copy">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={active}
                className="cin-card"
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0.01 : 0.35, ease }}
              >
                <p className="cin-card__idx">{pad(active + 1)}</p>
                <h2>{c.t}</h2>
                <p className="cin-card__text">{withName(c.d)}</p>
                {c.occasions && (
                  <ul className="cin-chips">
                    {s.occasions.map((name) => (
                      <li key={name}>{name}</li>
                    ))}
                  </ul>
                )}
              </motion.article>
            </AnimatePresence>
          </div>
          <Frame className="cin-stage__frame">
            {SCENES.map((src, i) => (
              <img key={src} src={src} alt="" className={i === active ? "is-on" : ""} decoding="async" />
            ))}
            <span className="cin-frame__hud">
              <i className="cin-rec" /> {pad(active + 1)} / {pad(n)}
            </span>
          </Frame>
        </div>
      </div>
    </section>
  );
}

function Voice({ s }) {
  return (
    <section className="cin-voice">
      <div className="cin-voice__bg" aria-hidden="true" style={{ backgroundImage: `url(${VOICE})` }} />
      <div className="cin-voice__veil" aria-hidden="true" />
      <div className="cin-grain" aria-hidden="true" />
      <div className="wrap cin-voice__inner">
        <Reveal as="figure" className="cin-voice__card">
          <span className="cin-voice__mark" aria-hidden="true">“</span>
          <blockquote>{s.voice.text}</blockquote>
          <figcaption>
            <strong>{s.voice.name}</strong>
            <span>{s.voice.role}</span>
          </figcaption>
        </Reveal>
      </div>
    </section>
  );
}

function Finale({ s, t, base }) {
  return (
    <section className="cin-finale">
      <div className="cin-finale__glow" aria-hidden="true" />
      <div className="cin-grain" aria-hidden="true" />
      <div className="wrap">
        <Reveal as="p" className="cin-finale__note">{s.reminder}</Reveal>
        <Reveal as="h2" i={1}>{s.close}</Reveal>
        <Reveal i={2} className="cin-finale__actions">
          <a className="btn btn--wa" href={waLink(t.msgGeneral)} target="_blank" rel="noreferrer">
            <MessageCircle size={18} /> {t.cta}
          </a>
          <a className="btn btn--ghost" href={base ? `${base}/` : "/"}>
            <ArrowLeft size={16} className="cin-back" /> {s.back}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export default function Story({ t }) {
  const s = t.ourStory;
  return (
    <article className="story cin">
      <Hero s={s} />
      <Growth s={s} />
      <Scenes s={s} />
      <Voice s={s} />
      <Finale s={s} t={t} base={t.dir === "rtl" ? "/ur" : ""} />
    </article>
  );
}
