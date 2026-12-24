/* What the prayer box says for each prayer */
function stepBody(i) {
  const P = PRAYERS,
    k = prayCtx.k,
    id = PR_STEPS[i].id;
  if (id === 'sign') return { sub: 'Begin in God’s presence', body: lines(P.signOfCross) };
  if (id === 'evening') return { sub: 'At the close of the day', body: lines(P.evening) };
  if (id === 'scrip') {
    const sc = scripture(k);
    return {
      sub: `${sc.theme} · ${sc.ref}`,
      body: `<p class="ref-line">${esc(sc.ref)} · ${sc.bible}</p><p class="ln verse">${esc(sc.text)}</p><p class="rub">Read it slowly, and let one phrase stay with you tonight.</p>`,
    };
  }
  if (id === 'thanks') {
    const th = thanksOf(k);
    return {
      sub: th.length ? `${th.length} ${th.length === 1 ? 'gift' : 'gifts'} named` : 'Up to three gifts from today',
      body: `<p class="rub">${esc(P.thanksRubric)}</p>${exFields(k, 's').split('<label class="ex-q" for="ssaw"')[0]}<p class="saved-hint" data-hint="thanks"></p>`,
    };
  }
  if (id === 'light') return { sub: 'Come, Holy Spirit', body: lines(P.light) };
  if (id === 'review') {
    const mr = omkResol(k),
      kept = keptHtml(k),
      f = exFields(k, 's'),
      rv = f.slice(f.indexOf('<label class="ex-q" for="ssaw"'));
    return {
      sub: 'Where I saw God, where I fell short',
      body: `<p class="rub">${esc(P.reviewRubric)}</p>${mr ? `<div class="last-resol" style="margin-bottom:10px"><span class="label">This morning you resolved</span><p>${esc(mr)}</p></div>` : ''}${kept ? `<div style="margin-bottom:10px">${kept}</div>` : ''}${rv}<p class="saved-hint" data-hint="review"></p>`,
    };
  }
  if (id === 'contrition') return { sub: '', body: lines(P.contrition) };
  if (id === 'resol') {
    const rs = resolGet(k);
    return {
      sub: rs ? '' : 'One thing to do better',
      body: `<p class="rub">${esc(P.resolveRubric)}</p>${rs ? `<p class="ln resol-text" style="font-size:inherit">${esc(rs)}</p><button class="link-btn" id="sheetResolChange">Choose another</button>` : chipsHtml(k) + `<p class="rub" style="margin-top:10px">Or write your own on the main page.</p>`}`,
    };
  }
  if (id === 'father') return { sub: '', body: lines(P.ourFather) };
  if (id === 'hail') return { sub: '', body: lines(P.hailMary) };
  if (id === 'glory') return { sub: '', body: lines(P.gloryBe) };
  if (id === 'hands')
    return {
      sub: 'From the Church’s Night Prayer',
      body: lines(P.intoThyHands) + `<h4>For this house</h4>` + lines(P.visit),
    };
  if (id === 'augustine') return { sub: 'Watch, O Lord, with those who wake', body: lines(P.augustine) };
  if (id === 'angel') return { sub: 'Angel of God, my guardian dear', body: lines(P.angel) };
  if (id === 'queen') return { sub: '', body: lines(P.hailHolyQueen) };
  return { sub: 'Into Your hands, Lord', body: lines(P.closing) };
}
