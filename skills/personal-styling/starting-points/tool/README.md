# Tool

A tool on one page: the title, the controls, then the records they change. Start here for anything you filter and read: a monitor, a log, a tracker read at a desk.

Requires: artifact-intro, control-panel, table

## Rules

- **Three blocks, in this order, `24px` apart.** The artifact intro, the control panel, the table. Nothing goes between them: no summary line, no stat row above the table, no second heading.
- **Three controls to start.** The panel opens with the three controls that change the table most, all selects or segmented controls, so the panel is one even row of pills on a wide screen and one even list on a phone (see `patterns/control-panel/`). No chip groups.
- **The table is the content.** Full width, the records the controls choose. A chart that summarises them goes under the table, never above it.
- **On a phone, the same order.** The panel starts open above the table; if people change the controls while reading far down, dock the panel instead (`.control-panel--docked`).
- **When the controls change something you watch** rather than records you read, start from the stage and sheet instead (`starting-points/stage-sheet/`). When the records come from picking on a view, the stage and list (`starting-points/stage-list/`).

## Use

- Copy `tool.html` and `tool.css`, then the files of every pattern and component it requires, and theirs (accordion, segmented, picker, tooltip, button).
- Rename the title, the description, the three fields and the columns. Keep every `id` unique.
