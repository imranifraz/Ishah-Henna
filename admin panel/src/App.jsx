import { useEffect, useMemo, useRef, useState } from "react";
import { AuthError, SITE, check, getContent, getToken, login, resetContent, saveContent, setToken } from "./api.js";
import { Node, pretty } from "./Editor.jsx";

const getIn = (o, p) => p.reduce((a, k) => a?.[k], o);
const setIn = (o, p, v) => (p.length ? { ...o, [p[0]]: setIn(o?.[p[0]] ?? {}, p.slice(1), v) } : v);
const isPrim = (v) => v === null || typeof v !== "object";

function Login({ onDone }) {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    try {
      setToken((await login(pw)).token);
      onDone();
    } catch (x) {
      setErr(x.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="login">
      <form onSubmit={submit}>
        <h1>Ishah Henna</h1>
        <p>Admin panel</p>
        <input type="password" autoFocus placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)} />
        {err && <p className="err">{err}</p>}
        <button className="btn" disabled={busy || !pw}>{busy ? "Signing in…" : "Sign in"}</button>
      </form>
    </div>
  );
}

function buildSections(doc) {
  const s = [
    { id: "settings", group: "Website", label: "Contact & social links", path: ["settings"] },
    { id: "images", group: "Website", label: "Page images", path: ["images"] },
    { id: "hero", group: "Website", label: "Hero photos", path: ["heroPhotos"] },
    { id: "gallery", group: "Website", label: "Gallery photos", path: ["galleryPhotos"] },
    { id: "reviews", group: "Website", label: "Customer reviews", path: ["reviews"] },
    { id: "reels", group: "Website", label: "Instagram reels (backup list)", path: ["reelCodes"] },
  ];
  for (const [lang, name] of [["en", "English text"], ["ur", "Urdu text (اردو)"]]) {
    const c = doc.content?.[lang] || {};
    if (Object.values(c).some(isPrim)) s.push({ id: `${lang}-general`, group: name, label: "General", path: ["content", lang], onlyPrim: true, lang });
    for (const [k, v] of Object.entries(c)) if (!isPrim(v)) s.push({ id: `${lang}-${k}`, group: name, label: pretty(k), path: ["content", lang, k], lang });
  }
  return s;
}

export default function App() {
  const [authed, setAuthed] = useState(!!getToken());
  const [doc, setDoc] = useState(null);
  const [saved, setSaved] = useState("");
  const [sel, setSel] = useState("settings");
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  const [menu, setMenu] = useState(false);
  const timer = useRef();

  const toast = (text, bad = false) => {
    setMsg({ text, bad });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(null), 4500);
  };
  const logout = (text) => {
    setToken("");
    setAuthed(false);
    setDoc(null);
    if (text) toast(text, true);
  };
  const fail = (e) => (e instanceof AuthError ? logout(e.message) : toast(e.message, true));

  useEffect(() => {
    if (!authed) return;
    (async () => {
      try {
        await check();
        const d = await getContent();
        setDoc(d);
        setSaved(JSON.stringify(d));
      } catch (e) {
        fail(e);
      }
    })();
  }, [authed]);

  const dirty = doc && JSON.stringify(doc) !== saved;
  useEffect(() => {
    const h = (e) => dirty && (e.preventDefault(), (e.returnValue = ""));
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const sections = useMemo(() => (doc ? buildSections(doc) : []), [doc && Object.keys(doc.content?.en || {}).join(), doc && Object.keys(doc.content?.ur || {}).join()]);
  const current = sections.find((s) => s.id === sel) || sections[0];

  async function save() {
    setBusy(true);
    try {
      await saveContent(doc);
      setSaved(JSON.stringify(doc));
      toast("Saved. The website now shows your changes.");
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  }
  async function reset() {
    if (!window.confirm("Reset ALL content to the original defaults? Your current edits will be replaced (a backup is kept on the server).")) return;
    setBusy(true);
    try {
      const d = await resetContent();
      setDoc(d);
      setSaved(JSON.stringify(d));
      toast("Content reset to defaults.");
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  }
  const pick = (id) => {
    if (dirty && !window.confirm("You have unsaved changes in this section. Switching sections keeps them, but remember to press Save.")) return;
    setSel(id);
    setMenu(false);
  };

  if (!authed) return <Login onDone={() => setAuthed(true)} />;
  if (!doc) return <div className="loading">Loading…{msg && <p className="err">{msg.text}</p>}</div>;

  const groups = [...new Set(sections.map((s) => s.group))];
  const val = getIn(doc, current.path);
  const update = (v) => setDoc((d) => setIn(d, current.path, v));

  return (
    <div className="shell">
      <header className="top">
        <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menu">☰</button>
        <strong>Ishah Henna · Admin</strong>
        <span className="grow" />
        {dirty && <span className="dirty">Unsaved changes</span>}
        <a className="btn btn--ghost" href={SITE} target="_blank" rel="noreferrer">View site ↗</a>
        <button className="btn" disabled={!dirty || busy} onClick={save}>{busy ? "Saving…" : "Save changes"}</button>
        <button className="btn btn--ghost" onClick={() => logout()}>Log out</button>
      </header>

      <nav className={`side ${menu ? "side--open" : ""}`}>
        {groups.map((g) => (
          <div key={g}>
            <h3>{g}</h3>
            {sections.filter((s) => s.group === g).map((s) => (
              <button key={s.id} className={s.id === current.id ? "on" : ""} onClick={() => pick(s.id)}>{s.label}</button>
            ))}
          </div>
        ))}
        <div>
          <h3>Danger zone</h3>
          <button className="danger" onClick={reset} disabled={busy}>Reset all to defaults</button>
        </div>
      </nav>

      <main className={current.lang === "ur" ? "main rtl" : "main"}>
        <h2>{current.group === "Website" ? current.label : `${current.group} › ${current.label}`}</h2>
        {current.onlyPrim ? (
          Object.entries(val).filter(([, v]) => isPrim(v)).map(([k, v]) => (
            <Node key={k} k={k} label={pretty(k)} value={v} onChange={(nv) => update({ ...val, [k]: nv })} />
          ))
        ) : (
          <Node k={current.path[current.path.length - 1]} label={current.label} value={val} onChange={update} root />
        )}
      </main>

      {msg && <div className={`toast ${msg.bad ? "toast--bad" : ""}`}>{msg.text}</div>}
    </div>
  );
}
