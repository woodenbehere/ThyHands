/* Start-up */
$('appVersion').textContent = 'v' + APP_VERSION;
evalBadges(false);
render();
if (pinRec || REQUIRE_PIN) lock();
else unlock();
$('noJsNote').hidden = true;
