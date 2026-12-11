(function () {
  const M = window.MEDIA || {}, K = window.METRICS || {};
  document.querySelectorAll('.media[data-slot]').forEach(el => {
    const m = M[el.dataset.slot];
    const has = m && ((m.type === 'youtube' && m.id) || ((m.type === 'image' || m.type === 'video') && m.src));
    if (!has) {
      el.classList.add('media--empty');
      el.innerHTML = '<span class="media__ph">' + (el.dataset.label || '') + '</span>';
      return;
    }
    if (m.type === 'image') {
      const img = new Image(); img.src = m.src; img.alt = m.alt || el.dataset.label || ''; img.loading = 'lazy'; img.decoding = 'async';
      el.appendChild(img);
    } else if (m.type === 'youtube') {
      const f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(m.id) + '?rel=0';
      f.title = el.dataset.label || 'Video'; f.loading = 'lazy'; f.allowFullscreen = true;
      f.allow = 'accelerometer; encrypted-media; gyroscope; picture-in-picture';
      el.appendChild(f);
    } else {
      const v = document.createElement('video'); v.src = m.src; v.controls = true; v.muted = true; v.playsInline = true; v.preload = 'metadata';
      el.appendChild(v);
    }
  });
  document.querySelectorAll('[data-metrics]').forEach(ul => {
    const list = K[ul.dataset.metrics] || [];
    if (!list.length) { ul.remove(); return; }
    ul.innerHTML = list.map(([v, d]) => '<li><strong>' + v + '</strong><span>' + d + '</span></li>').join('');
  });
})();
