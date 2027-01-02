/* Quote and careers forms.
   Leave FORM_ENDPOINT empty and forms open the visitor's email app with the
   message filled in. Paste a form service URL (Formspree, Basin, your own API)
   and they are sent directly instead. */
const FORM_ENDPOINT = "";
const FORM_EMAIL = "info@sidhucartage.com"; // a form can override this with data-to

{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const NS = "http://www.w3.org/2000/svg";
const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p && p.append(e); return e; };

/* header */
const top = $(".top"), burger = $(".burger");
const stick = () => top.classList.toggle("stuck", scrollY > 24);
addEventListener("scroll", stick, { passive: true }); stick();
const menu = open => { top.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); document.body.style.overflow = open ? "hidden" : ""; };
burger.addEventListener("click", () => menu(!top.classList.contains("open")));
addEventListener("keydown", e => { if (e.key === "Escape" && top.classList.contains("open")) { menu(false); burger.focus(); } });
matchMedia("(min-width:1161px)").addEventListener("change", () => menu(false));

/* Services menu: Escape closes it, moving away re-arms it */
$$(".has").forEach(h => { h.addEventListener("keydown", e => { if (e.key === "Escape") h.classList.add("shut"); }); for (const t of ["pointerleave", "focusout"]) h.addEventListener(t, () => h.classList.remove("shut")); });

/* load builder: 26 pallet positions in a 53-foot trailer */
const load = $("#load");
if (load) {
  const g = $("#pallets"), range = $("#size"), pals = [];
  const pallet = (x, y, back) => {
    const p = el("g", { class: "pal" }, g), c = back ? ["#a97f52", "#97704a", "#7d5b39"] : ["#d3a570", "#c4955f", "#a87a47"];
    for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++) el("rect", { x: x + k * 27, y: y - 33 - r * 25, width: 26, height: 24, fill: c[(r + k) % 2] }, p);
    for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++) el("rect", { x: x + k * 27 + 11, y: y - 33 - r * 25, width: 4, height: 24, fill: "#fff", opacity: .28 }, p);
    el("rect", { x: x - 1, y: y - 8, width: 55, height: 3, fill: c[2] }, p);
    for (const k of [0, 23, 46]) el("rect", { x: x + k, y: y - 5, width: 8, height: 5, fill: c[2] }, p);
    return p;
  };
  const backs = [], fronts = [];
  for (let i = 0; i < 13; i++) backs.push(pallet(344 + i * 64, 226, true));
  for (let i = 0; i < 13; i++) fronts.push(pallet(336 + i * 64, 236, false));
  for (let i = 0; i < 13; i++) pals.push(fronts[i], backs[i]);
  const one = el("g", { class: "pal" }, g);
  el("rect", { x: 346, y: 208, width: 32, height: 28, fill: "#d3a570" }, one); el("rect", { x: 359, y: 208, width: 5, height: 28, fill: "#fff", opacity: .35 }, one);
  const say = n =>
    n === 0 ? ["One carton", "Yes, really. We arrange customized deliveries for shipments of any size, starting with a single small carton.", "Customized delivery"] :
    n < 14 ? [n + (n === 1 ? " pallet" : " pallets"), "Less than truckload. Flexible, cost-effective transportation for shipments that don’t need a full trailer.", "Less than truckload (LTL)"] :
    n < 26 ? [n + " pallets", "At this size it’s worth comparing less than truckload with a dedicated trailer. Ask us to price both.", "Full truckload (FTL)"] :
    ["A full trailer", "Full truckload. An entire trailer dedicated to your shipment.", "Full truckload (FTL)"];
  const draw = () => {
    const n = +range.value, [t, d, s] = say(n);
    pals.forEach((p, i) => p.classList.toggle("on", i < n)); one.classList.toggle("on", n === 0);
    range.style.setProperty("--p", n / 26 * 100 + "%"); range.setAttribute("aria-valuetext", t);
    $("#load-t").textContent = t; $("#load-d").textContent = d;
    $("#load-a").href = "quote.html?" + new URLSearchParams({ service: s, size: t });
    $$(".steps button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.n === n));
  };
  range.addEventListener("input", draw);
  $$(".steps button").forEach(b => b.addEventListener("click", () => { range.value = b.dataset.n; draw(); }));
  draw();
  /* load a few pallets the first time the trailer comes into view */
  if (!calm) {
    let touched = false; range.addEventListener("pointerdown", () => touched = true); range.addEventListener("keydown", () => touched = true);
    $$(".steps button").forEach(b => b.addEventListener("click", () => touched = true));
    const start = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; start.disconnect(); if (touched) return;
      let n = 0; const tick = () => { if (touched) return; range.value = n; draw(); if (n++ < 8) setTimeout(tick, 110); }; tick();
    }, { threshold: .6 });
    start.observe($("#load-svg"));
  }
}

/* industries: the photo follows the row you point at */
$$(".who a").forEach(a => {
  const pick = () => { $$(".who a").forEach(x => x.classList.toggle("on", x === a)); $$(".who .frame img").forEach((im, k) => im.classList.toggle("on", k === +a.dataset.k)); };
  a.addEventListener("pointerenter", pick); a.addEventListener("focus", pick);
});
if ($(".who")) { const warm = new IntersectionObserver(([e]) => { if (e.isIntersecting) { $$(".who img").forEach(i => i.loading = "eager"); warm.disconnect(); } }, { rootMargin: "400px" }); warm.observe($(".who")); }

/* sections ease in as they are reached; anything already visible is left alone */
if (!calm) {
  const seen = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach(({ target: t }) => {
    seen.unobserve(t); t.classList.add("rv-in"); t.classList.remove("rv"); setTimeout(() => t.classList.remove("rv-in"), 900);
  }), { rootMargin: "0px 0px -8% 0px" });
  $$(".head,.tile,.svc,.fleet li,.quad>*,.split li,.stories,.quote,.map,.sheet").filter(e => e.getBoundingClientRect().top > innerHeight).forEach(e => { e.classList.add("rv"); seen.observe(e); });
}

/* phone action bar appears once the first screen is passed */
const bar = $(".bar");
if (bar) { const f = () => bar.classList.toggle("up", scrollY > innerHeight * .8); addEventListener("scroll", f, { passive: true }); f(); }

/* service map */
const map = $("#map");
if (map) {
  const D = JSON.parse($("#map-data").textContent), C = D.cities;
  const lanes = $("#lanes"), dots = $("#dots");
  const side = { Brampton: "l", Vaughan: "l", Burlington: "l", Hamilton: "l", Waterloo: "l", Barrie: "l", Timmins: "l", Sudbury: "l", Windsor: "b", Sarnia: "l", Trenton: "b", Kingston: "b", Cornwall: "b", Montreal: "t", "Thunder Bay": "b", "Sault Ste. Marie": "b", Winnipeg: "b", "Nova Scotia": "b" };
  const pos = { l: [-13, 5, "end"], r: [13, 5, "start"], b: [0, 26, "middle"], t: [0, -14, "middle"] };
  const city = {};
  for (const n in C) {
    const g = el("g", { class: "city" + (n === "Brampton" ? " hub" : "") }, dots), [x, y, a] = pos[side[n] || "r"];
    el("circle", { r: n === "Brampton" ? 8 : 5 }, g); el("text", { x, y, "text-anchor": a }, g).textContent = n; city[n] = g;
  }
  dots.append(city.Brampton);
  const near = D.regions.flatMap(r => r.lanes.map(l => ({ id: r.id, l })));
  const paths = near.map(({ id, l: [a, b] }) => {
    const [x1, y1] = C[a], [x2, y2] = C[b], k = .12;
    return { id, e: el("path", { class: "lane", d: `M${x1} ${y1}Q${(x1 + x2) / 2 + (y2 - y1) * k} ${(y1 + y2) / 2 - Math.abs(x2 - x1) * k} ${x2} ${y2}` }, lanes) };
  });
  let view = null, raf, cur = "all";
  const key = ["Brampton", "Montreal", "Thunder Bay", "Winnipeg", "Nova Scotia", "Timmins", "Windsor", "Sudbury"];
  const apply = v => {
    view = v; map.setAttribute("viewBox", v.map(n => n.toFixed(2)).join(" "));
    const k = v[2] / map.clientWidth; for (const n in C) city[n].setAttribute("transform", `translate(${C[n]}) scale(${k})`);
  };
  const target = names => {
    const W = map.clientWidth, H = map.clientHeight, xs = names.map(n => C[n][0]), ys = names.map(n => C[n][1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const px = Math.min(100, W * .26), py = 64, w = Math.max((x1 - x0) * W / (W - 2 * px), (y1 - y0) * H / (H - 2 * py) * W / H, 30), h = w * H / W;
    return [(x0 + x1) / 2 - w / 2, (y0 + y1) / 2 - h / 2, w, h];
  };
  const show = (id, now) => {
    if (!map.clientWidth || !map.clientHeight) return;
    cur = id; const r = D.regions.find(r => r.id === id), names = r ? [...new Set(["Brampton", ...r.cities])] : Object.keys(C);
    for (const n in C) { city[n].classList.toggle("on", names.includes(n)); city[n].classList.toggle("nolabel", !r && (!key.includes(n) || (map.clientWidth < 600 && ["Timmins", "Sudbury", "Windsor"].includes(n)))); }
    paths.forEach(p => p.e.classList.toggle("on", !r || p.id === id));
    $$(".regions button").forEach(b => b.setAttribute("aria-pressed", b.dataset.r === id));
    const to = target(names), from = view; cancelAnimationFrame(raf);
    if (now || calm || !from) return apply(to);
    const t0 = performance.now(), ease = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
    const cx = v => v[0] + v[2] / 2, cy = v => v[1] + v[3] / 2;
    const step = t => {
      const p = Math.min(1, (t - t0) / 850), e = ease(p), w = from[2] * (to[2] / from[2]) ** e;
      const q = Math.abs(to[2] - from[2]) < 1 ? e : (w - from[2]) / (to[2] - from[2]);
      const h = w * to[3] / to[2]; apply([cx(from) + (cx(to) - cx(from)) * q - w / 2, cy(from) + (cy(to) - cy(from)) * q - h / 2, w, h]);
      if (p < 1) raf = requestAnimationFrame(step); else apply(to);
    };
    raf = requestAnimationFrame(step);
  };
  $$(".regions button").forEach(b => b.addEventListener("click", () => show(b.dataset.r === cur ? "all" : b.dataset.r)));
  const ro = new ResizeObserver(() => show(cur, true)); ro.observe(map);
}

/* forms */
const q = new URLSearchParams(location.search);
$$("form[data-subject]").forEach(form => {
  const status = $(".status", form), to = form.dataset.to || FORM_EMAIL;
  for (const n of ["from", "to", "service", "size"]) if (q.get(n) && form.elements[n]) form.elements[n].value = q.get(n);
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const rows = $$("[name]", form).filter(i => i.type !== "radio" || i.checked).filter(i => i.value.trim()).map(i => [i.dataset.l, i.value.trim()]);
    if (FORM_ENDPOINT) {
      status.textContent = "Sending…";
      try {
        const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ to, subject: form.dataset.subject, ...Object.fromEntries(rows) }) });
        if (!r.ok) throw 0;
        status.textContent = "Thanks, we have your request and will be in touch."; form.reset();
      } catch { status.textContent = `That didn’t send. Please email ${to} or call 905-595-0401.`; }
      return;
    }
    location.href = `mailto:${to}?subject=${encodeURIComponent(form.dataset.subject)}&body=${encodeURIComponent(rows.map(r => r.join(": ")).join("\r\n"))}`;
    status.textContent = `Your email app should now be open with everything filled in. Press send to finish. If nothing opened, email ${to} or call 905-595-0401.`;
  });
});
}
