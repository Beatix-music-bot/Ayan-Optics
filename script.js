const PHONE = "919064741156";
const $ = id => document.getElementById(id);
const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Lens on / off */
const hero = $("hero");
const lb = $("lensBtn");
if (hero && lb) {
  lb.onclick = () => {
    const on = lb.getAttribute("aria-pressed") !== "true";
    lb.setAttribute("aria-pressed", String(on));
    hero.classList.toggle("off", !on);
    lb.textContent = on ? "Lens on · tap to take it off" : "Lens off · tap to put it back on";
  };
}

/* Frame cards: WhatsApp inquiry links and tap-through arrows */
document.querySelectorAll(".ask").forEach(a => {
  a.href = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent("Hi Ayan Optics, do you have " + a.dataset.q + " in stock? I’d like to see the options.");
});

const rail = $("rail");
const prevBtn = $("prev");
const nextBtn = $("next");
const go = d => {
  if (!rail || !rail.firstElementChild) return;
  rail.scrollBy({
    left: d * (rail.firstElementChild.offsetWidth + 16),
    behavior: reduce() ? "auto" : "smooth"
  });
};
if (prevBtn) prevBtn.onclick = () => go(-1);
if (nextBtn) nextBtn.onclick = () => go(1);

/* Visit helper */
const val = n => {
  const c = document.querySelector('input[name="' + n + '"]:checked');
  return c ? c.value : "";
};

function msg() {
  const w = val("why");
  const t = val("when");
  const bn = $("bn");
  const n = bn ? bn.value.trim() : "";
  if (!w || !t) return "";
  return [
    "Hi Ayan Optics, I’d like to visit.",
    "Situation: " + w,
    "Preferred time: " + t,
    n ? "Name: " + n : ""
  ].filter(Boolean).join("\n");
}

function upd() {
  const m = msg();
  const pv = $("pv");
  const send = $("send");
  if (pv) pv.textContent = m || "Your message will appear here once you choose a situation and a time.";
  if (send) send.disabled = !m;
}

document.querySelectorAll('input[name="why"],input[name="when"]').forEach(i => {
  i.onchange = upd;
});

const bnInput = $("bn");
if (bnInput) bnInput.oninput = upd;

const sendBtn = $("send");
if (sendBtn) {
  sendBtn.onclick = () => {
    const m = msg();
    if (!m) return;
    const a = document.createElement("a");
    a.href = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(m);
    a.target = "_blank";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };
}

/* Open / closed status, in shop time (India) */
function nowMin() {
  try {
    const p = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "numeric",
      hourCycle: "h23"
    }).formatToParts(new Date());
    const g = t => +p.find(x => x.type === t).value;
    return g("hour") * 60 + g("minute");
  } catch (e) {
    const d = new Date();
    return d.getHours() * 60 + d.getMinutes();
  }
}

function status() {
  const m = nowMin();
  const O = 540;
  const C = 1320;
  let t, s;
  if (m >= O && m < C) {
    s = C - m <= 60 ? "soon" : "open";
    t = (s === "soon" ? "Closing soon" : "Open now") + " · closes at 10:00 pm";
  } else {
    s = "closed";
    t = m < O ? "Closed · opens today at 9:00 am" : "Closed · opens tomorrow at 9:00 am";
  }
  document.querySelectorAll("[data-status]").forEach(e => {
    e.textContent = t;
    e.dataset.state = s;
  });
}

status();
setInterval(status, 60000);

/* Copy address / phone */
let ct;
document.querySelectorAll("[data-copy]").forEach(b => {
  b.onclick = async () => {
    const text = b.dataset.copy;
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (e) {
      try {
        const t = document.createElement("textarea");
        t.value = text;
        t.setAttribute("readonly", "");
        t.style.cssText = "position:fixed;opacity:0";
        document.body.appendChild(t);
        t.select();
        ok = document.execCommand("copy");
        t.remove();
      } catch (e2) {}
    }
    const f = $("cpy");
    if (f) {
      f.textContent = ok ? b.dataset.what + " copied." : "Could not copy automatically. Please copy: " + text;
      clearTimeout(ct);
      ct = setTimeout(() => {
        f.textContent = "";
      }, 4000);
    }
  };
});
