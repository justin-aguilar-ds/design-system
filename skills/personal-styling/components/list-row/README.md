# List row

A list of records with one value each — the name with its value on the same line, one sub-line under both, and an icon or an avatar leading — for reading down on a phone, where a table's columns don't fit.

From a bet tracker, where each bet is its name and its result, with the date and the odds under them.

## Rules

- **Name and value on one line; one sub-line under both.** The name in Label on the left, the value in Label on the right in tabular figures, on the same baseline. Under them, one sub-line in Body, secondary ink: a date, a count, a place, a short sentence. `4px` from the name's line to the sub-line. Two type styles, no mono.
- **A circle can lead the row.** `36px` (a control's height) on the avatar grey (`--color-avatar`, solid, so it shows on the page and on the stage alike, and overlapping circles never show through), `16px` from the text, centred on the two lines. It holds a `20px` icon in full ink, or an avatar: a person's initials in mono, in the grey ink (`--color-text-secondary`), or their photo. **When the reader follows named people across views, the avatar takes the person's identity hue:** `.id-N` on the circle puts it on that hue's fill with the initials in black (see Identity in SKILL.md). The same person keeps the same hue everywhere. It is a mark, not a button: no edge, no shadow, no hover of its own. A list leads every row or none.
- **`16px` above and below**, the same `16px` as between the circle and the text, so the spacing is even all round. With two lines of text a row is `74px`, divider to divider; with the name alone, `51px`.
- **Dividers stay.** It sits on the page, a divider between rows, none above the first or below the last, edge to edge under the circle. No card around the list, and never space alone between rows.
- **Polarity is ink, on the value.** A signed value that is inherently good or bad takes `.ink-gain` or `.ink-loss`. The circle never takes polarity: it stays grey, or the person's identity fill, with its icon or initials in black, so each record carries one signal. The name and the sub-line never take it either. A value that isn't settled (open, pushed) stays in the usual ink.
- **When it's this and when it's a table.** One value worth reading per record, on a phone or in a narrow column: a list row. More than one value to compare down a column: a table (`components/table/`).
- **Short names.** A row's name is the short form — `Tatum o26.5 pts`, not the full slip. The full record is one tap away (see `components/takeover/`).
- **A row you can open is a button or a link, and brightens.** Its fill (`--color-fill-subtle`) bleeds `16px` past the text either side, like a table row's, so the text stays in line with the page; the dividers either side fade so the fill reads as one shape. A picked row holds the fill.
- **Inside a card or a widget, the fill keeps an even inset.** A list that fills its container's width takes the container's padding less the row's `16px` bleed as its inset at the top and bottom too — `8px` in a `24px` card — so the first and last rows' fill stops the same distance from every edge. The fill keeps the card radius.
- **The value never wraps;** the name wraps if it has to.
- **A second value goes under the first, rarely.** When a record has two values the place names both — a result over its odds — use the two-sided row: the name over a mono sub-line on the left, the value over a mono sub-line on the right. Prefer the one-value row and put the second value in the sub-line's sentence ("Nov 3, at +115").

## Use

- `ul.list-rows` › `li` › `.list-row` (a `<button>` or `<a>` to open, a `<div>` to read) › an optional `.list-row-lead`, then `.list-row-body` holding `.list-row-name.t-label`, `.list-row-value.t-label` and `.list-row-sub.t-body`.
- The circle: `span.list-row-lead[aria-hidden="true"]` holding an `<svg>` drawn on a 20 viewBox, or initials with `.t-mono`, or an `<img>`.
- Leave out `.list-row-sub` for a one-line row, or `.list-row-value` for a row with no value.
- Mark the picked row `.is-selected` or `aria-current="true"`.
- Two sides: `.list-row-main` (`.list-row-name.t-label`, `.list-row-sub.t-mono`) and `.list-row-end` (`.list-row-value.t-label`, `.list-row-sub.t-mono`) in place of the body.
- A list that scrolls inside a fixed height goes in a scroll fade (`components/scroll-fade/`). A row needs `16px` of room either side for its fill.

## Changes in v0.5.0

- An avatar can take a person's identity hue: `.id-1` … `.id-12` on the circle, its fill behind black initials. Grey stays the default.
- The avatar demo's sample people are generic names.

## Changes in v0.4.0

- `16px` above and below a row, down from `24px`, matching the spacing inside it.

## Changes in v0.3.0

- The circle is the solid avatar grey, `--color-avatar`.
- Avatar initials are mono in the grey ink.
- A list filling a card keeps its row fill an even 8px from every edge.

## Changes in v0.2.0

- The value sits on the name's line and one Body sub-line runs under both, `4px` below; the two-sided row with mono sub-lines stays for a second value.
- A leading circle, `36px`, for an icon or an avatar.
- `24px` above and below a row, up from `16px`.
- Polarity is ink on the value, never a fill on the circle.
