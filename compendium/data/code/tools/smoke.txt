#!/usr/bin/env node
/* Smoke test: opens the built index.html in headless Chrome at the three phone widths (Samsung folded 344,
   iPhone 390, Samsung unfolded 884), in light and dark, creates a PIN if the app asks for one, checks the footer
   version, and walks through the app the way it's used. Fails on any script error.
   Usage:  node tools/smoke.mjs [--out=DIR]   (screenshots go to DIR, default smoke-out/)
   Needs Chrome (CHROME=/path/to/chrome to choose) and playwright-core. */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { ROOT, version } from './build.mjs';

const require = createRequire(import.meta.url);
let pw;
for (const p of ['playwright-core', 'playwright', '/opt/npm-tools/node_modules/playwright-core'])
  try {
    pw = require(p);
    break;
  } catch (e) {}
if (!pw) throw new Error('playwright-core not found: npm i --no-save playwright-core');
const CHROME =
  process.env.CHROME ||
  ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(p => fs.existsSync(p));
const OUT = path.resolve(
  (process.argv.find(a => a.startsWith('--out=')) || '').slice(6) || path.join(ROOT, 'smoke-out')
);
fs.mkdirSync(OUT, { recursive: true });

/* a tiny static server for the repo, so the service worker and manifest load as they do on GitHub Pages */
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
  '.css': 'text/css',
};
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const f = p.endsWith('/') ? p + 'index.html' : p;
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL0 = `http://localhost:${server.address().port}/index.html`;

const browser = await pw.chromium.launch({ executablePath: CHROME });
const problems = [];
const want = 'v' + version();
let n = 0;
for (const width of [344, 390, 884])
  for (const scheme of ['light', 'dark']) {
    const tag = `${width}-${scheme}`;
    const ctx = await browser.newContext({
      viewport: { width, height: 900 },
      colorScheme: scheme,
      deviceScaleFactor: 1,
      hasTouch: true,
      timezoneId: 'America/Chicago',
    });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    /* an ordinary November evening, so the calendar, passage and streaks are the same on every run */
    await ctx.clock.install({ time: new Date('2026-11-19T03:30:00Z') });
    /* a pretend game controller: __pad(button, pressed) after __connectPad() */
    await ctx.addInitScript(() => {
      const pad = { index: 0, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false })) };
      let on = false;
      navigator.getGamepads = () => (on ? [pad] : []);
      const tell = type => window.dispatchEvent(Object.assign(new Event(type), { gamepad: pad }));
      window.__pad = (b, down) => (pad.buttons[b].pressed = down);
      window.__connectPad = () => ((on = true), tell('gamepadconnected'));
      window.__disconnectPad = () => ((on = false), tell('gamepaddisconnected'));
    });
    const pg = await ctx.newPage();
    pg.on('pageerror', e => problems.push(`${tag}: ${e.message}`));
    pg.on('console', m => {
      if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED|fonts\.g/.test(m.text()))
        problems.push(`${tag}: console: ${m.text()}`);
    });
    const step = async (what, fn) => {
      try {
        await fn();
      } catch (e) {
        problems.push(`${tag}: ${what}: ${e.message.split('\n')[0]}`);
      }
    };
    const shot = async (name, full) =>
      pg.screenshot({ path: path.join(OUT, `${tag}-${name}.png`), fullPage: !!full, animations: 'disabled' });
    const tap = sel => pg.evaluate(s => document.querySelector(s).click(), sel);
    await pg.goto(URL0);
    await pg.waitForTimeout(300);

    const hasPin = await pg.evaluate(
      () => !!document.getElementById('keypad') && !document.getElementById('lockScreen')?.hidden
    );
    if (hasPin) await shot('0-pin');
    if (hasPin)
      await step('create a PIN', async () => {
        for (let k = 0; k < 2; k++) {
          for (const d of '1234') await tap(`#keypad [data-k="${d}"]`);
          await pg.waitForTimeout(300); // the app checks the PIN 140 ms after the fourth digit
        }
        await pg.waitForTimeout(300);
        if (!(await pg.evaluate(() => $('lockScreen').hidden))) throw new Error('still locked after creating a PIN');
      });
    await step('footer version', async () => {
      const v = await pg.evaluate(
        () => (document.getElementById('appVersion') || document.querySelector('footer') || document.body).textContent
      );
      if (!v.includes(want)) throw new Error(`the footer doesn't show ${want} (the version in sw.js)`);
    });
    await pg.waitForTimeout(hasPin ? 3400 : 300); // let any 'PIN saved' message fade
    await shot('1-home', true);
    /* close-ups of single cards */
    const card = (sel, name) =>
      pg.locator(sel).screenshot({ path: path.join(OUT, `${tag}-${name}.png`), animations: 'disabled' });
    await card('#todayCard', '1a-tonight');

    const text = () => pg.evaluate(() => $('prayBody').innerText);
    const count = () => pg.evaluate(() => stepCount(prayCtx.k));
    const amen = async () => {
      await tap('#nextPrayer .np-amen');
      await pg.waitForTimeout(120);
    };
    /* a new achievement opens its card on top: close whatever is showing */
    const closeCards = async () => {
      for (let i = 0; i < 9 && !(await pg.evaluate(() => $('badgeOverlay').hidden)); i++) await tap('#badgeOk');
    };
    const expect = async (n, what) => {
      const c = await count();
      if (c !== n) throw new Error(`${what}: ${n} prayers should be said, the app counts ${c}`);
    };

    await step('open the prayers and go on by button, swipe, arrow key and controller', async () => {
      await tap('#prayBtn');
      await pg.waitForTimeout(400);
      if (await pg.evaluate(() => $('prayOverlay').hidden)) throw new Error('the prayers did not open');
      await amen();
      await expect(1, 'the Amen button');
      const swipe = dx =>
        pg.evaluate(dx => {
          const box = $('nextPrayer'),
            at = x => new Touch({ identifier: 1, target: box, clientX: x, clientY: 300 }),
            fire = (type, x) =>
              box.dispatchEvent(
                new TouchEvent(type, {
                  bubbles: true,
                  touches: type === 'touchend' ? [] : [at(x)],
                  changedTouches: [at(x)],
                })
              );
          fire('touchstart', 200);
          fire('touchmove', 200 + dx / 2);
          fire('touchmove', 200 + dx);
          fire('touchend', 200 + dx);
        }, dx);
      await swipe(-120);
      await expect(2, 'a swipe left');
      await swipe(120);
      await expect(1, 'a swipe right');
      await pg.keyboard.press('ArrowRight');
      await expect(2, 'the right arrow key');
      await pg.waitForTimeout(400);
      const press = async button => {
        await pg.evaluate(b => window.__pad(b, true), button);
        await pg.waitForTimeout(100);
        await pg.evaluate(b => window.__pad(b, false), button);
        await pg.waitForTimeout(400);
      };
      await pg.evaluate(() => window.__connectPad());
      await pg.waitForTimeout(100);
      await press(1);
      await expect(1, 'the controller, circle');
      await press(0);
      await expect(2, 'the controller, cross');
      await pg.evaluate(() => window.__disconnectPad());
    });
    await step('switch Bibles', async () => {
      await tap('#bibleBtn [data-b="web"]');
      if (!/World English Bible/.test(await text())) throw new Error('the World English Bible was not shown');
      await tap('#bibleBtn [data-b="dr"]');
      if (!/Douay-Rheims/.test(await text())) throw new Error('the Douay-Rheims was not shown');
    });
    await pg.waitForTimeout(3400); // let the toast fade
    await shot('2-praying');
    await step('give thanks: what is typed is saved', async () => {
      await amen();
      await pg.fill('#sth0', 'Time with family');
      await pg.fill('#sth1', 'Good weather');
      const n = await pg.evaluate(() => thanksOf(todayK()).length);
      if (n !== 2) throw new Error(`2 gifts typed, ${n} saved`);
      await closeCards();
    });
    await pg.waitForTimeout(600);
    await shot('3-thanks');
    await step('look back on the day', async () => {
      await amen();
      await amen();
      await pg.fill('#ssaw', 'A kind word at the right moment.');
      await pg.fill('#sfell', 'I was short with someone who needed patience.');
      await pg.evaluate(() => document.activeElement.blur()); // leaving the box is what updates the page
      await closeCards();
      await pg.waitForTimeout(600);
      await shot('4-look-back');
      await amen();
      await amen();
    });
    await step('tomorrow I will', async () => {
      await pg.waitForTimeout(500);
      await shot('5-tomorrow');
      await tap('#nextPrayer .pick-chips [data-r]');
      if (!(await pg.evaluate(() => resolGet(todayK())))) throw new Error('the resolution was not saved');
      await closeCards();
    });
    await step('finish', async () => {
      while ((await count()) < 16) await amen();
      await pg.waitForTimeout(3600);
      await shot('6-all-said');
      await tap('#finishBtn');
      await pg.waitForTimeout(900);
      const s = await pg.evaluate(() => ({
        day: state.days[todayK()],
        first: !!state.badges.first,
        open: !$('badgeOverlay').hidden,
      }));
      if (!s.day || s.day.src !== 'app') throw new Error('the night was not counted');
      if (!s.first || !s.open) throw new Error('First Night was not awarded');
      await shot('7-achievement');
      await closeCards();
      await tap('#prayClose');
    });

    await step('sample history', async () => {
      /* seven weeks of nights with a gap or two, look backs and resolutions: generic text only, nobody's real history */
      await pg.evaluate(() => {
        const st = blankState(),
          t = todayK(),
          pick = (list, i) => list[i % list.length];
        const gifts = ['Time with family', 'Good weather', 'A finished job', 'A call from a friend', 'A quiet morning'];
        const saw = [
          'A kind word at the right moment.',
          'In the quiet before dinner.',
          'In someone who stopped to help.',
        ];
        const fell = [
          'I was impatient in traffic.',
          'I put off something I should have done.',
          'I spoke before I listened.',
        ];
        for (let i = 50; i >= 1; i--) {
          if (i === 31 || i === 20) continue; // two missed nights
          const k = addDays(t, -i),
            d = fromDk(k);
          d.setHours(21, 40);
          const at = d.toISOString();
          st.days[k] = { at, src: i % 6 ? 'app' : 'mark', bible: i % 6 ? (i % 4 ? 'dr' : 'web') : '', set: false };
          if (i % 3)
            st.examen[k] = {
              thanks: [pick(gifts, i), pick(gifts, i + 2), i % 2 ? pick(gifts, i + 3) : ''],
              saw: pick(saw, i),
              fell: i % 4 ? pick(fell, i) : '',
              updatedAt: at,
            };
          if (i % 2) st.resolutions[k] = { text: pick(RESOLUTIONS, i), at };
          if (i % 2 === 0 && i < 49) st.kept[k] = { v: i % 8 ? 'yes' : 'no', at };
        }
        localStorage.setItem(LS_KEY, JSON.stringify(st));
        localStorage.removeItem(LS_KEY + '-step');
      });
      await pg.reload();
      await pg.waitForTimeout(300);
      for (const d of '1234') await tap(`#keypad [data-k="${d}"]`);
      await pg.waitForTimeout(600);
      const cur = await pg.evaluate(() => streaks().cur);
      if (cur !== 19) throw new Error(`19 nights in a row in the sample history, the app counts ${cur}`);
      await shot('8-history', true);
      await card('#statsCard', '8a-stats');
      await card('#calCard', '8b-calendar');
      await card('#pastCard', '8c-recent');
      await card('#badgeCard', '8d-medals');
    });
    await step('a day of the calendar', async () => {
      await pg.evaluate(() => openCalDay(addDays(todayK(), -7)));
      await pg.waitForTimeout(300);
      await shot('9-calendar-day');
      await tap('#calDayExBtn');
      await pg.waitForTimeout(300);
      if (!(await pg.evaluate(() => $('dth0').value))) throw new Error('the look back dialog is empty');
      await shot('10-look-back-dialog');
      await tap('#exCancel');
      await tap('#calDayClose');
    });
    await step('a prayed night is all gold', async () => {
      await pg.evaluate(() => openPrayers(addDays(todayK(), -7)));
      await pg.waitForTimeout(500);
      if ((await pg.evaluate(() => document.querySelectorAll('.pr-ic.gold').length)) !== 16)
        throw new Error('not all 16 icons are gold');
      await shot('11-gold');
      await tap('#prayClose');
    });
    await step('mark a missed night, then unmark it', async () => {
      const k = await pg.evaluate(() => addDays(todayK(), -20));
      await pg.evaluate(k => openCalDay(k), k);
      await tap('#calDayAdd');
      await tap('#markGo');
      if (!(await pg.evaluate(k => !!state.days[k], k))) throw new Error('the night was not marked');
      await closeCards();
      await pg.evaluate(k => openCalDay(k), k);
      await tap('#calDayAdd');
      await tap('#confirmYes');
      if (await pg.evaluate(k => !!state.days[k], k)) throw new Error('the night was not unmarked');
    });
    await ctx.close();
    n++;
  }
await browser.close();
server.close();
if (problems.length) {
  console.error(`smoke test: ${problems.length} problem(s)\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`smoke test passed: ${n} widths × themes, screenshots in ${path.relative(ROOT, OUT) || OUT}`);
