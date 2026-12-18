/* Nav glint (staysolid-system.css section 57): tells each nav word where it
   sits in the bar, so one beam of light runs straight through all of them. */
(function () {
  var nav = document.querySelector('[data-ss-nav]');
  if (!nav) return;
  var words = function () { return nav.querySelectorAll('.ss-nav__word, .ss-nav__count'); };
  var frame = 0;
  function place() {
    frame = 0;
    var box = nav.getBoundingClientRect();
    nav.style.setProperty('--ss-glint-w', Math.round(box.width) + 'px');
    words().forEach(function (w) {
      w.style.setProperty('--ss-glint-x', Math.round(w.getBoundingClientRect().left - box.left) + 'px');
    });
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(place); }
  place();
  window.addEventListener('resize', schedule);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(schedule);
    ro.observe(nav);
    words().forEach(function (w) { ro.observe(w); });
  }
})();
