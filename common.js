// Shared by every page: the logo and menu at the top, the Nepal flag, the feedback box and the footer.
// Feedback reaches this Gmail address through the free FormSubmit service (no account needed by visitors).
const FEEDBACK_EMAIL = 'crouter90@gmail.com';
// Visitors who have GitHub can post a public issue on this project instead.
// Put your Ko-fi or Buy Me a Coffee link between the quotes to show the Donate button. Leave it empty to hide it.
const DONATE_URL = 'https://ko-fi.com/pdfhunterr';
const FEEDBACK_ISSUES = 'https://github.com/pandeyamrit093/pandeyamrit093.github.io/issues/new';
(() => {
  // Homepage: secondary pages live only in the ⋮ side menu. Remove any top
  // tabs left over from an older cached homepage.
  if (document.getElementById('pdf-view')) document.querySelectorAll('.tabs').forEach(t => t.remove());
  const style = document.createElement('style');
  style.textContent = `
  body{padding-bottom:calc(max(52px,5.9vmin) + 32px)!important}
  #np-flag{position:fixed;right:16px;bottom:16px;width:max(44px,5vmin);height:max(52px,5.9vmin);padding:5px;background:#fff;border-radius:8px;box-shadow:0 2px 8px #0005;z-index:20;pointer-events:none}
  #feedback[hidden]{display:none}
  #feedback{max-width:66rem;margin:32px auto 0;padding:16px 22px;background:#fbfaf4;color:#17262a;border-radius:8px;font:16px/1.4 Figtree,system-ui,sans-serif;text-align:left;width:calc(100% - 32px);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:6px 28px;align-items:start}
  #feedback h2{grid-column:1/-1;margin:0;font:600 1.1rem Fraunces,Georgia,serif;color:#17262a}
  #feedback .fb-left,#feedback .fb-right{min-width:0}
  #feedback fieldset{border:0;padding:0;margin:0 0 8px;display:flex;flex-wrap:wrap;gap:4px 12px}
  #feedback input[type=radio]{display:inline-block;width:auto;min-height:0;margin:0 4px 0 0;padding:0;vertical-align:middle}
  #feedback fieldset label{display:inline-block;width:auto;margin:0}
  #feedback legend{padding:0;margin-bottom:2px;font-weight:600}
  #feedback label.fb-lab{display:block;font-weight:600;margin:0 0 2px}
  #feedback textarea{display:block;width:100%;min-height:62px;height:62px;padding:8px;font:inherit;color:#17262a;background:#fff;border:1px solid #889;border-radius:8px;box-sizing:border-box;resize:vertical}
  #feedback input[type=file]{display:block;width:100%;max-width:100%;margin:2px 0 0;font:inherit;font-size:13px;min-height:0;padding:0;background:none;border:0;color:#17262a}
  #feedback .fb-hint{font-weight:400;color:#4d5f63}
  #feedback button{margin-top:0;background:#e4572e;color:#fff;border:0;border-radius:99px;padding:.45em 1.2em;font:600 .95rem Figtree,system-ui,sans-serif;cursor:pointer;min-height:0}
  #made-by a{color:#ffc857}
  #made-by a.donate{display:inline-block;margin-top:6px;padding:5px 14px;border:1.5px solid #ffc857;border-radius:99px;color:#ffc857;text-decoration:none;font-weight:700}
  #made-by a.donate:hover{background:#ffc857;color:#17262a}
  #made-by{display:block;margin:24px auto 0;padding:0 16px;text-align:center;color:#e8f1ef;font:600 15px/1.5 Figtree,system-ui,sans-serif}
  #feedback .fb-ways{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 0}
  #feedback .fb-ways button{display:inline-flex;align-items:center;gap:8px}
  #feedback .fb-ways button.alt{background:#17262a}
  #feedback .fb-ways button:disabled{opacity:.6}
  #feedback .fb-ways svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
  #fb-note{font-weight:600}
  :root{--top:max(76px,6vw)}
  html{scroll-padding-top:var(--top)}
  body{padding-top:var(--top)!important}
  #home{min-height:calc(100vh - var(--top))!important}
  #top{position:fixed;top:0;left:0;right:0;height:var(--top);display:flex;justify-content:flex-start;align-items:center;gap:max(10px,1vw);padding:0 max(10px,1vw);box-sizing:border-box;margin:0;background:#0b2529;box-shadow:0 2px 10px #0006;z-index:25}
  #brand{display:flex;align-items:center;gap:max(10px,.8vw);color:#fbfaf4;text-decoration:none;font:700 max(30px,2.6vw)/1 Fraunces,Georgia,serif;white-space:nowrap}
  #brand svg{width:max(52px,4.2vw);height:max(52px,4.2vw)}#brand b{color:#ffc857}
  .rr{display:inline-grid;place-items:center;width:1.02em;height:1.02em;margin-left:.14em;vertical-align:.04em;background:#e4572e;color:#fff;font:800 .78em/1 Fraunces,Georgia,serif;font-style:normal;border-radius:.24em;transform:rotate(-7deg);box-shadow:0 .08em .3em #0007,inset 0 -.08em 0 #0003;-webkit-text-fill-color:#fff}
  #top #dots{background:none;border:0;color:#fbfaf4;font:700 max(42px,3.6vw)/1 system-ui,sans-serif;width:max(48px,4.2vw);height:max(56px,4.8vw);min-height:0;margin:0;padding:0;cursor:pointer;border-radius:8px;flex:none}
  #top #find{margin:0 0 0 max(8px,.6vw);flex:none;display:flex;align-items:center;gap:8px;background:#ffc857;color:#17262a;border:0;border-radius:99px;height:max(46px,3.6vw);min-height:0;padding:0 max(13px,1.2vw);font:600 max(16px,1.2vw)/1 Figtree,system-ui,sans-serif;cursor:pointer;width:auto}
  #top #install{margin:0 0 0 auto;flex:none;display:flex;align-items:center;gap:8px;background:#e4572e;color:#fff;border:0;border-radius:99px;height:max(46px,3.6vw);min-height:0;padding:0 max(13px,1.2vw);font:600 max(16px,1.2vw)/1 Figtree,system-ui,sans-serif;cursor:pointer;width:auto;white-space:nowrap}
  #top #install i{font-style:normal}
  #top #install svg{width:max(20px,1.6vw);height:max(20px,1.6vw);fill:none;stroke:currentColor;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round;flex:none}
  #install-help{position:fixed;inset:0;background:#0009;z-index:70;display:flex;align-items:center;justify-content:center;padding:12px}#install-help[hidden]{display:none}.ih-box{background:#fbfaf4;color:#17262a;border-radius:14px;padding:22px;width:clamp(320px,34vw,620px);max-width:100%;max-height:100%;overflow-y:auto;box-shadow:0 10px 40px #000a;font:max(16px,1.05vw)/1.5 Figtree,system-ui,sans-serif}.ih-box h2{margin:0 0 10px;font:700 max(21px,1.5vw)/1.2 Fraunces,Georgia,serif}.ih-box ol{margin:0 0 10px;padding-left:1.3em}.ih-box li{margin:0 0 7px}.ih-link{margin:0 0 12px;font-size:.9em;color:#4b5f63;word-break:break-all}.ih-row{display:flex;gap:10px}.ih-row button{flex:1;min-height:48px;border:0;border-radius:10px;font:700 1em Figtree,system-ui,sans-serif;background:#e4572e;color:#fff;cursor:pointer}#ih-close{background:#0b2529}
  #install-note{position:fixed;top:calc(var(--top) + 8px);right:10px;left:10px;max-width:24rem;margin-left:auto;background:#fbfaf4;color:#17262a;padding:12px 16px;border-radius:12px;box-shadow:0 4px 18px #0007;font:max(16px,1.1vw)/1.45 Figtree,system-ui,sans-serif;z-index:40}
  #find svg{width:max(22px,1.7vw);height:max(22px,1.7vw);fill:none;stroke:currentColor;stroke-width:2.5;stroke-linecap:round}
  @media(max-width:640px){#find span{display:none}#top #install{padding:0 10px;font-size:15px;gap:5px}#top #install i{display:none}#brand{font-size:19px;gap:4px;min-width:0}#brand svg{width:36px;height:36px;flex:none}#top{gap:5px;padding:0 8px}#top #dots{width:34px;font-size:34px}#top #find{padding:0 12px;margin-left:0}}
  @media(max-width:340px){#brand svg{display:none}}
  @media(max-width:400px){#top #install{padding:0 8px;font-size:14px}#top #install svg{width:18px;height:18px}#brand{font-size:17px}#brand svg{width:32px;height:32px}#top #find{padding:0 10px}#top #dots{width:30px}}
  #finder{position:fixed;top:var(--top);right:0;width:min(max(380px,32vw),100vw);max-height:calc(100vh - var(--top));overflow-y:auto;background:#fbfaf4;padding:12px;box-sizing:border-box;z-index:26;box-shadow:0 8px 20px #0007;border-radius:0 0 0 10px;font:max(17px,1.2vw)/1.4 Figtree,system-ui,sans-serif;text-align:left}
  #finder[hidden]{display:none}
  #finder input{display:block;width:100%;box-sizing:border-box;margin:0;padding:.6em .9em;font:inherit;color:#17262a;background:#fff;border:2px solid #17262a;border-radius:99px}
  #find-results a{display:block;padding:.55em .4em;color:#17262a;text-decoration:none;font:inherit;border:0;background:none}
  #find-results a:first-child{font-weight:700}#find-results a:hover{color:#e4572e}
  #shade{position:fixed;inset:0;background:#0008;z-index:30}
  #menu{position:fixed;top:0;left:0;bottom:0;width:min(max(300px,24vw),85vw);overflow-y:auto;background:#fbfaf4;padding:12px 20px 40px;box-sizing:border-box;z-index:31;display:block;margin:0;text-align:left;font:max(16px,1.2vw)/1.4 Figtree,system-ui,sans-serif}
  #menu h3{margin:18px 0 6px;padding:7px 12px;background:#ffe08a;border-left:5px solid #e4572e;border-radius:6px;font:700 max(14px,1.05vw) Figtree,system-ui,sans-serif;color:#17262a;text-transform:uppercase;letter-spacing:.06em}
  #menu a{display:block;padding:8px 0;color:#17262a;text-decoration:none;font:max(17px,1.2vw)/1.4 Figtree,system-ui,sans-serif;background:none;border:0}
  #menu a:hover{color:#e4572e}
  #menu #share-menu{display:block;width:100%;text-align:left;margin:6px 0;padding:10px 14px;background:#17262a;color:#fff;border:0;border-radius:99px;font:600 max(17px,1.2vw)/1.4 Figtree,system-ui,sans-serif;cursor:pointer;min-height:0}
  #share{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:clamp(340px,36vw,680px);max-width:calc(100vw - 24px);max-height:calc(100vh - 24px);overflow-y:auto;background:#fbfaf4;color:#17262a;border-radius:14px;padding:22px;box-shadow:0 10px 40px #000a;z-index:60;font:max(16px,1.05vw)/1.45 Figtree,system-ui,sans-serif;zoom:1}
  #share h2{margin:0 0 8px;font:700 max(22px,1.6vw) Fraunces,Georgia,serif}
  #share .msg{margin:0 0 14px;padding:12px 14px;background:#fff;border:1px solid #cfd6d4;border-radius:10px;font-size:max(15px,1vw);overflow-wrap:anywhere}
  #share .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  #share .grid a,#share .grid button{display:flex;align-items:center;justify-content:center;min-height:max(50px,3.2vw);padding:10px 12px;border:0;border-radius:12px;color:#fff;font:600 max(16px,1.1vw) Figtree,system-ui,sans-serif;text-decoration:none;cursor:pointer;margin:0;text-align:center}
  #share .grid .wide{grid-column:1/-1}
  #share .x{position:absolute;top:8px;right:10px;width:40px;height:40px;min-height:0;border:0;border-radius:50%;background:#e9ecea;color:#17262a;font-size:1.4rem;cursor:pointer;margin:0;padding:0}
  #share-note{margin:12px 0 0;font-size:max(14px,.95vw);min-height:1.3em;color:#9c3012}
  #share-shade{position:fixed;inset:0;background:#0009;z-index:55}
  #menu #install-menu{display:block;width:100%;text-align:left;margin:6px 0;padding:10px 14px;background:#e4572e;color:#fff;border:0;border-radius:99px;font:600 max(17px,1.2vw)/1.4 Figtree,system-ui,sans-serif;cursor:pointer;min-height:0}
  #menu #menu-close{display:block;margin:0 0 0 auto;background:none;border:0;font-size:30px;line-height:1;color:#17262a;cursor:pointer;width:44px;height:44px;min-height:0;padding:0}

  /* Dark mode: darker cards, menus and panels. Documents (PDF pages, signature pad) stay white. */
  html[data-theme=dark]{--bg:#070d0f;--paper:#172226;--ink:#e8f1ef;--light:#d4e0dd}
  html[data-theme=dark] #top{background:#05090a}
  html[data-theme=dark] #finder,html[data-theme=dark] #menu,html[data-theme=dark] #share,html[data-theme=dark] .ih-box,html[data-theme=dark] #install-note{background:#172226;color:#e8f1ef}
  html[data-theme=dark] #menu a,html[data-theme=dark] #find-results a,html[data-theme=dark] #menu #menu-close{color:#e8f1ef}
  html[data-theme=dark] #menu h3{background:#2a3a3f;color:#ffc857;border-left-color:#e4572e}
  html[data-theme=dark] #finder input,html[data-theme=dark] #share .msg{background:#0d1518;color:#e8f1ef;border-color:#5b7077}
  html[data-theme=dark] #share .x{background:#2a3a3f;color:#e8f1ef}
  html[data-theme=dark] #share-note{color:#ff9a7a}
  html[data-theme=dark] #feedback small{color:#a9bbb8}
  html[data-theme=dark] #menu #share-menu{background:#2a3a3f}
  #theme-menu{display:block;width:100%;text-align:left;margin:6px 0;padding:10px 14px;background:#ffc857;color:#17262a;border:0;border-radius:99px;font:600 max(17px,1.2vw)/1.4 Figtree,system-ui,sans-serif;cursor:pointer;min-height:0}
  #menu[hidden],#shade[hidden]{display:none}
  #feedback small{display:block;margin-top:6px;color:#4d5f63;font-size:12.5px;line-height:1.35}
  #feedback .fb-foot{grid-column:1/-1}
  @media(max-width:620px){#feedback{grid-template-columns:minmax(0,1fr)}}`;
  document.head.append(style);
  document.body.insertAdjacentHTML('beforeend', `
  <svg id="np-flag" viewBox="-4 -7 95 109" role="img" aria-label="Flag of Nepal"><path d="M0 0L75 47H30L80 97.5H0Z" fill="#dc143c" stroke="#003893" stroke-width="5" stroke-linejoin="miter"/><polygon fill="#fff" points="14.0,33.0 10.2,30.9 14.5,30.3 11.9,26.9 16.1,28.1 14.9,23.9 18.3,26.5 18.9,22.2 21.0,26.0 23.1,22.2 23.7,26.5 27.1,23.9 25.9,28.1 30.1,26.9 27.5,30.3 31.8,30.9 28.0,33.0"/><path fill="#fff" d="M6 28C8 45 34 45 36 28C30 40 12 40 6 28Z"/><polygon fill="#fff" points="22.0,57.0 24.5,62.8 29.5,59.0 28.7,65.3 35.0,64.5 31.2,69.5 37.0,72.0 31.2,74.5 35.0,79.5 28.7,78.7 29.5,85.0 24.5,81.2 22.0,87.0 19.5,81.2 14.5,85.0 15.3,78.7 9.0,79.5 12.8,74.5 7.0,72.0 12.8,69.5 9.0,64.5 15.3,65.3 14.5,59.0 19.5,62.8"/></svg>
  <form id="feedback">
    <h2>Your feedback</h2>
    <div class="fb-left">
      <fieldset><legend>How was it?</legend>
        <label><input type="radio" name="rating" value="Good" required> Good</label>
        <label><input type="radio" name="rating" value="Okay"> Okay</label>
        <label><input type="radio" name="rating" value="Not good"> Not good</label></fieldset>
      <label class="fb-lab" for="fb-shot">Screenshot <span class="fb-hint">(optional)</span></label>
      <input type="file" id="fb-shot" accept="image/*">
    </div>
    <div class="fb-right">
      <label class="fb-lab" for="fb-text">What problem did you have? What should we improve?</label>
      <textarea id="fb-text" maxlength="1500"></textarea>
      <p class="fb-ways">
        <button name="way" value="gmail"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 7l9 7 9-7"/></svg>Send to Gmail</button>
        <button name="way" value="github" class="alt"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="7" r="2.5"/><path d="M6 7.5v9M18 9.5c0 5-6 4-11 7.5"/></svg>Send on GitHub</button>
      </p>
    </div>
    <div class="fb-foot">
      <small>Gmail: no account needed (sent through FormSubmit; screenshot up to 5 MB). GitHub: needs a free account, feedback there is public, and you add the screenshot by dragging it into the box. Please include no private details.</small>
      <small id="fb-note" role="status"></small>
    </div>
  </form>
  <footer id="made-by">© 2026 PDF HunterR. All rights reserved.<br><a href="about.html">About</a> &middot; <a href="privacy.html">Privacy</a>${DONATE_URL ? ' &middot; <a class="donate" href="' + DONATE_URL + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style="vertical-align:-3px;margin-right:6px"><path fill="#e4572e" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.6 5 5.9 5c2 0 3.4 1.1 4.1 2.3C10.7 6.1 12.1 5 14.1 5c3.3 0 5 3.4 3.5 6.800C19.5 16.4 12 21 12 21z" transform="translate(0 .5)"/></svg>Donate</a>' : ''}</footer>`);
  // Three dots then the logo, top left. The dots open every service in a side column.
  const groups = {
    'Compress': ['Compress PDF', 'Compress image', 'Black and white PDF'],
    'Image tools': ['Resize image', 'Convert image', 'Rotate image', 'Image to text'],
    'Organise': ['Merge PDF', 'Split PDF', 'Rotate pages', 'Reorder pages', 'Delete pages', 'Crop PDF', 'Page numbers', 'Repair PDF'],
    'Convert to PDF': ['Scan to PDF', 'JPG to PDF', 'Word to PDF', 'Excel to PDF', 'PowerPoint to PDF'],
    'Convert from PDF': ['PDF to JPG', 'PDF to Word', 'PDF to Excel', 'PDF to PowerPoint', 'PDF to Markdown', 'PDF to text'],
    'Edit and secure': ['Edit PDF', 'Fill PDF form', 'Sign PDF', 'Redact PDF', 'Add picture to PDF', 'Watermark PDF', 'Remove PDF info', 'Protect PDF', 'Unlock PDF']
  };
  // App support: lets people install PDF Hunter on their phone.
  const addHead = (tag, attrs) => { const e = document.createElement(tag); Object.assign(e, attrs); document.head.appendChild(e); };
  addHead('link', {rel: 'manifest', href: 'manifest.webmanifest'});
  addHead('script', {src: 'ads.js', async: true});
  addHead('link', {rel: 'apple-touch-icon', href: 'apple-touch-icon.png'});
  addHead('meta', {name: 'theme-color', content: '#0b2529'});
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    let swReloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (swReloaded || sessionStorage.getItem('ph-sw-top10')) return;
      swReloaded = true; sessionStorage.setItem('ph-sw-top10', '1'); location.reload();
    });
    navigator.serviceWorker.register('sw.js?v=20261218top10', {updateViaCache: 'none'}).then(r => {
      const wake = w => { if (w) w.postMessage({type: 'SKIP_WAITING'}); };
      wake(r.waiting); r.addEventListener('updatefound', () => wake(r.installing));
      return r.update();
    }).catch(() => {});
  }
  let installEvent = null;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvent = e; });
  const list = Object.entries(groups).map(([g, items]) => '<h3>' + g + '</h3>' +
    items.map(t => '<a href="index.html?tool=' + t.replace(/ /g, '+') + '#tools">' + t + '</a>').join('')).join('') +
    '<h3>More</h3><button type="button" id="theme-menu"></button><a href="index.html">Home</a><a href="links.html">Link Finder</a><a href="nepal.html">Nepal Links</a><a href="patro.html">Patro Plus (Nepali app)</a><a href="help.html">Hunter Help (ask other Hunters)</a><a href="sathi.html">Sathi Khojak (Friend Finder)</a><a href="apps.html">App Downloads</a><a href="panchanga.html">Panchanga Patro</a><a href="guides.html">Guides</a><a href="about.html">About</a><a href="contact.html">Contact</a><a href="terms.html">Terms</a><a href="privacy.html">Privacy</a>' + (DONATE_URL ? '<a href="' + DONATE_URL + '" target="_blank" rel="noopener">&#9829; Donate</a>' : '') + '<button type="button" id="install-menu">Install app</button><a href="app.html">About the app</a><button type="button" id="share-menu">Share</button>';
  document.body.insertAdjacentHTML('afterbegin', `
  <header id="top">
    <button type="button" id="dots" aria-label="All services" aria-expanded="false" aria-controls="menu">&#8942;</button>
    <a id="brand" href="index.html"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 3h22l10 10v32H7z" fill="#fbfaf4"/><path d="M29 3v10h10" fill="#c9d6d3"/><rect x="11" y="9" width="12" height="4" rx="2" fill="#e4572e"/><circle cx="22" cy="28" r="10" fill="#ffc857" stroke="#e4572e" stroke-width="4"/><path d="M30 36l12 10" stroke="#e4572e" stroke-width="6" stroke-linecap="round"/></svg><span>PDF <b>Hunter</b><i class="rr" aria-label="capital R">R</i></span></a>
    <button type="button" id="install" aria-label="Install app"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 20h14"/></svg><span>Install<i> app</i></span></button>
    <button type="button" id="find" aria-label="Search" aria-expanded="false" aria-controls="finder"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6"/></svg><span>Search</span></button>
  </header>
  <div id="finder" role="search" hidden><input type="search" id="find-text" placeholder="Search tools, e.g. merge, sign, word" aria-label="Search tools and pages" autocomplete="off"><div id="find-results"></div></div>
  <div id="shade" hidden></div>
  <div id="share-shade" hidden></div>
  <div id="share" role="dialog" aria-modal="true" aria-labelledby="share-h" hidden>
    <button type="button" class="x" id="share-close" aria-label="Close">&times;</button>
    <h2 id="share-h">Share PDF HunterR</h2>
    <p class="msg" id="share-msg"></p>
    <div class="grid" id="share-grid"></div>
    <p id="share-note" role="status"></p>
  </div>

  <nav id="menu" aria-label="All services" hidden><button type="button" id="menu-close" aria-label="Close">&times;</button>${list}</nav>`);
  const $id = id => document.getElementById(id);
  if (document.getElementById('smart-q')) $id('find').hidden = true;
  const menu = open => {
    $id('menu').hidden = $id('shade').hidden = !open;
    $id('dots').setAttribute('aria-expanded', open);
    (open ? $id('menu-close') : $id('dots')).focus();
  };
  $id('dots').onclick = () => menu(true);
  $id('menu-close').onclick = $id('shade').onclick = () => menu(false);
  addEventListener('keydown', e => { if (e.key === 'Escape' && !$id('menu').hidden) menu(false); });
  // Share box: a ready message and one tap to each app.
  const SHARE_URL = 'https://pdfhunterr.com/', SHARE_TEXT = 'PDF HunterR (with a capital R): free PDF tools. Your files never leave your device.', SHARE_SUBJECT = 'Try PDF HunterR: free PDF tools';
  const enc = encodeURIComponent, both = SHARE_TEXT + ' ' + SHARE_URL;
  const shareNote = t => { $id('share-note').textContent = t; };
  const SHARE_LINKS = [
    ['WhatsApp', '#25D366', 'https://wa.me/?text=' + enc(both)],
    ['Facebook', '#1877F2', 'https://www.facebook.com/sharer/sharer.php?u=' + enc(SHARE_URL) + '&quote=' + enc(SHARE_TEXT)],
    ['Messenger', '#0A7CFF', null],
    ['X (Twitter)', '#111111', 'https://twitter.com/intent/tweet?text=' + enc(SHARE_TEXT) + '&url=' + enc(SHARE_URL)],
    ['LinkedIn', '#0A66C2', 'https://www.linkedin.com/sharing/share-offsite/?url=' + enc(SHARE_URL)],
    ['Telegram', '#229ED9', 'https://t.me/share/url?url=' + enc(SHARE_URL) + '&text=' + enc(SHARE_TEXT)],
    ['Gmail', '#C5221F', 'https://mail.google.com/mail/?view=cm&fs=1&su=' + enc(SHARE_SUBJECT) + '&body=' + enc(both)],
    ['Outlook', '#0F6CBD', 'https://outlook.live.com/mail/0/deeplink/compose?subject=' + enc(SHARE_SUBJECT) + '&body=' + enc(both)],
    ['Email', '#4d5f63', 'mailto:?subject=' + enc(SHARE_SUBJECT) + '&body=' + enc(both)]
  ];
  const shareBox = open => {
    $id('share').hidden = $id('share-shade').hidden = !open;
    if (open) { shareNote(''); $id('share-close').focus(); }
  };
  (() => {
    $id('share-msg').textContent = both;
    const grid = $id('share-grid');
    const mk = (tag, label, color, cls) => { const e = document.createElement(tag); e.textContent = label; e.style.background = color; if (cls) e.className = cls; return e; };
    if (navigator.share) {
      const b = mk('button', 'Share with my phone apps', '#e4572e', 'wide'); b.type = 'button';
      b.onclick = () => navigator.share({title: 'PDF HunterR', text: SHARE_TEXT, url: SHARE_URL}).catch(() => {});
      grid.append(b);
    }
    for (const [name, color, href] of SHARE_LINKS) {
      if (href) { const a = mk('a', name, color); a.href = href; a.target = '_blank'; a.rel = 'noopener'; grid.append(a); }
      else {
        const b = mk('button', name, color); b.type = 'button';
        b.onclick = () => {
          if (/android|iphone|ipad|ipod/i.test(navigator.userAgent)) location.href = 'fb-messenger://share/?link=' + enc(SHARE_URL);
          else shareNote('Messenger can be shared from a phone. On a computer, use Facebook or Copy link.');
        };
        grid.append(b);
      }
    }
    const copy = mk('button', 'Copy link', '#17262a', 'wide'); copy.type = 'button';
    copy.onclick = async () => {
      try { await navigator.clipboard.writeText(both); shareNote('Copied. Now paste it anywhere.'); }
      catch (e) { const r = document.createRange(); r.selectNodeContents($id('share-msg')); getSelection().removeAllRanges(); getSelection().addRange(r); shareNote('Press Ctrl + C (or tap Copy) to copy the selected message.'); }
    };
    grid.append(copy);
    $id('share-menu').onclick = () => { menu(false); shareBox(true); };
    $id('share-close').onclick = $id('share-shade').onclick = () => shareBox(false);
    addEventListener('keydown', e => { if (e.key === 'Escape' && !$id('share').hidden) shareBox(false); });
  })();
  const doInstall = async () => {
    if (matchMedia('(display-mode: standalone)').matches) return installNote('PDF Hunter is already installed on this phone.');
    if (installEvent) { installEvent.prompt(); await installEvent.userChoice; installEvent = null; return; }
    installHelp();
  };
  window.installApp = doInstall;
  $id('install').onclick = doInstall;
  $id('install-menu').onclick = () => { menu(false); doInstall(); };
  function installHelp() {
    const ua = navigator.userAgent, ios = /iphone|ipad|ipod/i.test(ua), android = /android/i.test(ua);
    const inApp = /FBAN|FBAV|FB_IAB|Messenger|Instagram|Line\/|WhatsApp|Snapchat|TikTok|Twitter|LinkedInApp|; wv\)/i.test(ua);
    let title = 'Install PDF HunterR', steps;
    if (inApp) {
      title = 'Open in your real browser first';
      steps = ['You are inside another app (like Messenger or Facebook). Installing does not work here.', 'Tap the three dots or the "..." button at the top or bottom.', 'Tap "Open in browser" (or "Open in Chrome" / "Open in Safari").', 'Then press Install app again.'];
    } else if (ios) {
      steps = ['Use Safari (the blue compass). Chrome or Messenger will not work on some iPhones.', 'Tap the Share button (a square with an arrow going up).', 'Scroll down and tap "Add to Home Screen".', 'Tap "Add". The PDF HunterR icon is now on your screen.'];
    } else if (android) {
      steps = ['Open this page in Chrome.', 'Tap the three dots (top right).', 'Tap "Install app". If you only see "Add to Home screen", tap that instead.', 'Tap "Install". The PDF HunterR icon is now on your screen.', 'Still nothing? Close Chrome fully, open pdfhunterr.com again, wait 5 seconds, and try again.'];
    } else {
      steps = ['Use Chrome or Edge.', 'Look at the right end of the address bar for a small install icon (a screen with a down arrow) and click it.', 'Or open the three dots menu and click "Install PDF HunterR" (or "Save and share" then "Install page as app").', 'Safari on Mac: File menu, then "Add to Dock".'];
    }
    let h = $id('install-help');
    if (!h) { h = document.createElement('div'); h.id = 'install-help'; document.body.appendChild(h); }
    h.innerHTML = '<div class="ih-box" role="dialog" aria-modal="true" aria-label="How to install"><h2></h2><ol></ol><p class="ih-link"></p><div class="ih-row"><button type="button" id="ih-copy">Copy link</button><button type="button" id="ih-close">Close</button></div></div>';
    h.querySelector('h2').textContent = title;
    steps.forEach(t => { const li = document.createElement('li'); li.textContent = t; h.querySelector('ol').append(li); });
    h.querySelector('.ih-link').textContent = 'Link: https://pdfhunterr.com/';
    h.hidden = false;
    $id('ih-close').onclick = () => { h.hidden = true; };
    h.onclick = e => { if (e.target === h) h.hidden = true; };
    $id('ih-copy').onclick = async () => { try { await navigator.clipboard.writeText('https://pdfhunterr.com/'); $id('ih-copy').textContent = 'Link copied'; } catch (e) { $id('ih-copy').textContent = 'Copy it by hand'; } };
  }
  function installNote(text) {
    let n = $id('install-note');
    if (!n) { n = document.createElement('div'); n.id = 'install-note'; document.body.appendChild(n); }
    n.textContent = text; n.hidden = false; clearTimeout(n.t); n.t = setTimeout(() => { n.hidden = true; }, 9000);
  }
  // Search button: finds a tool or page by name or by what it does.
  const words = {'Redact PDF': 'blackout black out hide private censor email phone number remove sensitive secret', 'Black and white PDF': 'grey gray grayscale ink photocopy save ink', 'Add picture to PDF': 'logo stamp image photo insert put', 'Crop PDF': 'trim cut edges margins white border', 'Remove PDF info': 'metadata author title privacy clean hidden details', 'PDF to text': 'txt plain words extract copy', 'Rotate image': 'turn flip mirror photo picture', 'Image to text': 'ocr read words scan photo copy text screenshot', 'Delete pages': 'remove erase cut pages', 'Watermark PDF': 'stamp draft confidential text mark', 'Resize image': 'photo picture smaller bigger width height pixels', 'Convert image': 'photo picture jpg png webp change format', 'Compress PDF': 'smaller reduce size shrink', 'Compress image': 'photo picture smaller reduce size jpg png', 'Merge PDF': 'join combine', 'Split PDF': 'separate extract delete pages', 'Rotate pages': 'turn', 'Reorder pages': 'organize organise sort move', 'Page numbers': 'number', 'Repair PDF': 'fix damaged broken', 'Scan to PDF': 'camera photo', 'JPG to PDF': 'image photo picture png', 'Word to PDF': 'doc docx', 'Excel to PDF': 'xlsx spreadsheet', 'PowerPoint to PDF': 'ppt pptx slides', 'PDF to JPG': 'image picture', 'PDF to Word': 'doc docx', 'PDF to Excel': 'xlsx spreadsheet table', 'PDF to PowerPoint': 'ppt slides', 'PDF to Markdown': 'md text', 'Edit PDF': 'change text write', 'Fill PDF form': 'application', 'Sign PDF': 'signature', 'Protect PDF': 'password lock', 'Unlock PDF': 'remove password', 'Home': 'start', 'Link Finder': 'website search', 'Nepal Links': 'nepali tv radio fm news newspaper podcast passport', 'App Downloads': 'apps', 'About': 'creator amrit about me'};
  const all = [...document.querySelectorAll('#menu a')].map(a => ({name: a.textContent, href: a.getAttribute('href'), key: (a.textContent + ' ' + (words[a.textContent] || '')).toLowerCase()}));
  const add = (name, href) => { const a = document.createElement('a'); a.textContent = name; a.href = href; $id('find-results').append(a); };
  const show = () => {
    const typed = $id('find-text').value.trim().toLowerCase();
    const wanted = typed.split(/\s+/).filter(w => w && !['to', 'a', 'my', 'the'].includes(w));
    $id('find-results').textContent = '';
    if (!typed) return;
    const found = all.filter(x => wanted.every(w => x.key.includes(w)));
    // Names containing exactly what was typed come first.
    found.sort((a, b) => b.name.toLowerCase().includes(typed) - a.name.toLowerCase().includes(typed));
    found.slice(0, 8).forEach(x => add(x.name, x.href));
    add('Search websites for "' + typed + '" in Link Finder', 'links.html?q=' + encodeURIComponent(typed));
  };
  const finder = open => {
    $id('finder').hidden = !open;
    $id('find').setAttribute('aria-expanded', open);
    if (open) { $id('find-text').value = ''; show(); $id('find-text').focus(); }
  };
  $id('find').onclick = () => finder($id('finder').hidden);
  $id('find-text').oninput = show;
  $id('find-text').onkeydown = e => { const first = $id('find-results').querySelector('a'); if (e.key === 'Enter' && first) first.click(); };
  $id('find-results').onclick = () => finder(false);
  addEventListener('keydown', e => { if (e.key === 'Escape' && !$id('finder').hidden) { finder(false); $id('find').focus(); } });
  addEventListener('pointerdown', e => { if (!$id('finder').hidden && !e.target.closest('#finder,#find')) finder(false); });
  const form = document.getElementById('feedback'), note = document.getElementById('fb-note');
  // No feedback box on the opening book page: it shows after people go inside.
  const homeEl = document.getElementById('home');
  if (homeEl) {
    const syncFeedback = () => { form.hidden = !homeEl.hidden; };
    syncFeedback();
    new MutationObserver(syncFeedback).observe(homeEl, {attributes: true, attributeFilter: ['hidden']});
  }
  let about = '';
  // A tool calls this after it finishes, to ask how it went.
  window.askFeedback = (tool, where) => {
    about = tool;
    const box = document.createElement('div');
    box.style.cssText = 'margin-top:14px;padding:12px;border:1px solid #d8c9a3;border-radius:12px;background:#fffaf0;color:#222';
    box.innerHTML = '<strong>⭐ How many stars would you give ' + tool + '?</strong><div class="fb-stars" style="font-size:38px;letter-spacing:5px;margin:4px 0"></div><textarea rows="2" maxlength="500" placeholder="Tell us what you like, or what we should fix (optional)" style="width:100%;box-sizing:border-box"></textarea><button type="button" class="fb-send" style="margin-top:8px;padding:9px 16px;border-radius:9px;border:0;background:#0b6e4f;color:#fff;font-weight:700;cursor:pointer">Send feedback</button> <button type="button" class="fb-skip" style="background:none;border:0;text-decoration:underline;cursor:pointer">No thanks</button><p class="fb-msg" style="margin:6px 0 0"></p>';
    let n = 0; const stars = box.querySelector('.fb-stars');
    for (let i = 1; i <= 5; i++) { const b = document.createElement('button'); b.type='button'; b.textContent='☆'; b.setAttribute('aria-label', i + ' star' + (i>1?'s':'')); b.style.cssText='background:none;border:0;font-size:38px;cursor:pointer;padding:2px'; b.onclick=()=>{n=i;[...stars.children].forEach((x,j)=>{x.textContent=j<n?'★':'☆';x.style.color=j<n?'#f5a623':'inherit'})}; stars.append(b); }
    box.querySelector('.fb-skip').onclick = () => box.remove();
    box.querySelector('.fb-send').onclick = async () => {
      const m = box.querySelector('.fb-msg');
      if (!n) { m.textContent = 'Please tap a star first.'; return; }
      const fd = new FormData();
      fd.append('_subject', 'PDF Hunter feedback: ' + tool + ' — ' + n + ' stars');
      fd.append('tool', tool); fd.append('stars', n + ' / 5');
      fd.append('message', box.querySelector('textarea').value.trim() || '(no message)');
      m.textContent = 'Sending…';
      try { const r = await fetch('https://formsubmit.co/ajax/' + FEEDBACK_EMAIL, {method:'POST', headers:{Accept:'application/json'}, body:fd}); if (!r.ok) throw Error(); m.textContent = '🙏 Thank you for ' + n + ' star' + (n>1?'s':'') + '! Your feedback was sent.'; }
      catch (e) { m.textContent = 'Could not send. Please try again later.'; }
    };
    where.append(box);
  };
  form.onsubmit = async e => {
    e.preventDefault();
    const rating = form.rating.value, text = document.getElementById('fb-text').value.trim();
    const page = document.title + (about ? ' – ' + about : '');
    if (e.submitter && e.submitter.value === 'github') {
      const body = 'Page: ' + page + '\nRating: ' + rating + '\n\n' + text;
      window.open(FEEDBACK_ISSUES + '?title=' + encodeURIComponent('Feedback: ' + page + ' (' + rating + ')') + '&body=' + encodeURIComponent(body), '_blank', 'noopener');
      note.textContent = 'GitHub opened in a new tab.' + (document.getElementById('fb-shot').files.length ? ' Drag your screenshot into its text box, then' : ' Then') + ' press its Submit button to send your feedback.';
      return;
    }
    const buttons = form.querySelectorAll('button[name=way]');
    buttons.forEach(b => b.disabled = true);
    note.textContent = 'Sending…';
    try {
      const fields = {_subject: 'PDF Hunter feedback: ' + rating, page, rating, message: text || '(no message)'};
      const shot = document.getElementById('fb-shot').files[0];
      const post = async withShot => {
        const fd = new FormData();
        Object.entries(fields).forEach(([k, v]) => fd.append(k, v));
        if (withShot) fd.append('attachment', shot, shot.name);
        const r = await fetch('https://formsubmit.co/ajax/' + FEEDBACK_EMAIL, {method: 'POST', headers: {Accept: 'application/json'}, body: fd});
        const answer = await r.json();
        if (!r.ok || String(answer.success) !== 'true') throw Error();
      };
      let lost = false;
      if (shot && (shot.size > 5 * 1024 * 1024 || !/^image\//.test(shot.type))) { lost = true; await post(false); }
      else if (shot) { try { await post(true); } catch (e) { lost = true; await post(false); } }
      else await post(false);
      document.getElementById('fb-shot').value = '';
      form.reset(); note.textContent = lost ? 'Your message was sent, but the screenshot could not be attached. Use "Send on GitHub" to add the picture.' : 'Thank you. Your feedback was sent.';
    } catch (err) {
      note.textContent = 'Could not send it. Please try again later, or email ' + FEEDBACK_EMAIL + '.';
    }
    buttons.forEach(b => b.disabled = false);
  };
})();

// Visit counter (GoatCounter): counts page visits only, uses no cookies, never sees your files.

// Dark mode: remembered on this device only.
(function () {
  const get = () => { try { return localStorage.getItem('pdfh-theme'); } catch (e) { return null; } };
  const set = v => { try { localStorage.setItem('pdfh-theme', v); } catch (e) {} };
  const apply = v => {
    document.documentElement.setAttribute('data-theme', v);
    const b = document.getElementById('theme-menu'); if (b) b.textContent = v === 'dark' ? '☀ Back to normal look' : '☾ Dark mode';
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = v === 'dark' ? '#05090a' : '#0b2529';
  };
  apply(get() === 'dark' ? 'dark' : 'light');
  const b = document.getElementById('theme-menu');
  if (b) b.onclick = () => { const v = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; set(v); apply(v); };
})();
(function () {
  if (!/(^|\.)pdfhunterr\.com$/.test(location.hostname)) return;
  const g = document.createElement('script');
  g.async = true;
  g.dataset.goatcounter = 'https://pdfhunterr.goatcounter.com/count';
  g.src = 'https://gc.zgo.at/count.js';
  document.head.appendChild(g);
})();
