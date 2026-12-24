/* The Animator's Nivel-grade templates (job 2, Dec 16, 2026, Claude).
 *
 * The model never writes CSS or JavaScript for a standard build. It sends a
 * small "site-json" fill (business facts, words in EN and ES, photo URLs,
 * which story to tell), and AnimatorTemplates.assemble(fill) turns it into a
 * finished single-file site with craft that is already proven: separate phone
 * and desktop layouts, a scroll story scene, kinetic headline, timed
 * showcase, flow field band, filmstrip, full EN/ES, sticky call bar, privacy
 * and terms, reduced motion, content visible without scripts.
 *
 * Quality comes from here and from the checker, not from the free model.
 *
 *   AnimatorTemplates.assemble(fill) -> { html, warnings[] }  (throws on unusable fill)
 *   AnimatorTemplates.TRADES  -> per-trade story, wordmark object, Lab picks
 *   AnimatorTemplates.schemaText() -> the fill format, for the brain
 *
 * Free stack: vanilla only, Google Fonts, no libraries.
 */
(function (root) {
  "use strict";

  /* ---------------- trades: the Lab picker ---------------- */
  /* story: "sketch" = line drawing turns into the real finished photo as you
     scroll (builders, remodelers, painters). "wipe" = the same place dirty,
     a seam travels with the scroll and leaves it clean (cleaning trades).
     lab: the Animation Lab techniques that fit this trade, best first.
     never: Lab techniques that must not go on this trade's client site. */
  var NEVER_ON_CLIENT = ["Psychedelic", "Datamosh", "Retro VHS", "ASCII art", "Pixel art", "Teletext", "Web 1.0", "Y2K chrome", "Memphis", "Op art",
    "Comic book", "Clay 3D", "Origami", "Thermal camera", "1-bit dither", "Spirograph", "Word art", "Collage", "Text scramble", "Scroll film"];
  var TRADES = {
    "remodeling":       { story: "sketch", mark: "bar",   accent: "#c9a46a", lab: ["Blueprint", "Pinned Scroll Storytelling", "Before/after slider", "Timed showcase", "Kinetic type", "Isometric"] },
    "painting":         { story: "sketch", mark: "drop",  accent: "#d9785b", lab: ["Pinned Scroll Storytelling", "Kinetic type", "Before/after slider", "Timed showcase", "Liquid morph"] },
    "roofing":          { story: "sketch", mark: "bar",   accent: "#b8873f", lab: ["Blueprint", "Topographic", "Pinned Scroll Storytelling", "Timed showcase", "Split-flap"] },
    "tile":             { story: "sketch", mark: "bar",   accent: "#8fa6a0", lab: ["Blueprint", "Isometric", "Pinned Scroll Storytelling", "Filmstrip"] },
    "landscaping":      { story: "sketch", mark: "leaf",  accent: "#7fa05a", lab: ["Topographic", "Pinned Scroll Storytelling", "Timed showcase", "Filmstrip", "Particles"] },
    "tree service":     { story: "sketch", mark: "leaf",  accent: "#6f9a52", lab: ["Topographic", "Pinned Scroll Storytelling", "Timed showcase", "Count-up stats (real numbers only)"] },
    "fencing":          { story: "sketch", mark: "bar",   accent: "#a68a64", lab: ["Blueprint", "Pinned Scroll Storytelling", "Filmstrip"] },
    "hvac":             { story: "sketch", mark: "ring",  accent: "#6fa8c9", lab: ["Blueprint", "Isometric", "Timed showcase", "Split-flap"] },
    "pressure washing": { story: "wipe",   mark: "drop",  accent: "#4fb6d0", lab: ["Wash wipe", "Before/after slider", "Pixel Dissolve Transition", "Timed showcase", "Flow field"] },
    "cleaning":         { story: "wipe",   mark: "drop",  accent: "#7cc4b8", lab: ["Before/after slider", "Wash wipe", "Timed showcase", "Glass sheen sweep"] },
    "pool":             { story: "wipe",   mark: "drop",  accent: "#3fa7c8", lab: ["Wash wipe", "Liquid morph", "Before/after slider", "Timed showcase"] },
    "auto detailing":   { story: "wipe",   mark: "drop",  accent: "#c2c7cc", lab: ["Wash wipe", "Polish-a-hood", "Light painting", "Before/after slider", "Glass sheen sweep", "Flow field"] },
    "mechanic":         { story: "sketch", mark: "ring",  accent: "#d0a24a", lab: ["Blueprint", "Isometric", "Timed showcase", "Split-flap"] },
    "barber":           { story: "sketch", mark: "bar",   accent: "#c7a26b", lab: ["Kinetic type", "Timed showcase", "Neon glow (sparingly)", "Filmstrip"] },
    "salon":            { story: "sketch", mark: "dot",   accent: "#c99a9a", lab: ["Spin machine", "Timed showcase", "Kinetic type", "Filmstrip"] },
    "restaurant":       { story: "sketch", mark: "dot",   accent: "#d2774a", lab: ["Spin machine (menu)", "Timed showcase", "Hand-drawn", "Filmstrip"] },
    "bakery":           { story: "sketch", mark: "dot",   accent: "#d7a46f", lab: ["Hand-drawn", "Paper cutout", "Timed showcase", "Filmstrip"] },
    "other":            { story: "sketch", mark: "dot",   accent: "#c9a46a", lab: ["Pinned Scroll Storytelling", "Kinetic type", "Timed showcase", "Flow field"] }
  };
  function tradeOf(t) {
    t = String(t || "").toLowerCase();
    if (TRADES[t]) return t;
    var keys = Object.keys(TRADES);
    for (var i = 0; i < keys.length; i++) if (t.indexOf(keys[i]) >= 0 || keys[i].indexOf(t) >= 0 && t.length > 3) return keys[i];
    if (/wash|presi/.test(t)) return "pressure washing";
    if (/clean|limpi/.test(t)) return "cleaning";
    if (/detail/.test(t)) return "auto detailing";
    if (/paint|pint/.test(t)) return "painting";
    if (/roof|tech/.test(t)) return "roofing";
    if (/lawn|garden|jard/.test(t)) return "landscaping";
    if (/remodel|kitchen|bath|cocina|constru/.test(t)) return "remodeling";
    if (/a\/?c|air|aire/.test(t)) return "hvac";
    if (/pizza|food|comida|taco|cafe/.test(t)) return "restaurant";
    return "other";
  }

  var FONT_PAIRS = {
    "editorial":  { display: "Bricolage Grotesque", dispW: "600;800", body: "Inter", ital: "Instrument Serif" },
    "classic":    { display: "DM Serif Display", dispW: "400", body: "Inter", ital: "DM Serif Display" },
    "warm":       { display: "Fraunces", dispW: "600;800", body: "Inter", ital: "Fraunces" },
    "modern":     { display: "Archivo", dispW: "700;900", body: "Inter", ital: "Instrument Serif" }
  };
  var THEMES = {
    "charcoal": { ink: "#141517", ink2: "#1c1d20", paper: "#efede8", paper2: "#e4e1da", stone: "#9c988f", dark: true },
    "plaster":  { ink: "#f3f0ea", ink2: "#e9e4da", paper: "#191a17", paper2: "#2a2b26", stone: "#6d695f", dark: false }
  };

  /* ---------------- validation helpers ---------------- */
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }
  function str(v, max) {
    var s = String(v == null ? "" : v).replace(/\s+/g, " ").trim(), m = max || 400;
    if (s.length <= m) return s;
    /* Run 7 (Dec 18, 2026): the old hard slice cut captions mid-word
       ("starting price per 6-inc", "starting price for multi"). Cut at
       the last space that keeps most of the budget instead; only one
       unbroken word longer than the budget is still cut hard. */
    /* Run 34 (Dec 20, 2026): the 60% condition goes. Run 34 shipped
       captions cut mid-word again — "eco-friendl", "Fil", "for t" —
       every one a window whose last space sat at or under 60% of the
       budget (a spaceless run of hyphenated compounds, a short first
       word), where the old rule kept the hard slice and cut inside a
       word. The cut now ALWAYS lands on the last space inside the
       budget, however early it sits, and trailing punctuation comes
       off as before; the hard slice remains only for the run-7 case
       that has no space at all — one unbroken word longer than the
       budget, which has no boundary to cut on. A caption that loses
       more of its tail to an early space is a shorter caption; a
       caption cut inside a word is a broken one. */
    var cut = s.slice(0, m), sp = cut.lastIndexOf(" ");
    if (sp > 0) cut = cut.slice(0, sp).replace(/[\s,;:.]+$/, "");
    return cut;
  }
  function bi(v, max, fallbackEn, fallbackEs) {
    var en = "", es = "";
    if (v && typeof v === "object") { en = str(v.en, max); es = str(v.es, max); }
    else if (typeof v === "string") { en = str(v, max); }
    if (!en && fallbackEn) en = fallbackEn;
    if (!es && fallbackEs) es = fallbackEs;
    return { en: en, es: es || en };
  }
  /* R30-BEGIN capfix */
  /* Run 37 (Dec 21, 2026): a caption arriving cut mid-word —
     the barber build's story caption read "Your style, our
     p". No cap in this file can produce that: every text cap
     routes through str() above, which has landed on word
     boundaries since round 34, and the only hard slice left
     is a single space-free token longer than its budget. The
     cut therefore arrives inside the fill, upstream of the
     frame. What the frame can do is refuse to ship the
     fragment: a line whose last word is one stray lowercase
     letter that is not a real one-letter word (a, y, o, e, u
     are; a capital letter is a label and stands) loses the
     stray letter, and the line is closed with a period if it
     has no ending punctuation — the caption is shortened at
     a word boundary and the sentence is completed, which is
     the only honest repair for text whose tail is gone.
     Applied where captions enter: the story beats and every
     photo's alt pair (photo() below). A line that is only
     the stray letter becomes empty. */
  function capComplete(s) {
    s = String(s == null ? "" : s);
    if (!s) return s;
    s = dangleTrim(s); /* R32: the function-word cut heals here too — beats and alts enter through this function */
    if (!s) return s;
    var m = /^(.*?)(\S+)([.!?…]*)$/.exec(s.trim());
    if (!m) return s;
    var bare = m[2].replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g, "");
    if (bare.length !== 1) return s;
    if (bare !== bare.toLowerCase()) return s;
    if ({ a: 1, y: 1, o: 1, e: 1, u: 1 }[bare]) return s;
    var head = m[1].replace(/[\s,;:]+$/, "");
    if (!head) return "";
    return /[.!?…]$/.test(head) ? head : head + ".";
  }
  /* R30-END capfix */
  /* R32-BEGIN dangleheal: Run 39 (Dec 21, 2026) — the mid-phrase
     stop is still alive (pressure cleaning, bakery twice): prose
     arrives cut at a function word ("Fast, hassle-free service
     with." was run 33's shape). The checker BLOCKs the shape
     (dangling-end), but assembly had no heal for it: the caption
     completer above covers only the stray-single-letter cut, and the R30
     hero heal trims a dangling lede only at three words or fewer.
     A longer truncated line therefore blocked, the model failed
     to repair it inside two QC rounds, and the card landed
     not-ready. dangleTrim is the assembly heal, mirroring the
     checker's own word set and exemptions: trailing function
     words come off at any length, the remainder is closed as the
     finished line it now is (a period for prose; headlines and
     titles take no terminal period), a short imperative keeps
     its tail exactly as the checker's FRAG_VERB exemption keeps
     it, and a line that is nothing but function words becomes
     empty. Applied where prose enters: hero headline and lede,
     service and process text, price notes, the section titles,
     and — through the caption completer — the story beats and photo alts.
     Service NAMES are never touched (a name is a label, and the
     checker exempts it the same way). */
  var DANGLE_HEAL = { with: 1, the: 1, a: 1, an: 1, and: 1, or: 1, for: 1, to: 1, of: 1, in: 1, on: 1, at: 1, by: 1, from: 1,
                      de: 1, con: 1, y: 1, o: 1, en: 1, para: 1, por: 1, el: 1, la: 1, los: 1, las: 1, un: 1, una: 1, al: 1, del: 1 };
  var FRAG_VERB_HEAL = { book: 1, call: 1, get: 1, try: 1, taste: 1, see: 1, visit: 1, order: 1, reserva: 1, llama: 1, pide: 1, prueba: 1, ven: 1, descubre: 1, conoce: 1 };
  function dangleBare(t) { return String(t || "").replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g, "").toLowerCase(); }
  function dangleTrim(s, noPeriod) {
    s = String(s == null ? "" : s);
    var t = s.trim();
    if (!t) return s;
    var toks = t.split(/\s+/);
    if (toks.length < 2) return s;
    if (!DANGLE_HEAL[dangleBare(toks[toks.length - 1])]) return s;
    if (toks.length <= 3 && FRAG_VERB_HEAL[dangleBare(toks[0])]) return s;
    while (toks.length && DANGLE_HEAL[dangleBare(toks[toks.length - 1])]) toks.pop();
    if (!toks.length) return "";
    var joined = toks.join(" ");
    if (noPeriod) return joined.replace(/[.!?…]+$/, "");
    return /[.!?…]$/.test(joined) ? joined : joined + ".";
  }
  function healBi(pair) { if (!pair) return pair; pair.en = dangleTrim(pair.en); pair.es = dangleTrim(pair.es); return pair; }
  function healBiTitle(pair) { if (!pair) return pair; pair.en = dangleTrim(pair.en, true); pair.es = dangleTrim(pair.es, true); return pair; }
  /* R32-END dangleheal */
  function url(u) {
    u = String(u || "").trim();
    if (!/^https:\/\/[^\s"'<>]+$/i.test(u)) return "";
    return u;
  }
  function hex(h, fb) { return /^#[0-9a-f]{6}$/i.test(String(h || "")) ? String(h) : fb; }
  /* Run 11 (Dec 19, 2026): a fill price can arrive already carrying the
     starting-price marker ("From $199", "Desde $89"). The frame adds its
     own From/Desde when it renders a service price, so an unstripped
     marker doubled on the page: "From from $199" in the visible text,
     "Desde From $199" in the Spanish string. Strip the marker here, at
     the one place every price enters the frame, in either language,
     however many times it was repeated. */
  function cleanPrice(v, max) {
    var s = str(v, max + 26);
    var prev;
    /* Run 13 (Dec 19, 2026): fills also arrive as "Starting at $49.99"
       (ES: "A partir de $49.99") — the same starting-price marker in
       longer words. It was never stripped, so the frame's own marker
       landed on top: "From Starting at $49.99" / "Desde Starting at
       $49.99". Strip it here too, in the same repeat loop, so any
       stack of markers ("From Starting at …") comes off whole.
       Run 15 (Dec 19, 2026): the same marker in one more wording,
       "Starting from $200" (run 15 prompt 6's cards stacked it over
       the frame's "From"), joins the strip set. Its ES twin was
       checked for in templates.js, checker.js and brain.txt: "A
       partir de" is the only ES long form anywhere in the codebase,
       already stripped since run 13. */
    do { prev = s; s = s.replace(/^\s*(?:from|desde|starting\s+at|starting\s+from|starting\s+price|starts\s+at|starts\s+from|a\s+partir\s+de|precio\s+inicial)\s*:\s*/i, "").replace(/^\s*(?:from|desde|starting\s+at|starting\s+from|starting\s+price|starts\s+at|starts\s+from|a\s+partir\s+de|precio\s+inicial)\s+/i, ""); } while (s !== prev);
    /* Run 17 (Dec 19, 2026): the starting-price wording also arrives
       trailing the amount inside the price string itself (prompt 6
       rendered "From $2,500 starting price" under the frame's own
       marker), and a price can be only that wording ("Starting
       price" with no amount), which is not a price at all. The
       trailing phrase comes off here; a marker-only remainder
       becomes "" so no layer prints it as a price.
       Run 18 (Dec 19, 2026): the trailing strip covers the whole
       marker phrase set, not just "starting price" — a price string
       that ends "…$120 starting at" would otherwise print the marker
       twice, once as the frame's From and once as its own tail. */
    s = s.replace(/\s+(?:starting\s+at|starting\s+from|starting\s+price|starts\s+at|starts\s+from|a\s+partir\s+de|precio\s+inicial)[\s.:]*$/i, "");
    /* Run 23 (Dec 20, 2026): three more shapes the strips above miss,
       all from run 22. (a) The amount written twice with the marker
       between them — site 7's draft carried "$45 Desde $45", which
       passed every strip (the marker is neither at the head nor the
       tail) and printed the amount twice on the price row with the
       frame's own marker on top. A price string that is exactly
       amount + marker + the SAME amount is one price written twice:
       it collapses to the amount. Different amounts are a range or
       a different price and are left alone. (b) A bare marker word
       trailing the amount — "$45 desde" (site 7's checker flag: the
       Spanish price backwards) and its EN twin "$45 from". The
       multi-word trailing strip cannot include the bare words (in
       heading prose a trailing "from" can be real wording), but this
       function only ever sees price strings, where an amount
       followed by desde/from is the backwards shape and nothing
       else: it comes off, and the frame's marker restores the
       correct order. (c) The trailing strip now loops, so a doubled
       tail ("…$120 starting at starting price") comes off whole. */
    var prevT;
    do { prevT = s; s = s.replace(/\s+(?:starting\s+at|starting\s+from|starting\s+price|starts\s+at|starts\s+from|a\s+partir\s+de|precio\s+inicial)[\s.:]*$/i, ""); } while (s !== prevT);
    var sand = /^\s*(\$\s*\d[\d,]*(?:\.\d{1,2})?)\s+(?:from|desde|starting\s+at|starting\s+from|starting\s+price|starts\s+at|starts\s+from|a\s+partir\s+de|precio\s+inicial)\s+(\$\s*\d[\d,]*(?:\.\d{1,2})?)\s*$/i.exec(s);
    if (sand && amtOf(sand[1]) !== null && amtOf(sand[1]) === amtOf(sand[2])) s = sand[1];
    s = s.replace(/(\$\s*\d[\d,]*(?:\.\d{1,2})?)\s+(?:desde|from)[\s.:]*$/i, "$1");
    /* R33 (Dec 21, 2026): run 40's bakery rows carried TWO
       figures in one price string — "From $12.00 | 3.50" (a
       stray bare decimal after a pipe) and "From $199 | Desde
       $250" (the price restated in the other language, at a
       different amount, which the same-amount sandwich above
       could not collapse). A price is ONE amount: when a pipe
       is followed by anything amount-like (a $ figure, a bare
       decimal, or a marker word), everything from the pipe is
       a restatement and comes off; and a marker + second
       amount after the first amount — piped or not — comes
       off the same way, whatever the second amount says. A
       dash range ("$199 - $299") carries no marker and no
       pipe, and is untouched. */
    var pipeAt = s.indexOf("|");
    if (pipeAt > 0 && /\$|\d+\.\d{2}|\b(?:from|desde|starting|starts|a\s+partir|precio)\b/i.test(s.slice(pipeAt + 1))) s = s.slice(0, pipeAt).replace(/[\s:;,.-]+$/, "");
    s = s.replace(/^\s*(?:(?:from|desde|starting\s+at|starting\s+from|starting\s+price|starts\s+at|starts\s+from|a\s+partir\s+de|precio\s+inicial)\s+)?(\$\s*\d[\d,]*(?:\.\d{1,2})?)\s+(?:from|desde|starting\s+at|starting\s+from|starting\s+price|starts\s+at|starts\s+from|a\s+partir\s+de|precio\s+inicial)\s+\$[\s\S]*$/i, "$1");
    if (markerOnly(s)) return "";
    return str(s, max);
  }
  /* Run 13 (Dec 19, 2026): a price string with no amount in it ("Call
     for quote", "Priced per job") is not a starting price, so the frame
     must never hang its From/Desde marker on it — run 13's Spanish view
     read "Desde Call for quote". An amount is a $ figure, a decimal
     figure, or a number with a currency word. */
  function priceHasAmount(s) {
    return /\$\s*\d/.test(s) || /\b\d[\d,]*\.\d{2}\b/.test(s) || /\b\d+\s*(?:dollars|dólares|dolares|usd)\b/i.test(s);
  }
  /* Run 14 (Dec 19, 2026): one price marker per card, on the price line
     only. Fills also park the marker in a card's other fields — a prices
     note that is just "Starting at" stacked over a "From $149" price, a
     service text that opens "Desde $45 | …" over its own "Desde $45"
     price line — and a service price can be only the marker words,
     with no amount at all ("Starting at" rendered bare over a text
     that ends "Call for details."). markerOnly spots the marker-only
     string; scrubPriceHead removes a price-head repetition from a
     name/note/text, and only ever runs on a card that renders its own
     marked price, so the marker survives exactly once, attached to
     the price itself. Mid-prose price mentions are untouched.
     Run 17 (Dec 19, 2026): "Starting price" / "Precio inicial" join
     the marker set — prompt 1's prices notes were exactly that
     wording, stacked as an eyebrow over each "From $X" line. Same
     rule as "Starting at": on a card that renders a marked price,
     the wording survives only on the price line, as the marker.
     Run 20 (Dec 19, 2026): "Starts at" / "Starts from" join the set.
     Run 19 prompt 1's fill wrote the marker in the third person —
     a wording no pattern in the set matched — so every one of its
     price cards (poster skeleton) printed "Starts at" AND "From
     $99". The set lives in exactly ten alternations in this file
     (cleanPrice head and tail, markerOnly, scrubPriceHead,
     headAmtOf); the new pair was added to all ten, so "Starts at"
     now has exact parity with "Starting at" in every carrier. The
     poster connection was coincidence: the price line is built by
     the one shared svcPriceSpan and the prices list renders in
     assemble() itself, so no skeleton has its own price path — the
     run's only poster build was simply the one fill that used the
     new wording. */
  function markerOnly(s) {
    return /^\s*(?:from|desde|starting\s+at|starting\s+from|starting\s+price|starts\s+at|starts\s+from|a\s+partir\s+de|precio\s+inicial)[\s.:|–—-]*$/i.test(String(s || ""));
  }
  function scrubPriceHead(s) {
    var out = String(s || "");
    if (markerOnly(out)) return "";
    out = out.replace(/\s*\|\s*(?:from|desde|starting\s+at|starting\s+from|starting\s+price|starts\s+at|starts\s+from|a\s+partir\s+de|precio\s+inicial)\s+\$\s*\d[\d.,]*/gi, "");
    out = out.replace(/^\s*(?:from|desde|starting\s+at|starting\s+from|starting\s+price|starts\s+at|starts\s+from|a\s+partir\s+de|precio\s+inicial)(?:\s+\$\s*\d[\d.,]*)?\s*(?:\||[-–—:])\s*/i, "");
    out = out.replace(/^\s*(?:from|desde|starting\s+at|starting\s+from|starting\s+price|starts\s+at|starts\s+from|a\s+partir\s+de|precio\s+inicial)\s+\$\s*\d[\d.,]*\s+/i, "");
    /* Run 16 prompt 5 (Dec 19, 2026): the marker can be followed by a
       unit instead of an amount ("Starting at per slice" on a card
       whose price line reads "From $3"): every pattern above needs an
       amount or a separator after the marker, so that shape survived.
       This scrubber only ever runs on a card that renders a marked
       price, so a leading marker phrase at the head comes off
       whatever follows it. Head only: a marker phrase mentioned
       mid-sentence is content, not a price marker, and stays. */
    out = out.replace(/^\s*(?:from|desde|starting\s+at|starting\s+from|starting\s+price|starts\s+at|starts\s+from|a\s+partir\s+de|precio\s+inicial)\s+/i, "");
    /* Run 18 prompt 5 (Dec 19, 2026): the marker also arrives at the
       END of a card heading ("Custom Cake Starting At" over a price
       line reading "From $120") — every pattern above works at the
       head or around an amount, so the trailing phrase survived. A
       trailing marker phrase (the multi-word set, optionally after a
       separator) comes off the same way. Only the multi-word phrases
       strip at the tail: a bare trailing "from"/"desde" can be real
       wording ("Fresh From The Oven" keeps its shape because the
       phrase set needs the full marker), and a marker phrase followed
       by an amount ("…starting at $45") is a price mention, not a
       stray marker, and stays. A heading that is ONLY a marker
       phrase was already reduced to "" by the markerOnly check at
       the top; the callers keep the original name in that case (see
       the prices and services normalize), so the card never loses
       its heading — that shape is a fill-data problem, stated in the
       round-18 fix report. */
    out = out.replace(/\s*(?:\||[-–—:])?\s*(?:starting\s+at|starting\s+from|starting\s+price|starts\s+at|starts\s+from|a\s+partir\s+de|precio\s+inicial)\s*$/i, "");
    return out.replace(/\s{2,}/g, " ").trim();
  }
  /* Run 15 (Dec 19, 2026): prompt 7's salon shipped a second "Desde"
     per service — one line read "Desde $45 al servicio" and the price
     row read "Desde / $45 / por servicio". Round 14 scrubbed a
     service's name and text only when the service carried its own
     priced amount, and never touched the service price's own unit
     tail. Two carriers survived: (1) a service with NO price of its
     own whose text opens with the marked price the prices list also
     renders; (2) a service price that carries its unit inside the
     string ("$45 al servicio") while the prices list renders the
     same service's same amount with its own unit ("por servicio").
     amtOf pulls the numeric amount out of a price string so the two
     presentations can be recognized as the same price. */
  function amtOf(s) {
    var m = /\$\s*(\d[\d,]*(?:\.\d{1,2})?)/.exec(String(s || ""));
    if (!m) m = /(\d[\d,]*(?:\.\d{1,2})?)\s*(?:dollars|dólares|dolares|usd)\b/i.exec(String(s || ""));
    return m ? parseFloat(m[1].replace(/,/g, "")) : null;
  }
  function headAmtOf(s) {
    var m = /^\s*(?:from|desde|starting\s+at|starting\s+from|starting\s+price|starts\s+at|starts\s+from|a\s+partir\s+de|precio\s+inicial)\s+(.+)$/i.exec(String(s || ""));
    return m ? amtOf(m[1]) : null;
  }
  /* a scrubbed remainder that is only a unit fragment ("al servicio",
     "per visit") is not a description: the line goes away entirely */
  function unitFragment(s) {
    return /^\s*(al|por|per|for|a)\s+[\wáéíóúñü ]{1,26}$/i.test(String(s || "")) && !/\d/.test(String(s || ""));
  }
  /* Run 23 (Dec 20, 2026): a prices note that is only the card's own
     amount restated — "$45.99", "Desde $45.99" — is not a note: run
     22 site 3 shipped exactly that, a bare "$45.99" line over the
     row's own "Desde $45.99", the amount twice on one card. Marker
     words and punctuation are stripped and the remainder must be
     exactly one amount, equal to the card's: a note that says
     anything more ("$45.99 per dozen", "serves 4, $45.99") is real
     copy and stays. */
  function noteIsBareAmount(s, amt) {
    var t = String(s || "").replace(/(?:starting\s+at|starting\s+from|starting\s+price|starts\s+at|starts\s+from|a\s+partir\s+de|precio\s+inicial|from|desde)/gi, " ").replace(/[\s:|–—-]/g, "").replace(/^\.+|\.+$/g, "");
    var m = /^\$(\d[\d,]*(?:\.\d{1,2})?)$/.exec(t);
    return !!m && amt !== null && parseFloat(m[1].replace(/,/g, "")) === amt;
  }
  /* Run 24 (Dec 20, 2026): a prices note that only restates the
     row's own unit is not a note either — run 23 site 8's fill
     parked "per visit" in BOTH the note and the unit field, so
     every row stated the unit twice ("Regular Cleaning — per
     visit — From $120 per visit"). The unit has exactly one home,
     the price line: stated in the unit field, or carried at the
     cleaned price string's own tail ("$120 per visit" with an
     empty unit field). unitTailOf reads that tail conservatively
     (a per/por/al/a connector plus words, no amount, no digit), so
     an amount can never be mistaken for a unit. The comparison is
     per language and normalized (case, spacing, trailing
     punctuation): a note that says anything more ("per visit,
     supplies included") is real copy and stays, and when the row
     renders no unit at all the note is the only statement of it
     and stays. */
  function unitTailOf(price) {
    var m = /\b(?:per|por|al|a)\s+[\wáéíóúñü ]{1,26}$/i.exec(String(price || "").trim());
    if (!m) return "";
    return /\$|\d/.test(m[0]) ? "" : m[0];
  }
  function normUnitText(s) { return String(s || "").toLowerCase().replace(/\s+/g, " ").replace(/[\s.:]+$/, "").trim(); }
  function noteIsUnit(note, unit, price) {
    var n = normUnitText(note);
    if (!n) return false;
    var u = normUnitText(unit) || normUnitText(unitTailOf(price));
    return !!u && n === u;
  }
  /* Run 25 (Dec 20, 2026): the unit stated in the NAME as well.
     Run 24 site 5 rendered "Pastelito (per dozen) — From $30 per
     dozen" and run 25 site 5 "Dozen Cuban Pastelitos — From $18
     per dozen": the fill wrote the unit into the price row's name
     — as a trailing parenthetical, or as the unit's own head noun
     opening the name — and the row then stated it twice, once in
     the name and once on the price line where it belongs. The
     name side gives: a trailing parenthetical that is exactly the
     row's unit comes off, and a leading word that is exactly the
     unit's head noun comes off, with a Spanish "de" after it
     ("Docena de Pastelitos"). (Run 32 narrowed the leading-word
     strip to dozen/docena only — see the note inside.) The
     comparison is the row's rendered unit (the unit field, or the
     price string's own tail, as in noteIsUnit), per language and
     normalized. A name whose unit-like word matches no unit on
     the row is the name and stays whole. */
  function nameUnitDedupe(name, unit, price) {
    var s = String(name || "");
    var u = normUnitText(unit) || normUnitText(unitTailOf(price));
    if (!u || !s) return s;
    var par = /\s*\(([^()]*)\)\s*$/.exec(s);
    if (par && normUnitText(par[1]) === u) return s.slice(0, par.index).replace(/\s+$/, "");
    /* Run 32 (Dec 20, 2026): the leading-word strip is closed
       to the quantity words it was pinned for. Run 32 P1's price
       row "Roof Cleaning — From $299 per roof" rendered the name
       as just "Cleaning": the unit's head noun ("roof", off
       "per roof") matched the name's first word and the strip
       ate a word that belongs to the service itself. The strip
       was proven only for a dozen-style quantity restated as the
       name's first word ("Dozen Cuban Pastelitos" at "per
       dozen"), so only dozen/docena (either language, singular
       or plural) may strip now. Any other unit's head noun —
       roof, service, visit — is part of the name until the
       business says otherwise: "Roof Cleaning" keeps its roof.
       The trailing-parenthetical rule above is unchanged: it
       fires only on the unit stated exactly, in brackets. */
    var head = u.split(" ").pop();
    if (head && /^(dozen|dozens|docena|docenas)$/.test(head)) {
      var words = s.split(/\s+/);
      if (words.length > 1 && words[0].toLowerCase().replace(/[^a-záéíóúñü]/gi, "") === head) {
        words.shift();
        if (/^de$/i.test(words[0] || "")) words.shift();
        if (words.join(" ").trim()) return words.join(" ");
      }
    }
    return s;
  }
  /* Run 27 (Dec 20, 2026): the row's own price stated inside
     its NAME. Run 27 site 3's topping row shipped the name
     "Topping Extra + $1.5 por topping" over a price line
     reading "Desde $1.50 cada uno" — the amount twice, the
     unit twice — and nothing caught it: scrubPriceHead only
     strips a MARKER phrase (and only on marked cards), and
     nameUnitDedupe compares whole shapes (a trailing
     parenthetical equal to the unit, the unit's head noun
     opening the name), never a price fragment parked mid-name.
     priceHeadScrub is the name-side guard for the prices list:
     a $ amount (or the dollars-word form) EQUAL to the row's
     own amount comes out of the name, with any unit phrase
     riding on it ("por topping" after "$1.5" is part of the
     fragment, not of the name), and a trailing unit phrase
     that restates the row's unit comes off the tail. What
     survives is the service words. It runs on every row whose
     price carries an amount, marked or not — the amount and
     the unit have exactly one home, the price line, on an
     exact client price too. Two things are NOT duplication
     and stay: an amount that differs from the row's own (a
     service literally named for another price, "The $5 Shave"
     on a $25 row, is the name), and a unit phrase the row
     does not state. If the scrub would empty the name, the
     original stands — the row filter drops a nameless row,
     and losing the row over a fragment would be worse. */
  function unitTailStrip(s, u) {
    var words = String(s || "").split(/\s+/);
    var uw = u.split(" ");
    for (var extra = 1; extra >= 0; extra--) {
      var n = uw.length + extra;
      if (words.length <= n) continue; /* keep at least one name word */
      var tail = words.slice(words.length - n).map(function (w) { return w.toLowerCase().replace(/[^a-záéíóúñü0-9]/gi, ""); }).join(" ");
      /* Run 33 (Dec 20, 2026): a ONE-WORD unit never strips
         as a bare tail. Run 33 site 8's row "Standard
         Cleaning" carried the unit as the bare word
         "cleaning", and the extra-0 comparison below matched
         the name's own last word against it — the heading
         rendered as "Standard", the service's defining word
         eaten by its unit. A single bare noun at the end of
         a name is the name (Cleaning, Wash, Cut) until the
         row states it as a phrase: the extra-1 path still
         strips an explicit unit phrase riding the tail
         ("Standard Cleaning per cleaning" loses its last
         two words), and a multiword unit ("per slice",
         "por porción") still strips whole, exactly as
         round 27 pinned. This is the tail-side twin of
         round 32's leading-strip closure in nameUnitDedupe. */
      if ((tail === u && !(extra === 0 && uw.length === 1)) || (extra === 1 && tail.replace(/^(per|por|al|a) /, "") === u)) return words.slice(0, words.length - n).join(" ");
    }
    return s;
  }
  function priceHeadScrub(name, unit, price) {
    var s = String(name || "");
    if (!s || !priceHasAmount(price)) return s;
    var out = s, rowAmt = amtOf(price);
    if (rowAmt !== null) {
      var frag = function (m, amt) { return parseFloat(String(amt).replace(/,/g, "")) === rowAmt ? " " : m; };
      out = out.replace(/[\s+|:\-–—]*\$\s*(\d[\d,]*(?:\.\d{1,2})?)(?:\s*(?:dollars|dólares|dolares|usd)\b)?\s*((?:per|por|al|a)\s+[\wáéíóúñü]+(?:\s+[\wáéíóúñü]+)?)?(?=\s*(?:$|[|:\-–—]))/gi, frag);
      out = out.replace(/[\s+|:\-–—]*\$\s*(\d[\d,]*(?:\.\d{1,2})?)(?:\s*(?:dollars|dólares|dolares|usd)\b)?/gi, frag);
      out = out.replace(/[\s+|:\-–—]*(\d[\d,]*(?:\.\d{1,2})?)\s+(?:dollars|dólares|dolares|usd)\b\s*((?:per|por|al|a)\s+[\wáéíóúñü]+(?:\s+[\wáéíóúñü]+)?)?(?=\s*(?:$|[|:\-–—]))/gi, frag);
      out = out.replace(/[\s+|:\-–—]*(\d[\d,]*(?:\.\d{1,2})?)\s+(?:dollars|dólares|dolares|usd)\b/gi, frag);
    }
    var u = normUnitText(unit) || normUnitText(unitTailOf(price));
    if (u) out = unitTailStrip(out, u);
    out = out.replace(/\s{2,}/g, " ").replace(/^[\s+|:\-–—]+|[\s+|:\-–—]+$/g, "").trim();
    return out || s;
  }
  /* Run 25 (Dec 20, 2026): a page title never ends mid-phrase.
     Run 25 site 4's title was "Hialeah Barber Shop · Welcome to"
     — the fill's kicker was the fragment "Welcome to", and the
     title, which is name + kicker, ended on it. A title tail that
     IS a dangling fragment (a greeting with nothing after it) or
     ENDS on one (a trailing preposition, conjunction or article,
     EN or ES) is dropped whole and the title falls back to the
     frame's own kicker form, city + trade — the same fallback
     bi() uses for a missing kicker. A complete tail, greeting
     included ("Welcome to Hialeah"), is the site's own wording
     and stays byte for byte. The hero kicker is not touched:
     "WELCOME TO" over a poster photo is a design element there;
     only the title's tail is guarded. */
  var TITLE_DANGLING = { to: 1, of: 1, the: 1, a: 1, an: 1, and: 1, or: 1, for: 1, in: 1, on: 1, at: 1, by: 1, with: 1, from: 1,
                         de: 1, en: 1, con: 1, para: 1, por: 1, y: 1, o: 1, el: 1, la: 1, los: 1, las: 1, un: 1, una: 1, al: 1, del: 1 };
  function titleTail(tail, fallback) {
    var s = String(tail || "").replace(/\s+/g, " ").trim();
    if (!s) return fallback;
    if (/^(welcome to|welcome|bienvenidos? a|bienvenidos?)$/i.test(s)) return fallback;
    var last = s.split(" ").pop().toLowerCase().replace(/[^a-záéíóúñü&]/gi, "");
    if (last === "&" || TITLE_DANGLING[last]) return fallback;
    return s;
  }
  function scrubBi(b) { return { en: scrubPriceHead(b.en), es: scrubPriceHead(b.es) }; }
  function photo(p) {
    if (!p) return null;
    if (typeof p === "string") p = { url: p };
    var u = url(p.url || p.src);
    if (!u) return null;
    var a0 = bi(p.alt, 160);
    return { url: u, alt: { en: capComplete(a0.en), es: capComplete(a0.es) } };
  }
  /* Run 34 (Dec 20, 2026): a photo's identity for the no-repeat
     registers is its URL without the query string or fragment.
     The stock libraries serve one photo at many sizes — the same
     picture as ?w=1600 on one placement and ?w=800 on another —
     and both registers keyed on the full string saw two different
     photos where the page showed one picture twice (run 34: the
     contact block re-showed the story's house photo, a services
     photo and the hero on sites 1, 3 and 7, every one past both
     registers). Rendering keeps the URL exactly as given; only
     the register keys are normalized, in the taken register and
     in the assembly audit alike. */
  function pkey(p) { return p ? String(p.url || "").split(/[?#]/)[0] : ""; }
  function digits(s) { return String(s || "").replace(/\D/g, ""); }
  function telHref(phone) { var d = digits(phone); if (d.length === 10) d = "1" + d; return d.length >= 11 ? "tel:+" + d : ""; }
  function t2(b, tag, cls, extra) { /* bilingual element */
    return "<" + tag + (cls ? ' class="' + cls + '"' : "") + (extra || "") + ' data-en="' + esc(b.en) + '" data-es="' + esc(b.es) + '">' + esc(b.en) + "</" + tag + ">";
  }
  function img(p, cls, eager, extra) {
    return '<img' + (cls ? ' class="' + cls + '"' : "") + ' src="' + esc(p.url) + '" alt="' + esc(p.alt.en) + '" data-en-alt="' + esc(p.alt.en) + '" data-es-alt="' + esc(p.alt.es) +
      '" loading="' + (eager ? "eager" : "lazy") + '" decoding="async" crossorigin="anonymous"' + (extra || "") + '>';
  }

  /* ---------------- wordmark: a mark chip, then the whole name ---------------- */
  function wordmark(name, mark, idx, plain) {
    /* R33 (Dec 21, 2026): the mark is its own chip BEFORE the
       name, never a letter of it. The old shape wrapped one
       letter in an aria-hidden span and drew the trade shape
       over it; in run 40's renders the shape ate the letter
       on 7 of 8 previews ("iami Pressure Wash Co.", "scend
       Auto Care", "ade & Beard", "oral Salon"), and a
       plain-text reader lost the letter entirely. The chip is
       an EMPTY aria-hidden square carrying the shape; the name
       beside it is whole, plain text in .wm-name, so nothing
       can cover a letter and nothing hides from a reader.
       idx/mark_letter is no longer consulted: no letter is
       special any more. plain (R32) still wins when the accent
       cannot read against the surface: clean text, no chip. */
    if (plain) return esc(name);
    return '<span class="wm-mark wm-' + mark + '" aria-hidden="true"></span><span class="wm-name">' + esc(name) + "</span>";
  }

  function schemaText() {
    return [
      'Reply with ONE ```site-json block (no html) for a standard business site. Fields:',
      '{ "template":"story", "sample":true|false, "lang_default":"en"|"es",',
      '  "business":{ "name":"", "trade":"remodeling|painting|roofing|tile|landscaping|tree service|fencing|hvac|pressure washing|cleaning|pool|auto detailing|mechanic|barber|salon|restaurant|bakery|other",',
      '    "city":"", "phone":"", "whatsapp_verified":false, "email":"", "hours":{"en":"","es":""}, "area":{"en":"","es":""} },',
      '  "look":{ "theme":"charcoal|plaster", "fonts":"editorial|classic|warm|modern", "accent":"#rrggbb", "mark_letter":0, "bg":"auto|waves|sweep|sparkle|float|drift|none", "trail":"auto|line|sparkle|bubble|spark|none" },',
      '  (bg and trail: leave "auto" and the app picks by trade: waves only for water trades, light sweep for detailing and barbers, sparkles for nails and beauty, floating shapes for bakeries and landscaping, color drift for the rest; the trail follows the mouse on computers. Pick another only when Seba asks.)',
      '  "look.moves": ["table","...",...] = the 3D moves this page is made of, in page order. YOU choose them to fit this business, and choose a different mix from the last site you made. Take one from each group:',
      '    light on the 3D table: noon-to-night (dinner places) | candlelight (bars, fine dining) | morning-to-gold (breakfast, bakeries, outdoor work) | daylight (cleaning, health, beauty);',
      '    photo story: burn (grill, fire, welding) | wash (water, cars, pools) | brush (paint, beauty) | one-light (a hanging bulb lights the photos one by one on a dark wall: electricians, remodeling, bars) | unveil (loose cloth is pulled off each photo: painters, detailing, furniture, salons) | fly-through (the camera flies between the photos: landscaping, roofing, tile, fitness);   prices: sparks (list with a line of sparks) | tilt-cards (cards that lean in 3D);',
      '    steps: notes (paper notes on a rail) | stack (sheets on a pile);   last: clock (the customer turns a clock and it writes the text message). Example: "moves":["table","noon-to-night","burn","sparks","notes","clock"].',
      '    On the table every service comes in on its own scroll, so name real things: for food, name the actual dish (ribeye, tacos, salmon, cheesecake) and the app lays that dish on the table; for other trades the service photo lies there. For food put "price" on each dish when prices are known or it is a sample.',
      '  "hero":{ "kicker":{"en":"","es":""}, "headline":{"en":"","es":""}, "sub":{"en":"","es":""}, "photo":{"search":"3 to 6 words","alt":{"en":"","es":""}} },',
      '  A photo is {"search":"3 to 6 plain words naming what the picture shows, the trade\'s own subject (lawn mower striped grass, not happy worker)","alt":{...}}. The app finds a real photo for each search, never the same one twice. Use {"url":"https://..."} only for photos Seba gave you. Do not send [PHOTO: ...] lines in TEMPLATE MODE.',
      '  "story":{ "mode":"sketch|wipe", "title":{"en":"","es":""}, "before":{photo, wipe only: the SAME place dirty}, "after":{photo},',
      '    "beats":[{"en":"","es":""},{"en":"","es":""},{"en":"","es":""}] },',
      '  "services":[ {"name":{"en":"","es":""}, "text":{"en":"","es":""}, "photo":{...}, "price":"only if Seba gave it"} ]  (3 to 5),',
      '  "process":[ {"title":{"en":"","es":""}, "text":{"en":"","es":""}} ]  (exactly 3),',
      '  "gallery":[ {photo}, ... ]  (0 or 3 to 8),',
      '  "prices":[ {"name":{"en":"","es":""}, "note":{"en":"","es":""}, "price":"$189", "unit":{"en":"per month","es":"al mes"}, "from":true} ]  (near the bottom. A real client: ONLY prices Seba gave. A sample or test build ("sample":true) with no prices from Seba: 3 to 5 realistic example starting prices for this trade in this city, "from":true. Seba rule, Dec 18),',
      '  "contact":{ "title":{"en":"","es":""}, "web3forms":true|false } }',
      'Rules: every text in both languages, natural Latin American Spanish. Photos real: the business\'s own first, then Pexels; https only. No invented facts. Words only from what Seba gave you or plain service descriptions.'
    ].join("\n");
  }

  /* ---------------- layout skeletons (run 18, Dec 19, 2026) ----------------
     Seba: the sites look amazing but they are repeats of each other;
     every site must be different. Three skeletons that differ in real
     structure — hero treatment, section order, service presentation,
     animation set — not color or font swaps:
       showcase: split hero with the kinetic headline and the hero
         signature, marquee, story, timed service showcase, flow-field
         process, filmstrip, prices, contact.
       poster:   full-bleed photo hero (ken burns, headline over the
         photo), service photo cards, story, prices, flat process,
         gallery grid, contact. No marquee, no showcase timer, no
         flow field.
       ledger:   editorial text hero with a wide photo banner under
         it, story, timeline process, services as ledger rows with
         small thumbs, filmstrip, prices, contact. No marquee, no
         kinetic headline.
     Every rule that grades a build (prices, claims, city, labels,
     language) runs on the normalized fill BEFORE this choice or on
     text and attributes AFTER it, and the section shells keep their
     ids and the price line its exact markup, so the same fill checks
     identically under all three.
     The pick: a first build derives from its own inputs (name,
     trade, city). A build whose identity differs from the previous
     assemble in this page session steps to a DIFFERENT skeleton (by
     one or two, hash-chosen), so consecutive builds never share one;
     re-assembling the same build (a QC re-render of the same fill)
     keeps its skeleton. The choice is stamped on the page as
     data-skeleton so batch runs can grade variety.
     Run 20 (Dec 19, 2026): the rotation state now also lives in the
     app's own localStorage (key animator_skel_v1 — the same store
     the app keeps its chat, keys and brain choice in), so it
     survives the fresh page session every live build starts in:
     run 19 graded 7 of 8 builds on one skeleton because each build
     ran in a fresh session whose memory started empty and the hash
     alone picked the same skeleton for most trades. The record
     carries the last build's key and pick (the rotation steps from
     it) plus a small per-build map, so a build re-assembled in a
     later session (a stored chat re-rendered, a QC re-render after
     a reload) keeps the skeleton it first shipped with. A
     re-assembly never moves the rotation: only a genuinely new
     build steps it. Every storage access is guarded — storage
     missing, blocked, corrupted or legacy-shaped degrades to the
     old session-only behavior and can never break a build. An
     explicit opts.skeleton still bypasses storage entirely, so
     tests stay hermetic. */
  var SKEL_IDS = ["showcase", "poster", "ledger"];
  var SKEL_LS = "animator_skel_v1", SKEL_SEEN_MAX = 60;
  var lastSkelKey = null, lastSkelIdx = -1, skelSeen = {}, skelLoaded = false;
  function skelLoad() {
    skelLoaded = true;
    try {
      var raw = localStorage.getItem(SKEL_LS);
      if (!raw) return;
      var v = JSON.parse(raw);
      if (!v || typeof v !== "object") return;
      if (v.last && typeof v.last.k === "string" && (v.last.i === 0 || v.last.i === 1 || v.last.i === 2)) { lastSkelKey = v.last.k; lastSkelIdx = v.last.i; }
      if (v.seen && typeof v.seen === "object") for (var k in v.seen) { var i = v.seen[k]; if (typeof k === "string" && (i === 0 || i === 1 || i === 2)) skelSeen[k] = i; }
    } catch (e) { /* corrupted or unavailable storage: session-only behavior */ }
  }
  function skelSave() {
    try { localStorage.setItem(SKEL_LS, JSON.stringify({ last: lastSkelKey === null ? null : { k: lastSkelKey, i: lastSkelIdx }, seen: skelSeen })); } catch (e) {}
  }
  function pickSkeleton(opts, key) {
    if (opts && SKEL_IDS.indexOf(opts.skeleton) >= 0) return opts.skeleton;
    if (!skelLoaded) skelLoad();
    if (typeof skelSeen[key] === "number") return SKEL_IDS[skelSeen[key]]; /* this build already has its skeleton: re-assembly changes nothing */
    var h = 0;
    for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
    if (lastSkelIdx < 0) lastSkelIdx = h % 3;
    else if (key !== lastSkelKey) lastSkelIdx = (lastSkelIdx + 1 + (h % 2)) % 3;
    lastSkelKey = key;
    skelSeen[key] = lastSkelIdx;
    var keys = Object.keys(skelSeen);
    if (keys.length > SKEL_SEEN_MAX) { var drop = {}; keys.slice(0, keys.length - SKEL_SEEN_MAX).forEach(function (k) { drop[k] = 1; }); var kept = {}; keys.forEach(function (k) { if (!drop[k]) kept[k] = skelSeen[k]; }); skelSeen = kept; }
    skelSave();
    return SKEL_IDS[lastSkelIdx];
  }

  /* ---------------- intro variety (run 25, Dec 20, 2026) ----------------
     Seba, watching run 24 live: "the beginning is nice but its
     just like the other ones — switch up the intros a bit in each
     one; every website has to have a different touch each; and
     every website depending what they're for, they have their
     touch that matches their job." Run 25 measured the gap: the
     three skeletons each had ONE hero opening, so openings came
     in three families and consecutive builds could share one
     (sites 1 and 2 were both showcase, word-by-word headline,
     photo beside). Now every skeleton carries TWO intro
     treatments, and the pair (skeleton + intro) rotates with the
     same discipline as the skeleton pick — a per-build record in
     the app's own localStorage (animator_intro_v1) plus the last
     pair, so a re-assembly keeps its opening, a genuinely new
     build never repeats the previous build's opening, and an
     explicit opts.intro bypasses storage for tests. The pick
     falls back to the build's own hash when storage is missing
     or wiped, so two different businesses still land on
     different openings more often than not; the guarantee (no
     consecutive repeat) is as strong as the storage the door
     gives the app, exactly like the skeleton rotation's.
       showcase: kinetic (the word-by-word headline rise) /
         letters (the headline arrives letter by letter and the
         photo slides in from the side)
       poster:   bleed (full-bleed photo, copy over it) /
         split (photo panel on the right, copy on a solid panel)
       ledger:   editorial (text first, photo banner under) /
         framed (the photo first, in an accent frame, text under)
     On top of the treatment, every opening carries its trade's
     flavor — a reveal motion dealt by trade from FLAVOR_BY (a
     wash wipe for the water trades, a diagonal razor pass for
     the barber, a soft blur settle for food, a rise for green
     and beauty, a sheen sweep for shine trades, a focus pull
     (blur to sharp) for the build trades, a plain fade as the
     fallback) — stamped on
     the hero as data-flavor and applied by the CSS below, so a
     barber opening moves like a barber opening even when it
     shares a skeleton and a treatment with the site before it. */
  var INTRO_IDS = { showcase: ["kinetic", "letters"], poster: ["bleed", "split"], ledger: ["editorial", "framed"] };
  var FLAVOR_BY = { "pressure washing": "wash", "cleaning": "wash", "pool": "wash",
                    "barber": "razor",
                    "bakery": "soften", "restaurant": "soften", "painting": "soften",
                    "salon": "rise", "landscaping": "rise", "tree service": "rise", "fencing": "rise",
                    "auto detailing": "sheen", "mechanic": "sheen",
                    "remodeling": "focus", "roofing": "focus", "tile": "focus", "hvac": "focus",
                    "other": "fade" };
  var INTRO_LS = "animator_intro_v1", INTRO_SEEN_MAX = 60;
  var lastIntroPair = "", introSeen = {}, introLoaded = false;
  function introLoad() {
    introLoaded = true;
    try {
      var raw = localStorage.getItem(INTRO_LS);
      if (!raw) return;
      var v = JSON.parse(raw);
      if (!v || typeof v !== "object") return;
      if (typeof v.last === "string") lastIntroPair = v.last;
      if (v.seen && typeof v.seen === "object") for (var k in v.seen) { if (typeof k === "string" && typeof v.seen[k] === "string") introSeen[k] = v.seen[k]; }
    } catch (e) { /* corrupted or unavailable storage: session-only behavior */ }
  }
  function introSave() {
    try { localStorage.setItem(INTRO_LS, JSON.stringify({ last: lastIntroPair, seen: introSeen })); } catch (e) {}
  }
  function pickIntro(opts, key, skeleton) {
    var list = INTRO_IDS[skeleton] || INTRO_IDS.showcase;
    if (opts && list.indexOf(opts.intro) >= 0) return opts.intro;
    if (!introLoaded) introLoad();
    if (typeof introSeen[key] === "string" && list.indexOf(introSeen[key]) >= 0) return introSeen[key]; /* this build already has its opening */
    var h = 0;
    for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
    var idx = h % list.length;
    if (skeleton + ":" + list[idx] === lastIntroPair) idx = (idx + 1) % list.length; /* never the previous build's opening */
    introSeen[key] = list[idx];
    lastIntroPair = skeleton + ":" + list[idx];
    var keys = Object.keys(introSeen);
    if (keys.length > INTRO_SEEN_MAX) { var drop = {}; keys.slice(0, keys.length - INTRO_SEEN_MAX).forEach(function (k) { drop[k] = 1; }); var kept = {}; keys.forEach(function (k) { if (!drop[k]) kept[k] = introSeen[k]; }); introSeen = kept; }
    introSave();
    return list[idx];
  }

  /* ---------------- opening variety (run 26, Dec 20, 2026) ----------------
     Run 26 measured why the openings above never registered: every
     build, whatever skeleton or intro treatment it was dealt,
     opened with the SAME full-screen name reveal the page's
     runtime builds (the .intro curtain: dark screen, the name's
     letters arriving one by one, then the curtain lifts). The
     dealt treatments and the trade flavors played behind that
     shared splash, under it, so a visitor's first two seconds
     were identical on all eight sites. The splash layer itself
     is dealt now, in three treatments that differ in what a
     visitor SEES in those first two seconds:
       curtain:  the name reveal, as it was — dark screen,
                 letters arriving one by one, tagline, lift.
       photo:    no name screen at all — the hero photo fills
                 the screen, the name rides small in the corner,
                 then the photo panel wipes away into the hero.
       together: no separate screen — a clear veil lifts in
                 about a second while the name and the hero rise
                 together underneath it.
     The pick mirrors pickIntro's discipline exactly: a per-build
     record in localStorage (animator_opening_v1) plus the last
     opening dealt, so a re-assembly of a build keeps its
     opening, a new build never repeats the previous build's
     opening, and an explicit opts.opening bypasses storage for
     tests. The trade's flavor rides the splash itself: the
     runtime stamps it as data-flavor on the opening layer and
     the opening CSS below gives each flavor its own way in and
     out (a wash wipes sideways, a razor cuts diagonally, a
     soften blurs away, a rise lifts, a sheen sweeps light
     across, a focus pulls sharp), so the touch that matches the
     trade is the first thing a visitor sees, not a detail
     buried under a shared screen. The page stamps data-opening
     beside data-skeleton, assemble returns it, and the app
     prints it in batch mode as "[test only] intro: <opening>"
     so a batch run can grade openings by name. */
  var OPENING_IDS = ["curtain", "photo", "together"];
  var OPENING_LS = "animator_opening_v1", OPENING_SEEN_MAX = 60;
  var lastOpening = "", openingSeen = {}, openingLoaded = false;
  function openingLoad() {
    openingLoaded = true;
    try {
      var raw = globalThis.localStorage && globalThis.localStorage.getItem(OPENING_LS);
      if (!raw) return;
      var d = JSON.parse(raw);
      if (d && typeof d === "object") {
        if (typeof d.last === "string") lastOpening = d.last;
        if (d.seen && typeof d.seen === "object") openingSeen = d.seen;
      }
    } catch (e) { /* storage off or corrupt: this session's memory still rotates */ }
  }
  function openingSave() {
    try { if (globalThis.localStorage) globalThis.localStorage.setItem(OPENING_LS, JSON.stringify({ last: lastOpening, seen: openingSeen })); } catch (e) {}
  }
  function pickOpening(opts, key) {
    if (opts && OPENING_IDS.indexOf(opts.opening) >= 0) return opts.opening;
    if (!openingLoaded) openingLoad();
    if (typeof openingSeen[key] === "string" && OPENING_IDS.indexOf(openingSeen[key]) >= 0) return openingSeen[key];
    var h = 0;
    for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
    var idx = h % OPENING_IDS.length;
    if (OPENING_IDS[idx] === lastOpening) idx = (idx + 1) % OPENING_IDS.length; /* never the previous build's opening */
    openingSeen[key] = OPENING_IDS[idx];
    lastOpening = OPENING_IDS[idx];
    var keys = Object.keys(openingSeen);
    if (keys.length > OPENING_SEEN_MAX) { var drop = {}; keys.slice(0, keys.length - OPENING_SEEN_MAX).forEach(function (k) { drop[k] = 1; }); var kept = {}; keys.forEach(function (k) { if (!drop[k]) kept[k] = openingSeen[k]; }); openingSeen = kept; }
    openingSave();
    return OPENING_IDS[idx];
  }

  /* ---------------- dealt palette (run 27, Dec 20, 2026) ----------------
     Seba, reviewing a run 26 site himself: "the color combination
     doesnt match." The frame's answer is to stop letting color
     arrive piecemeal — the trade's old constant, or whatever hex
     a fill happened to carry in look.accent — and DEAL one
     coordinated palette per build, the way skeletons are dealt.
     A palette is a pair of tones from one family (acc, the
     primary every accent on the page already reads through
     var(--acc), and acc2, its deeper companion, read through
     var(--acc2) by the background treatments and gradient
     stops). Every accent surface — the strip, the eyebrow
     kicks, the buttons, the price figures, the seams, the
     splash, the footer wordmark mark — reads those two
     variables and nothing else, so a site can only ever wear
     one palette. The deal mirrors pickSkeleton's discipline: a
     per-build record in localStorage (animator_palette_v2)
     plus the last palette dealt, so a re-assembly keeps its
     palette, a genuinely new build never repeats the previous
     build's palette, and an explicit opts.palette (a palette
     name) bypasses storage for tests. The first deal in a fresh
     store starts from the trade's home palette (the family its
     old trade accent belonged to); after that the rotation
     steps, so consecutive builds differ whatever their trades.
     look.accent is still accepted in a fill but no longer read:
     color is the frame's call now, like the skeleton. */
  var PALETTES = [
    { name: "gold",   acc: "#c9a46a", acc2: "#9c7a3f" },
    { name: "copper", acc: "#d2774a", acc2: "#a8542c" },
    { name: "ocean",  acc: "#4fb6d0", acc2: "#2e87a3" },
    { name: "sage",   acc: "#7fa05a", acc2: "#5c7a3c" },
    { name: "rose",   acc: "#c99a9a", acc2: "#a06e6e" },
    /* Run 29 (Dec 20, 2026): silver's old tones (#b9bfc7 /
       #878e99) sat within a few points of neutral — run 29's
       barber read as monochrome black/white/grey, no accent at
       all. Silver is now a steel blue with real saturation
       (acc diff 56, acc2 diff 67), still the cool metal family
       auto detailing calls home, but unmistakably a color. The
       assembly guard below holds every palette to the same
       floor, so a future palette edit cannot deal a neutral
       accent again. */
    { name: "silver", acc: "#8fb4c7", acc2: "#5d84a0" }
  ];
  var PALETTE_BY_NAME = {};
  PALETTES.forEach(function (p) { PALETTE_BY_NAME[p.name] = p; });
  var PALETTE_HOME = { "remodeling": "gold", "roofing": "gold", "barber": "gold", "mechanic": "gold", "fencing": "gold", "other": "gold",
                       "painting": "copper", "restaurant": "copper",
                       "pressure washing": "ocean", "pool": "ocean", "cleaning": "ocean", "hvac": "ocean",
                       "landscaping": "sage", "tree service": "sage", "tile": "sage",
                       "salon": "rose", "bakery": "rose",
                       "auto detailing": "silver" };
  /* Run 30 (Dec 20, 2026): every trade's home SET — its home
     palette plus its two near neighbors in the palette order.
     The deal below never leaves the set: variety rotates
     INSIDE it. One deliberate exception to pure adjacency:
     sage's forward neighbor in the wheel is rose, and rose is
     the pink family runs 29 and 30 both watched landscaping
     get exiled to — sage's set takes silver, the other cool
     neighbor, instead. Rose still deals to its own home
     trades (salon, bakery) exactly as before. */
  var PALETTE_HOME_SETS = {
    "gold": ["gold", "copper", "silver"],
    "copper": ["copper", "gold", "ocean"],
    "ocean": ["ocean", "copper", "sage"],
    "sage": ["sage", "ocean", "silver"],
    "rose": ["rose", "sage", "silver"],
    /* Run 35 (Dec 21, 2026): silver's set drops rose and
       takes ocean. Silver is auto detailing's home (and only
       auto detailing's), and run 35's detailing build drew
       rose on the rotation's second deal — the pink family on
       a car-detailing site, the same exile round 30 fixed for
       landscaping by taking sage's set off rose. The exception
       now covers both: no trade whose work is vehicles or
       yards can be dealt the pink family. Silver's set is its
       home, gold (its wheel neighbor) and ocean (the other
       cool family, steel blue's own kin). Rose's home trades
       (salon, bakery) keep their set exactly as before. */
    "silver": ["silver", "gold", "ocean"]
  };
  /* Run 32 (Dec 20, 2026): the record's key is v2 now. The
     round-24 deal (home sets, per-trade rotation) replaced the
     deal the v1 records were written for; a legacy record's
     last/seen state describes deals under the old rules and
     must not steer the new deal, so the new deal starts from a
     fresh key and v1 records are simply never read again. The
     record's shape is unchanged, and paletteLoad's tolerance
     for older shapes inside a v2 record still applies. */
  var PALETTE_LS = "animator_palette_v2", PALETTE_SEEN_MAX = 60;
  var lastPaletteKey = null, lastPaletteIdx = -1, paletteSeen = {}, paletteTradeSeen = {}, paletteTradeCount = {}, paletteLoaded = false;
  function paletteLoad() {
    paletteLoaded = true;
    try {
      var raw = localStorage.getItem(PALETTE_LS);
      if (!raw) return;
      var v = JSON.parse(raw);
      if (!v || typeof v !== "object") return;
      if (v.last && typeof v.last.k === "string" && typeof v.last.i === "number" && PALETTES[v.last.i]) { lastPaletteKey = v.last.k; lastPaletteIdx = v.last.i; }
      if (v.seen && typeof v.seen === "object") for (var k in v.seen) { if (typeof k === "string" && PALETTE_BY_NAME[v.seen[k]]) paletteSeen[k] = v.seen[k]; }
      if (v.trades && typeof v.trades === "object") for (var t in v.trades) { if (typeof t === "string" && v.trades[t]) paletteTradeSeen[t] = 1; }
      if (v.counts && typeof v.counts === "object") for (var t2 in v.counts) { var n2 = parseInt(v.counts[t2], 10); if (typeof t2 === "string" && n2 > 0) paletteTradeCount[t2] = n2; }
      /* a record written before per-trade counts existed: a
         trade already served counts as one deal served, so its
         next deal rotates to a neighbor instead of restarting
         the set at home. */
      for (var t3 in paletteTradeSeen) { if (!paletteTradeCount[t3]) paletteTradeCount[t3] = 1; }
    } catch (e) { /* corrupted or unavailable storage: session-only behavior */ }
  }
  function paletteSave() {
    try { localStorage.setItem(PALETTE_LS, JSON.stringify({ last: lastPaletteKey === null ? null : { k: lastPaletteKey, i: lastPaletteIdx }, seen: paletteSeen, trades: paletteTradeSeen, counts: paletteTradeCount })); } catch (e) {}
  }
  /* the channel spread of a #rrggbb color: how far its strongest
     channel sits from its weakest. Neutrals (greys, near-greys)
     live at 18 and under; every dealt accent sits well above. */
  function accSpread(hexv) {
    var m = /^#([0-9a-f]{6})$/i.exec(String(hexv || ""));
    if (!m) return 0;
    var n = parseInt(m[1], 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return Math.max(r, g, b) - Math.min(r, g, b);
  }
  /* R32-BEGIN wmcontrast: the wordmark's accent letter against
     the surface it stands on (see the wmPlain decision in
     assemble). Relative luminance and the WCAG contrast ratio
     between two #rrggbb colors; unparseable colors read as no
     contrast, so a bad accent falls back to the plain mark. */
  function lumOf(hexv) {
    var m = /^#([0-9a-f]{6})$/i.exec(String(hexv || ""));
    if (!m) return 0;
    var n = parseInt(m[1], 16);
    function ch(c) { c = c / 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
    return 0.2126 * ch((n >> 16) & 255) + 0.7152 * ch((n >> 8) & 255) + 0.0722 * ch(n & 255);
  }
  function contrastOf(a, b) {
    var la = lumOf(a), lb = lumOf(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  }
  /* R32-END wmcontrast */
  function pickPalette(opts, key, trade) {
    if (opts && PALETTE_BY_NAME[opts.palette]) return PALETTE_BY_NAME[opts.palette];
    if (!paletteLoaded) paletteLoad();
    if (typeof paletteSeen[key] === "string" && PALETTE_BY_NAME[paletteSeen[key]]) return PALETTE_BY_NAME[paletteSeen[key]]; /* this build already has its palette */
    var h = 0;
    for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
    var idx;
    var home = PALETTE_BY_NAME[PALETTE_HOME[trade] || "gold"];
    var homeIdx = home ? PALETTES.indexOf(home) : h % PALETTES.length;
    /* Run 30 (Dec 20, 2026): EVERY deal stays home. Round 23's
       weighting only landed a trade home on the first deal of
       a fresh rotation; mid-rotation deals stepped anywhere
       in the wheel, and run 30's landscaping site was dealt
       pink again. Now every deal for a trade is drawn from
       that trade's home set (home plus its two near neighbors,
       PALETTE_HOME_SETS), rotating by the trade's own deal
       count: first deal home, next deal the first neighbor,
       then the second, then home again. The no-consecutive-
       repeat rule still holds across builds: when the set's
       turn lands on the palette the previous build just took,
       the deal advances within the set — a set of three always
       has somewhere to go, so a far palette can never be
       forced. The one case that keeps the previous palette is
       the same build re-dealt under a new key, as before. */
    var setNames = PALETTE_HOME_SETS[home ? home.name : PALETTES[homeIdx].name] || [PALETTES[homeIdx].name];
    var setIdx = [];
    setNames.forEach(function (nm) { var pi = PALETTES.indexOf(PALETTE_BY_NAME[nm]); if (pi >= 0 && setIdx.indexOf(pi) < 0) setIdx.push(pi); });
    if (!setIdx.length) setIdx = [homeIdx];
    var dealtCount = paletteTradeCount[trade] || 0;
    idx = setIdx[dealtCount % setIdx.length];
    if (idx === lastPaletteIdx && key !== lastPaletteKey) idx = setIdx[(dealtCount + 1) % setIdx.length];
    if (idx === lastPaletteIdx && key !== lastPaletteKey && setIdx.length > 1) idx = setIdx[(dealtCount + 2) % setIdx.length];
    if (key === lastPaletteKey && lastPaletteIdx >= 0) idx = lastPaletteIdx; /* the same build re-dealt under an evicted record keeps its palette, as before */
    paletteTradeCount[trade] = (paletteTradeCount[trade] || 0) + 1;
    paletteTradeSeen[trade] = 1;
    lastPaletteKey = key;
    lastPaletteIdx = idx;
    paletteSeen[key] = PALETTES[idx].name;
    var keys = Object.keys(paletteSeen);
    if (keys.length > PALETTE_SEEN_MAX) { var drop = {}; keys.slice(0, keys.length - PALETTE_SEEN_MAX).forEach(function (k) { drop[k] = 1; }); var kept = {}; keys.forEach(function (k) { if (!drop[k]) kept[k] = paletteSeen[k]; }); paletteSeen = kept; }
    paletteSave();
    return PALETTES[idx];
  }

  /* ---------------- living backgrounds (run 27, Dec 20, 2026) ----------------
     Seba, same review: "the background its just empty white we
     gotta add more detail or some type of animations." The
     content sections shipped as flat fills — the dark sections
     flat ink, the light sections (.story, .work) flat #efede8,
     which reads as empty white. Now every build is dealt a
     background TREATMENT from the background-animations study,
     applied as a background-image layer over every content
     section's base color (never instead of it, so the section
     structure and contrast are untouched):
       grain:   a fine film-grain tile over the flat color
                (study technique 8 — detail, no motion).
       drift:   two wide accent-gradient fields sliding very
                slowly (technique 4 — the safest premium look).
       shapes:  soft accent circles drifting on a slow pan
                (technique 3 — friendly trades).
       sparkle: a tiled field of tiny accent/white/ink dots,
                panning slowly (technique 12 — premium dark
                and beauty trades).
       waves:   layered scalloped bands in the accent tones,
                sliding sideways (technique 11 — water trades
                only, per Seba's bakery rule: no water motion
                on a trade with no water).
     The pool is dealt by trade (each pool holds at least three
     treatments, so the rotation always has somewhere to go),
     with the same discipline as the other deals: a per-build
     record in localStorage (animator_bgtreat_v1) plus the last
     treatment dealt, no consecutive repeat, and an explicit
     opts.bgtreat (any known treatment) bypassing storage for
     tests. The page stamps data-bgtreat; the treatment is pure
     CSS (background-image layers + transform-free position
     pans), and the page's existing prefers-reduced-motion rule
     stills every pan, leaving the detail layer. */
  var BGTREATS = ["grain", "drift", "shapes", "sparkle", "waves"];
  var BGTREAT_POOLS = {
    "pressure washing": ["waves", "drift", "grain"], "pool": ["waves", "sparkle", "drift"], "cleaning": ["waves", "shapes", "drift"],
    "auto detailing": ["sparkle", "drift", "grain"], "mechanic": ["grain", "drift", "sparkle"],
    "barber": ["grain", "drift", "sparkle"], "restaurant": ["grain", "shapes", "drift"], "bakery": ["shapes", "drift", "grain"],
    "salon": ["sparkle", "shapes", "drift"], "landscaping": ["shapes", "drift", "grain"], "tree service": ["shapes", "drift", "grain"]
  };
  var BGTREAT_POOL_DEFAULT = ["grain", "drift", "sparkle"];
  var BGTREAT_LS = "animator_bgtreat_v1", BGTREAT_SEEN_MAX = 60;
  var lastBgTreat = "", bgTreatSeen = {}, bgTreatLoaded = false;
  function bgTreatLoad() {
    bgTreatLoaded = true;
    try {
      var raw = localStorage.getItem(BGTREAT_LS);
      if (!raw) return;
      var v = JSON.parse(raw);
      if (!v || typeof v !== "object") return;
      if (typeof v.last === "string") lastBgTreat = v.last;
      if (v.seen && typeof v.seen === "object") for (var k in v.seen) { if (typeof k === "string" && BGTREATS.indexOf(v.seen[k]) >= 0) bgTreatSeen[k] = v.seen[k]; }
    } catch (e) { /* corrupted or unavailable storage: session-only behavior */ }
  }
  function bgTreatSave() {
    try { localStorage.setItem(BGTREAT_LS, JSON.stringify({ last: lastBgTreat, seen: bgTreatSeen })); } catch (e) {}
  }
  function pickBgTreat(opts, key, trade) {
    var pool = BGTREAT_POOLS[trade] || BGTREAT_POOL_DEFAULT;
    if (opts && BGTREATS.indexOf(opts.bgtreat) >= 0) return opts.bgtreat;
    if (!bgTreatLoaded) bgTreatLoad();
    if (typeof bgTreatSeen[key] === "string" && pool.indexOf(bgTreatSeen[key]) >= 0) return bgTreatSeen[key]; /* this build already has its treatment */
    var h = 0;
    for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
    var idx = h % pool.length;
    if (pool[idx] === lastBgTreat) idx = (idx + 1) % pool.length; /* never the previous build's treatment */
    bgTreatSeen[key] = pool[idx];
    lastBgTreat = pool[idx];
    var keys = Object.keys(bgTreatSeen);
    if (keys.length > BGTREAT_SEEN_MAX) { var drop = {}; keys.slice(0, keys.length - BGTREAT_SEEN_MAX).forEach(function (k) { drop[k] = 1; }); var kept = {}; keys.forEach(function (k) { if (!drop[k]) kept[k] = bgTreatSeen[k]; }); bgTreatSeen = kept; }
    bgTreatSave();
    return pool[idx];
  }

  /* ---------------- batch trio registry (R34, Dec 21, 2026) ----------------
     Run 41's variety fault: six of eight prompts announced the
     SAME plan trio (Flow field / Kinetic Type / Timed Showcase).
     The individual pickers only promise "not the previous
     build's pick"; a batch can still deal the same
     skeleton + intro-treatment + background-treatment TRIO to
     several different builds. The registry remembers the
     trios dealt inside a batch window (animator_trio_v1, the
     last 12 builds by key) and, in batch mode only
     (opts.batch — the app passes it under ANIMATOR_BATCH), a
     genuinely new build whose dealt trio is already
     registered under a different build is stepped — first
     through its trade's background pool, then through its
     skeleton's other intro treatment — until the trio is
     unique in the window. Stepped values are written back
     into the pickers' own seen-maps, so a re-assembly of the
     same build deals the same stepped trio. An explicit
     opts pick (skeleton / intro / bgtreat) bypasses the
     registry entirely, so pinned test builds stay hermetic. */
  var TRIO_LS = "animator_trio_v1", TRIO_MAX = 12;
  var trioReg = {}, trioOrder = [], trioLoaded = false;
  function trioLoad() {
    trioLoaded = true;
    try {
      var raw = localStorage.getItem(TRIO_LS);
      if (!raw) return;
      var v = JSON.parse(raw);
      if (!v || !Array.isArray(v)) return;
      v.forEach(function (e) { if (Array.isArray(e) && typeof e[0] === "string" && typeof e[1] === "string") { trioReg[e[0]] = e[1]; trioOrder.push(e[0]); } });
    } catch (e) { /* corrupted or unavailable storage: session-only behavior */ }
  }
  function trioSave() {
    try { localStorage.setItem(TRIO_LS, JSON.stringify(trioOrder.map(function (k) { return [k, trioReg[k]]; }))); } catch (e) {}
  }
  function trioUsed(trio, exceptKey) {
    for (var k in trioReg) { if (k !== exceptKey && trioReg[k] === trio) return k; }
    return null;
  }

  /* ---------------- opening variation (run 27, Dec 20, 2026) ----------------
     Run 27's top defect: the three openings rotate by name, but
     every site dealt the same treatment opens identically —
     every "photo" site on a black screen with the name at
     bottom-left, both "together" sites overflowing, both
     "curtain" sites missing a letter. Three treatments is not
     "a different touch on every site." Each treatment now deals
     a VARIATION with it: an axis (the direction the curtain's
     letters travel, the corner the photo's name chip anchors
     to, the side the together veil's name aligns to) crossed
     with a pace (swift / classic / lush — the timing feel).
     The signature is treatment + "/" + variation, e.g.
     "photo/br-swift"; the page stamps data-ovariant beside
     data-opening, the runtime cfg carries it, and the batch
     diagnostics line prints the full signature so a run can
     measure openings properly. The deal keeps the family
     discipline: a per-build record (animator_openingvar_v1)
     plus the last variation dealt PER TREATMENT, so two builds
     sharing a treatment never share its variation back to back
     either, and an explicit opts.openingVar bypasses storage
     for tests. */
  var OPENING_VARS = {
    curtain: ["up-swift", "down-classic", "left-lush", "right-classic", "up-lush", "down-swift", "left-classic", "right-lush"],
    photo: ["bl-classic", "br-swift", "tr-lush", "bl-swift", "br-lush", "tr-classic"],
    together: ["center-classic", "left-swift", "right-lush", "center-lush", "left-classic", "right-swift"]
  };
  var OPENINGVAR_LS = "animator_openingvar_v1", OPENINGVAR_SEEN_MAX = 60;
  var openingVarSeen = {}, openingVarLast = {}, openingVarLoaded = false;
  function openingVarLoad() {
    openingVarLoaded = true;
    try {
      var raw = globalThis.localStorage && globalThis.localStorage.getItem(OPENINGVAR_LS);
      if (!raw) return;
      var d = JSON.parse(raw);
      if (d && typeof d === "object") {
        if (d.seen && typeof d.seen === "object") openingVarSeen = d.seen;
        if (d.last && typeof d.last === "object") openingVarLast = d.last;
      }
    } catch (e) { /* storage off or corrupt: this session's memory still rotates */ }
  }
  function openingVarSave() {
    try { if (globalThis.localStorage) globalThis.localStorage.setItem(OPENINGVAR_LS, JSON.stringify({ seen: openingVarSeen, last: openingVarLast })); } catch (e) {}
  }
  function pickOpeningVar(opts, key, opening) {
    var list = OPENING_VARS[opening] || OPENING_VARS.curtain;
    if (opts && list.indexOf(opts.openingVar) >= 0) return opts.openingVar;
    if (!openingVarLoaded) openingVarLoad();
    var seenKey = opening + "|" + key;
    if (typeof openingVarSeen[seenKey] === "string" && list.indexOf(openingVarSeen[seenKey]) >= 0) return openingVarSeen[seenKey]; /* this build already has its variation */
    var h = 0;
    for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
    var last = typeof openingVarLast[opening] === "number" ? openingVarLast[opening] : -1;
    var idx = last < 0 ? h % list.length : (last + 1 + (h % (list.length - 1))) % list.length;
    openingVarSeen[seenKey] = list[idx];
    openingVarLast[opening] = idx;
    var keys = Object.keys(openingVarSeen);
    if (keys.length > OPENINGVAR_SEEN_MAX) { var drop = {}; keys.slice(0, keys.length - OPENINGVAR_SEEN_MAX).forEach(function (k) { drop[k] = 1; }); var kept = {}; keys.forEach(function (k) { if (!drop[k]) kept[k] = openingVarSeen[k]; }); openingVarSeen = kept; }
    openingVarSave();
    return list[idx];
  }

  /* ---------------- assemble ---------------- */
  function assemble(fill, opts) {
    opts = opts || {};
    if (!fill || typeof fill !== "object") throw new Error("fill is not an object");
    var warnings = [];
    var B = fill.business || {};
    var sample0 = fill.sample !== false;
    var trade = tradeOf(B.trade);
    var name = str(B.name, 60);
    /* Dec 18 run 3: a sample with no name or phone gets an example one instead of a failed build */
    if (!name && sample0) { var c0 = str(B.city, 30); name = (c0 ? c0 + " " : "") + trade.replace(/\b\w/g, function (m) { return m.toUpperCase(); }); warnings.push("example name used: " + name); }
    if (!name) throw new Error("business.name is missing");
    var T = TRADES[trade];
    var look = fill.look || {};
    /* Background motion (Seba, Dec 18: "more background animations, like the trail"; Muse's study). Picked by trade; the brain may pick another that fits. */
    var BG_BY = { "pressure washing": "waves", "cleaning": "waves", "pool": "waves", "auto detailing": "sweep", "barber": "sweep", "salon": "sparkle", "bakery": "float", "landscaping": "float", "tree service": "float" };
    var TRAIL_BY = { "salon": "sparkle", "bakery": "sparkle", "cleaning": "bubble", "pressure washing": "bubble", "pool": "bubble", "auto detailing": "spark" };
    var WATER = { "pressure washing": 1, "cleaning": 1, "pool": 1, "auto detailing": 1 };
    var fxBg = /^(waves|sweep|sparkle|float|drift|none)$/.test(look.bg) ? look.bg : (BG_BY[trade] || "drift");
    if (fxBg === "waves" && !WATER[trade]) fxBg = BG_BY[trade] || "drift"; /* water motion only for water trades */
    var fxTrail = /^(line|sparkle|bubble|spark|none)$/.test(look.trail) ? look.trail : (TRAIL_BY[trade] || "line");
    var theme = THEMES[look.theme] || THEMES.charcoal;
    var fonts = FONT_PAIRS[look.fonts] || FONT_PAIRS.editorial;
    var accent = T.accent, accent2 = T.accent; /* pre-deal defaults only: the dealt palette (see the picks block below) always replaces both before anything renders */
    var sample = fill.sample !== false;
    var langDefault = fill.lang_default === "es" ? "es" : "en";
    var phone = str(B.phone, 30);
    if (!telHref(phone) && sample) { phone = "(305) 555-0100"; warnings.push("example phone used (555 numbers are not real)"); }
    var tel = telHref(phone);
    if (!tel) warnings.push("no usable phone number");
    var wa = B.whatsapp_verified === true && tel ? "https://wa.me/" + digits(phone).replace(/^(\d{10})$/, "1$1") : "";
    var city = str(B.city, 40);
    var hours = bi(B.hours, 80), area = bi(B.area, 120);
    var H = fill.hero || {};
    var heroPhoto = photo(H.photo);
    if (!heroPhoto) throw new Error("hero.photo is missing or not https");
    var kicker = bi(H.kicker, 60, (city ? city + " · " : "") + trade, (city ? city + " · " : "") + trade);
    var headline = bi(H.headline, 90);
    if (!headline.en) throw new Error("hero.headline is missing");
    var sub = bi(H.sub, 220);
    /* R30-BEGIN heroheal */
    /* Run 37 (Dec 21, 2026): the two hero shapes round 29's
       checker could only BLOCK (hero-fragment, headline-case)
       are healed here, where the copy is normalized, so the
       block never fires on an assembled page and never buys
       a fix round. The headline heal is the checker's own
       fix: a multi-word headline opening on a lowercase
       letter gets its first letter capitalized, per language
       (one-word headlines are the checker's stated exemption
       and stand — a lowercase brand word is a choice). The
       lede heal answers a fragment lede (three words or
       fewer, opening or closing on a function word — the
       checker's own test and word set): the dangling
       function words come off both ends and the remainder is
       capitalized as the finished line it now is; a lede
       that is nothing but function words becomes no lede at
       all, which the hero renders cleanly. Both heals record
       themselves in the build's warnings. The checker rules
       stand behind this as WARN-only backstops for builds
       that never pass through assembly. */
    (function () {
      var FUNC = { from: 1, with: 1, for: 1, the: 1, a: 1, an: 1, of: 1, to: 1, in: 1, on: 1, by: 1, and: 1, or: 1,
                   desde: 1, con: 1, para: 1, por: 1, de: 1, en: 1, al: 1, del: 1, el: 1, la: 1, los: 1, las: 1, un: 1, una: 1, y: 1, o: 1, que: 1 };
      function bareTok(t) { return String(t || "").replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g, "").toLowerCase(); }
      ["en", "es"].forEach(function (lg) {
        var h = headline[lg];
        if (h) {
          var hw = h.split(/\s+/).filter(Boolean);
          var fm = /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/.exec(h);
          if (hw.length >= 2 && fm && fm[0] === fm[0].toLowerCase() && fm[0] !== fm[0].toUpperCase()) {
            headline[lg] = h.slice(0, fm.index) + fm[0].toUpperCase() + h.slice(fm.index + 1);
            warnings.push("headline first letter capitalized: " + h);
          }
        }
        var s = sub[lg];
        if (s) {
          var sw = s.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]/g, " ").split(/\s+/).filter(Boolean);
          if (sw.length && sw.length <= 3 && (FUNC[sw[0].toLowerCase()] || FUNC[sw[sw.length - 1].toLowerCase()])) {
            var toks = s.split(/\s+/).filter(Boolean);
            while (toks.length && FUNC[bareTok(toks[0])]) toks.shift();
            while (toks.length && FUNC[bareTok(toks[toks.length - 1])]) toks.pop();
            var joined = toks.join(" ").replace(/^[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/, "");
            if (joined) joined = joined.charAt(0).toUpperCase() + joined.slice(1);
            if (joined !== s) warnings.push("hero subhead fragment trimmed: " + s + " -> " + (joined || "(dropped)"));
            sub[lg] = joined;
          }
        }
        /* R32: the same dangling tail at ANY length — the R30 heal
           above only reaches a three-word lede, and run 39's cuts
           rode in longer lines. See dangleheal. A headline is
           never emptied by the trim (an all-function-word
           headline is the checker's problem, not a blank hero). */
        var hd32 = dangleTrim(headline[lg], true);
        if (hd32 && hd32 !== headline[lg]) { warnings.push("headline dangling tail trimmed: " + headline[lg] + " -> " + hd32); headline[lg] = hd32; }
        var sd32 = dangleTrim(sub[lg]);
        if (sd32 !== sub[lg]) { warnings.push("hero subhead dangling tail trimmed: " + sub[lg] + " -> " + (sd32 || "(dropped)")); sub[lg] = sd32; }
      });
    })();
    /* R30-END heroheal */

    var S = fill.story || {};
    /* Seba, Dec 18 (bakery): before/after only where a job turns dirty or old into clean or new. Food, beauty and barbers never get it. */
    var WIPE_OK = { "pressure washing": 1, "cleaning": 1, "pool": 1, "auto detailing": 1, "landscaping": 1, "tree service": 1, "painting": 1, "remodeling": 1, "roofing": 1, "tile": 1, "fencing": 1 };
    var mode = S.mode === "wipe" && WIPE_OK[trade] ? "wipe" : S.mode === "sketch" ? "sketch" : (T.story === "wipe" && WIPE_OK[trade] ? "wipe" : "sketch");
    if (S.mode === "wipe" && mode !== "wipe") warnings.push("before/after does not fit a " + trade + ": drawing-to-photo story used instead");
    /* Dec 18 run 5: a missing photo is never filled with one the page already shows (that was the x5 repeats).
       A missing story photo borrows a spare gallery photo, else the story section is left out. */
    var galleryIn = (Array.isArray(fill.gallery) ? fill.gallery : []).map(photo).filter(Boolean);
    var taken = {}; taken[pkey(heroPhoto)] = 1;
    function spare() { for (var gi = 0; gi < galleryIn.length; gi++) if (!taken[pkey(galleryIn[gi])]) { var gp = galleryIn.splice(gi, 1)[0]; taken[pkey(gp)] = 1; return gp; } return null; }
    var after = photo(S.after);
    if (after && taken[pkey(after)]) after = null;
    if (after) taken[pkey(after)] = 1; else after = spare();
    var noStory = !after;
    if (noStory) { after = heroPhoto; warnings.push("no second photo for the story: story section left out"); }
    var before = photo(S.before);
    /* Run 27 (Dec 20, 2026): the before photo joins the taken
       register like every other placement. It was the one photo
       the frame never checked: a fill could hand the story the
       hero (or a service photo) as its "before", and the page
       showed that picture twice — one of the repeats Seba named
       in his own review. In wipe mode (the only mode that
       renders it) a before the page already shows is dropped
       here, and the wipe falls back to the dulled finish below;
       a kept before is marked taken so services, the gallery
       and the contact block cannot pick it up again. */
    if (mode === "wipe") {
      if (before && taken[pkey(before)]) before = null;
      if (before) taken[pkey(before)] = 1;
    }
    /* no real before photo: the same finished photo starts dulled (no "before" claim on the page), and the seam washes it clean */
    var dullBase = mode === "wipe" && !before;
    /* Dec 18 run 3: never the same photo three times. The contact block takes a photo the page has not shown yet, or none. */
    var shownUrls = {}; shownUrls[heroPhoto.url] = 1; shownUrls[after.url] = 1;
    var contactPhoto = null;
    if (dullBase) warnings.push("no real before photo: the wipe starts from the finished photo dulled down");
    var storyTitle = healBiTitle(bi(S.title, 90));
    if (!WIPE_OK[trade] && /\b(before|after|antes|despu[eé]s)\b/i.test(storyTitle.en + " " + storyTitle.es)) storyTitle = { en: "", es: "" };
    /* Run 22 (Dec 20, 2026): the story title's two language variants
       must each be fully in their own language. Run 21's Spanish
       salon shipped the slider heading "Del Dull al Dazzling" — the
       fill translated the frame words and copied the English content
       words across untouched. The frame cannot translate arbitrary
       prose, so it does two bounded things: a content word copied
       verbatim from the other variant that the frame knows (the
       transformation vocabulary these titles are built from) is
       swapped for its translation in place, and a variant that
       still carries copied content words after that is replaced
       whole with the frame's own generic story title for the mode,
       in the right language. A clean variant — no copied content
       words — is never touched, and cognates that are spelled the
       same in both languages (natural, color) are not evidence of
       mixing and never trigger either step. */
    var STORY_ES_OF_EN = { dull: "opaco", dazzling: "radiante", glow: "brillo", glowing: "brillante", shine: "brillo", shiny: "brillante", sparkle: "brillo", sparkling: "brillante", bright: "brillante", dark: "oscuro", dirty: "sucio", clean: "limpio", spotless: "impecable", fresh: "fresco", new: "nuevo", old: "viejo", worn: "gastado", faded: "apagado", vibrant: "vibrante", smooth: "suave", rough: "áspero", soft: "suave", strong: "fuerte", weak: "débil", dry: "seco", healthy: "saludable", damaged: "dañado", restored: "restaurado", messy: "desordenado", polished: "pulido", plain: "sencillo", bold: "atrevido", cracked: "agrietado", stained: "manchado", scratched: "rayado", broken: "roto", fixed: "reparado", beautiful: "hermoso", beauty: "belleza", perfect: "perfecto", flawless: "impecable", long: "largo", short: "corto", curly: "rizado", straight: "liso" };
    var STORY_EN_OF_ES = { sucio: "dirty", limpio: "clean", opaco: "dull", radiante: "dazzling", brillo: "glow", brillante: "bright", nuevo: "new", viejo: "old", fresco: "fresh", suave: "smooth", seco: "dry", saludable: "healthy", restaurado: "restored", desordenado: "messy", pulido: "polished", apagado: "faded", vibrante: "vibrant", sencillo: "plain", gastado: "worn", agrietado: "cracked", manchado: "stained", rayado: "scratched", roto: "broken", reparado: "fixed", hermoso: "beautiful", perfecto: "perfect", impecable: "spotless", oscuro: "dark", largo: "long", corto: "short", rizado: "curly", liso: "straight" };
    var STORY_EN_EXTRA = { from: 1, to: 1, the: 1, and: 1, of: 1, with: 1, for: 1, your: 1, our: 1, watch: 1, see: 1, look: 1, feel: 1, experience: 1, live: 1, love: 1, before: 1, after: 1 };
    var STORY_ES_EXTRA = { de: 1, del: 1, al: 1, la: 1, el: 1, los: 1, las: 1, un: 1, una: 1, que: 1, con: 1, para: 1, por: 1, antes: 1 };
    function storyWords(s) { return String(s || "").toLowerCase().match(/[a-záéíóúñü]+/gi) || []; }
    function storyTitleFix(b) {
      if (!b.en || !b.es || b.en === b.es) return b;
      var generic = mode === "wipe" ? { en: "From dirty to clean.", es: "De sucio a limpio." } : { en: "A change you can see.", es: "Un cambio que se nota." };
      function fixVariant(text, other, dict, extra) {
        var otherSet = {};
        storyWords(other).forEach(function (w) { otherSet[w] = 1; });
        var copied = false;
        var out = text.replace(/[A-Za-zÁÉÍÓÚÑÜáéíóúñü]+/g, function (w) {
          var lw = w.toLowerCase();
          if (!otherSet[lw] || (!dict[lw] && !extra[lw])) return w;
          copied = true;
          if (!dict[lw]) return w; /* known foreign word, no translation: the leftover scan below replaces the title */
          var r = dict[lw];
          return /^[A-ZÁÉÍÓÚÑÜ]/.test(w) ? r.charAt(0).toUpperCase() + r.slice(1) : r;
        });
        if (!copied) return text;
        var left = storyWords(out).some(function (w) { return otherSet[w] && (dict[w] || extra[w]); });
        return left ? null : out;
      }
      var esFixed = fixVariant(b.es, b.en, STORY_ES_OF_EN, STORY_EN_EXTRA);
      var enFixed = fixVariant(b.en, b.es, STORY_EN_OF_ES, STORY_ES_EXTRA);
      return { en: enFixed === null ? generic.en : enFixed, es: esFixed === null ? generic.es : esFixed };
    }
    if (storyTitle.en) storyTitle = storyTitleFix(storyTitle);
    var beats = (Array.isArray(S.beats) ? S.beats : []).slice(0, 3).map(function (b) { var bb = bi(b, 140); return { en: capComplete(bb.en), es: capComplete(bb.es) }; }).filter(function (b) { return b.en; });
    if (!WIPE_OK[trade]) beats = beats.filter(function (b) { return !/\b(before|antes)\b/i.test(b.en + " " + b.es); });

    var services = (Array.isArray(fill.services) ? fill.services : []).slice(0, 5).map(function (s) {
      return { name: bi(s && s.name, 50), text: healBi(bi(s && s.text, 220)), photo: photo(s && s.photo), price: cleanPrice(s && s.price, 24) };
    }).filter(function (s) { return s.name.en; });
    /* Run 14: the same service listed twice under the identical name
       (either language, case-insensitive, trimmed) renders once; the
       first occurrence wins. */
    var seenSvc = {};
    services = services.filter(function (s) {
      var k1 = s.name.en.trim().toLowerCase(), k2 = s.name.es.trim().toLowerCase();
      if ((k1 && seenSvc["e:" + k1]) || (k2 && seenSvc["s:" + k2])) { warnings.push("duplicate service dropped: " + s.name.en); return false; }
      if (k1) seenSvc["e:" + k1] = 1;
      if (k2) seenSvc["s:" + k2] = 1;
      return true;
    });
    /* R33 (Dec 21, 2026): run 40's detailing fill swapped two
       services' descriptions — the interior service carried the
       exterior wash text and the exterior service the interior
       text. When two services' texts each belong wholly to the
       OTHER service's keyword family and to neither of their
       own, the texts trade back: the swap is the only reading
       under which both cards make sense. A one-sided mismatch
       is left exactly as written (the checker's pairing BLOCK
       judges it); only the clean two-way swap heals here. The
       families are detailing-specific, so the heal is gated to
       that trade — "polish" is a nail word everywhere else. */
    if (trade === "auto detailing") {
      var SVC_FAM = [
        { id: "interior", re: /\b(?:interior|upholstery|dashboard|cabin|tapicer[ií]a|tablero)\b/i },
        { id: "exterior", re: /\bexterior\b/i },
        { id: "engine", re: /\b(?:engine|motor)\b/i },
        { id: "ceramic", re: /ceramic|cer[aá]mic/i },
        { id: "paintwork", re: /\b(?:swirl|polish|buffing|paint correction|pulido|remolinos)\b/i }
      ];
      var famsIn = function (txt) { var out = []; SVC_FAM.forEach(function (f) { if (f.re.test(txt || "")) out.push(f.id); }); return out; };
      var nameFams = services.map(function (s) { return famsIn(s.name.en + " " + s.name.es); });
      var textFams = services.map(function (s) { return famsIn(s.text.en + " " + s.text.es); });
      var subsetOf = function (a, b) { return a.every(function (x) { return b.indexOf(x) >= 0; }); };
      var disjoint = function (a, b) { return !a.some(function (x) { return b.indexOf(x) >= 0; }); };
      for (var si = 0; si < services.length; si++) for (var sj = si + 1; sj < services.length; sj++) {
        if (!nameFams[si].length || !nameFams[sj].length || !disjoint(nameFams[si], nameFams[sj])) continue;
        if (!textFams[si].length || !textFams[sj].length) continue;
        if (subsetOf(textFams[si], nameFams[sj]) && disjoint(textFams[si], nameFams[si]) && subsetOf(textFams[sj], nameFams[si]) && disjoint(textFams[sj], nameFams[sj])) {
          var holdT = services[si].text; services[si].text = services[sj].text; services[sj].text = holdT;
          var holdF = textFams[si]; textFams[si] = textFams[sj]; textFams[sj] = holdF;
          warnings.push("service descriptions swapped back: " + services[si].name.en + " <-> " + services[sj].name.en);
        }
      }
    }
    /* R33-END svcswap */
    /* Run 14: a marker-only service price ("Starting at", no amount)
       is dropped entirely — no Starting-at/From/Desde label hangs on a
       card with no amount. A words-only real price ("Call for quote")
       is not marker-only and still renders bare (run 13). On a card
       whose price does carry an amount, the marker comes off the name
       and text so it appears only on the price line. */
    /* Run 15: the prices list's amounts by service name (either
       language), read from the raw fill before the prices normalize
       below runs. A service and its prices-list row are the same
       price presented twice; the map lets the scrub below recognize
       the repetition. */
    var priceAmtByName = {};
    (Array.isArray(fill.prices) ? fill.prices : []).forEach(function (x) {
      var a = amtOf(cleanPrice(x && x.price, 24));
      if (a === null) return;
      var xn = bi(x && x.name, 60);
      [xn.en, xn.es].forEach(function (nm) { var k = nm.trim().toLowerCase(); if (k && priceAmtByName[k] === undefined) priceAmtByName[k] = a; });
    });
    function listedAmt(s) {
      var a = priceAmtByName[s.name.en.trim().toLowerCase()];
      return a !== undefined ? a : (priceAmtByName[s.name.es.trim().toLowerCase()] !== undefined ? priceAmtByName[s.name.es.trim().toLowerCase()] : null);
    }
    services.forEach(function (s) {
      if (s.price && !priceHasAmount(s.price) && markerOnly(s.price)) s.price = "";
      if (s.price && priceHasAmount(s.price)) {
        var la = listedAmt(s), pa = amtOf(s.price);
        var snm = scrubBi(s.name); if (snm.en) s.name = snm;
        s.text = scrubBi(s.text);
        /* Run 15, carrier (2): the service price carries its unit
           inside the string ("$45 al servicio") and the prices list
           renders the same service's same amount with its own unit:
           the service line keeps the bare amount, the unit is stated
           once, on the prices row. With no matching prices row the
           string is the only presentation and stays whole (run 13's
           "From $49.99 per visit" anchor). */
        if (la !== null && pa !== null && la === pa) {
          var bare = /\$\s*\d[\d,]*(?:\.\d{1,2})?/.exec(s.price);
          if (bare && bare[0] !== s.price) s.price = bare[0];
        }
      } else if (!s.price) {
        /* Run 15, carrier (1): no price of its own, but the name or
           text opens with the marked price the prices list renders
           for this same service — the head repeats the row's marker,
           so it comes off (only when the head's amount is the listed
           amount; a different amount is a different price and stays).
           A remainder that is only a unit fragment is dropped whole. */
        var la2 = listedAmt(s);
        if (la2 !== null) {
          ["en", "es"].forEach(function (lg) {
            if (headAmtOf(s.name[lg]) === la2) { var nn = scrubPriceHead(s.name[lg]); if (nn) s.name[lg] = nn; }
            if (headAmtOf(s.text[lg]) === la2) { var nt = scrubPriceHead(s.text[lg]); s.text[lg] = (nt && !unitFragment(nt)) ? nt : ""; }
          });
        }
      }
    });
    if (services.length < 2) throw new Error("need at least 2 services");
    services.forEach(function (s) { if (s.photo && taken[pkey(s.photo)]) s.photo = null; if (s.photo) taken[pkey(s.photo)] = 1; });
    services.forEach(function (s) { if (!s.photo) { s.photo = spare(); if (!s.photo) warnings.push("service \"" + s.name.en + "\" has no photo: a name panel shows instead"); } });

    var process = (Array.isArray(fill.process) ? fill.process : []).slice(0, 3).map(function (p) { return { title: healBiTitle(bi(p && p.title, 50)), text: healBi(bi(p && p.text, 180)) }; }).filter(function (p) { return p.title.en; });
    var gallery = galleryIn.filter(function (g0) { if (taken[pkey(g0)]) return false; taken[pkey(g0)] = 1; return true; }).slice(0, 6);
    if (gallery.length && gallery.length < 3) { galleryIn = gallery.concat(galleryIn); gallery.forEach(function (g1) { delete taken[pkey(g1)]; }); gallery = []; }
    /* run 5: the contact block only gets a photo nothing else on the page shows */
    contactPhoto = spare() || (gallery.length > 3 ? gallery.pop() : null);
    var prices = (Array.isArray(fill.prices) ? fill.prices : []).slice(0, 10).map(function (x) {
      var unit = bi(x && x.unit, 48);
      /* Run 11 (Dec 19, 2026): a recurring price (per month / al mes, per
         year / al año) is a plan's starting tier, but the fill's own
         schema example pairs the monthly unit with "from":false, so
         monthly prices shipped with no From/Desde at all ("$120 al
         mes"). In a sample build every listed price is an example
         starting price (Dec 18 rule), so a recurring unit always
         carries the marker. Client builds keep the fill's flag: a real
         business's exact monthly price is theirs to state. */
      var from = !!(x && x.from) || (sample && /month|year|mensual|mes|año|ano/i.test(unit.en + " " + unit.es));
      /* Run 34 (Dec 20, 2026): the cap is 24, level with the
         services call above. At 16 a price carrying its unit in
         the string ("$85.00 per 6 inch cake") was cut to
         "$85.00 per 6" — the row printed a unit fragment, and
         run 34 site 5's cake row lost its unit the same way.
         A price string the fill wrote whole renders whole. */
      var price = cleanPrice(x && x.price, 24);
      var pname = bi(x && x.name, 60), pnote = bi(x && x.note, 140);
      /* Run 14: a card that renders a marked price carries the marker
         only on the price line — scrub a price-head repetition out of
         the name and the note (the "Starting at" eyebrow over a
         "From $149" price was the fill's note field). */
      if (priceHasAmount(price) && (sample || from)) {
        var pnm = scrubBi(pname); if (pnm.en) pname = pnm;
        pnote = scrubBi(pnote);
        /* Run 23 (Dec 20, 2026): the unit gets the same scrub. Run
           22 site 2 rendered "From $199 starting at": the fill had
           parked the marker phrase in the unit field, where nothing
           ever scrubbed, and the row printed it right after the
           amount. A marker-only unit ("starting at") reduces to ""
           and a marker-led unit ("starting at per car") loses its
           head, exactly as a name or note does. And a note that is
           only the card's own amount restated comes off (site 3's
           bare "$45.99" line over "Desde $45.99"). */
        unit = scrubBi(unit);
        var pAmt = amtOf(price);
        ["en", "es"].forEach(function (lg) { if (noteIsBareAmount(pnote[lg], pAmt)) pnote[lg] = ""; });
      }
      /* Run 24: the unit dedupe (see noteIsUnit above) runs on
         every row, marked or not — a duplicated unit is wrong on
         an exact client price too. It runs after the scrubs above
         so it compares the fields as they will actually render. */
      ["en", "es"].forEach(function (lg) { if (noteIsUnit(pnote[lg], unit[lg], price)) pnote[lg] = ""; });
      /* Run 25: the same dedupe on the NAME (see nameUnitDedupe
         above) — run 24's "(per dozen)" parenthetical and run
         25's leading "Dozen" both stated the unit a second time
         from inside the name. The name side gives; the unit stays
         on the price line. */
      ["en", "es"].forEach(function (lg) { pname[lg] = nameUnitDedupe(pname[lg], unit[lg], price); });
      /* Run 27: the price fragment inside the name (see
         priceHeadScrub above) — run 27 site 3's topping row
         carried "+ $1.5 por topping" in the name over its own
         "Desde $1.50 cada uno" line, an amount and a unit the
         whole-field dedupes never see. Runs after them, on the
         fields as they will actually render. */
      ["en", "es"].forEach(function (lg) { pname[lg] = priceHeadScrub(pname[lg], unit[lg], price); });
      return { name: pname, note: pnote, price: price, unit: unit, from: from };
    }).filter(function (x) { return x.name.en && /\d/.test(x.price); });
    /* R29-BEGIN heal */
    /* Run 36 (Dec 21, 2026): copy a uniquely damaged price heading
       from its service name instead of letting the fill's second,
       damaged copy reach the page. Only the checker's damaged-copy
       relations heal, and only when exactly one service matches in
       that language; exact, unrelated and ambiguous headings are
       left for the checker. */
    (function () {
      function headingWords(s) {
        return String(s || "").toLowerCase().replace(/[^a-záéíóúüñ0-9\s]/g, " ").split(/\s+/).filter(Boolean);
      }
      function damagedRelation(hw, sw) {
        if (!hw.length || !sw.length) return false;
        var prefix = hw.length < sw.length && hw.every(function (w, i) { return w === sw[i]; });
        var tailAdded = sw.length >= 2 && hw.length > sw.length && sw.every(function (w, i) { return w === hw[i]; });
        var tailSwap = hw.length === sw.length && hw.length >= 3 && hw.slice(0, -1).every(function (w, i) { return w === sw[i]; }) && hw[hw.length - 1] !== sw[sw.length - 1];
        var aLast = hw[hw.length - 1], bLast = sw[sw.length - 1];
        var pluralTail = hw.length === sw.length && hw.length >= 2 &&
          hw.slice(0, -1).every(function (w, i) { return w === sw[i]; }) &&
          (aLast + "s" === bLast || aLast + "es" === bLast || bLast + "s" === aLast || bLast + "es" === aLast);
        return prefix || tailAdded || tailSwap || pluralTail;
      }
      /* R30-BEGIN healx */
      /* Run 37 (Dec 21, 2026): two more damaged-copy shapes
         the relations above cannot see, both from run 37's
         surviving cards (price headings matched only 1/3,
         0/3, 1/3 of services there). (a) The WRAPPED name: the
         service's whole name rides inside the heading with a
         package wrapper around it — "Paquete de Lavado
         Exterior" for "Lavado Exterior", "Deluxe Full Detail"
         for "Full Detail". The relations only compare the
         two ends; a contiguous-run test (the shorter word
         list appearing whole inside the longer, either way,
         at least two words on the inside list, at most three
         wrapper words) sees the middle too. (b) The STEMMED
         name: the heading is the service with a word's tail
         grown or shed — "House Cleaning" for "House Clean",
         "Auto Detailing" for "Auto Detail". Words are folded
         (accents off) and stemmed (a trailing -ing, -es or
         -s comes off a long enough word) and the round-29
         relations plus the run test run on the stems; a
         stemmed-exact pair is a damaged copy too. The
         exactly-one-service guard in the caller governs both
         new shapes exactly as it governs the old ones: two
         candidate services, no heal, no guess. */
      function foldW(w) {
        return w.replace(/á/g, "a").replace(/é/g, "e").replace(/í/g, "i").replace(/ó/g, "o").replace(/ú/g, "u").replace(/ü/g, "u").replace(/ñ/g, "n");
      }
      function stemW(w) {
        var s = foldW(w);
        if (s.length > 4 && /ing$/.test(s)) s = s.slice(0, -3);
        else if (s.length > 3 && /es$/.test(s)) s = s.slice(0, -2);
        else if (s.length > 3 && /s$/.test(s)) s = s.slice(0, -1);
        return s;
      }
      function containsRel(hw, sw) {
        if (Math.abs(hw.length - sw.length) > 3) return false;
        function runIn(small, big) {
          if (small.length < 2 || small.length > big.length) return false;
          for (var i = 0; i + small.length <= big.length; i++) {
            if (small.every(function (w, j) { return w === big[i + j]; })) return true;
          }
          return false;
        }
        return runIn(sw, hw) || runIn(hw, sw);
      }
      function stemRelation(hw, sw) {
        var hs = hw.map(stemW), ss = sw.map(stemW);
        if (hs.length === ss.length && hs.every(function (w, i) { return w === ss[i]; })) return true;
        return damagedRelation(hs, ss) || containsRel(hs, ss);
      }
      /* R30-END healx */
      prices.forEach(function (x) {
        ["en", "es"].forEach(function (lg) {
          var heading = x.name[lg];
          if (!heading) return;
          var hw = headingWords(heading);
          if (!hw.length) return;
          var exact = services.some(function (s) { return headingWords(s.name[lg]).join(" ") === hw.join(" "); });
          if (exact) return;
          var hits = services.filter(function (s) {
            var sw3 = headingWords(s.name[lg]);
            if (damagedRelation(hw, sw3)) return true;
            /* R30-BEGIN healx-match */
            if (containsRel(hw, sw3) || stemRelation(hw, sw3)) return true;
            /* R30-END healx-match */
            return false;
          });
          if (hits.length === 1) {
            warnings.push("price heading copied from the service name: " + heading + " -> " + hits[0].name[lg]);
            x.name[lg] = hits[0].name[lg];
          }
        });
      });
      /* R31-BEGIN price11 */
      /* Run 38 (Dec 21, 2026): the 1:1 positional heal. The
         fill keeps inventing price CATEGORY headings that
         relate to no service at all — a pizzeria's "Pizzas
         Básicas" over its named pizzas, a bakery's "Small
         Cakes", one cleaning card headed literally "Option".
         No damaged-copy relation can see those; they are not
         copies of anything. But when the prices list has
         exactly as many rows as the services list, the rows
         ARE the services priced, in order — that is the only
         shape the list is ever written in — so a heading that
         is not already an exact service name takes the name
         of the service at its own position, per language,
         and the swap is recorded in the warnings. A heading
         that already IS an exact service name (any service)
         stands as written. When the counts differ the rows
         may be sizes or bundles that price no single
         service: nothing is guessed, the headings stand,
         and the checker's price-name-mismatch warning
         remains the record. */
      if (prices.length && prices.length === services.length) {
        prices.forEach(function (x, xi) {
          ["en", "es"].forEach(function (lg) {
            var heading = x.name[lg];
            if (!heading) return;
            var hw = headingWords(heading).join(" ");
            if (!hw) return;
            var exact = services.some(function (s) { return headingWords(s.name[lg]).join(" ") === hw; });
            if (exact) return;
            var target = services[xi] && services[xi].name[lg];
            if (!target || headingWords(target).join(" ") === hw) return;
            warnings.push("price heading set from the service at the same position: " + heading + " -> " + target);
            x.name[lg] = target;
          });
        });
      }
      /* R31-END price11 */
    })();
    /* R29-END heal */
    /* R32-BEGIN danglepass: the claim and price scrubs above can
       themselves leave a line ending on a function word (a claim
       phrase lifted out from behind "with" or "con"), so the
       dangle heal runs once more here, last, over every prose
       field the scrubs touched. See dangleheal. */
    services.forEach(function (s) { s.text = healBi(s.text); });
    process.forEach(function (p) { p.title = healBiTitle(p.title); p.text = healBi(p.text); });
    prices.forEach(function (x) { if (x.note) x.note = healBi(x.note); });
    /* R32-END danglepass */
    var pricesTitle = healBiTitle(bi(fill.prices_title, 70, "Straight prices.", "Precios claros."));
    var C = fill.contact || {};
    var w3 = C.web3forms === true && opts.web3formsKey ? String(opts.web3formsKey).replace(/[^a-zA-Z0-9-]/g, "") : "";
    var contactTitle = healBiTitle(bi(C.title, 80, "Tell us about the job.", "Cuéntanos del trabajo."));

    var skeleton = pickSkeleton(opts, name + "|" + trade + "|" + city);
    var intro = pickIntro(opts, name + "|" + trade + "|" + city, skeleton);
    var opening = pickOpening(opts, name + "|" + trade + "|" + city);
    var openingVar = pickOpeningVar(opts, name + "|" + trade + "|" + city, opening);
    var palette = pickPalette(opts, name + "|" + trade + "|" + city, trade);
    /* Run 29 (Dec 20, 2026): the dealt accent must be a color.
       Run 29's barber shipped monochrome — its dealt palette
       read as black/white/grey at screenshot distance. The deal
       now answers for itself: an accent whose saturation sits
       at neutral (channel spread of 18 or less, the checker's
       own neutral line) is not an accent, and the build falls
       back to the trade's home palette, then to gold, before
       anything renders. With the palettes as dealt today no
       build reaches the fallback; it stands so a future palette
       edit cannot quietly deal a neutral again. The checker
       carries the matching scan for pages the frame did not
       build (its no-accent rule). */
    if (accSpread(palette.acc) <= 18) {
      var homePal = PALETTE_BY_NAME[PALETTE_HOME[trade] || "gold"];
      palette = (homePal && accSpread(homePal.acc) > 18) ? homePal : PALETTE_BY_NAME.gold;
      warnings.push("the dealt palette's accent read as a neutral; the trade's home palette took over");
    }
    accent = palette.acc; accent2 = palette.acc2;
    /* R32-BEGIN wmplain: Run 39 (Dec 21, 2026): the bakery's
       logo letter rendered as an unreadable pale blob in the
       header and the footer. The deal was the silver palette
       (accent #8fb4c7, a pale blue-grey) on the plaster theme,
       whose nav surface is cream — the accent letter carries a
       filled shape behind it (drop, dot, bar, leaf, ring), so at
       ~1.9:1 against the surface the letter and its shape merge
       into one pale smudge. When the dealt accent cannot hold
       ~3:1 against the theme's surface color, the wordmark
       renders as plain text — the name in the theme's own ink,
       always legible — in the header, the footer and (by
       cloning) the openings. Palettes that read keep their
       mark exactly as before. */
    var wmPlain = contrastOf(accent, theme.ink) < 3;
    if (wmPlain) warnings.push("accent " + accent + " cannot read as the wordmark letter on this theme; plain text wordmark used");
    /* R32-END wmplain */
    var bgtreat = pickBgTreat(opts, name + "|" + trade + "|" + city, trade);
    /* R34-BEGIN trio: in batch mode, a new build whose dealt
       trio already belongs to another build in the window is
       stepped to a unique trio (see the registry note above). */
    var trioStr = skeleton + "/" + intro + "/" + bgtreat, trioRepeat = null;
    if (opts && opts.batch && !(opts.skeleton || opts.intro || opts.bgtreat)) {
      if (!trioLoaded) trioLoad();
      var bkey34 = name + "|" + trade + "|" + city;
      if (typeof trioReg[bkey34] === "string") {
        trioStr = trioReg[bkey34]; /* this build already has its trio */
      } else {
        var clash34 = trioUsed(trioStr, bkey34);
        if (clash34) {
          var pool34 = BGTREAT_POOLS[trade] || BGTREAT_POOL_DEFAULT;
          var introList34 = INTRO_IDS[skeleton] || INTRO_IDS.showcase;
          var fixed34 = false;
          for (var ii34 = 0; ii34 < introList34.length && !fixed34; ii34++) {
            for (var bi34 = 0; bi34 < pool34.length && !fixed34; bi34++) {
              var candI34 = introList34[(introList34.indexOf(intro) + ii34) % introList34.length];
              var candB34 = pool34[(pool34.indexOf(bgtreat) + bi34) % pool34.length];
              if (candI34 === intro && candB34 === bgtreat) continue;
              var candT34 = skeleton + "/" + candI34 + "/" + candB34;
              if (!trioUsed(candT34, bkey34)) {
                intro = candI34; bgtreat = candB34; trioStr = candT34; fixed34 = true;
              }
            }
          }
          if (fixed34) {
            if (!introLoaded) introLoad();
            introSeen[bkey34] = intro; lastIntroPair = skeleton + ":" + intro; introSave();
            if (!bgTreatLoaded) bgTreatLoad();
            bgTreatSeen[bkey34] = bgtreat; lastBgTreat = bgtreat; bgTreatSave();
          } else {
            trioRepeat = clash34; /* the window left no unique trio: say so */
          }
        }
        trioReg[bkey34] = trioStr;
        trioOrder.push(bkey34);
        while (trioOrder.length > TRIO_MAX) { var dropK34 = trioOrder.shift(); if (trioOrder.indexOf(dropK34) < 0) delete trioReg[dropK34]; }
        trioSave();
      }
    }
    /* R34-END trio */
    var flavor = FLAVOR_BY[trade] || "fade";
    /* Run 27 (Dec 20, 2026): the no-repeat guarantee, enforced
       at assembly time. Seba's first note on the run 26 bakery
       was "there is still repeated pictures." The placements
       above mostly police themselves through the taken register
       (hero, story, services borrowing spares, gallery,
       contact), but the register is a convention, not a proof —
       the before photo slipped past it for nineteen rounds.
       This audit is the guarantee: every placement the page is
       about to render is claimed in render order (hero, story,
       services, gallery, contact), and a placement whose URL is
       already claimed loses its photo instead of repeating it.
       Losing a photo never breaks a section: a service falls
       back to its name panel, the gallery shrinks (and drops
       under three, as it always has), the contact block renders
       without its photo, and a dropped story before returns the
       wipe to its dulled-finish form. Fewer photos, never a
       repeat. The story frame's own two layers (the sketch or
       dulled base and the real photo over it) are ONE placement
       — the same picture in two states inside one frame — and
       are claimed once, as the after photo. */
    (function () {
      var seen = {};
      /* Run 34 (Dec 20, 2026): the audit claims by photo
         identity (pkey), not by the raw URL string — the same
         normalization the taken register uses, so a photo the
         library served at two sizes is one photo to both. */
      function dup(p) { return !!(p && seen[pkey(p)]); }
      function claim(p) { if (p) seen[pkey(p)] = 1; }
      claim(heroPhoto);
      if (!noStory) {
        claim(after);
        if (mode === "wipe" && before) {
          if (dup(before)) { before = null; dullBase = true; warnings.push("story before photo repeated a photo already on the page: the wipe starts from the finished photo dulled instead"); }
          else claim(before);
        }
      }
      services.forEach(function (s) {
        if (dup(s.photo)) { warnings.push("photo repeat removed: the service \"" + s.name.en + "\" lost its photo because the page already shows it"); s.photo = null; }
        else claim(s.photo);
      });
      gallery = gallery.filter(function (g) {
        if (dup(g)) { warnings.push("photo repeat removed: a gallery photo the page already shows"); return false; }
        claim(g); return true;
      });
      if (gallery.length && gallery.length < 3) gallery = [];
      if (dup(contactPhoto)) { contactPhoto = null; warnings.push("photo repeat removed: the contact block lost its photo because the page already shows it"); }
      else claim(contactPhoto);
    })();
    var fontHref = "https://fonts.googleapis.com/css2?family=" + encodeURIComponent(fonts.display).replace(/%20/g, "+") + ":wght@" + fonts.dispW +
      "&family=Inter:wght@400;500;600" + (fonts.ital !== fonts.display ? "&family=" + encodeURIComponent(fonts.ital).replace(/%20/g, "+") + ":ital@0;1" : "") + "&display=swap";

    /* ---- words used by the frame itself (not from the model) ---- */
    var W = {
      sampleStrip: { en: "Sample design by Seba Sites", es: "Diseño de muestra de Seba Sites" },
      call: { en: "Call", es: "Llamar" },
      callNow: { en: "Call now", es: "Llamar ahora" },
      estimate: { en: "Free estimate", es: "Estimado gratis" },
      whatsapp: { en: "WhatsApp", es: "WhatsApp" },
      services: { en: "Services", es: "Servicios" },
      process: { en: "How it works", es: "Cómo trabajamos" },
      work: { en: "Our work", es: "Nuestro trabajo" },
      contact: { en: "Contact", es: "Contacto" },
      scroll: { en: "Scroll", es: "Desliza" },
      drag: { en: "Drag to see more", es: "Arrastra para ver más" },
      name: { en: "Your name", es: "Tu nombre" },
      phone: { en: "Phone", es: "Teléfono" },
      service: { en: "Service", es: "Servicio" },
      msg: { en: "What do you need?", es: "¿Qué necesitas?" },
      send: { en: "Send", es: "Enviar" },
      sent: { en: "Thanks. We will call you back.", es: "Gracias. Te devolvemos la llamada." },
      orCall: { en: "Or call us directly", es: "O llámanos directo" },
      privacy: { en: "Privacy", es: "Privacidad" },
      terms: { en: "Terms", es: "Términos" },
      privacyText: { en: "This site only collects what you type in the contact form (your name, phone, the service and your message). It goes only to " + name + " so they can answer you. It is not sold or shared, and there are no ad trackers on this site.",
                     es: "Este sitio solo recoge lo que escribes en el formulario (tu nombre, teléfono, el servicio y tu mensaje). Llega solo a " + name + " para que te puedan responder. No se vende ni se comparte, y este sitio no tiene rastreadores de anuncios." },
      /* Run 35 (Dec 21, 2026): the no-form privacy text. Every
         run-35 site's privacy section described "what you type
         in the contact form" while no form rendered on the
         page (a form ships only when the build carries a
         Web3Forms key). The legal block below picks the text
         that matches the page it ships on: the form text when
         a form renders, this one when none does — it says how
         contact actually happens here (a call or a message)
         and keeps the same no-sale, no-trackers promises. */
      privacyTextNoForm: { en: "This site has no contact form and collects nothing through this page. If you call or message " + name + ", they only receive what you choose to tell them. It is not sold or shared, and there are no ad trackers on this site.",
                     es: "Este sitio no tiene formulario de contacto y no recoge nada por esta página. Si llamas o escribes a " + name + ", solo recibe lo que tú decidas contarle. No se vende ni se comparte, y este sitio no tiene rastreadores de anuncios." },
      termsText: { en: "Prices and timing are confirmed by " + name + " for each job before any work starts. Photos show real work or licensed stock and are for illustration.",
                   es: name + " confirma precios y tiempos para cada trabajo antes de empezar. Las fotos muestran trabajos reales o fotos con licencia y son ilustrativas." },
      sampleNote: { en: "Sample design. " + name + " is an example business used to show this design.", es: "Diseño de muestra. " + name + " es un negocio de ejemplo para mostrar este diseño." },
      by: { en: "Website by", es: "Sitio web por" },
      hours: { en: "Hours", es: "Horario" },
      area: { en: "Service area", es: "Zona de servicio" },
      lang: { en: "Language", es: "Idioma" },
      from: { en: "From", es: "Desde" },
      prices: { en: "Prices", es: "Precios" },
      pricesEx: { en: "Example prices", es: "Precios de ejemplo" }
    };
    /* Run 25 (Dec 20, 2026): the hero button speaks the trade's
       own language. Run 25's barber hero offered a "Free estimate"
       and its nail salon an "Estimado gratis" — estimate words on
       trades a customer books, not bids. The button is dealt by
       trade class: booking trades (barber, salon, restaurant,
       bakery) get booking words; estimate trades (the job trades,
       where a price really is figured per job) keep the estimate;
       anything unclassified gets a neutral contact button rather
       than an estimate it may not offer. The same button serves
       the hero and the footer link, so the site never mixes the
       two wordings. */
    var BOOKING_TRADES = { "barber": 1, "salon": 1, "restaurant": 1, "bakery": 1 };
    var ESTIMATE_TRADES = { "pressure washing": 1, "cleaning": 1, "pool": 1, "auto detailing": 1, "mechanic": 1,
                            "landscaping": 1, "tree service": 1, "fencing": 1, "remodeling": 1, "painting": 1,
                            "roofing": 1, "tile": 1, "hvac": 1 };
    var ctaMain = BOOKING_TRADES[trade] ? { en: "Book now", es: "Reserva ahora" }
      : ESTIMATE_TRADES[trade] ? W.estimate
      : { en: "Contact us", es: "Contáctanos" };

    var css = [
      ":root{--light:#efede8;--light2:#e4e1da;--dark:#141517;--ink:" + theme.ink + ";--ink2:" + theme.ink2 + ";--paper:" + theme.paper + ";--paper2:" + theme.paper2 + ";--stone:" + theme.stone + ";--acc:" + accent + ";--acc2:" + accent2 + ";",
      "--disp:'" + fonts.display + "',Georgia,serif;--ital:'" + fonts.ital + "',Georgia,serif;--body:Inter,system-ui,-apple-system,'Segoe UI',Arial,sans-serif;--pad:clamp(22px,5.2vw,76px);--nav:64px}",
      "h1,h2,h3,p,li,.nm,.tx,.kick,.wm{overflow-wrap:anywhere}",
      "*,*::before,*::after{box-sizing:border-box}html{background:var(--ink);-webkit-text-size-adjust:100%;scroll-padding-top:80px}",
      "body{margin:0;background:var(--ink);color:var(--paper);font:400 17px/1.6 var(--body);overflow-x:clip}",
      "img{display:block;max-width:100%;height:auto}a{color:inherit}button{font:inherit;color:inherit}",
      ".wrap{max-width:1320px;margin:0 auto;padding:0 var(--pad)}",
      ".kick{font:600 12.5px/1.3 var(--body);letter-spacing:.2em;text-transform:uppercase;color:var(--acc);margin:0 0 18px}",
      ".h2{font:" + (fonts.dispW.indexOf("800") >= 0 || fonts.dispW.indexOf("900") >= 0 ? "800" : "400") + " clamp(38px,6.6vw,96px)/.98 var(--disp);letter-spacing:-.03em;margin:0 0 .45em;text-wrap:balance}",
      ".lede{font-size:clamp(17px,1.6vw,20px);color:color-mix(in srgb,var(--paper) 78%,transparent);max-width:34em;margin:0}",
      /* strip + nav */
      ".strip{margin:0;background:var(--acc);color:var(--ink);text-align:center;font:600 13px/1.35 var(--body);letter-spacing:.04em;padding:8px var(--pad)}",
      /* Run 28 (Dec 20, 2026): the nav carries NO backdrop-filter.
         Run 28's screenshots showed the sticky header's nav links
         blurred/ghosted once scrolled on 5 of 8 sites while the
         logo and buttons stayed sharp. The header's blur(12px)
         backdrop filter forces the bar into a filter layer whose
         backdrop is the page beneath it — since run 27 that
         backdrop includes the living-background layers, which
         repaint on a constant background-position pan, so the
         header layer is re-rasterized against a moving backdrop
         and its smallest text (the links) ghosts first. The bar
         now sits on a near-solid ink fill (94%), which reads the
         same over a dark page and needs no blur to stay legible;
         header text rasterizes once, sharp at any scroll depth. */
      ".nav{position:sticky;top:0;z-index:50;height:var(--nav);display:flex;align-items:center;gap:22px;padding:0 var(--pad);background:color-mix(in srgb,var(--ink) 94%,transparent);border-bottom:1px solid color-mix(in srgb,var(--paper) 9%,transparent);transition:opacity .45s ease}",
      /* Run 30 (Dec 20, 2026): the scrolled header is OPAQUE.
         Run 30's scroll frames ghosted page content through
         the sticky header on every site, light and dark
         sections alike: the 94% ink fill round 22 settled on
         still lets 6% of whatever scrolls beneath show
         through, and high-contrast copy (headings, the
         marquee, photo edges) reads clearly at 6% — worse,
         moving content under the bar draws the eye. The
         runtime adds .sc once the page is scrolled; from
         there the bar wears the page's own solid ink, so
         nothing shows through in either theme. The at-top
         look is unchanged. No blur returns: opacity, not
         glass, is what closes the see-through. */
      ".nav.sc{background:var(--ink)}",
      /* Run 32 (Dec 20, 2026): an anchor jump lands clear of
         the sticky bar. Run 32's nav jumps (#services, #prices,
         #contact…) put the landed section's top edge UNDER the
         bar — the browser scrolls the target to the very top of
         the viewport and the bar covers its first 64px, so the
         section's heading rendered clipped. scroll-margin-top
         is the standing offset every jump (nav links, the hero
         CTAs, the footer legal links) now lands with: the bar's
         own height plus a small breathing gap. The footer legal
         blocks carry ids too and get the same offset. */
      "section[id],#privacy,#terms{scroll-margin-top:calc(var(--nav) + 14px)}",
      ".wm{font:" + (fonts.dispW.indexOf("800") >= 0 || fonts.dispW.indexOf("900") >= 0 ? "800" : "400") + " 27px/1 var(--disp);letter-spacing:-.035em;text-decoration:none;display:inline-flex;align-items:center;gap:.38em;min-height:44px;padding:8px 0;white-space:nowrap}",
      /* R33: the mark chip — an accent square with the trade
         shape cut in the surface ink, standing BEFORE the name
         with the flex gap as clear space. It holds no letter,
         so it can never eat one (run 40's top fault). */
      ".wm-mark{position:relative;flex:0 0 auto;width:.68em;height:.68em;border-radius:24%;background:var(--acc)}",
      ".wm-mark::after{content:'';position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:var(--ink)}",
      ".wm-drop::after{width:.30em;height:.30em;border-radius:50% 50% 50% 0;transform:translate(-50%,-50%) rotate(-45deg)}",
      ".wm-dot::after{width:.27em;height:.27em;border-radius:50%}",
      ".wm-bar::after{width:.42em;height:.09em;border-radius:2px}",
      ".wm-leaf::after{width:.30em;height:.30em;border-radius:0 70% 0 70%}",
      ".wm-ring::after{width:.30em;height:.30em;border-radius:50%;background:none;border:.07em solid var(--ink)}",
      ".links{display:none;gap:28px;margin-left:auto}.links a{text-decoration:none;font-size:15px;color:var(--stone);padding:12px 0;transition:color .2s}.links a:hover{color:var(--paper)}",
      ".navr{display:flex;gap:10px;align-items:center;margin-left:auto}",
      ".lang{display:flex;border:1px solid color-mix(in srgb,var(--paper) 22%,transparent);border-radius:999px;padding:3px}",
      ".lang button{border:0;background:none;padding:7px 12px;min-width:44px;min-height:36px;border-radius:999px;font:600 13px/1 var(--body);letter-spacing:.06em;cursor:pointer;color:var(--stone)}",
      ".lang button[aria-pressed=true]{background:var(--paper);color:var(--ink)}",
      ".navcall{display:none;text-decoration:none;font:600 14px/1 var(--body);padding:12px 18px;border-radius:999px;background:var(--acc);color:var(--ink)}",
      "@media(min-width:900px){.links{display:flex}.navr{margin-left:28px}.navcall{display:inline-flex}}",
      /* R32-BEGIN navnowrap: Run 39 (Dec 21, 2026): on every
         inspected desktop header the nav links wrapped over two to
         four lines and the call pill crushed into a tall circle —
         worst in Spanish, whose link labels run long ("Cómo
         funciona", "Nuestro trabajo"). Nothing in the header
         forbade wrapping: .links a and .navcall carried no nowrap,
         and at 900-1240px the wordmark, three links, the language
         toggle and the call pill simply did not fit at full size,
         so each item folded instead of the row shrinking. Nav items
         now never wrap, and the mid band (900-1240px) tightens
         gaps, type and the pill so the whole row fits on one line;
         the full-size row returns above 1240px. Look, fonts and
         colors unchanged. */
      ".links a{white-space:nowrap}",
      ".navcall{white-space:nowrap;flex:0 0 auto;align-items:center}",
      "@media(min-width:900px) and (max-width:1240px){.nav{gap:14px}.links{gap:16px}.links a{font-size:14px}.navr{margin-left:14px;gap:8px}.lang button{padding:7px 9px;min-width:40px}.navcall{padding:11px 14px;font-size:13px}.wm{font-size:" + Math.max(19, Math.min(27, Math.floor(300 / Math.max(1, String(name || "").length) * 0.56))) + "px}}",
      /* R32-END navnowrap */
      /* hero */
      ".hero{position:relative;padding:28px var(--pad) 56px;display:grid;gap:28px}",
      ".hero h1{font:" + (fonts.dispW.indexOf("800") >= 0 || fonts.dispW.indexOf("900") >= 0 ? "800" : "400") + " clamp(46px,11vw,150px)/.92 var(--disp);letter-spacing:-.045em;margin:0;text-wrap:balance}",
      ".hero h1 .w{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em;margin-bottom:-.08em}",
      ".hero h1 .w>span{display:inline-block;animation:rise 1s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i)*90ms + 150ms)}",
      "@keyframes rise{from{transform:translateY(105%)}}",
      ".hero .lede{margin-top:22px}",
      ".ctas{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}",
      ".btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 26px;border-radius:999px;text-decoration:none;font:600 16px/1 var(--body);border:1px solid transparent;cursor:pointer}",
      ".btn-a{background:var(--acc);color:var(--ink)}.btn-g{border-color:color-mix(in srgb,var(--paper) 30%,transparent);color:var(--paper)}",
      ".hero>.hero-copy,.hero>.hero-media{position:relative;z-index:1}.hero-bg{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}.hero-bg canvas{position:absolute;left:0;bottom:0;width:100%;height:100%}",
      ".hero-bg[data-bg=drift]::before{content:'';position:absolute;top:-20%;bottom:-20%;left:-60%;width:220%;background:radial-gradient(30% 45% at 30% 40%,color-mix(in srgb,var(--acc) 20%,transparent),transparent 70%),radial-gradient(28% 40% at 68% 62%,color-mix(in srgb,var(--acc) 12%,transparent),transparent 70%);animation:hbdrift 22s ease-in-out infinite alternate;will-change:transform}@keyframes hbdrift{to{transform:translateX(22%)}}",
      ".hb-o{position:absolute;border-radius:50%;background:color-mix(in srgb,var(--acc) 16%,transparent);animation:hbfloat var(--t) ease-in-out var(--dl) infinite alternate;will-change:transform}@keyframes hbfloat{from{transform:translateY(24px)}to{transform:translateY(-44px)}}",
      ".hb-sweep{position:absolute;inset:0;z-index:3;pointer-events:none;background:linear-gradient(105deg,transparent 36%,rgba(255,255,255,.26) 50%,transparent 64%);transform:translateX(-130%);animation:hbsweep 7s ease-in-out 2.6s infinite}@keyframes hbsweep{0%{transform:translateX(-130%)}32%,100%{transform:translateX(130%)}}",
      ".trail-cv{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:60}",
      ".hero-media{position:relative;border-radius:22px;overflow:hidden;aspect-ratio:4/5;animation:clipin 1.3s cubic-bezier(.7,0,.2,1) both .2s}",
      ".hero-media img{width:100%;height:100%;object-fit:cover;transform:scale(1.08);animation:settle 2.2s cubic-bezier(.2,.8,.2,1) both .2s}",
      "@keyframes clipin{from{clip-path:inset(100% 0 0 0 round 22px)}to{clip-path:inset(0 0 0 0 round 22px)}}@keyframes settle{to{transform:scale(1)}}",
      /* R33: the -34px allowance forgot the sample strip in
         flow above the nav; counting it, the hero ends at the
         first viewport's edge and the bottom-anchored H1
         begins inside it (run 40: showcase H1s below fold). */
      "@media(min-width:900px){.hero{grid-template-columns:1.08fr .92fr;align-items:end;padding:56px var(--pad) 90px;min-height:calc(100vh - var(--nav) - 92px)}.hero-media{aspect-ratio:auto;height:100%;min-height:520px}}",
      ".hero-media img.hero-photo{animation:settle 2.2s cubic-bezier(.2,.8,.2,1) both .2s,kb 22s ease-in-out 2.4s infinite alternate}",
      "@keyframes kb{from{transform:scale(1) translate(0,0)}to{transform:scale(1.09) translate(-1.6%,-1.2%)}}",
      ".hero-sig{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}",
      ".hero-seam{position:absolute;top:-5%;bottom:-5%;width:3px;left:0;background:var(--acc);box-shadow:0 0 28px 6px color-mix(in srgb,var(--acc) 75%,transparent);opacity:0;pointer-events:none}",
      ".hero-tag{position:absolute;left:16px;bottom:16px;padding:8px 14px;border-radius:999px;background:rgba(0,0,0,.55);color:#fff;font:600 12px/1 var(--body);letter-spacing:.16em;text-transform:uppercase;backdrop-filter:blur(6px);transition:opacity .6s}",
      /* intro curtain: the name fills the screen, the object letter drops into its own place (added by script only) */
      ".intro{position:fixed;inset:0;z-index:100;background:var(--ink);color:var(--paper);display:grid;place-items:center;align-content:center;gap:14px;cursor:pointer;clip-path:inset(0 0 0 0);transition:clip-path .9s cubic-bezier(.75,0,.2,1)}",
      ".intro.out{clip-path:inset(0 0 100% 0)}",
      ".intro .wm{font-size:var(--fs,22vw);min-height:0;padding:0;line-height:.9}",
      ".intro .ch{display:inline-block;opacity:0;transform:translateY(60%);animation:chin .7s cubic-bezier(.2,.9,.2,1) forwards;animation-delay:calc(var(--i)*var(--step,70ms) + 120ms)}",
      ".intro .wm-mark{opacity:0;transform:translateY(-120%) rotate(-12deg);animation:chdrop .8s cubic-bezier(.3,1.6,.4,1) forwards;animation-delay:calc(var(--i)*var(--step,70ms) + 120ms)}",
      ".intro .wm-mark::after{transform:translate(-50%,-50%) scale(var(--ms,1))}.intro .wm-drop::after{transform:translate(-50%,-50%) rotate(-45deg)}",
      "@keyframes chin{to{opacity:1;transform:none}}@keyframes chdrop{to{opacity:1;transform:none}}",
      ".intro .tg{font:600 13px/1.3 var(--body);letter-spacing:.22em;text-transform:uppercase;color:var(--acc);opacity:0;animation:chin .6s ease forwards;animation-delay:var(--td,1.1s)}",
      /* moving band of services */
      /* R33: the marquee's moving words used to clip hard at
         the viewport edges (run 40, detailing + cleaning); the
         edge fade mask lets them dissolve instead of slicing. */
      ".marq{overflow:hidden;padding:26px 0;background:var(--ink);border-top:1px solid color-mix(in srgb,var(--paper) 9%,transparent);border-bottom:1px solid color-mix(in srgb,var(--paper) 9%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}",
      ".marq-in{display:flex;width:max-content;animation:marq 26s linear infinite}",
      ".marq-in span{font:" + (fonts.dispW.indexOf("800") >= 0 || fonts.dispW.indexOf("900") >= 0 ? "800" : "400") + " clamp(40px,8vw,104px)/1 var(--disp);letter-spacing:-.03em;white-space:nowrap;padding-right:.5em}",
      ".marq-in span.ol{color:transparent;-webkit-text-stroke:1.5px var(--acc)}",
      ".marq-in b{color:var(--acc);font-weight:400;padding-right:.5em;font-size:clamp(40px,8vw,104px);line-height:1}",
      "@keyframes marq{to{transform:translateX(-50%)}}",
      /* photo reveals: the frame opens, not just a fade */
      ".js .rvc{clip-path:inset(14% 10% 14% 10% round 20px);transition:clip-path 1.1s cubic-bezier(.7,0,.2,1)}.js .rvc img{transform:scale(1.18);transition:transform 1.6s cubic-bezier(.2,.8,.2,1)}",
      ".js .rvc.in{clip-path:inset(0 0 0 0 round 20px)}.js .rvc.in img{transform:none}",
      /* story scene */
      ".story{position:relative;height:300vh;background:var(--light);color:var(--dark)}",
      ".story-stage{position:sticky;top:var(--nav);height:calc(100vh - var(--nav));overflow:hidden;display:grid;grid-template-rows:auto 1fr}",
      ".story-head{padding:22px var(--pad) 12px;display:flex;justify-content:space-between;align-items:flex-end;gap:20px}",
      ".story-head .h2{font-size:clamp(30px,4.6vw,64px);margin:0;color:var(--dark)}",
      ".story-count{font:600 13px/1 var(--body);letter-spacing:.14em;color:#8a867d;white-space:nowrap}.story-count::after{content:attr(data-c)}",
      ".story-frame{position:relative;margin:0 var(--pad) var(--pad);border-radius:20px;overflow:hidden;background:var(--light2)}",
      ".story-frame img,.story-frame canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}",
      ".story-sketch{filter:grayscale(1) contrast(1.35) brightness(1.18)}",
      ".story-sketch.drawn{filter:none}",
      ".story-real{clip-path:circle(var(--r,78%) at 50% 55%)}",
      /* Run 33 (Dec 20, 2026): in sketch mode the real photo no
         longer shows through the circle clip at all. Run 33's
         sites 3, 4, 6 and 7 read the slide change as broken: the
         re-armed replay shrank --r back through the circle while
         the sketch layer's own clip wiped in from the left, so
         mid-change the frame showed a black-and-white strip at
         the left, a small circular crop of the photo in the
         centre and blank cream everywhere else — three partial
         reveals stacked into one distorted composition. The
         sketch change is now a crossfade: the sketch layer
         stands fully open (paint pins its clip, below) and the
         photo dissolves over the whole frame on the frame's
         --o, driven by the same reveal progress as --r. At
         every instant the frame shows the drawing, the photo,
         or a blend of the two — never a strip, a circle or a
         blank. This rule outranks the shared circle rule above
         (two classes against one); the circle rule still
         stands for the stylesheet's pre-script default. (The
         wipe branch stood untouched by this round; run 34
         converted it the same way — see the rules below.) --o
         defaults to 1, so slide 1 is full colour before any
         script runs, exactly as round 26 left it. */
      ".story-sketchmode .story-real{clip-path:none;opacity:var(--o,1)}",
      ".story-wipe .story-real{clip-path:inset(0 0 0 var(--x,0%))}",
      ".story-seam{position:absolute;top:0;bottom:0;left:var(--x,100%);width:2px;background:var(--acc);box-shadow:0 0 24px 4px color-mix(in srgb,var(--acc) 70%,transparent);display:none}",
      ".story-wipe .story-seam{display:block}",
      /* Run 34 (Dec 20, 2026): the wipe change is a crossfade
         too. Round 26 converted the sketch branch and left the
         wipe on its clip, and run 34's poster build was caught
         mid-change in exactly the composition round 26 killed
         on the sketch side: the dulled base standing on the
         left two-thirds, the full-colour photo clipped in on
         the right, the accent seam as a vertical divider
         between them. The wipe now renders like the sketch: the
         real photo stands whole over the base (the before
         photo, or the finished photo dulled) and dissolves in
         on the frame's --o, which paint drives from the same
         progress that used to drive the clip (see paint). The
         clip rule above stays as the pre-script default (--x
         rests at 0%, fully open, before any script runs) and
         this rule outranks it at equal specificity by coming
         after it; the seam — the divider made visible — is
         retired in wipe mode by the same means. At every
         instant the frame shows the base, the photo, or a blend
         of the two: never a partial clip, never a divider. The
         scroll still washes before into after; it washes by
         dissolving, the trade round 26 already accepted on the
         sketch side. --o defaults to 1, so slide 1 is full
         colour before any script runs. */
      ".story-wipe .story-real{clip-path:none;opacity:var(--o,1)}",
      ".story-wipe .story-seam{display:none}",
      /* R29-BEGIN awaiting */
      /* Run 36 (Dec 21, 2026): while the story photo is still
         loading, do not let its empty image layer expose the
         sketch/dull base as if it were a washed-out photo.
         The frame is marked only by the runtime wiring below;
         removing the mark fades the loaded photo in. */
      ".story-frame.awaiting .story-real{opacity:0}",
      ".story-frame:not(.awaiting) .story-real{transition:opacity .6s ease}",
      /* R29-END awaiting */
      ".story-dull{filter:grayscale(.5) sepia(.65) hue-rotate(30deg) saturate(.65) brightness(.5) contrast(1.25)}",
      ".story-wipe .story-frame img{object-position:50% 78%}",
      ".beats{position:absolute;left:0;right:0;bottom:0;padding:24px;background:linear-gradient(transparent,rgba(0,0,0,.55));color:#fff;min-height:40%;display:flex;align-items:flex-end}",
      ".beat{position:absolute;left:24px;right:24px;bottom:26px;margin:0;font:500 clamp(19px,2.2vw,30px)/1.25 var(--body);max-width:26em;opacity:0;transform:translateY(14px);transition:opacity .45s,transform .45s}",
      ".beat.on{opacity:1;transform:none}",
      ".story-bar{position:absolute;left:24px;right:24px;top:18px;height:3px;background:rgba(255,255,255,.28);border-radius:2px;overflow:hidden}",
      ".story-bar i{display:block;height:100%;width:calc(var(--p,0)*100%);background:var(--acc)}",
      "@media(max-width:899px){.hero{padding-top:14px;gap:22px}.hero-media{order:-1;aspect-ratio:5/4}.story{height:190vh}.story-frame{margin-bottom:92px}.hero h1{font-size:clamp(52px,14vw,96px)}}",
      /* services: timed showcase */
      ".svc{padding:96px 0;background:var(--ink)}",
      ".svc-grid{display:grid;gap:28px;margin-top:36px}",
      ".svc-media{position:relative;border-radius:20px;overflow:hidden;aspect-ratio:4/3;background:var(--ink2)}",
      ".svc-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.04);transition:opacity .9s,transform 3.6s linear}",
      ".svc-media img.on{opacity:1;transform:scale(1)}",
      ".svc-ph{position:absolute;inset:0;display:flex;align-items:flex-end;padding:28px;font:400 clamp(34px,6vw,64px)/1 var(--disp);color:var(--light);background:radial-gradient(circle at 80% 20%,color-mix(in srgb,var(--acc) 55%,transparent),transparent 60%),var(--ink2);opacity:0;transition:opacity .9s}.svc-ph.on{opacity:1}",
      ".svc-list{list-style:none;margin:0;padding:0;display:grid;gap:4px}",
      ".svc-item button{width:100%;text-align:left;background:none;border:0;border-top:1px solid color-mix(in srgb,var(--paper) 12%,transparent);padding:18px 0 16px;cursor:pointer;display:grid;gap:6px}",
      ".svc-item .nm{font:" + (fonts.dispW.indexOf("800") >= 0 || fonts.dispW.indexOf("900") >= 0 ? "700" : "400") + " clamp(24px,2.6vw,34px)/1.1 var(--disp);letter-spacing:-.02em;color:var(--stone);transition:color .3s}",
      ".svc-item .tx{color:color-mix(in srgb,var(--paper) 70%,transparent);font-size:16px;max-height:0;overflow:hidden;transition:max-height .5s}",
      ".svc-item .pr{font-size:14px;color:var(--acc)}",
      ".svc-item .pg{height:2px;background:color-mix(in srgb,var(--paper) 12%,transparent);border-radius:2px;overflow:hidden;margin-top:6px}",
      ".svc-item .pg i{display:block;height:100%;width:0;background:var(--acc)}",
      ".svc-item.on .nm{color:var(--paper)}.svc-item.on .tx{max-height:8em}",
      "@media(min-width:900px){.svc-grid{grid-template-columns:1.1fr .9fr;align-items:center;gap:64px}.svc-media{aspect-ratio:5/4}}",
      /* process on the flow field */
      ".proc{position:relative;padding:100px 0;background:var(--ink2);overflow:hidden}",
      ".proc canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}",
      ".proc .wrap{position:relative}",
      ".steps{display:grid;gap:18px;margin-top:40px;counter-reset:s}",
      ".step{border:1px solid color-mix(in srgb,var(--paper) 12%,transparent);border-radius:18px;padding:26px;background:color-mix(in srgb,var(--ink) 55%,transparent);backdrop-filter:blur(4px)}",
      ".step::before{counter-increment:s;content:'0' counter(s);display:block;font:400 44px/1 var(--ital);font-style:italic;color:var(--acc);margin-bottom:14px}",
      ".step h3{font:600 21px/1.25 var(--body);margin:0 0 8px}.step p{margin:0;color:color-mix(in srgb,var(--paper) 72%,transparent)}",
      "@media(min-width:900px){.steps{grid-template-columns:repeat(3,1fr)}}",
      /* filmstrip */
      ".work{padding:clamp(64px,9vw,96px) 0 clamp(48px,7vw,80px);background:var(--light);color:var(--dark)}",
      ".work .h2{color:var(--dark)}",
      ".strip-x{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:var(--pad);padding:8px var(--pad) 22px;scrollbar-width:none;cursor:grab}",
      ".strip-x::-webkit-scrollbar{display:none}",
      ".strip-x figure{flex:0 0 78%;margin:0;scroll-snap-align:start;border-radius:18px;overflow:hidden;aspect-ratio:4/5;background:var(--light2)}",
      ".strip-x img{width:100%;height:100%;object-fit:cover}",
      ".strip-hint{padding:0 var(--pad);font-size:14px;color:#8a867d}",
      ".strip-prog{margin:0 var(--pad);height:2px;background:var(--light2);border-radius:2px;overflow:hidden}.strip-prog i{display:block;height:100%;width:30%;background:var(--dark);transform-origin:left}",
      "@media(min-width:900px){.strip-x figure{flex-basis:31%}}",
      /* prices */
      ".prices{padding:96px 0;background:var(--ink2)}",
      ".pl{list-style:none;margin:30px 0 0;padding:0;display:grid}",
      ".pl li{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;padding:22px 0;border-top:1px solid color-mix(in srgb,var(--paper) 12%,transparent)}",
      ".pl h3{font:600 19px/1.3 var(--body);margin:0 0 4px}.pl p{margin:0;font-size:15px;color:color-mix(in srgb,var(--paper) 66%,transparent);max-width:30em}",
      ".pv{text-align:right;white-space:nowrap;display:grid;justify-items:end}.pn{font:" + (fonts.dispW.indexOf("800") >= 0 || fonts.dispW.indexOf("900") >= 0 ? "700" : "400") + " clamp(30px,3.4vw,44px)/1 var(--disp);color:var(--acc);letter-spacing:-.02em}.pf,.pu{font-size:13px;color:var(--stone)}",
      "@media(min-width:900px){.pl{grid-template-columns:1fr 1fr;column-gap:64px}}",
      /* contact */
      /* Run 35 (Dec 21, 2026): the contact section's bottom
         padding drops from 110px to 20px (84px to 20px on
         phones, in the max-899 line below). Rounds 26/27
         emptied the facts box itself (frame reservation,
         stretch), yet every run-35 site still showed a large
         empty band below the contact facts in every branch —
         the band was this padding: the section's own bottom
         inset, constant across photo, form and solo branches,
         which is why no branch fix ever moved it. The section
         now ends shortly after its content; the top inset
         (the section's breathing room) is untouched. */
      ".contact{padding:96px 0 20px;background:var(--ink)}",
      ".c-grid{display:grid;gap:36px;margin-top:30px}",
      ".facts{display:grid;gap:18px;align-content:start}.facts p{margin:0}.facts .lb{font:600 12px/1.3 var(--body);letter-spacing:.18em;text-transform:uppercase;color:var(--stone);margin-bottom:4px}",
      ".facts .big{font:" + (fonts.dispW.indexOf("800") >= 0 || fonts.dispW.indexOf("900") >= 0 ? "700" : "400") + " clamp(28px,3.4vw,44px)/1.1 var(--disp);text-decoration:none}",
      /* Run 28 (Dec 20, 2026): the contact photo reserves
         nothing. The old rule fixed the frame at aspect-ratio
         4/3, so a slow photo left a giant blank hole and a
         missing one (with the grid still dealing its second
         column) left a whole empty side. Now the frame takes
         the photo's own height when the photo arrives: the img
         renders at its natural aspect with no reserved box, the
         frame stays invisible until the runtime marks it loaded
         (.ld, see the contact-photo wiring in the runtime), an
         errored photo is removed outright, and a grid with no
         second child at all (.solo) collapses to one column so
         the facts sit at natural width and height. */
      ".c-photo{border-radius:20px;overflow:hidden}.c-photo img{display:block;width:100%;height:auto}",
      /* Run 33 (Dec 20, 2026): an unjudged contact frame now
         reserves NO height. Runs 22-30 gave the photo four
         judges (the wiring's load/error listeners and 9s
         watchdog, the safety pass at 4s and its in-flight
         re-judge at 9s), and photo-less contacts read complete
         in runs 31-32 — yet run 33's sites 1, 7 and 8 again
         showed a large empty area under the contact facts.
         The assembled markup of a photo-less build is a clean
         solo grid on every skeleton (nothing to fix there);
         the hole's only remaining shape is a frame that WAS
         in the markup — a spare photo the no-repeat audit
         assigned — whose image took its natural height while
         the .ld mark never landed on that view, leaving a
         full-height invisible box beside the facts. The
         judges stay, but the frame's footprint no longer
         depends on them: height 0 and overflow hidden until
         .ld, natural height the moment the mark lands (the
         second .ld rule below). A frame no judge ever
         reaches is now indistinguishable from no frame at
         all, on every skeleton, judges or no judges. */
      ".js .c-photo{opacity:0;height:0;overflow:hidden;transition:opacity .7s ease}.js .c-photo.ld{opacity:1}.js .c-photo.ld{height:auto}",
      /* Run 34 (Dec 20, 2026): a loaded contact photo is
         BOUNDED. Rounds 28-33 policed the frame's footprint
         before the photo arrived; run 34's holes were AFTER it
         arrived: a portrait library photo at the column's full
         width stands 700-900px tall, and the grid row — and
         with it the section — grew to the photo, leaving the
         facts standing at the top of a tall empty field on 7
         of 8 sites. The photo now caps at 520px and covers its
         frame (the frame keeps the photo's width and the
         height the cap leaves, the image centre-cropped by
         object-fit, never stretched): the section's height is
         the taller of the facts and a bounded photo, on every
         build. The pre-load rules above are untouched — an
         unjudged frame still reserves nothing. */
      /* R29-BEGIN contact-photo-cap */
      ".c-photo img{max-height:360px;object-fit:cover}",
      /* R29-END contact-photo-cap */
      "form.cf{display:grid;gap:14px}form.cf label{font-size:14px;color:var(--stone)}",
      "form.cf input,form.cf select,form.cf textarea{width:100%;font:16px/1.4 var(--body);padding:14px 16px;border-radius:12px;border:1px solid color-mix(in srgb,var(--paper) 18%,transparent);background:var(--ink2);color:var(--paper)}",
      "form.cf textarea{min-height:110px;resize:vertical}.cf-ok{color:var(--acc);margin:0}",
      /* Run 29 (Dec 20, 2026): the two-column layout is now
         EARNED, never assumed. Round 22's solo only covered the
         grid that assembled without a second child; run 29's
         sites 4 and 8 carried a photo in the markup whose frame
         never became visible (the load mark never landed on
         those builds), and the desktop grid dealt its second
         column to a frame with nothing in it — a large empty
         hole at the facts' natural height. Site 5's photo-less
         contact went solo and still read as an empty field: one
         narrow facts column standing in a tall section. The
         desktop grid now starts at one column and widens only
         when a second child is actually there to see: a form
         (it renders with the page) or a photo frame the runtime
         has marked loaded (.ld). A photo in flight, errored or
         stranded by any path leaves the section single-column
         at natural height — the hole has no layout left to live
         in. And a solo facts block spreads across the width as
         a finished band instead of a column in an empty field. */
      "@media(min-width:900px){.c-grid{grid-template-columns:1fr;gap:80px}.c-grid:has(form.cf),.c-grid:has(.c-photo.ld){grid-template-columns:.9fr 1.1fr}.c-grid.solo{grid-template-columns:1fr}.c-grid.solo .facts{display:flex;flex-wrap:wrap;gap:22px 64px;align-items:flex-start}.c-grid{align-items:start}.c-grid .facts{align-self:center}}",
      /* R32-BEGIN sectionfill: Run 39 (Dec 21, 2026): the ready
         landscaping site's contact section stood with its facts
         hugging the left and the whole right half empty. The
         two-column grid only existed once the contact photo had
         LOADED (.c-photo.ld in the :has rule above) — a slow or
         late photo left the one-column default standing, facts
         narrow at the left of a full-width section. The build
         now decides at assembly: a contact block with a form or
         a photo is a duo from the first frame (the duo class,
         emitted in the contact markup), the photo cell reserves
         its aspect while it loads, and the photo itself loads
         eager so the settled layout is the first layout. The
         runtime's dead-photo path still adds .solo, and duo.solo
         collapses back to one column — a photo that never
         arrives leaves no reserved hole. The timeline process
         heals the same way: its step text capped at 34em inside
         a full-width section read as a half-empty band on
         desktop, so at desktop width the three steps stand
         across the section instead of down its left edge. */
      "@media(min-width:900px){.c-grid.duo{grid-template-columns:.9fr 1.1fr}.c-grid.duo.solo{grid-template-columns:1fr}.tsteps{grid-template-columns:repeat(3,1fr);gap:0 34px}.tstep p{max-width:none}}",
      ".c-grid.duo .c-photo{height:auto;aspect-ratio:4/3;background:var(--ink2)}",
      ".c-grid.duo .c-photo img{width:100%;height:100%;object-fit:cover}",
      /* R32-END sectionfill */
      /* Run 34 (Dec 20, 2026): the two-column grid no longer
         STRETCHES its children. align-items:start (the last rule
         in the media block above) ends the facts box at its own
         content in every branch — photo displayed, form, or
         neither — where the grid's default stretch used to hold
         the facts box open to the taller column's height, an
         empty area inside the box itself (run 34 sites 1, 2, 4,
         5, 6, 7, 8, beside or below the facts). Together with
         the photo cap above, every box in the section now ends
         where its content ends. */
      /* phone: Seba's ~7,000px ceiling at 390px (batch test Dec 17 found 7,900px) */
      "html{overflow-x:clip}@media(max-width:899px){.nav{gap:12px}.wm{font-size:" + Math.max(15, Math.min(27, Math.floor(232 / (Math.max(name.length, 1) * 0.56)))) + "px;min-width:0;flex:0 1 auto}.navr{flex:0 0 auto}}" +
      "@media(max-width:899px){.proc{padding:64px 0}.steps{gap:12px;margin-top:26px}.step{display:grid;grid-template-columns:auto 1fr;column-gap:16px;padding:18px 20px}.step::before{grid-row:span 2;font-size:34px;margin:0}.step h3{font-size:19px}.contact{padding:64px 0 20px}.prices{padding-top:64px;padding-bottom:64px}.pl li{padding:16px 0}.svc{padding-top:64px;padding-bottom:64px}.work{padding-top:60px;padding-bottom:60px}}",
      /* footer + legal */
      "footer{padding:56px 0 120px;background:var(--ink2);color:var(--stone);font-size:15px}",
      ".f-grid{display:grid;gap:22px}.f-grid .wm{color:var(--paper)}",
      ".legal-links{display:flex;gap:18px;flex-wrap:wrap}.legal-links a{color:var(--paper)}",
      ".legal{margin-top:28px;display:grid;gap:14px;max-width:46em}.legal h3{font:600 15px/1.3 var(--body);color:var(--paper);margin:0 0 4px}.legal p{margin:0;font-size:14px}",
      "@media(min-width:900px){.f-grid{grid-template-columns:1fr auto;align-items:end}footer{padding-bottom:56px}}",
      /* sticky phone bar */
      ".pbar{position:fixed;left:12px;right:12px;bottom:12px;z-index:60;display:flex;gap:8px;padding:8px;border-radius:999px;background:color-mix(in srgb,var(--ink) 86%,transparent);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid color-mix(in srgb,var(--paper) 12%,transparent);transition:opacity .45s ease}",
      ".pbar a{flex:1;display:flex;align-items:center;justify-content:center;min-height:48px;border-radius:999px;text-decoration:none;font:600 15px/1 var(--body);color:var(--paper)}",
      ".pbar a.pa{background:var(--acc);color:var(--ink)}",
      "@media(min-width:900px){.pbar{display:none}}",
      /* reveal on scroll (content visible without JS: only .js pages hide first) */
      ".js .rv{opacity:0;transform:translateY(26px);transition:opacity .8s,transform .8s cubic-bezier(.2,.8,.2,1)}.js .rv.in{opacity:1;transform:none}",
      "@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.js .rv{opacity:1;transform:none}.story{height:auto}.story-stage{position:relative;height:auto}.story-frame{aspect-ratio:4/3}.story-real{clip-path:none!important}.story-sketch{display:none}.beats{position:relative;background:none;color:var(--ink);padding:16px 0;min-height:0;display:grid;gap:10px}.beat{position:static;opacity:1;transform:none}.story-bar,.story-seam{display:none!important}.proc canvas{display:none}.hero-sig,.hero-seam,.hero-tag{display:none}.marq-in{flex-wrap:wrap;width:auto}.marq-in [aria-hidden]{display:none}.js .rvc{clip-path:none}.js .rvc img{transform:none}}"
    ].join("\n");
    /* run 18: skeleton-only presentation (poster + ledger). The
       shared block above never styles these classes, and these blocks
       never restyle the shared ones, so the three skeletons cannot
       leak into each other. */
    var d8 = (fonts.dispW.indexOf("800") >= 0 || fonts.dispW.indexOf("900") >= 0) ? "800" : "400";
    if (skeleton === "poster") css += "\n" + [
      /* R33: the poster hero was min(92vh) PLUS the strip and
         nav in flow above it, so the section ran past the
         first viewport and the bottom-anchored H1 began below
         the fold (run 40, 2 builds). The hero now ends where
         the first viewport ends and the copy's top pad
         shrinks to match. */
      ".hero-p{position:relative;min-height:min(calc(100svh - var(--nav) - 52px),880px);display:flex;align-items:flex-end;overflow:hidden;background:var(--ink2)}",
      ".hero-p .hp-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:kb2 26s ease-in-out infinite alternate}",
      "@keyframes kb2{from{transform:scale(1.02)}to{transform:scale(1.12) translate(-1.6%,-1.2%)}}",
      ".hero-p::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,10,12,.34),rgba(10,10,12,.08) 42%,rgba(10,10,12,.78));pointer-events:none}",
      ".hero-p .hp-copy{position:relative;z-index:1;padding:72px var(--pad) 52px;max-width:940px;color:#fff}",
      ".hero-p .kick{display:inline-block;background:rgba(0,0,0,.45);padding:7px 13px;border-radius:999px;color:#fff;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}",
      ".hero-p h1{font:" + d8 + " clamp(44px,8.6vw,118px)/.96 var(--disp);letter-spacing:-.04em;margin:0;text-wrap:balance}",
      ".hero-p .lede{color:rgba(255,255,255,.88);margin-top:20px}",
      "@media(max-width:899px){.hero-p{min-height:calc(100svh - var(--nav) - 52px)}.hero-p .hp-copy{padding-top:64px}}",
      ".cards{display:grid;gap:20px;margin-top:36px}",
      ".card{border:1px solid color-mix(in srgb,var(--paper) 12%,transparent);border-radius:20px;overflow:hidden;background:var(--ink2)}",
      ".card img{width:100%;aspect-ratio:16/10;object-fit:cover}",
      ".card .cb{padding:20px 22px 24px}",
      ".card h3{font:" + d8 + " clamp(22px,2.2vw,28px)/1.15 var(--disp);letter-spacing:-.02em;margin:0 0 8px}",
      ".card p{margin:0 0 12px;color:color-mix(in srgb,var(--paper) 72%,transparent)}",
      ".card .pr{color:var(--acc);font-size:15px}",
      "@media(min-width:900px){.cards{grid-template-columns:repeat(3,1fr)}" +
      /* R33: a 4-card grid on 3 columns leaves the 3+1 orphan
         row — one card stranded over two empty thirds (run
         40's barber). Four cards deal 2 by 2; a count of
         3k+1 above four lets the last card take the full row
         instead of stranding. The count rides on data-n,
         stamped where the grid is built. */
      ".cards[data-n=\"4\"]{grid-template-columns:repeat(2,1fr)}.cards[data-n=\"7\"] .card:last-child,.cards[data-n=\"10\"] .card:last-child{grid-column:1/-1}}",
      ".gx{display:grid;gap:16px;padding:8px var(--pad) 22px;grid-template-columns:1fr 1fr}",
      ".gx figure{margin:0;border-radius:18px;overflow:hidden;aspect-ratio:4/3;background:var(--light2)}",
      ".gx img{width:100%;height:100%;object-fit:cover}",
      "@media(min-width:900px){.gx{grid-template-columns:repeat(3,1fr)}}"
    ].join("\n");
    if (skeleton === "ledger") css += "\n" + [
      ".hero-l{padding:44px 0 28px}",
      ".hero-l h1{font:" + d8 + " clamp(46px,9.6vw,128px)/.95 var(--disp);letter-spacing:-.04em;margin:0;text-wrap:balance}",
      ".hl-cols{display:grid;gap:20px;margin-top:22px;align-items:start}",
      ".hero-l .ctas{margin-top:0}",
      "@media(min-width:900px){.hl-cols{grid-template-columns:1.2fr .8fr}.hero-l .ctas{justify-content:flex-end}}",
      ".banner{margin:4px var(--pad) 0;border-radius:22px;overflow:hidden;aspect-ratio:16/10;background:var(--ink2)}",
      ".banner img{width:100%;height:100%;object-fit:cover}",
      "@media(min-width:900px){.banner{aspect-ratio:21/9}}",
      ".srows{list-style:none;margin:36px 0 0;padding:0}",
      ".srow{display:grid;grid-template-columns:84px 1fr auto;gap:18px;align-items:center;padding:18px 0;border-top:1px solid color-mix(in srgb,var(--paper) 12%,transparent)}",
      ".srow .sth{width:84px;height:84px;border-radius:14px;object-fit:cover}",
      ".srow .sth-n{background:var(--ink2);display:block}",
      ".srow .sb{display:grid;gap:4px}",
      ".srow .nm{font:" + d8 + " clamp(22px,2.4vw,30px)/1.15 var(--disp);letter-spacing:-.02em}",
      ".srow .tx{color:color-mix(in srgb,var(--paper) 70%,transparent);font-size:16px}",
      ".srow .pr{color:var(--acc);font-size:15px;white-space:nowrap}",
      "@media(max-width:899px){.srow{grid-template-columns:64px 1fr}.srow .sth{width:64px;height:64px}.srow .pr{grid-column:2}}",
      ".tsteps{display:grid;margin-top:36px;counter-reset:ts}",
      ".tstep{position:relative;padding:2px 0 30px 42px;border-left:2px solid color-mix(in srgb,var(--acc) 45%,transparent)}",
      ".tstep:last-child{padding-bottom:4px}",
      ".tstep::before{counter-increment:ts;content:'0' counter(ts);position:absolute;left:-17px;top:-4px;width:32px;height:32px;border-radius:50%;background:var(--ink2);border:2px solid var(--acc);color:var(--acc);font:600 13px/29px var(--body);text-align:center}",
      ".tstep h3{font:600 21px/1.25 var(--body);margin:0 0 6px}.tstep p{margin:0;color:color-mix(in srgb,var(--paper) 72%,transparent);max-width:34em}"
    ].join("\n");

    /* Run 25 (Dec 20, 2026): intro variety + headline protection,
       shared by all three skeletons.
       (a) The hero headlines leave the shared overflow-wrap:anywhere
       rule: a word breaks at a space or not at all, and a headline
       carrying a long word wears hl-long and steps its size down
       (see the hlLong pick in the sections code). Headlines that
       already fit are untouched — anywhere only ever fired on
       overflow, and the step-down class is never added for them.
       (b) The letters intro: letters rise from their own masks,
       words kept whole; the photo slides in over the settle.
       (c) The poster split intro: photo panel right, copy panel
       left; on phones the photo dims behind the copy instead.
       (d) The ledger framed intro: the banner wears the accent
       as a frame.
       (e) The trade flavors: one reveal motion per flavor, dealt
       by trade (FLAVOR_BY), animating only clip-path and filter
       so it never fights the ken burns, the settle or the rvc
       reveal, which all live on transform. The fade fallback
       adds no rule: the skeleton's own reveal stands. */
    css += "\n" + [
      ".hero h1,.hero-p h1,.hero-l h1{overflow-wrap:normal;word-break:normal;hyphens:none}",
      ".hero h1.hl-long{font-size:clamp(36px,8.6vw,112px)}",
      ".hero-p h1.hl-long{font-size:clamp(34px,6.8vw,92px)}",
      ".hero-l h1.hl-long{font-size:clamp(36px,7.4vw,100px)}",
      ".hero h1 .lm{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em;margin-bottom:-.08em}",
      ".hero h1 .lm>span{display:inline-block;animation:rise .8s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i)*26ms + 150ms)}",
      ".hero.iv-letters h1 .w{white-space:nowrap}",
      ".hero.iv-letters .hero-media img{animation:imgslide 1.3s cubic-bezier(.7,0,.2,1) both .2s}",
      "@keyframes imgslide{from{transform:translateX(64px) scale(1.08);opacity:0}to{transform:scale(1.08);opacity:1}}",
      ".hero-p.iv-split .hp-img{left:auto;right:0;width:58%}",
      ".hero-p.iv-split .hp-copy{max-width:54%}",
      "@media(max-width:899px){.hero-p.iv-split .hp-img{width:100%;opacity:.38}.hero-p.iv-split .hp-copy{max-width:940px}}",
      ".banner.framed{border:3px solid var(--acc);outline:1px solid color-mix(in srgb,var(--acc) 40%,transparent);outline-offset:5px}",
      "@keyframes flwash{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}",
      "@keyframes flrazor{from{clip-path:polygon(0 0,0 0,-20% 100%,-20% 100%)}to{clip-path:polygon(0 0,120% 0,100% 100%,0 100%)}}",
      "@keyframes flsoft{from{filter:blur(16px)}to{filter:blur(0)}}",
      "@keyframes flrise{from{clip-path:inset(100% 0 0 0);opacity:0}to{clip-path:inset(0 0 0 0);opacity:1}}",
      "@keyframes flsheen{from{filter:brightness(1.8) saturate(1.25)}to{filter:brightness(1) saturate(1)}}",
      "@keyframes flfocus{from{filter:blur(10px) brightness(1.15)}to{filter:blur(0) brightness(1)}}",
      ".hero[data-flavor=\"wash\"] .hero-media{animation:flwash 1.5s cubic-bezier(.7,0,.2,1) both .2s}",
      ".hero[data-flavor=\"razor\"] .hero-media{animation:flrazor 1.3s cubic-bezier(.7,0,.2,1) both .2s}",
      ".hero[data-flavor=\"soften\"] .hero-media{animation:flsoft 2s ease both .2s}",
      ".hero[data-flavor=\"rise\"] .hero-media{animation:flrise 1.4s cubic-bezier(.2,.8,.2,1) both .2s}",
      ".hero[data-flavor=\"sheen\"] .hero-media{animation:flsheen 1.8s ease both .2s}",
      ".hero[data-flavor=\"focus\"] .hero-media{animation:flfocus 1.6s ease both .2s}",
      ".hero-p[data-flavor=\"wash\"] .hp-img{animation:flwash 1.6s cubic-bezier(.7,0,.2,1) both,kb2 26s ease-in-out 1.7s infinite alternate}",
      ".hero-p[data-flavor=\"razor\"] .hp-img{animation:flrazor 1.4s cubic-bezier(.7,0,.2,1) both,kb2 26s ease-in-out 1.7s infinite alternate}",
      ".hero-p[data-flavor=\"soften\"] .hp-img{animation:flsoft 2s ease both,kb2 26s ease-in-out 1.7s infinite alternate}",
      ".hero-p[data-flavor=\"rise\"] .hp-img{animation:flrise 1.5s cubic-bezier(.2,.8,.2,1) both,kb2 26s ease-in-out 1.7s infinite alternate}",
      ".hero-p[data-flavor=\"sheen\"] .hp-img{animation:flsheen 1.9s ease both,kb2 26s ease-in-out 1.7s infinite alternate}",
      ".hero-p[data-flavor=\"focus\"] .hp-img{animation:flfocus 1.7s ease both,kb2 26s ease-in-out 1.7s infinite alternate}",
      ".banner[data-flavor=\"wash\"]{animation:flwash 1.5s cubic-bezier(.7,0,.2,1) both .2s}",
      ".banner[data-flavor=\"razor\"]{animation:flrazor 1.3s cubic-bezier(.7,0,.2,1) both .2s}",
      ".banner[data-flavor=\"soften\"]{animation:flsoft 2s ease both .2s}",
      ".banner[data-flavor=\"rise\"]{animation:flrise 1.4s cubic-bezier(.2,.8,.2,1) both .2s}",
      ".banner[data-flavor=\"sheen\"]{animation:flsheen 1.8s ease both .2s}",
      ".banner[data-flavor=\"focus\"]{animation:flfocus 1.6s ease both .2s}"
    ].join("\n");

    /* The opening layer itself (run 26, Dec 20, 2026). The three
       dealt openings live on the .intro splash the runtime builds,
       and the trade's flavor — stamped on that layer as
       data-flavor — shapes how the opening itself moves: its exit
       for every treatment (a wash wipes sideways, a razor cuts
       diagonally, a soften blurs away, a rise lifts off) and its
       entrance on the layer's own pieces (a sheen sweeps light
       across the name screen, a focus pulls the name sharp, and
       on the photo opening the photo itself arrives in the
       flavor's motion, reusing the hero flavor keyframes). The
       photo opening carries no name screen: the hero photo fills
       the layer and the name rides small in the corner. The
       together opening is a clear veil: the name sits at nav size
       over the page and is gone in about a second while the hero
       rises underneath. */
    css += "\n" + [
      ".intro{transition:clip-path .9s cubic-bezier(.75,0,.2,1),transform .9s cubic-bezier(.75,0,.2,1),filter .7s ease,opacity .7s ease}",
      ".intro[data-flavor=\"wash\"].out{clip-path:inset(0 0 0 100%)}",
      ".intro[data-flavor=\"razor\"]{clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}",
      ".intro[data-flavor=\"razor\"].out{clip-path:polygon(115% 0,115% 0,115% 100%,15% 100%)}",
      ".intro[data-flavor=\"soften\"].out{clip-path:none;filter:blur(16px);opacity:0}",
      ".intro[data-flavor=\"rise\"].out{clip-path:none;transform:translateY(-100%)}",
      ".intro[data-flavor=\"sheen\"]::after{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.28) 50%,transparent 62%);transform:translateX(-130%);animation:ipSheen 1.1s ease-in-out .25s both;pointer-events:none}",
      "@keyframes ipSheen{to{transform:translateX(130%)}}",
      ".intro[data-flavor=\"focus\"] .wm{animation:ipFocus 1s ease both}",
      ".intro[data-flavor=\"focus\"] .ip-img{animation:ipFocus 1.2s ease both}",
      "@keyframes ipFocus{from{filter:blur(12px)}to{filter:blur(0)}}",
      ".intro-photo{background:var(--ink)}",
      ".intro-photo .ip-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}",
      ".intro-photo .ip-shade{position:absolute;inset:0;background:linear-gradient(transparent 55%,rgba(0,0,0,.45))}",
      ".intro-photo .ip-name{position:absolute;left:22px;bottom:22px;z-index:2}",
      ".intro-photo .ip-name .wm{font-size:34px}",
      ".intro-photo[data-flavor=\"wash\"] .ip-img{animation:ipWash 1.2s cubic-bezier(.7,0,.2,1) both}",
      "@keyframes ipWash{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}",
      ".intro-photo[data-flavor=\"razor\"] .ip-img{animation:flrazor 1.1s cubic-bezier(.7,0,.2,1) both}",
      ".intro-photo[data-flavor=\"soften\"] .ip-img{animation:flsoft 1.4s ease both}",
      ".intro-photo[data-flavor=\"rise\"] .ip-img{animation:ipRise 1.1s cubic-bezier(.2,.8,.2,1) both}",
      "@keyframes ipRise{from{transform:translateY(46px);opacity:0}to{transform:none;opacity:1}}",
      ".intro-photo[data-flavor=\"sheen\"] .ip-img{animation:flsheen 1.4s ease both}",
      ".intro-together{background:transparent;color:var(--paper)}",
      /* R33: on a poster build the veil is transparent over a
         full-bleed hero photo, and its centered giant name
         crossed the photo's middle — where faces live (run 40,
         detailing). The veil's name anchors to the bottom band
         instead: over the hero's copy zone, never the photo's
         central region. Other skeletons' heroes are not
         full-bleed photos, so their veils keep the center. */
      "html[data-skeleton=\"poster\"] .intro-together{align-content:end;justify-items:center;padding-bottom:8vh}",
      ".intro-together .wm{animation:ipUp .8s cubic-bezier(.2,.8,.2,1) both;text-shadow:0 2px 30px rgba(0,0,0,.4)}",
      ".intro-together .tg{color:var(--paper);text-shadow:0 1px 18px rgba(0,0,0,.4)}",
      "@keyframes ipUp{from{opacity:0;transform:translateY(34px)}to{opacity:1;transform:none}}",
      ".intro-together.out{clip-path:none;opacity:0}",
      /* Run 30 (Dec 20, 2026): while ANY opening plays, the
         page header is not part of the picture. The together
         veil is transparent by design, and run 30's site 2
         showed the nav's own wordmark — the same business
         name — through it while the veil's name sat center:
         the name twice, one of them a ghost. The runtime
         holds an .opening class on <html> from the moment the
         layer is built until it settles; under it the nav and
         the mobile bar are fully transparent and inert, and
         their opacity transition (on the base rules) fades
         them in as the opening leaves. The curtain and photo
         layers are opaque and covered the header anyway; the
         rule holds for all three so no opening can leak it. */
      "html.opening .nav{opacity:0;pointer-events:none}",
      /* Run 33 (Dec 20, 2026): while the mark is on, the
         header's disappearance is INSTANT — no transition.
         Run 33's sites 1 and 8 (and run 32's P5) showed the
         header VISIBLE during together openings while the
         photo and curtain openings hid it, and round 25's
         fake-DOM drive had already proven the mark itself
         holds for the veil's whole life. Both were true; the
         gap is paint timing, which a class model cannot see.
         The nav's base rule carries transition:opacity .45s,
         so under the round-30 rule alone the header FADED
         out over the first .45s of the opening and faded
         back in over .45s as it settled. Behind the opaque
         curtain and photo layers that fade is covered and
         was never seen; the together veil is transparent BY
         DESIGN (the name over the live page, the hero rising
         underneath — see the treatment note above), so its
         first half-second showed the header mid-fade, and a
         swift veil (1050ms x .72 = ~750ms) spends most of
         its life with the header partly visible. The veil
         was never the leak; the fade was. This rule kills
         the transition only while the mark is on: the hide
         lands in the same frame as the layer itself (both
         are set in one synchronous pass of the runtime), and
         when close() lifts the mark the base rule's
         transition governs again, so the header still fades
         IN as the opening leaves, exactly as run 30
         choreographed. One boundary stays, stated plainly:
         a paint the browser makes BEFORE the end-of-body
         runtime executes can show the bare page with no
         opening on it at all — ordinary load, not an opening
         leaking its header — and no runtime rule can reach
         it without hiding the page from no-JS readers. */
      "html.opening .nav{transition:none}",
      /* R32 (Dec 21, 2026): the mobile call bar (.pbar) leaves
         the opening hide. Run 39's pressure-cleaning build and
         the bakery retry both failed the sticky-call check
         while other builds passed: the bar's markup is emitted
         whenever the build has a phone number, but this rule
         held it at opacity 0 for the opening's whole life, and
         whether the probe found it visible came down to a race
         between the opening's settle and the probe's timing.
         The run-30 reason for hiding never applied to the bar:
         it carries no business name, so it cannot ghost the
         veil's name. The opaque curtain and photo layers
         (z-index 100) still cover it visually while they play;
         under the transparent veil it simply stands at the
         bottom of the screen, a call bar doing its job. The
         nav keeps both rules exactly as rounds 30/33 left
         them. */
    ].join("\n");

    /* Opening variation (run 27, Dec 20, 2026): the dealt
       variation (see pickOpeningVar) is stamped on the layer by
       the runtime as data-oaxis / data-opace, and these rules
       are what make two builds sharing a treatment open
       differently. Curtain: the letters travel from the dealt
       direction (the shared .ch rule is "up"; the other three
       override its starting transform — the chin keyframe still
       lands every letter at none). Photo: the name chip anchors
       to the dealt corner and the photo's focal point follows
       it. Together: the name aligns to the dealt side, and —
       the run 27 overflow fix — the veil's name leaves the
       shared giant .intro .wm size behind: it starts at a
       modest 34px, never wider than 94vw, and the runtime
       measures it and scales it to fit the screen width
       exactly (see fitT in the runtime). */
    css += "\n" + [
      ".intro-curtain[data-oaxis=\"down\"] .ch{transform:translateY(-60%)}",
      ".intro-curtain[data-oaxis=\"left\"] .ch{transform:translateX(-64%)}",
      ".intro-curtain[data-oaxis=\"right\"] .ch{transform:translateX(64%)}",
      ".intro-photo[data-oaxis=\"br\"] .ip-name{left:auto;right:22px}",
      ".intro-photo[data-oaxis=\"tr\"] .ip-name{left:auto;right:22px;bottom:auto;top:22px}",
      ".intro-photo[data-oaxis=\"br\"] .ip-img{object-position:68% 50%}",
      ".intro-photo[data-oaxis=\"tr\"] .ip-img{object-position:50% 30%}",
      ".intro-together[data-oaxis=\"left\"]{place-items:center start;padding-left:6vw}",
      ".intro-together[data-oaxis=\"right\"]{place-items:center end;padding-right:6vw}",
      ".intro-together .wm{font-size:34px;max-width:94vw}"
    ].join("\n");

    /* Living backgrounds (run 27, Dec 20, 2026): the dealt
       treatment (see pickBgTreat) as a background-image layer
       over every content section's base color. The selector
       group is the same for all five treatments — services,
       process, prices, contact, story, work, the marquee and
       the footer — so no content section on any skeleton can
       sit on a plain flat fill: the light sections (.story,
       .work) get the same layer as the dark ones, in accent
       tones mixed to read on both. Layers are accent-only
       (var(--acc) / var(--acc2), the dealt palette) plus
       neutral white/ink specks in the sparkle field. Motion is
       background-position pans only — slow, wide, and stilled
       by the page's prefers-reduced-motion rule, which leaves
       the detail layer standing. */
    var BG_SECTIONS = ".svc,.proc,.prices,.contact,.story,.work,.marq,footer";
    function bgTreatRule(props) {
      return BG_SECTIONS.split(",").map(function (s) { return "html[data-bgtreat=\"" + bgtreat + "\"] " + s; }).join(",") + "{" + props + "}";
    }
    var GRAIN_URI = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.55' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0.30 0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E\")";
    /* Run 28 (Dec 20, 2026): the strengths below are roughly
       double the run-27 mix. Run 28's screenshots read 5 of 8
       sites as flat black or flat cream — the layer was on every
       section and invisible, worst on the dark bases, where an
       accent mixed at 12-16% over near-black moves the pixel
       value by a few points. Every treatment now carries at
       least one layer at screenshot strength on BOTH bases: the
       accent fields land at 22-28%, the grain's noise alpha is
       .14, the sparkle field's white specks sit at .34 with the
       accent dots at 42%, and the wave bands are wider as well
       as stronger. Still accent-only, still slow pans — Nivel
       subtle, but a screenshot can catch it. */
    /* Run 29 (Dec 20, 2026): strength alone was not the whole
       story — run 29 read the shapes/sparkle builds clearly and
       the drift/grain/waves builds as flat or a faint glow even
       at the doubled strengths, because those three treatments
       had no STRUCTURE at screenshot distance: drift's fields
       fade to nothing at their edges, the grain's specks were
       finer than a screenshot resolves, and the wave bands were
       thin rings. Each now carries a structure a screenshot can
       catch. Drift gains a diagonal sheen BAND (a linear layer
       with a real edge) travelling with its fields, which rise
       to 30/34%. The grain goes coarser and stronger: tile 180px,
       baseFrequency .55, noise alpha .22. The waves' bands widen
       into real bands (a 20-point stop span, up from 10) at
       30/26% on larger tiles. Shapes and sparkle already read;
       they stand. Run 29's site 4 read flat in EVERY section —
       that build was silver (the near-neutral palette, fixed
       above) dealt grain at the old strength: the weakest
       palette under the weakest treatment. No assembly path
       ships without a treatment: pickBgTreat always deals one
       of the five and the rule below is emitted unconditionally
       for it, which the harness now asserts for every
       treatment x skeleton pair. */
    /* Run 34 (Dec 20, 2026): strength was no longer the
       question — SCALE was. Run 34 read sites 2, 4 and 7 flat
       again, and the three treatments they carried share one
       trait: their pattern lives at a scale a screenshot
       destroys. Grain's specks are sub-pixel at preview scale
       (a 180px noise tile downscales to a uniform tint), the
       sparkle dots were 1-1.4px (the downscale averages them
       away, and on light sections its white specks are white
       on cream), and drift's one edged layer was a 16% band
       over a 12-point slice — a glow, not a structure. The
       treatments that read (shapes, waves) hold mid-scale
       geometry with real edges. So: the grain keeps its noise
       (alpha .22 to .30) and gains a large soft accent wash
       with a field a screenshot can catch; drift's sheen band
       widens to a 20-point span at 26%, a band with two edges;
       the sparkle dots grow to 2-2.6px and its dark specks —
       the ones that serve the LIGHT sections — rise from .16
       to .26. Shapes and waves stand: they already read on
       both bases. Still accent-only, still the dealt palette,
       still slow pans. */
    if (bgtreat === "grain") css += "\n" + bgTreatRule("background-image:" + GRAIN_URI + ",radial-gradient(58% 52% at 82% 12%,color-mix(in srgb,var(--acc) 16%,transparent),transparent 70%);background-size:180px 180px,880px 880px");
    else if (bgtreat === "drift") css += "\n" + bgTreatRule("background-image:radial-gradient(42% 58% at 18% 22%,color-mix(in srgb,var(--acc) 30%,transparent),transparent 70%),radial-gradient(38% 52% at 82% 78%,color-mix(in srgb,var(--acc2) 34%,transparent),transparent 70%),linear-gradient(115deg,transparent 40%,color-mix(in srgb,var(--acc) 26%,transparent) 50%,transparent 60%);background-size:170% 170%,170% 170%,260% 260%;animation:bgtDrift 26s ease-in-out infinite alternate") +
      "\n@keyframes bgtDrift{from{background-position:0% 0%,0% 0%,0% 0%}to{background-position:100% 60%,100% 60%,100% 0%}}";
    else if (bgtreat === "shapes") css += "\n" + bgTreatRule("background-image:radial-gradient(circle at 30% 30%,color-mix(in srgb,var(--acc) 22%,transparent) 0 84px,transparent 86px),radial-gradient(circle at 74% 68%,color-mix(in srgb,var(--acc2) 22%,transparent) 0 58px,transparent 60px),radial-gradient(circle at 55% 12%,color-mix(in srgb,var(--acc) 15%,transparent) 0 34px,transparent 36px);background-size:520px 520px;animation:bgtPan 34s ease-in-out infinite alternate") +
      "\n@keyframes bgtPan{from{background-position:0 0}to{background-position:60px 40px}}";
    else if (bgtreat === "sparkle") css += "\n" + bgTreatRule("background-image:radial-gradient(color-mix(in srgb,var(--acc) 42%,transparent) 2.6px,transparent 3.4px),radial-gradient(rgba(255,255,255,.34) 2px,transparent 2.8px),radial-gradient(rgba(0,0,0,.26) 2px,transparent 2.8px);background-size:90px 90px,130px 130px,110px 110px;background-position:0 0,30px 44px,12px 70px;animation:bgtPan 40s ease-in-out infinite alternate") +
      "\n@keyframes bgtPan{from{background-position:0 0}to{background-position:60px 40px}}";
    else if (bgtreat === "waves") css += "\n" + bgTreatRule("background-image:radial-gradient(circle at 50% 118%,transparent 50%,color-mix(in srgb,var(--acc) 30%,transparent) 57.5%,transparent 70%),radial-gradient(circle at 18% 124%,transparent 54%,color-mix(in srgb,var(--acc2) 26%,transparent) 61%,transparent 74%);background-size:420px 240px,500px 260px;animation:bgtWave 18s ease-in-out infinite alternate") +
      "\n@keyframes bgtWave{from{background-position:0 0,0 0}to{background-position:120px 0,-90px 0}}";

    /* ---- sections ---- */
    /* Run 25 (Dec 20, 2026): a headline carrying a long word
       (over 10 letters) gets the hl-long step-down — run 25
       site 8's "Professional" broke mid-word ("Profession / al")
       at phone width under the shared overflow-wrap:anywhere.
       The hero CSS below takes the three hero headlines out of
       the anywhere rule (words break at spaces, never inside a
       word) and steps the size down only when this class is on,
       so a headline that already fits renders exactly as before.
       The headline text itself is never touched. */
    var hlLong = (headline.en + " " + headline.es).split(/\s+/).some(function (w) { return w.replace(/[^a-záéíóúñü]/gi, "").length > 10; });
    function words(b) { /* kinetic headline: each word rises from its own mask */
      function wrap(t) { return t.split(" ").map(function (w, i) { return '<span class="w"><span style="--i:' + i + '">' + esc(w) + "</span></span>"; }).join(" "); }
      return '<h1 data-kinetic' + (hlLong ? ' class="hl-long"' : "") + ' data-en="' + esc(b.en) + '" data-es="' + esc(b.es) + '">' + wrap(b.en) + "</h1>";
    }
    function letters(b) { /* run 25: the letters intro — the headline arrives letter by letter, each letter rising from its own mask, words kept whole so lines still break at spaces */
      function wrap(t) {
        var n = 0;
        return t.split(" ").map(function (w) {
          return '<span class="w">' + w.split("").map(function (ch) { return '<span class="lm"><span style="--i:' + (n++) + '">' + esc(ch) + "</span></span>"; }).join("") + "</span>";
        }).join(" ");
      }
      return '<h1 data-kinetic' + (hlLong ? ' class="hl-long"' : "") + ' data-en="' + esc(b.en) + '" data-es="' + esc(b.es) + '">' + wrap(b.en) + "</h1>";
    }
    var navLinks = '<nav class="links" data-en-aria="Main" data-es-aria="Principal" aria-label="Main">' + t2(W.services, "a", "", ' href="#services"') + t2(W.process, "a", "", ' href="#process"') +
      (gallery.length ? t2(W.work, "a", "", ' href="#work"') : "") + (prices.length ? t2(W.prices, "a", "", ' href="#prices"') : "") + t2(W.contact, "a", "", ' href="#contact"') + "</nav>";
    var html = [];
    html.push("<!DOCTYPE html>");
    html.push('<html lang="' + langDefault + '" data-skeleton="' + skeleton + '" data-intro="' + intro + '" data-flavor="' + flavor + '" data-opening="' + opening + '" data-ovariant="' + openingVar + '" data-palette="' + palette.name + '" data-bgtreat="' + bgtreat + '">');
    html.push("<head>");
    html.push('<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">');
    /* Run 22 (Dec 20, 2026): the page <title> and description follow
       the site's own default language. They were assembled from the
       English variants unconditionally, so a Spanish-default site
       (run 21 prompt 7) opened with the English tab title
       "Experience the Glow" while the page itself was Spanish. The
       title carries both variants as data attributes, like every
       other bilingual string on the page, so the language switch
       rewrites it too; the visible text starts in the site's
       default language. */
    /* Run 25 (Dec 20, 2026): the title's tail goes through
       titleTail — a kicker that is or ends on a dangling fragment
       ("Welcome to") never ends the title; the tail falls back
       to the frame's own city + trade form. */
    var titleFallback = (city ? city + " · " : "") + trade;
    var titleBi = { en: name + " · " + titleTail(kicker.en, titleFallback), es: name + " · " + titleTail(kicker.es, titleFallback) };
    html.push('<title data-en="' + esc(titleBi.en) + '" data-es="' + esc(titleBi.es) + '">' + esc(langDefault === "es" ? titleBi.es : titleBi.en) + "</title>");
    html.push('<meta name="description" content="' + esc(langDefault === "es" ? (sub.es || headline.es) : (sub.en || headline.en)) + '">');
    html.push('<meta name="theme-color" content="' + theme.ink + '">');
    html.push('<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>');
    html.push('<link rel="stylesheet" href="' + esc(fontHref) + '">');
    html.push('<link rel="preload" as="image" href="' + esc(heroPhoto.url) + '">');
    html.push("<style>\n" + css + "\n</style>");
    html.push("</head>");
    html.push("<body>");
    if (sample) html.push(t2(W.sampleStrip, "p", "strip"));
    html.push('<header class="nav"><a class="wm" href="#top" aria-label="' + esc(name) + '" translate="no">' + wordmark(name, T.mark, look.mark_letter, wmPlain) + "</a>" + navLinks +
      '<div class="navr"><div class="lang" role="group" data-en-aria="Language" data-es-aria="Idioma" aria-label="Language"><button type="button" data-l="en" aria-pressed="true">EN</button><button type="button" data-l="es" aria-pressed="false">ES</button></div>' +
      (tel ? '<a class="navcall" href="' + tel + '" data-en="' + esc(W.call.en + " " + phone) + '" data-es="' + esc(W.call.es + " " + phone) + '">' + esc(W.call.en + " " + phone) + "</a>" : "") + "</div></header>");
    html.push('<main id="top">');
    /* hero — one treatment per skeleton (run 18 variety), two
       intro treatments per skeleton since run 25. The CTAs are
       the same in all three: the trade-class button (run 25) and
       the call button are rules, not decoration. */
    var ctasHtml = '<div class="ctas">' + t2(ctaMain, "a", "btn btn-a", ' href="#contact"') +
      (tel ? '<a class="btn btn-g" href="' + tel + '" data-en="' + esc(W.call.en + " " + phone) + '" data-es="' + esc(W.call.es + " " + phone) + '">' + esc(W.call.en + " " + phone) + "</a>" : "") + "</div>";
    var heroHtml;
    var h1Cls = hlLong ? "hl-long" : "";
    if (skeleton === "poster") {
      heroHtml = '<section class="hero-p' + (intro === "split" ? " iv-split" : "") + '" data-intro="' + intro + '" data-flavor="' + flavor + '">' + img(heroPhoto, "hp-img", true, ' fetchpriority="high"') + '<div class="hp-copy">' + t2(kicker, "p", "kick") + t2(headline, "h1", h1Cls) + (sub.en ? t2(sub, "p", "lede") : "") + ctasHtml + "</div></section>";
    } else if (skeleton === "ledger") {
      var ledgerText = '<section class="hero-l" data-intro="' + intro + '" data-flavor="' + flavor + '"><div class="wrap">' + t2(kicker, "p", "kick") + t2(headline, "h1", h1Cls) +
        '<div class="hl-cols">' + (sub.en ? t2(sub, "p", "lede") : "<span></span>") + ctasHtml + "</div></div></section>";
      /* run 25: the framed intro leads with the photo, in an
         accent frame; the editorial intro keeps the text first */
      heroHtml = intro === "framed"
        ? '<div class="banner framed rvc" data-flavor="' + flavor + '">' + img(heroPhoto, "", true, ' fetchpriority="high"') + "</div>" + ledgerText
        : ledgerText + '<div class="banner rvc" data-flavor="' + flavor + '">' + img(heroPhoto, "", true, ' fetchpriority="high"') + "</div>";
    } else {
      heroHtml = '<section class="hero' + (intro === "letters" ? " iv-letters" : "") + '" data-intro="' + intro + '" data-flavor="' + flavor + '">' + (fxBg !== "none" ? '<div class="hero-bg" data-bg="' + fxBg + '" aria-hidden="true"></div>' : "") + '<div class="hero-copy">' + t2(kicker, "p", "kick") + (intro === "letters" ? letters(headline) : words(headline)) + (sub.en ? t2(sub, "p", "lede") : "") + ctasHtml +
        "</div><div class=\"hero-media\" data-mode=\"" + mode + "\">" + img(heroPhoto, "hero-photo", true, ' fetchpriority="high"') + "</div></section>";
    }
    /* moving band: the services, big, never still (showcase only) */
    var mq = services.map(function (s, i) { return t2(s.name, "span", i % 2 ? "ol" : "") + "<b aria-hidden=\"true\">/</b>"; }).join("");
    var marqHtml = skeleton === "showcase" ? '<div class="marq" role="presentation"><div class="marq-in">' + mq + mq.replace(/<span /g, '<span aria-hidden="true" ') + "</div></div>" : "";
    /* story (shared by all three skeletons; only its place in the
       order moves) */
    var storyHtml = "";
    if (!noStory) {
    var storyCls = "story" + (mode === "wipe" ? " story-wipe" : " story-sketchmode");
    storyHtml = '<section class="' + storyCls + '" id="story" data-mode="' + mode + '"><div class="story-stage"><div class="story-head">' +
      (storyTitle.en ? t2(storyTitle, "h2", "h2") : "") + '<span class="story-count" aria-hidden="true" data-c="01 / 0' + Math.max(1, beats.length) + '"></span></div>' +
      '<div class="story-frame">' +
      (mode === "wipe" ? (dullBase ? '<img class="story-base story-dull" src="' + esc(after.url) + '" alt="" aria-hidden="true" loading="eager" fetchpriority="high" decoding="async">' : img(before, "story-base", true, ' fetchpriority="high"')) : '<img class="story-sketch story-base" src="' + esc(after.url) + '" alt="" aria-hidden="true" loading="eager" fetchpriority="high" decoding="async" crossorigin="anonymous">') +
      img(after, "story-real", true, ' fetchpriority="high"') + '<span class="story-seam" aria-hidden="true"></span><span class="story-bar" aria-hidden="true"><i></i></span>' +
      '<div class="beats">' + beats.map(function (b, i) { return t2(b, "p", "beat" + (i === 0 ? " on" : "")); }).join("") + "</div></div></div></section>";
    }
    /* services — the section shell, the heading and the price line
       are identical in every skeleton; the presentation is not
       (run 18 variety) */
    var svcTitle = healBiTitle(bi(fill.services_title, 70, "What we do.", "Lo que hacemos."));
    /* Run 16 prompt 3 (Dec 19, 2026): the example-prices label lived
       only inside the prices section, so a sample build whose prices
       ride on the services alone (no prices list in the fill, or every
       prices entry dropped by the normalize filter above) rendered
       prices with no label anywhere on the page. When a sample build
       renders any price but has no prices section, the services
       section carries the label instead. A sample build with no
       prices anywhere gets no label, and client builds are
       unchanged: their label stays in the prices section. */
    var svcExLabel = (sample && !prices.length && services.some(function (s) { return !!s.price; })) ? t2(W.pricesEx, "p", "kick") : "";
    /* Run 13: the From/Desde marker only goes on a real amount;
       a words-only price ("Call for quote") renders bare. One
       builder for the price line (run 18) so every skeleton prints
       it byte-identically. */
    function svcPriceSpan(s) {
      if (!s.price) return "";
      var pr = priceHasAmount(s.price) ? { en: W.from.en + " " + s.price, es: W.from.es + " " + s.price } : { en: s.price, es: s.price };
      return '<span class="pr" data-en="' + esc(pr.en) + '" data-es="' + esc(pr.es) + '">' + esc(pr.en) + "</span>";
    }
    var svcInner;
    if (skeleton === "poster") {
      svcInner = '<div class="cards" data-n="' + services.length + '">' + services.map(function (s, i) {
        return '<article class="card rv" style="transition-delay:' + (i % 3) * 70 + 'ms">' + (s.photo ? img(s.photo) : "") + '<div class="cb">' + t2(s.name, "h3") + (s.text.en ? t2(s.text, "p") : "") + svcPriceSpan(s) + "</div></article>";
      }).join("") + "</div>";
    } else if (skeleton === "ledger") {
      svcInner = '<ul class="srows">' + services.map(function (s) {
        return '<li class="srow rv">' + (s.photo ? img(s.photo, "sth") : '<span class="sth sth-n" aria-hidden="true"></span>') + '<div class="sb">' + t2(s.name, "span", "nm") + (s.text.en ? t2(s.text, "span", "tx") : "") + "</div>" + svcPriceSpan(s) + "</li>";
      }).join("") + "</ul>";
    } else {
      svcInner = '<div class="svc-grid"><div class="svc-media rvc">' + services.map(function (s, i) { return s.photo ? img(s.photo, i === 0 ? "on" : "", i === 0) : t2(s.name, "div", "svc-ph" + (i === 0 ? " on" : ""), ' aria-hidden="true"'); }).join("") + "</div>" +
      '<ul class="svc-list">' + services.map(function (s, i) {
        return '<li class="svc-item' + (i === 0 ? " on" : "") + '"><button type="button" aria-pressed="' + (i === 0) + '">' + t2(s.name, "span", "nm") + t2(s.text, "span", "tx") +
          svcPriceSpan(s) +
          '<span class="pg" aria-hidden="true"><i></i></span></button></li>';
      }).join("") + "</ul></div>";
    }
    var svcHtml = '<section class="svc" id="services"><div class="wrap">' + t2(W.services, "p", "kick") + t2(svcTitle, "h2", "h2 rv") + svcExLabel + svcInner + "</div></section>";
    /* process */
    var procHtml = "";
    if (process.length === 3) {
      var stepsHtml = '<div class="steps">' + process.map(function (p) { return '<div class="step rv">' + t2(p.title, "h3") + t2(p.text, "p") + "</div>"; }).join("") + "</div>";
      if (skeleton === "ledger") procHtml = '<section class="proc" id="process"><div class="wrap">' + t2(W.process, "p", "kick") +
        '<div class="tsteps">' + process.map(function (p) { return '<div class="tstep rv">' + t2(p.title, "h3") + t2(p.text, "p") + "</div>"; }).join("") + "</div></div></section>";
      else if (skeleton === "poster") procHtml = '<section class="proc" id="process"><div class="wrap">' + t2(W.process, "p", "kick") + stepsHtml + "</div></section>";
      else procHtml = '<section class="proc" id="process"><canvas class="flow" aria-hidden="true"></canvas><div class="wrap">' + t2(W.process, "p", "kick") + stepsHtml + "</div></section>";
    }
    else warnings.push("process needs exactly 3 steps; section left out");
    /* gallery */
    var workHtml = "";
    if (gallery.length) {
      if (skeleton === "poster") workHtml = '<section class="work" id="work"><div class="wrap">' + t2(W.work, "p", "kick") + "</div>" +
        '<div class="gx">' + gallery.map(function (g) { return '<figure class="rvc">' + img(g) + "</figure>"; }).join("") + "</div></section>";
      else workHtml = '<section class="work" id="work"><div class="wrap">' + t2(W.work, "p", "kick") + "</div>" +
      '<div class="strip-x" tabindex="0" role="region" data-en-aria="Photo gallery" data-es-aria="Galería de fotos" aria-label="Photo gallery">' + gallery.map(function (g) { return '<figure class="rvc">' + img(g) + "</figure>"; }).join("") + "</div>" +
      '<div class="strip-prog" aria-hidden="true"><i></i></div>' + t2(W.drag, "p", "strip-hint") + "</section>";
    }
    /* prices, near the bottom */
    var pricesHtml = "";
    if (prices.length) pricesHtml = '<section class="prices" id="prices"><div class="wrap">' + t2(sample ? W.pricesEx : W.prices, "p", "kick") + t2(pricesTitle, "h2", "h2 rv") + '<ul class="pl">' +
      prices.map(function (x, i) {
        return '<li class="rv" style="transition-delay:' + (i % 4) * 70 + 'ms"><div>' + t2(x.name, "h3") + (x.note.en ? t2(x.note, "p") : "") + '</div><div class="pv">' +
          /* Run 14: in a sample build every listed price is an example
             starting price (Dec 18 rule), so an amount always carries
             the one marker, whatever the fill's from flag said (run 14
             prompt 5 shipped "$14 each" bare). Client builds keep the
             fill's own from flag, as before. */
          ((x.from || sample) && priceHasAmount(x.price) ? t2(W.from, "span", "pf") : "") + '<span class="pn" translate="no">' + esc(x.price) + "</span>" + (x.unit.en ? t2(x.unit, "span", "pu") : "") + "</div></li>";
      }).join("") + "</ul></div></section>";
    /* contact */
    var form = "";
    if (w3) {
      form = '<form class="cf" action="https://api.web3forms.com/submit" method="POST"><input type="hidden" name="access_key" value="' + esc(w3) + '"><input type="hidden" name="subject" value="' + esc("New request from " + name + " website") + '">' +
        '<input type="checkbox" name="botcheck" style="display:none" tabindex="-1" autocomplete="off">' +
        t2(W.name, "label", "", ' for="cf-n"') + '<input id="cf-n" name="name" autocomplete="name" required>' +
        t2(W.phone, "label", "", ' for="cf-p"') + '<input id="cf-p" name="phone" type="tel" autocomplete="tel" required>' +
        t2(W.service, "label", "", ' for="cf-s"') + '<select id="cf-s" name="service">' + services.map(function (s) { return t2(s.name, "option"); }).join("") + "</select>" +
        t2(W.msg, "label", "", ' for="cf-m"') + '<textarea id="cf-m" name="message"></textarea>' +
        t2(W.send, "button", "btn btn-a", ' type="submit"') + t2(W.sent, "p", "cf-ok", " hidden") + "</form>";
    }
    var contactHtml = '<section class="contact" id="contact"><div class="wrap">' + t2(W.contact, "p", "kick") + t2(contactTitle, "h2", "h2 rv") + '<div class="c-grid' + ((form || contactPhoto) ? " duo" : " solo") + '"><div class="facts">' +
      (tel ? "<div>" + t2(W.orCall, "p", "lb") + '<a class="big" href="' + tel + '">' + esc(phone) + "</a></div>" : "") +
      (wa ? '<div><a class="btn btn-g" href="' + esc(wa) + '" target="_blank" rel="noopener">WhatsApp</a></div>' : "") +
      (hours.en ? "<div>" + t2(W.hours, "p", "lb") + t2(hours, "p") + "</div>" : "") +
      (area.en ? "<div>" + t2(W.area, "p", "lb") + t2(area, "p") + "</div>" : "") +
      (!form && tel ? '<div><a class="btn btn-a" href="' + tel + '" data-en="' + esc(W.callNow.en) + '" data-es="' + esc(W.callNow.es) + '">' + esc(W.callNow.en) + "</a></div>" : "") +
      "</div>" + (form || (contactPhoto ? '<div class="c-photo rvc">' + img(contactPhoto, "", true) + "</div>" : "")) + "</div></div></section>";
    /* run 18 variety: the section ORDER is part of the skeleton.
       showcase keeps the original flow; poster leads with the
       services and puts prices before the process; ledger reads
       story, timeline, services, then the rest. Absent sections are
       empty strings and simply leave no trace. */
    if (skeleton === "poster") html.push(heroHtml, svcHtml, storyHtml, pricesHtml, procHtml, workHtml, contactHtml);
    else if (skeleton === "ledger") html.push(heroHtml, storyHtml, procHtml, svcHtml, workHtml, pricesHtml, contactHtml);
    else html.push(heroHtml, marqHtml, storyHtml, svcHtml, procHtml, workHtml, pricesHtml, contactHtml);
    html.push("</main>");
    /* footer */
    html.push('<footer><div class="wrap"><div class="f-grid"><div><a class="wm" href="#top" translate="no" aria-label="' + esc(name) + '">' + wordmark(name, T.mark, look.mark_letter, wmPlain) + "</a>" +
      (sample ? t2(W.sampleNote, "p") : "") + '</div><div class="legal-links">' + t2(W.privacy, "a", "", ' href="#privacy"') + t2(W.terms, "a", "", ' href="#terms"') +
      '<span><span data-en="' + esc(W.by.en) + '" data-es="' + esc(W.by.es) + '">' + esc(W.by.en) + '</span> <a href="https://sebasites.com" translate="no">Seba Sites</a></span></div></div>' +
      '<div class="legal"><div id="privacy">' + t2(W.privacy, "h3") + t2(form ? W.privacyText : W.privacyTextNoForm, "p") + '</div><div id="terms">' + t2(W.terms, "h3") + t2(W.termsText, "p") + "</div></div></div></footer>");
    /* phone bar */
    if (tel) html.push('<nav class="pbar" data-en-aria="Quick actions" data-es-aria="Acciones rápidas" aria-label="Quick actions"><a class="pa" href="' + tel + '" data-en="' + esc(W.callNow.en) + '" data-es="' + esc(W.callNow.es) + '">' + esc(W.callNow.en) + "</a>" +
      (wa ? '<a href="' + esc(wa) + '" target="_blank" rel="noopener">WhatsApp</a>' : t2(ctaMain, "a", "", ' href="#contact"')) + "</nav>");
    html.push("<script>\n(" + runtime.toString() + ")(" + JSON.stringify({ lang: langDefault, tag: kicker, bg: fxBg, trail: fxTrail, opening: opening, ovariant: openingVar, flavor: flavor, hero: heroPhoto.url }) + ");\n<\/script>");
    html.push("</body>\n</html>");
    return { html: html.join("\n"), warnings: warnings, trade: trade, mode: mode, bg: fxBg, trail: fxTrail, skeleton: skeleton, intro: intro, flavor: flavor, opening: opening, openingVar: openingVar, palette: palette.name, bgtreat: bgtreat, trio: trioStr, trioRepeat: trioRepeat, /* R29-BEGIN stamp */ code: "r39" /* R29-END stamp */ };
  }

  /* ---------------- the page's own script (stringified into the site) ---------------- */
  function runtime(cfg) {
    var d = document, R = matchMedia("(prefers-reduced-motion: reduce)").matches;
    d.documentElement.classList.add("js");
    /* safety: if anything below fails, everything still shows */
    setTimeout(function () {
      /* Run 30 (Dec 20, 2026): belt and braces for the opening
         mark — no opening outlives this pass (the longest
         settles by ~3.5s), so a header still hidden here was
         stranded, never mid-opening. */
      var deS = d.documentElement;
      if (deS && deS.classList && deS.classList.remove) deS.classList.remove("opening");
      d.querySelectorAll(".rv,.rvc").forEach(function (e) { if (e.getBoundingClientRect().top < innerHeight) e.classList.add("in"); });
      /* Run 29 (Dec 20, 2026): the contact photo gets a second,
         independent judgment here. Run 29's sites 4 and 8 kept
         an empty contact hole although round 22's wiring judged
         the photo on load and error — on those builds the mark
         simply never landed. This backstop re-judges the photo
         from its settled state four seconds in: loaded earns
         the .ld mark (and with it the grid's second column —
         see the .c-grid:has rules), complete-without-pixels
         loses its frame, exactly as the wiring would have done.
         A photo still in flight is left to the wiring. */
      var ci = d.querySelector(".c-photo img");
      if (ci) {
        var cJudge = function () {
          var cb2 = ci.closest(".c-photo");
          if (!cb2 || cb2.classList.contains("ld")) return;
          if (ci.complete && ci.naturalWidth > 0) { cb2.classList.add("ld"); cb2.classList.add("in"); }
          else { var cg2 = ci.closest(".c-grid"); cb2.remove(); if (cg2) cg2.classList.add("solo"); }
        };
        if (ci.complete) cJudge();
        else {
          /* Run 30 (Dec 20, 2026): the branch rounds 22, 23 and
             29 all missed. Run 30's sites 2 and 5 kept the photo
             in the markup yet rendered a large empty hole: the
             image was still IN FLIGHT at this four-second mark
             (lazy loading plus a slow or stalled request, or a
             load that raced the wiring's listener), so no judge
             ever ruled on it — and when the browser finally
             fetched it on scroll, the still-invisible frame took
             its full natural height as blank space. An in-flight
             photo is forced eager here and re-judged at one
             final pass: arrived earns the mark, settled-empty
             loses the frame, and STILL in flight loses the frame
             too — past the reveal window, an unresolved photo
             is a hole, never a picture. */
          ci.loading = "eager";
          setTimeout(cJudge, 5000);
        }
      }
    }, 4000);
    /* language */
    function words(t) { return t.split(" ").map(function (w, i) { return '<span class="w"><span style="--i:' + i + '">' + w.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }) + "</span></span>"; }).join(" "); }
    function setLang(l) {
      d.documentElement.lang = l;
      d.querySelectorAll("[data-" + l + "]").forEach(function (e) {
        var v = e.getAttribute("data-" + l);
        if (e.hasAttribute("data-kinetic")) e.innerHTML = words(v); else e.textContent = v;
      });
      d.querySelectorAll("[data-" + l + "-alt]").forEach(function (e) { e.alt = e.getAttribute("data-" + l + "-alt"); });
      d.querySelectorAll("[data-" + l + "-aria]").forEach(function (e) { e.setAttribute("aria-label", e.getAttribute("data-" + l + "-aria")); });
      d.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-l") === l ? "true" : "false"); });
      try { localStorage.setItem("site-lang", l); } catch (e) {}
    }
    d.querySelectorAll(".lang button").forEach(function (b) { b.addEventListener("click", function () { setLang(b.getAttribute("data-l")); }); });
    /* background motion: one effect behind the hero + the trail on computers. Stops off screen and in a hidden tab; none with reduced motion. */
    (function () {
      if (R) return;
      var acc = (getComputedStyle(d.documentElement).getPropertyValue("--acc") || "#c9a46a").trim(), phone = innerWidth < 700;
      function rgba(a) { var h = acc.replace("#", ""); if (h.length === 3) h = h.replace(/./g, "$&$&"); var n = parseInt(h, 16); return "rgba(" + (n >> 16 & 255) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a + ")"; }
      var bgEl = d.querySelector(".hero-bg"), kind = cfg.bg;
      if (bgEl && kind === "float") {
        for (var i = 0; i < (phone ? 4 : 7); i++) { var o = d.createElement("span"); o.className = "hb-o"; var z = 40 + Math.random() * 120; o.style.cssText = "width:" + z + "px;height:" + z + "px;left:" + (Math.random() * 92) + "%;top:" + (10 + Math.random() * 75) + "%;--t:" + (7 + Math.random() * 7) + "s;--dl:-" + (Math.random() * 7) + "s"; bgEl.appendChild(o); }
      }
      if (kind === "sweep") { var hm = d.querySelector(".hero-media"); if (hm) { var sw = d.createElement("span"); sw.className = "hb-sweep"; hm.appendChild(sw); } }
      if (bgEl && (kind === "waves" || kind === "sparkle")) {
        var cv = d.createElement("canvas"), cx = cv.getContext("2d"), on = false, W = 0, H = 0, dpr = Math.min(2, devicePixelRatio || 1), t0 = performance.now(), stars = [];
        bgEl.appendChild(cv);
        function size() { W = bgEl.clientWidth; H = bgEl.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); stars = []; for (var k = 0; k < (phone ? 26 : 48); k++) stars.push({ x: Math.random() * W, y: Math.random() * H, r: .6 + Math.random() * 1.6, p: Math.random() * 6.3, s: .6 + Math.random() * 1.4 }); }
        size(); addEventListener("resize", size);
        function frame(now) {
          if (!on) return;
          var t = (now - t0) / 1000; cx.clearRect(0, 0, W, H);
          if (kind === "waves") {
            var step = phone ? 18 : 10;
            for (var w = 0; w < 3; w++) {
              cx.beginPath();
              for (var x = 0; x <= W + step; x += step) { var y = H * (.78 + w * .07) + Math.sin(x / (140 + w * 50) + t * (.6 + w * .25)) * (10 + w * 5); if (x === 0) cx.moveTo(x, y); else cx.lineTo(x, y); }
              cx.lineTo(W, H); cx.lineTo(0, H); cx.closePath(); cx.fillStyle = rgba(.07 + w * .03); cx.fill();
            }
          } else {
            stars.forEach(function (st) { var a = .25 + .75 * Math.max(0, Math.sin(st.p + t * st.s)); cx.globalAlpha = a; cx.fillStyle = rgba(.9); cx.beginPath(); cx.arc(st.x, st.y, st.r, 0, 6.3); cx.fill(); });
            cx.globalAlpha = 1;
          }
          requestAnimationFrame(frame);
        }
        function go(v) { if (v && !on && !d.hidden) { on = true; requestAnimationFrame(frame); } else if (!v) on = false; }
        var vis = false;
        new IntersectionObserver(function (es) { vis = es[0].isIntersecting; go(vis); }).observe(bgEl);
        d.addEventListener("visibilitychange", function () { go(vis && !d.hidden); });
      }
      /* the trail: computers only (no mouse on phones, and a finger trail would fight scrolling) */
      if (cfg.trail && cfg.trail !== "none" && matchMedia("(hover: hover) and (pointer: fine)").matches) {
        var tc = d.createElement("canvas"), tx = tc.getContext("2d"), pts = [], run = false, tdpr = Math.min(2, devicePixelRatio || 1), style = cfg.trail;
        tc.className = "trail-cv"; d.body.appendChild(tc);
        function tsize() { tc.width = innerWidth * tdpr; tc.height = innerHeight * tdpr; tx.setTransform(tdpr, 0, 0, tdpr, 0, 0); }
        tsize(); addEventListener("resize", tsize);
        addEventListener("pointermove", function (e) {
          if (e.pointerType !== "mouse") return;
          pts.push({ x: e.clientX, y: e.clientY, b: performance.now(), vx: (Math.random() - .5) * 1.4, vy: (Math.random() - .5) * 1.4 - (style === "bubble" ? .8 : 0) });
          if (pts.length > 60) pts.shift();
          if (!run) { run = true; requestAnimationFrame(tick); }
        }, { passive: true });
        function tick(now) {
          tx.clearRect(0, 0, innerWidth, innerHeight);
          pts = pts.filter(function (p) { return now - p.b < 550; });
          if (style === "line") {
            tx.lineCap = "round"; tx.lineJoin = "round";
            for (var i = 1; i < pts.length; i++) { var a = 1 - (now - pts[i].b) / 550; tx.strokeStyle = rgba(.55 * a); tx.lineWidth = 2.5 * a + .5; tx.beginPath(); tx.moveTo(pts[i - 1].x, pts[i - 1].y); tx.lineTo(pts[i].x, pts[i].y); tx.stroke(); }
          } else pts.forEach(function (p) {
            var a = 1 - (now - p.b) / 550, k = (now - p.b) / 16; p.x += p.vx; p.y += p.vy;
            tx.globalAlpha = a;
            if (style === "bubble") { tx.strokeStyle = rgba(.8); tx.lineWidth = 1.2; tx.beginPath(); tx.arc(p.x, p.y, 3 + k * .25, 0, 6.3); tx.stroke(); }
            else if (style === "spark") { tx.fillStyle = "rgba(255,255,255,.9)"; tx.fillRect(p.x, p.y, 2, 2); }
            else { var r = 3.2 * a + 1; tx.fillStyle = rgba(.95); tx.beginPath(); tx.moveTo(p.x, p.y - r); tx.lineTo(p.x + r * .3, p.y - r * .3); tx.lineTo(p.x + r, p.y); tx.lineTo(p.x + r * .3, p.y + r * .3); tx.lineTo(p.x, p.y + r); tx.lineTo(p.x - r * .3, p.y + r * .3); tx.lineTo(p.x - r, p.y); tx.lineTo(p.x - r * .3, p.y - r * .3); tx.fill(); }
            tx.globalAlpha = 1;
          });
          if (pts.length) requestAnimationFrame(tick); else { run = false; tx.clearRect(0, 0, innerWidth, innerHeight); }
        }
      }
    })();
    /* Run 27 (Dec 20, 2026): a site opens in its OWN language.
       Run 27 site 7 was a Spanish build whose in-app preview was
       Spanish, but its standalone private link opened in English
       (the EN toggle lit, the nav, buttons, banner and footer all
       English; only the title and headline, which the assembler
       itself renders in the site's language, stayed Spanish).
       The init read the viewer's stored "site-lang" toggle — one
       key shared by every site served from the preview origin,
       written by setLang itself on every toggle and every
       non-English init — so the last site the viewer had opened
       in English silently overrode this site's language, and a
       Spanish view did the mirror image to the next English
       build. The page now initializes from cfg.lang alone, the
       language this build was dealt; the stored toggle is never
       read at load. The header switch still flips the page for
       the visit it is used in. */
    if (cfg.lang !== "en") setLang(cfg.lang);
    /* line art: the photo redrawn as a pencil drawing (edge detection). null if the photo host blocks reading it. */
    function lineArt(im, bg) {
      try {
        var w = 900, h = Math.round(w * im.naturalHeight / im.naturalWidth) || 600;
        var c = d.createElement("canvas"); c.width = w; c.height = h; c.setAttribute("aria-hidden", "true");
        var x = c.getContext("2d"); x.drawImage(im, 0, 0, w, h);
        var s = x.getImageData(0, 0, w, h).data, g = new Float32Array(w * h), o = x.createImageData(w, h), od = o.data;
        for (var i = 0; i < w * h; i++) g[i] = s[i * 4] * .3 + s[i * 4 + 1] * .59 + s[i * 4 + 2] * .11;
        /* soften first so grass and leaves do not turn into noise: two box-blur passes */
        for (var pass = 0; pass < 2; pass++) { var b2 = new Float32Array(w * h); for (var y2 = 1; y2 < h - 1; y2++) for (var x2 = 1; x2 < w - 1; x2++) { var q = y2 * w + x2; b2[q] = (g[q - w - 1] + g[q - w] + g[q - w + 1] + g[q - 1] + g[q] + g[q + 1] + g[q + w - 1] + g[q + w] + g[q + w + 1]) / 9; } g = b2; }
        for (var yy = 1; yy < h - 1; yy++) for (var xx = 1; xx < w - 1; xx++) {
          var k = yy * w + xx;
          var gx = -g[k - w - 1] - 2 * g[k - 1] - g[k + w - 1] + g[k - w + 1] + 2 * g[k + 1] + g[k + w + 1];
          var gy = -g[k - w - 1] - 2 * g[k - w] - g[k - w + 1] + g[k + w - 1] + 2 * g[k + w] + g[k + w + 1];
          var m = Math.min(1, Math.sqrt(gx * gx + gy * gy) / 180), a = m < .26 ? 0 : Math.min(1, Math.pow((m - .26) / .74, .6) * 1.15);
          od[k * 4] = bg[0] * (1 - a) + 30 * a; od[k * 4 + 1] = bg[1] * (1 - a) + 31 * a; od[k * 4 + 2] = bg[2] * (1 - a) + 28 * a; od[k * 4 + 3] = 255;
        }
        x.putImageData(o, 0, 0);
        return c;
      } catch (e) { return null; }
    }
    function whenLoaded(im, fn) { if (im.complete && im.naturalWidth) fn(); else im.addEventListener("load", fn, { once: true }); }
    function tween(ms, fn, done) { var t0 = performance.now(); (function f(now) { var k = Math.min(1, (now - t0) / ms); fn(k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2); if (k < 1) requestAnimationFrame(f); else if (done) done(); })(t0); }
    var LIGHT = [239, 237, 232];

    /* intro: the build's dealt opening (run 26, Dec 20, 2026).
       Run 26 measured the failure this replaces: every build
       opened with the same name reveal — letters one by one,
       then the curtain lifts — whatever skeleton or hero intro
       the build had been dealt, so the openings dealt in round
       25 played behind a shared splash and never registered.
       The opening is dealt per build now (templates'
       pickOpening; cfg.opening carries it here) in three
       treatments that differ in the first two seconds:
         curtain:  the name reveal, as it was — dark screen,
                   letters arriving one by one, tagline, lift.
         photo:    no name screen — the hero photo fills the
                   screen, the name rides small in the corner,
                   then the photo wipes away into the hero.
         together: no separate screen at all — a clear veil,
                   the name set at nav size over the page, gone
                   in about a second while the hero rises
                   underneath it; name and site arrive together.
       The trade's flavor (cfg.flavor) is stamped on the layer
       itself, and the opening CSS gives each flavor its own way
       in and out, so the first thing a visitor sees already
       moves like the trade. First visit of the session only,
       exactly as before; a tap, scroll, wheel or key anywhere
       still dismisses any of them at once.
       Run 27 (Dec 20, 2026): each treatment also carries its
       dealt variation (cfg.ovariant — an axis and a pace, see
       pickOpeningVar), so two builds sharing a treatment no
       longer open identically; the together veil's name is
       measured and scaled to fit the screen (run 27 caught it
       overflowing both times it dealt), and the curtain's mark
       letter arrives in its own place instead of last (run 27
       caught the name opening without its first letter when
       the mark sat on it). */
    var introDone = function () {};
    var heroGo = [];
    var seenIntro = false; try { seenIntro = sessionStorage.getItem("intro-seen") === "1"; } catch (e) {}
    var mark = d.querySelector(".nav .wm");
    if (!R && mark && !seenIntro) {
      var opening = cfg.opening || "curtain";
      var it = d.createElement("div"); it.className = "intro intro-" + opening; it.setAttribute("aria-hidden", "true");
      if (cfg.flavor) it.setAttribute("data-flavor", cfg.flavor);
      /* Run 27 (Dec 20, 2026): the dealt variation rides the
         layer as data-oaxis / data-opace and the opening CSS
         reads them (letter direction, chip anchor, veil
         alignment); the pace scales this layer's own timers
         below — swift .72, classic 1, lush 1.3. A cfg without
         a variation (older builds) deals the treatment's
         standing defaults, so nothing about those pages
         changes. */
      var om = /^([a-z]+)-([a-z]+)$/.exec(String(cfg.ovariant || ""));
      var oaxis = om ? om[1] : (opening === "photo" ? "bl" : opening === "together" ? "center" : "up");
      var opace = om ? om[2] : "classic";
      var paceF = opace === "swift" ? .72 : opace === "lush" ? 1.3 : 1;
      it.setAttribute("data-oaxis", oaxis);
      it.setAttribute("data-opace", opace);
      /* Run 30 (Dec 20, 2026): while this opening plays, the
         header is out of the picture (see the html.opening
         rule in the opening CSS). The root element carries
         the mark for exactly the layer's lifetime; close()
         lifts it in the same frame the layer is removed, so
         the header fades in only once the opening has
         settled. Guarded: a root element without a classList
         simply skips the mark. */
      var rootEl = d.documentElement;
      var markOpening = function (on) { if (rootEl && rootEl.classList) { if (on) rootEl.classList.add("opening"); else if (rootEl.classList.remove) rootEl.classList.remove("opening"); } };
      markOpening(true);
      var closed = false;
      var dismissOn = ["pointerdown", "wheel", "touchstart", "keydown", "scroll"];
      var close = function () { if (closed) return; closed = true; dismissOn.forEach(function (ev) { removeEventListener(ev, close); }); try { sessionStorage.setItem("intro-seen", "1"); } catch (e) {} it.classList.add("out"); setTimeout(function () { it.remove(); markOpening(false); }, 950); setTimeout(function () { heroGo.forEach(function (f) { f(); }); }, 350); };
      it.addEventListener("click", close);
      dismissOn.forEach(function (ev) { addEventListener(ev, close, { passive: true }); });
      if (opening === "photo" && cfg.hero) {
        var pim = d.createElement("img"); pim.className = "ip-img"; pim.src = cfg.hero; pim.alt = ""; pim.setAttribute("aria-hidden", "true");
        it.appendChild(pim);
        var shade = d.createElement("span"); shade.className = "ip-shade"; shade.setAttribute("aria-hidden", "true"); it.appendChild(shade);
        var chip = d.createElement("div"); chip.className = "ip-name";
        var cmark = mark.cloneNode(true); cmark.removeAttribute("href"); cmark.removeAttribute("aria-label");
        chip.appendChild(cmark); it.appendChild(chip);
        d.body.appendChild(it);
        setTimeout(close, Math.round(1600 * paceF));
      } else if (opening === "together") {
        var tmark = mark.cloneNode(true); tmark.removeAttribute("href"); tmark.removeAttribute("aria-label");
        it.appendChild(tmark);
        /* Run 35 (Dec 21, 2026): the openings' tagline (.tg,
           here and in the curtain below) is created once, in
           whatever language the page loaded in, and setLang
           could never reach it — it was the one piece of prose
           the language switcher did not own, standing in the
           first language on the other version. It now carries
           the data-en/data-es pair at creation, like every
           other bilingual string the frame ships, so the
           switcher owns it from the first frame. */
        /* R32 (Dec 21, 2026): no tagline on the veil. cfg.tag IS
           the hero kicker (see the runtime call in assemble), and
           the veil is transparent — run 39's landscaping site
           showed the kicker twice at once, the veil's copy
           standing faintly behind the hero's own while the intro
           played. The veil now carries the name alone; the kicker
           waits in the hero where it belongs. The curtain below
           keeps its tagline: its layer is opaque, the hero is
           hidden behind it, and nothing duplicates. */
        d.body.appendChild(it);
        /* Run 27 (Dec 20, 2026): the veil's name is scaled to
           fit the screen — the fix for run 27's overflow, where
           both together sites pushed the name's last letters off
           the right edge. The layer never measured this name:
           it inherited the shared .intro .wm size (the curtain's
           giant var(--fs,22vw) fallback, single-line nowrap), so
           any name longer than a few letters overflowed. The
           veil CSS now starts it at 34px (see the opening
           variation block), and this fit — the curtain fit's
           own measure-and-scale pattern, capped at veil size —
           sets the exact size the name fits the width at, and
           re-fits when the real font lands. */
        var fitT = function () { tmark.style.fontSize = "100px"; var w = tmark.getBoundingClientRect().width || 1; tmark.style.fontSize = Math.max(18, Math.min(52, Math.floor(100 * innerWidth * .88 / w))) + "px"; };
        /* Run 30 (Dec 20, 2026): the name renders ONCE. The
           provisional fit used to paint at once, and the
           fonts.ready re-fit then resized the name mid-fade —
           the two-size flash behind run 30's ghost report.
           The name now stays invisible until its FINAL fit:
           the provisional fit still measures (an invisible
           element measures the same), and whichever lands
           first — the real font, or a 400ms cap — applies the
           final size and reveals the name in the same frame,
           exactly once. A font landing after the opening has
           closed changes nothing: the layer is leaving. */
        tmark.style.visibility = "hidden";
        var fitTDone = false;
        var fitTFinal = function () { if (fitTDone || closed) return; fitTDone = true; fitT(); tmark.style.visibility = ""; };
        fitT();
        if (d.fonts && d.fonts.ready) d.fonts.ready.then(fitTFinal);
        setTimeout(fitTFinal, 400);
        setTimeout(close, Math.round(1050 * paceF));
      } else {
      var big = mark.cloneNode(true); big.removeAttribute("href"); big.removeAttribute("aria-label");
      var n = 0;
      var splitLetters = function (host, text) { var f = d.createDocumentFragment(); Array.from(text).forEach(function (ch) { var sp = d.createElement("span"); sp.className = "ch"; sp.style.setProperty("--i", n++); sp.textContent = ch === " " ? "\u00a0" : ch; f.appendChild(sp); }); host.appendChild(f); };
      [].slice.call(big.childNodes).forEach(function (nd) {
        if (nd.nodeType === 3) { var f2 = d.createDocumentFragment(); Array.from(nd.textContent).forEach(function (ch) { var sp = d.createElement("span"); sp.className = "ch"; sp.style.setProperty("--i", n++); sp.textContent = ch === " " ? "\u00a0" : ch; f2.appendChild(sp); }); big.replaceChild(f2, nd); }
        /* R33: the name now rides in its own .wm-name span and
           the mark is the empty .wm-mark chip before it. The
           chip takes the first step of the sequence (it drops
           in like the old mark letter did); the name's letters
           are split inside .wm-name so the name still assembles
           letter by letter, whole and in order. */
        else if (nd.classList && nd.classList.contains("wm-name")) { var nm = nd.textContent; nd.textContent = ""; splitLetters(nd, nm); }
        else { nd.style.setProperty("--i", n++); }
      });
      var last = n;
      /* Run 27 (Dec 20, 2026): the mark keeps its OWN position
         in the sequence — the frame used to override its --i to
         the last index (and its CSS delay carried an extra
         +400ms over the other letters), so the trade's mark
         landed long after the name read complete. It still
         drops in from above while the letters rise, but it
         arrives in its place, on the same delay base as every
         other step (see the .intro .wm-mark rule), so the name
         is whole in order from the first step on. R33 moved
         the mark off the letter entirely: it is the chip now,
         first in the sequence by construction. */
      /* Run 20 (Dec 19, 2026): the intro is capped by construction.
         The per-letter step used to be a fixed 70ms, so the whole
         sequence grew ~70ms per character with no bound — run 19's
         sites opened with a 10-15s name intro before the hero. The
         step now shrinks as the name grows (the letter delays, the
         tagline delay and the close timer all read the same step),
         so the last letter lands by ~1.1s and the curtain lifts by
         2.5s at the latest, whatever the name's length; short names
         keep the original 70ms feel. The curtain also lifts on the
         visitor's first interaction anywhere — tap, scroll, wheel
         or key — not only on a tap on the curtain itself. */
      var step = Math.max(10, Math.min(90, Math.round(Math.max(12, Math.min(70, Math.floor(1000 / Math.max(1, last)))) * paceF)));
      it.style.setProperty("--step", step + "ms");
      it.appendChild(big);
      var tg = d.createElement("p"); tg.className = "tg"; tg.textContent = (cfg.tag && cfg.tag[d.documentElement.lang === "es" ? "es" : "en"]) || ""; if (cfg.tag) { tg.setAttribute("data-en", cfg.tag.en || ""); tg.setAttribute("data-es", cfg.tag.es || ""); } tg.style.setProperty("--td", (last * step + 700) + "ms"); it.appendChild(tg);
      d.body.appendChild(it);
      var fit = function () { big.style.setProperty("--fs", "100px"); var w = big.getBoundingClientRect().width || 1; big.style.setProperty("--fs", Math.min(innerHeight * .42, 100 * innerWidth * .8 / w) + "px"); };
      /* Run 30 (Dec 20, 2026): the name renders ONCE, the
         same rule as the veil's fit above — the curtain's
         name stays invisible until its final fit (the real
         font, or the 400ms cap) sets --fs and reveals it in
         the same frame, so the letters never flash at a
         provisional size mid-intro. */
      big.style.visibility = "hidden";
      var fitDone = false;
      var fitFinal = function () { if (fitDone || closed) return; fitDone = true; fit(); big.style.visibility = ""; };
      fit();
      if (d.fonts && d.fonts.ready) d.fonts.ready.then(fitFinal);
      setTimeout(fitFinal, 400);
      setTimeout(close, Math.min(last * step + 1500, 2500));
      }
    } else setTimeout(function () { heroGo.forEach(function (f) { f(); }); }, 450);

    /* hero signature: the photo starts as a drawing (or dull and gray, for cleaning trades) and a glowing seam turns it into the real finished photo */
    var hm = d.querySelector(".hero-media"), hp = hm && hm.querySelector("img.hero-photo");
    if (!R && hm && hp) {
      var hmode = hm.getAttribute("data-mode");
      var cover = null, art = null, seam = d.createElement("span"); seam.className = "hero-seam"; seam.setAttribute("aria-hidden", "true");
      var ready = false, wanted = false, played = false;
      var play = function () {
        if (played) return;
        if (!ready) { wanted = true; return; }
        played = true;
        hm.appendChild(seam);
        if (art) {
          tween(1300, function (k) { art.style.clipPath = "inset(0 " + (100 - k * 100).toFixed(1) + "% 0 0)"; }, function () {
            setTimeout(sweep, 350);
          });
        } else setTimeout(sweep, 500);
      };
      var sweep = function () {
        seam.style.opacity = "1";
        tween(1700, function (k) { cover.style.clipPath = "inset(0 0 0 " + (k * 100).toFixed(1) + "%)"; seam.style.left = (k * 100).toFixed(1) + "%"; }, function () { seam.style.transition = "opacity .5s"; seam.style.opacity = "0"; setTimeout(function () { cover.remove(); }, 600); });
      };
      whenLoaded(hp, function () {
        if (hmode === "sketch") art = lineArt(hp, LIGHT);
        if (art) {
          cover = d.createElement("div"); cover.style.background = "rgb(" + LIGHT.join(",") + ")";
          art.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;clip-path:inset(0 100% 0 0)"; cover.appendChild(art);
        } else { cover = hp.cloneNode(); cover.removeAttribute("fetchpriority"); cover.alt = ""; cover.setAttribute("aria-hidden", "true"); cover.style.filter = "grayscale(1) brightness(.62) contrast(1.15) sepia(.25)"; cover.style.animation = "none"; }
        cover.className = "hero-sig"; hm.appendChild(cover); ready = true;
        /* Run 20 (Dec 19, 2026): the sketch resolves off the image's
           own load, not off the intro sequence. The reveal used to
           wait for heroGo — the intro curtain's close plus 350ms —
           so with a long name the hero sat as a drawing for 10+
           seconds even though the photo itself had long loaded
           (run 19). Now the load schedules the reveal directly, a
           short beat after the cover lands; heroGo stays as a
           second trigger and play() runs at most once. An image
           that is already loaded when this wires up fires
           whenLoaded immediately, so no sketch lingers then
           either. What load cannot fix stays honest: on a slow
           connection the cover can only appear once the photo
           arrives — but it now resolves the moment it does. */
        if (wanted) play(); else setTimeout(play, 400);
      });
      heroGo.push(play);
    }

    /* reveals */
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
      d.querySelectorAll(".rv,.rvc").forEach(function (e) { io.observe(e); });
    } else d.querySelectorAll(".rv,.rvc").forEach(function (e) { e.classList.add("in"); });
    /* Run 33 (Dec 20, 2026): the bottom of the page is a
       reveal too. Run 33 site 8's final heading ("Ready to
       Shine?", the contact title) sat dimmed grey at the very
       bottom of the page, scrolled to and read, and never
       took .in. The observer above shrinks its root by 8% at
       the bottom (rootMargin), so an element whose top sits
       inside the last 8%-of-a-viewport of the document can
       never intersect it — the page cannot scroll far enough
       to lift the element out of that band — and the last
       section is exactly where such an element lives. The
       observer still owns ordinary scrolling; this pass is
       only its floor: when the scroll reaches (or comes
       within a few pixels of) the document's end, everything
       still unrevealed reveals. It runs on scroll and once
       at wiring, so a short page or a scroll restored at the
       bottom is covered too. */
    var revealRest = function () {
      var rest = d.querySelectorAll(".rv:not(.in),.rvc:not(.in)");
      if (scrollY + innerHeight >= d.documentElement.scrollHeight - 4) {
        rest.forEach(function (e) { e.classList.add("in"); });
        return;
      }
      /* Run 35 (Dec 21, 2026): the document-end test above is
         one global sum, and run 35 watched it miss on 5 of 8
         sites — the contact heading stayed dim grey at the
         bottom of the page. The sum can miss for reasons that
         have nothing to do with where the reader is: the page
         grows after the last scroll event (the contact photo
         and gallery land late and push the end down), a jump
         or a smooth scroll settles without a trailing event at
         the true bottom, and a phone's maximum scroll can sit
         a few pixels short of the arithmetic. So the floor is
         now per element: anything still unrevealed whose top
         has reached the viewport has, by definition, been
         scrolled to — reveal it, whatever the document sum
         says. The pass runs on scroll and resize, once at
         wiring, and on two timed passes (1500ms, 4000ms — the
         contact judges' cadence) so a page that finishes
         growing after the reader arrives still settles. The
         document-end branch above is unchanged: at the true
         bottom everything reveals, as round 26 pinned. */
      rest.forEach(function (e) {
        if (!e.getBoundingClientRect) return;
        if (e.getBoundingClientRect().top < innerHeight) e.classList.add("in");
      });
    };
    addEventListener("scroll", revealRest, { passive: true });
    addEventListener("resize", revealRest);
    revealRest();
    if (typeof setTimeout === "function") { setTimeout(revealRest, 1500); setTimeout(revealRest, 4000); }

    /* Run 32 (Dec 20, 2026): an anchor jump is a reveal too.
       Run 32's nav jumps landed on sections whose headings
       stayed dimmed: the jump puts the heading at the very top
       of the viewport, and until the scroll-margin above it
       sat wholly under the sticky bar — zero pixels inside the
       observer's root, so the observer never fired and the
       heading kept its pre-reveal (dimmed, shifted) look until
       the visitor scrolled again by hand. The jump now reveals
       its own landing: on hashchange, and once at load for a
       page opened with a hash already in the address, the
       target section and every reveal element inside it take
       .in directly. Ordinary scrolling is untouched — the
       observer still owns everything the visitor reaches by
       hand, and an element revealed here is simply already
       revealed when the observer later sees it. */
    (function () {
      function revealJump() {
        var h = "";
        try { h = String(location.hash || "").replace(/^#/, ""); } catch (e) {}
        if (!h) return;
        var t = null;
        try { t = d.getElementById(h); } catch (e) {}
        if (!t) return;
        if (t.classList && (t.classList.contains("rv") || t.classList.contains("rvc"))) t.classList.add("in");
        if (t.querySelectorAll) t.querySelectorAll(".rv,.rvc").forEach(function (e) { e.classList.add("in"); });
      }
      addEventListener("hashchange", function () { setTimeout(revealJump, 60); });
      try { if (location.hash) setTimeout(revealJump, 60); } catch (e) {}
    })();

    /* Run 30 (Dec 20, 2026): once the page scrolls, the
       sticky header goes solid (see the .nav.sc rule). A
       rAF-throttled scroll listener flips the class past a
       small threshold; the class only restyles the bar's
       background to the page's own ink, so the switch is
       invisible except that content stops ghosting through.
       Judged once up front too, for a page restored mid-
       scroll. */
    (function () {
      var navEl = d.querySelector(".nav");
      if (!navEl) return;
      var ticking = false;
      function navState() { ticking = false; if (scrollY > 8) navEl.classList.add("sc"); else navEl.classList.remove("sc"); }
      addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(navState); } }, { passive: true });
      navState();
    })();

    /* Run 28 (Dec 20, 2026): the contact photo earns its space
       only by arriving. The frame reserves no height (see the
       .c-photo rules), so while the photo is in flight the
       section is exactly as tall as its facts; when the photo
       loads, the frame fades in at the photo's natural height;
       when it errors, the frame is removed and the grid goes
       solo, so a dead photo leaves no hole either. A photo
       already settled when this wires up (cached, or errored
       before the listener) is judged on the spot. */
    var cph = d.querySelector(".c-photo img");
    if (cph) {
      var cbox = cph.closest(".c-photo"), cgrid = cph.closest(".c-grid");
      var cok = function () { if (cbox) cbox.classList.add("ld"); };
      var cbad = function () { if (cbox) cbox.remove(); if (cgrid) cgrid.classList.add("solo"); };
      if (cph.complete) { if (cph.naturalWidth > 0) cok(); else cbad(); }
      else {
        cph.addEventListener("load", cok); cph.addEventListener("error", cbad);
        /* Run 30 (Dec 20, 2026): the same in-flight branch,
           judged from the wiring side. If neither event ever
           fires (a stalled request, a load that raced the
           listener), this watchdog rules from the settled
           state nine seconds in — and if the photo is STILL
           in flight then, the frame goes: the reveal window
           has long closed, and an invisible frame standing at
           full height is exactly the hole run 30 shipped.
           The four-second safety above rules first in the
           common case; both judges are idempotent, so
           whichever lands second finds nothing to decide. */
        setTimeout(function () {
          if (!cbox || (cbox.classList && cbox.classList.contains && cbox.classList.contains("ld"))) return;
          if (cph.complete && cph.naturalWidth > 0) cok(); else cbad();
        }, 9000);
      }
    }

    /* story scene: scroll drives the camera */
    var story = d.getElementById("story");
    if (story && !R) {
      var mode = story.getAttribute("data-mode"), frame = story.querySelector(".story-frame");
      var beats = [].slice.call(story.querySelectorAll(".beat")), count = story.querySelector(".story-count");
      var sk = story.querySelector(".story-sketch");
      /* sketch: the line drawing draws itself when the scene arrives, then scroll turns it into the photo.
         Run 26 (Dec 20, 2026): the drawing starts DRAWN (drawK 1) —
         the first slide shows its photo in full colour the moment
         the scene is built, and the sketch sits under the fully
         revealed real photo, so the pale wash is never what a
         visitor sees first. The draw-in re-arms when the story
         steps past the first slide (see rearm below). */
      var drawK = 1;
      if (sk) {
        var mk = function () {
          var bg = getComputedStyle(frame).backgroundColor.match(/\d+/g) || LIGHT;
          var c = lineArt(sk, bg);
          if (c) { c.className = "story-sketch drawn"; c.style.objectFit = "cover"; sk.replaceWith(c); sk = c; }
          if (paint) paint();
        };
        sk.loading = "eager";
        whenLoaded(sk, mk);
        var drew = false;
        var startDraw = function () { if (drew || firstSlide) return; drew = true; tween(1600, function (k) { drawK = k; if (paint) paint(); }); };
        if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { if (es[0].isIntersecting) startDraw(); }, { threshold: .25 }).observe(frame);
      }
      /* Run 21 (Dec 19, 2026): the reveal is load-driven, the way
         round 20 made the hero's. Run 20's slider sat as a sketch
         (sketch mode) or a dull gray copy (wipe mode) for 6-16+
         seconds on five of eight sites — on one it never resolved
         while watched — because --r and --x moved only with
         scroll: a visitor who stopped at the scene to read the
         beats was left looking at the drawing. Now, once the
         scene's own photo has loaded AND the scene has arrived on
         screen, the reveal runs by itself over ~1.4s. Scroll keeps
         its say through the max() in paint(), so a fast scroller
         sees the same motion and a still reader is never left
         with the sketch. (Run 22 capped the load wait itself —
         see the cap note at the reveal below.) Shared by all
         three skeletons: the story scene is one implementation. */
      var real = story.querySelector(".story-real");
      /* Run 26 (Dec 20, 2026): the first slide starts RESOLVED.
         Runs 25-26 read slide 1 as a blank cream area at load on
         several sites: the reveal state (autoK 0, the sketch
         undrawn) covered the photo until the slider cycled. Now
         autoK starts at 1 and firstSlide holds every reveal path
         (the load tween, the cap timer, the draw-in) until the
         story first steps to a later slide; rearm() then resets
         the state once, so the wipe/sketch treatment plays from
         the second slide onward exactly as it did before. The
         stylesheet's --r/--x defaults carry the same resolved
         state, so slide 1 is full colour before any script runs.
         (Run 35 rider: the reset described above is retired —
         see the rearm note below. autoK now starts at 1 and
         stays there on every slide.) */
      var imgReady = false, arrived = false, revealing = false, autoK = 1, capTimer = null, inView = false, firstSlide = true;
      /* Run 22 (Dec 20, 2026): the load gate gets a hard cap. Run 21
         measured the first slide still sketch/faded after 35-120+
         seconds on five of seven sites, with the browser reporting
         the story images still loading/pending the whole window —
         the reveal logic was no longer the bottleneck, the load
         itself was (the .story-real image shipped lazy, so the
         browser deferred it, and door-served photos are heavy).
         Two changes: the story images now ship eager with
         fetchpriority="high" (see the story markup in assemble),
         and the reveal no longer waits on the load past a hard cap:
         once the scene has arrived on screen, a 2500ms timer starts
         the same 1.4s tween whether or not the photo has finished.
         The clip simply opens over whatever is there — the sketch
         or dull base fades out on schedule and the real photo is
         already fading in underneath it as it arrives, instead of
         the sketch holding indefinitely on a slow connection. A
         photo that loads before the cap still starts the reveal
         the moment it lands, exactly as in run 21. */
      var reveal = function (force) {
        /* Run 35 (Dec 21, 2026): a resolved photo can never be
           dipped. The reveal tween writes autoK from 0, so any
           late call — the photo's load callback or the 2500ms
           cap timer landing after the state already resolved —
           would drop a full-colour photo back to the sketch or
           dull base and replay the whole reveal over it. With
           the state resolved (autoK 1, where it now starts and
           stays), a reveal call is a no-op. */
        if (autoK >= 1) return;
        if (firstSlide || revealing || !arrived || (!imgReady && !force)) return;
        revealing = true;
        if (capTimer) { clearTimeout(capTimer); capTimer = null; }
        tween(1400, function (k) { autoK = k; if (paint) paint(); });
      };
      var arrive = function () {
        if (arrived) return;
        arrived = true;
        if (!capTimer) capTimer = setTimeout(function () { reveal(true); }, 2500);
        reveal(false);
      };
      /* R29-BEGIN awaiting-rt */
      if (real && frame && real.complete === false) {
        frame.classList.add("awaiting");
        setTimeout(function () { frame.classList.remove("awaiting"); }, 4000);
      }
      if (real) whenLoaded(real, function () { imgReady = true; if (frame) frame.classList.remove("awaiting"); reveal(false); });
      /* R29-END awaiting-rt */
      /* Run 25 (Dec 20, 2026): the arrive observer's threshold
         drops from .25 to 0 — any part of the frame on screen is
         "arrived", and paint() below now re-derives visibility
         from the frame's own rect on every scroll and resize, so
         the beat clock's gate no longer stands or falls on this
         one entry stream (see the run 25 note in paint). */
      if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { inView = !!es[0].isIntersecting; if (inView) arrive(); }, { threshold: 0 }).observe(frame);
      else { inView = true; arrive(); }
      /* Run 24 (Dec 20, 2026): the beats advance on their own.
         Run 23 measured only one of seven story sliders past
         slide 1 at 35-40s, and one that did not answer a tap:
         the beats were a pure function of scroll position, with
         no clock and no click handler anywhere, so a visitor who
         stopped at the scene to read — the still reader the
         run-21/22 reveal work was built for — never saw beats 2
         and 3, and the one site that "advanced" had simply been
         scrolled further than the others. Now a clock steps the
         beat every 12s while the scene is on screen, cycling
         back to the first beat after the last; a tap on the
         frame steps the beat at once and restarts the clock;
         and scrolling to a different beat hands control back to
         the scroll (paint resyncs to it, below). The reveal and
         the progress bar stay exactly as they were: the bar is
         still scroll progress. inView is set by the arrive
         observer above, which never disconnects. */
      var beatN = 0, scrollN = -1, beatTimer = null;
      /* Run 26: the reveal re-arms the first time the story steps
         past slide 1 — the state resets (autoK and drawK back to
         0, any stale cap timer cleared), the sketch draw-in runs
         if the scene is on screen, and the reveal replays through
         the same gates as always. appliedOnce keeps the block's
         own first paint (which may land on a later beat when the
         browser restores a scrolled position) from counting as a
         step: slide 1 is whichever slide the scene opens on.
         Run 35 (Dec 21, 2026): THE REPLAY IS RETIRED. Run 35
         photographed the mid-change state on 7 of 8 sites: the
         incoming slide stood as a black-and-white sketch, a
         desaturated wash or a near-black frame for ~5s before
         the colour resolved — the re-arm below was the
         mechanism (the reset dropped autoK to 0, and paint's
         q/wq take the max of scroll progress and autoK, so the
         frame fell back to the sketch/dull base until the
         replayed tween, or the 2500ms cap plus the tween,
         climbed back). Rounds 26 and 27 crossfaded the two
         render branches but left this replay armed, which is
         why their fixes never held live. A slide change now
         changes only the caption: rearm is bookkeeping (the
         first step ends the first slide, nothing more), the
         reveal state stays resolved, and the incoming photo
         stands in full colour from the first instant of every
         change — the beats' own opacity crossfade is the whole
         transition. drawK is left where it stands (drawn); it
         has had no reader in paint since round 26. */
      var rearm = function () {
        if (!firstSlide) return;
        firstSlide = false;
      };
      var appliedOnce = false;
      var applyBeat = function (n) {
        if (n !== 0 && appliedOnce) rearm();
        appliedOnce = true;
        beats.forEach(function (b, i) { b.classList.toggle("on", i === n); });
        if (count) count.setAttribute("data-c", "0" + (n + 1) + " / 0" + Math.max(1, beats.length));
      };
      var beatStep = function () { if (beats.length > 1) { beatN = (beatN + 1) % beats.length; applyBeat(beatN); } };
      var beatClock = function () {
        if (beatTimer) clearInterval(beatTimer);
        beatTimer = setInterval(function () { if (inView) beatStep(); }, 12000);
      };
      /* Run 27 (Dec 20, 2026): a tap on the slider answers.
         Run 27 site 1's slider auto-advanced on its clock but a
         click on the photo did not step it. Two weaknesses in
         the round-24 handler: it sat on the frame alone, so a
         press the browser folded into the page's scroll — a tap
         with a few pixels of travel in it, over a scene the
         reader is actively scrolling through — could end
         without a click the frame ever heard; and the step it
         did take started from beatN as the last paint left it,
         so the follow-up paint's scroll resync (which adopts
         the scroll's beat whenever it differs) could land the
         beat right back on the scroll's own beat, the step
         eaten. Now the tap is heard three ways, all scoped to
         the story section (the frame, the photo, the caption
         overlay and the counter are inside it; the drag
         galleries live in the work section, outside the story,
         and keep their own behavior): a click on the frame or
         anywhere in the section; a press that ends within a
         few pixels and a half second of where it started
         counts as a tap on pointerup, click or no click; and
         every tap first adopts the scroll's CURRENT beat (the
         same derivation paint runs), so the step is always one
         past the beat on screen and the next paint has nothing
         to stomp. One press steps once: a click is heard at
         the frame and again at the section as it bubbles, so
         the step marks the event itself and the second hearing
         defers; and a tap stepped on pointerup leaves a stamp
         so the click the browser synthesizes for that same
         press defers too — while a fresh press, however soon
         after, steps on its own pointerup or click. A drag —
         the reader scrolling the scene — moves too far or
         lasts too long to be a tap and never steps. */
      var lastPtrTap = -1e9;
      var syncScrollBeat = function () {
        var r0 = story.getBoundingClientRect(), total0 = story.offsetHeight - innerHeight;
        var p0 = Math.min(1, Math.max(0, -r0.top / Math.max(1, total0)));
        var n0 = beats.length ? Math.min(beats.length - 1, Math.floor(p0 * beats.length * .999)) : 0;
        if (n0 !== scrollN) { scrollN = n0; beatN = n0; }
      };
      var tapStep = function (e) {
        if (e) { if (e.__animatorTap) return; e.__animatorTap = true; }
        syncScrollBeat();
        beatStep();
        beatClock();
      };
      var pressAt = null;
      story.addEventListener("pointerdown", function (e) { pressAt = { x: e.clientX || 0, y: e.clientY || 0, t: performance.now() }; });
      story.addEventListener("pointerup", function (e) {
        if (!pressAt) return;
        var dx = (e.clientX || 0) - pressAt.x, dy = (e.clientY || 0) - pressAt.y, dt = performance.now() - pressAt.t;
        pressAt = null;
        if (dx * dx + dy * dy < 100 && dt < 500) { lastPtrTap = performance.now(); tapStep(); }
      });
      var clickStep = function (e) {
        if (performance.now() - lastPtrTap < 600) return;
        tapStep(e);
      };
      if (frame) frame.addEventListener("click", clickStep);
      story.addEventListener("click", clickStep);
      beatClock();
      var ticking = false;
      var paint = function () {
        ticking = false;
        /* Run 25 (Dec 20, 2026): visibility is re-derived here,
           from the frame's own rect, on every paint — and paint
           runs on every scroll, every resize and every reveal
           frame, which are the only moments visibility can
           change. Run 25 site 2's clock never stepped in 45s on
           screen while its tap worked: the gate (inView) hung on
           the arrive observer's entry stream alone, and on that
           build the stream never delivered a true the clock
           could use — the gate stayed shut with the scene in
           front of the reader. The observer still runs (it
           catches visibility changes between paints), but a
           missed or stale entry can no longer hold the gate:
           the rect is the ground truth and it is re-read here.
           A scene genuinely off screen still reads false and
           the clock still waits, exactly as before. */
        if (frame) {
          var fr = frame.getBoundingClientRect();
          var visNow = fr.bottom > 0 && fr.top < innerHeight && fr.right > 0 && fr.left < innerWidth;
          if (visNow !== inView) { inView = visNow; if (visNow) arrive(); }
        }
        var r = story.getBoundingClientRect(), total = story.offsetHeight - innerHeight;
        var p = Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
        frame.style.setProperty("--p", p.toFixed(3));
        if (mode === "wipe") {
          var wq = Math.max(Math.min(1, p / .85), autoK);
          frame.style.setProperty("--x", (100 - wq * 100).toFixed(2) + "%");
          /* Run 34 (Dec 20, 2026): the same progress also sets
             the frame's --o, the wipe crossfade's opacity (see
             the .story-wipe .story-real rule in the stylesheet).
             --x is still written exactly as before — the
             stylesheet's pre-script default and the seam's
             position read it, and the earlier rounds' models
             pin it — but the clip it used to drive no longer
             renders: the photo dissolves over the whole frame
             instead of clipping in from the right, so the
             mid-change state is a blend of two whole photos at
             every instant, never the dulled-left / colour-right
             split run 34 photographed. */
          frame.style.setProperty("--o", (wq * wq).toFixed(3));
        }
        else {
          var q = Math.max(Math.min(1, Math.max(0, (p - .3) / .55)), autoK);
          frame.style.setProperty("--r", (q * q * 78).toFixed(2) + "%");
          /* Run 33 (Dec 20, 2026): the sketch change is a
             crossfade now (see the .story-sketchmode rule in
             the stylesheet). The same progress that drives
             --r sets the frame's --o, the photo's opacity over
             the drawing, and the sketch layer's clip stands
             fully open at every step: the layer is the
             crossfade's base, never a wiping strip. --r is
             still written exactly as before (the stylesheet
             default and the earlier rounds' model read it);
             it simply no longer clips the photo in sketch
             mode. The draw-in tween still runs on re-arm —
             drawK still advances — but the drawing it draws
             is the base the photo dissolves over, whole from
             the first frame of the change. (Run 35 rider: the
             re-arm no longer resets anything — see the rearm
             note — so on a slide change autoK stays 1, q stays
             1 and --o is written 1.000 at every instant.) */
          frame.style.setProperty("--o", (q * q).toFixed(3));
          if (sk && sk.style) sk.style.clipPath = "inset(0 0.0% 0 0)";
        }
        var n = beats.length ? Math.min(beats.length - 1, Math.floor(p * beats.length * .999)) : 0;
        /* Run 24: scroll keeps the say it always had, but only
           when the scroll-derived beat CHANGES — between scrolls
           the beat is the clock's (or the tap's), and a paint
           fired by the reveal tween or a resize must not stomp a
           beat they already moved to. */
        if (n !== scrollN) { scrollN = n; beatN = n; beatClock(); }
        applyBeat(beatN);
      };
      addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
      addEventListener("resize", paint);
      paint();
    }

    /* services: timed showcase (auto every 4s, tap to pick, hold to pause) */
    var items = [].slice.call(d.querySelectorAll(".svc-item")), pics = [].slice.call(d.querySelectorAll(".svc-media > img, .svc-media > .svc-ph"));
    if (items.length) {
      var cur = 0, t0 = performance.now(), paused = false, DUR = 4000, seen = false;
      var show = function (i) {
        cur = i; t0 = performance.now();
        items.forEach(function (it, j) { it.classList.toggle("on", j === i); it.querySelector("button").setAttribute("aria-pressed", j === i ? "true" : "false"); var g = it.querySelector(".pg i"); if (g) g.style.width = "0"; });
        /* R32 (Dec 21, 2026): the incoming photo fades in OVER a
           solid outgoing one. Both photos used to fade at once —
           the old out, the new in — so mid-change the two
           half-transparent photos blended over the dark media
           background and the picture visibly DARKENED, exactly
           what run 39's bakery click showed. Now the outgoing
           photo keeps its .on (fully opaque, underneath) until
           the incoming one has finished fading in on top of it,
           then loses .on and fades away where nothing can see
           it. The change reads as one clean fade-in, never a
           dark blend. */
        var old32 = null;
        pics.forEach(function (p, j) {
          if (j === i) { p.classList.add("on"); p.style.zIndex = "2"; }
          else if (p.classList.contains("on")) { old32 = p; p.style.zIndex = ""; }
        });
        if (old32) setTimeout(function () { if (pics[cur] !== old32) old32.classList.remove("on"); }, 950);
      };
      items.forEach(function (it, i) {
        var b = it.querySelector("button");
        b.addEventListener("click", function () { show(i); });
        b.addEventListener("pointerdown", function () { paused = true; });
        ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) { b.addEventListener(ev, function () { paused = false; }); });
      });
      if (!R) {
        var svc = d.getElementById("services");
        if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; if (seen) t0 = performance.now(); }).observe(svc);
        var loop = function (now) {
          if (seen && !paused) {
            var k = (now - t0) / DUR, g = items[cur].querySelector(".pg i");
            if (g) g.style.width = Math.min(100, k * 100) + "%";
            if (k >= 1) show((cur + 1) % items.length);
          } else if (paused) t0 = now - ((parseFloat((items[cur].querySelector(".pg i") || {}).style.width) || 0) / 100) * DUR;
          requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);
      }
    }

    /* moving band: runs faster while the visitor scrolls */
    var mqa = d.querySelector(".marq-in");
    if (mqa && !R && mqa.getAnimations) {
      var an = mqa.getAnimations()[0], lastY = scrollY, rate = 1;
      if (an) (function f() { var v = Math.abs(scrollY - lastY); lastY = scrollY; rate += ((1 + Math.min(5, v / 6)) - rate) * .08; an.playbackRate = rate; requestAnimationFrame(f); })();
    }

    /* filmstrip: drag to scroll + progress */
    var sx = d.querySelector(".strip-x"), sp = d.querySelector(".strip-prog i");
    if (sx) {
      var upd = function () { var m = sx.scrollWidth - sx.clientWidth; if (sp) sp.style.width = (30 + 70 * (m > 0 ? sx.scrollLeft / m : 1)) + "%"; };
      sx.addEventListener("scroll", upd, { passive: true }); upd();
      /* it drifts by itself until the visitor touches it */
      var drift = !R, onScreen = false, pos = 0;
      var stop = function () { if (drift) { drift = false; sx.style.scrollSnapType = ""; } };
      ["pointerdown", "touchstart", "wheel", "keydown"].forEach(function (ev) { sx.addEventListener(ev, stop, { passive: true }); });
      if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { onScreen = es[0].isIntersecting; }).observe(sx);
      (function f() { if (!drift) return; if (onScreen) { sx.style.scrollSnapType = "none"; var m = sx.scrollWidth - sx.clientWidth; pos = pos || sx.scrollLeft; pos += .6; if (pos >= m) pos = 0; sx.scrollLeft = pos; } requestAnimationFrame(f); })();
      var down = false, sx0 = 0, sl0 = 0;
      sx.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse") return; down = true; sx0 = e.clientX; sl0 = sx.scrollLeft; sx.style.scrollSnapType = "none"; });
      addEventListener("pointermove", function (e) { if (down) sx.scrollLeft = sl0 - (e.clientX - sx0); });
      addEventListener("pointerup", function () { if (down) { down = false; sx.style.scrollSnapType = ""; } });
    }

    /* flow field (the signature): fine lines swirling behind the process steps */
    var cv = d.querySelector(".proc canvas.flow");
    if (cv && !R && cv.getContext) {
      var sec = cv.parentElement, ctx = cv.getContext("2d"), W = 0, H = 0, parts = [], mx = -9999, my = -9999, run = false;
      var acc = getComputedStyle(d.documentElement).getPropertyValue("--acc").trim() || "#c9a46a";
      var fg = (getComputedStyle(d.documentElement).getPropertyValue("--paper").trim() || "#efede8").replace("#", "");
      var rgb = [parseInt(fg.slice(0, 2), 16), parseInt(fg.slice(2, 4), 16), parseInt(fg.slice(4, 6), 16)].join(",");
      var cols = ["rgba(" + rgb + ",.26)", "rgba(" + rgb + ",.16)", acc];
      var ang = function (x, y, t) { return Math.sin(x * .004 + t * .00022) * 1.4 + Math.cos(y * .005 - t * .00017) * 1.4; };
      var spawn = function (p) { p.x = Math.random() * W; p.y = Math.random() * H; p.l = 40 + Math.random() * 80; p.c = Math.random() < .08 ? cols[2] : cols[Math.random() < .5 ? 0 : 1]; return p; };
      var size = function () { var r = sec.getBoundingClientRect(); W = cv.width = Math.max(1, r.width | 0); H = cv.height = Math.max(1, r.height | 0); var n = W < 640 ? Math.min(300, W * H / 4200 | 0) : Math.min(620, W * H / 2600 | 0); parts = []; for (var i = 0; i < n; i++) parts.push(spawn({})); };
      var frame2 = function (now) {
        if (!run) return;
        ctx.fillStyle = "rgba(0,0,0,.06)"; ctx.globalCompositeOperation = "destination-out"; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = "source-over"; ctx.lineWidth = 1;
        for (var i = 0; i < parts.length; i++) {
          var p = parts[i], dx = p.x - mx, dy = p.y - my, a = ang(p.x, p.y, now);
          if (dx * dx + dy * dy < 16900) a += Math.atan2(dy, dx) + 1.2;
          var nx = p.x + Math.cos(a) * 1.6, ny = p.y + Math.sin(a) * 1.6;
          ctx.strokeStyle = p.c; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(nx, ny); ctx.stroke();
          p.x = nx; p.y = ny; if (--p.l < 0 || nx < 0 || nx > W || ny < 0 || ny > H) spawn(p);
        }
        requestAnimationFrame(frame2);
      };
      sec.addEventListener("pointermove", function (e) { var r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
      sec.addEventListener("pointerleave", function () { mx = my = -9999; });
      if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { if (es[0].isIntersecting && !run) { run = true; requestAnimationFrame(frame2); } else if (!es[0].isIntersecting) run = false; }, { threshold: .02 }).observe(sec);
      size(); addEventListener("resize", size);
    }

    /* contact form: stay on the page, show the thank-you line */
    var f = d.querySelector("form.cf");
    if (f && window.fetch) f.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = f.querySelector(".cf-ok"), btn = f.querySelector("button[type=submit]");
      btn.disabled = true;
      fetch(f.action, { method: "POST", body: new FormData(f), headers: { Accept: "application/json" } }).then(function (r) { return r.json(); }).then(function () { if (ok) ok.hidden = false; f.reset(); }).catch(function () { f.submit(); }).then(function () { btn.disabled = false; });
    });
  }

  var api = { assemble: assemble, TRADES: TRADES, NEVER_ON_CLIENT: NEVER_ON_CLIENT, FONT_PAIRS: FONT_PAIRS, THEMES: THEMES, schemaText: schemaText, tradeOf: tradeOf, version: "1.0.0" };
  root.AnimatorTemplates = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
