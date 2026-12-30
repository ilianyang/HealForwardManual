// Adobe Fonts 嵌入碼
(function (d) {
  var h = d.documentElement, s = d.createElement('script');
  function show() { h.className = h.className.replace(/\bwf-loading\b/g, '') + ' wf-inactive'; }
  var t = setTimeout(show, 2000);
  h.className += ' wf-loading';
  s.src = 'https://use.typekit.net/tox5bwj.js';
  s.async = true;
  s.onload = function () {
    clearTimeout(t);
    try { Typekit.load({ async: true, scriptTimeout: 2000 }); } catch (e) { show(); }
  };
  s.onerror = function () { clearTimeout(t); show(); };
  d.head.appendChild(s);
})(document);
