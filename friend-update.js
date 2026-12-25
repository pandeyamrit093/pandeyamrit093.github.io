// Friend Finder update checker.
// CURRENT is the build baked into this copy. friend-version.json on the
// website says the newest build. If the website build is newer than both
// CURRENT and anything this device already accepted/dismissed, show a banner.
// Tapping Update stores the new version first, then opens the fresh link
// (which also carries ffv=<version>), so the fresh copy never loops.
// Next release: bump CURRENT here and version in friend-version.json
// (keep json version = CURRENT + 1 to prompt existing copies once).
(function () {
  var CURRENT = 8;
  var KEY = 'ff-update-version';
  var DISMISS_KEY = 'ff-update-dismissed';
  function cookie(k) { var m = document.cookie.match(new RegExp('(?:^|; )' + k + '=(\\d+)')); return m ? parseInt(m[1], 10) : 0; }
  function stored(k) { var v = 0; try { v = parseInt(localStorage.getItem(k), 10) || 0; } catch (e) {} return Math.max(v, cookie(k)); }
  function store(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} try { document.cookie = k + '=' + v + ';max-age=31536000;path=/;SameSite=Lax'; } catch (e) {} }
  // Arriving from the Update button: remember this version, no banner.
  try {
    var ffv = parseInt(new URLSearchParams(location.search).get('ffv'), 10);
    if (ffv) store(KEY, Math.max(ffv, stored(KEY)));
  } catch (e) {}
  var shown = false;
  function marker(){if(document.getElementById('ff-version-marker'))return;var m=document.createElement('div');m.id='ff-version-marker';m.textContent='Friend Finder v9';m.style.cssText='position:fixed;right:8px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:100015;background:rgba(0,0,0,.55);color:#fff;font:12px system-ui;padding:3px 8px;border-radius:999px;pointer-events:none';document.body.append(m);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',marker);else marker();
  function banner(info) {
    if (shown || document.getElementById('ff-update-banner')) return;
    shown = true;
    var bar = document.createElement('div');
    bar.id = 'ff-update-banner';
    bar.setAttribute('role', 'alert');
    bar.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:100020;background:#0b6e2f;color:#fff;padding:14px 12px;box-shadow:0 2px 12px rgba(0,0,0,.45);font:16px/1.4 system-ui,sans-serif;text-align:center';
    var msg = document.createElement('div');
    msg.textContent = '🔔 ' + (info.message || 'New Friend Finder update is ready.');
    msg.style.cssText = 'font-weight:700;margin-bottom:10px';
    var row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:10px;justify-content:center;flex-wrap:wrap';
    var upd = document.createElement('button');
    upd.type = 'button';
    upd.textContent = '⬆️ Update now';
    upd.style.cssText = 'min-height:52px;padding:12px 22px;font-size:17px;font-weight:700;border:0;border-radius:12px;background:#fff;color:#0b6e2f;cursor:pointer';
    upd.onclick = function () {
      store(KEY, info.version);
      var url = info.url;
      try {
        var u = new URL(url, location.href);
        if (u.origin !== 'https://pdfhunterr.com') throw 0;
        url = u.href;
      } catch (e) { url = 'https://pdfhunterr.com/sathi.html?v=20261219update&ffv=' + info.version; }
      location.href = url;
    };
    var later = document.createElement('button');
    later.type = 'button';
    later.textContent = 'Later';
    later.style.cssText = 'min-height:52px;padding:12px 22px;font-size:17px;border:2px solid #fff;border-radius:12px;background:transparent;color:#fff;cursor:pointer';
    later.onclick = function () { store(DISMISS_KEY, info.version); bar.remove(); shown = false; };
    row.append(upd, later);
    bar.append(msg, row);
    document.body.append(bar);
  }
  function check() {
    fetch('https://pdfhunterr.com/friend-version.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (info) {
        if (!info || !(info.version > CURRENT)) return;
        if (info.version <= stored(KEY)) return;
        if (info.version <= stored(DISMISS_KEY)) return;
        if (stored(KEY) >= info.version) { var b=document.getElementById('ff-update-banner'); if(b)b.remove(); shown=false; return; }
        banner(info);
      })
      .catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', check);
  else check();
  document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
})();
