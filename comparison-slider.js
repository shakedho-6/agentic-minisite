(function () {
  var inner = document.querySelector('.comparison__inner');
  var track = document.getElementById('comparison-track');
  var handle = document.getElementById('comparison-handle');
  if (!inner || !track || !handle) return;

  var dragging = false;

  function getPosition(clientX) {
    var rect = track.getBoundingClientRect();
    var x = clientX - rect.left;
    var pct = (x / rect.width) * 100;
    return Math.max(0, Math.min(100, pct));
  }

  function setPosition(pct) {
    var pct01 = pct / 100;
    inner.style.setProperty('--position-pct', pct + '%');
    inner.style.setProperty('--reveal', pct + '%');
    inner.style.setProperty('--reveal-pct', String(pct01));
    handle.setAttribute('aria-valuenow', Math.round(pct));
  }

  function onMove(clientX) {
    if (!dragging) return;
    setPosition(getPosition(clientX));
  }

  handle.addEventListener('mousedown', function (e) {
    e.preventDefault();
    dragging = true;
    onMove(e.clientX);
  });

  track.addEventListener('mousedown', function (e) {
    if (e.target.closest('.comparison__handle')) return;
    e.preventDefault();
    dragging = true;
    onMove(e.clientX);
  });

  document.addEventListener('mousemove', function (e) {
    onMove(e.clientX);
  });

  document.addEventListener('mouseup', function () {
    dragging = false;
  });

  document.addEventListener('mouseleave', function () {
    dragging = false;
  });

  handle.addEventListener('touchstart', function (e) {
    dragging = true;
    onMove(e.touches[0].clientX);
  }, { passive: true });

  track.addEventListener('touchstart', function (e) {
    if (e.target.closest('.comparison__handle')) return;
    dragging = true;
    onMove(e.touches[0].clientX);
  }, { passive: true });

  document.addEventListener('touchmove', function (e) {
    if (dragging && e.touches.length) onMove(e.touches[0].clientX);
  }, { passive: true });

  document.addEventListener('touchend', function () {
    dragging = false;
  });

  handle.addEventListener('keydown', function (e) {
    var step = 5;
    var current = parseFloat(inner.style.getPropertyValue('--reveal-pct')) * 100 || 50;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition(Math.max(0, current - step));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition(Math.min(100, current + step));
    }
  });
})();
