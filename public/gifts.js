/*
  gifts.js
  The gift finder's catalog. It does not hard-code a list for every book. Instead it holds
  a set of gift TYPES, and builds a tailored list for whichever book is picked, using that
  book's title, author, top trope and next book in the series.

  Every gift link routes through /go/ (see links.js), so affiliate tags are added in one place.

  TO TUNE A BOOK: add an entry to GIFT_OVERRIDES below. You can hide a gift type for that
  book, or add your own. The admin page (/admin.html) writes these entries for you and lets
  you copy them back into this file.

  MERCH: when your own Fourth Wingman shirts are ready, set MERCH.ready = true and fill in
  MERCH.url. A shop card then appears at the top of every gift list.
*/

var MERCH = {
  ready: false,
  url: "",                 // your shop link when live
  label: "Fourth Wingman shirts and mugs",
  note: "Our own merch. She reads them, you wear the joke."
};

/* Gift types. {title}, {author}, {trope}, {next} are filled in per book.
   store is a key from STORES in links.js. */
var GIFT_TYPES = [
  { k:"edition",  label:"A special edition of the book", store:"etsy",     q:"{title} special edition",            note:"Sprayed edges or a signed copy. The version she would not buy herself." },
  { k:"next",     label:"The next book in the series",    store:"bookshop", q:"{next}",                             note:"If she is mid-series, the next one is the safest gift there is." },
  { k:"candle",   label:"A candle made for the book",     store:"etsy",     q:"{title} bookish candle",             note:"Scented and named after the story. Lights up her reading corner." },
  { k:"art",      label:"Character art print",            store:"etsy",     q:"{title} character art print",        note:"Framed fan art of the people she will not stop talking about." },
  { k:"jewelry",  label:"Jewelry from her world",         store:"etsy",     q:"{title} inspired jewelry",           note:"A pendant or ring tied to the book's world. Wearable and quiet." },
  { k:"bookmark", label:"A bookmark for this book",       store:"etsy",     q:"{title} bookmark",                   note:"Metal or acrylic, themed to the story. Small, cheap, always a hit." },
  { k:"tabs",     label:"An annotating kit",              store:"amazon",   q:"book annotation tabs pens kit",      note:"Tabs, highlighters and sticky notes. For the readers who mark everything." },
  { k:"sleeve",   label:"A padded book sleeve",           store:"etsy",     q:"padded book sleeve romantasy",       note:"Protects her paperback in a bag. Pick one in her favorite color." },
  { k:"light",    label:"A rechargeable book light",      store:"amazon",   q:"clip rechargeable book light warm",  note:"For reading next to you after lights out. You will both appreciate it." },
  { k:"mug",      label:"A reader's mug",                 store:"etsy",     q:"spicy book lover mug funny",         note:"An inside joke she can drink from. Keep it playful, not crude." }
];

/* Per-book tuning. Key is the book id.
   hide: array of gift keys to drop for this book.
   add:  array of {label, store, q, note} gifts to add (q is used as-is, no tokens). */
var GIFT_OVERRIDES = {
  // "fourth-wing": { hide:["mug"], add:[{label:"A dragon figurine", store:"etsy", q:"black dragon figurine", note:"For Tairn."}] }
};

/* --- builder --- */
function _fill(tpl, b, nextTitle) {
  return (tpl || "")
    .replace(/\{title\}/g, b.ct || b.t)
    .replace(/\{author\}/g, b.a || "")
    .replace(/\{trope\}/g, _tropeWord(b))
    .replace(/\{next\}/g, nextTitle || (b.ct || b.t));
}
function _tropeWord(b) {
  if (b.tr && b.tr.length && typeof TROPES !== "undefined" && TROPES[b.tr[0]]) return TROPES[b.tr[0]][0];
  return "romantasy";
}
function _nextInSeries(b) {
  // Prefer the next unread book in the series; fall back to the second entry.
  if (typeof SERIES === "undefined" || !SERIES[b.id]) return "";
  var list = SERIES[b.id];
  if (!list || list.length < 2) return "";   // standalone or single entry: no "next book"
  return list[1][0];
}

/* The one date idea, pulled from the book's own content where possible. */
function giftDateIdea(b) {
  if (b.roles && b.roles.length) return b.roles[0][0] + ": " + b.roles[0][1];
  if (b.scenes && b.scenes.length) return "Recreate the moment: " + b.scenes[0][0] + " " + b.scenes[0][1];
  if (b.ask && b.ask.length) return "Over dinner, ask her: \u201C" + b.ask[0] + "\u201D";
  return "Make her tea, take the kids for an hour and let her read. That is the whole date.";
}

/* The gift list for a book, each with a /go/ url. Needs goLink from links.js. */
function giftsFor(b) {
  var nextTitle = _nextInSeries(b);
  var ov = GIFT_OVERRIDES[b.id] || {};
  var hide = ov.hide || [];
  var out = [];
  GIFT_TYPES.forEach(function(t) {
    if (hide.indexOf(t.k) >= 0) return;
    if (t.k === "next" && !nextTitle) return; // skip "next book" for standalones
    var q = _fill(t.q, b, nextTitle);
    out.push({ k:t.k, label:t.label, store:t.store, q:q, note:t.note, url:(typeof goLink==="function"?goLink(t.store,q):"#") });
  });
  (ov.add || []).forEach(function(a) {
    out.push({ k:"custom", label:a.label, store:a.store, q:a.q, note:a.note||"", url:(typeof goLink==="function"?goLink(a.store,a.q):"#") });
  });
  return out;
}

if (typeof module !== "undefined" && module.exports) module.exports = { GIFT_TYPES: GIFT_TYPES, GIFT_OVERRIDES: GIFT_OVERRIDES, giftsFor: giftsFor, giftDateIdea: giftDateIdea, MERCH: MERCH };
