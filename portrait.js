(() => {
  const frame = document.querySelector('.portrait');
  const picture = frame.querySelector('img');
  const button = frame.querySelector('button');
  function check() {
    if (!picture.naturalWidth) {
      frame.hidden = true;
      return;
    }
    button.hidden = false;
  }
  picture.addEventListener('error', check);
  picture.addEventListener('load', check);
  if (picture.complete) check();
  function zoom(active) {
    frame.classList.toggle('detail',active);
    button.setAttribute('aria-label',active ? 'Show full portrait' : 'Zoom in on Rhyila');
    button.title = button.getAttribute('aria-label');
  }
  button.addEventListener('click', () => zoom(!frame.classList.contains('detail')));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && frame.classList.contains('detail')) zoom(false);
  });
})();

(() => {
  const links = [...document.querySelectorAll('.site-nav a')];
  const sections = links.map(a => document.querySelector(a.hash));
  const host = document.querySelector('.host');
  const header = document.querySelector('.site-header');
  function update() {
    const top = header.getBoundingClientRect().bottom;
    const edge = host.offsetWidth === innerWidth ? host.getBoundingClientRect().bottom : top;
    let current = -1;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= edge + (innerHeight - edge) * .35) current = i;
    });
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) current = sections.length - 1;
    links.forEach((link, i) => {
      if (i === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', update, {passive:true});
  addEventListener('resize', update);
  update();
})();
