---
title: Drawing the home screen
summary: How render() redraws every card from the saved data after every change, and what that costs.
shots: 390-light-1-home 390-light-8-history
---
After anything changes, the app calls [[render]], which **redraws every card** from `state`: tonight, the look back, tomorrow, the note, the stats, the calendar, recent nights and the achievements. It's eight function calls and nothing else.

Each draw function builds its card's HTML as a string, sets it in one go, then attaches what its buttons do. A card can't show a stale number, because no card is ever patched: whatever `state` says is what you see.

## The usual order of things

Nearly every action in the app has the same shape. For example, marking a night ([[addDay]]):

1. change `state`,
2. [[save]] it,
3. [[render]] the home screen,
4. [[evalBadges]] to see whether something was earned,
5. if the prayers sheet is open, [[redrawKeepingPlace]] so it agrees too, without losing your place.

## A side effect: no moonrise

Replacing a card's HTML makes **new elements**. A CSS `transition` animates an element from one state to another, so it needs the *same* element before and after. The stylesheet has a 1.6-second transition to raise the moon, but the scene is always replaced whole, so the risen moon simply appears. The same goes for the prayer icons' change of colour. (The icon's little pop is different: it's an `animation`, which plays on a new element.) It's on the [list of problems](#/issues).

## Pop-ups

The pop-ups are already in the page, hidden. [[show]] and [[hide]] flip their `hidden` attribute.
