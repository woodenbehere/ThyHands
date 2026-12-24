---
title: Offline support
summary: Registering the service worker, and asking the browser to keep the data.
---
@@ ^
Registers [[sw.js]] once the page has loaded, but only from a web address: a file can't have a service worker. If it fails, the app works as usual, just not offline.

@@ "try {"
**`navigator.storage.persist()`** asks the browser not to delete this site's data when space runs short. It's a request, not a promise.
