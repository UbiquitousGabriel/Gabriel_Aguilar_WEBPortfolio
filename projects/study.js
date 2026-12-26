/* Film cue jumps, stage/shadow switch and the drawing viewer. */
(function () {
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var video = document.querySelector('video'), dialog = document.querySelector('dialog');
  var tabs = all('.tab'), paper = document.querySelector('.paper img');
  var big = dialog.querySelector('img'), scroll = dialog.querySelector('.dscroll'), at = 0;
  var play = function () { var p = video.play(); if (p) p.catch(function () {}); };
  var press = function (list, on) { list.forEach(function (b) { b.setAttribute('aria-pressed', b === on); }); };

  function seek(t) {
    if (video.readyState) video.currentTime = t;
    else { video.addEventListener('loadedmetadata', function () { video.currentTime = t; }, { once: true }); video.load(); }
  }
  all('.cue').forEach(function (b) {
    b.onclick = function () { seek(Number(b.dataset.t)); play(); video.scrollIntoView({ block: 'center' }); };
  });
  var views = all('.swap button');
  views.forEach(function (b) {
    b.onclick = function () {
      if (b.getAttribute('aria-pressed') === 'true') return;
      var t = video.currentTime, running = !video.paused;
      press(views, b); video.removeAttribute('poster'); video.src = b.dataset.src; seek(t);
      if (running) play();
    };
  });
  function show(i) {
    at = (i + tabs.length) % tabs.length;
    var name = tabs[at].lastChild.textContent;
    press(tabs, tabs[at]);
    paper.src = big.src = tabs[at].dataset.src;
    paper.alt = big.alt = document.querySelector('h1').textContent + ', ' + name;
    dialog.querySelector('.dname').textContent = 'P-0' + (at + 1) + '  ' + name;
    scroll.scrollTo(0, 0);
  }
  tabs.forEach(function (b, i) { b.onclick = function () { show(i); }; });
  document.querySelector('.paper').onclick = function () { scroll.classList.remove('big'); zoom.textContent = 'Zoom in'; show(at); dialog.showModal(); };
  var act = function (a) { return dialog.querySelector('[data-a="' + a + '"]'); }, zoom = act('zoom');
  act('prev').onclick = function () { show(at - 1); };
  act('next').onclick = function () { show(at + 1); };
  act('close').onclick = function () { dialog.close(); };
  zoom.onclick = function () { zoom.textContent = scroll.classList.toggle('big') ? 'Zoom out' : 'Zoom in'; };
  dialog.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
}());
