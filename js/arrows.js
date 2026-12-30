const FLOW_ARROWS = [
  { to: 'category', x: 10.5, y: 77, label: '第一個按鈕' },
  { to: 'search',   x: 67,   y: 77, label: '點選關鍵字' },
];

(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const COLOR = '#D96B27';
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const el = (tag, attrs) => {
    const node = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    return node;
  };

  function setup(root) {
    const img = root.querySelector('[data-flow-src]');
    const svg = el('svg', { 'aria-hidden': 'true', style: 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible' });
    root.style.position = 'relative';
    root.appendChild(svg);

    const items = FLOW_ARROWS.map(a => {
      const dot = el('circle', { r: 5, fill: COLOR, stroke: '#fff', 'stroke-width': 2 });
      const line = el('path', { fill: 'none', stroke: COLOR, 'stroke-width': 2.5, 'stroke-linecap': 'round', pathLength: 1 });
      const head = el('path', { d: 'M-11,-6 L0,0 L-11,6', fill: 'none', stroke: COLOR, 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      svg.append(line, head, dot);
      const label = document.createElement('span');
      label.textContent = a.label;
      label.style.cssText = `position:absolute;transform:translate(-50%,-50%);white-space:nowrap;pointer-events:none;font-size:12px;font-weight:600;color:${COLOR};background:#FCFBF8;border:1px solid ${COLOR};border-radius:999px;padding:1px 10px`;
      root.appendChild(label);
      return { ...a, dot, line, head, label };
    });

    let shown = calm;
    const reveal = () => items.forEach((it, i) => {
      const delay = calm ? 0 : i * 0.35;
      it.line.style.transition = calm ? 'none' : `stroke-dashoffset .9s ease-in-out ${delay}s`;
      it.line.style.strokeDashoffset = shown ? 0 : 1;
      [it.head, it.label].forEach(n => {
        n.style.transition = calm ? 'none' : `opacity .25s ${delay + 0.75}s`;
        n.style.opacity = shown ? 1 : 0;
      });
    });

    const draw = () => {
      if (!img.clientWidth) return;
      const base = root.getBoundingClientRect();
      const box = node => {
        const r = node.getBoundingClientRect();
        return { left: r.left - base.left, top: r.top - base.top, width: r.width, height: r.height, right: r.right - base.left };
      };
      const src = box(img);
      const targets = items.map(it => box(root.querySelector(`[data-flow-to="${it.to}"]`)));
      const stacked = targets[1].top > targets[0].top + 10;   // 手機版：兩張卡片上下排列

      items.forEach((it, i) => {
        const t = targets[i];
        const sx = src.left + src.width * it.x / 100;
        const sy = src.top + src.height * it.y / 100;
        let d, end, angle = 90, lx, ly;

        if (stacked && i === 1) {
          // 沿右側留白往下，再轉入第二張卡片
          const gx = t.right + 16, ey = t.top + 34, top = targets[0].top - 30;
          d = `M${sx},${sy} C${sx},${top} ${gx},${sy} ${gx},${top + 30} L${gx},${ey - 20} Q${gx},${ey} ${t.right + 2},${ey}`;
          end = [t.right + 2, ey];
          angle = 180;
        } else {
          const tx = t.left + t.width / 2, ty = t.top - 3, k = (ty - sy) * 0.55;
          d = `M${sx},${sy} C${sx},${sy + k} ${tx},${ty - k} ${tx},${ty}`;
          end = [tx, ty];
        }
        it.line.setAttribute('d', d);
        it.line.style.strokeDasharray = 1;
        it.dot.setAttribute('cx', sx);
        it.dot.setAttribute('cy', sy);
        it.head.setAttribute('transform', `translate(${end[0]},${end[1]}) rotate(${angle})`);

        // 標籤放在兩區塊之間的空白處
        const probe = targets[0].top - 30;
        const length = it.line.getTotalLength();
        let point = it.line.getPointAtLength(length / 2);
        for (let n = 0; n <= 60; n++) {
          const p = it.line.getPointAtLength(length * n / 60);
          if (p.y >= probe) { point = p; break; }
        }
        lx = Math.min(Math.max(point.x, 44), base.width - 44);
        ly = point.y;
        it.label.style.left = `${lx}px`;
        it.label.style.top = `${ly}px`;
      });
    };

    reveal();
    new ResizeObserver(draw).observe(root);
    root.querySelectorAll('img').forEach(i => i.addEventListener('load', draw));
    draw();
    new IntersectionObserver(([entry], observer) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      shown = true;
      draw();
      reveal();
    }, { threshold: 0.6 }).observe(img);
  }

  const view = document.getElementById('chapter-view');
  const scan = () => view.querySelectorAll('[data-flow]:not([data-flow-ready])').forEach(root => {
    root.setAttribute('data-flow-ready', '');
    setup(root);
  });
  new MutationObserver(scan).observe(view, { childList: true, subtree: true });
  scan();
})();