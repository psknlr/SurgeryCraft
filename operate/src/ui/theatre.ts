/** The operating theatre's markup, shared by the page and by a host app that mounts one operation (see ../host.ts). */
export const THEATRE_HTML = `
<div id="theatre">
  <canvas id="view"></canvas>
  <canvas id="marks" aria-hidden="true"></canvas>
  <div id="top">
    <div id="task" aria-live="polite"><b id="stepname"></b><p id="todo"></p></div>
    <div id="mon">
      <canvas id="traces" aria-hidden="true"></canvas>
      <dl>
        <div class="hr"><dt>HR</dt><dd id="n-hr">--</dd></div>
        <div class="bp"><dt>ABP</dt><dd><span id="n-bp">--</span> <small id="n-map"></small></dd></div>
        <div class="sp"><dt>SpO₂</dt><dd id="n-sp">--</dd></div>
        <div class="co"><dt id="l-co">CO₂</dt><dd id="n-co">--</dd></div>
        <div class="bl"><dt data-t="blood"></dt><dd id="n-loss">0 mL</dd></div>
      </dl>
    </div>
  </div>
  <ol id="steps"></ol>
  <div id="log" role="status"></div>
  <div id="bottom">
    <div id="gauge" hidden><span id="g-name"></span><i><u id="g-ok"></u><s id="g-bar"></s></i><b id="g-val"></b></div>
    <div id="dial" hidden><output id="dialout"></output><input id="dialin" type="range"><button type="button" id="dialset" data-t="set"></button></div>
    <button type="button" id="press" hidden></button>
    <div id="bar">
      <div id="tray" role="toolbar"></div>
      <div id="keys">
        <button type="button" id="help" data-l="help"><svg viewBox="0 0 24 24"><path d="M5 5l8 7-8 7zM14 5l6 7-6 7z"/></svg></button>
        <button type="button" id="watch" data-l="watch" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button>
        <button type="button" id="turn" data-l="turn" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"/></svg></button>
        <button type="button" id="home" data-l="home"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>
        <button type="button" id="sound" data-l="sound" aria-pressed="true"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg></button>
        <button type="button" id="pause" data-l="pause"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg></button>
      </div>
    </div>
  </div>
  <div class="over" id="note" hidden role="alertdialog" aria-labelledby="notetext"><div><h2 data-t="break"></h2><p id="notetext"></p><button type="button" id="noteok"></button></div></div>
  <div class="over" id="wait" hidden><div><p data-t="preparing"></p><h2 id="waitname"></h2><button type="button" id="leave3" class="quiet" data-t="back" data-page-only></button></div></div>
  <div class="over" id="brief" hidden><div>
    <h2 id="b-title"></h2>
    <dl><dt data-t="patient"></dt><dd id="b-who"></dd><dt data-t="position"></dt><dd id="b-pos"></dd></dl>
    <p data-t="how"></p>
    <button type="button" id="go" data-t="begin"></button> <button type="button" id="leave" class="quiet" data-t="back" data-page-only></button>
  </div></div>
  <div class="over" id="paused" hidden><div>
    <h2 data-t="paused"></h2>
    <button type="button" id="resume" data-t="resume"></button> <button type="button" id="again2" class="quiet" data-t="restart"></button> <button type="button" class="lang quiet" data-t="lang"></button> <button type="button" id="leave2" class="quiet" data-t="back" data-page-only></button>
  </div></div>
  <div class="over" id="review" hidden><div>
    <p data-t="finished"></p><h2 id="r-title"></h2><div id="r-body"></div>
    <button type="button" id="again" data-t="restart"></button> <button type="button" class="quiet" onclick="location.hash=''" data-t="back" data-page-only></button>
  </div></div>
</div>
`;
