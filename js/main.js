// main.js — makes the tabs work.
// Each tab link (href="#about", "#research", ...) shows the matching <section>
// (named tab-about, tab-research, ...) and hides the others. To add a new tab: add a
// <section class="panel" id="tab-NAME"> in index.html and a matching <a href="#NAME"> in the tab bar. Nothing to change here.

(function () {
  const links = Array.from(document.querySelectorAll('.tabs a'));
  const ids = links.map(a => a.getAttribute('href').slice(1));
  const panels = ids.map(id => document.getElementById('tab-' + id)).filter(Boolean);
  const nav = document.querySelector('.tabs');

  function show(scrollToTabs) {
    const wanted = location.hash.slice(1);
    const current = ids.includes(wanted) ? wanted : ids[0];

    panels.forEach(p => { p.hidden = p.id !== 'tab-' + current; });
    links.forEach(a => {
      if (a.getAttribute('href') === '#' + current) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    // if the visitor has scrolled past the tabs, bring them back into view
    if (scrollToTabs && nav.getBoundingClientRect().top < 0) {
      window.scrollTo({ top: nav.offsetTop });
    }
  }

  links.forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    history.replaceState(null, '', a.getAttribute('href'));
    show(true);
  }));
  window.addEventListener('hashchange', () => show(true));
  show(false);
})();
