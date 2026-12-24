/*
  links.js
  One place to control every affiliate link on the site.

  HOW IT WORKS
  Nothing on the page links straight to a store. Every gift and buy button points at
  /go/?s=<store>&q=<search terms>. The /go/ page reads this file, builds the real
  store URL and adds your affiliate tag, then forwards the visitor.

  WHEN YOUR AFFILIATE PROGRAMS ARE APPROVED
  Fill in the "tag" for each store below. That is the only edit you need. Every link on
  the site starts earning at once, with nothing else to change.

  Leave a tag as "" and that store just opens a normal search, which is how it works today.
*/
var STORES = {
  amazon: {
    name: "Amazon",
    base: "https://www.amazon.com/s",
    param: "k",          // search goes in ?k=
    tagParam: "tag",     // Amazon Associates id goes in ?tag=
    tag: ""              // e.g. "fourthwingman-20"
  },
  bookshop: {
    name: "Bookshop",
    base: "https://bookshop.org/search",
    param: "keywords",
    tagParam: "aff_id",  // Bookshop affiliate id
    tag: ""
  },
  etsy: {
    name: "Etsy",
    base: "https://www.etsy.com/search",
    param: "q",
    tagParam: "",        // Etsy pays through Awin, which wraps the whole URL.
    tag: "",             // When approved, put your Awin deep-link prefix in awinPrefix below.
    awinPrefix: ""       // e.g. "https://www.awin1.com/cread.php?awinmid=XXXX&awinaffid=YYYY&ued="
  },
  uncommon: {
    name: "Uncommon Goods",
    base: "https://www.uncommongoods.com/search",
    param: "q",
    tagParam: "",
    tag: ""
  }
};

/* Build the real store URL for a store key and search text. */
function buildLink(storeKey, query) {
  var s = STORES[storeKey];
  if (!s) return "https://www.google.com/search?q=" + encodeURIComponent(query || "");
  var url = s.base + "?" + s.param + "=" + encodeURIComponent(query || "");
  if (s.tag && s.tagParam) url += "&" + s.tagParam + "=" + encodeURIComponent(s.tag);
  if (s.awinPrefix) url = s.awinPrefix + encodeURIComponent(url);
  return url;
}

/* The internal link that the site shows. Always routes through /go/. */
function goLink(storeKey, query) {
  return "/go/?s=" + encodeURIComponent(storeKey) + "&q=" + encodeURIComponent(query || "");
}

if (typeof module !== "undefined" && module.exports) module.exports = { STORES: STORES, buildLink: buildLink, goLink: goLink };
