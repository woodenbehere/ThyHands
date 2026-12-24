---
title: Colours, themes and layout
summary: The palette in light and dark, the theme button, one column or two, and styles that came along from the sibling apps.
shots: 390-light-8-history 390-dark-8-history 884-light-8-history
---
## The palette

Every colour is a **custom property** set at the top of [[src/css/0010-colours-and-layout.css]]:

| Name | What it is | Used for |
|---|---|---|
| `--deep` | Evening indigo | Titles, main buttons, prayed nights |
| `--dawn` | Vesper plum | Prayers said, small headings, "Not today" |
| `--gold` | Gold | Finished sections, medals, stars |
| `--bg`, `--paper` | Warm parchment | The backgrounds of boxes and cards |
| `--sky1` to `--moon` | Dusk | The night scene |

The rest of the stylesheet says `var(--deep)`, never a colour itself, with a few exceptions such as the medals' metals. The dark theme gives the same names other values.

## Light, dark and Auto

The button in the header goes **Auto → Light → Dark** ([[applyTheme]]). **Auto** follows the phone through `@media (prefers-color-scheme: dark)`; the other two set `data-theme` on the page. The dark colours are written twice, once for each way of getting there, because CSS has no way to say "this media query *or* this attribute" in one rule.

!shot 390-dark-8-history | Dark

## One column or two

Below 640 pixels the cards run down one column. From 640 up, the page becomes two equal columns.

!shot 884-light-8-history | Unfolded

Look at the edges of these pictures: the title and the cards touch the sides of the screen, and the cards sit against one another. Rose Garden of Mary has rules for the page's margins, the gaps between cards and the page's background; this app's stylesheet, copied from the same family, doesn't have them, and hasn't since version 1. It's at the top of the [list of problems](#/issues).

## Rules that come later win

The files are joined in number order, and where two rules are equally specific, the **later** one wins. The app uses that: files up to `0210` came from the sibling apps, and the later ones adjust them. For example `0060` makes a prayed day pale plum, and `0230` makes it indigo.

It also means some of the earlier rules style things this app doesn't have, like an intentions journal.

## Small touches

- The prayers' text size is one number, `--ps`, multiplied into the sizes in the sheet, so **a** and **A** scale them together ([[applyFs]]).
- `env(safe-area-inset-…)` keeps content clear of the notch and the home bar.
- Anyone who has asked their phone to **reduce motion** gets no animation at all, and no falling starlight.
