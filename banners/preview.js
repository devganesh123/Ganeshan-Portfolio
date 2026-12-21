// The gallery requests a still at a specific point in the original animation.
// The live viewer runs the original timeline, with advertising exits disabled.
document.addEventListener('click', event => {
  event.preventDefault();
  event.stopImmediatePropagation();
}, true);
window.addEventListener('load', () => {
  const at = Number(new URLSearchParams(location.search).get('still'));
  if (at > 0) {
    function setFrame() {
      if (window.Creative && !Creative.tl.duration()) return;
      gsap.ticker.remove(setFrame);
      gsap.globalTimeline.time(at, false).pause();
    }
    gsap.ticker.add(setFrame);
  }
});
