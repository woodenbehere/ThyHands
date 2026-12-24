---
title: The smoke test
summary: Prays a whole night in headless Chrome at three widths, light and dark, and fails on any error.
---
@@ ^
Finds Playwright (which drives a browser from code) and Chrome, and makes a folder for the screenshots.

@@ "const server"
A tiny web server for the project folder, so the page loads as it does on GitHub Pages, service worker and all.

@@ "for (const width of"
For each width and theme, a fresh browser with Google Fonts blocked. The clock is set to an ordinary November evening, so the calendar and the passage are the same on every run. A **pretend controller** stands in for a real one.

Any script error is a problem. `step()` runs one part of the walk and notes a failure without stopping the rest.

@@ "const hasPin ="
**Create a PIN** on the keypad, and check the version in the footer.

@@ "const text ="
**Pray the night**: go on by button, swipe, arrow key and controller, checking the count after each; switch Bibles; write in the boxes and check it was saved; choose a resolution; finish, and check that the night counts and **First Night** is awarded.

@@ "await step('sample history'"
**Seven weeks of sample history**, generic text only, for the pictures of a well-used app. The streak in it must come out as 19. Then a calendar night, the look back dialog, a night all in gold, and marking and unmarking a missed night.

**Clear history isn't tested**, because it doesn't work in this version.

@@ "await browser.close()"
Any problems are listed and the test fails.
