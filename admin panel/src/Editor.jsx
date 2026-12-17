import { useRef, useState } from "react";
import { uploadImage, previewUrl } from "./api.js";

const READONLY = new Set(["dir", "key"]);
const IMG_KEY = /(^|[^a-z])(src|image|img|photo|poster|thumb|og)([^a-z]|$)/i;
const IMG_VAL = /\.(jpe?g|png|webp|gif|avif|svg)$/i;

export const pretty = (k) =>
  String(k)
    .replace(/([a-z])([A-Z0-9])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/^./, (c) => c.toUpperCase());

const isImage = (k, v) => typeof v === "string" && (IMG_VAL.test(v) || v.startsWith("/uploads/") || v.startsWith("/images/") || (IMG_KEY.test(k) && /^(\/|https?:)/.test(v)));
const isPrimitive = (v) => v === null || ["string", "number", "boolean"].includes(typeof v);

// A blank copy of an item, used by "Add".
function blank(v) {
  if (Array.isArray(v)) return [];
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x)]));
  if (typeof v === "number") return 0;
  if (typeof v === "boolean") return false;
  return "";
}

function itemTitle(item, i) {
  if (typeof item === "string") return item || `Item ${i + 1}`;
  const pick = ["name", "title", "t", "label", "alt", "q", "key", "src"].map((k) => item?.[k]).find((x) => typeof x === "string" && x.trim());
  return `${i + 1}. ${pick ? pick.slice(0, 60) : "New item"}`;
}

function ImageField({ label, value, onChange, hint }) {
  const input = useRef();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function pick(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    setErr("");
    try {
      onChange((await uploadImage(file)).url);
    } catch (x) {
      setErr(x.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="field">
      <label>{label}</label>
      <div className="img">
        {value ? <img src={previewUrl(value)} alt="" /> : <div className="img__none">No image</div>}
        <div className="img__side">
          <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder="/uploads/… or /images/…" />
          <input ref={input} type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" hidden onChange={pick} />
          <button type="button" className="btn btn--ghost" disabled={busy} onClick={() => input.current.click()}>
            {busy ? "Uploading…" : "Upload new image"}
          </button>
          {err && <p className="err">{err}</p>}
          {hint}
        </div>
      </div>
    </div>
  );
}

function Primitive({ k, label, value, onChange }) {
  if (typeof value === "boolean")
    return (
      <label className="check">
        <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} /> {label}
      </label>
    );
  if (typeof value === "number")
    return (
      <div className="field">
        <label>{label}</label>
        <input type="number" value={value} onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))} />
      </div>
    );
  const s = value ?? "";
  if (isImage(k, s) || (IMG_KEY.test(k) && s === "")) return <ImageField label={label} value={s} onChange={onChange} />;
  const long = s.length > 60 || s.includes("\n");
  return (
    <div className="field">
      <label>{label}</label>
      {long ? (
        <textarea rows={Math.min(10, Math.max(3, Math.ceil(s.length / 70)))} value={s} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input type="text" value={s} disabled={READONLY.has(k)} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  );
}

function List({ k, label, value, onChange }) {
  const [open, setOpen] = useState(null);
  const simple = value.every(isPrimitive);
  const set = (i, v) => onChange(value.map((x, j) => (j === i ? v : x)));
  const del = (i) => window.confirm("Remove this item?") && onChange(value.filter((_, j) => j !== i));
  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= value.length) return;
    const a = [...value];
    [a[i], a[j]] = [a[j], a[i]];
    onChange(a);
  };
  const add = () => {
    const tpl = value.length ? blank(value[0]) : "";
    onChange([...value, tpl]);
    if (typeof tpl === "object") setOpen(value.length);
  };

  return (
    <div className="list">
      <div className="list__head">
        <h4>{label} <span>({value.length})</span></h4>
        <button type="button" className="btn btn--sm" onClick={add}>+ Add</button>
      </div>
      {value.length === 0 && <p className="muted">Nothing here yet.</p>}
      {value.map((item, i) => (
        <div key={i} className={`row ${simple ? "row--simple" : ""}`}>
          {simple ? (
            <div className="row__main">
              <Primitive k={k} label="" value={item} onChange={(v) => set(i, v)} />
            </div>
          ) : (
            <>
              <button type="button" className="row__title" onClick={() => setOpen(open === i ? null : i)}>
                <span>{open === i ? "▾" : "▸"}</span> {itemTitle(item, i)}
              </button>
              {open === i && (
                <div className="row__body">
                  <Node k={k} label="" value={item} onChange={(v) => set(i, v)} root />
                </div>
              )}
            </>
          )}
          <div className="row__tools">
            <button type="button" title="Move up" onClick={() => move(i, -1)}>↑</button>
            <button type="button" title="Move down" onClick={() => move(i, 1)}>↓</button>
            <button type="button" title="Remove" className="danger" onClick={() => del(i)}>✕</button>
          </div>
        </div>
      ))}
    </div>
  );
}

// Renders any JSON value as an editable form.
export function Node({ k, label, value, onChange, root = false }) {
  if (Array.isArray(value)) return <List k={k} label={label} value={value} onChange={onChange} />;
  if (value && typeof value === "object") {
    const entries = Object.entries(value);
    const body = entries.map(([ck, cv]) => (
      <Node key={ck} k={ck} label={pretty(ck)} value={cv} onChange={(v) => onChange({ ...value, [ck]: v })} />
    ));
    return root ? <div className="group">{body}</div> : (
      <fieldset className="group">
        <legend>{label}</legend>
        {body}
      </fieldset>
    );
  }
  return <Primitive k={k} label={label} value={value} onChange={onChange} />;
}
