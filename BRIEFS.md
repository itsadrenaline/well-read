# How to write a full brief

Every book on the site gets a full brief. One-line entries are a placeholder only. The reader is a partner catching up on what she reads: assume she has read every book in the series and listens on Audible, Libby and Hoopla, so cover the whole series, not just book one.

## Where it goes

Append a new object to the `BOOKS.push(...)` call in `public/books2.js`. Use the same `id` as the short entry it replaces (see `BACKLOG.md`); the full brief automatically replaces the short one. If `books2.js` passes about 150 KB, start `public/books3.js` with its own `BOOKS.push(...)` and add a `<script src="books3.js"></script>` line after `books2.js` in `public/index.html`, and add it to the file list in `scripts/check.js`.

## Fields (all required unless marked)

```
{id:"kebab-id", t:"Title of book one", a:"Author", heat:1-5, rom:0-100 (percent romance), size:"e.g. Trilogy, 2 books out",
 g:"c" (only for contemporary; omit for fantasy),
 status:"Series names and dates, what is out, what is coming. Content notes if heavy.",
 tr:["trope ids"],               // etl mates bed slow prox touch who shadow grey found first grump marriage hidden trials fake dark
 tldr:"5 to 7 sentences. The setup, the couple, the hook. Spoiler-light.",
 names:[["Name","PRO-nun-ci-ation or empty","Who they are, one line"], ... 4 to 8],
 ask:["3 or 4 questions he can ask her, covering later books too"],
 pet:["Pet name or nickname from the book","How to use it"],   // or ["No pet name","the move instead"]
 lines:["2 original lines in the spirit of the book"],           // never quotes from the book
 scenes:[["Scene name","What happens and why readers love it"], ... 2 to 4],
 roles:[["Date idea name","What to actually do"], ... 2],       // adult, consensual, playful; for dark books frame as planned together with a stop word
 dont:"One thing never to say",
 twist:"The big spoilers across the series, or empty string if not confirmed",
 stage:{t:"Scene title", tpl:"template", o:{...optional props}, steps:["3 steps: where hands go, what to do"], say:"One line to say"},
 ser:[["Book title","One line on what happens"], ... every book in the series, plus confirmed upcoming dates],
 recs:[["shelf-id","Why she would like it"], ... 3, ids must exist on the shelf]}
```

Stage templates (`tpl`): `spar` (o: blade, magic), `wingcarry`, `dance`, `sit` (o.prop: book, cups, tv, moons, city), `bench` (o.prop: anvil, pot), `offer`, `door` (o.prop: rose, letter), `table` (o.prop: cups, cards, jar), `lift`, `hands` (o.water), or a move id: `lean`, `chin`, `forehead`, `kneel`, `carry`, `back`. The stage shows clothed figures only: posture, where hands go, what to say. Never sexual positions or explicit acts.

## Research

Two to four searches per book: publisher page, Goodreads, and a plot summary or study guide (SuperSummary, Book Riot, author site). Confirm character names, spellings, series order and release dates. If a detail is not confirmed, leave it out. Do not invent pet names, twists or dates.

## Rules

- Leave out any book whose main characters are under 18 and that has sexual content. Adult dark books stay, with content notes in `status`.
- Plain ASCII only. No emojis. No em dashes. Never say "men" or "husbands" on the page.
- Summaries in your own words. No quotations from the books.
- After writing, remove the book from `BACKLOG.md`.

## Check

`node scripts/check.js` must print `ok` and `ascii ok`.
