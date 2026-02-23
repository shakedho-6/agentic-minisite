(function () {
  var track = document.getElementById('unlocks-track');
  var prevBtn = document.getElementById('unlocks-prev');
  var nextBtn = document.getElementById('unlocks-next');
  var dots = document.querySelectorAll('.unlocks__dot');
  if (!track || !prevBtn || !nextBtn) return;

  var total = 4;
  var index = 0;

  function goTo(i) {
    index = Math.max(0, Math.min(i, total - 1));
    track.style.transform = 'translateX(-' + index * 25 + '%)';
    dots.forEach(function (dot, d) {
      dot.classList.toggle('is-active', d === index);
    });
  }

  prevBtn.addEventListener('click', function () {
    goTo(index - 1);
  });

  nextBtn.addEventListener('click', function () {
    goTo(index + 1);
  });

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      goTo(i);
    });
  });
})();
