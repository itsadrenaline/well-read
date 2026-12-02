/* What's new. Updated by the weekly scheduled task. Keep entries short, plain ASCII, no em dashes.
   RELEASES: date is YYYY-MM-DD. status "out" or "soon".
   NEWBOOKS: same shape as QUICK in index.html: [id, title, author, heat 1-5, "f"|"c", [trope ids], one-liner]. They join the shelf as short entries. */
var TRENDS = {
  updated: "2026-12-02",
  releases: [
    {t:"A Court of Splintered Harmony", a:"Sarah J. Maas", date:"2026-10-27", status:"out", series:"A Court of Thorns and Roses, book 6", note:"The first ACOTAR book in five years. Reviews are mixed, so ask what she thought before you say anything.", book:"acotar"},
    {t:"Bedside Manner", a:"Stephanie Archer", date:"2026-12", status:"month", series:"Standalone", note:"Hockey romance author moves to a hospital: a sunny resident and the surgeon who makes her life hard."},
    {t:"A Court of Forgotten Melody", a:"Sarah J. Maas", date:"2027-01-12", status:"soon", series:"A Court of Thorns and Roses, book 7", note:"Out less than three months after book six, and over 900 pages. A good gift to preorder.", book:"acotar"},
    {t:"Seven and the Swift", a:"Devney Perry", date:"2027-03-09", status:"soon", series:"Shield of Sparrows, book 3", note:"Follows Rites of the Starling, which topped the Goodreads romantasy list for 2026.", book:"shield-of-sparrows"},
    {t:"Elodie and the Dark Lord", a:"Ashley Poston", date:"2027-03-16", status:"soon", series:"First of a duology", note:"A new romantasy from the author of The Seven Year Slip."},
    {t:"A Bittersweet Spell", a:"Rebecca Ross", date:"2027-04-06", status:"soon", series:"Standalone", note:"New book from the author of Divine Rivals.", book:"divine-rivals"},
    {t:"Throne of Frost and Flame", a:"J.R. Ward", date:"2027-04-06", status:"soon", series:"Kingdoms of the Compass, book 2", note:"Second book in J.R. Ward's romantasy series."},
    {t:"The Dark Descent", a:"Kristen Ciccarelli", date:"2027-08-03", status:"soon", series:"Crimson Moth, book 3", note:"The finale of the series that began with Heartless Hunter.", book:"heartless-hunter"},
    {t:"Fae and Alchemy, book 3", a:"Callie Hart", date:"2027-09-07", status:"soon", series:"Fae and Alchemy, book 3", note:"The next Quicksilver book. No title yet, already a top pick for 2027.", book:"quicksilver"}
  ],
  trends: [
    {h:"Hockey is still king", b:"Heated Rivalry topped the first official BookTok bestseller list after its TV show. Hockey romance in every flavor keeps selling.", tr:"etl"},
    {h:"Dark romance went mainstream", b:"Alchemised has sold over a million copies, and dark titles keep climbing the BookTok charts. Always ask about content warnings before gifting one.", tr:"dark"},
    {h:"The ACOTAR return", b:"Book six landed in October with costumed midnight lines, and book seven is weeks away. Expect Elain and Azriel debates at dinner.", tr:"mates"},
    {h:"Arranged marriages and monster hunters", b:"Shield of Sparrows and its sequel led the year's romantasy charts. Marriage of convenience is the hot setup.", tr:"marriage"}
  ],
  talk: [
    "Did book six live up to the five-year wait?",
    "Are you preordering book seven?",
    "What is the darkest book you have read this year?",
    "Should I watch Heated Rivalry with you?"
  ]
};
var NEWBOOKS = [
  ["rites-of-starling","Rites of the Starling","Devney Perry",3,"f",["marriage","slow","etl"],"Book two of Shield of Sparrows, and the most read romantasy of 2026 on Goodreads. Start with book one."],
  ["ballad-dragons","The Ballad of Falling Dragons","Sarah A. Parker",3,"f",["mates","slow","hidden"],"Book two of Moonfall, the sequel to When the Moon Hatched."],
  ["starside","Starside","Alex Aster",2,"f",["etl","trials"],"A new series from the author of Lightlark, and one of the year's most read romantasy launches."]
];
