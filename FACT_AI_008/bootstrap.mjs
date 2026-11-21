const cfg = await fetch('./episode.json').then(r => r.json());
window.factEpisode = cfg;

const root = document.querySelector('#composition');
root.dataset.width = cfg.width;
root.dataset.height = cfg.height;
root.dataset.duration = cfg.duration;
document.querySelector('#scrub').max = cfg.duration;

window.__player = {
  enableRenderMode() {
    document.body.classList.add('render');
  },
  renderSeek(t) {
    if (typeof window.drawFact === 'function') {
      window.drawFact(Number(t));
    }
  }
};

await import('./motion.mjs');
