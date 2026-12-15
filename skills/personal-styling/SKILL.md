---
name: personal-styling
description: House style for personal software — monochrome with one accent, five spacing steps, tight type, slow deliberate motion — plus a library of ready-made components to copy in. Use whenever building or styling any UI, page, component, artifact, dashboard or prototype for this user.
---

# Personal Styling

A distilled house style, extracted from a personal portfolio site and then deliberately tightened. The aesthetic is **monochrome with one accent, typographically flat, composed with space**: five spacing steps, three type styles to a card, one hero under the title. Expression comes from space, layout and the hero, never from decoration; motion and interaction are the constant underneath, the same on every page.

Everything this skill needs sits next to this file: `tokens.css`, the `components/` library and the `patterns/` that arrange them. The repository this skill lives in also builds a sandbox site that renders every component and its states.

**Start by copying `tokens.css` into the project verbatim**, then build with its tokens and type-role classes. Read on for the judgment calls the tokens can't encode.

## Start plain, then style

Build the boilerplate first: semantic HTML, default browser styles, no
tokens, no surfaces, no accent, no custom type. Get the structure and the
content right before a single styling decision exists.

Then decide whether it is a **page or a tool** (see Page composition):
does the person work through data, or look, read and check? That decides
the layout before any styling does.

Then add design only from this skill, one decision at a time, and only
when something on the page earns it:

- A second type style only when hierarchy demands it — three styles to a
  card, maximum, and usually fewer.
- A surface only when the thing inside is content, never to group a list.
- The accent only for the one thing that needs the eye.
- A shadow only on something that lifts.
- Colour (polarity) only for positive vs negative impact, when asked for
  it or when the data is inherently good or bad.
- A new component treatment only when a new kind of interaction appears.

Fewer styles by default. Every style and variation on the page should be
traceable to a reason and to a rule here. If you can't say why a style
exists, remove it. This skill is not a checklist to apply exhaustively —
it is the set of decisions to reach for when a plain page asks a question:
how do I show hierarchy, how do I group this, how do I mark state, how do
I make this interactive. Answer only the questions the page is actually
asking.

## Check it where they'll see it

Every page is built for a form factor: the device the person is prompting from, and will look at the result on. Know which one it is, and do your checking there.

- **Know the form factor before you build.** Read it from what the person tells you, from their screenshots (a phone frame, a narrow viewport, desktop browser chrome) or from the app they're writing in. If nothing says, ask once rather than guess. When the form factor changes mid-conversation, a new screenshot from a phone for example, follow it.
- **Iterate in their form factor.** When working on feedback, reproduce the problem and confirm the fix at the person's form factor first. From a phone: a 390px-wide viewport with touch on, and touch interactions (tap, long press, swipe, a pinned control under the thumb). From a desktop: a desktop-width viewport with a mouse (hover, the cursor, a sticky or docked panel). A fix confirmed only at the other size isn't confirmed.
- **A problem reported on mobile is solved on mobile.** Reproduce it on a phone-sized screen with touch before changing anything, and check the fix there. Desktop gets a pass afterwards, so the fix for one doesn't break the other.
- **Say where you checked.** Name the form factor in the reply ("checked at 390px with touch"), so the person knows the fix was seen where they'll see it.
- **Check it beside its neighbour.** A visual is done when it has been seen next to what it will sit beside — the table it explains, the chart above it, the tab it shares a header with — not on its own. Most reversals come from that view.
- **Check it in the host.** When a tool lives inside an app's web view, check it there. A browser proves the browser: navigation, fixed positioning and touch behave differently inside a host.

## The six rules that matter most

1. **Monochrome plus one accent, spent sparingly.** Black text, 50%-black secondary text, white ground, and `#FCFF28` for *attention* — never for state. If two things on screen are accented, the rule is already broken. The only other colours are polarity, green and red for values that are good or bad, and identity, twelve hues that tell named people or series apart (see Colour).
2. **Six spacing steps: 4, 8, 16, 24, 48, 64, and the room.** Every gap lands on a step: `48` between groups, on every page, and `64` between titled sections where a page or panel has them. `4` is the inner padding of a small control only — never a gap between blocks. The one distance that isn't a step is the room: the height left over below the hero, given to the page on purpose. Any other value off the scale is a mistake, not a nuance. The scale stops at the stage's edge: inside the stage, space is the stage's own (see Surfaces).
3. **Lead with the title; three type styles to a card.** The title is the first thing on the screen, with nothing small above it. A card takes a title, body copy, and one emphasis — the large number *or* the mono detail, never both.
4. **Lists live on the page; surfaces are for content.** Dividers carry structure. A card is for an image, a chart, a demo, or a real card being shown — not for wrapping a list of rows. There is exactly **one** surface style: white fill + `#ececec` hairline, with `0 2px 14px rgba(0,0,0,.04)` added only if it lifts on hover. Buttons are the exception: every button-shaped control carries that shadow at rest — see Buttons.
5. **The spring is the signature; two curves do the rest.** Things that arrive pop into place on the spring (`--ease-spring` over `--duration-spring`): a menu, a tooltip, a check, a chevron's turn, a fill landing on its choice, a press springing back. `cubic-bezier(0.23, 1, 0.32, 1)` for the rest of what enters or leaves; plain `ease` for hover and colour. Never mix them up.
6. **Slower than feels right.** Overlays take 800ms. Nav takes 450ms. Default AI output lands at 200–300ms for everything; that's the single biggest tell.

## Colour

Effectively monochrome. The palette is a ground, a text colour, a half-strength text colour, and three near-invisible blacks — plus the accent, polarity's green and red for good and bad values, and identity's twelve hues for telling people apart.

| Role | Value | Where |
|---|---|---|
| Ground | `#ffffff` | page, every surface |
| Primary text | `#000000` | display type, button/nav labels only |
| Secondary text | `#808080` | **the default** — chrome, intro copy, captions, all metadata; and every grey mark — an icon, a dot, initials |
| Avatar | `#e6e6e6` | the solid circle behind initials or an icon (`--color-avatar`) |
| Identity | twelve hues, each an ink and a fill | a person's avatar and a named series' line (`--color-id-1` … `-12`, `.id-1` … `.id-12`) |
| Hairline | `#ececec` | border on every floating surface |
| Subtle fill | `rgba(0,0,0,0.04)` | a quiet filled row or track |
| Accent | `#FCFF28` | one mark that needs the eye, under black text |
| Divider | `#ececec` | rules between list rows: the hairline's grey, solid (`--color-divider`) |

- **Secondary is the default text colour**, not an exception. Black is reserved for the display line and for labels on interactive surfaces. This inversion of the usual habit is a large part of the look.
- **The accent is for attention, not state.** The whole budget is three things: a value that needs the reader's eye (`.flag`), the text they have selected (`::selection`), and the single point under the pointer on a chart. That's it.
- **A selected tab, a current nav item, a pressed segment are state** — they take `--color-fill-subtle`. Selection is structure; the accent is emphasis. Painting every active control with it is the mistake, and it's an easy one: the controls are the things you notice building a page, so they're the first place the colour lands.
- Always a *fill* under black text. Never a text colour on the ground (yellow on white is unreadable), never a data series, never decoration. Anything sitting on it takes `--color-accent-ink`.
- **Lines are solid too.** The divider is the hairline's grey (`#ececec`; `#1a1a1a` in dark), never black at an opacity, so lines don't darken where they meet or cross a fill.
- **One grey ink, solid.** `--color-text-secondary` is `#808080`: 50% black on white, made opaque, and the same value in dark. Text and marks share it. It is solid so an icon's crossing strokes never stack darker; never draw a grey mark in black at an opacity.
- **Media is content, so an empty media slot is the surface**: white, the hairline, the card radius, with a glyph in the grey ink while it waits. Never stage grey, which disappears when the slot sits on a stage.
- **Quiet data takes a solid grey.** The background series in a chart are `--color-series`, never black at an opacity: translucent lines stack darker where they cross. The one in focus is full ink.
- `--color-overlay-backdrop` is declared and unused. Leave it that way.
- De-emphasis is done with **opacity, not grey**: inactive nav labels sit at `0.3`, off-centre media at `0.2`.
- No gradients except functional fade-to-ground masks.

### Polarity — the one colour exception

Red and green are allowed for exactly one job: **positive vs negative
impact**. A contribution heatmap is the reference: each item's share
either helps or hurts a running total, and the fill says which way, at a
glance.

- Only when the user explicitly asks for it, or when the data itself is a
  good/bad signal (impact on a total, a gain vs a loss). Never decoration,
  never branding, never a status badge. A result (win, loss, tie) is the one
  pill polarity fills: see the result pill below.
- **A fill, most often.** `--color-gain-fill` and `--color-loss-fill` are
  soft tints with the value on top in full ink; in a table, `.table-gain`
  and `.table-loss`. The common case: a table whose signed cells read as a
  heatmap.
- **Or ink, for a value or an icon on the ground.** `--color-gain-ink` and
  `--color-loss-ink` set the text or the icon itself; `.ink-gain` and
  `.ink-loss` anywhere. Mostly in tables (a change column, an up or down
  arrow) and tooltips (`data-tooltip-ink`). Body copy and headings stay in
  the usual inks.
- **One signal per value.** Fill or ink, never both on the same value. The exceptions are small things whose whole content is the value — a calendar day, a result pill: at that size the ink alone is too faint and the fill alone doesn't say how far, so the fill and the ink go together (see `components/calendar/`, `components/result-pill/`). A table cell and a large figure still take one.
- **Polarity is for values, not states.** A signed figure (`+0.35`, `−$1,200`)
  or the arrow beside it takes polarity; a state (`Failed`, `Delivered`)
  stays glyph + word in black (see State without colour). A loss in red ink
  is still legible on its own: the sign carries the meaning, the colour
  speeds it up.
- **A result is polarity, in a pill.** An outcome that is good or bad in
  itself — Win, Loss, Tie — is a mono word on a pill filled with the polarity
  fill and set in the polarity ink; a tie takes the quiet fill and the grey
  ink (`components/result-pill/`). It is a result, not a state: `Delivered`
  and `Failed` stay glyph + word.
- The accent stays the attention colour. Polarity never replaces it, and
  the two never compete as signals on one view.

### Identity — the second colour exception

Twelve hues for one job: **telling named people or series apart** — an
avatar, the line of a person in a comparison, the dot beside their name.

- **Each hue is a pair.** `--color-id-N` is the ink, for a line, a dot or a
  ring; `--color-id-N-fill` is the soft ground, for an avatar. Pick one with
  `.id-N`, which sets `--id` and `--id-fill` for whatever is inside.
- **A person keeps their hue everywhere.** The same `.id-N` on their avatar,
  their line and their legend dot, on every view. Assign hues in a fixed
  order (by name or by join order), never by rank, so a hue never moves when
  the order does.
- **Identity never means anything.** Never state, never gain or loss, never
  the accent's attention, never decoration. A person's hue never fills a
  result pill, and a gain never turns a line green. The hues sit at least
  13° away from the polarity green and red so the two never read as one.
- **Initials stay black on the fill.** The ink is for marks; text on a
  coloured avatar is `--color-text`, mono, so it stays readable on every hue.
- **Grey is still the default.** Records with no identity to keep (a list of
  transactions, a set of files) keep the avatar grey and the series grey.
  Colour goes in when the reader must follow named people across views.
- **In a chart, focus still leads.** Lines draw in their fills, quiet; the
  one in focus draws in its ink, one step heavier, on top
  (`components/line-chart/`).

## State without colour

The hardest gap to fill, and the one most likely to be filled badly. The
style bans coloured status badges; the replacement is **glyph + word**, not
opacity.

**Meaning never rides on opacity.** Opacity de-emphasises things that carry
no information — an inactive tab label, an off-centre carousel item, chrome
that isn't in play. The moment a value means something ("not allowed",
"failed", "over quota"), it must be legible on its own terms.

| State | Glyph | Ink |
|---|---|---|
| Good / allowed / delivered | `✓` | secondary text |
| Warning / limited / retrying | `!` | **full ink** |
| Bad / failed / not allowed | `✗` | **full ink** |
| Unknown / not applicable | `–` | secondary text |

- The glyph and the word always travel together. Never the glyph alone, and
  never the word alone in a colour that is doing the work. Polarity ink is
  not a status colour: `✗ Failed` is never red.
- **Problems get full ink, not less.** The instinct is to fade the negative
  state; it inverts the hierarchy — the thing you most need to see becomes
  the hardest to read.
- Mono uppercase is the right treatment for a status token inside a table or
  a row. It is a value, which is mono's actual job.

**Contrast floor.** Two of this system's own values are below WCAG AA and are
only legal on decoration:

| Value | Where it's fine | Where it is not |
|---|---|---|
| `rgba(0,0,0,0.3)` | an inactive nav label beside an active one, a disabled control | any text carrying information |
| `#808080` at 10.5–11px | a dense table cell, an axis tick, a year range | a status, a quantity, anything acted on |

The grey ink is solid, so it doesn't borrow from the ground behind it: on the stage it reads a little lighter than it did as 50% black (`3.6:1` on the light stage, `4.7:1` on the dark one, against `3.95:1` on white). Small grey text on the stage is the case to watch.

If a value is meaningful and small, it takes **full ink**. If it's meaningful
and secondary, it takes `--color-text-secondary` at 14px or larger, never at
mono's 10.5px. When in doubt, raise the ink, not the size.

**The one exception is the tooltip.** Its text stays secondary at 10.5px
mono, meaningful or not. A tooltip is a reveal the reader asked for, on its
own surface, read at a glance and then dismissed — the quieter ink is what
keeps it a gloss rather than a second page. Everything else that is small
and meaningful takes full ink, including a toast, which arrives unasked.

## Type

`SF Pro Display` stack for everything; a mono stack for metadata only.

When two pieces of text need a hierarchy, take a pairing from `patterns/type-pairs/` — seven of them, subtle to expressive — rather than composing one.

- **A section title reuses a role.** Label, as the table's and the panel's headings are; Title where a section leads a tool's tab. Never a new treatment invented for one section: if a section seems to need its own title style, it is usually a component that already has one.
- **Weight 500 everywhere.** 600 on anything interactive. Never 400, never 700, never bold display type.
- **Five roles.** Display 56/64, Title 32/38, Label 16/19 at 600, Body 16/19, Caption 14/18 — plus Interactive and Mono below. A card uses three of them, maximum.
- **Tracking is negative only where the size earns it.** Everything 16px and under sits at `-0.1px` — Label, Interactive, Body and Caption alike. Display takes `-1px` at 56px, Title `-0.6px` at 32px. Positive `0.3px` on uppercase mono.
- Don't give a label tighter tracking than the body text beside it. At interface sizes the source's `-0.25px` reads cramped, and a mismatch between a title and its own paragraph is just a defect.
- **Line-heights are px, and tight**: `16/19` (≈1.19), `14/18`, `56/64`. Not 1.5, not 1.6. Only mono uses a ratio (1.5).
- **Display type stops at 56px.** Nothing on a page is set larger.
- **Flat hierarchy on purpose.** The intro paragraph and the career-timeline company names are the *same* 56px — there is no size step between them. Prefer flattening to adding a tier.
- **Controls take the display family, never mono.** Two steps: **Label** (16/19, 600) for a primary action, **Interactive** (14/18, 600) for compact controls — segments, tabs, card actions. Two deliberate exceptions: a control panel's title and field labels, and stage navigation's links (`components/stage-nav/`). Both use the mono label style, so they read as quiet names and what they control carries the weight.
- **Mono is for values and identifiers, and nothing else**: a figure in a table, a tick on an axis, a timestamp, an ID, a hex code, a year range. Uppercase, `+0.3px`, secondary, 10.5px, weight 500. **Table content defaults to 10.5 mono** — tables do not inherit font sizes for mono; every data cell is 10.5 mono (see `components/table/`). Weight is always 500.
- **Mono is always weight 500 — never bold.** Set the weight explicitly on the mono role so heading/title semantics, inherited control styles, and browser defaults can never promote it to 600 or 700. The collapsible control-panel title exception changes mono’s role, not its weight.
- **A rank, initials and a day are values.** A rank numeral in an ordered list is mono, on the name's line. Initials in an avatar are mono, in the grey ink. Days are three letters — MON TUE — never one (M T), in a label or on an axis.
- **Rule of thumb: a number is often mono, a word almost never is.** If the mono text you're about to write is a phrase, it belongs in Caption or Label.
- **Mono is never a subtitle, a general section header, a field label, or a table column header.** Overusing it is the single easiest way to make the style look like a costume rather than a system — it turns ordinary labels into metadata and slows the whole page down to be read. Four exceptions, and only four: the title and field labels inside a control panel, the links of stage navigation (each names the view it goes to, beside a bare arrow — `components/stage-nav/`), the tooltip, and the name above a figure in a type pair (`patterns/type-pairs/`) — a figure's name is closer to an axis label than a heading. (A stage and sheet's title is mono only while it docks like a panel on a wide screen; on a phone, where it is a 64px pill in the bottom slot, it is Label like the large button. The same goes for a control panel in the bottom slot.) Budget mono like the accent: if a view is speckled with small caps, cut it back.
- The one exception the source documents is a **label under the cursor** — the hover-cursor pill is `-0.25px` and full black, because it has to read instantly at pointer speed.

## Controls: heights and insets

- **Every control is 36px, so any control can sit beside any other.** The button (either type), segmented control, picker, input, stepper, chip, icon button and the intro's info button all take `--height-control`, set as a height rather than left to padding plus line height. A large icon button and a collapsed panel are `--height-row`, 50px. **Whatever sits at the bottom of the screen is 64px** (`--height-slot`): the page nav (`.segmented--large`), the large button, a large select and a phone sheet's closed pill, all in the one bottom slot (see `patterns/bottom-slot/`). **The small controls draw smaller inside that row, as one family.** A slider's track, a switch's track, a timeline's track and a checkbox's or radio's mark are all `16px`; the slider's, the switch's and the timeline's thumb are all `12px`, `2px` inside the track — one vocabulary for anything that reads as progress or position; each still sits in a `36px` row. Heights can differ between a pill and a track; they never differ between two tracks. **A small control ends its row, on the right, wherever it can:** a switch, a checkbox, a radio or a stepper sits at the right end of its line — the label leads, the control closes it — in a panel, a sheet, a list row and on its own. Put a group in `.field-row`: it wraps, keeps `16px` between controls, and lines them up along the bottom.
- **Chip groups only when nothing else will do.** A row of toggles wraps, changes height with its words and breaks the lines every other control keeps; a few of them turn a panel ragged. Reach for a select (one from many) or a segmented control (one from two or three) first, a switch for one on/off. A chip row is right only when people must see and flip several options at once, and then it goes under its label across the full width. A control panel starts from three controls, all selects or segmented controls (see `patterns/control-panel/`).
- **Every control is spaced inside by three distances.** A label sits `--inset-control` (16) from a 36px control's edge and `--inset-slot` (24) from a 64px one's, whether it's on the surface or in a fill. A fill sits `--inset-fill` (4) inside its frame at both sizes: a segment's fill, a menu's options. A chevron, arrow, check or dot sits `--gap-mark` (8) from its label. A label inside a fill pads by edge − fill, so a segment's label lines up with a button's beside it and a menu's options line up under the trigger. A control that hugs its label keeps these exact; never stretch a control so its chevron drifts to the far edge — except a control set to the full width of its column (a full-width panel field), where the chevron sits at the far end by design.

## Icons

- **Three sizes, two strokes.** `--icon-mark` (10px) for a chevron or arrow inside a control, beside its label, at a `1.5` stroke; `--icon-inline` (16px) for an icon beside text and `--icon-control` (20px) for an icon on its own, both at a `2` stroke. Draw each on a viewBox the size it renders, so a `2` stroke is `2px`.
- **Geometric and symmetric.** Build an icon from circles, straight lines and 45° steps on its grid, symmetric about its own axis wherever the object is: a plane, a pair of skip arrows, a box, three drops of rain evenly spaced. No hand-drawn curves, no lopsided marks.
- **Outlined, round, current colour.** `fill="none"`, `stroke="currentColor"`, round caps and joins. A dot is the only filled shape.
- **There is no icon set; draw from these rules.** Every component draws its own marks inline, so the rules are what keeps them one family. Draw a new icon to them and reuse an existing one (copy its path) before drawing a second version of the same object.
- **An icon inside a control is a bare mark.** No fill, no circle behind it: a chevron, an arrow or a glyph in a picker, a panel heading or a pill sits on the control's own surface at `--icon-mark`. A filled circle around an icon is the icon button, and an icon button inside another control is a control inside a control.
- **Ink follows the job.** An icon in a control is full ink. An icon beside text takes the text's ink. A mark that only appears on hover — a sort arrow, a chevron — can wait at 0 until it's wanted.
- **An icon alone is a control, and needs a name.** Use the icon button: primary on the lifted surface, secondary on the quiet fill. Every one takes an `aria-label`. If the icon isn't instantly clear, use a labelled button.

## Space & layout

- **Six steps, and nothing between them: `4 / 8 / 16 / 24 / 48 / 64`.**
  - `4` — inner padding of a small control (pill, chip, segment button), and a frame to the fill inside it. Never a gap between blocks.
  - `8` — label to value, icon to text, a label to its mark.
  - `16` — inside a card, between fields, a label to a compact control's edge.
  - `24` — the page's side inset, the inset of anything pinned to an edge, card to card, a label to a 64px control's edge.
  - `48` — **the gap**: between groups on every page, tools included, and the top and bottom of the page.
  - `64` — **between sections**: where a page or a dense data panel divides into titled sections, each holding groups, the sections are `64` apart and the groups inside them stay at `48`. A page with no section titles never uses it. `--space-64`.
- **The scale governs the page, not the inside of the stage.** A piece on the stage is placed by the stage, as a share of its size (see Surfaces). Everything outside it, and everything inside a component, lands on a step.
- **Two kinds of space: the gap and the room.** Every distance between groups is one of two things. The gap is fixed at `48`. The room is whatever height is left once everything is placed: there is one, below the hero, and with a lot of content it is zero and the page flows at the gap. Write the room as `margin-top: auto` on what follows the hero, never as a number. **Nothing is ever padded to push content down**: a section given a min-height or a spacer to fill the screen is the mistake the room exists to avoid.
- **The page is `48` top and bottom, `24` at the sides.** `--space-page-block` (48) opens and closes the page flow: the air above the title is a section's worth, twice the sides, which gives the opening its weight. `--space-page` (24) is the side inset and the inset of everything pinned to an edge — a docked panel, the bottom slot — on every side. Both are roles that point at existing steps; they add no step.
- **Derived values are roles, written as `calc()`.** A segment's label pads by edge − fill (`calc(var(--inset-control) - var(--inset-fill))`, 12); a position below a line of type adds its line height. Write the arithmetic, with a comment, never the resulting number. E.g. `top: calc(var(--space-page) + 35px); /* site-name line-height 19px + 16px margin */`.
- **Paired rows run flush to their container.** Where a row pairs a name with a value, the name sits on the container's left content edge and the value on its right — no inset of their own — so every row above and below shares the two lines. An inset pair beside a flush one reads as drift. The list row and the table already work this way (`components/list-row/`, `components/table/`).
- **One grid: three columns, `24` apart.** On a wide screen, anything set side by side uses three equal columns with the `24` gap; on a phone, one. Content gets room to breathe at three, and every grid on a page shares the same lines.
  - **Tiles take a column each** — specimens, icons, examples, three across. Small tiles (colour swatches) split a column in two: six across. A tile is the stage at one size, its name and sentence under it. A grid whose items set their own widths is a list pretending to be a grid.
  - **Lists follow the same columns.** One column is the strong default: the name, its sentence under it, a value at the right of the name's line. Two columns are common when names are scanned down the left: the name takes the first column, a third of the width, and the description the other two. Three columns are the least common: a name, a description and a value, a third each. Because every list sits on the same three columns, the second column starts at the same place in every list on the page — never wherever a row's content happens to end.
  - **No kind label on a row.** A mono label for a row's kind (Tool, Page, Explorer), stacked over its name or set beside it, is an eyebrow by another name. Say what the thing is in its description. A row's value is a figure or a state that changes (a price, a date, a count), never a category. Tables stay the exception: columns of values are what a table is for.
- **Three widths, and a page holds one.**
  - `--container-read` (720px), centred — a page someone reads or scans down one column: paragraphs, a list of short rows.
  - Full width inside the `24px` inset, capped at `--container` (1280px) and centred — a statement that should stay on one line, media at its size, and every tool.
  - Never content that looks centred but isn't constrained, or a wide table floating in an unconstrained frame. Pick one and hold it; never let a container drift between the two.
- **A page scrolls; its first screen is composed.** The title, the hero and the room are arranged to fill the first screen, then the rest of the page follows at the gap. The only fixed things are the bottom slot (`patterns/bottom-slot/`), a docked control panel, and a stage and sheet, which is the one layout that fills the viewport (`starting-points/stage-sheet/`).
- **One breakpoint: `630px`.** Don't build a four-tier responsive system.
- Every grid and flex item that can hold a chart, a table or a long string needs `min-width: 0`, or its content will widen the column instead of scrolling inside it.
- A floating detail card over a canvas (a map, a diagram) is `position: absolute` within a positioned parent, `max-height: calc(100% - 48px)`, with its own `overflow-y: auto`.
- Inside a canvas or a scrolling surface, ends are masked with a **gradient fade to the ground colour** and scrollbars are hidden (`scrollbar-width: none` + the webkit pseudo-element). The page itself keeps the browser's scrollbar. Use the scroll fade (`components/scroll-fade/`): it fades to whatever the content sits on, and only at an end that is cutting something.

## Page composition

How a screen is arranged. Decide it before any styling.

- **Page or tool.** Ask one question: does the person work through data — many figures, a table they sort, filter or compare, five or more controls? Then it is a **tool**. Anything else — something to look at, play with, read or check — is a **page**. The topic and the words in the brief don't decide it: a "plant dashboard" with three plants is a page. Say which in the first reply ("A page: one view you check weekly"), so it can be corrected before anything is built. Components keep their sizes and uses on both; only the arrangement changes.
- **A page is a title, a hero, then content.** The title opens it. The hero sits right under it in the first screen. The hero is one of four things:
  - **an object** to look at or play with, with few words — a carousel card, a type toy (on a phone with controls, a stage and sheet);
  - **a statement** — the title is the hero, and a list or details follow;
  - **media with its text**, one block, the text `48` below the media;
  - **the main view in a card** — a chart, a week — about 60% of the screen tall, its numbers after it.
- **No page goes without a hero.** Where a page would have none, or only a bare title, give it one of the four heroes above: an object, a statement, media with its text, or the main view in a card. A figure that matters is a hero too: set it at Display on the stage, with its name.
- **Top is the default composition.** The title at the top, the hero right under it at the gap. With little content, the rest is anchored to the bottom — above the bottom slot when there is one — and the room sits between; with a lot, the rest follows at the gap and the page scrolls. Centre (the hero midway) and Bottom (the hero down with its support) are only for a single object that should float.
- **The hero is sized from the screen**, not a fixed number: a share of its width or height (a card about two-thirds of the width, media at the column's full width, a chart card about 60% of the screen tall), so it fills a phone and a desktop alike.
- **A tool is dense from the top.** No composition and no room: the title, then everything at the gap, read from the top. Figures, charts and tables; the controls docked to the corner (`patterns/control-panel/`); two columns on a wide screen where the content allows; full width.
- **In a tool with tabs, the tab's header is the page's header.** Each tab opens with its own title row — the title and the control that belongs to it — and nothing stands above it: no app title, no wordmark. Every tab's header takes the same size (Title on a phone, Display on a wide screen), so switching tabs never moves the page's weight, and its content starts `24` below the header row on every tab.
- **Expression lives in the arrangement.** A page feels designed because of its space, its hero and what's left out; a tool because of its precision. Neither gets a different button, a louder colour or more motion.
- **Inside a host's frame, the frame is the screen.** A tool often runs embedded — an artifact viewer, a side panel, an app's own chrome around it. Size from the container, not the window: container queries and `100%`, never `100vw` or `100vh`, which measure a window the tool doesn't own. Nothing fixed escapes the frame, and nothing assumes it is the full browser: the bottom slot, a docked panel and a takeover sit inside it.
- **Fixed things at the bottom clear the safe area.** Anything pinned to the bottom edge — the bottom slot, a thumb button, a takeover's way back, a sheet's pill — adds `env(safe-area-inset-bottom)` to its inset, and the page declares `viewport-fit=cover` so the value is real. Without it a phone's home bar sits on the main action.

## Surfaces

- **Default to no surface.** The page is the ground and most things belong directly on it, separated by `1px solid var(--color-divider)`. Reach for a card only when the thing inside is *content*: an image, a chart, a live demo, or a card you are literally demonstrating.
- **A list is never a card.** A table, a feed, a spec list, a set of rows — those get a heading and dividers on the page. Wrapping each one in a card is the fastest way to turn a calm page into a deck of floating boxes.
- **There is exactly one surface style.** `background: #fff` + `1px solid #ececec`. No second, quieter container — a box of `--color-fill-subtle` is not a softer card, it is a *second card style*, and two is one too many.
- **The stage: the page's hero surface, and a space of its own.** The stage is the primary surface on a page, right under the title: one quiet ground where the thing the page is about is featured. By default it is `--color-stage`, a solid grey at the `20px` radius, with no hairline and no shadow; whatever sits on it keeps its own. It has three jobs:
  - **A hero's backdrop, laid out like media.** The thing a page is about — a component, an object, a chart, a pattern — sits centred on the stage right under the title. The stage takes the page's own column — the same width as every other page, so nothing jumps between pages — `60%` of the screen's height on a phone and a desktop alike, and grows when its piece is taller. A wide piece (a table, a chart) fills it inside its padding (`48` top and bottom, `24` at the sides). What explains it follows at the gap — the proportions of a page whose hero is media, at the page's width.
  - **A small tool of its own.** The stage can hold a view of data that works like a widget inside the page — a calendar, a chart, a set of figures, or several of them in a carousel — with its own text, values and controls. This is where a page gets its air and its expression: the page around it stays plain so the stage can be generous.
  - **A specimen's tile.** Things shown side by side as equals — surfaces, icons, sizes — each on a tile of one size in the three-column grid, so the eye gets a rhythm and every item a frame.
  - **Inside the stage, space is the stage's.** The five spacing steps govern the page. Inside the stage, how far a piece sits from the edges and how its parts are spaced belong to the stage: sized from it, as a share of its width or height, the way a hero is sized from the screen. Give it room; never carry a fixed number from one stage to the next. Nothing else is freed: colour, type roles, radius and motion are the system's inside the stage as they are outside it, and a component placed on a stage keeps its own internal spacing.
  - **A widget sits on the stage by default, or on a card.** A small self-contained view — a boarding pass, a forecast, an agenda, a timer — takes the stage's ground, `24px` inside it. It may sit on a card instead (the one surface: white, the hairline) when the page around it is already the stage grey, or when a set of widgets reads better as objects. One or the other on a page, never both.
  - It is a ground, not a card: it never wraps a list in the page's flow and never groups controls or a form.
- **One quiet fill, for secondary controls and a row's leading circle.** `--color-fill-quiet` is the surface of a secondary control — a secondary icon button: grey, no edge, no shadow, deepening to `--color-fill-quiet-hover` on hover. It is also the fill that grows behind a bare icon button, a text button and a stepper's step on hover. It is never a container and never state; selection keeps `--color-fill-subtle`.
- `--color-fill-subtle` has one job: the **selected state** (a pressed segment, the current nav item, a chip that's on). It is not a background, not a well, not a panel, not a demo stage. If you are filling an area to group it, use a divider or nothing.
- The hairline is the constant.
- **The shadow is conditional, not part of the recipe.** `0 2px 14px rgba(0,0,0,.04)` goes on things that lift on hover — the nav pill, a floating call to action. Buttons are excepted: every button-shaped control carries the rest shadow at rest (see Buttons). There are three persistent-elevation exceptions. The collapsible control panel near the top of an artifact carries a shadow that establishes the control layer above the content. A carousel item always carries the lift shadow, because it's the object you pick up and move (see `patterns/carousel/`). A page's hero card — the media or main view in a card under the title — carries the lift shadow too, like a carousel item: it is the page's object. The tooltip, the toast and the cursor pill carry the hairline alone. Shipping a shadow on any other surface that can't be hovered is the mistake, not shipping one without a shadow.
- **Radius reads binary**: `20px` for cards and media; fully round for pills and buttons. Nothing in the 4–12px range.
- **Nested shapes are concentric.** When a filled shape has to sit inside a rounded one (a segment's fill in its frame, an option's fill in a menu), its inset is the same on every side it's near, and its radius is the outer radius minus that inset. Inside a pill that means the inset is `(outer height − inner height) / 2` on the top, the bottom and the near end. A shape that can't keep an even inset doesn't belong inside: drop its fill and let it be a mark.
- **Optical alignment: centre on what the eye sees.** A mark beside text centres on the text's capitals, not its line box. Uppercase mono sits 1px high in its line, so a `10px` mark beside it lifts 1px (`translate: 0 -1px`, which survives a rotation). Padding is even from the surface's edge to the ink, at both ends of a pill.
- **Rows decide the radius; 60px is the test.** A surface that holds one row — one line of text, or one row of controls — is a pill. Two rows or more, it's a card. When unsure, measure: under `--pill-below` (60px) is one row. The number is `20 + 20 + 20`, the least height where the straight side is as long as a card corner; between 40 and 60px a 20px radius makes a near-pill that matches nothing else in the system.
  - Fixed surfaces are decided in the markup: a toast is always one row, so always a pill; a picker menu is always several, so always a card. A control with a fixed one-row height is a pill whatever that height is: the 64px controls in the bottom slot are over 60px and still fully round (`--radius-slot`).
  - Surfaces whose content or state varies — a tooltip of unknown length, a table row that might wrap, a panel that collapses — are measured by their script once their height is known, and take `.is-pill` under the threshold.
  - When a surface changes rows in motion — a panel collapsing — animate the corner with the height, on the same duration and curve, from `--radius-card` to `--radius-row` (30px, half of `--pill-below`). A one-row surface is under 60px, so 30px always renders fully round, and since the browser draws the smaller of the corner and half the height, the shape changes continuously. Never animate toward `999px`: it passes the half-height cap within a few frames and reads as a snap. (The source actually uses 20, 50, 80, 110 and 999px — every value over 20px exceeds its own box height, so they all render the same. Use 20px or `999px`.)
- Three shadow levels only: rest `0 2px 14px/.04`, hover-lift `0 6px 20px/.18`, media `0 14px 34px/.24`.
- `backdrop-filter: blur(20px)` over a 50%-white fill — used once, on the floating cursor pill. It's a garnish, not a theme.
- `box-shadow`, not `filter: drop-shadow`, on anything transform-animated (iOS Safari smears the latter).

## Card composition

The constraint that does the most work in practice.

- **Three type styles to a card, maximum.** A title (Label), body copy (Body), and one emphasis — the large number (Display/Title) *or* the mono detail. Picking both is the mistake. Chart internals — axis ticks, tooltips, legends — sit outside the budget.
- **One headline to a view, and it leads.** Nothing small sits above it: no eyebrow, no name-and-About header, no Close link, no mono label. Navigation and the one action go in the bottom slot. The only thing allowed beside it is the info button (`patterns/artifact-intro/`). No kicker below it either, **and nothing on the line beside it.** A heading followed by a `<span>` descriptor — `## Colour · seven greys and one accent` — is the same mistake wearing a different hat: it turns the heading into a label and buries the summary in chrome. Say `Relay`, then describe it in body copy on its own line; not `RELAY · DELIVERY PLATFORM` stacked over `Overview`, and not `Colour` with a trailing gloss.
- If the descriptor is worth reading, it is a sentence under the heading. If it isn't, delete it. Usually it isn't — see Labels.
- **If a card needs a second line, it is body copy**, not a smaller heading and not mono.
- **A widget takes no summary sentence.** In a small view — a widget, a tile, a pass — the figures, names and values say it all; a sentence of Body that sums them up ("Four events. Free after four.") is out of place unless the person asked for one. Values stay (an artist, a place, "Between 2 and 4pm"); summaries go.
- A four-style card is the commonest failure: eyebrow, title, number, mono footer. Drop the eyebrow and turn the footer into a sentence.

**Show the rule, don't describe it.** When you need to state a choice — a rule, a do/don't, a before/after — the default form is a **two-column comparison row**: the generic version on the left under a secondary label, the house version on the right under a full-ink one, on the page with a divider above. It is faster to read than a paragraph, it proves the rule instead of asserting it, and it needs no card. Use it wherever you would otherwise write "prefer X to Y".

## Data beside data

When two views show the same records — a chart beside the table it comes from, two summaries in one panel — they are read across, not one at a time.

- **The order is locked.** A chart beside a table of the same items keeps the table's order, even where a sorted chart would read better alone. The eye scans from a row to its bar; a reordered chart makes it hunt.
- **Similar views differ in form.** Two bar charts side by side read as one chart repeated. Make one chunky and full width, keep the other fine, or change one's form, so the eye tells them apart before it reads either.
- **Prefer a measure with spread.** A summary that barely moves between subjects — an average that puts everyone within a few tenths of each other — says nothing. Use the measure that separates them (a share, a rate against the field), and demote or cut a figure that clusters.
- **Print what the colours compare against.** Where cells are coloured against a baseline, print the baseline beside the table, aligned to its columns, with the rule in words ("green above 10.2"). The reader can check the table against its own explanation without asking. When a personal baseline is in play, print both rows.
- **Check the density at phone width first.** Before building a chart of many series, sketch it at `390px`: twelve lines that read on a desktop can be a tangle on a phone. Cut the series or switch the form then, not after it's built.

## Labels

The heading names the section and the content names itself. Most labels are a second name for something already named, and a page of them reads dense and administrative. Lean towards none.

- **A heading is enough.** A section opens with its heading alone. A sentence goes under it only when it says what the content can't: a caveat, a rule, an instruction that isn't obvious. "Cumulative P&L, day by day" under "Equity curve", or "9 open" above a table of nine rows, repeats the content. Cut it.
- **Prefer no label at all.** Cover the label: if the control still says what it is, the label goes. Chips reading Equities / Options / Futures, a segmented 1W / 1M / YTD, a picker reading "All accounts", a search box with its icon all name themselves. A bare control still takes an accessible name: `aria-label` on the control or its group.
- **Label when the value alone is ambiguous.** A number ("40" means nothing without "Capacity"), a slider, an on/off pair like Shown / Hidden, a field someone types into. A placeholder never labels a field someone fills in, because it vanishes as they type. The one exception is a single field with a button beside it that names it ("Add guest").
- **Never label twice.** A control under a heading that already names it takes no label of its own. "Invite link" over a field labelled "Link" is one name said twice.
- **A group is all labelled or all bare.** Controls side by side (a filter bar, a form row, a control panel) either all have a label above them or none do. One labelled field beside bare ones pushes its control off the shared line and the row breaks. If one control in a group needs a label, they all get one.
- **A label is Label, `8px` above its control, in a field** — except inside a control panel (or a stage and sheet's sheet), where it is mono and sits on the left with its control on the right, every control filling one column up to `--control-max` (200px) so they all line up, and a slider's value riding on its thumb as a tooltip (see `patterns/control-panel/`). The input, picker and slider bring their own (`.input-field`, `.picker-field`, `.slider-field`); a segmented control, a chip row or a stepper goes in `.control-field`. A checkbox, a radio and a switch carry their label beside them, `16px` from the mark or the track. All four are the same shape.
- **Values keep their names.** A figure still takes its mono name above it (see `patterns/type-pairs/`), because a number with no name is a guess. These rules are about chrome, not data. One exception: a value under a value, where the place names both — a list row's result over its odds (`components/list-row/`), a table cell's figure over its change. The column or the row says what each is; a free-standing figure still takes its name.

## Components

The things the source site never needed. It was a handful of fixed elements
over one draggable object, so anything with filters, tables, panels or
status had to be invented. These are the decisions, so they stop being a fresh guess each
time. Change them freely — but change them here.

### The component library

Built components live in `components/`, next to this file. Each folder is
one component: `<name>.html` (markup), `<name>.css` (tokens only),
`<name>.js` when it has behaviour, and a `README.md` with its states and
rules.

1. Reach for a component only when the page asks the question it answers.
   The index below says which question that is.
2. Read its `README.md` before copying anything.
3. Copy the `.html`, `.css` and `.js` into the project as they are, header
   comment included. The header names the component and its version, so a
   project can be checked against the library later.
4. Change a copied component only to fit the project's content. If the
   change is a better rule, it belongs in the library, not the project.

| Component | Reach for it when | Folder |
|---|---|---|
| Button | an action needs a control — the pill, the large pill for a screen's main action, or the quiet text treatment for infrequent actions | `components/button/` |
| Result pill | an outcome that is good or bad in itself — Win, Loss, Tie — in the polarity colours | `components/result-pill/` |
| Toggle chip | several filters must be seen and flipped at once — and a select or segmented control won't do | `components/chip/` |
| Range slider | a continuous value, set by drag or keyboard | `components/slider/` |
| Segmented control | one choice out of a few, always visible — a view switch, a denominator, the page nav | `components/segmented/` |
| Tooltip | a detail worth having but not worth printing — inline, dropped on click, or announced by the cursor pill | `components/tooltip/` |
| Toast | an action finished somewhere the result can't be seen — copied, saved, sent | `components/toast/` |
| Table | rows of records — any list with more than one value per row | `components/table/` |
| Line chart | values over time, one series against the rest — the shape first, the values on hover | `components/line-chart/` |
| Picker | one choice from a list too long to show at once — a select menu | `components/picker/` |
| Accordion | sections worth having but not worth showing all at once | `components/accordion/` |
| Input | text has to be typed — a name, a URL, a search, or a few lines in a text area | `components/input/` |
| Switch | a setting is on or off, and takes effect at once | `components/switch/` |
| Choice | a checkbox or a radio — a choice that needs its own line of text | `components/choice/` |
| Stepper | a small whole number, set a step at a time — guests, copies, a quantity | `components/stepper/` |
| Icon button | an action is clear from an icon alone — back, more, share, close; bare in a row beside one primary | `components/icon-button/` |
| Menu | a record has three or more infrequent actions — behind the More button, never a labelled one | `components/menu/` |
| Sortable list | the order of a short list is the user's to set — priorities, steps, a queue | `components/sortable/` |
| Timeline | steps over time — an order, a booking — done, now and still to come | `components/timeline/` |
| Calendar | a value a day, on the dates it happened — which way each day went, and how far | `components/calendar/` |
| Scroll fade | an area inside the page scrolls — its cut ends dissolve into the ground instead of meeting a line | `components/scroll-fade/` |
| List row | records with one value each, read down a phone — the name with its value on one line, a sub-line under both, an icon or an avatar leading | `components/list-row/` |
| Takeover | one thing opened over everything — a record's detail — opaque, the way back under the thumb on a phone and an X top right on a wide screen | `components/takeover/` |
| Stage navigation | a stage holds several views — links that name the view each goes to | `components/stage-nav/` |

### Starting points

A starting point is a whole screen: patterns and components already arranged into one kind of tool. Pick the one that fits, copy it with everything it requires, then swap in the tool's own content. They live in `starting-points/`, in the same shape as patterns.

| Starting point | Reach for it when | Folder |
|---|---|---|
| Tool | records you filter and read — the intro, a control panel of three selects or segmented controls, and a table | `starting-points/tool/` |
| Stage and sheet | a phone tool whose controls change something you need to watch — the controls split the screen instead of covering it | `starting-points/stage-sheet/` |
| Stage and list | a view and the records behind it — pick on the stage, read in a list that rises beside it, with one thumb button to open, close and go back | `starting-points/stage-list/` |

### Patterns

A pattern arranges components into a piece of a page: the answer to "how does this page open?" rather than "how do I build this control?". The test is whether it contains other components. Patterns live in `patterns/`, in the same shape as components, and each README starts with the components it needs (`Requires: …`) — copy those too.

Patterns add layout and nothing else. Every colour, type style and surface inside one comes from the tokens and the components; a pattern that sets its own type is forking the system.

For a tool, reach for a starting point first (above), then the patterns, then fill them with components.

| Pattern | Reach for it when | Folder |
|---|---|---|
| Artifact intro | a page or tool opens with its title, and the info button beside it says what it is | `patterns/artifact-intro/` |
| Control panel | a tool's controls, docked to the corner — or a long page needs a contents list | `patterns/control-panel/` |
| Type pairs | two pieces of text need a hierarchy — a title and a line, a number and its name, a page's opening | `patterns/type-pairs/` |
| Carousel | one piece of content at a time — projects, photos, videos — each with a caption | `patterns/carousel/` |
| Bottom slot | something pinned to the bottom of the screen — the page nav, the main action, or the nav docked beside one action or one select | `patterns/bottom-slot/` |

The sections below cover components not yet in the library. When one is
built, its section moves into that component's `README.md` and it joins the
index.

### Links, focus, disabled

- **Links**: no underline, `--color-text-secondary`, full ink on hover.
  Inside running prose, underline on hover instead — a 50% link in a 50%
  paragraph is invisible.
- **Focus**: `:focus-visible { outline: 2px solid var(--color-text);
  outline-offset: 2px; }`. Full ink, not the accent — the accent means
  attention, and focus is a position, not a highlight. Never remove the
  outline without replacing it.
- **Disabled**: `rgba(0,0,0,0.3)` ink, no hover, no shadow,
  `cursor: not-allowed`, and the real `disabled` attribute. The one place a
  30% value is correct, because it signals *nothing will happen here*.

### Theming

Theme by **overriding token values, never by renaming tokens**. A theme is a
block that redefines `--color-*` on `:root[data-theme="x"]`; every component
keeps reading the same names. If a prototype needs a different look, change
the values and leave the vocabulary alone.

- **A reversed region takes `data-theme` on its own element.** A dark panel or a black stage on a light page is `data-theme="dark"` on that element (and a light one on a dark page, `data-theme="light"`): it repaints its own ground and ink, and everything inside reads the region's tokens. Never copy the dark values onto the element by hand.
- **A reversed region is rare.** One per screen at most, and only where it separates two things that would otherwise run together. It is not a way to add colour.

## Diagrams and SVG

- **Text inside a scaled `viewBox` does not stay at its nominal size.** If
  the SVG is 1200 units wide and renders at 600px, 16px type draws at 8px.
  Either set `viewBox` units equal to the rendered pixel size and redraw on
  resize (what the charts in the reference site do), or divide every font
  size by the scale factor. Check it at the smallest width you support.
- Node fill: `--color-surface` with a `1px` `--color-hairline` stroke.
  Selected: the hairline goes to full ink at `1px` — not a glow, not a
  colour. A second `2px` ring at `--color-fill-subtle` if you need more.
- Solid black node fills are for one or two emphasis nodes only; label them
  in `--color-bg`. More than that and the diagram reads as a bar chart.
- Edges: `1px` `--color-hairline-strong`, round caps. Directed edges get a
  small solid triangle in the same ink; never an outlined arrowhead.
- Dashed is reserved for **provisional or optional** — a planned edge, a
  drop zone. Never for a live edge, and never on gridlines or axis rules.
- **Dotted is for chart guides.** Gridlines in a chart are dotted — 1.5px
  dots 4px apart in `--color-hairline-strong` — so they read as reference,
  not data (see `components/line-chart/`). Dotted means nothing else.
- Edge labels sit on a `--color-bg` rect with no stroke (a halo), so the
  edge doesn't run through the text. Caption or mono, secondary ink.
- Hit targets: at least `24px`, separate from the drawn mark.

## Motion — the constant

**Durations**

| Token | Value | Use |
|---|---|---|
| fast | `160ms` | hover, colour, fades that should feel instant |
| base | `250ms` | small UI scaling in/out, text swaps, a moving fill over dense targets |
| deliberate | `450ms` | nav, and a moving fill over a few large targets — meant to read as considered, not snappy |
| entrance | `500ms` | a container appearing |
| slow | `800ms` | full-surface takeovers, cross-page transitions |
| carousel | `1200ms` | the main draggable object settling (`--duration-carousel`, `patterns/carousel/`) |
| spring | `533ms` | the spring's settle (`--duration-spring`) — only ever with `--ease-spring` |

**Duration follows density, not component.** The same motion runs at different speeds depending on how often the pointer crosses its targets. A fill gliding between two or three large options — the page nav, a segmented control — takes `deliberate`: it moves rarely, and the pause reads as care. The same fill gliding between dense, repeated targets — table rows, list items — steps down to `base`, because at 450ms it trails a pointer sweeping down a column. Step down one token; never invent a value in between.

**Easing — the rule is strict**

- `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` — a strong ease-out, for anything **entering or exiting** the screen.
- Plain `ease` — for **hover states and colour changes**. Using the strong curve here makes hovers feel sludgy.
- `--ease-spring` with `--duration-spring` — the system's signature. Origami's bouncy animation at speed 10, bounciness 5 (tension 299.6, friction 27.05): a pop that overshoots by about 2% and settles in 533ms. It's a `linear()` curve drawn over that duration, so the two always travel together; on another duration it is a different spring.
- `--ease-in-out` — a closing fade that holds, then goes, so a pop is seen on the way out (a menu closing).
- No other curve with overshoot, and no other spring.

**The spring — what it's for**

- **Transforms that arrive.** Scale and rotate on the way in: a menu, a tooltip, a toast, the cursor pill, the chart's tooltip, a takeover. A mark appearing: a check and its fill, a radio's dot, a chip's dot. A chevron's turn. A fill moving to its new place: a segmented control's, a switch's thumb, a table row's, a menu option's. A growing fill behind a bare icon button, a text button or a stepper's step. A press springing back.
- **Scale is where it shows.** Things pop by scale: small things from `0`, menus from `0.8`, large surfaces from `0.95`. Fills and discs grow rather than fade in.
- **A fade never outlasts the move.** Opacity is quick: `--duration-base`, on `--ease-out` as something arrives and `--ease-in-out` as it leaves, never on the spring. The scale carries the pop; a fade that runs longer than the move leaves something that has stopped but hasn't gone.
- **Never** for size or layout (an accordion's height, a corner's radius, a sheet's geometry), colour, text, hover or focus — those keep `--ease-out` and plain `ease`.
- **Never for something shrinking to nothing.** A spring to `scale(0)` passes zero and flips the thing over. A tooltip, toast or pill closes on `--ease-out` at `base`: the open state declares the spring, the closed state the ease, and the destination's transition wins. A menu closes to `0.8`, so it pops on the way out too, its fade on `--ease-in-out` over `--duration-base` so it's seen through the dip and gone as the dip ends.
- **Where a script waits for a transition**, it reads the element's own transition time rather than a constant, so the spring plays out (see `components/picker/`).

**Patterns**

- **Scale-in from `0`** for small things that pop (pills, tooltips, toasts) with a chosen `transform-origin` — a tooltip grows from the corner you clicked, a toast from the button it confirms. On the spring.
- **Scale-in from `0.8`** for menus, from the trigger's corner; **from `0.95`** for large surfaces, paired with opacity. On the spring.
- **Press scales down.** A handle under a finger or a held key (a slider thumb, a drag handle) scales to `--scale-press` (0.85) while held: in on `fast`, back on the spring. It's the tactile counterpart to the tooltip's scale-in.
- **On touch, button-shaped controls press too — just less.** A pill button, an icon button or a chip under a finger scales to `--scale-tap` (0.97) as well as playing its hover response: in at once, back on the spring. Touch only — with a pointer, buttons lift and don't press. Large surfaces never press: the large button, rows, cards and panels keep their lift or ink change. The exception is a thing you pick up to move: a sortable item gives to `--scale-tap` under any pointer, then grows to `--scale-lift` once it's carried (see `components/sortable/`). Nothing presses under reduced motion.
- **Blur as a crossfade bridge**: a flat opacity crossfade reads flat however you tune it. A hover reveal is `opacity 0→1` + `scale 1.015→1` + `blur(6px)→0` over `300ms` plain `ease`.
- **Drop, swap, rise** is how words change in place — a caption, a navigation label, a list's figure after a refresh. The words drop `16` and fade on `base`, change while hidden, then rise back on the same move (`.swap` and `.is-leaving` in `tokens.css`): add `.is-leaving`, wait `--duration-base`, swap the words, force a reflow (`el.offsetWidth`), remove it. Never a crossfade of two strings over each other, never a typewriter.
- **Clip-path reveals text**, not width: `clip-path: inset(0 100% 0 0)` → `inset(0)` wipes left-to-right and works across wrapped lines.
- **Stagger with JS, not `transition-delay`** when it should only apply on entrance — a CSS delay applies symmetrically and makes the close sequence run backwards. ~100ms is the stagger.
- **Animate named properties, never `all`.** Transform and opacity by default; layout properties only with a comment justifying the reflow.
- **Every transition gets a `prefers-reduced-motion` counterpart** setting `transition-duration: 1ms`.
- Where a JS constant mirrors a CSS duration, say so in a comment on both sides.

## Hover states and tooltips — lean in

The source site puts an unusual amount of its information *behind* a hover,
and that is a feature worth copying, not a quirk to tolerate. The custom
cursor pill, the click-to-drop tooltip, an image that reveals its details on
hover and the nav indicator's hover preview all exist so the resting page can
stay quiet.

- **Default to a hover reveal rather than permanent secondary text.** If a
  value is useful but not load-bearing — a precise figure behind a rounded
  one, a full timestamp behind "Yest.", a definition, the arithmetic behind a
  total — put it in a tooltip instead of printing it.
- **The tooltip is the one place mono is unreservedly right.** `10.5px`,
  `+0.3px`, uppercase, secondary ink, on a `20px`-radius surface with the
  hairline. It is a value or a terse gloss, so it gets the value treatment.
  Expanding tooltip use is the cheapest way to cut mono out of the resting
  page without losing it from the system.
- **Grow it from where it belongs.** `transform: scale(0)` → `scale(1)` over
  `--duration-pop` (350ms) with the ease-out curve, and set `transform-origin` to the thing it
  explains — the click point, the button it confirms, the mark it labels.
  A tooltip that fades in place reads as a layer; one that grows from a point
  reads as that point speaking.
- **Then reveal the text.** `clip-path: inset(0 100% 0 0)` → `inset(0)` over
  `--duration-reveal` (550ms), starting once the box has finished scaling. Wiping beats fading
  and survives wrapped lines, which a width transition doesn't.
- **Hover is mandatory, and the bias is toward more of it.** Every interactive element — buttons, pills, selects, segments, chips, table rows, links, toggles — responds on hover: lift for buttons and surfaces, ink-brighten for text, a gliding fill for table rows (see `components/table/`), fill-deepening for chips and segments. A control with no hover response is a defect, not a minimalism choice. A hidden layer crossfades through a 6px blur.
- **No native tap highlight.** The grey box a mobile browser flashes on every tap is the plainest sign of a web view, so `tokens.css` turns it off for everything (`-webkit-tap-highlight-color: transparent`). Never bring it back. **Every tappable component also turns it off on itself**, so the browser's flash can't fight the component's own pressed state on a page that loads the components without the tokens' reset (another platform's page, a copied component). A new tappable component does the same.
- **On touch, the hover response is the press.** A touch screen can't hover, so the same response — lift, ink-brighten, fill-deepening — plays while the finger is down: in at once (`--duration-instant`), out on its usual timing when it lifts. Wrap it in `@media (hover: none)` beside the hover rule it mirrors. iOS only applies `:active` when the page listens for touches: put `ontouchstart` on `<body>`.
- Hover-only information still needs a non-hover path: a tooltip on a chart
  point needs the table view; a tooltip carrying a definition needs the
  definition somewhere reachable. Hover is an upgrade, never the only route.

## Interaction signatures

These are the recognisable moves. Reach for them when the context fits; don't force all of them in.

- **Custom cursor pill.** `cursor: none` on the target, a small uppercase-mono pill ("Learn more", "Open", "Play") follows the pointer and scales in. Position tracks instantly; only the scale transitions.
- **Hover means lift or brighten.** Shadow deepens, or secondary text goes to full black. Never a background or colour change — except two fills: the one moving fill (a segmented control's indicator, or a table's row fill, gliding to the thing under the pointer), and the growing fill, a quiet circle or pill that scales up from the centre behind a bare icon button, a text button or a stepper's step — on the spring, shrinking away on the ease.
- **Opaque full-bleed takeover** instead of a dimmed modal (`components/takeover/`). No click-outside-to-close — the way back (under the thumb on a phone, an X in the top-right corner on a wide screen), and Escape.
- **Moving indicator as its own element**, absolutely positioned behind the links rather than a background on the active link, so it can glide between tabs. Hovering a sibling tab retargets it as a preview of where you'd land.
- **Drag-first input.** Grab cursors, `touch-action: none`, pointer-tracked 1:1 with no transition mid-drag, then snap on release past a distance *or* velocity threshold.
- Page-to-page uses native cross-document view transitions: dismiss the outgoing snapshot in 1ms, animate only the incoming one, so motion reads as arrival rather than dissolve.

## Voice

Sentence case. Em dashes with spaces. Short, flat, unsold: "Designer at a small software company", "Built for checking quickly.", "Previously — a spreadsheet, then a script". No exclamation marks, no "Unlock", no "Seamlessly". Mono microcopy is uppercase.

- **A method is explained as principles, in the present tense.** Say what a ranking or a score is trying to do and how. Its history — versions, dates, what changed — lives in the repo, never under the table.
- **Three sentences, at most, beside a table.** An explanation that needs a fourth means the table is missing a printed number: print it (see Data beside data).

## Avoid these defaults

The point of this skill is output that doesn't read as model-generated. These are the tells:

| Tell | Instead |
|---|---|
| Indigo/violet/blue gradient hero or heading | Achromatic. Black on white. |
| Inter, or a generic system-ui stack | The SF Pro Display stack |
| `border-radius: 8px`–`12px` | 20px, or fully round |
| `transition: all 0.3s ease` | Named properties, the duration tokens, the right curve |
| Everything at 200–300ms | 450ms for nav, 800ms for surfaces |
| `line-height: 1.5` / `1.6` on headings and UI | Tight px line-heights |
| `font-weight: 600`/`700` headings | 500 |
| Grey-100/200 borders and `shadow-lg` cards | `#ececec` hairline, shadow only if it lifts |
| Three-column feature grid with icon circles | One hero under the title, sized from the screen |
| Emoji in headings or labels | Nothing, or uppercase mono |
| Coloured badge pills (green/amber/red tints) | Mono uppercase text at 50% black. Polarity is never a badge either: a fill on a table cell, or ink on a signed value. A result (Win / Loss / Tie) is the one pill: `components/result-pill/` |
| Centred hero: big title, subtitle, two CTAs | The title first, the hero under it, the nav in the bottom slot |
| Glassmorphism throughout | One blurred element, at most |
| Tailwind utility soup with arbitrary values | The tokens in `tokens.css` |
| Mono as a subtitle, section header, column header or button label | Label for subtitles and headers, Interactive for controls |
| The accent on every active tab and toggle | Subtle fill for state; accent for one flagged value |
| An eyebrow stacked over every title | One headline, then body copy |
| A `<span>` descriptor on the heading line | A sentence under the heading, or nothing |
| Permanent secondary text for every detail | A hover reveal, with the detail in a tooltip |
| A coloured status badge, or status by opacity | Glyph + word at full ink |
| A card with four type styles | Title + body + one emphasis |
| `gap: 10px`, `padding: 13px`, odd one-off values | 4 / 8 / 16 / 24 / 48 / 64, no exceptions |
| Content running the full width of a 2560px monitor | `--container` (1280px), or `--container-read` (720px) for reading, centred |
| A list, table or feed wrapped in a card | A heading and dividers on the page |
| A `fill-subtle` box used as a quieter card | Nothing, or a divider. One surface style only |
| A grey box around a list, a form or a group of controls | The page. The stage features the page's hero |
| A mono kind label on a row, above or beside its name | The name and its description; the description says what it is |
| A list with a second column that starts wherever each row ends | The three-column grid: one column, or the name in the first third and the description in the other two |
| A shadow on a card that can't be hovered | Hairline alone; shadow means it lifts |
| A name, an About link or a Close link above the title | The title first; links in the bottom slot |
| A min-height or spacer to push content to the bottom | `margin-top: auto`: the room, not padding |

## Common mistakes

- **Using the strong ease-out on hovers.** It's reserved for enter/exit. Hovers use plain `ease`.
- **Adding a third type size** because the display size "feels too big next to body." Flat is the intent.
- **Reaching for a mid-grey** (`#888`, `#666`) instead of `--color-text-secondary`. There is one grey ink; `#808080` is it, by its token.
- **Using mono because it looks technical.** It is a treatment for values, not a flavour. Count the mono on a finished page — if it's more than a handful outside tables and axes, cut it.
- **Letting a value land between steps.** `12px` and `20px` feel harmless and are exactly how the scale dies.
- **Spending the accent on control states.** Every toggle, tab and segment is a tempting target and all of them are wrong. State is the subtle fill; the accent is for the one thing you want looked at.
- **Yellow text, or yellow on a coloured fill.** The accent is a fill under black ink. Full stop.
- **Shipping a shadow on something that doesn't lift.** The hairline is unconditional; the shadow earns its place by being hoverable.
- **Reaching for a card to group things.** Grouping is what a heading and a divider are for. The card is for content.
- **Inventing a second container by filling it.** `fill-subtle` as a panel background is a card wearing a disguise. The stage is the only filled ground, and only to feature one object or tile a specimen.
- **Speeding motion up** because 800ms feels slow in isolation. It doesn't in context.
- **Skipping the reduced-motion block.**
- **Padding to fill the screen.** A section given a min-height, or a spacer, so the next one lands below the fold. The room does that job, and only when there's room to give.
- **Putting small things above the title.** A name, a breadcrumb, a Close link: they make the title read weaker and take the room the composition needs.
- **Calling it a tool because of the topic.** "Dashboard", "tracker" and "planner" don't make a tool; working through data does.

## Before calling it done

Each of these was built, seen live and undone. One look each.

- A chart beside a table follows the table's order.
- No summary figure that clusters; each one separates its subjects.
- No title above a tab's own header.
- No custom selector, slot height or panel where a component does the job: the picker, the segmented control, the slider, the bottom slot at 64, the control panel's placements.
- No style toggle left in from building. The chosen style is the only style.
- A slider that recalculates records commits on release.
- No chart drawn before its density was checked at phone width.
- Dividers are `--color-divider`, solid, never black at an opacity or a one-off line; a panel on a phone keeps `16` inside, not more.
- Seen beside its neighbour, at the person's form factor, in the host it lives in.
