# Segmented control

One choice out of a few, always visible, with a fill that glides to the choice and previews where a click will land.

From the source site's nav pill, which switched between its two top-level pages.

## Rules

- **One truth at a time.** If several options can be on at once, it's a row of toggle chips, not a segmented control.
- **The selected fill is its own element.** `.segmented-indicator` sits behind the options and glides between them over `--duration-deliberate` (450ms) on `--ease-out`. It is `--color-fill-subtle`, because selection is state — never the accent.
- **Hovering an option previews it.** The indicator slides under the hovered option and slides back when the pointer leaves the control. Mouse only: touch has no hover to preview.
- **Unselected labels sit at 30% and go to full ink** when indicated or focused. Opacity transitions with plain `ease` over the same 450ms, so the label and the fill move together.
- **The frame lifts.** It carries the rest shadow and deepens to `--shadow-lift` on hover, like a button.
- **Metrics follow the button.** The default control is exactly the height of a pill in the same type — 36px (`--height-control`) with either type. `.segmented--large` is the bottom-slot size, `--height-slot` (64px), for the page nav and anything beside it at the bottom. A label sits as far from the frame's edge as a button's label from its own (`16px` at 36, `24px` at 64): the fill is `4px` in and the option pads the rest.
- Two to four options. Past four, use a select.

- **Page nav: the route decides, the click navigates.** The current option is marked from the page's address when the page loads (or the route changes, in an app with one), never from a tap event, so the fill can never disagree with the view showing. Each option is a plain link that navigates on click by itself: nothing waits on the segmented control's script to move. The fill is the only mark of the current page, and it must be unmistakable at a glance.

## Use

- **In-page switch:** `<button>` options with `aria-pressed`, in a `role="group"` with an `aria-label`. `segmented.js` switches in place and fires a bubbling `segmented-change` event with `detail.value`.
- **Page nav:** `<a>` options in a `<nav class="segmented segmented--large">`. Mark the current page's link `.is-active` and `aria-current="page"`. A site-wide nav at the bottom goes in the bottom slot (`patterns/bottom-slot/`), which pins and centres it.
- **List:** `.segmented--list` stacks the options down a column, on the page with no frame — a contents list, a list of views. Options rest at secondary ink rather than 30% (a long list at 30% can't be read), the fill is a pill, and it glides on `--duration-base` because a list is dense. Move the selection from script by dispatching `segmented-set` on the control with `{ detail: { option } }`.
- **Gliding across pages:** add `view-transition-name: segmented-indicator` to the indicator and `@view-transition { navigation: auto; }` to both pages, and the fill glides from one page's option to the next.
- Type: `.t-control` in-page, `.t-label` in the nav.

## Changes in v0.8.0

- Page nav: the current option comes from the route, never from a tap; options are plain links that navigate on their own.

## Changes in v0.7.0

- The fill lands on its choice on the spring.

## Changes in v0.6.0

- A label sits as far from the frame's edge as a button's label from its own: options pad by edge − fill, `12px` at 36 (was 16) and `20px` at 64 (was 24), so a row of segments and buttons lines up inside. The fill stays `4px` in at both sizes.

## Changes in v0.5.0

- `.segmented--large`, 64px (`--height-slot`), replaces the nav size: the page nav is now exactly the height of the large button and select beside it in the bottom slot. It was 61px from padding. `.segmented--nav` still works as an alias.

## Changes in v0.4.0

- The frame is `--height-control` (36px) whatever the type; with `.t-label` it was 37px.

## Changes from the source

- Frame hairline is `--color-hairline` (`#ececec`), not `#f8f8f8`.
- Nav option padding is 16 / 24px, not 20 / 24px, to stay on the scale. The nav is 8px shorter.
- The 2px gap between options is gone. It was off the scale, and the fill covers the whole option anyway.
- Labels use the system's −0.1px tracking, not −0.25px.
- Keyboard focus brings a label to full ink, so the focus outline isn't drawn at 30%.

## Changes in v0.3.0

- The indicator is placed from layout offsets, so it lines up inside a scaled or zoomed container.

## Changes in v0.2.0

- `.segmented--list`: the control as a vertical list on the page.
- `segmented-set` event to move the selection from script. Links take `aria-current`; buttons keep `aria-pressed`.
