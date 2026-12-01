/* faint mathematical background layer + fill mode */
(function () {
  var layer = document.createElement('div');
  layer.className = 'math-layer';
  layer.setAttribute('aria-hidden', 'true');

  var marks = [
    { t: 'svg-curve' },
    { t: 'glyph', v: '&int;', s: 170, css: 'right:5%;top:46%' },
    { t: 'glyph', v: '&sum;', s: 118, css: 'left:1.5%;top:5%' },
    { t: 'glyph', v: '&pi;', s: 104, css: 'right:2%;bottom:3%' },
    { t: 'glyph', v: '&radic;', s: 86, css: 'right:24%;top:6%;opacity:.045' },
    { t: 'glyph', v: '&theta;', s: 78, css: 'left:6%;bottom:16%;opacity:.045' },
    { t: 'f', v: 'X&#772;<sub>n</sub> &rarr; &mu;', s: 28, css: 'right:9%;top:17%' },
    { t: 'f', v: 'P(|X&#772;<sub>n</sub> &minus; &mu;| &ge; &epsilon;) &rarr; 0', s: 21, css: 'left:1.2%;bottom:9%' },
    { t: 'f', v: '&sigma;&sup2; / n', s: 24, css: 'right:12%;top:72%' },
    { t: 'f', v: 'E|X| &lt; &infin;', s: 20, css: 'right:30%;top:38%' }
  ];

  marks.forEach(function (m) {
    if (m.t === 'svg-curve') {
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 760 520');
      svg.setAttribute('width', '760');
      svg.setAttribute('height', '520');
      svg.style.cssText = 'right:-210px;top:250px;opacity:.10';
      svg.innerHTML =
        '<g fill="none" stroke="#14161A" stroke-width="1.1">' +
        '<path d="M40 470 H730"/><path d="M70 500 V40"/>' +
        '<path d="M40 470 L30 462 M120 470 L120 474 M200 470 L200 474 M280 470 L280 474 M360 470 L360 474 M440 470 L440 474 M520 470 L520 474 M600 470 L600 474 M680 470 L680 474"/>' +
        '</g>' +
        '<path d="M70 470 C 220 470, 300 300, 420 210 S 640 140, 730 128" fill="none" stroke="#2F5BE0" stroke-width="1.8"/>' +
        '<g fill="#E4572E"><circle cx="420" cy="210" r="4"/><circle cx="730" cy="128" r="4"/></g>';
      layer.appendChild(svg);
      return;
    }
    var el = document.createElement('span');
    el.className = m.t === 'f' ? 'formula' : 'glyph';
    el.innerHTML = m.v;
    el.style.fontSize = m.s + 'px';
    el.style.cssText += ';' + m.css;
    layer.appendChild(el);
  });

  document.body.insertBefore(layer, document.body.firstChild);

  /* slow parallax */
  var items = layer.children, raf = null;
  addEventListener('scroll', function () {
    if (raf) return;
    raf = requestAnimationFrame(function () {
      var y = window.scrollY;
      for (var i = 0; i < items.length; i++) {
        var k = ((i % 3) + 1) * 0.045;
        items[i].style.transform = 'translate3d(0,' + (-y * k).toFixed(1) + 'px,0)';
      }
      raf = null;
    });
  }, { passive: true });

  /* fill mode: highlights every block that still needs writing */
  var btn = document.getElementById('fillbar');
  function toggle() {
    document.body.classList.toggle('fillmode');
    if (btn) btn.textContent = document.body.classList.contains('fillmode')
      ? 'FILL MODE ON (F)' : 'FILL MODE (F)';
  }
  if (btn) btn.addEventListener('click', toggle);
  addEventListener('keydown', function (e) {
    if (e.key === 'f' || e.key === 'F') toggle();
  });
})();
