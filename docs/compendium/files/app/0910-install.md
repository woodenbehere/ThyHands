---
title: The install button
summary: Offering to add the app to the home screen, on Android and on iPhone.
---
@@ ^
It all runs once, inside one function, so its variables stay private.

- `standalone()`: already running from the home screen?
- `onWeb`: installing only works from a web address, not from a file.
- `isIOS`: iPhones and iPads. Newer iPads report themselves as a Mac, so a "Mac" with a touch screen counts.

@@ "let deferred = null"
Already installed, or opened as a file: stop, and the button stays hidden. **On Android**, Chrome offers its prompt through `beforeinstallprompt`; the app keeps it for the button. **On an iPhone** the button appears at once; elsewhere after 2.5 seconds, in case no prompt comes.

@@ "function guide()"
**`guide()`**: the steps, for when there's no prompt: Share, then Add to Home Screen; or the browser's menu.

@@ "btn.onclick"
**The button** shows the browser's prompt if there is one, and otherwise the guide.
