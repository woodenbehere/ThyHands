---
title: A JavaScript primer for this app
summary: The handful of JavaScript ideas the app leans on, each shown with a line of its own code.
---
You don't need to know JavaScript well to follow this book, but a few patterns come up on almost every page.

## Short functions

```js
const $ = id => document.getElementById(id);
```

`id => …` is an **arrow function**: it takes `id` and returns what's after the arrow. `$('todayCard')` finds the element with `id="todayCard"`. The app uses `$` everywhere.

## Building HTML from strings

```js
`<p class="today-set">${esc(sc.theme)}</p>`
```

Strings in backticks are **template literals**: `${…}` is replaced by the value between the braces. Most of the screen is drawn this way. Anything you typed goes through [[esc]] first, so a `<` in a look back shows as a `<` and can't be taken for part of the page.

```try
id: esc
title: Why typed text goes through esc()
kind: logic
show: esc
ideas: Remove `<` from the pattern and see which line changes | Add an apostrophe to the pattern and to the table, as `"'": '&#39;'`
---
for (const typed of ['A quiet evening', 'Bread & soup', '<b>Loud</b> neighbours, forgiven', 'She said "stay"']) {
  print('typed:   ' + typed);
  print('in page: ' + esc(typed));
  print('');
}
```

## Pictures from strings too

The night scene, the prayer icons and the medals are all **SVG**: shapes described in text, like `<circle r="26.5"/>`. Building them as strings means a loop can place sixteen stars, or turn five petals by 72° each.

## Saving

```js
localStorage.setItem(LS_KEY, JSON.stringify(state));
```

`localStorage` is a small store the browser keeps for each website, on this phone only. It holds text, so `JSON.stringify` turns the data into text and `JSON.parse` turns it back.

## Answering taps

```js
$('prayClose').onclick = () => hide('prayOverlay');
$('prayBody').addEventListener('click', e => { const ic = e.target.closest('.pr-ic'); … });
```

The first sets what one button does. The second listens once on a whole area and uses `closest()` to find which icon was tapped. That suits the prayers sheet, where the icons are redrawn after every step: the listener never has to be added again.

## Choices in one line

```js
let k = state.days[t] ? t : state.days[addDays(t, -1)] ? addDays(t, -1) : null;
```

`a ? b : c` means "if a then b, else c". Chained, it reads like a list of cases: tonight if it's prayed, else last night if that was, else nothing.

## Nights as text

A night is a piece of text like `"2026-11-18"`. Text in that form sorts in date order, can be compared with `<` and `>`, and works as a key: `state.days["2026-11-18"]`. See [[nights-and-streaks|Nights, dates and streaks]].
