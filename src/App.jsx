import { useEffect, useMemo, useRef, useState, createContext, useContext } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import Lenis from "lenis";
import {
  MessageCircle,
  Phone,
  MapPin,
  Leaf,
  Droplets,
  Clock,
  Truck,
  Ban,
  X,
  ArrowDown,
  Check,
  Star,
  Info,
  Globe,
} from "lucide-react";
import {
  content,
  LANGS,
  heroPhotos,
  galleryPhotos,
  reviews,
  REVIEWS_API,
  RATING,
  REEL_CODES,
  REELS_FEED_URL,
  GOOGLE_MAPS_URL,
  MAP_EMBED,
  ADDRESS,
  waLink,
  PHONE_DISPLAY,
  PHONE_TEL,
  INSTAGRAM,
  YOUTUBE,
  FACEBOOK,
} from "./content.js";
import { Sprig, Jali, Mandala } from "./Ornaments.jsx";
import Story from "./Story.jsx";

function pageFrom(pathname = "/") {
  const path = pathname.replace(/\/+$/, "") || "/";
  return path.endsWith("/our-story") ? "story" : "home";
}

// "/ur" and "/ur/our-story" are the Urdu versions of the pages (so search engines can index them).
function langFromPath(pathname = "/") {
  return /^\/ur(\/|$)/.test(pathname) ? "ur" : "en";
}

const LangBase = createContext("");

function sectionHref(id, onStory, base = "") {
  return onStory ? `${base}/#${id}` : `#${id}`;
}

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const YoutubeIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
    <path d="M10 9.5v5l4.5-2.5z" fill="currentColor" stroke="none" />
  </svg>
);

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
    <path d="M14 8.5h2.5V5H14c-2.2 0-3.5 1.5-3.5 3.6V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V9.2c0-.4.2-.7 1-.7z" strokeLinejoin="round" />
  </svg>
);

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

function Reveal({ children, i = 0, className = "", as = "div" }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={fadeUp}
      custom={i}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10% 0px" }}
    >
      {children}
    </Tag>
  );
}

function useLenis(enabled) {
  useEffect(() => {
    if (!enabled) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const stop = () => lenis.stop();
    const start = () => lenis.start();
    window.addEventListener("ishah-menu-open", stop);
    window.addEventListener("ishah-menu-close", start);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("ishah-menu-open", stop);
      window.removeEventListener("ishah-menu-close", start);
      lenis.destroy();
    };
  }, [enabled]);
}

function LangMenu({ lang, setLang, variant = "menu" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = LANGS.find((l) => l.code === lang) || LANGS[0];
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const choose = (code) => {
    setLang(code);
    setOpen(false);
  };
  if (variant === "inline") {
    return (
      <div className="langseg" role="group" aria-label="Language">
        {LANGS.map((l) => (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            className={l.code === lang ? "is-on" : ""}
            aria-pressed={l.code === lang}
            onClick={() => choose(l.code)}
          >
            {l.label}
          </button>
        ))}
      </div>
    );
  }
  return (
    <div className="langmenu" ref={ref}>
      <button
        type="button"
        className="langmenu__btn"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${current.label}`}
      >
        <Globe size={18} aria-hidden="true" />
        <span lang={current.code}>{current.short}</span>
      </button>
      {open && (
        <ul className="langmenu__list" role="listbox" aria-label="Language">
          {LANGS.map((l) => (
            <li key={l.code} role="presentation">
              <button
                type="button"
                role="option"
                lang={l.code}
                aria-selected={l.code === lang}
                className={l.code === lang ? "is-on" : ""}
                onClick={() => choose(l.code)}
              >
                <span>{l.label}</span>
                {l.code === lang && <Check size={15} aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Header({ t, lang, setLang, onStory }) {
  const base = useContext(LangBase);
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const reduce = useReducedMotion();
  const closeRef = useRef(null);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.classList.add("menu-open");
    window.dispatchEvent(new Event("ishah-menu-open"));
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const hidden = document.querySelectorAll("main, footer, .wa-float");
    hidden.forEach((el) => {
      el.setAttribute("inert", "");
      el.setAttribute("aria-hidden", "true");
    });
    const frame = requestAnimationFrame(() => closeRef.current?.focus({ preventScroll: true }));
    return () => {
      cancelAnimationFrame(frame);
      html.classList.remove("menu-open");
      window.dispatchEvent(new Event("ishah-menu-close"));
      window.removeEventListener("keydown", onKey);
      hidden.forEach((el) => {
        el.removeAttribute("inert");
        el.removeAttribute("aria-hidden");
      });
    };
  }, [open]);
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 980) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  const links = [
    { href: sectionHref("promise", onStory, base), label: t.nav.story },
    { href: `${base}/our-story`, label: t.nav.ourStory, current: onStory },
    { href: sectionHref("cones", onStory, base), label: t.nav.cones },
    { href: sectionHref("journey", onStory, base), label: t.nav.journey },
    { href: sectionHref("gallery", onStory, base), label: t.nav.gallery },
    { href: sectionHref("order", onStory, base), label: t.nav.order },
  ];
  return (
    <header className={`header ${solid ? "is-solid" : ""}`}>
      <div className="header__inner">
        <a href={onStory ? `${base}/` : "#top"} className="brand" aria-label="Ishah Henna">
          <img src="/logo-color.png" alt="Ishah Henna" />
        </a>
        <nav className="nav" aria-label="Primary">
          {links.map((link) => (
            <a key={link.label} href={link.href} aria-current={link.current ? "page" : undefined}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header__actions">
          <LangMenu lang={lang} setLang={setLang} />
          <a className="btn btn--sm btn--wa" href={waLink(t.msgGeneral)} target="_blank" rel="noreferrer">
            <MessageCircle size={16} /> <span>{t.cta}</span>
          </a>
          <button
            className="burger"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label={t.footer.explore}
            initial={{ opacity: reduce ? 1 : 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.01 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Mandala className="drawer__mandala" />
            <div className="drawer__top">
              <img className="drawer__logo" src="/logo-light.png" alt="Ishah Henna" />
              <button
                ref={closeRef}
                className="drawer__close"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <p className="drawer__kicker">{t.footer.explore}</p>
            <nav className="drawer__nav" aria-label="Mobile">
              {links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  aria-current={link.current ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: reduce ? 0 : 0.1 + i * 0.045,
                    duration: reduce ? 0.01 : 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span className="drawer__index" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="drawer__label">{link.label}</span>
                </motion.a>
              ))}
            </nav>
            <div className="drawer__foot">
              <LangMenu lang={lang} setLang={setLang} variant="inline" />
              <div className="drawer__meta">
                <a href={`tel:${PHONE_TEL}`}>{t.contact.call}</a>
                <a href={INSTAGRAM} target="_blank" rel="noreferrer">
                  Instagram
                </a>
                <a href={YOUTUBE} target="_blank" rel="noreferrer">YouTube</a>
                <a href={FACEBOOK} target="_blank" rel="noreferrer">Facebook</a>
              </div>
              <a
                className="btn drawer__cta"
                href={waLink(t.msgGeneral)}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
              >
                <MessageCircle size={18} /> {t.cta}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero({ t, reduce }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = (a, b) => useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [a, b]);
  const ys = [y(0, -40), y(0, 60), y(0, 100)];
  const sprigY = y(0, 120);
  const mandalaRot = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 40]);
  const textY = y(0, 70);
  const layout = [{ cls: "c1" }, { cls: "c2" }, { cls: "c3" }];
  const ease = [0.22, 1, 0.36, 1];
  const rise = (delay, distance = 28) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: distance },
          animate: { opacity: 1, y: 0 },
          transition: { delay, duration: 0.95, ease },
        };
  return (
    <section id="top" className="hero" ref={ref}>
      <div className="hero__orb" aria-hidden="true" />
      <motion.div className="hero__mandala" style={{ rotate: mandalaRot }}>
        <div className="hero__mandala-spin">
          <Mandala />
        </div>
      </motion.div>
      <motion.div className="hero__sprig hero__sprig--r" style={{ y: sprigY }}>
        <Sprig flip />
      </motion.div>

      <div className="hero__inner">
        <motion.div className="hero__text" style={{ y: textY }}>
          <motion.p className="eyebrow" {...rise(0.12, 16)}>
            {t.hero.eyebrow}
          </motion.p>
          <h1>
            <span className="line-mask">
              <motion.span
                className="line"
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 0.28, duration: 1.05, ease }}
              >
                {t.hero.title1}
              </motion.span>
            </span>
            <span className="line-mask line-mask--accent">
              <motion.span
                className="line line--accent"
                initial={reduce ? false : { y: "140%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 0.44, duration: 1.05, ease }}
              >
                {t.hero.title2}
              </motion.span>
            </span>
          </h1>
          <motion.p className="hero__sub" {...rise(0.72, 18)}>
            {t.hero.sub}
          </motion.p>
          <motion.div className="hero__btns" {...rise(0.88, 16)}>
            <a className="btn btn--wa" href={waLink(t.msgGeneral)} target="_blank" rel="noreferrer">
              <MessageCircle size={18} /> {t.cta}
            </a>
            <a className="btn btn--ghost" href="#cones">
              {t.hero.secondary}
            </a>
          </motion.div>
          <motion.p className="hero__note" {...rise(1.05, 12)}>
            <Leaf size={14} /> {t.hero.note}
          </motion.p>
        </motion.div>

        <div className="hero__collage" aria-label="Henna designs by Ishah Henna">
          {heroPhotos.map((p, i) => (
            <motion.figure
              key={p.src}
              className={`card ${layout[i].cls}`}
              style={{ y: ys[i] }}
              initial={reduce ? false : { opacity: 0, y: 48, scale: 1.06 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.4 + i * 0.14, duration: 1.15, ease }}
            >
              <img src={p.src} alt={p.alt} style={{ objectPosition: p.pos }} loading="eager" />
            </motion.figure>
          ))}
        </div>
      </div>

      <a href="#promise" className="scrollcue" aria-label="Scroll">
        <ArrowDown size={18} />
      </a>
    </section>
  );
}

function Marquee({ items }) {
  const row = [...items, ...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((w, i) => (
          <span key={i}>
            {w}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}

function Promise({ t }) {
  const base = useContext(LangBase);
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yTradition = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [36, -28]);
  const yStain = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-20, 40]);
  const icons = [Droplets, Leaf, Clock];
  return (
    <section id="promise" className="section promise" ref={ref}>
      <div className="wrap promise__layout">
        <div className="promise__story">
          <Reveal as="p" className="eyebrow eyebrow--light">{t.promise.eyebrow}</Reveal>
          <Reveal as="h2" i={1}>{t.promise.title}</Reveal>
          <Reveal as="p" i={2} className="lead">{t.promise.body}</Reveal>
          <a className="promise__more" href={`${base}/our-story`}>{t.promise.more}</a>
          <ul className="promise__points">
            {t.promise.cards.map((c, i) => {
              const Icon = icons[i];
              return (
                <li key={c.t} style={reduce ? undefined : { animationDelay: `${i * 3}s` }}>
                  <span className="ico" style={reduce ? undefined : { animationDelay: `${i * 3}s` }}><Icon size={18} /></span>
                  <div>
                    <h3>{c.t}</h3>
                    <p>{c.d}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="promise__prints">
          <motion.figure className="promise__float promise__float--tradition" style={{ y: yTradition }}>
            <div className="promise__print promise__print--tradition">
              <img src="/images/promise-tradition.jpg" alt="The art of tradition — elegance in every line" />
            </div>
          </motion.figure>
          <motion.figure className="promise__float promise__float--stain" style={{ y: yStain }}>
            <div className="promise__print promise__print--stain">
              <img src="/images/promise-stain.jpg" alt="A stain that speaks for itself" />
            </div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}

function Cones({ t, reduce }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yA = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40]);
  const yB = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [90, -70]);
  const imgs = { normal: "/images/product-cones-powder.jpg", bridal: "/images/bridal-cones.jpg" };
  return (
    <section id="cones" className="section cones" ref={ref}>
      <Sprig className="cones__sprig" />
      <div className="wrap">
        <div className="section__head">
          <Reveal as="p" className="eyebrow">{t.cones.eyebrow}</Reveal>
          <Reveal as="h2" i={1}>{t.cones.title}</Reveal>
          <Jali className="jali" />
        </div>
        <div className="cones__grid">
          {t.cones.items.map((c, idx) => (
            <motion.article
              key={c.key}
              className={`cone cone--${c.key}`}
                            variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-8% 0px" }}
              custom={idx}
            >
              <div className="cone__img">
                <img src={imgs[c.key]} alt={c.name} loading="lazy" />
              </div>
              <div className="cone__body">
                <p className="cone__tag">{c.tag}</p>
                <h3>{c.name}</h3>
                <p>{c.body}</p>
                <ul>
                  {c.points.map((p) => (
                    <li key={p}>
                      <Check size={16} /> {p}
                    </li>
                  ))}
                </ul>
                <p className="cone__note"><Info size={15} /> <span>{t.cones.note}</span></p>
                <a className="btn btn--wa" href={waLink(c.msg)} target="_blank" rel="noreferrer">
                  <MessageCircle size={18} /> {c.btn}
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journey({ t, reduce }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 40%"] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60]);
  const colors = ["#f0a35e", "#d4691f", "#7f2f1d"];
  return (
    <section id="journey" className="section journey" ref={ref}>
      <div className="wrap journey__grid">
        <div>
          <Reveal as="p" className="eyebrow">{t.journey.eyebrow}</Reveal>
          <Reveal as="h2" i={1}>{t.journey.title}</Reveal>
          <Reveal as="p" i={2} className="lead">{t.journey.body}</Reveal>
          <div className="steps">
            <div className="steps__bar" aria-hidden="true">
              <span className="steps__fill" />
              <i className="steps__drop" />
            </div>
            <ol>
              {t.journey.steps.map((s, i) => (
                <li key={s.t} style={reduce ? undefined : { animationDelay: `${i * 3}s` }}>
                  <span className="leaf" style={{ background: colors[i], animationDelay: reduce ? undefined : `${i * 3}s` }} />
                  <strong>{s.t}</strong>
                  <em>{s.d}</em>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <motion.figure className="journey__img" style={{ y: imgY }}>
          <img src="/images/know-your-henna.jpg" alt="Know your henna — the natural colour journey" loading="lazy" />
        </motion.figure>
      </div>
    </section>
  );
}

function Gallery({ t }) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <section id="gallery" className="section gallery">
      <div className="wrap section__head">
        <Reveal as="p" className="eyebrow">{t.gallery.eyebrow}</Reveal>
        <Reveal as="h2" i={1}>{t.gallery.title}</Reveal>
        <p className="hint">{t.gallery.hint}</p>
      </div>
      <div className="gmarquee">
        <div className="gmarquee__track">
          {[...galleryPhotos, ...galleryPhotos].map((p, i) => (
            <button
              key={i}
              className="gitem"
              onClick={() => setActive(p)}
              aria-label={p.alt}
              aria-hidden={i >= galleryPhotos.length}
              tabIndex={i >= galleryPhotos.length ? -1 : 0}
            >
              <img src={p.src} alt={i >= galleryPhotos.length ? "" : p.alt} decoding="async" />
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {active && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <button className="lightbox__close" aria-label="Close"><X size={26} /></button>
            <img src={active.src} alt={active.alt} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Reviews({ t }) {
  const [live, setLive] = useState(null);
  useEffect(() => {
    let alive = true;
    fetch(REVIEWS_API, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => alive && d.reviews?.length && setLive(d))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  const list = (live?.reviews?.length ? live.reviews : reviews).filter((r) => r.text?.trim());
  const score = live?.rating ? Number(live.rating).toFixed(1) : RATING.score;
  const count = list.length;
  const row = [...list, ...list];
  return (
    <section id="reviews" className="section reviews">
      <div className="wrap">
        <div className="section__head">
          <Reveal as="p" className="eyebrow">{t.reviews.eyebrow}</Reveal>
          <Reveal as="h2" i={1}>{score} {t.reviews.on}</Reveal>
          <Reveal i={2} className="stars">
            {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={20} fill="currentColor" />)}
            <span>{count} {t.reviews.count}</span>
          </Reveal>
        </div>
      </div>
      <div className="rmarquee" aria-label={t.reviews.eyebrow}>
        <div className="rmarquee__track">
          {row.map((r, i) => (
            <a
              className="review"
              key={`${r.name}-${r.when || ""}-${i}`}
              href={r.url || GOOGLE_MAPS_URL}
              target="_blank"
              rel="noreferrer"
              aria-hidden={i >= list.length || undefined}
              tabIndex={i >= list.length ? -1 : undefined}
            >
              <div className="review__stars" aria-label={`${r.rating || 5} out of 5`}>
                {Array.from({ length: 5 }).map((_, star) => (
                  <Star key={star} size={14} fill={star < (r.rating || 5) ? "currentColor" : "none"} />
                ))}
              </div>
              {r.text ? <blockquote>“{r.text}”</blockquote> : null}
              <p>
                {r.name} · Google{r.when ? ` · ${r.when}` : ""}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// Reels: auto-fetched from /api/reels (Instagram @ishahhenna); falls back to REEL_CODES in content.js.
function useReels() {
  const [items, setItems] = useState(() =>
    REEL_CODES.map((code) => ({ id: code, permalink: `https://www.instagram.com/reel/${code}/`, thumb: null }))
  );
  useEffect(() => {
    let alive = true;
    const load = (url) =>
      fetch(url)
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((d) => (d.reels?.length ? d.reels.map((p) => ({ id: p.id, permalink: p.permalink, thumb: p.thumb })) : Promise.reject()));
    const fromApi = () => load("/api/reels").catch(() => load("/api/reels.php"));
    // Static hosting (no /api): read the Behold feed straight from the browser.
    const fromFeed = () =>
      fetch(REELS_FEED_URL)
        .then((r) => r.json())
        .then((d) =>
          (d.posts || d.data || [])
            .filter((p) => /VIDEO|REEL/i.test(String(p.mediaType || p.media_type || "")))
            .slice(0, 12)
            .map((p) => ({ id: p.id, permalink: p.permalink, thumb: null }))
        );
    fromApi()
      .catch(() => (REELS_FEED_URL ? fromFeed() : []))
      .then((mapped) => {
        if (alive && mapped.length) setItems(mapped);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return items;
}

function ReelCard({ reel, label }) {
  const code = reel.permalink.split(/\/(?:reel|p)\//)[1]?.split("/")[0];
  return (
    <div className="reel">
      <iframe
        src={`https://www.instagram.com/reel/${code}/embed`}
        title={label}
        loading="lazy"
        scrolling="no"
        allow="autoplay; encrypted-media; fullscreen"
        allowFullScreen
      />
    </div>
  );
}

function Reels({ t }) {
  const items = useReels();
  return (
    <section id="reels" className="section reels">
      <div className="wrap">
        <div className="section__head">
          <Reveal as="p" className="eyebrow eyebrow--light">{t.reels.eyebrow}</Reveal>
          <Reveal as="h2" i={1}>{t.reels.title}</Reveal>
        </div>
      </div>
      <div className="reels__track">
        {items.map((r) => (
          <ReelCard key={r.id} reel={r} label={t.reels.watch} />
        ))}
      </div>
      <div className="wrap reels__cta">
        <a className="btn btn--ghost btn--lg" href={INSTAGRAM} target="_blank" rel="noreferrer">
          <InstagramIcon width={20} height={20} /> {t.reels.follow}
        </a>
      </div>
    </section>
  );
}

function HowToOrder({ t }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [path, setPath] = useState(null);
  const hold = useRef(false);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      if (hold.current) return;
      setActive((n) => (n + 1) % t.order.steps.length);
    }, 3400);
    return () => clearInterval(id);
  }, [reduce, t.order.steps.length]);
  const focusStep = (i) => {
    hold.current = true;
    setActive(i);
  };
  return (
    <section
      id="order"
      className="section order"
      onMouseLeave={() => { hold.current = false; }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) hold.current = false;
      }}
    >
      <div className="order__glow" aria-hidden="true" />
      <div className="order__mesh" aria-hidden="true" />
      <div className="wrap">
        <div className="section__head">
          <Reveal as="p" className="eyebrow eyebrow--light">{t.order.eyebrow}</Reveal>
          <Reveal as="h2" i={1}>{t.order.title}</Reveal>
        </div>
        <ol className="order__steps" style={{ "--active": active }}>
          {t.order.steps.map((s, i) => (
            <li key={s.t} className={`ostep${i === active ? " is-on" : ""}`}>
              <button
                type="button"
                aria-current={i === active ? "step" : undefined}
                onMouseEnter={() => focusStep(i)}
                onFocus={() => focusStep(i)}
                onClick={() => focusStep(i)}
              >
                <span className="ostep__n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </button>
            </li>
          ))}
        </ol>
        <div className={`order__paths${active === 2 ? " is-live" : ""}`}>
          <p className="order__handoff">{t.order.handoff}</p>
          <div className="order__pathgrid">
            {t.order.paths.map((p) => (
              <button
                key={p.k}
                type="button"
                className={`order__path order__path--${p.k}${path === p.k ? " is-on" : ""}`}
                aria-pressed={path === p.k}
                onMouseEnter={() => focusStep(2)}
                onFocus={() => focusStep(2)}
                onClick={() => { focusStep(2); setPath(p.k); }}
              >
                <strong>{p.t}</strong>
                <span>{p.d}</span>
              </button>
            ))}
          </div>
        </div>
        <Reveal className="order__notes" i={3}>
          {t.order.notes.map((n, i) => {
            const Icon = [Leaf, MapPin, Truck, Ban][i];
            return (
              <span key={n}>
                <Icon size={16} /> {n}
              </span>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

function Contact({ t }) {
  return (
    <section id="contact" className="section contact">
      <Mandala className="contact__mandala" />
      <div className="wrap contact__layout">
        <div className="contact__copy">
          <Reveal as="p" className="eyebrow">{t.contact.eyebrow}</Reveal>
          <Reveal as="h2" i={1}>{t.contact.title}</Reveal>
          <Reveal as="p" i={2} className="lead">{t.contact.body}</Reveal>
          <div className="contact__ways">
            <a className="contact__way contact__way--wa" href={waLink(t.msgGeneral)} target="_blank" rel="noreferrer">
              <span className="ico"><MessageCircle size={18} /></span>
              <span>
                <strong>{t.contact.whatsapp}</strong>
                <small>{t.contact.place}</small>
              </span>
            </a>
            <a className="contact__way" href={INSTAGRAM} target="_blank" rel="noreferrer">
              <span className="ico"><InstagramIcon width={18} height={18} /></span>
              <span>
                <strong>Instagram</strong>
                <small>{t.contact.instagram}</small>
              </span>
            </a>
            <a className="contact__way" href={YOUTUBE} target="_blank" rel="noreferrer">
              <span className="ico"><YoutubeIcon width={18} height={18} /></span>
              <span>
                <strong>YouTube</strong>
                <small>@IshahHenna</small>
              </span>
            </a>
            <a className="contact__way" href={FACEBOOK} target="_blank" rel="noreferrer">
              <span className="ico"><FacebookIcon width={18} height={18} /></span>
              <span>
                <strong>Facebook</strong>
                <small>Ishah Henna</small>
              </span>
            </a>
            <a className="contact__way" href={`tel:${PHONE_TEL}`}>
              <span className="ico"><Phone size={18} /></span>
              <span>
                <strong>{t.contact.call}</strong>
                <small>{PHONE_DISPLAY}</small>
              </span>
            </a>
          </div>
          <ul className="contact__facts">
            <li><Clock size={16} /> {t.contact.hours}</li>
            <li><MapPin size={16} /> {t.contact.pickup}</li>
            <li><Truck size={16} /> {t.contact.ship}</li>
          </ul>
        </div>
        <Reveal i={2} className="contact__map">
          <iframe title="Ishah Henna location" src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <div className="contact__addr">
            <p className="contact__place">{t.contact.place}</p>
            <p>{ADDRESS}</p>
            <a className="btn btn--sm btn--wa" href={GOOGLE_MAPS_URL} target="_blank" rel="noreferrer">{t.contact.directions}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer({ t, onStory }) {
  const base = useContext(LangBase);
  const links = [
    { href: `${base}/our-story`, label: t.nav.ourStory },
    { href: sectionHref("promise", onStory, base), label: t.nav.story },
    { href: sectionHref("cones", onStory, base), label: t.nav.cones },
    { href: sectionHref("journey", onStory, base), label: t.nav.journey },
    { href: sectionHref("gallery", onStory, base), label: t.nav.gallery },
    { href: sectionHref("reviews", onStory, base), label: t.nav.reviews },
    { href: sectionHref("order", onStory, base), label: t.nav.order },
    { href: sectionHref("contact", onStory, base), label: t.footer.contact },
  ];
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <a href={onStory ? `${base}/` : "#top"} className="footer__logo" aria-label="Ishah Henna">
            <img src="/logo-color.png" alt="" />
          </a>
          <p className="footer__blurb">{t.footer.blurb}</p>
          <div className="footer__social">
            <a href={waLink(t.msgGeneral)} target="_blank" rel="noreferrer" aria-label={t.cta}>
              <MessageCircle size={18} />
            </a>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label={t.contact.instagram}>
              <InstagramIcon width={18} height={18} />
            </a>
            <a href={YOUTUBE} target="_blank" rel="noreferrer" aria-label="YouTube">
              <YoutubeIcon width={18} height={18} />
            </a>
            <a href={FACEBOOK} target="_blank" rel="noreferrer" aria-label="Facebook">
              <FacebookIcon width={18} height={18} />
            </a>
            <a href={`tel:${PHONE_TEL}`} aria-label={PHONE_DISPLAY}>
              <Phone size={18} />
            </a>
          </div>
        </div>
        <nav className="footer__col" aria-label={t.footer.explore}>
          <h2>{t.footer.explore}</h2>
          <ul>
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer__col">
          <h2>{t.footer.visit}</h2>
          <ul className="footer__visit">
            <li><MapPin size={16} /> <address>{ADDRESS}</address></li>
            <li><Phone size={16} /> <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></li>
            <li><Clock size={16} /> <span>{t.contact.hours}</span></li>
            <li><Truck size={16} /> <span>{t.contact.pickup}</span></li>
          </ul>
          <a className="footer__dir" href={GOOGLE_MAPS_URL} target="_blank" rel="noreferrer">{t.contact.directions}</a>
        </div>
        <div className="footer__col footer__order">
          <h2>{t.footer.order}</h2>
          <p>{t.footer.note}</p>
          <a className="btn" href={waLink(t.msgGeneral)} target="_blank" rel="noreferrer">
            <MessageCircle size={18} /> {t.cta}
          </a>
        </div>
      </div>
      <div className="wrap footer__bar">
        <p>{t.footer.copy}</p>
        <p>{t.footer.line}</p>
      </div>
    </footer>
  );
}

export default function App({ path }) {
  const pathLang = langFromPath(path || (typeof window === "undefined" ? "/" : window.location.pathname));
  const [lang, setLang] = useState(pathLang);
  const base = lang === "ur" ? "/ur" : "";
  useEffect(() => {
    if (pathLang === "ur") return; // an Urdu URL always shows Urdu
    try {
      const fromUrl = new URLSearchParams(window.location.search).get("lang");
      const saved = LANGS.some((l) => l.code === fromUrl) ? fromUrl : localStorage.getItem("lang");
      if (LANGS.some((l) => l.code === saved)) setLang(saved);
    } catch {
      /* ignore */
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  // Keep the address bar in step with the chosen language (/ur/... for Urdu) so links can be shared.
  useEffect(() => {
    const here = window.location.pathname;
    const clean = here.replace(/^\/ur(?=\/|$)/, "") || "/";
    const target = lang === "ur" ? `/ur${clean === "/" ? "/" : clean}` : clean;
    if (target !== here) window.history.replaceState(null, "", target + window.location.search.replace(/[?&]lang=[a-z]+/, "") + window.location.hash);
  }, [lang]);
  const reduce = useReducedMotion();
  const t = useMemo(() => content[lang], [lang]);
  const page = pageFrom(path || (typeof window === "undefined" ? "/" : window.location.pathname));
  const onStory = page === "story";
  useLenis(!reduce);

  useEffect(() => {
    document.documentElement.lang = lang;
    if (lang === "ur" && !document.getElementById("urdu-font")) {
      const link = document.createElement("link");
      link.id = "urdu-font";
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;600&display=swap";
      document.head.appendChild(link);
    }
    document.documentElement.dataset.page = onStory ? "story" : "home";
    document.documentElement.dir = t.dir;
    document.title = onStory ? t.ourStory.metaTitle : t.metaTitle;
    try {
      localStorage.setItem("lang", lang);
    } catch {
      /* ignore */
    }
  }, [lang, t, onStory]);

  return (
    <LangBase.Provider value={base}>
      <Header t={t} lang={lang} setLang={setLang} onStory={onStory} />
      <main>
        {onStory ? (
          <Story t={t} />
        ) : (
          <>
            <Hero t={t} reduce={reduce} />
            <Marquee items={t.marquee} />
            <Promise t={t} reduce={reduce} />
            <Cones t={t} reduce={reduce} />
            <Journey t={t} reduce={reduce} />
            <Gallery t={t} />
            <Reels t={t} />
            <HowToOrder t={t} />
            <Contact t={t} />
            <Reviews t={t} />
          </>
        )}
      </main>
      <Footer t={t} onStory={onStory} />
      <a
        className="wa-float"
        href={waLink(t.msgGeneral)}
        target="_blank"
        rel="noreferrer"
        aria-label={t.cta}
      >
        <MessageCircle size={26} />
      </a>
    </LangBase.Provider>
  );
}
