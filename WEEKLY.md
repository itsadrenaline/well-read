# Weekly update

Instructions for the scheduled task that keeps the site current. Everything served lives in `public/`. Cloudflare redeploys when `main` changes.

## What to update

Only `public/trends.js`, unless a step below says otherwise. It holds three things:

- `TRENDS.releases`: the release calendar. Up to 12 entries, sorted by date.
- `TRENDS.trends`: 3 to 5 short cards on what BookTok is talking about this week.
- `TRENDS.talk`: 3 to 5 questions a reader's partner could ask at dinner.
- `NEWBOOKS`: short shelf entries for big new books, same shape as `QUICK` in `index.html`.

Set `TRENDS.updated` to today's date (YYYY-MM-DD).

## Research (about 8 to 15 searches)

1. What is trending on BookTok in romance, romantasy and dark romance this week: new viral titles, chart toppers, TV and movie adaptations, author news.
2. Release dates for the next 9 months for big romance and romantasy authors and series. Start with sequels to books already on the shelf (`books.js` and `QUICK` in `index.html`).
3. Goodreads, Publishers Weekly, the official BookTok bestseller list, publisher pages and author sites are good sources. Confirm every date against at least one of them.

## Rules

- Never invent a date, a title, a series number or a sales figure. If a date is not confirmed, use `YYYY-MM` and say less, or leave the book out.
- `status` is `"out"` once the date has passed, `"month"` for this month with no exact day, otherwise `"soon"`.
- Drop releases that came out more than 60 days ago.
- Link a release to a shelf book with `book:"<id>"` only when that id exists.
- New big books (bestseller list, viral, or a top Goodreads list): do not add one-line entries. Add them to the top of `BACKLOG.md` under "On her shelf", and the daily briefs task will write their full briefs. Leave `NEWBOOKS` alone except to remove a book once it has a full brief. Never add a book already on the shelf.
- Leave out any book whose main characters are under 18 and that has sexual content. Dark books with adult leads are fine; say in the one-liner when content warnings matter.
- Write for a man catching up on what his partner reads: plain, short, warm, a little funny. Never say "men" or "husbands" on the page.
- Plain ASCII only. No emojis. No em dashes.
- Summaries are in your own words. No quotes from the books.

## Check, commit, push

0. `node scripts/check.js` must print `ok` and `ascii ok`.
1. `node -e "require('vm').runInNewContext(require('fs').readFileSync('public/trends.js','utf8'))"` must pass.
2. Grep `public/trends.js` for any character outside ASCII. There must be none.
3. Commit to `main` with a message like `What's new: week of Dec 7 (3 releases, 1 new book)` and push.
4. Finish with a short report: what changed, the sources used, and anything you could not confirm.
