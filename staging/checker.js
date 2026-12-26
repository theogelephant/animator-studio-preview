/* The Animator's automatic checker (job 1, Dec 16, 2026, Claude).
 *
 * One call: AnimatorChecker.run(html, opts) -> Promise<report>
 *   report = { pass, blocking[], warnings[], live, mode,
 *              sebaText(lang), fixPrompt() }
 *
 * Two layers:
 *  1. Static: reads the HTML text (works anywhere, incl. Node).
 *  2. Live: renders the site in two hidden sandboxed iframes (phone 390 and
 *     desktop 1280), with a probe injected that measures the real page
 *     (fonts that actually loaded, photos that actually show, text touching
 *     the screen edge, sideways scroll, the sticky call bar, untranslated
 *     Spanish after pressing the ES switch) and posts results back.
 *     The iframe keeps sandbox="allow-scripts" only (no allow-same-origin),
 *     so a generated site can never read the app's storage or keys.
 *
 * opts:
 *   mode:  "demo" | "client" | "auto" (default auto: demo if the sample label is present)
 *   facts: string, everything Seba typed in the chat. A claim or price that
 *          appears there counts as supplied by the business, not invented.
 *   city:  string, the city the app parsed from Seba's build request
 *          (optional). When given, the site must name that city.
 *   lang:  "en" | "es" for sebaText()
 *   live:  false to skip the live layer
 *   timeoutMs: live layer timeout per viewport (default 20000)
 *
 * Free stack: plain JavaScript, no libraries, no network calls of its own.
 */
(function (root) {
  "use strict";

  var BLOCK = "block", WARN = "warn";

  /* ---------------- helpers ---------------- */
  function stripTags(s) { return String(s || "").replace(/<[^>]+>/g, " "); }
  function decodeEntities(s) {
    return String(s || "")
      .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
      .replace(/&#(\d+);/g, function (_, n) { return String.fromCharCode(+n); });
  }
  function norm(s) { return decodeEntities(String(s || "")).replace(/\s+/g, " ").trim(); }
  function uniq(a) { var o = [], seen = {}; for (var i = 0; i < a.length; i++) { var k = a[i]; if (!seen[k]) { seen[k] = 1; o.push(k); } } return o; }
  function clip(s, n) { s = norm(s); return s.length > n ? s.slice(0, n - 1) + "…" : s; }

  /* visible text (no scripts or styles), attribute text, and script string literals */
  function textParts(html) {
    var noScript = html.replace(/<script\b[\s\S]*?<\/script>/gi, " ").replace(/<style\b[\s\S]*?<\/style>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, " ");
    var visible = norm(stripTags(noScript));
    var attrs = [];
    var re = /\b(alt|title|aria-label|placeholder|content|data-[a-z0-9-]+)\s*=\s*("([^"]*)"|'([^']*)')/gi, m;
    while ((m = re.exec(html))) {
      var v = m[3] != null ? m[3] : m[4];
      if (/^data-/i.test(m[1]) && !/\s/.test(v)) continue; /* data-x="123" style values are not copy */
      if (/^content$/i.test(m[1]) && /^(width=|text\/|IE=|#|\d)/i.test(v)) continue;
      attrs.push(norm(v));
    }
    var scripts = [];
    var sre = /<script\b[^>]*>([\s\S]*?)<\/script>/gi, sm;
    while ((sm = sre.exec(html))) {
      var lre = /"((?:[^"\\\n]|\\.){3,400})"|'((?:[^'\\\n]|\\.){3,400})'|`([^`]{3,400})`/g, lm;
      while ((lm = lre.exec(sm[1]))) {
        var lit = lm[1] || lm[2] || lm[3] || "";
        if (/\s/.test(lit) && !/[{};=]|=>|\bfunction\b/.test(lit)) scripts.push(norm(lit));
      }
    }
    return { visible: visible, attrs: attrs, scripts: scripts, segments: visibleSegments(html), all: [visible].concat(attrs, scripts).join("\n") };
  }

  /* Run 32 (Dec 20, 2026): the visible text as BLOCK-LEVEL
     segments — one string per block element's own text, in
     document order. tp.visible flattens the whole page into a
     single string, so the last word of one element and the
     first word of the next sit side by side in it even though
     no reader ever sees them adjacent; a check that cares
     about adjacency (the dup-word flag) must work on segments
     instead. Decorative subtrees — anything aria-hidden="true"
     or role="presentation" (the scrolling marquee, the opening
     layers, the background art) — are excised whole: their text
     is repetition by design, not copy. The excision walks tags
     with a small depth counter so a hidden subtree's nested
     elements never leak back in. Inline elements (span, em,
     strong…) do not break a segment; block elements (p, div,
     section, headings, li, a, button…) do. */
  function visibleSegments(html) {
    var noScript = html.replace(/<script\b[\s\S]*?<\/script>/gi, " ").replace(/<style\b[\s\S]*?<\/style>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, " ");
    var BLOCK = { p: 1, div: 1, section: 1, article: 1, header: 1, footer: 1, nav: 1, main: 1, aside: 1, h1: 1, h2: 1, h3: 1, h4: 1, h5: 1, h6: 1, li: 1, ul: 1, ol: 1, dl: 1, dt: 1, dd: 1, table: 1, tr: 1, td: 1, th: 1, blockquote: 1, figure: 1, figcaption: 1, form: 1, button: 1, a: 1, label: 1 };
    var VOID = { br: 1, hr: 1, img: 1, input: 1, meta: 1, link: 1, source: 1, wbr: 1 };
    var segs = [], cur = "", stack = [];
    var re = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>|([^<]+)/g, m;
    while ((m = re.exec(noScript))) {
      if (m[5] != null) { if (!stack.length) cur += m[5]; continue; }
      var closing = m[1] === "/", tag = m[2].toLowerCase(), attrs = m[3] || "";
      var selfClose = m[4] === "/" || !!VOID[tag];
      if (stack.length) {
        if (!selfClose) {
          if (closing) { if (stack[stack.length - 1] === tag) stack.pop(); }
          else stack.push(tag);
        }
        continue;
      }
      if (!closing && !selfClose && (/aria-hidden\s*=\s*("true"|'true'|true\b)/i.test(attrs) || /role\s*=\s*("presentation"|'presentation')/i.test(attrs))) {
        stack = [tag];
        if (BLOCK[tag]) { segs.push(cur); cur = ""; }
        continue;
      }
      if (BLOCK[tag]) { segs.push(cur); cur = ""; }
    }
    segs.push(cur);
    return segs.map(function (s) { return norm(s); }).filter(function (s) { return !!s; });
  }

  function findAll(re, text, max) {
    var out = [], m; re.lastIndex = 0;
    while ((m = re.exec(text)) && out.length < (max || 50)) {
      var a = Math.max(0, m.index - 30), b = Math.min(text.length, m.index + m[0].length + 30);
      out.push({ hit: m[0], ctx: text.slice(a, b).replace(/\s+/g, " ").trim() });
      if (!re.global) break;
    }
    return out;
  }

  /* ---------------- rule tables ---------------- */
  var AI_WORDS = [
    /\bAI\b/g, /\bA\.I\./g, /\bIA\b/g,
    /artificial intelligence/gi, /inteligencia artificial/gi,
    /\b(ChatGPT|GPT-?\d|OpenAI|Gemini|Claude|Midjourney|Groq|Pollinations|Stable Diffusion)\b/g,
    /\b(AI|machine)[- ]generated\b/gi, /generad[oa]s? por (IA|computadora)/gi
  ];

  /* invented-claim patterns: each needs the business to have said it (opts.facts) */
  var CLAIMS = [
    { re: /licen[sc]ed\s*(and|&|\+)\s*insured|fully insured|bonded\s*(and|&)\s*insured/gi, what: "licensed and insured" },
    { re: /licencia(do|dos)?\s*y\s*(seguro|asegurados?)|asegurados?\s*y\s*licenciados?/gi, what: "licensed and insured (Spanish)" },
    { re: /\b(certified|certificad[oa]s?|accredited|acreditad[oa]s?)\b/gi, what: "certified" },
    { re: /\b(award[- ]winning|awards?|premiad[oa]s?|premios?)\b/gi, what: "awards" },
    { re: /#\s?1\b|\bnumber one\b|\bn[uú]mero uno\b|\bbest in (town|miami|florida|the city|broward|houston)\b|\bthe best\b/gi, what: "number one / the best" },
    { re: /\b\d{1,3}\+?\s*(years?|a[nñ]os)\b(?!\s*old)/gi, what: "years in business" },
    /* Run 11 (Dec 19, 2026): a founding year states years in business
       without the word "years" — "since 2015", "desde 2015", "est. 2009",
       "founded in 2010". This table had no such shape and neither did
       the neutralizer, so a real claim shipped on a ready card (run 11
       prompt 6, landscaping). The year is pinned to 19xx/20xx so a bare
       number or a future date never trips it. */
    { re: /\b(?:since|desde)\s+(?:19|20)\d{2}\b|\b(?:est\.?|founded\s+in|fundad[oa]s?\s+en)\s+(?:19|20)\d{2}\b/gi, what: "years in business (since year)" },
    /* Run 20 (Dec 19, 2026): the numberless duration shapes — run 19
       prompt 4 shipped "Decades of tradition in every cut" on a ready
       card because every years pattern above needs a digit or a
       year. A duration word (decades / years / generations, décadas /
       años / generaciones) tied by of/de to a craft-or-trust noun
       (tradition, experience, service, craftsmanship, quality,
       trust, excellence, expertise, history and their Spanish
       twins) states the same years-in-business claim with no number
       to catch. The noun set is what keeps it precise: "years of
       tradition" fires, a bare "years of" anything else does not,
       and ordinary copy with no duration word never fires. The
       facts exemption above covers a phrase Seba supplied, exactly
       as for every other family. The neutralizer carries the same
       shapes. */
    { re: /\b(?:decades?|years?|generations?)\s+of\s+(?:tradition|experience|service|craftsmanship|craft|quality|trust|excellence|expertise|history)\b|\b(?:d[eé]cadas?|a[nñ]os|generaciones)\s+de\s+(?:tradici[oó]n|experiencia|servicio|oficio|calidad|confianza|trayectoria|historia|excelencia)\b/gi, what: "years in business (decades)" },
    /* Run 22 (Dec 20, 2026): the handed-down / tradition prose
       family — run 21 prompt 3 shipped "Recetas tradicionales
       pasadas de mano en mano" and "Comunidad, sabor y tradición
       en cada bocado" on a ready card: a heritage claim with no
       duration word and no year for the families above to catch.
       The shapes are exact prose phrases (passed/handed down,
       recipes passed, de mano en mano, recetas tradicionales,
       tradición used as a quality word). Service names are
       protected in the scan below: a text part that is exactly a
       service name from the services section is a name, not
       prose, and is never scanned for claims — "Traditional
       Pastelitos" contains none of these phrases in any case. */
    { re: /\b(?:passed|handed)\s+down\b|\brecipes?\s+(?:passed|handed)\b/gi, what: "handed-down recipes" },
    { re: /\bde\s+mano\s+en\s+mano\b|\brecetas\s+tradicionales\b|\btradici[oó]n\s+en\s+cada\b|\b(?:sabor|calidad)\s+y\s+tradici[oó]n\b/gi, what: "handed-down recipes (Spanish)" },
    /* Run 23 (Dec 20, 2026): the grandmother shapes — run 22 site
       3's slider headings "Receta de la Abuela" and "El Toque de la
       Abuela" shipped on a ready card. "De la abuela" and
       "grandma's / grandmother's recipe or touch" state the same
       handed-down heritage claim with a person attached; nobody
       gave it to us. The Spanish entry is the bare tail "de la
       abuela", which covers the recipe and touch shapes and any
       other noun it rides on. The exact-name protection in the
       scan below covers a service actually named with one of
       these phrases, exactly as for every family. The neutralizer
       carries the same shapes. */
    { re: /\bde\s+la\s+abuela\b/gi, what: "grandmother's recipe (Spanish)" },
    { re: /\bgrandm(?:a|other)['’]s\s+(?:recipes?|touch)\b/gi, what: "grandmother's recipe" },
    /* Run 24 (Dec 20, 2026): the family-recipes heritage shapes —
       run 23 site 5's story caption "Family recipes shared
       generations" shipped on a ready card. Recipes the family
       has shared / passed / handed across generations state the
       handed-down claim with no person attached and no "passed
       down" for the family above to catch; the brain's own
       wording dropped the "for", so the generations tail may
       follow the verb directly. The ES twins pair recetas
       familiares (or recetas) with compartidas / pasadas /
       heredadas and a generaciones tail, plus the de generación
       en generación form. A bare "family recipes" with no sharing
       verb and no generations tail is not this claim and does
       not fire. The neutralizer carries the same shapes.
       Run 29 (Dec 20, 2026): the second alternative's preposition
       is optional now — run 29 site 5 shipped "Hand-crafted
       recipes shared generations" on a ready card, the verb and
       the generations tail with the "for" dropped, and this
       entry's second shape required the preposition the first
       shape had already learned to live without. The Run 29
       fragment entry below covers the looser remains. */
    { re: /\bfamily\s+recipes?,?\s+(?:shared|passed|handed)(?:\s+down)?(?:\s+(?:for|through|over))?\s+generations?\b|\brecipes?,?\s+(?:shared|passed|handed)(?:\s+down)?(?:\s+(?:for|through|over))?\s+generations?\b/gi, what: "family recipes handed down" },
    { re: /\brecetas\s+familiares\s+(?:compartidas|pasadas|heredadas)\s+(?:por|durante)\s+generaciones\b|\brecetas\s+(?:compartidas|pasadas|heredadas)\s+(?:por|durante)\s+generaciones\b|\brecetas\s+(?:familiares\s+)?de\s+generaci[oó]n\s+en\s+generaci[oó]n\b/gi, what: "family recipes handed down (Spanish)" },
    /* Run 25 (Dec 20, 2026): the heritage-adjective shapes —
       run 25 site 5 shipped "Flaky warm pastelitos baked
       throughout the morning from traditional family recipes"
       on a ready card. The family above needs a sharing verb
       and a generations tail; "traditional family recipes" (and
       "old family recipes" — same claim class: age plus family
       as the recipe's credential) states the same heritage with
       neither. The Spanish twins cover both adjective orders
       and the singular. A bare "family recipes" with no heritage
       adjective is not this claim and does not fire, exactly as
       run 24 held, and the exact-name protection in the scan
       below covers a service actually named with one of these
       phrases. The neutralizer carries the same shapes. */
    { re: /\b(?:traditional|old)\s+family\s+recipes?\b/gi, what: "traditional family recipes" },
    { re: /\brecetas\s+(?:familiares\s+tradicionales|tradicionales\s+familiares)\b|\breceta\s+familiar\s+tradicional\b/gi, what: "traditional family recipes (Spanish)" },
    /* Run 28 claims:start */
    /* Run 28 (Dec 20, 2026): the classes that shipped on run 28's
       retry sites after attempt 1 was blocked for other claims.
       Site 5: "Grandmother's secret homemade recipes" (the run-23
       grandmother entry needs the noun right after the possessive;
       "secret" steps in between), "Family Recipes — Secret family
       traditions baked into every product" (traditions as the
       heritage itself, no recipe noun needed), "Traditional Cuban
       recipes" (traditional + a cuisine word + recipes — the
       run-25 entry needs "family" in the phrase), and "From Our
       Family's Kitchen to Yours" (the family's kitchen as the
       credential). Site 3: the casera class again — "Pizza casera
       hecha con todo el cariño", "salsa de tomate hecha en casa",
       "auténtico sabor casero": homemade stated as a food fact
       nobody gave us, in the adjective (casero/casera), the
       phrase (hecho/hecha en casa) and the English word. The
       neutralizer carries the same shapes and lands them on
       fresh/fresca, so its own older landings (homemade recipes,
       recetas caseras) are swept in the same pass and never reach
       this table. Proven-safe text stays untouched: a legitimate
       "Family" business name contains none of these shapes,
       "made fresh daily" alone fires nothing here, and the facts
       exemption above covers anything Seba supplied. */
    { re: /\bgrandm(?:a|other)['’]s\s+(?:(?:secret|homemade|family|traditional|famous)\s+){0,2}(?:recipes?|touch|cooking)\b/gi, what: "grandmother's recipe (secret)" },
    { re: /\bfamily\s+traditions?\b|\btradiciones\s+familiares\b/gi, what: "family traditions" },
    { re: /\btraditional\s+(?:[a-záéíóúñü-]+\s+)?(?:recipes?|cuisine|cooking|dishes?)\b/gi, what: "traditional recipes" },
    { re: /\bfrom\s+our\s+family['’]s\s+kitchen\b|\bour\s+family['’]s\s+kitchen\b|\bcocina\s+de\s+nuestra\s+familia\b|\bde\s+nuestra\s+cocina\s+familiar\b/gi, what: "family kitchen heritage" },
    { re: /\bhomemade\b|\bcaser[oa]s?\b|\bhech[oa]s?\s+en\s+casa\b/gi, what: "homemade (casera)" },
    /* Run 28 claims:end */
    /* Run 29 claims:start */
    /* Run 29 (Dec 20, 2026): three classes from run 29.
       (a) The fragment: site 5 shipped "Hand-crafted recipes
       shared generations" on a READY card — the neutralizer
       clipped the family-recipes claim and left a claim-shaped
       fragment standing. Recipes and generations in one line
       is the claim, whatever verbs or prepositions survived:
       the first entry pairs them within a line in either
       order, plus the bare remains ("shared generations",
       "for generations"). The run-24 entry above also takes
       the dropped preposition now (see its note).
       (b) Site 3's draft prose: a traditional PROCESS
       ("Nuestro proceso tradicional"), a vague duration
       ("desde hace mucho tiempo"), an invented process time
       ("fermentación lenta de 48 horas" — a process word tied
       to a number of hours/days), an imported-origin claim
       ("tomates San Marzano importados desde Nápoles" — the
       import phrase, and the named protected-origin product
       itself), and the superlative "La mejor pizza".
       (c) The superlative/guarantee class the table never
       carried: "Coral Gables Favorite" (a place's name wearing
       Favorite as a title), "the town's favorite" shapes and
       their ES twins, "la/el mejor", "most <quality>", "Shine
       Guaranteed" and "ensure 100% satisfaction", "locally
       sourced". The result+guaranteed shapes supersede run 9's
       narrowing on purpose: run 9 let "satisfaction
       guaranteed" stand as generic marketing, and run 29
       shipped exactly that family on ready cards — a result
       noun wearing "guaranteed" is a promise the business
       either made or did not, like every other entry here.
       A business NAME carrying a superlative word stays: the
       facts exemption keeps any phrase Seba supplied (his
       prompt names the business), and the exact-service-name
       protection covers service names, as for every family.
       The neutralizer carries the same shapes. */
    { re: /\brecipes?\b[^.\n]{0,40}?\bgenerations?\b|\bgenerations?\b[^.\n]{0,40}?\brecipes?\b|\brecetas\b[^.\n]{0,40}?\bgeneraciones\b|\bshared\s+(?:down\s+)?(?:for\s+)?generations?\b|\bhanded\s+down\s+(?:for\s+)?generations?\b|\bfor\s+generations\b/gi, what: "recipes and generations (fragment)" },
    { re: /\bproceso\s+tradicional\b|\btraditional\s+(?:process|method|technique)\b|\bm[eé]todo\s+tradicional\b|\bmanera\s+tradicional\b/gi, what: "traditional process" },
    { re: /\bdesde\s+hace\s+(?:mucho\s+tiempo|muchos\s+a[nñ]os|a[nñ]os)\b/gi, what: "in business a long time (desde hace)" },
    { re: /\b(?:fermentaci[oó]n|fermentation|marinad\w*|curad\w*|reposo|maduraci[oó]n|a[nñ]ejad\w*|slow[-\s]ferment\w*|proofing|resting)\b[^.\n]{0,40}?\b\d{1,3}\s*(?:horas?|hours?|d[ií]as?|days?|minutos?|minutes?)\b|\b\d{1,3}\s*(?:horas?|hours?)\s+de\s+(?:fermentaci[oó]n|reposo|marinad\w*|curado)\b/gi, what: "invented process time" },
    { re: /\bimportad[oa]s?\s+(?:desde|de)\b|\bimported\s+from\b|\bsan\s+marzano\b/gi, what: "imported origin claim" },
    { re: /\b(?:la|el)\s+mejor\b|\b(?:los|las)\s+mejores\b|\bmost\s+(?:beautiful|trusted|reliable|popular|recommended|loved|respected)\b|\b(?:la|el|los|las)\s+m[aá]s\s+(?:bonit\w+|popular\w*|confiad\w*|querid\w*|recomendad\w*|famos\w*)\b/gi, what: "superlative (la mejor / most)" },
    { re: /\b[A-Z][a-záéíóúñü]+(?:\s+[A-Z][a-záéíóúñü]+)+\s+Favorites?\b/g, what: "favorite (place name title)" },
    { re: /\b(?:town|city|area|neighborhood|community|locals?|customers?|clients?|residents?)['’]?s\s+favorites?\b|\bfavorit[oa]\s+de\s+(?:la\s+|el\s+)?(?:ciudad|zona|comunidad|vecindario|barrio)\b/gi, what: "favorite superlative" },
    { re: /\b100\s*%\s*(?:satisfaction|satisfied)\b|\b(?:shine|satisfaction|quality|happiness|results?)\s+guaranteed\b|\bguaranteed\s+(?:shine|satisfaction|results?)\b|\b(?:brillo|satisfacci[oó]n|resultados?|calidad)\s+garantizad[oa]s?\b/gi, what: "a guarantee or warranty" },
    { re: /\blocally\s+sourced\b|\bsourced\s+locally\b|\bde\s+origen\s+local\b|\bingredientes\s+locales\b/gi, what: "locally sourced" },
    /* Run 29 claims:end */
    /* Run 30 claims:start */
    /* Run 30 (Dec 20, 2026): the cousins run 30 shipped past
       the run-29 table.
       (a) "a satisfaction guarantee" (site 2): the guarantee
       as a NOUN PHRASE — a determiner, at most one modifier,
       and the word guarantee (or garantía de satisfacción /
       una garantía). Run 9's narrowing stands for the bare
       word in running prose; a determiner wearing the noun
       is a concrete promise, and this entry supersedes the
       narrowing for exactly that shape.
       (b) Favorite as a popularity title in body copy (site
       2's "We are a favorite beard trims in South Florida",
       site 6's ES twin "la favorita Pizza en la Calle Ocho"):
       an article plus favorite/favorito directly wearing a
       noun. The article-plus-favorite shapes that are NOT
       titles stay safe: "a favorite in the neighborhood" (a
       preposition follows, not a noun) fires nothing, the
       town's-favorite and place-name-title entries above
       keep their shapes, and a business NAME carrying
       Favorite is protected the same way every name is —
       through the facts exemption and the service-name
       protection. One honest find rides with this entry:
       run 30's ES instance was very likely MANUFACTURED BY
       OUR OWN NEUTRALIZER, whose la-mejor / the-best landings
       produced la favorita / a favorite; those landings are
       changed in this round (see index.html), because once
       this entry exists the old landings are claim-shaped
       and the pipeline would eat its own output.
       (c) "Masa hecha a mano" (site 3): handmade as its own
       class, EN and ES — hecha/hecho a mano, handmade,
       hand-made, hand-crafted.
       (d) "Horneado en horno tradicional de leña" (site 3):
       tradicional/traditional attached to a tool, object or
       process — the class widens past the food nouns the
       run-25/28/29 entries name (recipes, process, method)
       to the oven and its kin, EN and ES. "The traditional
       way" stays safe on purpose: "way" is not an object,
       and the run-22/23 safe text pins it.
       (e) "We sculpt your beard to perfection" (site 2):
       to perfection / a la perfección as a results claim.
       A business's OWN given text using the phrase ("cooked
       to perfection", supplied by Seba in the chat) stays
       through the facts exemption, like every entry here;
       the fill inventing it is what blocks.
       The neutralizer carries every one of these shapes. */
    { re: /\b(?:a|an|our|the)\s+(?:\w+\s+)?guarantee\b|\bsatisfaction\s+guarantee\b|\bgarant[ií]a\s+de\s+satisfacci[oó]n\b|\buna\s+garant[ií]a\b/gi, what: "a satisfaction guarantee" },
    { re: /\b(?:a|an|the)\s+favorites?\s+(?!(?:in|of|among|for|with|on|at)\b)|\b(?:la|el|los|las)\s+favorit[oa]s?\s+(?!(?:de|del|en)\b)/gi, what: "favorite (popularity title)" },
    { re: /\bhech[oa]s?\s+a\s+mano\b|\bhand[-\s]?made\b|\bhand[-\s]?crafted\b/gi, what: "handmade (hecha a mano)" },
    { re: /\b(?:horno|cocina|proceso|m[eé]todo|manera|estilo|recetas?|masa|pan|t[eé]cnica|oficio|arte|elaboraci[oó]n|horneado)\s+tradicional(?:es)?\b|\btraditional\s+(?:[\w-]+\s+)?(?:oven|bread|dough|craft)\b/gi, what: "traditional (object or process)" },
    { re: /\bto\s+perfection\b|\ba\s+la\s+perfecci[oó]n\b|\bhasta\s+la\s+perfecci[oó]n\b/gi, what: "to perfection (results claim)" },
    /* Run 30 claims:end */
    /* Run 32 claims:start */
    /* Run 32 (Dec 20, 2026): the cousins run 32 shipped past
       the run-30 table — every shape below is a run-32 verbatim.
       (a) The secret recipe (site 3's "salsa especial secreta"):
       secret sauce/recipe/ingredient, salsa … secreta, receta
       secreta. A secret formula is a claim about the product
       nobody supplied.
       (b) The guarantee as a VERB (site 3's "para garantizar
       calidad y sabor"): garantizar and its conjugations, "we
       guarantee", "to guarantee". The noun-phrase entries above
       never saw the verb form.
       (c) Artesanal / artisanal (site 3's "Masa artesanal"):
       the handcrafted-grade adjective itself. "Artesano", the
       person, is a job title and stays out on purpose.
       (d) Traditional wearing a NATIONALITY or a food noun
       (site 3's "Pizza tradicional italiana", site 5's kin,
       site 4's "Traditional straight razor shave"): the
       run-25–30 entries tied traditional to recipes, process
       and objects; the nationality pairing and the razor/shave
       pairing slipped through. A bare "traditional" with none
       of these partners still does not fire here, and a
       business's own given name keeps the facts exemption.
       (e) Family recipes wearing a heritage tail (site 5's
       "Family recipes brought to life with love"): the BARE
       phrase stays safe, exactly as rounds 24–31 pinned — what
       fires is the phrase plus a love/heritage tail in the same
       breath, and the mangled ES order "familiar recetas"
       (site 3's "Inspiración familiar recetas frescas").
       (f) Generations of techniques (site 5's "Mastering
       generations of pastry techniques"): run 20's duration
       entry ties the duration word to tradition/experience
       nouns; techniques/técnicas is the same claim wearing a
       craft noun.
       (g) Local farms (site 5's "the finest ingredients from
       local farms"): the locally-sourced family at the farm
       gate — granjas locales, local farm(s). "Local" alone,
       the business's own city, stays safe.
       (h) Finest and top-notch (site 4's "MIAMI'S FINEST CUT",
       site 8's "Top-Notch House Cleaning"): superlative grades
       the best/#1 entries never named.
       (i) Satisfaction as a promise (site 1's "re-clean if
       needed for your satisfaction"): "for your satisfaction"
       and "para su satisfacción" — deliberately narrower than
       the bare words, because the neutralizer's own 100%-
       satisfaction landing ("ensure your satisfaction") is
       pinned safe in round 23 and must not become claim-shaped.
       (j) Authentic / auténtico (site 3's "Sabores auténticos",
       site 5's "Authentic Cakes and Pastelitos"): a genuineness
       grade nobody supplied.
       The neutralizer carries every one of these shapes. */
    { re: /\bsecret\s+(?:sauce|recipe|recipes|ingredient|ingredients|blend|formula)\b|\bsalsa\s+(?:\w+\s+)?secreta\b|\breceta\s+secreta\b/gi, what: "a secret recipe or sauce" },
    { re: /\bgarantizar\b|\bgarantizamos\b|\bgarantizo\b|\bgarantizan\b|\b(?:we|i)\s+guarantee\b|\bto\s+guarantee\b/gi, what: "guarantee as a verb (garantizar)" },
    { re: /\bartesanal(?:es)?\b|\bartisanal\b/gi, what: "artesanal / artisanal" },
    { re: /\btradicional\s+(?:italiana|mexicana|cubana|americana|española|venezolana|colombiana|peruana|argentina|china|japonesa|francesa|alemana|griega|india|tailandesa|coreana|brasileña|dominicana|puertorriqueña)\b|\btraditional\s+(?:italian|mexican|cuban|american|spanish|venezuelan|colombian|peruvian|argentine|chinese|japanese|french|german|greek|indian|thai|korean|brazilian|dominican)\b|\b(?:pizza|comida)\s+tradicional(?:es)?\b|\btraditional\s+(?:[\w-]+\s+)?(?:razor|shave)\b/gi, what: "traditional + nationality or food (pizza tradicional italiana)" },
    { re: /\bfamily\s+recipes?\s+(?:brought\s+to\s+life(?:\s+with\s+love)?|made\s+with\s+love|with\s+love)\b|\bfamiliar(?:es)?\s+recetas\b/gi, what: "family recipes with a heritage tail" },
    { re: /\b(?:decades?|years?|generations?)\s+of\s+(?:[\w-]+\s+)?techniques?\b|\b(?:décadas?|años|generaciones)\s+de\s+(?:[\wáéíóúñü-]+\s+)?técnicas?\b/gi, what: "generations of techniques" },
    { re: /\blocal\s+farms?\b|\bgranjas\s+locales\b/gi, what: "local farms (locally sourced)" },
    { re: /\bfinest\b|\btop[-\s]notch\b/gi, what: "finest / top-notch" },
    { re: /\bfor\s+your\s+satisfaction\b|\bpara\s+su\s+satisfacci[oó]n\b/gi, what: "satisfaction as a promise (for your satisfaction)" },
    { re: /\baut[eé]ntic[oa]s?\b|\bauthentic\b/gi, what: "authentic / auténtico" },
    /* Run 32 claims:end */
    /* Run 34 claims:start */
    /* Run 34 (Dec 20, 2026): the cousins run 34 shipped past
       the run-32 table — every shape below is a run-34 verbatim
       or its immediate family.
       (a) The authenticity NOUN (site 3's "AUTENTICIDAD
       CUBANA"): run 32 covered the adjective (auténtico,
       authentic); the noun forms slipped through.
       (b) Invented process times and rituals (site 3's
       "Amasamos con amor desde las 4 de la mañana. Nuestras
       masas descansan durante 24 horas para un sabor
       inigualable."): a workday starting at a stated hour, a
       dough resting a stated number of hours, an
       incomparable-grade flavor. Process color is fine;
       invented specifics are claims.
       (c) Premier and master (site 4's "Miami's Premier
       Barbering", "master barber"): rank titles nobody
       conferred. Master must carry its trade noun — the bare
       word in prose is not this shape.
       (d) Tradition standing alone (site 5's "The Miami
       tradition."): the determiner shapes, EN and ES. Run 32
       tied traditional to partners; the bare noun as a
       heritage claim slipped through.
       (e) Hand-made as a daily process (site 5's "baked by
       hand daily"): run 30 covered handmade as an adjective
       on objects; the process forms are the same claim in an
       apron.
       (f) Premium as a grade (site 6's "Premium Grounds Care"
       tagline, site 7's "Productos de alta calidad" and
       "estilo perfecto"): premium, de alta calidad,
       high-quality, perfect riding a style/finish/result. A
       service NAME carrying the word keeps the name
       exemption, like every entry here.
       (g) The perfect result (site 8's "We leave it
       perfect."): a finished-state promise.
       (h) Ensure satisfaction (site 2's "We ensure your
       satisfaction before handing over your car.", site 6's
       "We check your work to ensure satisfaction.") —
       RECLASSIFIED as a result guarantee. Rounds 23-32 kept
       "ensure your satisfaction" safe on purpose: it was the
       neutralizer's own landing for the 100% shape, and the
       checker was never to eat the pipeline's output. Run 34
       shipped the phrase twice on ready cards, written as a
       promise to the customer — and a promise is a guarantee
       whichever side of the pipeline wrote it. The
       neutralizer's landing for the whole family is now a
       plain review step with no satisfaction word in it (see
       index.html), so the pipeline still cannot eat itself.
       The neutralizer carries every one of these shapes.
       Run 35 (Dec 21, 2026): the family widens past
       "satisfaction". Run 35 shipped two more ensure-promises
       on ready cards — site 5's "to ensure maximum flavor"
       and site 8's "We ensure every corner is spotless." —
       because the entry (and the neutralizer's landing)
       only knew ensure + satisfaction: an ensured RESULT is
       the guarantee, whatever noun carries it. The entry
       now also catches ensure/ensuring followed within
       three words by a promised outcome (maximum, spotless,
       flawless, impeccable, perfect/perfection), and the
       neutralizer lands those shapes too (see index.html).
       Process uses with no outcome word ("ensure the gate
       is closed") are untouched, as before. */
    { re: /\bautenticidad\b|\bauthenticity\b/gi, what: "autenticidad / authenticity" },
    { re: /\bdesde las \d+ de la ma[ñn]ana\b|\bfrom \d+(?::\d+)?\s*(?:a\.?m\.?|in the morning)\b|\bdescansan(?:\s+\w+){0,3}?\s+durante\s+\d+\s*horas\b|\brests?\s+for\s+\d+\s*hours?\b|\binigualable\b|\bunmatched flavo[u]?r\b/gi, what: "an invented process time or ritual (desde las 4 de la mañana, masas descansan durante 24 horas)" },
    { re: /\bpremier\b|\bmaster\s+(?:barbers?|bakers?|chefs?|stylists?|detailers?|technicians?)\b|\bmaestro\s+(?:barbero|panadero|cocinero)s?\b/gi, what: "premier / master (a rank title)" },
    { re: /\bthe\s+(?:\w+\s+)?tradition\b|\buna\s+tradici[óo]n\b|\bla\s+tradici[óo]n\b|\btradici[óo]n\s+(?:de|del)\b/gi, what: "tradition as a claim (the Miami tradition)" },
    { re: /\bbaked\s+by\s+hand\b|\bby\s+hand\s+daily\b|\bhorneado\s+a\s+mano\b|\bhecho\s+a\s+mano\s+(?:a\s+diario|todos\s+los\s+d[ií]as)\b/gi, what: "hand-made as a daily process (baked by hand daily)" },
    { re: /\bpremium\b|\bde\s+alta\s+calidad\b|\bhigh[- ]quality\b|\bestilo\s+perfecto\b|\bperfect\s+(?:style|finish|results?)\b/gi, what: "premium as a grade (premium, de alta calidad)" },
    { re: /\bwe\s+leave\s+it\s+perfect\b|\bqueda\s+perfect[oa]\b|\bdejamos\s+(?:todo\s+)?perfect[oa]\b/gi, what: "a perfect-result promise (we leave it perfect)" },
    { re: /\bensure[sd]?\s+(?:100\s*%\s*)?(?:your\s+|our\s+|complete\s+|total\s+)?satisfaction\b|\bensuring\s+satisfaction\b|\bsatisfaction\s+ensured\b|\baseguramos\s+(?:tu|su|la)\s+satisfacci[óo]n\b|\bsatisfacci[óo]n\s+asegurada\b|\bensure[sd]?\s+(?:\w+\s+){0,3}?(?:maximum|spotless|flawless|impeccable|perfect(?:ion)?)\b|\bensuring\s+(?:\w+\s+){0,3}?(?:maximum|spotless|flawless|impeccable|perfect(?:ion)?)\b/gi, what: "ensure satisfaction (a result guarantee)" },
    /* Run 34 claims:end */
    { re: /\b\d[\d,.]*\+?\s*(happy\s+|satisfied\s+)?(customers|clients|jobs|homes|projects|families|reviews|clientes|trabajos|proyectos|familias|hogares|rese[nñ]as)\b/gi, what: "customer or job counts" },
    { re: /\b(within|inside|in under|under)\s+\d+\s*(hours?|days?|minutes?)\b|\ben\s+(menos\s+de\s+)?\d+\s*(horas|d[ií]as|minutos)\b|\b\d+\s*-?\s*(hour|day)\s+(turnaround|response)\b/gi, what: "a time promise" },
    { re: /\bsame[- ]day\b|\bmismo d[ií]a\b|\b24\/7\b/gi, what: "same day or 24/7" },
    /* Run 9 (Dec 19, 2026): narrowed to specific promise structures.
       The old pattern matched the bare words guarantee/guaranteed/
       warranty, so ordinary service copy ("Satisfaction guaranteed or
       we re-clean for free") blocked clean builds (run 9 prompts 1
       and 8). A generic satisfaction line is marketing wording, not a
       factual claim; a money-back guarantee, a lifetime or N-year
       warranty, a 100% guarantee and guaranteed results are concrete
       promises a business either made or did not — those still block. */
    { re: /\bmoney[- ]back guarantee\b|\b100\s*%\s*guarantee\w*\b|\bguaranteed results?\b|\blifetime warrant\w*\b|\b\d+\s*[- ]year warrant\w*\b|\bgarant[ií]a de por vida\b|\bgarant[ií]a de devoluci[oó]n\b|\bresultados garantizados\b/gi, what: "a guarantee or warranty" },
    { re: /\b(5|five)[- ]star\b|\bcinco estrellas\b|★{3,}|\b\d(\.\d)?\s*(stars|estrellas)\b|\brated\s+\d/gi, what: "star ratings" },
    { re: /\btestimonials?\b|\bwhat (our )?(customers|clients|neighbors) say\b|\blo que dicen\b|\btestimonios?\b/gi, what: "reviews or testimonials" },
    /* Run 9 (Dec 19, 2026): narrowed to certification-grade claims.
       The old pattern matched generic product descriptors (eco-friendly,
       non-toxic, pet-safe), which are ordinary service wording — run 9
       prompt 8's "Trusted, eco-friendly cleaning services" blocked a
       clean build. A certified/100% organic claim is a checkable fact
       a business either holds or does not; that still blocks. */
    { re: /\b(?:100\s*%\s*organic|certified\s+organic|org[aá]nico\s+certificado|usda\s+organic)\b/gi, what: "safety or eco claims" },
    /* R29-BEGIN claims36 */
    /* Run 36 (Dec 21, 2026): the claims that shipped on ready and
       not-ready cards after round 28 — a spotless result stated
       without "ensure", hand work stated without "handmade",
       expert titles, a reply-time promise with no number in it,
       grandmother without the article, a sourdough starter, a
       perfect result tied to a trade noun, magic, and the plain
       eco-friendly descriptor. The scan's facts exemption and
       service-name protection still govern every entry, exactly
       as for the families above. */
    { re: /\bspotless\b|\bimpecables?\b/gi, what: "a spotless result (spotless, impecable)" },
    { re: /\bby\s+hand\b|\ba\s+mano\b/gi, what: "made by hand (by hand, a mano)" },
    { re: /\bexperts?\b|\bexpertos?\b/gi, what: "expert titles (experts, expertos)" },
    { re: /\b(?:reply|replies|respond|responds|get\s+back)\b[^.]{0,40}?\bwithin\s+(?:\d+\s+)?(?:hours?|hrs?|minutes?|mins?)\b|\b(?:respond\w+|contest\w+)\b[^.]{0,40}?\ben\s+(?:pocas\s+)?(?:horas|minutos)\b/gi, what: "a reply-time promise (reply within hours)" },
    { re: /\bde\s+abuela\b/gi, what: "grandmother's (de abuela)" },
    { re: /\bmasa\s+madre\b|\bsourdough\b/gi, what: "a sourdough starter (masa madre, sourdough)" },
    { re: /\b(?:corteza|masa|sabor|acabado|resultado)\s+perfect[oa]s?\b|\bperfect\s+(?:fade|finish|shine|crust|results?)\b/gi, what: "a perfect result (corteza perfecta, perfect fade)" },
    { re: /\bmagia\b|\bmagic\b/gi, what: "magic (magia, magic)" },
    { re: /\beco[-\s]?friendly\b|\becol[óo]gic[oa]s?\b/gi, what: "eco-friendly (eco-friendly, ecológico)" }
    /* R29-END claims36 */
  ];

  var SAMPLE_LABEL = /sample design|example design|demo design|fictional (demo|company|business)|dise[nñ]o de (muestra|ejemplo)|empresa ficticia|negocio ficticio/i;
  var PLACEHOLDERS_CS = /\bTODO\b|\bTBD\b|\bFIXME\b/g;
  var PLACEHOLDERS = /lorem ipsum|\[(your|business|company|phone|name|address)[^\]]*\]|\{\{[^}]+\}\}|your business name|example\.com|placeholder\.com|via\.placeholder|picsum\.photos|dummyimage|placehold\.co/gi;
  var THIRD_PARTY_IMG = /(fbcdn\.net|cdninstagram\.com|scontent[.-]|googleusercontent\.com|ggpht\.com|yelpcdn\.com|s3-media\d?\.fl\.yelpcdn|pinimg\.com|gettyimages|istockphoto|shutterstock|alamy|dreamstime|123rf|depositphotos|nextdoor|houzz|angi\.com|thumbtack)/i;
  var GENERATED_IMG = /(image\.pollinations\.ai|pollinations\.ai\/p|oaidalleapiprodscus|replicate\.delivery|stablediffusionweb|lexica\.art)/i;

  var GENERIC_FONTS = ["serif", "sans-serif", "monospace", "cursive", "fantasy", "system-ui", "ui-serif", "ui-sans-serif", "ui-monospace", "ui-rounded", "-apple-system", "blinkmacsystemfont", "emoji", "math", "inherit", "initial", "unset", "revert", "var"];
  var SYSTEM_FONTS = ["arial", "helvetica", "helvetica neue", "georgia", "times", "times new roman", "verdana", "tahoma", "trebuchet ms", "segoe ui", "courier", "courier new", "apple color emoji", "segoe ui emoji", "noto color emoji", "sf pro", "sf pro display", "sf pro text"];

  /* ---------------- static layer ---------------- */
  function staticCheck(html, opts) {
    var issues = [];
    var tp = textParts(html);
    var facts = String(opts.facts || "").toLowerCase();
    function add(level, id, en, es, fix, examples) {
      issues.push({ level: level, id: id, en: en, es: es, fix: fix, examples: uniq((examples || []).map(function (e) { return clip(e, 90); })).slice(0, 20) });
    }

    /* mode */
    var isDemo = SAMPLE_LABEL.test(tp.visible) || SAMPLE_LABEL.test(tp.scripts.join(" "));
    var mode = opts.mode && opts.mode !== "auto" ? opts.mode : (isDemo ? "demo" : "client");

    /* 1. the word AI */
    var aiHits = [];
    AI_WORDS.forEach(function (re) { aiHits = aiHits.concat(findAll(new RegExp(re.source, re.flags.indexOf("g") < 0 ? re.flags + "g" : re.flags), tp.all)); });
    if (aiHits.length) add(BLOCK, "ai-word",
      "The site mentions AI or an AI tool.",
      "El sitio menciona IA o una herramienta de IA.",
      "Remove every mention of AI, artificial intelligence, IA, or any AI tool or model name from all text, alt text, titles and meta tags, in both languages.",
      aiHits.map(function (h) { return h.ctx; }));

    /* 2. invented claims.
       Run 9 (Dec 19, 2026): scan each text part on its own, never the
       joined stream — the same fix rule 4 got in run 8. On tp.all the
       join glued the tail of one attribute value to the head of the
       next, manufacturing claims that exist in NO language version of
       the site: data-en="Licensed and" followed by data-es="insured
       pros" read as "licensed and insured", and title="Fully" followed
       by aria-label="insured team" read as "fully insured" (proven
       against this checker with both attributes claim-free alone).
       A real claim lives inside ONE string: body copy is a single
       part (visible text already glues sibling elements the way the
       rendered page reads), and a real attribute or script claim sits
       inside its own value. Per-part scanning keeps every one of
       those and kills only the cross-string phantoms. */
    var claimHits = [], claimSeen = {};
    var claimParts = [tp.visible].concat(tp.attrs, tp.scripts);
    /* Run 22 (Dec 20, 2026): service names are names, not prose.
       A text part that is exactly one of the services section's
       name variants (either language) is skipped by the claim scan:
       a business may name a service with words that would be a
       claim in a sentence, and the name stays untouched either
       way. The visible-text stream is one joined part and can
       never equal a single name, so prose claims in body copy are
       scanned exactly as before. */
    var protectedNames = {};
    (function () {
      var secAt = html.indexOf('id="services"');
      if (secAt < 0) return;
      var secEnd = html.indexOf("<section", secAt + 10);
      var sec = html.slice(secAt, secEnd < 0 ? undefined : secEnd);
      /* Run 35 (Dec 21, 2026): only the NAME slots are
         protected. Round 22 collected every data pair in
         the section — the kicker, the heading, the price
         chips and the service TEXTS — so any prose standing
         inside the services section was silently exempt
         from the claims, doubled-word and mid-phrase scans:
         run 35 site 7's stutter sat in a service text, in
         the one section whose texts could not be scanned.
         A name renders in the name slot in every skeleton
         (span.nm on showcase and ledger, h3 on poster);
         texts render in other slots and are prose again. */
      var re = /<([a-z0-9]+)([^>]*)data-en="([^"]*)"\s+data-es="([^"]*)"/g, mm;
      while ((mm = re.exec(sec))) {
        var isName = mm[1] === "h3" || /(^|\s)nm(\s|$)/.test((/class="([^"]*)"/.exec(mm[2]) || [])[1] || "");
        if (!isName) continue;
        protectedNames[norm(decodeEntities(mm[3])).toLowerCase()] = 1;
        protectedNames[norm(decodeEntities(mm[4])).toLowerCase()] = 1;
      }
    })();
    CLAIMS.forEach(function (c) {
      claimParts.forEach(function (part) {
        if (protectedNames[norm(part).toLowerCase()]) return; /* a service name, not prose */
        findAll(c.re, part).forEach(function (h) {
          var hit = h.hit.toLowerCase().replace(/\s+/g, " ");
          if (claimSeen[c.what + "|" + hit]) return;
          if (/\b(no|not|never|sin|nunca|ning[uú]n)\b[^.]{0,30}$/i.test(h.ctx.slice(0, h.ctx.toLowerCase().indexOf(hit) < 0 ? h.ctx.length : h.ctx.toLowerCase().indexOf(hit)))) return; /* "no results are guaranteed" is a disclaimer, not a claim */
          if (facts && facts.indexOf(hit) >= 0) return; /* Seba said it in the chat: supplied, not invented */
          claimSeen[c.what + "|" + hit] = 1;
          claimHits.push(c.what + ': "' + h.ctx + '"');
        });
      });
    });
    if (claimHits.length) add(BLOCK, "claims",
      "It makes claims nobody gave us (like licensed and insured, years in business, time promises, ratings or reviews).",
      "Tiene afirmaciones que nadie nos dio (licencia y seguro, años, promesas de tiempo, estrellas o reseñas).",
      "Delete every claim the business did not give us in this chat: licensed/insured, certified, awards, best/#1 and other superlatives (la mejor, a place's favorite, most), years in business, customer or job counts, time promises (within X hours, same day, 24/7), guarantees or warranties (including satisfaction guaranteed and 100% satisfaction), star ratings, reviews or testimonials, eco/safety claims, traditional-process claims, imported-origin claims and invented process times, heritage and recipe claims (family recipes or recipes shared/passed across generations, family traditions), locally-sourced claims, handmade claims (hecha a mano, handmade), a satisfaction guarantee or any guarantee stated as a noun phrase, favorite used as a popularity title (a favorite, la favorita), traditional attached to an object, tool or process (horno tradicional, a traditional oven), and 'to perfection' result claims, secret recipes or sauces (secret sauce, salsa secreta), guarantees stated as a verb (garantizar, to guarantee), artesanal or artisanal as a grade, traditional attached to a nationality or a food (pizza tradicional italiana, a traditional razor shave), family recipes wearing a heritage tail (brought to life, with love), generations of techniques or another duration tied to a craft noun, local farms or granjas locales, finest and top-notch grades, satisfaction stated as a promise (for your satisfaction, para su satisfacción), authentic or auténtico grades and the authenticity noun (autenticidad, authenticity), invented process times and rituals (a stated starting hour like desde las 4 de la mañana, a stated resting time like masas descansan durante 24 horas, an incomparable flavor), premier or master rank titles (premier, master barber), tradition standing alone as a heritage claim (the Miami tradition, una tradición), hand-made stated as a daily process (baked by hand daily, horneado a mano), premium used as a grade (premium, de alta calidad, high-quality, estilo perfecto), a perfect-result promise (we leave it perfect, queda perfecto), and satisfaction stated as something the business ensures (ensure your satisfaction, satisfaction ensured, satisfacción asegurada) — that is a result guarantee, a spotless result (spotless, impecable), hand work stated any other way (by hand, a mano), expert titles (experts, expertos), reply-time promises (reply within hours, respondemos en pocas horas), grandmother without the article (sabor de abuela), a sourdough starter (masa madre, sourdough), a perfect-result noun pair (corteza perfecta, the perfect fade), magic (magia, magic), and eco-friendly claims (eco-friendly, ecológico). Replace them with plain descriptions of the services. Do this in English and Spanish.",
      claimHits);

    /* 2a-bis. a word doubled on the spot (Run 30, Dec 20,
       2026). Site 3 shipped "ingredientes frescos frescos cada
       día" — a stutter the fill typed and nothing caught. The
       check is deliberately narrow, which is what makes it
       cheap and safe: the SAME word of four or more letters
       twice in a row inside one text part (the per-part
       discipline of rule 2, so attribute neighbours never
       manufacture a pair), with a small exception list for
       words that legitimately double ("that that", Spanish
       emphasis like "muy muy"), and the facts exemption for
       anything Seba himself typed. It is a typo flag, not a
       claim: it carries its own id so the fix loop treats it
       as a correction, and the neutralizer is NOT taught it —
       deleting a word is an edit, not a landing. */
    var DUP_OK = { "that": 1, "very": 1, "bien": 1, "poco": 1, "casi": 1, "como": 1 };
    var dupHits = [], dupSeen = {};
    /* Run 32 (Dec 20, 2026): the scan ground is prose parts
       only. Round 24 ran this over claimParts — visible +
       attrs + SCRIPTS — and run 32 blocked all six finished
       builds with a pair no reader could find: the runtime's
       own class assignment 'it.className = "intro intro-" +
       opening' carries the literal "intro intro-", whose
       trailing hyphen hands the regex a word boundary, so the
       code word "intro" read as a doubled prose word on every
       page the frame assembles. Two more false grounds went
       with it: tp.visible flattens the page into one string, so
       words from different elements could pair across a
       boundary, and decorative repetition (the marquee's
       by-design repeats) is not copy. The scan now reads
       tp.segments (block-level visible prose, decorative
       aria-hidden subtrees excised) plus each attribute value
       as its own part. Scripts are code, not copy, and are out
       — the claims scan above keeps them, unchanged. A genuine
       stutter inside one paragraph ("frescos frescos") still
       fires, exactly as round 24 pinned. */
    tp.segments.concat(tp.attrs).forEach(function (part) {
      if (protectedNames[norm(part).toLowerCase()]) return; /* a service name, not prose */
      /* Run 35 (Dec 21, 2026): the pair may wear a comma.
         Run 35 site 7 shipped READY with "Forma, lima, lima
         y pule tus uñas" in a service text — the stutter was
         in the scan's ground (the data-es copy of a visible
         string) all along, but the pattern demanded bare
         whitespace between the repeats and "lima, lima" has
         a comma in the seam, so it never matched. The seam
         now allows commas and semicolons with the whitespace.
         The guards are unchanged: DUP_OK words still pass,
         a facts-supplied pair (either seam) still passes,
         and the hit word is read out of the match's first
         word-run, so the comma never rides into the
         exception lookups. */
      findAll(/\b([a-záéíóúñü]{4,})[\s,;]+\1\b/gi, part).forEach(function (h) {
        var w = (h.hit.toLowerCase().match(/[a-záéíóúñü]{4,}/) || [""])[0];
        if (DUP_OK[w] || dupSeen[w]) return;
        if (facts && (facts.indexOf(w + " " + w) >= 0 || facts.indexOf(w + ", " + w) >= 0)) return; /* Seba typed it himself */
        dupSeen[w] = 1;
        dupHits.push(h.ctx);
      });
    });
    if (dupHits.length) add(BLOCK, "dup-word",
      "A word is typed twice in a row somewhere in the copy.",
      "Hay una palabra escrita dos veces seguidas en el texto.",
      "Remove the repeated word so each word appears once (for example 'frescos frescos' becomes 'frescos'). Do this in English and Spanish.",
      dupHits);

    /* 2a-ter. a prose part ending mid-phrase (Run 33, Dec 20,
       2026). Run 33 site 1's story caption read "Fast,
       hassle-free service with." — a sentence cut off at a
       function word, its object never written, and nothing
       caught it: the words are spelled right, no claim is
       made, the sentence simply stops early. The check is
       the dup rule's discipline pointed at the END of a
       part: the same prose ground (visible segments plus
       each attribute value as its own part, service names
       exempt, facts exempt), a part of at least four words
       whose last word is a dangling function word — a
       preposition, article or conjunction, EN or ES — with
       or without its closing period. The four-word floor is
       what keeps the design's own short labels out: a
       "Welcome to" kicker is two words and a design element,
       not a truncated sentence. There is no legitimate
       sentence that ends on one of these words, so a part
       that does — even a polished one, "handmade fresh made
       with." — is a truncation and blocks. Like the dup
       rule this is a copy flag, not a claim: the neutralizer
       is not taught it, because finishing a sentence is an
       edit, not a landing. */
    /* Run 34 (Dec 20, 2026): the floor goes, and a second
       limb joins. Run 34 shipped the fragments the floor was
       built to excuse: "Mulching and" and "Productos de" —
       two-word parts ending on the same function words —
       plus two fragments that end on a NOUN: "your
       satisfaction." and "…Our master", the tails and heads
       of sentences that were never finished. (A) A part
       ending on a dangling function word now flags at ANY
       length: there is no legitimate line, long or short,
       that ends on one, and a kicker that does ("Welcome
       to" standing alone) is a fragment on the page, not a
       design element — the round-33 floor's one protected
       case is given up deliberately, because run 34 proved
       the floor was the hole. (B) A part of three words or
       fewer that OPENS on a possessive (your, our, my, su,
       tu, nuestro…) and contains no verb is the head or
       tail of a sentence, not a label: labels on these
       pages are service names (exempt above), imperatives
       and finished lines, and a possessive fragment is none
       of those. Both limbs keep the facts exemption and the
       service-name exemption, exactly as before.
       Three guards keep the rule off text that is not prose,
       all learned from the frame's own pages the day the
       floor came out: the frame's own chrome labels are a
       closed vocabulary and are exempt as exact parts (the
       price markers From/Desde, the language toggles EN/ES,
       the footer credit, the work heading — the frame's own
       supplied text, the same standing the facts exemption
       gives Seba's); a part whose last word carries a digit
       is a price or number line, not a sentence (the joined
       segment "From$45" cleans to the bare word "from" —
       the digit guard is what keeps it a price); and a short
       imperative is a finished line even when its last word
       is a particle ("Come in." is a complete sentence —
       "Mulching and" opens on no verb and still flags). */
    var DANGLE = { with: 1, the: 1, a: 1, an: 1, and: 1, or: 1, for: 1, to: 1, of: 1, in: 1, on: 1, at: 1, by: 1, from: 1,
                   de: 1, con: 1, y: 1, o: 1, en: 1, para: 1, por: 1, el: 1, la: 1, los: 1, las: 1, un: 1, una: 1, al: 1, del: 1 };
    var POSS_OPEN = { your: 1, our: 1, my: 1, his: 1, her: 1, their: 1, su: 1, tu: 1, sus: 1, tus: 1,
                      nuestro: 1, nuestra: 1, nuestros: 1, nuestras: 1 };
    var FRAG_VERB = { is: 1, are: 1, was: 1, were: 1, be: 1, has: 1, have: 1, do: 1, does: 1, come: 1, comes: 1, go: 1, goes: 1,
                      get: 1, gets: 1, book: 1, call: 1, see: 1, try: 1, visit: 1, order: 1, shop: 1, view: 1, read: 1, watch: 1,
                      meet: 1, join: 1, start: 1, stop: 1, look: 1, make: 1, makes: 1, take: 1, takes: 1, give: 1, gives: 1,
                      sign: 1, check: 1, walk: 1, drop: 1, swing: 1, hang: 1, sit: 1, stand: 1, pull: 1, push: 1, turn: 1,
                      es: 1, son: 1, está: 1, están: 1, viene: 1, vienen: 1, pide: 1, llama: 1, reserva: 1, compra: 1,
                      prueba: 1, visita: 1, mira: 1, conoce: 1, llega: 1, llegamos: 1, hacemos: 1, hace: 1, hacen: 1 };
    var LABEL_OK = { "from": 1, "desde": 1, "en": 1, "es": 1, "website by": 1, "sitio web por": 1, "sitio por": 1,
                     "our work": 1, "nuestro trabajo": 1 };
    var dangleHits = [], dangleSeen = {};
    var factsFlat = facts ? facts.replace(/[^a-záéíóúñü ]/gi, "") : "";
    /* Run 35 (Dec 21, 2026): the ground narrows to the
       VISIBLE text. Rounds 33/34 ran this rule over segments
       plus attribute values — but an attribute value here is
       the page's stored DATA copy (data-en / data-es), and on
       any given version only one of the two copies is the
       text a reader sees; the other is data the page carries,
       not copy it shows. Run 35 blocked four builds (sites
       2, 3, 4, 6) on this rule while every visible caption
       on those pages read in full: what dangled was a data
       copy (site 3's stored copy ended "Queso fundido al"
       where the caption on the page reads "Queso fundido al
       punto"). A truncation rule judges rendered copy, so it
       now reads tp.segments only — the block-level visible
       text, the same ground the rule's own verbatims live
       on. A genuinely truncated VISIBLE caption still flags
       exactly as before (rounds 33/34 pins stand, on
       segments). The dup-word scan above keeps the attribute
       ground on purpose: a stutter fires in whichever
       language displays it, so both copies are its business;
       a mid-phrase END is judged where the reader meets it.
       (The frame's one caption cap, bi/str in templates.js,
       has landed on word boundaries since round 27 — there
       is no second, data-side cap left to fix; the failure
       was this rule reading data as if it were display.) */
    tp.segments.forEach(function (part) {
      if (protectedNames[norm(part).toLowerCase()]) return; /* a service name, not prose */
      var t = norm(part);
      var words = t.split(" ").filter(function (w) { return !!w; });
      if (!words.length) return;
      var clean = words.map(function (w) { return w.toLowerCase().replace(/[^a-záéíóúñü]/gi, ""); });
      if (LABEL_OK[clean.join(" ")]) return; /* the frame's own chrome */
      if (/\d/.test(words[words.length - 1])) return; /* a price or number line, not prose */
      var last = clean[clean.length - 1];
      var tail = words.slice(-3).join(" ").toLowerCase().replace(/[^a-záéíóúñü ]/gi, "");
      if (factsFlat && factsFlat.indexOf(tail) >= 0) return; /* Seba typed it himself */
      var hit = !!DANGLE[last];
      if (hit && clean[clean.length - 2] === "cada") hit = false; /* "$55 cada una" is finished: each one */
      if (hit && last === "on" && /\b(light|lights|it|been|came|come|comes|turned|turns|goes|went|stays|left|carry|hold|keep|bring)$/.test(clean.slice(0, -1).join(" "))) hit = false; /* "A light came on." is finished: on, not off */
      if (hit && words.length <= 3 && FRAG_VERB[clean[0]]) hit = false; /* a short imperative is finished: "Come in." */
      if (!hit && words.length <= 3 && POSS_OPEN[clean[0]] && !clean.some(function (w) { return !!FRAG_VERB[w]; })) hit = true;
      if (!hit) return;
      if (dangleSeen[t]) return;
      dangleSeen[t] = 1;
      dangleHits.push(t.length > 60 ? "…" + t.slice(-57) : t);
    });
    if (dangleHits.length) add(BLOCK, "dangling-end",
      "A sentence stops mid-phrase, ending on a word like 'with', 'the' or 'de' with nothing after it.",
      "Una frase se corta a mitad, terminando en una palabra como 'con', 'la' o 'de' sin nada después.",
      "Finish every sentence: a line may not end on a preposition, article or conjunction ('with', 'the', 'a', 'de', 'con', 'y'), however short the line is, and a short fragment that opens on a possessive and never reaches a verb ('your satisfaction.', 'our master') is not a finished line either. Complete the thought or cut the fragment. Do this in English and Spanish.",
      dangleHits);

    /* R30-BEGIN capfrag */
    /* Run 37 (Dec 21, 2026): a visible line ending on a single
       stray letter — a caption cut mid-word ("Your style, our
       p" on the barber build). No staging code truncates text
       mid-word (the frame's one cap, str() in templates.js,
       has landed on word boundaries since round 34), so the
       cut arrives inside the fill; the assembly now completes
       the shape it can (templates.js capfix drops the stray
       letter and closes the line), and this rule is the
       WARN-only backstop for builds that never pass through
       assembly. It can never start a fix loop. Real one-letter
       words (a, y, o, e, u) and capital labels (Plan B) are
       exempt; the service-name and facts exemptions mirror
       the dangling-end rule above. */
    (function () {
      var ONE_OK = { a: 1, y: 1, o: 1, e: 1, u: 1 };
      var cfHits = [], cfSeen = {};
      tp.segments.forEach(function (part) {
        if (protectedNames[norm(part).toLowerCase()]) return;
        var t = norm(part);
        var words = t.split(" ").filter(function (w) { return !!w; });
        if (words.length < 2) return;
        var last = words[words.length - 1].replace(/[^a-záéíóúñü]/gi, "");
        if (last.length !== 1) return;
        if (last !== last.toLowerCase()) return;
        if (ONE_OK[last]) return;
        var tail3 = words.slice(-3).join(" ").toLowerCase().replace(/[^a-záéíóúñü ]/gi, "");
        if (factsFlat && factsFlat.indexOf(tail3) >= 0) return;
        if (cfSeen[t]) return;
        cfSeen[t] = 1;
        cfHits.push(t.length > 60 ? "…" + t.slice(-57) : t);
      });
      if (cfHits.length) add(WARN, "caption-fragment",
        "A line ends on a single stray letter — a caption cut mid-word.",
        "Una línea termina en una sola letra suelta: un texto cortado a mitad de palabra.",
        "Finish the cut word or drop the stray letter, so every line ends on a complete word. Do this in English and Spanish.",
        cfHits);
    })();
    /* R30-END capfrag */

    /* R29-BEGIN frag */
    /* Run 36 (Dec 21, 2026): the hero subhead itself, judged in
       both language copies. Site 2's retry showed "From shine" —
       the head of a sentence with its body cut away. The
       dangling-end rule above judges visible segments and only
       a line's END; this rule judges the lede's stored pair (the
       copy the switcher will show in each language): a lede of
       three words or fewer that opens or closes on a function
       word is a fragment, not a subhead. Finished short ledes
       ("Manicures, pedicures and lashes.") carry no function
       word at either end and stand. The facts exemption
       applies, as everywhere. */
    (function () {
      var FUNC = { from: 1, with: 1, for: 1, the: 1, a: 1, an: 1, of: 1, to: 1, in: 1, on: 1, by: 1, and: 1, or: 1,
                   desde: 1, con: 1, para: 1, por: 1, de: 1, en: 1, a: 1, al: 1, del: 1, el: 1, la: 1, los: 1, las: 1, un: 1, una: 1, y: 1, o: 1, que: 1 };
      var fragHits = [];
      var fre = /<p class="lede"[^>]*data-en="([^"]*)"\s+data-es="([^"]*)"/g, fmm;
      while ((fmm = fre.exec(html))) {
        [fmm[1], fmm[2]].forEach(function (s0) {
          var s = norm(decodeEntities(s0));
          if (!s) return;
          if (facts && facts.indexOf(s.toLowerCase()) >= 0) return;
          var w = s.toLowerCase().replace(/[^a-záéíóúüñ\s]/g, " ").split(/\s+/).filter(Boolean);
          if (w.length && w.length <= 3 && (FUNC[w[0]] || FUNC[w[w.length - 1]])) fragHits.push(s0);
        });
      }
      /* Round 30 (Dec 21, 2026): WARN, not BLOCK. Run 37 proved
         a hard block here buys fix rounds the build may not
         survive, for a shape the assembly now heals before the
         checker ever runs (templates.js heroheal). The rule
         stays as the backstop for builds that never pass
         through assembly; it can no longer start a fix loop. */
      if (fragHits.length) add(WARN, "hero-fragment",
        "The hero subhead is a cut-off fragment (like 'From shine').",
        "El subtítulo principal es un fragmento cortado (como 'From shine').",
        "Write the hero subhead as a finished line in both languages: a few words that open and close on content words, never a fragment that starts or ends on a word like 'from', 'with', 'the', 'desde', 'con' or 'de'.",
        uniq(fragHits));
    })();
    /* R29-END frag */

    /* R29-BEGIN case */
    /* Run 36 (Dec 21, 2026): headline casing. Site 5's ready
       card opened "fresh Cakes" — a headline whose first letter
       is lowercase reads as a typo on the largest text on the
       page. Judged on the h1's stored pair: a headline of two
       or more words whose first letter is a lowercase letter
       blocks. One-word headlines and supplied wording (the
       facts exemption) are not judged. */
    (function () {
      var caseHits = [];
      var hre2 = /<h1[^>]*data-en="([^"]*)"\s+data-es="([^"]*)"/g, hmm2;
      while ((hmm2 = hre2.exec(html))) {
        [hmm2[1], hmm2[2]].forEach(function (s0) {
          var s = norm(decodeEntities(s0));
          if (!s) return;
          if (facts && facts.indexOf(s.toLowerCase()) >= 0) return;
          var fm = /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/.exec(s);
          if (!fm) return;
          var ch = fm[0];
          if (s.split(/\s+/).filter(Boolean).length >= 2 && ch === ch.toLowerCase() && ch !== ch.toUpperCase()) caseHits.push(s0);
        });
      }
      /* Round 30: WARN, not BLOCK — same call as hero-fragment
         above; the assembly capitalizes the headline first. */
      if (caseHits.length) add(WARN, "headline-case",
        "The headline starts with a lowercase letter.",
        "El titular empieza con una letra minúscula.",
        "Capitalize the first letter of the headline in both languages, exactly as a finished headline is written.",
        uniq(caseHits));
    })();
    /* R29-END case */

    /* 2b. an accent color must exist (Run 29, Dec 20, 2026).
       Run 29's barber shipped monochrome: black, white and grey
       only, no accent anywhere — round 20's scan policed the
       opposite sin (a hex OUTSIDE the dealt palette) and never
       asked whether a non-neutral color existed at all. This is
       that scan's other half, over the same ground (the style
       blocks plus inline style attributes, hexes only): a styled
       page whose every hex is a neutral fails. A hex is neutral
       when its channel spread is 18 or less, or its saturation
       is a tenth or less — the line the frame's own palettes
       are held to. A page with no styled hexes at all is not
       judged (there is no styling to judge); rgb()/rgba() colors
       are outside this scan, the stated limit it shares with
       round 20's. Template-built pages carry their dealt accent
       in :root, so this fires on pages the frame did not build
       or on a palette that dealt a neutral. */
    (function () {
      var styled = [];
      var sm2, sre2 = /<style\b[^>]*>([\s\S]*?)<\/style>/gi;
      while ((sm2 = sre2.exec(html))) styled.push(sm2[1]);
      var im2, ire2 = /\bstyle="([^"]*)"/gi;
      while ((im2 = ire2.exec(html))) styled.push(im2[1]);
      var hexes = [], hm2, hre2 = /#(?:[0-9a-f]{6}|[0-9a-f]{3})\b/gi;
      var joined = styled.join("\n");
      while ((hm2 = hre2.exec(joined))) hexes.push(hm2[0]);
      if (!hexes.length) return;
      var colored = hexes.some(function (hx) {
        var v = hx.slice(1);
        if (v.length === 3) v = v[0] + v[0] + v[1] + v[1] + v[2] + v[2];
        var n = parseInt(v, 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
        var mx = Math.max(r, g, b), mn = Math.min(r, g, b);
        return (mx - mn) > 18 && (mx === 0 || (mx - mn) / mx > 0.10);
      });
      if (!colored) add(BLOCK, "no-accent",
        "The site has no accent color — everything renders in black, white and grey.",
        "El sitio no tiene color de acento: todo se ve en negro, blanco y gris.",
        "Give the site its dealt palette's accent color and use it for the buttons, headings, prices and details, in both languages. A page in black, white and grey only is not finished.",
        ["colors found: " + hexes.slice(0, 8).join(", ")]);
    })();

    /* 3. prices */
    var priceHits = findAll(/\$\s?\d[\d,]*(\.\d\d)?/g, tp.all).filter(function (h) {
      var digits = h.hit.replace(/[^\d.]/g, "");
      return !(facts && facts.indexOf(digits) >= 0);
    });
    if (priceHits.length && mode === "client") add(BLOCK, "prices",
      "It shows prices the business never gave us.",
      "Muestra precios que el negocio nunca nos dio.",
      "Remove every price the business did not give in this chat. Use 'Free estimate' / 'Estimado gratis' wording instead.",
      priceHits.map(function (h) { return h.ctx; }));

    /* 4. Spanish price word order, from static strings.
       Run 8 (Dec 19, 2026): scan each text part on its own, never the
       joined stream. The join manufactured a phantom: the template
       renders a service price as data-en="From $149" followed by
       data-es="Desde $149", and in tp.all those two attribute values
       sat back to back, reading as "$149 Desde..." — a backwards price
       the generator never wrote (the complaint's "$149" is this rule's
       own fixed example text, which is why every blocked build cited
       the same amount). A real reversed price lives inside ONE string,
       so the parts are checked one by one and never against each
       other. */
    var desde = [];
    [tp.visible].concat(tp.attrs, tp.scripts).forEach(function (part) {
      desde = desde.concat(findAll(/\$\s?\d[\d,.]*\s*desde\b/gi, part));
    });
    if (desde.length) add(BLOCK, "es-price-order",
      "The Spanish says the price backwards (\"$149 desde\" instead of \"Desde $149\").",
      "El español dice el precio al revés (\"$149 desde\" en vez de \"Desde $149\").",
      "In Spanish, write 'Desde $149', never '$149 desde'. Fix every price label.",
      desde.map(function (h) { return h.ctx; }));

    /* 4b. price row shape, judged on the price rows themselves.
       Run 23 (Dec 20, 2026): run 22 site 7's draft rendered a price
       row as "$45" / "Desde" / "$45" — the amount twice with the
       marker between them — and site 3 put a bare "$45.99" line over
       the same card's "Desde $45.99". Rule 4 catches "$… desde"
       anywhere in the page; it cannot see a row whose amount is
       simply written twice, a marker written twice, or an English
       marker trailing the amount ("$199 from", "$199 starting at").
       A price row is the prices list's .pv block or a service's .pr
       price span. Every string the row carries — each language
       attribute on its own, and the row's visible text — must hold
       the marker and the amount exactly once each, marker before
       amount. A range ("$199 - $299") is two different amounts and
       never fires; the facts exemption does not apply (a supplied
       price is still written once, in order). */
    var rowHits = [];
    function priceRowStrings(frag) {
      var out = [], am = /data-(?:en|es)="([^"]*)"/g, mm;
      while ((mm = am.exec(frag))) out.push(decodeEntities(mm[1]));
      var tx = norm(stripTags(frag));
      if (tx) out.push(tx);
      return out;
    }
    /* R33 (Dec 21, 2026): the same strings, labeled by the
       language they claim to be — a data-en string is judged
       as English, a data-es string as Spanish, and the visible
       text as the page's own language. Run 40's "From $199 |
       Desde $250" row is only catchable this way: each string
       reads fine until it is judged in its own language. */
    function priceRowPairs(frag, pageLang) {
      var out = [], am = /data-(en|es)="([^"]*)"/g, mm;
      while ((mm = am.exec(frag))) { var v = decodeEntities(mm[2]); if (v) out.push({ s: v, lang: mm[1] }); }
      /* the visible text is judged only when the page declares
         its language — an undeclared page's visible strings
         carry no language claim to judge against */
      var tx = norm(stripTags(frag));
      /* UR3 (Dec 22, 2026): a fragment carrying BOTH data
         attributes is a bilingual element of the templates'
         own shape: its visible text is the EN member by
         construction, and the page's runtime swaps it to the
         page's language on load (the same convention the
         title follows at assembly). That visible text is
         already judged — through its two labeled strings,
         each in its own language — so judging it a second
         time as the page's language blocks every Spanish
         template build on its English marker ("From $14"
         read as Spanish), a fault of the raw string, never
         of the rendered site. A fragment WITHOUT the pair
         carries final visible text (a hand-written row) and
         keeps the page-language judgment in full. */
      var hasPair = /data-en="[^"]*"/.test(frag) && /data-es="[^"]*"/.test(frag);
      if (tx && pageLang && !hasPair) out.push({ s: tx, lang: pageLang });
      return out;
    }
    function priceRowBad(s, lang) {
      var seen = {}, dup = false;
      findAll(/\$\s?\d[\d,.]*/g, s).forEach(function (h) { var v = h.hit.replace(/[^\d.]/g, ""); if (seen[v]) dup = true; seen[v] = 1; });
      if (dup) return true;
      /* Run 33 (Dec 20, 2026): two more row shapes from run
         33's site 6. A parenthetical tail rode the rows —
         "(example)" after two amounts, "(varies by size)"
         after another: the example-prices label belongs to
         the section's own kicker, never inside a row, and a
         bracketed aside is not a unit. Any parenthetical
         anywhere in a row string blocks. And the unit itself
         doubled its connector — "per month per acre": one
         row carries ONE unit, so two per/por connectors in
         one row string block. The clean shapes stay clean:
         "From $249 per roof" and "Desde $18.99 por pieza"
         carry one connector and no brackets. */
      if (/\([^()]*\)/.test(s)) return true;
      if (findAll(/\bper\b|\bpor\b/gi, s).length > 1) return true;
      if (findAll(/\bfrom\b|\bdesde\b|\bstarting\s+(?:at|from|price)\b|\bstarts\s+(?:at|from)\b|\ba\s+partir\s+de\b|\bprecio\s+inicial\b/gi, s).length > 1) return true;
      /* Run 28 (Dec 20, 2026): run 28 site 3's rows ended "Desde
         $12 precio" — the word for price itself written as the
         unit, trailing the amount. A price label whose amount is
         followed by "price"/"precio" has no real unit; the word
         is the fill's placeholder for one. */
      if (/\$\s?\d[\d,.]*\s+(?:desde|from|starting|starts|a\s+partir|precio\s+inicial|precio|price)\b/i.test(s)) return true;
      /* R33 (Dec 21, 2026): run 40's bakery rows — "From $12.00
         | 3.50" and "From $199 | Desde $250". Three shapes the
         older tests could not see: (1) TWO DIFFERENT amounts in
         one row string — the same-amount dup test above let a
         restated price at another figure walk; a pure dash
         range ("$199 - $299", nothing else in the string) is
         the one legitimate two-amount shape and never fires.
         (2) A bare decimal riding beside a $ amount — a second
         figure that lost its $. (3) A marker from the OTHER
         language inside a string labeled with this one (lang
         comes from priceRowPairs; unlabeled callers skip it). */
      var amtVals = [], seenAmt = {};
      findAll(/\$\s?\d[\d,.]*/g, s).forEach(function (h) { var v = parseFloat(h.hit.replace(/[^\d.]/g, "")); if (!isNaN(v) && !seenAmt[v]) { seenAmt[v] = 1; amtVals.push(v); } });
      if (amtVals.length > 1 && !/^\s*(?:from|desde|starting\s+(?:at|from|price)|starts\s+(?:at|from)|a\s+partir\s+de|precio\s+inicial)?\s*\$\s?\d[\d,.]*\s*[-–]\s*\$\s?\d[\d,.]*\s*$/i.test(s)) return true;
      if (/\$\s?\d/.test(s) && /(^|[^\d$,.])(\d+\.\d{2})\b/.test(s)) return true;
      if (lang === "en" && /\bdesde\b|\ba\s+partir\s+de\b|\bprecio\s+inicial\b/i.test(s)) return true;
      if (lang === "es" && /\bfrom\b|\bstarting\s+(?:at|from|price)\b|\bstarts\s+(?:at|from)\b/i.test(s)) return true;
      return false;
    }
    var rowFrags = (html.match(/<div class="pv">[\s\S]*?<\/div>/g) || []).concat(html.match(/<span class="pr"[^>]*>[\s\S]*?<\/span>/g) || []);
    rowFrags.forEach(function (frag) { priceRowStrings(frag).forEach(function (s) { if (priceRowBad(s)) rowHits.push(s); }); });
    /* R33: the language-labeled pass — the same rows judged
       string by string in the language each string claims. */
    var pageLangC = (html.match(/<html lang="(en|es)"/) || [])[1] || null;
    rowFrags.forEach(function (frag) { priceRowPairs(frag, pageLangC).forEach(function (pr) { if (priceRowBad(pr.s, pr.lang) && rowHits.indexOf(pr.s) < 0) rowHits.push(pr.s); }); });
    /* Run 33 (Dec 20, 2026): the parenthetical test also runs
       over the prices list's whole rows. A row is more than
       its .pv block: the note renders as a paragraph beside
       the heading, outside the value block, and site 6's
       "(varies by size)" shape is a note's shape as much as
       a unit's. Only the parenthetical test widens to the
       full row — the amount and marker tests keep their
       value-block ground, so a name is never judged as a
       price line. */
    (html.match(/<ul class="pl">[\s\S]*?<\/ul>/g) || []).forEach(function (frag) {
      priceRowStrings(frag).forEach(function (s) { if (/\([^()]*\)/.test(s) && rowHits.indexOf(s) < 0) rowHits.push(s); });
    });
    if (rowHits.length) add(BLOCK, "price-row-shape",
      "A price row is written wrong (the amount twice, the marker twice, the marker after the amount, a bracketed tail inside the row, or a unit with two connectors like 'per month per acre').",
      "Una fila de precio está mal escrita (el monto dos veces, el marcador dos veces, el marcador después del monto, un paréntesis dentro de la fila, o una unidad con dos conectores como 'por mes por acre').",
      "Write each price once: the marker first, then the amount ('From $199' / 'Desde $199'). Never the amount twice on one row, never the marker twice, never the marker after the amount, never a bracketed aside inside a row (the example-prices label belongs to the section heading, not a row), and give each row one unit with one connector ('per month', never 'per month per acre').",
      rowHits);

    /* 4c. a price heading must be its service's name, whole
       (Run 34, Dec 20, 2026). Run 34's price headings came back
       with damaged tails: "Move-In / Move-Out Clean" printed as
       "Move-In / Move-Out", "Interior Window Wash" as "Interior
       Window Set". No transform in the frame produces those
       shapes — the word "Set" exists nowhere in the frame's
       code — the fill's prices list carried a second, damaged
       copy of the name, and nothing compared the two lists.
       Now they are compared: a prices-list heading that is a
       service name with its tail damaged — the name's own words
       minus a trailing word or more (a strict word prefix), or
       the name with only its last word swapped — blocks, with
       the instruction to copy the service name exactly. A
       heading matching a service whole, or sharing no such
       relation with any service, is the fill's own wording and
       stands. (Run 34 site 7's shape — a heading sharing no
       word order with its service at all, "Diseño de Arte" for
       "Arte en Uñas" — is a fill rewrite, not tail damage, and
       is this rule's stated limit.) Service-name candidates are
       the services section's name-length data pairs, the same
       pool the claims scan protects; the facts exemption
       applies, as everywhere. */
    (function () {
      var svcNames = [];
      Object.keys(protectedNames).forEach(function (k) {
        var w = k.split(" ").filter(function (x) { return !!x; });
        if (w.length >= 2 && w.length <= 8) svcNames.push(w);
      });
      if (!svcNames.length) return;
      var headSeen = {}, headHits = [];
      (html.match(/<ul class="pl">[\s\S]*?<\/ul>/g) || []).forEach(function (frag) {
        var re = /<h3[^>]*data-en="([^"]*)"\s+data-es="([^"]*)"/g, mm;
        while ((mm = re.exec(frag))) {
          [mm[1], mm[2]].forEach(function (h0) {
            var h = norm(decodeEntities(h0)).toLowerCase();
            if (!h || headSeen[h]) return;
            headSeen[h] = 1;
            if (protectedNames[h]) return; /* the name itself, whole */
            if (facts && facts.indexOf(h) >= 0) return; /* Seba supplied it */
            var hw = h.split(" ").filter(function (x) { return !!x; });
            if (!hw.length) return;
            for (var si = 0; si < svcNames.length; si++) {
              var sw = svcNames[si];
              var prefix = hw.length < sw.length && hw.every(function (w, i) { return w === sw[i]; });
              var tailSwap = hw.length === sw.length && hw.length >= 3 && hw.slice(0, -1).every(function (w, i) { return w === sw[i]; }) && hw[hw.length - 1] !== sw[sw.length - 1];
              /* Run 35 (Dec 21, 2026): three more damage shapes
                 shipped READY on run 35's site 5, one per gap in
                 the two relations above. (a) A ONE-WORD heading:
                 "Pastry" for "Pastry Delivery" — the old
                 hw.length < 2 skip excused every one-word
                 heading before the prefix test ever saw it; a
                 one-word strict prefix now blocks like any
                 other. (b) A TAIL-ADDED heading: "Event
                 Catering Package" for "Event Catering" — the
                 service's whole name rides in front with extra
                 words hung on it; the relations only looked for
                 headings SHORTER than the name, so the reverse
                 prefix now blocks too (an unrelated bundle row
                 like "Full Home Package" shares no prefix with
                 any service and still passes, as pinned).
                 (c) A PLURAL tail: "Custom Cake" for "Custom
                 Cakes" — same length, two words, so the ≥3-word
                 tail-swap never applied, and the difference is
                 only the plural: same words throughout, the
                 last pair plural-variants of each other
                 (s / es), now blocks at any length ≥ 2. A
                 genuinely different second word ("Interior
                 Wash" priced beside an "Interior Detail"
                 service) is not a plural variant and stands. */
              var tailAdded = sw.length >= 2 && hw.length > sw.length && sw.every(function (w, i) { return w === hw[i]; });
              var aLast = hw[hw.length - 1], bLast = sw[sw.length - 1];
              var pluralTail = hw.length === sw.length && hw.length >= 2 &&
                hw.slice(0, -1).every(function (w, i) { return w === sw[i]; }) &&
                (aLast + "s" === bLast || aLast + "es" === bLast || bLast + "s" === aLast || bLast + "es" === aLast);
              if (prefix || tailSwap || tailAdded || pluralTail) { headHits.push(h0); break; }
            }
          });
        }
      });
      /* R29-BEGIN nomatch */
      /* Run 36 (Dec 21, 2026): the relations above only judge a
         heading against a name it resembles. Run 36 also shipped
         whole price lists whose headings resembled no service at
         all ("Standard Clean" beside Deep Cleaning, a size-only
         "Mediana" beside named pizzas, one cleaning row matching
         nothing). When the page names services and prices, at
         least one price heading must be a service's exact name
         (or Seba-supplied wording); otherwise the prices list is
         not the services list priced, and every heading is
         reported under this same rule. A bundle row standing
         beside exact service rows is untouched, because the
         exact row satisfies the test. */
      var anyExactHeading = false, allPriceHeadings = [];
      (html.match(/<ul class="pl">[\s\S]*?<\/ul>/g) || []).forEach(function (frag) {
        var hre = /<h3[^>]*data-en="([^"]*)"\s+data-es="([^"]*)"/g, hmm;
        while ((hmm = hre.exec(frag))) {
          [hmm[1], hmm[2]].forEach(function (h0) {
            var hh = norm(decodeEntities(h0)).toLowerCase();
            if (!hh) return;
            allPriceHeadings.push(h0);
            if (protectedNames[hh] || (facts && facts.indexOf(hh) >= 0)) anyExactHeading = true;
          });
        }
      });
      /* Round 30 (Dec 21, 2026): the no-match limb is WARN-only
         now, under this same rule id but its own message. Run 37
         priced a pizzeria by size (Personal / Mediana / Familiar
         beside named pizzas) — a legitimate list the assembly
         cannot heal, because no heading is a damaged copy of any
         service. As a BLOCK it bought fix rounds that asked the
         brain to rename a good list, and fix rounds are where
         run 37's builds died. The damaged-copy hits above still
         BLOCK: those the assembly heals, so one reaching the
         checker means a build that never passed through it.
         The warning still prints on the card's problem list
         whenever anything else blocks, and in the harness. */
      var nomatchHits = [];
      if (allPriceHeadings.length && !anyExactHeading) {
        allPriceHeadings.forEach(function (h0) { if (headHits.indexOf(h0) < 0) nomatchHits.push(h0); });
      }
      if (nomatchHits.length) add(WARN, "price-name-mismatch",
        "None of the price headings is a service's exact name, so the price list may not be the services priced.",
        "Ningún encabezado de precio es el nombre exacto de un servicio, así que la lista de precios puede no ser los servicios con precio.",
        "Where a price row prices a service on the page, copy the service's name into the heading exactly, word for word, in both languages. Rows that price no single service (sizes, bundles) may stand as written.",
        uniq(nomatchHits));
      /* R29-END nomatch */
      if (headHits.length) add(BLOCK, "price-name-mismatch",
        "A price heading is a damaged copy of a service name (its last word is missing or swapped).",
        "Un encabezado de precio es una copia dañada del nombre de un servicio (le falta la última palabra o está cambiada).",
        "Copy each service's name into its price heading exactly, word for word, in both languages — never a shortened or reworded copy ('Move-In / Move-Out Clean', never 'Move-In / Move-Out'; 'Interior Window Wash', never 'Interior Window Set').",
        headHits);
    })();

    /* R33-BEGIN run40 */
    /* Run 40 (Dec 21, 2026) — the round-33 static checks:
       the logo's completeness, service/price pairing, the
       toggle's pair languages, contact completeness, and a
       light trade-sanity list. Each is written against the
       run's own shapes and gated to stay silent on clean
       fills. */
    (function () {
      /* --- A: the logo's name must render complete --- */
      var wmHits = [], wmRe = /<a class="wm"[^>]*aria-label="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, wmM;
      while ((wmM = wmRe.exec(html))) {
        var wmLabel = norm(decodeEntities(wmM[1])), wmInner = wmM[2];
        var hidRe = /<span[^>]*aria-hidden="true"[^>]*>([\s\S]*?)<\/span>/g, hidM, hidLetter = "";
        while ((hidM = hidRe.exec(wmInner))) { var ht = norm(stripTags(hidM[1])); if (ht) { hidLetter = ht; break; } }
        var wmText = norm(stripTags(wmInner));
        if (hidLetter || wmText !== wmLabel) wmHits.push(wmLabel + (hidLetter ? " (a letter hides inside the mark: '" + hidLetter + "')" : " (renders as '" + wmText + "')"));
      }
      if (wmHits.length) add(BLOCK, "logo-complete",
        "The logo's mark covers or hides a letter of the business name, so the name reads incomplete.",
        "La marca del logo tapa o esconde una letra del nombre del negocio, y el nombre se lee incompleto.",
        "Keep the logo mark as its own small shape beside the name, never over a letter: the full business name must render as plain, complete text in the header and footer wordmarks.",
        uniq(wmHits));

      /* --- shared row extraction for B and G --- */
      function pairEls(chunk) {
        var els = [], em = /<(h3|p|span)[^>]*?data-en="([^"]*)"[^>]*?data-es="([^"]*)"[^>]*?>([\s\S]*?)<\/\1>/g, m;
        while ((m = em.exec(chunk))) {
          var tag = m[1], open = m[0].slice(0, m[0].indexOf(">") + 1);
          var cls = (open.match(/class="([^"]*)"/) || [])[1] || "";
          els.push({ tag: tag, cls: cls, en: decodeEntities(m[2]), es: decodeEntities(m[3]) });
        }
        return els;
      }
      var svcRows = [];
      (function () {
        var sec = (html.match(/<section[^>]*id="services"[^>]*>([\s\S]*?)<\/section>/) || [])[1] || "";
        var chunks = sec.match(/<article class="card[^"]*"[^>]*>[\s\S]*?<\/article>|<li class="s(?:row|vc-item)[^"]*"[^>]*>[\s\S]*?<\/li>/g) || [];
        chunks.forEach(function (chunk) {
          var els = pairEls(chunk);
          if (!els.length) return;
          var name = null, text = null;
          els.forEach(function (e) { if (!name && (e.tag === "h3" || /(^|\s)nm(\s|$)/.test(e.cls))) name = e; });
          els.forEach(function (e) { if (e !== name && !text && (/(^|\s)tx(\s|$)/.test(e.cls) || e.tag === "p")) text = e; });
          var am = /\$\s?(\d[\d,.]*)/.exec(chunk);
          if (name) svcRows.push({ name: name, text: text, price: am ? parseFloat(am[1].replace(/,/g, "")) : null });
        });
      })();
      var priceRows = [];
      (function () {
        var sec = (html.match(/<section[^>]*id="prices"[^>]*>([\s\S]*?)<\/section>/) || [])[1] || "";
        var chunks = sec.match(/<li[^>]*>[\s\S]*?<\/li>/g) || [];
        chunks.forEach(function (chunk) {
          var els = pairEls(chunk);
          if (!els.length) return;
          var name = null, text = null;
          els.forEach(function (e) { if (!name && e.tag === "h3") name = e; });
          els.forEach(function (e) { if (e !== name && !text && e.tag === "p") text = e; });
          var am = /\$\s?(\d[\d,.]*)/.exec(chunk);
          if (name) priceRows.push({ name: name, text: text, price: am ? parseFloat(am[1].replace(/,/g, "")) : null });
        });
      })();

      /* --- B: name/description pairing --- */
      var FAM33 = [
        { id: "interior", re: /\b(?:interior|upholstery|dashboard|cabin|tapicer[ií]a|tablero)\b/i },
        { id: "exterior", re: /\bexterior\b/i },
        { id: "engine", re: /\b(?:engine|motor)\b/i },
        { id: "ceramic", re: /ceramic|cer[aá]mic/i },
        { id: "paintwork", re: /\b(?:swirl|polish|buffing|paint correction|pulido|remolinos)\b/i }
      ];
      function famsOf(s) { var out = []; FAM33.forEach(function (f) { if (f.re.test(s || "")) out.push(f.id); }); return out; }
      var famHits = [];
      svcRows.concat(priceRows).forEach(function (r) {
        if (!r.text) return;
        var nf = famsOf(r.name.en + " " + r.name.es), tf = famsOf(r.text.en + " " + r.text.es);
        if (nf.length && tf.length && !tf.some(function (x) { return nf.indexOf(x) >= 0; })) famHits.push(r.name.en + " — described as: " + r.text.en.slice(0, 60));
      });
      if (famHits.length) add(BLOCK, "service-family-mismatch",
        "A service's description belongs to a different service (the words name one job, the description does another).",
        "La descripción de un servicio pertenece a otro servicio (el nombre dice un trabajo y la descripción otro).",
        "Give each service the description of its OWN job: the description's key words (interior, exterior, engine, ceramic, paint) must match the service name's. If two descriptions were swapped, swap them back.",
        uniq(famHits));
      var T2W = /\b(?:deep|full|complete|deluxe|premium|ultimate|total|profund[oa]|complet[oa]|integral)\b|de lujo/i;
      var T0W = /\b(?:maintenance|upkeep|basic|express|touch[-\s]?up|mantenimiento|b[aá]sic[oa]|expr[eé]s|retoque)\b/i;
      function scopeFlags(s) { return { hi: T2W.test(s || ""), lo: T0W.test(s || "") }; }
      var scopeHits = [];
      svcRows.concat(priceRows).forEach(function (r) {
        if (!r.text) return;
        var ns = scopeFlags(r.name.en + " " + r.name.es), ds = scopeFlags(r.text.en + " " + r.text.es);
        if ((ns.hi && !ns.lo && ds.lo && !ds.hi) || (ns.lo && !ns.hi && ds.hi && !ds.lo)) scopeHits.push(r.name.en + " — described as: " + r.text.en.slice(0, 60));
      });
      if (scopeHits.length) add(BLOCK, "service-scope-mismatch",
        "A service's description gives it the opposite scope from its name (a deep service described as upkeep, or an upkeep service described as deep work).",
        "La descripción de un servicio le da el alcance contrario a su nombre (un servicio profundo descrito como mantenimiento, o al revés).",
        "Match each description's scope to its name: a deep/full service is described with deep, top-to-bottom work; a maintenance/upkeep service with regular upkeep work. Never cross the two.",
        uniq(scopeHits));
      var orderHits = [];
      var scoped = priceRows.filter(function (r) { return r.price !== null; }).map(function (r) { var f = scopeFlags(r.name.en + " " + r.name.es); return { r: r, scope: f.hi && !f.lo ? 2 : f.lo && !f.hi ? 0 : null }; }).filter(function (x) { return x.scope !== null; });
      scoped.forEach(function (a) { scoped.forEach(function (b) { if (a.scope === 2 && b.scope === 0 && a.r.price < b.r.price) orderHits.push(a.r.name.en + " $" + a.r.price + " priced below " + b.r.name.en + " $" + b.r.price); }); });
      if (orderHits.length) add(BLOCK, "price-scope-order",
        "A broader-scope service is priced below a narrower-scope one, against what their names and descriptions say.",
        "Un servicio de mayor alcance cuesta menos que uno de menor alcance, contra lo que dicen sus nombres y descripciones.",
        "Price by scope: the deep/full service costs more than the standard one, and the standard more than maintenance/upkeep. If the prices are right, fix the names and descriptions so the scopes read in the same order.",
        uniq(orderHits));

      /* --- D: every toggle pair must be in its own language --- */
      var ES_FN33 = ["el", "la", "los", "las", "de", "del", "en", "y", "con", "para", "por", "un", "una", "tu", "tus", "su", "sus", "que", "es", "son", "al", "nuestro", "nuestra", "nuestros", "nuestras", "cada", "como", "sin", "sobre", "entre", "hasta", "desde", "cuando", "donde"];
      var EN_FN33 = ["the", "and", "of", "for", "with", "your", "our", "you", "we", "are", "is", "this", "that", "from", "all", "every"];
      var ES_TW33 = ["limpieza", "lavado", "corte", "cortes", "barba", "unas", "pestañas", "pizza", "horno", "masa", "pastel", "pan", "césped", "jardín", "piscina", "techo", "pintura", "reparación", "reserva", "llama", "hoy", "bienvenidos", "casas", "casa", "profunda", "completa", "cera", "pulido", "detallado", "precio", "precios", "servicio", "servicios", "trabajo", "cocina", "baño"];
      var EN_TW33 = ["cleaning", "wash", "detailing", "clean", "cut", "cuts", "trim", "shave", "nails", "lash", "lashes", "brows", "pizza", "oven", "fresh", "dough", "cakes", "cake", "bread", "lawn", "yard", "garden", "pool", "roof", "paint", "repair", "book", "call", "today", "welcome", "homes", "home", "deep", "full", "hand", "wax", "polish", "price", "prices", "service", "services", "work", "kitchen", "bath"];
      function words33(t) { return String(t || "").toLowerCase().match(/[a-záéíóúñü']+/g) || []; }
      function fnHits(t, list) { var w = words33(t), n = 0; list.forEach(function (x) { if (w.indexOf(x) >= 0) n++; }); return n; }
      function twHits(t, list) { var n = 0; list.forEach(function (x) { if (new RegExp("\\b" + x + "\\b", "i").test(t)) n++; }); return n; }
      var pairLangHits = [], pairRe = /data-en="([^"]*)"\s+data-es="([^"]*)"|data-es="([^"]*)"\s+data-en="([^"]*)"/g, pm;
      while ((pm = pairRe.exec(html))) {
        var pEn = decodeEntities(pm[1] !== undefined ? pm[1] : pm[4]), pEs = decodeEntities(pm[2] !== undefined ? pm[2] : pm[3]);
        [[pEn, "en"], [pEs, "es"]].forEach(function (side) {
          var t = side[0]; if (!t || words33(t).length < 3) return;
          if (side[1] === "en" && ((fnHits(t, ES_FN33) >= 2 && twHits(t, ES_TW33) >= 1) || fnHits(t, ES_FN33) >= 3)) pairLangHits.push("EN slot holds Spanish: " + t.slice(0, 60));
          if (side[1] === "es" && ((fnHits(t, EN_FN33) >= 2 && twHits(t, EN_TW33) >= 1) || fnHits(t, EN_FN33) >= 3)) pairLangHits.push("ES slot holds English: " + t.slice(0, 60));
        });
      }
      if (pairLangHits.length) add(BLOCK, "toggle-pair-language",
        "A language slot holds the other language's text, so the language toggle can never show that string correctly.",
        "Un espacio de idioma trae el texto del otro idioma, así que el cambio de idioma nunca puede mostrar ese texto bien.",
        "Put each string's true translation in its own slot: the English text in the English field and the Spanish text in the Spanish field, for every headline, paragraph, button and label — the toggle swaps the slots exactly as written.",
        uniq(pairLangHits).slice(0, 5));

      /* --- H: the contact section must be complete --- */
      var cSec = (html.match(/<section[^>]*id="contact"[^>]*>([\s\S]*?)<\/section>/) || [])[1] || "";
      if (cSec) {
        var miss = [];
        if (!/href="tel:/.test(cSec)) miss.push("phone");
        /* Dec 26: a real client's site (no sample strip) whose owner gave no hours leaves them off; invented hours would be worse */
        var realNoHours = !/Sample design|Dise[ñn]o de muestra/i.test(html) && facts && !/\d\s*(am|pm|a\.m|p\.m)|\bhorario\b|\bhours\b|\babierto\b|\bopen\b/i.test(facts);
        if (!realNoHours && !/\b(?:mon|tue|wed|thu|fri|sat|sun|lun|mar|mi[eé]|jue|vie|s[aá]b|dom|daily|every day|todos los d[ií]as)\b|\d\s?(?:am|pm)\b/i.test(cSec)) miss.push("hours");
        if (!/data-en="[^"]*(?:service area|address|direcci|zona|ubicaci)[^"]*"/i.test(cSec) && !/\d+\s+[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+\s+(?:st|street|ave|avenue|blvd|road|rd|drive|dr|ln|ct)\b/i.test(cSec)) miss.push("service area / address");
        if (miss.length) add(BLOCK, "contact-incomplete",
          "The contact section is missing: " + miss.join(", ") + ".",
          "A la sección de contacto le falta: " + miss.join(", ") + ".",
          "Give the contact section all three: the phone number, the opening hours (business.hours), and the service area or street address (business.area). On a sample, plain example hours and area are fine — but all three must be there.",
          ["missing: " + miss.join(", ")]);
      }

      /* --- G: light trade sanity --- */
      var sanityBlock = [], sanityWarn = [];
      var allRows = svcRows.concat(priceRows);
      allRows.forEach(function (r) {
        var both = (r.name.en + " " + r.name.es + " " + (r.text ? r.text.en + " " + r.text.es : "")).toLowerCase();
        if (/\b(?:vegan|vegana|vegano|vegetarian|vegetariana|vegetariano)\b/.test(both)) {
          var ing = /\b(eggs?|huevos?|cheese|queso|milk|leche|butter|mantequilla|cream|crema|honey|miel|meat|carne|chicken|pollo|bacon|tocino|ham|jam[oó]n|sausage|salchicha|pepperoni|anchov\w*|anchoas?|gelatin|gelatina|mayonnaise|mayonesa|yogurt|yogur)\b/g, im;
          while ((im = ing.exec(both))) {
            var before = both.slice(Math.max(0, im.index - 24), im.index);
            var after = both.slice(im.index + im[0].length, im.index + im[0].length + 14);
            /* a named vegan substitute is not a contradiction:
               "vegan cheese" (EN) or "queso vegano" (ES) */
            if (/\b(?:vegan|vegana|vegano|plant[-\s]?based|sin)\s*$/.test(before) || /^\s*(?:vegan|vegana|vegano)\b/.test(after)) continue;
            sanityBlock.push(r.name.en + " — vegan/vegetarian with '" + im[1] + "'");
            break;
          }
        }
        var nmHit = [r.name.en, r.name.es].some(function (nm) { return /^(?:complimentary|complimentar|compliment|gratis|free|cortes[ií]a)$/.test(String(nm || "").trim().toLowerCase()); });
        if (nmHit) sanityBlock.push("a service named '" + r.name.en + "' — that word is not a service");
      });
      if (sanityBlock.length) add(BLOCK, "content-sanity",
        "A listing contradicts itself (a vegan dish with animal ingredients, or a 'service' that is not a service).",
        "Un listado se contradice (un plato vegano con ingredientes de origen animal, o un 'servicio' que no es un servicio).",
        "Fix the contradiction in the fill: a vegan or vegetarian dish lists only plant ingredients (or vegan substitutes named as such), and every service name is a real service a customer can book.",
        uniq(sanityBlock));
      var pageText = visibleSegments(html).join(" ").toLowerCase();
      if (/\b(?:bakery|pasteler[ií]a|panader[ií]a)\b/.test(facts + " " + pageText) && /\b(?:charcoal|carb[oó]n)\b/.test(pageText)) sanityWarn.push("a bakery baking with charcoal");
      if (/\b(?:restaurant|pizzer[ií]a|bakery|caf[eé])\b/.test(facts) && /\b(?:to|until|till|hasta)\s+(?:noon|mediod[ií]a)\b/i.test(pageText)) sanityWarn.push("a food business whose hours close at noon");
      if (sanityWarn.length) add(WARN, "content-sanity-warn",
        "Something reads implausible for the trade: " + sanityWarn.join("; ") + ".",
        "Algo se lee poco creíble para el oficio: " + sanityWarn.join("; ") + ".",
        "Check the fill's trade facts: a bakery's ovens are gas, electric or wood — not charcoal; a restaurant's hours do not end at noon. Correct the wording if it is wrong.",
        uniq(sanityWarn));
    })();
    /* R33-END run40 */

    /* R34-BEGIN run41 (Dec 21, 2026): run 41's static faults.
       The placeholder phone and the stale-year footer in EVERY
       mode (both shipped on raw brain builds, which no template
       emits); the stacked-bilingual page (both languages printed
       as body copy under a toggle that claims to switch); the
       before/after showcase whose "after" photo is not the
       trade's room at all; and the batch trio warning the app
       feeds in. */
    (function () {
      /* (3) the placeholder phone, any punctuation. The
         sanctioned sample number is (305) 555-0100; 555-1234
         is the filler the brain reaches for and it is never a
         business's number. */
      if (/(?:\+?1[\s.\-]?)?\(?305\)?[\s.\-]*555[\s.\-]*1234\b/.test(html)) add(BLOCK, "placeholder-phone",
        "The page shows the placeholder phone (305) 555-1234. That is not a real business number.",
        "La página muestra el teléfono de relleno (305) 555-1234. Ese no es un número real del negocio.",
        "Never print (305) 555-1234. On a sample use the labelled example number (305) 555-0100; on a real build use the business's own number, or leave the phone out.",
        ["(305) 555-1234"]);
      /* (3) a copyright footer naming any year but the
         current one. Run 41 shipped "© 2024" twice. */
      var yr34 = new Date().getFullYear(), stale34 = [];
      var ym34 = /(?:©|&copy;|Copyright)\s*(20\d{2})/gi, yx34;
      var yrText34 = tp.visible + "\n" + tp.attrs.join("\n");
      while ((yx34 = ym34.exec(yrText34))) { if (parseInt(yx34[1], 10) !== yr34) stale34.push("© " + yx34[1]); }
      if (stale34.length) add(BLOCK, "stale-year",
        "The footer names the wrong year: " + uniq(stale34).join(", ") + ". The current year is " + yr34 + ".",
        "El pie de página dice el año equivocado: " + uniq(stale34).join(", ") + ". El año actual es " + yr34 + ".",
        "A © line must name the current year (" + yr34 + ") or carry no year at all. Never ship a past year.",
        uniq(stale34));
      /* (4b) stacked bilingual: the page HAS switch machinery
         (toggle buttons or data-en/data-es pairs) yet its
         visible body copy simply prints both languages, three
         or more full sentences each. A switching page shows
         one language; the other lives in the pairs. */
      var hasSwitch34 = /data-(?:en|es)\s*=/.test(html) || /btn-(?:en|es)|lang-(?:en|es)|data-lang-btn|toggle/i.test(html);
      if (hasSwitch34) {
        var ESF34 = ["el", "la", "los", "las", "de", "del", "en", "y", "con", "para", "por", "una", "tu", "tus", "su", "sus", "que", "son", "nuestro", "nuestra", "nuestros", "cada", "como", "sin", "hasta", "desde"];
        var ENF34 = ["the", "and", "of", "for", "with", "your", "our", "you", "we", "are", "this", "that", "from", "all", "every", "our"];
        function fn34(t, list) { var w = String(t || "").toLowerCase().match(/[a-záéíóúñü']+/g) || [], n = 0; list.forEach(function (x) { if (w.indexOf(x) >= 0) n++; }); return n; }
        var esSeg34 = 0, enSeg34 = 0, stackEx34 = [];
        tp.segments.forEach(function (s) {
          var w = (String(s).match(/[a-záéíóúñü']+/gi) || []).length;
          if (w < 5) return;
          if (fn34(s, ESF34) >= 3 && fn34(s, ENF34) === 0) { esSeg34++; if (stackEx34.length < 3) stackEx34.push(String(s).slice(0, 60)); }
          else if (fn34(s, ENF34) >= 3 && fn34(s, ESF34) === 0) { enSeg34++; }
        });
        if (esSeg34 >= 3 && enSeg34 >= 3) add(BLOCK, "stacked-bilingual",
          "The page prints both languages as body copy (" + enSeg34 + " English and " + esSeg34 + " Spanish sentences visible at once) instead of switching between them.",
          "La página imprime los dos idiomas como texto (" + enSeg34 + " frases en inglés y " + esSeg34 + " en español visibles a la vez) en vez de cambiar entre ellos.",
          "One language shows at a time: put every line in a data-en/data-es pair (or an html[lang] rule that hides the other language) and let the EN/ES toggle switch. Never stack the English line and the Spanish line one under the other.",
          stackEx34);
      }
      /* (5b) the before/after showcase pair: when the two
         photos differ and the AFTER photo's own alt names a
         person or an outdoor scene with no word of the room
         or the trade's work, the pair is not a showcase.
         (The templates' own wipe uses ONE photo, dulled for
         "before" — identical sources are that device, not
         this fault, and are skipped.) */
      var imgTags34 = [], im34 = /<img\b[^>]*>/gi, ix34;
      while ((ix34 = im34.exec(html))) imgTags34.push(ix34[0]);
      function attr34(tag, name) { var m = new RegExp(name + '="([^"]*)"', "i").exec(tag); return m ? m[1] : ""; }
      var before34 = null, after34 = null;
      imgTags34.forEach(function (tag) {
        var probe34 = (attr34(tag, "alt") + " " + attr34(tag, "class") + " " + attr34(tag, "src")).toLowerCase();
        if (!before34 && /\b(before|antes)\b/.test(probe34)) before34 = { src: attr34(tag, "src"), alt: attr34(tag, "alt") };
        if (!after34 && /\b(after|despu[eé]s)\b/.test(probe34)) after34 = { src: attr34(tag, "src"), alt: attr34(tag, "alt") };
      });
      if (before34 && after34 && before34.src && after34.src && before34.src !== after34.src) {
        var aAlt34 = after34.alt.toLowerCase();
        var person34 = /\b(person|man|woman|portrait|selfie|smiling|people|hiker|hiking|outdoors?|forest|trees|park|street)\b/.test(aAlt34);
        var room34 = /\b(kitchen|cocina|bathroom|baño|room|cuarto|home|casa|house|floor|piso|driveway|entrada|interior|yard|jard[ií]n|lawn|c[eé]sped|car|auto|hood|roof|techo|patio|pool|piscina|salon|sal[oó]n|chair|silla|table|mesa)\b/.test(aAlt34);
        if (person34 && !room34) add(BLOCK, "showcase-mismatch",
          "The before/after showcase's 'after' photo is not the finished work: its own description reads \"" + after34.alt.slice(0, 70) + "\".",
          "La foto de «después» del antes/después no es el trabajo terminado: su descripción dice «" + after34.alt.slice(0, 70) + "».",
          "The after photo must show the trade's finished space or work (the cleaned room, the washed driveway, the finished cut) — never a person outdoors or a stock portrait. Pick the after photo from the same trade and room as the before photo.",
          [after34.alt.slice(0, 80)]);
      }
      /* (7) the batch trio warning: the app passes the trios
         of the cards already landed in this batch; a page
         whose own stamped trio repeats one of them warns
         (the forcing itself lives in the templates). */
      if (opts.batchTrios && opts.batchTrios.length) {
        function stamp34(name) { var m = new RegExp("data-" + name + '="([^"]+)"').exec(html); return m ? m[1] : ""; }
        var trio34 = [stamp34("skeleton"), stamp34("intro"), stamp34("bgtreat")].join("/");
        if (trio34 !== "//" && opts.batchTrios.indexOf(trio34) >= 0) add(WARN, "trio-repeat",
          "This card repeats a design trio already used in this batch (" + trio34 + ").",
          "Esta tarjeta repite un trío de diseño ya usado en este lote (" + trio34 + ").",
          "Each site in a batch deals a different skeleton + intro + background trio; re-deal this one until its trio differs from the batch's earlier cards.",
          [trio34]);
      }
    })();
    /* R34-END run41 */

    /* R35-BEGIN run42 (Dec 21, 2026): run 42's two cards
       carried two static faults no rule owned. (a) The nail
       salon's GALLERY showed unrelated tower/mosque-like
       photos — the round-34 sanity pass judged the hero, the
       sliders and the before/after pair, but never the
       gallery's own pictures. A gallery photo whose own alt
       names a landmark/foreign subject (a tower, a mosque, a
       castle…) and no word of any trade's work or rooms is a
       clear mismatch and blocks. (b) The same card's form
       shipped blank labels and an unlabeled black-bar submit:
       a field with no label, placeholder or aria-label, or a
       submit control with no text at all, blocks. Hidden and
       honeypot fields are not fields a visitor fills and are
       skipped. */
    (function () {
      function attr35(tag, name) { var m = new RegExp(name + '="([^"]*)"', "i").exec(tag); return m ? m[1] : ""; }
      /* (a) gallery photo sanity */
      var FOREIGN35 = /\b(tower|mosque|church|cathedral|castle|temple|mountain|waterfall|skyline|lighthouse|monument|pyramid|volcano|glacier|canyon|skyscraper|torre|mezquita|iglesia|catedral|castillo|templo|monta[ñn]a|cascada|faro|monumento|pir[áa]mide)\b/i;
      var TRADE35 = /\b(kitchen|bathroom|room|home|house|floor|driveway|interior|yard|garden|lawn|grass|car|auto|hood|roof|patio|pool|salon|chair|table|counter|oven|bread|cake|pizza|dish|plate|food|nail|manicure|lash|hair|barber|cut|style|cleaning|cleaner|mop|tile|paint|wall|door|window|service|work|team|client|hands?|cocina|ba[ñn]o|cuarto|casa|piso|entrada|jard[íi]n|c[ée]sped|techo|sal[óo]n|u[ñn]as|manicura|pesta[ñn]as|cabello|corte|pastel|comida|plato|horno|limpieza|pared|puerta)\b/i;
      var galHits35 = [], gim35 = /<img\b[^>]*>/gi, gx35;
      while ((gx35 = gim35.exec(html))) {
        var back35 = html.slice(Math.max(0, gx35.index - 1200), gx35.index);
        if (!/(?:class|id)\s*=\s*"[^"]*(?:gallery|work|gx|filmstrip|photos|portfolio)/i.test(back35)) continue;
        if (/<\/section>/i.test(back35.slice(back35.lastIndexOf("<section")))) continue;
        var gAlt35 = attr35(gx35[0], "alt");
        if (gAlt35 && FOREIGN35.test(gAlt35) && !TRADE35.test(gAlt35) && galHits35.length < 4) galHits35.push(gAlt35.slice(0, 80));
      }
      if (galHits35.length) add(BLOCK, "gallery-mismatch",
        "The gallery shows photos that are not this trade's work: " + galHits35.join("; ") + ".",
        "La galería muestra fotos que no son el trabajo de este oficio: " + galHits35.join("; ") + ".",
        "Every gallery photo must show the trade's own work or rooms (the finished nails, the cut, the cleaned room, the washed driveway). Landmarks and unrelated stock scenes never belong in a gallery: pick gallery photos from the same trade as the services.",
        galHits35);
      /* (b) form completeness */
      var labelFor35 = {};
      var lf35 = /<label[^>]*\bfor="([^"]+)"/gi, lx35;
      while ((lx35 = lf35.exec(html))) labelFor35[lx35[1]] = 1;
      var formHits35 = [];
      (html.match(/<form\b[\s\S]*?<\/form>/gi) || []).forEach(function (form) {
        var spans35 = [], lm35 = /<label\b[\s\S]*?<\/label>/gi, lx2;
        while ((lx2 = lm35.exec(form))) spans35.push([lm35.lastIndex - lx2[0].length, lm35.lastIndex]);
        var fm35 = /<(input|textarea|select)\b[^>]*>/gi, fx35;
        while ((fx35 = fm35.exec(form))) {
          var tag35 = fx35[0], kind35 = fx35[1].toLowerCase();
          var type35 = (attr35(tag35, "type") || (kind35 === "input" ? "text" : "")).toLowerCase();
          if (type35 === "hidden" || type35 === "submit" || type35 === "button" || type35 === "reset" || type35 === "image") continue;
          if (/display\s*:\s*none/i.test(attr35(tag35, "style")) || attr35(tag35, "name") === "botcheck") continue;
          var id35 = attr35(tag35, "id");
          var wrapped35 = spans35.some(function (sp) { return fx35.index > sp[0] && fx35.index < sp[1]; });
          if ((id35 && labelFor35[id35]) || wrapped35 || attr35(tag35, "placeholder").trim() || attr35(tag35, "aria-label").trim()) continue;
          if (formHits35.length < 4) formHits35.push("a " + kind35 + (attr35(tag35, "name") ? " named \"" + attr35(tag35, "name") + "\"" : "") + " with no label");
        }
        var sm35 = /<input\b[^>]*type="submit"[^>]*>/gi, sx35;
        while ((sx35 = sm35.exec(form))) { if (!attr35(sx35[0], "value").trim() && !attr35(sx35[0], "aria-label").trim() && formHits35.length < 4) formHits35.push("a submit button with no text"); }
        var bm35 = /<button\b([^>]*)>([\s\S]*?)<\/button>/gi, bx35;
        while ((bx35 = bm35.exec(form))) {
          var bType35 = (attr35("<button" + bx35[1] + ">", "type") || "submit").toLowerCase();
          if (bType35 !== "submit") continue;
          if (!norm(bx35[2].replace(/<[^>]+>/g, " ")).trim() && !attr35("<button" + bx35[1] + ">", "aria-label").trim() && formHits35.length < 4) formHits35.push("a submit button with no text");
        }
      });
      if (formHits35.length) add(BLOCK, "form-unlabeled",
        "The form has fields or a submit button with no label: " + formHits35.join("; ") + ".",
        "El formulario tiene campos o un botón de enviar sin texto: " + formHits35.join("; ") + ".",
        "Every form field needs a visible label (a <label> tied to the field, or a real placeholder), and the submit button needs its word (Send / Enviar). A blank field or a blank black bar is not a form a visitor can use.",
        formHits35);
    })();
    /* R35-END run42 */

    /* R29-BEGIN unit */
    /* Run 36 (Dec 21, 2026): a monthly unit on a one-off trade.
       Site 7's nail rows billed "al mes" — a subscription unit
       on services a customer books one visit at a time. The rule
       is facts-gated on purpose: it only judges pages whose own
       supplied facts name a booking trade (nails, lashes, salon,
       barber, beauty), so a real membership business Seba
       describes as one is never judged by a trade it is not in.
       A monthly unit inside a price row on such a page blocks. */
    (function () {
      if (!facts) return;
      if (!/nail|uña|salon|salón|barber|pestañ|lash|beauty|belleza|manicur|peluquer/i.test(facts)) return;
      var unitHits = [];
      (html.match(/<ul class="pl">[\s\S]*?<\/ul>/g) || []).forEach(function (frag) {
        priceRowStrings(frag).forEach(function (s) {
          if (/\bper\s+month\b|\bal\s+mes\b|\bpor\s+mes\b|\bmonthly\b|\bmensual\b/i.test(s)) unitHits.push(s);
        });
      });
      /* Round 30 (Dec 21, 2026): WARN, not BLOCK. The assembly
         cannot heal this one — it never sees the facts, and a
         monthly unit can be a real membership price (h_templates
         pins one surviving on a salon fill) — so as a block it
         only bought fix rounds. The warning keeps the facts
         gate and the wording; it cannot start a fix loop. */
      if (unitHits.length) add(WARN, "price-unit-mismatch",
        "A one-off service is billed with a monthly unit ('al mes' / 'per month').",
        "Un servicio de una sola visita se cobra con una unidad mensual ('al mes').",
        "One-off services (nails, lashes, cuts) are priced per visit: remove the monthly unit from the row. A real membership must be its own service, named as a membership, with the monthly unit on that row only.",
        uniq(unitHits));
    })();
    /* R29-END unit */

    /* R30-BEGIN tradematch */
    /* Run 37 (Dec 21, 2026): the wrong business inside the
       right build. Prompt 4's fix retry shipped a landscaping
       site for a barber ask ("GreenScapes Landscaping"), and
       prompt 8's cleaning site carried "Miami's Trusted
       Movers" in its title and eyebrow. The app's older guard
       compares the fill's DECLARED trade field against the
       ask; a bled build can keep the right field and carry
       another trade's name, title and eyebrow — the declared
       field is exactly what contamination preserves. This
       rule judges the identity the reader meets: the page
       title (split on its · joints, so the business name and
       the kicker tail are judged separately), the hero
       eyebrow and the headline, in both language copies.
       The asked trade comes from the facts (Seba's own
       words). A field segment that names the asked trade is
       never judged; a segment naming a DIFFERENT trade and
       not the asked one blocks, with a rebuild instruction.
       The keyword sets are deliberately tight (distinctive
       trade words only, EN+ES): a segment with no trade word
       at all is not judged, so a plain business name can
       never trip this. If the bleed is door-side session
       contamination, the fix rounds this starts are the
       app's existing wrong-business rebuild path; if they
       cannot clear it, the build lands as a flagged
       not-ready card — never a silent ready. */
    (function () {
      if (!facts) return;
      /* R31-BEGIN tmgroups */
      /* Run 38 (Dec 21, 2026): the table is now same-trade
         VARIANT GROUPS. Each trade is a list of the names that
         trade goes by (EN+ES); a segment naming ANY variant of
         the asked group is the asked trade, full stop. Round
         30's flat table false-fired on prompt 1: Seba asked
         for "pressure cleaning", the site said "Pressure
         Washing" — and identity segments carrying the trade's
         own cleaning-word phrases ("Exterior Cleaning",
         "House washing and driveway cleaning", "Limpieza
         exterior") named the bare cleaning group instead, so
         the guard blocked its own trade. The pressure group
         therefore also carries the surface phrases that trade
         names itself by — while the house-cleaning group's
         own phrases (house/home cleaning, limpieza de casas)
         stay in the cleaning group, so a cleaning bleed onto
         a pressure ask (or the reverse) still blocks. Every
         other group carries round 30's patterns unchanged,
         plus the brief's variants (powerwash as one word,
         detallado). Group order is load-bearing exactly as
         before: pressure is tested before cleaning, since
         its phrases contain cleaning words. */
      var TM_VARIANTS = [
        ["pressure washing", ["pressure\\s+(?:wash\\w*|clean\\w*)", "power\\s+wash\\w*", "powerwash\\w*", "lavado\\s+a\\s+presi[oó]n", "hidrolavado", "exterior\\s+cleaning", "driveway\\s+cleaning", "house\\s+wash\\w*", "soft\\s+wash\\w*", "roof\\s+cleaning", "surface\\s+cleaning", "limpieza\\s+exterior", "lavado\\s+de\\s+casas"]],
        ["auto detailing", ["auto\\s+detailing", "car\\s+detailing", "detallado\\s+de\\s+autos", "\\bdetailing\\b", "detallado"]],
        ["barber", ["barber\\w*", "barber[ií]a"]],
        ["salon", ["nail\\w*", "u[nñ]as", "manicur\\w*", "lash\\w*", "pesta[ñn]as", "sal[oó]n\\s+de\\s+belleza", "beauty\\s+salon"]],
        ["bakery", ["bakery", "panader[ií]a", "pasteler[ií]a", "reposter[ií]a"]],
        ["restaurant", ["pizzer[ií]a", "\\bpizza\\b", "restaur\\w*", "taquer[ií]a"]],
        ["landscaping", ["landscap\\w*", "paisaj\\w*", "lawn\\s+care", "jardiner[ií]a"]],
        ["cleaning", ["cleaning", "limpieza", "maid\\s+service", "housekeeping"]],
        ["painting", ["\\bpainter\\w*", "\\bpintor\\w*", "house\\s+painting", "(?:interior|exterior)\\s+(?:and\\s+(?:interior|exterior)\\s+)?painting", "\\bpainting\\s+(?:company|services?|contractor|business)", "pintura\\s+de\\s+casas"]],
        ["roofing", ["roofing", "roofer", "techado"]],
        ["plumbing", ["plumb\\w*", "plomer\\w*", "fontaner\\w*"]],
        ["hvac", ["hvac", "air\\s+conditioning", "aire\\s+acondicionado"]],
        ["pool", ["\\bpool\\b", "piscina"]],
        ["mechanic", ["mechanic\\w*", "mec[aá]nic\\w*", "auto\\s+repair"]],
        ["remodeling", ["remodel\\w*", "renovation", "remodelaci[oó]n", "renovaci[oó]n"]],
        ["moving", ["\\bmovers?\\b", "moving\\s+(?:company|services|help)", "mudanza\\w*"]],
        ["tree service", ["tree\\s+service", "arborist", "poda\\s+de\\s+[aá]rboles"]],
        ["fencing", ["fencing", "fence\\s+company", "instalaci[oó]n\\s+de\\s+cercas"]]
      ];
      var TRADES_TM = TM_VARIANTS.map(function (g) { return [g[0], new RegExp(g[1].join("|"), "i")]; });
      /* R31-END tmgroups */
      var asked = null, ti2;
      for (ti2 = 0; ti2 < TRADES_TM.length; ti2++) if (TRADES_TM[ti2][1].test(facts)) { asked = TRADES_TM[ti2]; break; }
      if (!asked) return;
      var fields = [], tm2;
      var tre2 = /<title[^>]*data-en="([^"]*)"\s+data-es="([^"]*)"[^>]*>([^<]*)<\/title>/i;
      if ((tm2 = tre2.exec(html))) { fields.push(tm2[1], tm2[2], tm2[3]); }
      var kre2 = /<p class="kick"[^>]*data-en="([^"]*)"\s+data-es="([^"]*)"/i;
      if ((tm2 = kre2.exec(html))) { fields.push(tm2[1], tm2[2]); }
      var hre3 = /<h1[^>]*data-en="([^"]*)"\s+data-es="([^"]*)"/gi;
      while ((tm2 = hre3.exec(html))) { fields.push(tm2[1], tm2[2]); }
      var tmHits = [], tmSeen = {};
      fields.forEach(function (f0) {
        String(f0).split("·").forEach(function (seg0) {
          var seg = norm(decodeEntities(seg0));
          if (!seg) return;
          if (asked[1].test(seg)) return;
          for (var tj2 = 0; tj2 < TRADES_TM.length; tj2++) {
            if (TRADES_TM[tj2][0] === asked[0]) continue;
            if (TRADES_TM[tj2][1].test(facts)) continue; /* Dec 26: he named this trade too ("painting and pressure washing") */
            if (TRADES_TM[tj2][1].test(seg)) {
              var key2 = TRADES_TM[tj2][0] + "|" + seg;
              if (!tmSeen[key2]) { tmSeen[key2] = 1; tmHits.push("'" + seg + "' names " + TRADES_TM[tj2][0] + ", not " + asked[0]); }
              break;
            }
          }
        });
      });
      if (tmHits.length) add(BLOCK, "trade-mismatch",
        "The site's name, title or eyebrow names a different trade than the business Seba asked for.",
        "El nombre, el título o el subtítulo del sitio nombra un oficio distinto al negocio que Seba pidió.",
        "This build is for the wrong trade. Rebuild the site for a " + asked[0] + " business: the business name, page title, eyebrow and headline must all belong to that trade, in both languages. Do not reuse another business's name or wording.",
        uniq(tmHits));
    })();
    /* R30-END tradematch */

    /* R32-BEGIN headlineorder */
    /* Run 39 (Dec 21, 2026): the one READY site's hero headline
       read "team Lawn Care & Design" — the closing word of the
       phrase stood first, and no rule judged word ORDER inside
       the headline (trade-match judges which trade is named,
       never the sequence). Two shapes block now, in both
       language copies of every H1:
       (a) the tail-word opener: the headline opens on a word
       that belongs at the END of a business phrase (team, crew,
       company, studio, group, shop, store, equipo, grupo,
       compañía, tienda) and what follows names a trade — the
       phrase's own tail picked up and set down in front;
       (b) the scrambled name: every word of the business name
       (from the page title's first segment) appears in the
       headline, but not as one in-order run — the name's words
       shuffled is the same damage in longer form.
       A headline that merely OPENS with a collective word and
       names no trade after it ("Team up for cleaner lawns")
       is a sentence, not a scramble, and stands. */
    (function () {
      var tre9 = /<title[^>]*data-en="([^"]*)"\s+data-es="([^"]*)"/i;
      var tm9 = tre9.exec(html);
      if (!tm9) return;
      function wordsOf(s) {
        return norm(decodeEntities(String(s || ""))).toLowerCase().replace(/[^a-záéíóúüñ0-9\s]/g, " ").split(/\s+/).filter(function (w) { return !!w; });
      }
      var nameWords = {};
      [tm9[1], tm9[2]].forEach(function (t0) {
        var seg = String(t0 || "").split("·")[0];
        var w = wordsOf(seg);
        if (w.length >= 3) nameWords[w.join(" ")] = w;
      });
      var TAILW = { team: 1, crew: 1, company: 1, studio: 1, group: 1, shop: 1, store: 1, equipo: 1, grupo: 1, "compañía": 1, compania: 1, tienda: 1 };
      var TRADEW = /lawn\s+care|landscap|detailing|barber|bakery|panader|pasteler|cleaning|limpieza|pizza|pizzer|nail|uñas|salon|salón|pressure|power\s*wash|roofing|plumb|painting|pintura|remodel|moving|mudanza|pool|piscina|jardiner|paisaj/i;
      var hoHits = [], hoSeen = {};
      var hre9 = /<h1[^>]*data-en="([^"]*)"\s+data-es="([^"]*)"/gi, hm9;
      while ((hm9 = hre9.exec(html))) {
        [hm9[1], hm9[2]].forEach(function (h0) {
          var hw = wordsOf(h0);
          if (hw.length < 2 || hoSeen[h0]) return;
          var bad = false;
          if (TAILW[hw[0]] && TRADEW.test(hw.slice(1).join(" "))) bad = true;
          if (!bad) Object.keys(nameWords).forEach(function (nk) {
            if (bad) return;
            var nw = nameWords[nk];
            var allIn = nw.every(function (w) { return hw.indexOf(w) >= 0; });
            if (!allIn) return;
            var inOrder = false;
            for (var st = 0; st + nw.length <= hw.length && !inOrder; st++) {
              inOrder = nw.every(function (w, i) { return hw[st + i] === w; });
            }
            if (!inOrder) bad = true;
          });
          if (bad) { hoSeen[h0] = 1; hoHits.push(h0); }
        });
      }
      if (hoHits.length) add(BLOCK, "headline-order",
        "The hero headline's words are out of order (a closing word stands first, or the business name's words are shuffled).",
        "Las palabras del titular principal están desordenadas (una palabra de cierre va primero, o el nombre del negocio está mezclado).",
        "Rewrite the headline with its words in their natural order — the phrase reads front to back exactly as the business would say it ('Lawn Care & Design Team', never 'team Lawn Care & Design'), in both languages.",
        uniq(hoHits));
    })();
    /* R32-END headlineorder */

    /* 5. legal: forms need a real privacy link; Terms/Privacy must be links */
    var hasForm = /<form\b|<input\b(?![^>]*type=["']?(hidden|range)\b)|<textarea\b|<select\b/i.test(html);
    var anchors = [], are = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi, am;
    while ((am = are.exec(html))) {
      var hm = /href\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/i.exec(am[1]);
      anchors.push({ href: hm ? (hm[2] || hm[3] || hm[4] || "") : "", text: norm(stripTags(am[2])), attrs: am[1] });
    }
    function realHref(h) {
      if (!h || h === "#" || /^javascript:/i.test(h)) return false;
      if (h.charAt(0) === "#") return new RegExp("\\bid\\s*=\\s*[\"']?" + h.slice(1).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[\"'\\s>]", "i").test(html);
      return true;
    }
    var privacyLinks = anchors.filter(function (a) { return /privacy|privacidad/i.test(a.text + " " + a.attrs) && realHref(a.href); });
    var legalWordsPlain = /\b(privacy|privacidad|terms|t[eé]rminos)\b/i.test(norm(stripTags(
      html.replace(/<script\b[\s\S]*?<\/script>/gi, " ").replace(/<style\b[\s\S]*?<\/style>/gi, " ").replace(/<a\b[\s\S]*?<\/a>/gi, " ")
    )));
    if (hasForm && !privacyLinks.length) add(BLOCK, "privacy",
      "It has a form but no working Privacy page link" + (legalWordsPlain ? " (Terms and Privacy are written as plain text, not links)." : "."),
      "Tiene un formulario pero ningún enlace real a Privacidad" + (legalWordsPlain ? " (Términos y Privacidad están como texto, no como enlaces)." : "."),
      "Add a real Privacy section inside the page (an element with id=\"privacy\") that says, in plain English and Spanish, what the form collects (name, phone, service) and that it goes only to the business. Link to it from the footer with <a href=\"#privacy\">Privacy</a> / Privacidad, and do the same for Terms if Terms is mentioned. No plain-text legal words without a link.",
      []);
    else if (legalWordsPlain && !privacyLinks.length) add(WARN, "legal-plain",
      "Terms or Privacy are written as plain text, not links.",
      "Términos o Privacidad están como texto, no como enlaces.",
      "Make Terms and Privacy real links to real sections, or remove the words.",
      []);

    /* 6. fonts declared but never loaded */
    var css = (html.match(/<style\b[^>]*>[\s\S]*?<\/style>/gi) || []).join("\n") + "\n" + (html.match(/style\s*=\s*"[^"]*"/gi) || []).join("\n");
    var declared = [], fre = /font-family\s*:\s*([^;}"]+|"[^"]*"[^;}]*)/gi, fm;
    while ((fm = fre.exec(css))) {
      var first = fm[1].split(",")[0].trim().replace(/^["']|["']$/g, "").trim();
      if (first && !/^var\(/i.test(first)) declared.push(first);
    }
    var fontFaces = [], ffre = /@font-face\s*{[^}]*font-family\s*:\s*["']?([^;"'}]+)/gi, ffm;
    while ((ffm = ffre.exec(css))) fontFaces.push(ffm[1].trim().toLowerCase());
    var gfonts = [];
    (html.match(/fonts\.googleapis\.com\/css2?\?[^"'\s>]+/gi) || []).forEach(function (u) {
      var fr = /family=([^&:]+)/gi, x;
      while ((x = fr.exec(decodeEntities(u)))) gfonts.push(decodeURIComponent(x[1].replace(/\+/g, " ")).toLowerCase());
    });
    (html.match(/fonts\.bunny\.net\/css\?[^"'\s>]+/gi) || []).forEach(function (u) {
      var x = /family=([^&]+)/i.exec(u); if (x) x[1].split("|").forEach(function (f) { gfonts.push(f.split(":")[0].replace(/[-+]/g, " ").toLowerCase()); });
    });
    var missingFonts = uniq(declared.map(function (f) { return f.toLowerCase(); })).filter(function (f) {
      return GENERIC_FONTS.indexOf(f) < 0 && SYSTEM_FONTS.indexOf(f) < 0 && fontFaces.indexOf(f) < 0 && gfonts.indexOf(f) < 0;
    });
    if (missingFonts.length) add(BLOCK, "font-missing",
      "A font the design depends on never loads, so the page falls back to a plain default font.",
      "Una fuente del diseño nunca carga, así que la página cae en una fuente básica.",
      "These font families are used but never loaded: " + missingFonts.join(", ") + ". Add one Google Fonts <link> in the <head> that loads each of them (with the weights used), plus preconnect to fonts.googleapis.com and fonts.gstatic.com.",
      missingFonts);

    /* 7. images: alt text, third-party, generated */
    var imgs = html.match(/<img\b[^>]*>/gi) || [];
    var noAlt = imgs.filter(function (t) { return !/\balt\s*=\s*("[^"]*\S[^"]*"|'[^']*\S[^']*')/i.test(t) && !/aria-hidden\s*=\s*["']?true|role\s*=\s*["']?presentation/i.test(t); });
    if (noAlt.length) add(BLOCK, "alt",
      "Some pictures have no description for blind visitors.",
      "Algunas imágenes no tienen descripción para visitantes ciegos.",
      "Give every meaningful <img> a short, specific alt text in the page language (decorative images get alt=\"\" and aria-hidden=\"true\").",
      noAlt.map(function (t) { return t.slice(0, 80); }));
    var srcs = [], sre2 = /(?:src|srcset|poster|href)\s*=\s*["']([^"']+)["']|url\(\s*["']?([^"')]+)["']?\s*\)/gi, s2;
    while ((s2 = sre2.exec(html))) srcs.push(s2[1] || s2[2]);
    var third = srcs.filter(function (u) { return THIRD_PARTY_IMG.test(u); });
    if (third.length) add(BLOCK, "third-party-photo",
      "It uses photos taken from other websites (social media, Google, Yelp or stock sites with watermarks).",
      "Usa fotos sacadas de otros sitios (redes, Google, Yelp o bancos con marca de agua).",
      "Remove photos hotlinked from social media, Google, Yelp or paid stock sites. Use only the business's own photos or free licensed stock (Pexels).",
      third);
    var gen = srcs.filter(function (u) { return GENERATED_IMG.test(u); });
    if (gen.length) add(BLOCK, "generated-photo",
      "It uses computer-generated pictures as if they were real photos.",
      "Usa imágenes generadas por computadora como si fueran fotos reales.",
      "Replace every generated image with a real photo (the business's own, or Pexels). Generated media only with Seba's approval, never as proof of work.",
      gen);

    /* 8. placeholders and fake phone numbers */
    var ph = findAll(PLACEHOLDERS, tp.all).concat(findAll(PLACEHOLDERS_CS, tp.all));
    if (ph.length) add(BLOCK, "placeholder",
      "It still has placeholder text or placeholder pictures.",
      "Todavía tiene texto o imágenes de relleno.",
      "Replace every placeholder (lorem ipsum, TODO, [brackets], example.com, picsum, placehold) with real content.",
      ph.map(function (h) { return h.ctx; }));
    var fake555 = findAll(/\(?\b\d{3}\)?[\s.-]*555[\s.-]*\d{4}\b|\+1\d{3}555\d{4}/g, html);
    if (fake555.length && mode === "client") add(BLOCK, "fake-phone",
      "It uses a fake 555 phone number. A real business needs its real number; a sample needs the \"Sample design by Seba Sites\" label.",
      "Usa un número falso 555. Un negocio real necesita su número real; una muestra necesita la etiqueta \"Diseño de muestra de Seba Sites\".",
      "Use the business's real phone number from this chat everywhere (visible text and tel: links). If this is a sample, add a top strip 'Sample design by Seba Sites' / 'Diseño de muestra de Seba Sites'.",
      fake555.map(function (h) { return h.ctx; }));
    if (mode === "demo" && !SAMPLE_LABEL.test(tp.all)) add(BLOCK, "sample-label",
      "It is a sample but does not say so.", "Es una muestra pero no lo dice.",
      "Add a slim top strip: 'Sample design by Seba Sites' / 'Diseño de muestra de Seba Sites'.", []);

    /* 9. phone layout and motion safety */
    var mqs = css.match(/@media[^{]*\((max|min)-width[^)]*\)/gi) || [];
    var externalCss = /<link\b[^>]*rel\s*=\s*["']?stylesheet[^>]*href\s*=\s*["'](?!https?:\/\/fonts\.)/i.test(html) || /<link\b[^>]*href\s*=\s*["'](?!https?:\/\/fonts\.)[^"']+\.css/i.test(html);
    var externalJs = /<script\b[^>]*\bsrc\s*=/i.test(html);
    if (!mqs.length && !externalCss) add(BLOCK, "no-phone-layout",
      "There is no separate phone layout; phones get the desktop page squeezed.",
      "No hay diseño para teléfono; el teléfono recibe la página de computadora apretada.",
      "Design a separate phone layout (390px) and desktop layout (1280px) with @media queries: different grid, type sizes and spacing, plus a sticky bottom bar on phones with Call and Book.",
      []);
    var animates = /@keyframes|animation\s*:|transition\s*:|requestAnimationFrame|gsap\.|\.animate\(/i.test(html);
    if (animates && !/prefers-reduced-motion/i.test(html) && !externalCss && !externalJs) add(BLOCK, "reduced-motion",
      "The animations ignore visitors who turned motion off on their phone.",
      "Las animaciones ignoran a quienes apagaron el movimiento en su teléfono.",
      "Respect prefers-reduced-motion: in CSS (@media (prefers-reduced-motion: reduce)) and in JS (matchMedia) show the finished state with no motion.",
      []);

    /* 10. language switch present at all */
    var hasToggle = /<(button|a)\b[^>]*>\s*(ES|ESP|Espa[nñ]ol)\s*<\/(button|a)>/i.test(html) || /data-(lang|set-lang|l)\s*=\s*["']es["']/i.test(html);
    if (!hasToggle) add(BLOCK, "no-es-toggle",
      "There is no English / Spanish switch.", "No hay botón de inglés / español.",
      "Add an EN / ES switch in the header that swaps every piece of text, including buttons, form labels, dropdown options, the ticker, alt text and aria labels, and sets <html lang>.",
      []);

    /* 11. tel links match the number shown */
    var tels = uniq((html.match(/href\s*=\s*["']tel:([^"']+)["']/gi) || []).map(function (t) { return t.replace(/\D/g, "").slice(-10); }));
    var shown = uniq((tp.visible.match(/\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/g) || []).map(function (t) { return t.replace(/\D/g, "").slice(-10); }));
    var mismatch = tels.filter(function (t) { return shown.length && shown.indexOf(t) < 0; });
    if (mismatch.length) add(WARN, "tel-mismatch",
      "A call button dials a different number than the one shown.", "Un botón de llamar marca un número distinto al que se muestra.",
      "Make every tel: link dial exactly the phone number shown on the page.", mismatch);
    if (!tels.length && !(/data-object="shop"/.test(html) && /href="mailto:/.test(html))) add(BLOCK, "no-call",
      "There is no tap-to-call button.", "No hay botón para llamar.",
      "Add tap-to-call links (tel:) in the hero, the sticky phone bar and the footer.", []);

    /* 12. the city Seba asked for is named on the page.
       Run 13 (Dec 19, 2026): a Coral Gables build shipped READY with the
       city nowhere on the site (brand "Coral Clean", area text "Miami-Dade
       County"). The app passes the city it parsed from Seba's own request
       as opts.city (the prepPlace parse in the app); when no city was
       parsed this rule does not run at all. The full city must appear as
       a phrase in the visible text or in either language version
       (data-en / data-es) — a match glued inside a longer word ("Doral"
       inside "Doralia") does not count. Scripts and styles are not page
       copy and never count. */
    var wantCity = norm(opts.city || "");
    if (wantCity) {
      var cityParts = [tp.visible];
      var noScriptHtml = html.replace(/<script\b[\s\S]*?<\/script>/gi, " ").replace(/<style\b[\s\S]*?<\/style>/gi, " ");
      var cityAttrRe = /\bdata-e(?:n|s)\s*=\s*("([^"]*)"|'([^']*)')/gi, cam;
      while ((cam = cityAttrRe.exec(noScriptHtml))) cityParts.push(norm(cam[2] != null ? cam[2] : cam[3]));
      var cityRe = new RegExp("(^|[^\\p{L}\\p{N}])" + wantCity.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^\\p{L}\\p{N}]|$)", "iu");
      var cityFound = cityParts.some(function (p) { return cityRe.test(p); });
      if (!cityFound) add(BLOCK, "city-missing",
        "It never names " + wantCity + ", the city Seba asked for.",
        "Nunca nombra " + wantCity + ", la ciudad que Seba pidió.",
        "Name " + wantCity + " on the page — in the hero, a service-area line or the contact section — spelled exactly that way, in the visible text and in both language versions (data-en and data-es).",
        []);
    }

    /* 13. a service name in the wrong language variant.
       Run 17 (Dec 19, 2026): prompt 6 (English landscaping build)
       shipped "Mantenimiento de Césped" and "Paisajismo Rígido" as
       English service names, also in the hero chips. The mechanism
       is the fill, not the app: templates' bi() takes the en variant
       only from the fill's en field (es falls back to en, never the
       reverse, and a service with no en name is dropped before
       render), and t2() renders the en variant as the text — so
       Spanish sitting in the en slot is what the model wrote there.
       This rule reads the name pairs (data-en / data-es) inside the
       services section and fires only on strong evidence: the
       variant the site's default language renders carries at least
       two markers of the OTHER language (a Spanish-accented word, a
       closed-class function word, or an unambiguous trade word of
       that language) while the other variant carries fewer. A name
       identical in both languages — a proper noun, a brand, a
       loanword like "Pastelitos" — scores the same on both sides
       and can never fire; a single stray marker cannot fire either.
       Run 18 (Dec 19, 2026): the identical-pair exemption had one
       hole — prompt 4 shipped "Estilo de Cabello y Secado con Aire
       Caliente" in BOTH slots of an English site, and equal scores
       meant no fire. A full descriptive phrase is not a proper-noun
       shape: proper nouns and brands do not carry several function
       words of the other language AND one of its trade words ("De
       La Cruz Lawn Care" has the function words de/la but no Spanish
       trade word; "El Paso" has one function word; "Pastelitos"
       has none). So an identical pair now fires when the string
       itself carries at least two DISTINCT function words of the
       other language plus at least one of its trade words. Pairs
       that merely score equal without being identical (the model
       wrote two different Spanish names) stay unflagged: that is
       still the precision-over-recall call from run 17. */
    (function () {
      var lm = /<html lang="(en|es)"/.exec(html);
      var siteLang = lm ? lm[1] : "";
      if (!siteLang) return;
      var secAt = html.indexOf('id="services"');
      if (secAt < 0) return;
      var secEnd = html.indexOf("<section", secAt + 10);
      var sec = html.slice(secAt, secEnd < 0 ? undefined : secEnd);
      var ES_FN = ["de", "del", "la", "el", "los", "las", "y", "con", "para", "por"];
      var ES_TW = ["mantenimiento", "paisajismo", "césped", "cesped", "jardinería", "jardineria", "limpieza", "pintura", "plomería", "plomeria", "techado", "poda", "riego", "cercas", "uñas", "pestañas", "cabello", "pasteles", "repostería", "reposteria"];
      var EN_FN = ["the", "and", "of", "for", "with"];
      var EN_TW = ["lawn", "care", "cleaning", "repair", "removal", "service", "services", "design", "installation", "maintenance", "grooming", "detailing", "washing", "pressure", "hair", "nails", "roofing", "plumbing", "painting", "mowing", "trimming", "landscaping"];
      function score(s, fn, tw, accent) {
        var t = " " + String(s || "").toLowerCase().replace(/\s+/g, " ") + " ";
        var n = 0, i, c = 0;
        if (accent && /[áéíóúñü]/.test(t)) n++;
        for (i = 0; i < fn.length; i++) if (t.indexOf(" " + fn[i] + " ") >= 0) c++;
        n += Math.min(c, 2);
        c = 0;
        for (i = 0; i < tw.length; i++) if (t.indexOf(" " + tw[i] + " ") >= 0) c++;
        n += Math.min(c, 2);
        return n;
      }
      function dec(s) {
        return String(s || "").replace(/&quot;/g, "\"").replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
      }
      /* Run 18: raw counts for the identical-pair branch — score()
         caps each family, which is right for the comparison test but
         hides the difference between "De La Cruz" (two function
         words, no trade word) and a full descriptive phrase. */
      function fnDistinct(s, fn) {
        var t = " " + String(s || "").toLowerCase().replace(/\s+/g, " ") + " ";
        var n = 0;
        for (var i = 0; i < fn.length; i++) if (t.indexOf(" " + fn[i] + " ") >= 0) n++;
        return n;
      }
      function twHits(s, tw) {
        var t = " " + String(s || "").toLowerCase().replace(/\s+/g, " ") + " ";
        var n = 0;
        for (var i = 0; i < tw.length; i++) if (t.indexOf(" " + tw[i] + " ") >= 0) n++;
        return n;
      }
      var re = /data-en="([^"]*)"\s+data-es="([^"]*)"/g, mm, seen = {};
      while ((mm = re.exec(sec))) {
        var en = dec(mm[1]), es = dec(mm[2]), key = en + "||" + es, bad = null;
        if (!en || !es || seen[key]) continue;
        seen[key] = 1;
        if (siteLang === "en") {
          var enEs = score(en, ES_FN, ES_TW, true);
          if (enEs >= 2 && enEs > score(es, ES_FN, ES_TW, true)) bad = en;
        } else {
          var esEn = score(es, EN_FN, EN_TW, false);
          if (esEn >= 2 && esEn > score(en, EN_FN, EN_TW, false)) bad = es;
        }
        if (!bad) {
          /* Run 18: the identical-pair branch. The comparison above
             can never fire when both slots carry the same string;
             a descriptive phrase of the other language sitting in
             both slots is the defect, told apart from a proper noun
             by its function words plus a trade word. */
          var samePair = en.replace(/\s+/g, " ").trim().toLowerCase() === es.replace(/\s+/g, " ").trim().toLowerCase();
          if (samePair) {
            if (siteLang === "en") { if (fnDistinct(en, ES_FN) >= 2 && twHits(en, ES_TW) >= 1) bad = en; }
            else if (fnDistinct(es, EN_FN) >= 2 && twHits(es, EN_TW) >= 1) bad = es;
          }
        }
        if (bad) add(BLOCK, "service-name-language",
          "A service name is written in the wrong language for this site: \"" + bad + "\".",
          "Un nombre de servicio está en el idioma equivocado para este sitio: \"" + bad + "\".",
          "Rewrite the service name \"" + bad + "\" in the site's own language in that language's version (the other language's version keeps its own translation). Real proper nouns and brand names stay exactly as they are.",
          [bad]);
      }
    })();

    /* 14. a sample build with services but no prices anywhere.
       Run 20 (Dec 19, 2026): run 19 prompt 2 shipped READY with
       services and zero price cards. A sample's whole offer is
       example prices — the fill schema promises 3 to 5 example
       starting prices on a sample build, and the example-prices
       label machinery (rules in templates) exists to carry them —
       so a sample with no price amount anywhere is an unfinished
       sample, not a legitimate variant: the fix loop can add the
       example prices, which is exactly what this block asks for.
       Client builds are untouched (their prices are the client's
       business, and rule 3 already guards invented ones), and a
       sample carrying prices in any form — a prices list, or
       prices riding on the services alone — shows an amount in its
       text or attributes and never fires. A words-only price
       ("Call for quote") carries no amount and fires on purpose:
       on a sample that is the same gap wearing words. */
    /* R34 (Dec 21, 2026): the services surface is wider than
       one id. Run 41's bakery and cleaning pages carried no
       id="services" the old test could see, and shipped with
       no prices at all. A section whose id or class names
       services, pricing, a menu or products — or a heading
       that says so — is a services surface too. */
    var svcSurface34 = html.indexOf('id="services"') >= 0 ||
      /<(?:section|div)[^>]+(?:id|class)="[^"]*(?:service|servicio|pricing|prices|menu|product)/i.test(html) ||
      (function () { var hm = /<h[23][^>]*>([^<]{2,60})<\/h[23]>/gi, hx; while ((hx = hm.exec(html))) { if (/\b(?:services|servicios|our menu|menu|prices|precios|products|productos|specials|especiales)\b/i.test(hx[1])) return true; } return false; })();
    if (mode === "demo" && svcSurface34 && !/\$\s?\d/.test(tp.visible) && !/\$\s?\d/.test(tp.attrs.join(" "))) add(BLOCK, "no-prices",
      "This sample shows services but no prices at all. A sample needs example prices.",
      "Esta muestra muestra servicios pero ningún precio. Una muestra necesita precios de ejemplo.",
      "Add 3 to 5 example starting prices for the services (each marked as a starting price, 'From $…' / 'Desde $…'), the way a finished sample shows them. Keep the 'Sample design by Seba Sites' label on the page.",
      []);

    /* 15. a location printed on the page contradicts the requested
       city's state. Run 26 (Dec 20, 2026): prompt 2 asked for a
       mobile detailing site in Miramar, and the fill's service
       area shipped "Miramar, Mobile, AL" — the prompt's "mobile,
       they come to you" read as Mobile, Alabama — while the
       header correctly said Miramar, FL. How much of the prompt
       reaches this checker: the app passes the city Seba asked
       for as opts.city (parsed from his own words, the same value
       rule 12 uses), never the prompt text itself — so this rule
       anchors on the state the page ITSELF pairs with that city
       and blocks when another city+state pair printed on the
       page names a different state: the internal contradiction
       is what fires, which is exactly the shipped shape. It
       reads only "City, ST" and "City, State" pairs in the
       page's visible text and data-en/data-es attributes, the
       parts rule 12 reads. Narrow by construction: no requested
       city, or the page never pairs it with a state, and the
       rule does not run; several cities of the SAME state share
       the anchor state and pass; a conflicting pair Seba himself
       supplied in the facts is exempt (he named it, the same
       exemption prepPlace's far-place rule uses); state codes
       match uppercase after a comma, the shape addresses and
       service-area lines actually print, so a lowercase word
       that happens to be a code ("in", "or", "me") cannot fire
       it. Stated limit: a business that genuinely serves two
       states reads as a contradiction unless Seba's own facts
       name the second state — his facts win, the page alone
       does not get to invent a second state. */
    (function () {
      var want = norm(opts.city || "");
      if (!want) return;
      var STATES = { AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado", CT: "Connecticut", DE: "Delaware", FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa", KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland", MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont", VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming", DC: "District of Columbia" };
      var NAME2CODE = {};
      Object.keys(STATES).forEach(function (cd) { NAME2CODE[STATES[cd].toLowerCase()] = cd; });
      var parts = [tp.visible];
      var bare = html.replace(/<script\b[\s\S]*?<\/script>/gi, " ").replace(/<style\b[\s\S]*?<\/style>/gi, " ");
      var attrRe = /\bdata-e(?:n|s)\s*=\s*("([^"]*)"|'([^']*)')/gi, am;
      while ((am = attrRe.exec(bare))) parts.push(norm(am[2] != null ? am[2] : am[3]));
      var codeRe = /([A-Z][A-Za-zÀ-ÿ'’.-]+(?: [A-Z][A-Za-zÀ-ÿ'’.-]+){0,2}), ([A-Z]{2})\b/g;
      /* state names match as an exact alternation, longest first,
         so a word that is not a state ("Mobile", "Service") can
         never be swallowed as half of a pair and hide the real
         one behind it */
      var nameAlt = Object.keys(STATES).map(function (cd) { return STATES[cd].replace(/ /g, "\\s"); }).sort(function (a, b) { return b.length - a.length; }).join("|");
      var nameRe = new RegExp("([A-Z][A-Za-zÀ-ÿ'’.-]+(?: [A-Z][A-Za-zÀ-ÿ'’.-]+){0,2}), (" + nameAlt + ")\\b", "gi");
      var pairs = [];
      parts.forEach(function (part) {
        var m;
        codeRe.lastIndex = 0;
        while ((m = codeRe.exec(part))) { if (STATES[m[2]]) pairs.push({ city: m[1], state: m[2], text: m[0] }); }
        nameRe.lastIndex = 0;
        while ((m = nameRe.exec(part))) { var cd = NAME2CODE[m[2].toLowerCase().replace(/\s+/g, " ")]; if (cd) pairs.push({ city: m[1], state: cd, text: m[0] }); }
      });
      var wantLow = want.toLowerCase(), anchor = null;
      var namesCity = function (p) { var c = p.city.toLowerCase(); return c === wantLow || c.slice(-(wantLow.length + 1)) === " " + wantLow; };
      pairs.forEach(function (p) { if (!anchor && namesCity(p)) anchor = p.state; });
      if (!anchor) return;
      var bad = pairs.filter(function (p) { return p.state !== anchor && facts.indexOf(p.text.toLowerCase()) < 0; });
      if (bad.length) add(BLOCK, "state-conflict",
        "A location on the page names a different state than " + want + ", " + anchor + ": \"" + bad[0].text + "\".",
        "Un lugar en la página nombra un estado distinto al de " + want + ", " + anchor + ": \"" + bad[0].text + "\".",
        "Fix the location text so every city named on the page sits in " + anchor + ", the state of " + want + " — the service area names cities in the same state, spelled the same way everywhere (hero, service area, contact).",
        bad.map(function (p) { return p.text; }));
    })();

    return { issues: issues, mode: mode };
  }

  /* ---------------- live layer: the probe that runs inside the site ---------------- */
  /* NOTE: probe() is stringified and injected; it must not use anything from outside. */
  function probe(cfg) {
    var EN_WORDS = ("the and your our with for you we get free call book now more from today service services home drag wipe price prices clean cleaning dirty " +
      "driveway driveways roof roofs house wash washing floor floors deck decks pool garage sealing sidewalk size standard large estate before after menu contact " +
      "about see view learn quote estimate schedule request send submit name phone email message open closed hours monday saturday sunday every each " +
      "kitchen bath bathroom remodel remodeling paint painting tile tree trees lawn fence repair repairs work our team years new best how what why where when who").split(" ");
    var ES_WORDS = ("el la los las de del y tu su sus con para por que en un una mi nuestro nuestra nuestros gratis llamar llama reserva reservar precio precios " +
      "limpio limpieza sucio casa techo techos entrada piso piscina garaje lavado servicio servicios desde hoy ahora antes despues después más mas cómo como qué " +
      "es son está esta este estos hacemos nosotros cotiza cotizar estimado nombre teléfono telefono correo mensaje enviar ver").split(" ");
    var SPANGLISH = ["wipe", "booking", "book", "click", "free", "quote", "deal", "drag", "now", "today", "call", "estimate", "schedule"];
    var out = { vw: innerWidth, errors: [], font: [], untranslated: [], spanglish: [], desde: [], edge: [], overflow: 0,
      photos: 0, heroPhoto: false, brokenImgs: [], brokenHero: [], clipped: [], toggleFound: false, toggleVis: false, stickyCall: false, sideBySide: 0, toggle: false, langAttr: "", sectionVoids: [],
      enStuck: [], logoBad: [], gridVoid: [], wmCenter: null };
    /* R33 (Dec 21, 2026): the together veil's giant name,
       caught while the opening still stands — it is gone
       within ~2s, long before run() measures anything. The
       veil is built synchronously by the page's own runtime
       during parse and this probe rides at the end of the
       body, so the layer is here now. Recorded as the name's
       center point inside the hero photo's box (fractions),
       when both exist; liveIssues judges the center region. */
    try {
      var veil0 = document.querySelector(".intro-together .wm");
      var heroImg0 = document.querySelector(".hero-p img, .hero img");
      if (veil0 && heroImg0) {
        var vr0 = veil0.getBoundingClientRect(), ir0 = heroImg0.getBoundingClientRect();
        /* judged only over a FULL-BLEED hero photo (the poster
           shape, run 40's fault): on a split hero the screen-
           centered name stands over the page's own copy column
           as much as over the photo, and the photo's center is
           not where the name lands */
        if (vr0.width > 0 && ir0.width >= innerWidth * 0.8 && ir0.height > 0) out.wmCenter = { cx: (vr0.left + vr0.width / 2 - ir0.left) / ir0.width, cy: (vr0.top + vr0.height / 2 - ir0.top) / ir0.height };
      }
    } catch (e) {}

    function vis(el) {
      if (!el || !el.getClientRects || !el.getClientRects().length) return false;
      var cs = getComputedStyle(el);
      return cs.visibility !== "hidden" && cs.display !== "none" && parseFloat(cs.opacity || "1") > 0.05;
    }
    function inTicker(el) {
      for (var p = el; p && p !== document.body; p = p.parentElement) {
        var cs = getComputedStyle(p);
        if (/hidden|clip|auto|scroll/.test(cs.overflowX + " " + cs.overflow) && p.scrollWidth > p.clientWidth + 40) return true;
        if (cs.position === "fixed") return true;
      }
      return false;
    }
    function brandish(el) {
      for (var p = el; p && p !== document.body; p = p.parentElement) {
        if (p.getAttribute && (p.getAttribute("translate") === "no" || /brand|logo|wordmark/i.test(p.className && p.className.baseVal != null ? p.className.baseVal : (p.className || "")))) return true;
      }
      return false;
    }
    function collectTexts() {
      var list = [];
      var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
      while ((n = tw.nextNode())) {
        var t = n.nodeValue.replace(/\s+/g, " ").trim();
        if (!t || t.length < 2) continue;
        var el = n.parentElement;
        if (!el || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|SVG)$/i.test(el.tagName) || el.closest("svg")) continue;
        if (!vis(el) || brandish(el)) continue;
        list.push(t);
      }
      document.querySelectorAll("[placeholder],[aria-label],img[alt],[title],input[type=submit],input[type=button]").forEach(function (el) {
        if (brandish(el)) return;
        /* Run 35 (Dec 21, 2026): the attribute pass now asks
           for the same visibility the text-node pass above
           already required. It used to collect labels from
           every element in the document — including chrome
           that is not on screen in this version at all (the
           phone bar on a desktop check, the desktop nav on a
           phone check) — and judge the language version by
           strings no reader of that version ever meets. A
           version is now judged by what its reader actually
           gets: visible text and the labels of visible
           elements. */
        if (!vis(el)) return;
        ["placeholder", "aria-label", "alt", "title"].forEach(function (a) { var v = el.getAttribute(a); if (v && v.trim().length > 1) list.push(v.trim()); });
        if (/^(submit|button)$/i.test(el.type || "") && el.value) list.push(el.value.trim());
      });
      document.querySelectorAll("select option").forEach(function (o) { var t = (o.textContent || "").trim(); if (t) list.push(t); });
      return list;
    }
    function words(s) { return (s.toLowerCase().match(/[a-záéíóúñü']+/g) || []); }
    function isEnglish(s, brandWords) {
      if (/^\S+@\S+$/.test(String(s).trim())) return false; /* Claude, Dec 24: "contact@name.com" is an address, not untranslated text */
      var w = words(s).filter(function (x) { return brandWords.indexOf(x) < 0; });
      if (!w.length) return false;
      var en = 0, es = 0;
      w.forEach(function (x) {
        var y = x.replace(/s$/, "");
        if (EN_WORDS.indexOf(x) >= 0 || EN_WORDS.indexOf(y) >= 0) en++;
        if (ES_WORDS.indexOf(x) >= 0) es++;
      });
      return en >= 1 && es === 0 && (w.length > 1 || w[0].length > 3);
    }
    function findToggle(code) {
      var re = code === "es" ? /^(es|esp|español|espanol|spanish)$/i : /^(en|eng|english|inglés|ingles)$/i;
      var cands = document.querySelectorAll("button,a,[role=button],[role=tab],label,[data-lang],[data-set-lang],[data-l]");
      for (var i = 0; i < cands.length; i++) {
        var el = cands[i], t = (el.textContent || "").trim();
        var dl = el.getAttribute("data-lang") || el.getAttribute("data-set-lang") || el.getAttribute("data-l") || "";
        if (re.test(t) || dl.toLowerCase() === code) return el;
      }
      return null;
    }
    function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

    function measureLayout() {
      var vw = innerWidth, vh = innerHeight;
      out.overflow = Math.max(0, document.documentElement.scrollWidth - vw);
      /* text touching the screen edge */
      var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, seen = [];
      while ((n = tw.nextNode())) {
        if (!n.nodeValue.trim()) continue;
        var el = n.parentElement;
        if (!el || seen.indexOf(el) >= 0 || !vis(el) || inTicker(el)) continue;
        seen.push(el);
        var r = document.createRange(); r.selectNodeContents(n);
        var b = r.getBoundingClientRect();
        if (b.width < 2 || b.bottom + scrollY < 0) continue;
        if (b.left < 0 || b.right > vw) continue; /* off screen: a carousel; sideways scroll has its own check */
        if (b.left < 8 || b.right > vw - 8) out.edge.push(n.nodeValue.trim().slice(0, 60));
        if (out.edge.length > 6) break;
      }
      /* photos */
      var area = vw * vh;
      document.querySelectorAll("img").forEach(function (im) {
        var src = im.currentSrc || im.src || "";
        if (im.complete && im.naturalWidth === 0 && src) {
          out.brokenImgs.push(src.slice(0, 90));
          /* R34: a broken photo inside the hero or a slider /
             showcase is the run-41 black void — tag it so the
             live issues can block on it by name. */
          var cxEl = im, hops = 0;
          while (cxEl && hops < 5) {
            var cnm = ((cxEl.className && cxEl.className.baseVal !== undefined ? cxEl.className.baseVal : cxEl.className) || "") + " " + (cxEl.id || "");
            if (/hero|slider|showcase|story|gallery|slide|track/i.test(cnm)) { out.brokenHero.push(src.slice(0, 90)); break; }
            cxEl = cxEl.parentElement; hops++;
          }
          return;
        }
        if (/\.svg(\?|$)|^data:image\/svg/i.test(src)) return;
        if (im.naturalWidth >= 500 && vis(im)) {
          out.photos++;
          var r = im.getBoundingClientRect();
          if (r.top + scrollY < vh && r.width * r.height >= area * 0.12) out.heroPhoto = true;
        }
      });
      document.querySelectorAll("video").forEach(function (v) {
        if (!vis(v)) return; out.photos++;
        var r = v.getBoundingClientRect(); if (r.top + scrollY < vh && r.width * r.height >= area * 0.12) out.heroPhoto = true;
      });
      document.querySelectorAll("body *").forEach(function (el) {
        var bg = getComputedStyle(el).backgroundImage;
        if (!bg || bg === "none" || !/url\(/.test(bg)) return;
        if (!/\.(jpe?g|png|webp|avif)|images\.pexels\.com|data:image\/(jpeg|png|webp)/i.test(bg)) return;
        if (!vis(el)) return;
        out.photos++;
        var r = el.getBoundingClientRect();
        if (r.top + scrollY < vh && r.width * r.height >= area * 0.12) out.heroPhoto = true;
      });
      /* R34-BEGIN livemeasures (Dec 21, 2026): run 41's two
         rendered faults the older measures could not see.
         (a) The EN/ES toggle AS RENDERED: run 41's bakery
         buttons existed in code but were not visible or
         clickable in the header — findToggle finds code, this
         judges the render. (b) Text clipped at a card's edge:
         a leaf element whose own words overflow a fixed box
         with hidden overflow and no ellipsis — the mid-word
         cut in the cleaning page's service text. Tickers and
         carousels clip on purpose and are excluded. */
      try {
        var tb34 = findToggle("es") || findToggle("en");
        if (tb34) {
          out.toggleFound = true;
          var tr34 = tb34.getBoundingClientRect();
          var hit34 = (tr34.width > 0 && tr34.height > 0) ? document.elementFromPoint(tr34.left + tr34.width / 2, tr34.top + tr34.height / 2) : null;
          var covered34 = !!(hit34 && hit34 !== tb34 && !tb34.contains(hit34));
          out.toggleVis = !!(vis(tb34) && tr34.width >= 12 && tr34.height >= 8 && !covered34);
        }
      } catch (e34) {}
      /* the clip judgment needs true text metrics: when the
         page's fonts failed to load, fallback metrics widen
         every line and fixed boxes overflow spuriously — the
         font rules already block that page on its own. */
      var clip34 = [];
      if (!out.font.length) document.querySelectorAll("p,li,span,div,figcaption,td").forEach(function (el) {
        if (clip34.length >= 4 || !vis(el) || inTicker(el)) return;
        var own34 = "";
        for (var cn34 = 0; cn34 < el.childNodes.length; cn34++) { var nd34 = el.childNodes[cn34]; if (nd34.nodeType === 3) own34 += nd34.nodeValue; }
        own34 = own34.trim();
        if (own34.length < 20) return;
        var cs34 = getComputedStyle(el);
        if (!/hidden|clip/.test(cs34.overflowX + " " + cs34.overflowY)) return;
        if (cs34.textOverflow === "ellipsis") return;
        var exH34 = el.scrollHeight - el.clientHeight, exW34 = el.scrollWidth - el.clientWidth;
        if (exH34 > Math.max(18, el.clientHeight * 0.4) || exW34 > Math.max(18, el.clientWidth * 0.25)) clip34.push(own34.slice(0, 60));
      });
      out.clipped = clip34;
      /* R34-END livemeasures */
      /* side-by-side content blocks (a real desktop layout has them) */
      document.querySelectorAll("body *").forEach(function (el) {
        var kids = [].filter.call(el.children, function (k) { return vis(k) && k.getBoundingClientRect().width >= 160 && getComputedStyle(k).position !== "absolute" && getComputedStyle(k).position !== "fixed"; });
        if (kids.length < 2) return;
        var r0 = kids[0].getBoundingClientRect(), r1 = kids[1].getBoundingClientRect();
        if (Math.abs(r0.top - r1.top) < 6 && Math.abs(r0.left - r1.left) > 100) out.sideBySide++;
      });
      /* R32-BEGIN sectionvoid: Run 39 (Dec 21, 2026): the ready
         landscaping site carried two sections whose content
         hugged the left while the rest of the section's width
         stood empty — a contact grid waiting on a photo that
         had not loaded, a timeline whose text capped at 34em.
         No measure judged a section's FILL. At desktop width,
         for each wide, tall section, the union span of what
         the reader actually sees — TEXT extents (line boxes,
         not element boxes: a full-width block whose text is
         capped at 34em still hugs the left) plus media, form
         and figure boxes — is compared with the section's own
         width: content covering under ~55% of the width AND
         hugging the left edge (a centered narrow column is a
         design, not a void, and is not judged) is a void. The
         contact photo counts once it has actually loaded (the
         .ld mark or a settled img), never while it is still
         in flight — an in-flight photo is the oversized-hole
         rules' business, not this one's. */
      if (vw >= 900) {
        document.querySelectorAll("section").forEach(function (sec) {
          var sr = sec.getBoundingClientRect();
          if (sr.width < 700 || sr.height < 240) return;
          var minL = Infinity, maxR = -Infinity, leaves = 0;
          var grow = function (r) {
            if (r.width < 30 || r.height < 6) return;
            if (r.left < minL) minL = r.left;
            if (r.right > maxR) maxR = r.right;
            leaves++;
          };
          var tw = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT, null), tn;
          while ((tn = tw.nextNode())) {
            if (!tn.nodeValue.trim()) continue;
            var pel = tn.parentElement;
            if (!pel || !vis(pel)) continue;
            var rg = document.createRange(); rg.selectNodeContents(tn);
            grow(rg.getBoundingClientRect());
          }
          sec.querySelectorAll("img,figure,form,video,canvas,svg").forEach(function (el) {
            if (!vis(el)) return;
            grow(el.getBoundingClientRect());
          });
          sec.querySelectorAll(".c-photo").forEach(function (cp) {
            var im = cp.querySelector("img");
            var loaded = cp.classList.contains("ld") || (im && im.complete && im.naturalWidth > 0);
            if (!loaded || !vis(cp)) return;
            grow(cp.getBoundingClientRect());
          });
          /* a void is a section with SUBSTANTIAL content all
             hugging one side — at least six visible pieces.
             A short list (one price row in a two-column grid)
             is a short list, not a void, and is never judged. */
          if (leaves < 6 || minL === Infinity) return;
          if ((maxR - minL) < sr.width * 0.55 && (minL - sr.left) < sr.width * 0.12) {
            out.sectionVoids.push((sec.id || (typeof sec.className === "string" && sec.className) || "section") + " (" + Math.round((maxR - minL) / sr.width * 100) + "% filled)");
          }
        });
      }
      /* R32-END sectionvoid */
      /* R33-BEGIN livemeasures (Dec 21, 2026): three measures
         run 40 asked for. (1) The H1's page position, recorded
         only at the top of the page: poster and showcase
         heroes pushed it below the first viewport on 4 builds.
         (2) The wordmark, judged as a reader meets it: the
         name text outside any aria-hidden subtree must equal
         the aria-label, and the mark chip's box must not reach
         into the name's box. (3) The poster services grid's
         last row: one visible card alone in a row, narrower
         than half the grid, is the stranded 3+1 row. */
      if (out.h1Top === undefined && scrollY < 4) {
        var h1m = document.querySelector("h1");
        if (h1m) { out.h1Top = Math.round(h1m.getBoundingClientRect().top + scrollY); out.vh = vh; }
      }
      document.querySelectorAll(".wm").forEach(function (wm) {
        var label = (wm.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim();
        if (!label || out.logoBad.length > 4) return;
        var visText = "";
        var tw2 = document.createTreeWalker(wm, NodeFilter.SHOW_TEXT, { acceptNode: function (nd) { for (var p = nd.parentElement; p && p !== wm; p = p.parentElement) { if (p.getAttribute && p.getAttribute("aria-hidden") === "true") return NodeFilter.FILTER_REJECT; } return NodeFilter.FILTER_ACCEPT; } });
        var nn2;
        while ((nn2 = tw2.nextNode())) visText += nn2.nodeValue;
        visText = visText.replace(/\s+/g, " ").trim();
        if (visText !== label) { out.logoBad.push(label + " renders as '" + visText + "'"); return; }
        var mk = wm.querySelector(".wm-mark"), nmEl = wm.querySelector(".wm-name");
        if (mk && nmEl) {
          var mr = mk.getBoundingClientRect(), nr = nmEl.getBoundingClientRect();
          if (mr.width > 0 && nr.width > 0 && mr.right > nr.left + 1) out.logoBad.push(label + " (the mark overlaps the name)");
        }
      });
      if (vw >= 900) {
        document.querySelectorAll(".cards").forEach(function (g) {
          var cards = [].filter.call(g.children, function (k) { return vis(k); });
          if (cards.length < 4) return;
          var rowsM = {};
          cards.forEach(function (k) { var t = Math.round(k.getBoundingClientRect().top); (rowsM[t] = rowsM[t] || []).push(k); });
          var tops = Object.keys(rowsM).map(Number).sort(function (a, b) { return a - b; });
          if (tops.length < 2) return;
          var firstRow = rowsM[tops[0]], lastRow = rowsM[tops[tops.length - 1]];
          if (firstRow.length >= 2 && lastRow.length === 1) {
            var cw = lastRow[0].getBoundingClientRect().width, gw = g.getBoundingClientRect().width;
            if (gw > 0 && cw < gw * 0.5) out.gridVoid.push(cards.length + " cards: the last row holds one card " + Math.round(cw) + "px wide in a " + Math.round(gw) + "px grid");
          }
        });
      }
      /* R33-END livemeasures */
    }
    function stickyCallCheck() {
      var els = document.querySelectorAll("body *");
      for (var i = 0; i < els.length; i++) {
        var el = els[i], cs = getComputedStyle(el);
        if (cs.position !== "fixed" && cs.position !== "sticky") continue;
        if (!vis(el)) continue;
        var r = el.getBoundingClientRect();
        if (r.bottom <= 0 || r.top >= innerHeight) continue;
        if (el.matches("a[href^='tel:'],a[href*='wa.me']") || el.querySelector("a[href^='tel:'],a[href*='wa.me']")) return true;
      }
      return false;
    }
    function fontCheck() {
      var targets = [document.querySelector("h1"), document.querySelector("h2"), document.body];
      var GENERIC = ["serif", "sans-serif", "monospace", "cursive", "fantasy", "system-ui", "ui-serif", "ui-sans-serif", "-apple-system", "blinkmacsystemfont"];
      var SYSTEM = ["arial", "helvetica", "helvetica neue", "georgia", "times", "times new roman", "verdana", "tahoma", "trebuchet ms", "segoe ui"];
      var faces = []; try { document.fonts.forEach(function (f) { faces.push({ fam: f.family.replace(/["']/g, "").trim().toLowerCase(), st: f.status }); }); } catch (e) {}
      targets.forEach(function (el) {
        if (!el) return;
        var fam = getComputedStyle(el).fontFamily.split(",")[0].replace(/["']/g, "").trim().toLowerCase();
        if (!fam || GENERIC.indexOf(fam) >= 0 || SYSTEM.indexOf(fam) >= 0) return;
        var ok = faces.some(function (f) { return f.fam === fam && f.st === "loaded"; });
        if (!ok) out.font.push(fam + " (" + el.tagName.toLowerCase() + ")");
      });
    }

    async function run() {
      try { await Promise.race([document.fonts.ready, sleep(6000)]); } catch (e) {}
      await sleep(cfg.settleMs || 1500);
      /* load the faces the headings need, then judge */
      try {
        var h1 = document.querySelector("h1");
        if (h1) { var cs = getComputedStyle(h1); await Promise.race([document.fonts.load(cs.fontWeight + " 40px " + cs.fontFamily), sleep(4000)]); }
      } catch (e) {}
      fontCheck();
      /* walk the page once so lazy photos load and scroll reveals fire */
      var H = document.documentElement.scrollHeight, steps = 0;
      for (var y = 0; y < H && steps < 30; y += Math.round(innerHeight * 0.8), steps++) { scrollTo(0, y); await sleep(140); }
      scrollTo(0, 0);
      await sleep(900);
      measureLayout();
      if (cfg.phone) {
        out.stickyCall = stickyCallCheck(); /* R35: judged at the top too — a bar that hides itself on scroll-down is still a bar the visitor gets */
        scrollTo(0, Math.min(1400, document.documentElement.scrollHeight));
        await sleep(700);
        out.stickyCall = out.stickyCall || stickyCallCheck();
        scrollTo(0, 0);
        await sleep(200);
      }
      if (cfg.lang) {
        var brandWords = (cfg.brand || "").toLowerCase().match(/[a-záéíóúñü']+/g) || [];
        var esBtn = findToggle("es"), enBtn = findToggle("en");
        out.toggle = !!esBtn;
        out.initialLang = document.documentElement.lang || "";
        if (esBtn) {
          if (enBtn && enBtn !== esBtn) { enBtn.click(); await sleep(500); }
          var enTexts = collectTexts();
          esBtn.click(); await sleep(900);
          out.langAttr = document.documentElement.lang || "";
          var esTexts = collectTexts();
          var enSet = {}; enTexts.forEach(function (t) { enSet[t] = 1; });
          esTexts.forEach(function (t) {
            if (enSet[t] && isEnglish(t, brandWords)) out.untranslated.push(t.slice(0, 70));
            var w = words(t);
            SPANGLISH.forEach(function (s) { if (w.indexOf(s) >= 0 && brandWords.indexOf(s) < 0 && !enSet[t]) out.spanglish.push(t.slice(0, 70)); });
            if (/\$\s?\d[\d.,]*\s*desde\b/i.test(t)) out.desde.push(t.slice(0, 50));
          });
          document.querySelectorAll("body *").forEach(function (el) {
            if (!vis(el) || el.children.length > 3) return;
            var it = (el.innerText || "").replace(/\s+/g, " ").trim();
            if (it.length < 40 && /\$\s?\d[\d.,]*\s*desde\b/i.test(it)) out.desde.push(it);
          });
          var dedupe = function (a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }).slice(0, 30); };
          out.untranslated = dedupe(out.untranslated); out.spanglish = dedupe(out.spanglish); out.desde = dedupe(out.desde);
          /* R33 (Dec 21, 2026): the reverse pass. The checks
             above judge the SPANISH view; run 40's pizzeria
             failed the other way — the page loaded in Spanish
             and its ENGLISH view kept the Spanish headline and
             body (only the nav swapped). On a Spanish-default
             page, the texts collected in the English view must
             not read as plain Spanish sentences: 4+ words,
             2+ Spanish function words, no English ones. Short
             strings and dish names stay out — a name is a name
             in both languages. */
          if (out.initialLang === "es") {
            enTexts.forEach(function (t) {
              var w = words(t).filter(function (x) { return brandWords.indexOf(x) < 0; }), e = 0, sp = 0; /* Claude, Dec 24: a Spanish business name is not untranslated text */
              w.forEach(function (x) { if (EN_WORDS.indexOf(x) >= 0) e++; if (ES_WORDS.indexOf(x) >= 0) sp++; });
              if (e === 0 && ((w.length >= 6 && sp >= 2) || (w.length >= 4 && sp >= 3))) out.enStuck.push(t.slice(0, 70)); /* Claude, Dec 24: a dish name like "Arroz con Pollo y Guayaba" is a name, not untranslated text */
            });
            out.enStuck = dedupe(out.enStuck);
          }
          if (enBtn && enBtn !== esBtn) enBtn.click(); else esBtn.click();
        }
      }
      out.errors = (window.__qcErr || []).filter(function (e) { return !/localStorage|sessionStorage|SecurityError|cookie|ResizeObserver loop/i.test(e); }).slice(0, 6);
      parent.postMessage({ __animatorQc: cfg.token, data: out }, "*");
    }
    if (document.readyState === "complete") run(); else addEventListener("load", function () { run(); });
  }

  var ERR_CATCHER = "<script>window.__qcErr=[];addEventListener('error',function(e){var t=e.target;window.__qcErr.push(t&&t!==window&&(t.src||t.href)?'failed to load '+(t.src||t.href):String(e.message||'error'))},true);addEventListener('unhandledrejection',function(e){window.__qcErr.push('promise: '+String(e.reason&&e.reason.message||e.reason))});<\/script>";

  function withProbe(html, cfg) {
    var probeJs = "<script>(" + probe.toString() + ")(" + JSON.stringify(cfg) + ");<\/script>";
    var h = /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, function (m) { return m + ERR_CATCHER; }) : ERR_CATCHER + html;
    return /<\/body\s*>/i.test(h) ? h.replace(/<\/body\s*>(?![\s\S]*<\/body)/i, probeJs + "</body>") : h + probeJs;
  }

  function liveOne(html, w, h, cfg, timeoutMs) {
    return new Promise(function (resolve) {
      var doc = root.document;
      if (!doc) { resolve(null); return; }
      var token = "qc" + Math.random().toString(36).slice(2);
      cfg.token = token;
      var fr = doc.createElement("iframe");
      fr.setAttribute("sandbox", "allow-scripts");
      fr.setAttribute("aria-hidden", "true");
      fr.tabIndex = -1;
      fr.style.cssText = "position:fixed;left:0;top:0;width:" + w + "px;height:" + h + "px;opacity:0.01;pointer-events:none;z-index:-1;border:0";
      var done = false;
      function finish(data) {
        if (done) return; done = true;
        root.removeEventListener("message", onMsg);
        clearTimeout(timer);
        try { fr.parentNode && fr.parentNode.removeChild(fr); } catch (e) {}
        resolve(data);
      }
      function onMsg(ev) {
        if (ev.source !== fr.contentWindow) return;
        if (!ev.data || ev.data.__animatorQc !== token) return;
        finish(ev.data.data);
      }
      root.addEventListener("message", onMsg);
      var timer = setTimeout(function () { finish(null); }, timeoutMs);
      fr.srcdoc = withProbe(html, cfg);
      doc.body.appendChild(fr);
    });
  }

  function liveIssues(phone, desk) {
    var issues = [];
    function add(level, id, en, es, fix, ex) { issues.push({ level: level, id: id, en: en, es: es, fix: fix, examples: (ex || []).slice(0, 30) }); }
    var any = phone || desk;
    if (!any) return issues;
    var fonts = [].concat(phone ? phone.font : [], desk ? desk.font : []).filter(function (x, i, a) { return a.indexOf(x) === i; });
    if (fonts.length) add(BLOCK, "font-live",
      "The headline font does not actually load on the page.", "La fuente de los títulos no carga de verdad.",
      "These fonts did not load in the browser: " + fonts.join(", ") + ". Load them with a Google Fonts <link> in <head> (correct family names and weights) or switch to a font that is loaded.", fonts);
    var photos = Math.max(phone ? phone.photos : 0, desk ? desk.photos : 0);
    if (photos < 3) add(BLOCK, "no-photos",
      photos === 0 ? "There are no real photos on the site at all." : "There are only " + photos + " real photo(s) on the site.",
      photos === 0 ? "No hay ninguna foto real en el sitio." : "Solo hay " + photos + " foto(s) real(es) en el sitio.",
      "Use real photos: at least one large photo in the hero and at least 3 across the page (the business's own first, then Pexels). Drawn shapes, gradients or CSS patterns do not count as photos.", []);
    if (desk && !desk.heroPhoto && photos > 0) add(WARN, "hero-photo",
      "The first screen has no real photo.", "La primera pantalla no tiene foto real.",
      "Put a large real photo (or real video) in the hero, covering a big part of the first screen.", []);
    /* R34: hero/slider breakage blocks under its own name
       below; the generic list keeps the rest. */
    var brokenHero = [].concat(phone ? phone.brokenHero : [], desk ? desk.brokenHero : []).filter(function (x, i, a) { return a.indexOf(x) === i; });
    var broken = [].concat(phone ? phone.brokenImgs : [], desk ? desk.brokenImgs : []).filter(function (x, i, a) { return a.indexOf(x) === i; }).filter(function (x) { return brokenHero.indexOf(x) < 0; });
    if (broken.length) add(BLOCK, "broken-img",
      "Some pictures are broken and do not show.", "Algunas imágenes están rotas y no se ven.",
      "These image URLs fail to load. Replace them with working real photo URLs.", broken);
    if (phone && phone.overflow > 2) add(BLOCK, "overflow",
      "On a phone the page slides sideways.", "En el teléfono la página se mueve hacia los lados.",
      "Something is wider than a 390px phone screen (" + phone.overflow + "px too wide). Fix widths so nothing scrolls sideways; keep tickers inside overflow:hidden.", []);
    var edge = [].concat(phone ? phone.edge : [], desk ? desk.edge : []).filter(function (x, i, a) { return a.indexOf(x) === i; });
    if (edge.length) add(BLOCK, "edge",
      "Some text touches the edge of the screen.", "Hay texto pegado al borde de la pantalla.",
      "Give the header, logo and every section side padding of at least 20px on phones and 32px+ on desktop, so no text touches the screen edge.", edge);
    if (phone && !phone.stickyCall) add(BLOCK, "sticky-call",
      "On a phone there is no call button that stays on screen.", "En el teléfono no hay botón de llamar que se quede en pantalla.",
      "Add a sticky bottom bar on phones (max-width 820px) with Call (tel:) and Book or WhatsApp, always visible while scrolling.", []);
    var voids = [].concat(phone ? phone.sectionVoids : [], desk ? desk.sectionVoids : []).filter(function (x, i, a) { return a.indexOf(x) === i; });
    if (voids.length) add(BLOCK, "section-void",
      "A section's content hugs one side with the rest of its width empty.", "El contenido de una sección se pega a un lado y el resto de su ancho queda vacío.",
      "Lay the section out across its full width (columns or a grid that spans the section), so no wide section stands half empty:", voids);
    /* R33-BEGIN liveissues (Dec 21, 2026): run 40's live
       measures — the logo as rendered, the H1's fold line,
       the stranded grid row, the veil over the photo's
       center, and the English view of a Spanish page. */
    var logoBad = [].concat(phone ? phone.logoBad : [], desk ? desk.logoBad : []).filter(function (x, i, a) { return a.indexOf(x) === i; });
    if (logoBad.length) add(BLOCK, "logo-complete-live",
      "The logo's name does not render complete (a letter is hidden or the mark overlaps the name).", "El nombre del logo no se ve completo (una letra se esconde o la marca tapa el nombre).",
      "Keep the logo mark as its own small shape beside the name with clear space, never over a letter: the full business name must render as plain, complete text in the header and footer wordmarks.", logoBad);
    var foldHits = [];
    [["phone", phone], ["desktop", desk]].forEach(function (pr) { var p = pr[1]; if (p && p.h1Top !== undefined && p.h1Top !== null && p.vh && p.h1Top >= p.vh) foldHits.push(pr[0] + ": the headline starts at " + p.h1Top + "px in a " + p.vh + "px viewport"); });
    if (foldHits.length) add(BLOCK, "hero-fold",
      "The headline starts below the first screen — a visitor sees the hero photo but not the headline.", "El titular empieza debajo de la primera pantalla: el visitante ve la foto pero no el titular.",
      "Shorten the hero so the headline (H1) begins inside the first viewport at phone and desktop heights: the hero section, plus the strip and nav above it, must not exceed the screen height.", foldHits);
    var gridVoid = [].concat(phone ? phone.gridVoid : [], desk ? desk.gridVoid : []).filter(function (x, i, a) { return a.indexOf(x) === i; });
    if (gridVoid.length) add(BLOCK, "grid-void",
      "A card grid ends in a stranded row: one card alone with the rest of the row empty.", "Una cuadrícula de tarjetas termina en una fila abandonada: una tarjeta sola y el resto de la fila vacío.",
      "Deal the cards evenly: with 4 cards use 2 by 2; with a count that leaves one over, let the last card span the full row. Never leave a row two-thirds empty.", gridVoid);
    var wmHits2 = [];
    [["phone", phone], ["desktop", desk]].forEach(function (pr) { var p = pr[1]; if (p && p.wmCenter && p.wmCenter.cx > 0.3 && p.wmCenter.cx < 0.7 && p.wmCenter.cy > 0.3 && p.wmCenter.cy < 0.7) wmHits2.push(pr[0] + ": the opening name's center sits at " + Math.round(p.wmCenter.cx * 100) + "% across, " + Math.round(p.wmCenter.cy * 100) + "% down the hero photo"); });
    if (wmHits2.length) add(BLOCK, "watermark-center",
      "The opening's giant name crosses the middle of the hero photo, where faces are.", "El nombre gigante de la apertura cruza el medio de la foto principal, donde van las caras.",
      "Keep the giant opening name out of the photo's central region: anchor it to the bottom band (or a corner) of the hero, never across the middle of the photo.", wmHits2);
    /* R33-END liveissues */
    /* R34-BEGIN liveissues (Dec 21, 2026): run 41's rendered
       faults — the hero/slider photo that never loads, the
       toggle that exists in code but cannot be seen or
       clicked, and text clipped mid-word at a card's edge. */
    if (brokenHero.length) add(BLOCK, "hero-img-broken",
      "A photo in the hero or a slider/showcase fails to load — the first screen shows a void where the main photo belongs.",
      "Una foto del héroe o de un deslizador no carga: la primera pantalla muestra un vacío donde va la foto principal.",
      "Every hero and slider/showcase image must load: replace the failing URL with a working real photo URL (the business's own first, then Pexels) and keep the same slot filled.",
      brokenHero);
    var togFound34 = [phone, desk].filter(function (p) { return p && p.toggleFound; });
    if (togFound34.length && togFound34.every(function (p) { return !p.toggleVis; })) add(BLOCK, "toggle-hidden",
      "The EN/ES toggle buttons exist in the code but are not visible or clickable in the header.",
      "Los botones EN/ES existen en el código pero no se ven ni se pueden tocar en el encabezado.",
      "Render the EN and ES buttons visibly in the header at phone and desktop widths (real size, not covered, not display:none) so a visitor can actually switch languages.",
      []);
    var clipped34 = [].concat(phone ? phone.clipped : [], desk ? desk.clipped : []).filter(function (x, i, a) { return a.indexOf(x) === i; });
    if (clipped34.length) add(BLOCK, "text-clipped",
      "Text is clipped at a box's edge — words are cut off mid-sentence or mid-word in the rendered page.",
      "Hay texto cortado al borde de una caja: palabras cortadas a mitad de frase o de palabra en la página.",
      "Let text boxes grow with their content (no fixed height with overflow hidden on text), or shorten the text so it fits whole. A sentence must never end cut off at a card's edge.",
      clipped34);
    /* R34-END liveissues */
    if (desk && desk.sideBySide < 2) add(BLOCK, "stretched",
      "The desktop version is just the phone layout stretched wide.", "La versión de computadora es el diseño del teléfono estirado.",
      "Make a real desktop layout at 1280px: hero split into columns, side-by-side cards and media, wider grid. Different from the phone layout.", []);
    var l = desk || phone;
    if (l && l.toggle) {
      if (l.untranslated.length) add(BLOCK, "es-untranslated",
        "Parts of the Spanish version are still in English.", "Partes de la versión en español siguen en inglés.",
        "After switching to ES these texts are still English. Translate every one into natural Latin American Spanish (as a Miami native would say it), including tickers, buttons, dropdown options, alt and aria labels:", l.untranslated);
      if (l.enStuck && l.enStuck.length) add(BLOCK, "en-untranslated",
        "Parts of the English version are still in Spanish.", "Partes de la versión en inglés siguen en español.",
        "After switching to EN these texts are still Spanish. Translate every one into plain English, including headlines, paragraphs and buttons — the toggle must swap every string, not just the nav:", l.enStuck);
      if (l.spanglish.length) add(BLOCK, "es-spanglish",
        "The Spanish mixes in English words.", "El español mezcla palabras en inglés.",
        "Rewrite these Spanish lines with no English words, in natural wording a native speaker would use:", l.spanglish);
      if (l.desde.length) add(BLOCK, "es-price-order-live",
        "The Spanish says the price backwards.", "El español dice el precio al revés.",
        "Write 'Desde $149', never '$149 desde':", l.desde);
      if (l.langAttr && !/^es/i.test(l.langAttr)) add(WARN, "es-lang-attr",
        "The Spanish switch does not tell the browser the page is now Spanish.", "El botón de español no le dice al navegador que la página ahora está en español.",
        "When switching to ES, set document.documentElement.lang = 'es' (and back to 'en').", []);
    }
    var errs = [].concat(phone ? phone.errors : [], desk ? desk.errors : []).filter(function (x, i, a) { return a.indexOf(x) === i; });
    if (errs.length) add(BLOCK, "js-errors",
      "The page has errors while it runs.", "La página tiene errores mientras corre.",
      "Fix these errors in the page so it runs clean:", errs);
    return issues;
  }

  /* ---------------- report ---------------- */
  function makeReport(issues, mode, live) {
    var ids = {}, merged = [];
    /* the live font/price checks repeat static ones: keep one of each */
    var dupOf = { "font-live": "font-missing", "es-price-order-live": "es-price-order", "logo-complete-live": "logo-complete" };
    issues.forEach(function (i) { if (dupOf[i.id] && ids[dupOf[i.id]]) return; ids[i.id] = 1; merged.push(i); });
    var blocking = merged.filter(function (i) { return i.level === BLOCK; });
    var warnings = merged.filter(function (i) { return i.level === WARN; });
    return {
      pass: blocking.length === 0,
      mode: mode,
      live: live,
      blocking: blocking,
      warnings: warnings,
      sebaText: function (lang) {
        var es = lang === "es";
        if (!blocking.length) return es ? "Pasó la revisión automática." : "Passed the automatic check.";
        var head = es ? ("No está listo. " + blocking.length + (blocking.length === 1 ? " problema:" : " problemas:")) : ("Not ready. " + blocking.length + (blocking.length === 1 ? " problem:" : " problems:"));
        return head + "\n" + blocking.map(function (b, i) { return (i + 1) + ". " + (es ? b.es : b.en); }).join("\n");
      },
      fixPrompt: function () {
        var lines = ["QUALITY CHECK FAILED. The automatic checker found the problems below in the site you just sent. Fix every one of them, change nothing else, and send the complete corrected HTML file in one ```html block. Do not explain the code; one short plain sentence before the file is enough."];
        blocking.concat(warnings).forEach(function (b, i) {
          lines.push((i + 1) + ". " + b.fix + (b.examples && b.examples.length ? "\n   Found: " + b.examples.map(function (e) { return '"' + e + '"'; }).join("; ") : ""));
        });
        return lines.join("\n");
      }
    };
  }

  async function run(html, opts) {
    opts = opts || {};
    var st = staticCheck(String(html || ""), opts);
    var issues = st.issues.slice(), live = "skipped";
    var canLive = opts.live !== false && root.document && root.document.body && typeof root.addEventListener === "function";
    if (canLive) {
      var t = opts.timeoutMs || 20000;
      var brand = ((/<title[^>]*>([^<]*)<\/title>/i.exec(html) || [])[1] || "").replace(/&amp;/g, "&"); /* Claude, Dec 24: designs put data-en/data-es on the title; the brand was read as empty */
      brand = brand.split(/[—|·–-]/)[0];
      var res = await Promise.all([
        liveOne(html, 390, 844, { phone: true, lang: false, brand: brand }, t),
        liveOne(html, 1280, 800, { phone: false, lang: true, brand: brand }, t)
      ]);
      if (res[0] || res[1]) { issues = issues.concat(liveIssues(res[0], res[1])); live = (res[0] && res[1]) ? "done" : "partial"; }
      else live = "timeout";
    }
    /* Claude, Dec 24, 2026: a story page (one 3D object, html data-object) brings its own scene
       instead of photo prints, so the photo count and the hero-photo warning do not apply to it. */
    if (/<html[^>]*\sdata-object=["'][a-z0-9-]+["']/i.test(String(html || ""))) issues = issues.filter(function (x) { return x.id !== "no-photos" && x.id !== "hero-photo"; });
    /* an online store sells through its cart and answers by email: it has no phone, opening hours or walk-in address to show */
    if (/<html[^>]*\sdata-object="shop"/.test(String(html || "")) && /data-cart/.test(html) && /href="mailto:/.test(html)) issues = issues.filter(function (x) { return x.id !== "contact-incomplete" && x.id !== "sticky-call"; });
    return makeReport(issues, st.mode, live);
  }

  var api = { run: run, staticCheck: staticCheck, withProbe: withProbe, version: "1.0.0" };
  root.AnimatorChecker = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
