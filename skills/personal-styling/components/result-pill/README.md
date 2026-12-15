# Result pill

An outcome that is good or bad in itself — a win, a loss, a tie — as a word on a pill in the polarity colours.

## Rules

- **Results only.** An outcome of a contest or a comparison: Win / Loss / Tie, Beat / Missed / Met. A state stays glyph + word in black (`✓ Delivered`, `✗ Failed`), and a signed number stays ink on the value. If the word could be read without good or bad, it isn't a result.
- **Fill and ink together.** The gain fill with the gain ink, the loss fill with the loss ink, the quiet fill with the grey ink for neither. It is the one word that takes both: the pill is small and the result is all it holds, the way a calendar day is. Anything bigger still takes one signal.
- **The word in mono.** Short, uppercase by the mono style, one word. The pill hugs it: `4` above and below, `8` at the sides.
- **Not a control.** No hover, no shadow, no press. A pill that opens something is a button.
- **One per row.** It sits in its own column, or at the value end of a list row, never beside another pill.
- **Never identity colours.** A result is polarity; a person's or a series' hue never fills a result pill, and a result colour never marks a person.

## Use

- `<span class="result-pill result-pill--gain t-mono">Win</span>`; `--loss` for a loss, `--even` for a tie or no result.
- Needs the polarity and quiet-fill tokens from `tokens.css` v0.30.
