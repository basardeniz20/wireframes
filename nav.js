// Renders a shared wireframe navigation bar at the top of each page.
(function () {
  var pages = [
    { file: 'index.html',                label: 'Overview' },
    { file: 'toggle-form.html',          label: '1 · WD page (Instant ON)' },
    { file: 'toggle-verification.html',  label: '2 · Verification' },
    { file: 'toggle-processing.html',    label: '3 · Processing' },
    { file: 'success.html',              label: '4a · Success' },
    { file: 'toggle-form-disabled.html', label: '4b · Fail \u2192 Instant disabled' },
    { file: 'failure-option-a.html',     label: 'Alt · Option A failure' },
    { file: 'classic-started.html',      label: 'Standard started' }
  ];

  var current = location.pathname.split('/').pop() || 'index.html';

  var nav = document.createElement('div');
  nav.className = 'proto-nav';

  var brand = document.createElement('span');
  brand.className = 'brand';
  brand.textContent = 'WIREFRAME \u00b7 Instant Withdrawal (lo-fi)';
  nav.appendChild(brand);

  pages.forEach(function (p) {
    var a = document.createElement('a');
    a.href = p.file;
    a.textContent = p.label;
    if (p.file === current) a.className = 'current';
    nav.appendChild(a);
  });

  document.body.insertBefore(nav, document.body.firstChild);
})();
