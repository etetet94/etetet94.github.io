/* Tide • ET Digital Studio. Local Rive runtime and artwork only. */
(() => {
  'use strict';
  const canvas = document.getElementById('tide-rive');
  if (!canvas || !window.rive) return;
  const path = new URL('.', document.currentScript.src);
  const asset = file => new URL(file, path).href;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const { RuntimeLoader, Rive, Layout, Fit, Alignment } = window.rive;
  RuntimeLoader.setWasmUrl(asset('rive.wasm'));
  RuntimeLoader.setWasmFallbackUrl(asset('rive_fallback.wasm'));
  RuntimeLoader.setWasmThreadsUrl(null);
  RuntimeLoader.setScriptFetch(false);
  RuntimeLoader.setCloud(null);

  let loaded = false, visible = true, playing = false, disposed = false;
  let paused = canvas.dataset.paused === 'true';
  let player;
  canvas.setAttribute('aria-hidden', 'true');

  const apply = () => {
    if (!loaded || disposed) return;
    const animate = !paused && !reduced.matches && visible && !document.hidden;
    if (animate !== playing) {
      playing = animate;
      if (playing) player.play();
      else player.pause();
    }
    canvas.dataset.rive = playing ? 'playing' : 'paused';
  };
  const observer = typeof IntersectionObserver !== 'undefined' && new IntersectionObserver(entries => {
    visible = entries[entries.length - 1].isIntersecting;
    apply();
  });
  if (observer) observer.observe(canvas);
  document.addEventListener('visibilitychange', apply);
  reduced.addEventListener('change', apply);
  const destroy = () => {
    if (disposed) return;
    disposed = true;
    observer && observer.disconnect();
    document.removeEventListener('visibilitychange', apply);
    reduced.removeEventListener('change', apply);
    player?.cleanup();
  };

  window.tideRive = {
    setPaused(value) { paused = Boolean(value); canvas.dataset.paused = String(paused); apply(); },
    get isPlaying() { return playing && !disposed; },
    destroy
  };
  const fail = () => {
    canvas.dataset.rive = 'error';
    destroy();
  };
  try {
    player = new Rive({
      src: asset('tide.riv'), canvas, artboard: 'Tide',
      layout: new Layout({ fit: Fit.Contain, alignment: Alignment.Center }),
      autoplay: false, enableRiveAssetCDN: false, shouldDisableRiveListeners: true,
      onLoad: () => { loaded = true; apply(); },
      onLoadError: fail
    });
  } catch { fail(); }
})();
