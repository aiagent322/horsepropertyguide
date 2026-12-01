(function(){
  const path = window.location.pathname;

  // Homepage has its own header — skip nav injection
  if(path === '/' || path === '/index.html') return;

  const links = [
    { href: '/markets/', label: 'Markets' },
    { href: '/guides/',  label: 'Guides' },
    { href: '/qa/',      label: 'Q&A' },
    { href: 'https://horsepropertyfinancing.com', label: 'Financing', external: true },
    { href: 'https://horsepropertyagents.com',    label: 'Agents',    external: true },
    { href: '/network/', label: 'Network Links' },
    { href: 'https://bridleandbit.com',           label: 'Bridle & Bit', external: true },
  ];

  const liItems = links.map(l => {
    const active = !l.external && (path === l.href || (l.href !== '/' && path.startsWith(l.href))) ? ' class="active"' : '';
    const ext = l.external ? ' target="_blank" rel="noopener"' : '';
    return '<li><a href="' + l.href + '"' + ext + active + '>' + l.label + '</a></li>';
  }).join('');

  const navEl = document.createElement('nav');
  navEl.id = 'site-nav';
  navEl.innerHTML =
    '<div class="nav-inner">' +
      '<a href="/contact/" class="contact-btn">' +
        '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' +
        'Contact Us' +
      '</a>' +
      '<a href="/" class="nav-logo">HorsePropertyGuide.com</a>' +
      '<button class="nav-toggle" aria-label="Menu" id="nav-btn"><span></span><span></span><span></span></button>' +
      '<ul class="nav-links">' + liItems + '</ul>' +
      '<a href="https://www.bridleandbit.com" target="_blank" rel="noopener" class="bb-nav-logo"><img src="https://imagedelivery.net/9VlM7Y9GaQMXOu5Ypg50yA/bb-logo-black-v2/public" alt="Bridle &amp; Bit Magazine" height="30" style="filter:brightness(0) invert(1)"></a>' +
    '</div>';

  const style = document.createElement('style');
  style.textContent = `
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; overflow-x: hidden; }
#site-nav {
  background: #0b3c5d;
  position: sticky; top: 0; z-index: 200;
  border-bottom: 1px solid rgba(0,0,0,.15);
  box-shadow: 0 1px 4px rgba(0,0,0,.12);
}
.nav-inner {
  max-width: 1100px; margin: 0 auto;
  display: flex; align-items: center;
  padding: 0 16px; height: 52px; gap: 8px;
}
.contact-btn {
  display: inline-flex; align-items: center; gap: 5px;
  background: #b8860b; color: #fff;
  border-radius: 4px; padding: 6px 12px;
  font-size: .78rem; font-weight: 600;
  text-decoration: none; white-space: nowrap;
  flex-shrink: 0; transition: background .15s;
}
.contact-btn:hover { background: #d4a017; color: #fff; }
.nav-logo {
  font-size: .88rem; font-weight: 700;
  color: #fff; text-decoration: none;
  letter-spacing: .01em; flex-shrink: 0;
  margin-right: 8px; white-space: nowrap;
}
.nav-links {
  list-style: none; display: flex; gap: 2px;
  margin: 0; padding: 0; margin-left: auto;
}
.nav-links a {
  font-size: .8rem; color: rgba(255,255,255,.85);
  text-decoration: none; padding: 7px 10px;
  border-radius: 3px; transition: background .15s, color .15s;
  white-space: nowrap; display: block;
}
.nav-links a:hover { background: rgba(255,255,255,.12); color: #fff; }
.nav-links a.active { color: #fff; font-weight: 700; }
.nav-links li:last-child a { background: rgba(255,255,255,.15); font-weight: 700; color: #fff; }
.nav-links li:last-child a:hover { background: rgba(255,255,255,.25); }
.nav-toggle {
  display: none; flex-direction: column; justify-content: center; gap: 5px;
  background: none; border: none; cursor: pointer;
  padding: 10px 8px; margin-left: auto; min-height: 44px; min-width: 44px;
}
.nav-toggle span {
  display: block; width: 22px; height: 2px;
  background: rgba(255,255,255,.85); border-radius: 2px;
}
.nav-toggle:hover span { background: #fff; }
@media (max-width: 860px) {
  .contact-btn { font-size: .72rem; padding: 5px 9px; }
  .nav-logo { font-size: .8rem; }
  .nav-toggle { display: flex; }
  .nav-links {
    display: none; position: absolute;
    top: 52px; left: 0; right: 0;
    background: #0b3c5d; flex-direction: column;
    gap: 0; border-top: 1px solid rgba(255,255,255,.1);
    padding: 6px 0; box-shadow: 0 4px 16px rgba(0,0,0,.25);
    z-index: 199;
  }
  #site-nav.open .nav-links { display: flex; }
  .nav-links a { padding: 13px 20px; border-radius: 0; font-size: .88rem; }
  .nav-links li:last-child a { background: none; }
}
@media (min-width: 861px) { .nav-inner { padding: 0 24px; } }
.bb-nav-logo { display:none; align-items:center; line-height:0; margin-left:12px; flex-shrink:0; }
@media (min-width: 1000px) { .bb-nav-logo { display:flex; } }
@media (min-width: 1400px) { .nav-inner { max-width: 1320px; } }
@media (min-width: 1900px) { .nav-inner { max-width: 1560px; } }

/* Page content: mobile first, then tablet, then desktop */
.page-main { max-width: 700px; margin: 12px auto 0; font-family: Georgia,serif; line-height: 1.7; padding: 0 16px 40px; }
.page-main ul li { padding: 9px 0; min-height: 44px; display: flex; align-items: center; border-bottom: 1px solid #f0ebe4; }
.page-main ul li:last-child { border-bottom: none; }
.page-main a { color: #2c5f2e; }
.page-main p { margin-top: 0; }
@media (max-width: 480px) { .page-main h1 { font-size: 1.35em; line-height: 1.3; margin-top: 16px; } .page-main h2 { font-size: 1.1em; } }
@media (min-width: 641px) { .page-main { padding: 0 24px 40px; margin-top: 20px; } }
@media (min-width: 641px) and (max-width: 899px) { .page-main { max-width: 640px; } }
@media (min-width: 900px) { .page-main { max-width: 820px; padding: 0 32px 40px; margin-top: 24px; } }
@media (min-width: 1100px) { .page-main { max-width: 980px; } }
@media (min-width: 1400px) { .page-main { max-width: 1160px; font-size: 1.125rem; } }
@media (min-width: 1900px) { .page-main { max-width: 1320px; font-size: 1.25rem; } }
main > h1 { margin-top: 20px; }
main h2:not(.related-heading) { margin-top: 36px; padding-top: 4px; }
h2.related-heading { margin-top: 32px; padding-top: 16px; border-top: 2px solid #e8e0d8; font-size: 1em; text-transform: uppercase; letter-spacing: .06em; color: #666; }
h2.related-heading + ul { list-style: none; padding-left: 0; margin-top: 10px; }
h2.related-heading + ul li { border-bottom: 1px solid #eee; padding: 13px 0; min-height: 44px; display: flex; align-items: center; }
h2.related-heading + ul li:last-child { border-bottom: none; }
h2.related-heading + ul li a { color: #2c5f2e; text-decoration: none; font-size: .97em; }
h2.related-heading + ul li a:hover { text-decoration: underline; }
#next-page-link { margin-top: 30px; margin-bottom: 36px; padding: 16px; background: #f4f9f4; border-left: 4px solid #8b5e3c; border-radius: 4px; }
#next-page-link div:first-child { font-size: 0.8em; color: #666; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px; }
#next-page-link a { font-size: 1em; color: #8b5e3c; text-decoration: none; font-weight: bold; line-height: 1.4; min-height: 44px; display: flex; align-items: center; }
#next-page-link a:hover { text-decoration: underline; }
  `;

  document.head.appendChild(style);
  document.body.insertBefore(navEl, document.body.firstChild);

  document.getElementById('nav-btn').addEventListener('click', function() {
    document.getElementById('site-nav').classList.toggle('open');
  });

  document.addEventListener('click', function(e) {
    const nav = document.getElementById('site-nav');
    if (nav && !nav.contains(e.target)) nav.classList.remove('open');
  });
})();
