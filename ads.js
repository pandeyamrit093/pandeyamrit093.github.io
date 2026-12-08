// Ads for PDF HunterR. Safe by default: nothing loads until ADS_PUB is filled in.
// After AdSense approves the site, put the publisher ID here, like 'ca-pub-1234567890123456'.
(function () {
  var ADS_PUB = '';
  // Ads only on these pages. Never on the PDF tools (index.html), where people open their files.
  var OK = ['/patro.html', '/nepal.html', '/links.html', '/apps.html', '/app.html'];
  if (!ADS_PUB || OK.indexOf(location.pathname) < 0) return;
  var s = document.createElement('script');
  s.async = true;
  s.crossOrigin = 'anonymous';
  s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + ADS_PUB;
  document.head.appendChild(s);
})();
