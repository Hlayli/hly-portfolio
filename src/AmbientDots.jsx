import React, { useEffect, useRef } from 'react';

const GAP = 14;
const RADIUS = 138;
const LIMIT = 13;
const BODY = '#101014';

export default function AmbientDots() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const media = matchMedia('(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const wide = matchMedia('(min-width: 1440px)');
    const context = canvas.getContext('2d');
    if (!context) return;

    const points = new Map();
    let width = 0, height = 0, left = 0, right = 0;
    let pointer = null, frame = 0, previous = 0;

    function clear() {
      context.clearRect(0, 0, width, height);
    }

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
      pointer = null;
      points.clear();
      clear();
    }

    // The wider desktop layout has a 34 px solid margin outside .wrap;
    // the narrower desktop layout has 12 px. Keep the center untouched.
    function resize() {
      stop();
      if (!media.matches) {
        canvas.width = canvas.height = 0;
        return;
      }
      width = document.documentElement.clientWidth;
      height = window.innerHeight;
      const wrap = document.querySelector('main.wrap').getBoundingClientRect();
      const margin = wide.matches ? 34 : 12;
      left = Math.max(0, wrap.left - margin);
      right = Math.min(width, wrap.right + margin);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
    }

    function wake() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    function leave() {
      pointer = null;
      if (points.size) wake();
    }

    function move(event) {
      if (!media.matches || !width || event.pointerType === 'touch') return;
      if (event.clientX < left || event.clientX > right) {
        pointer = { x: event.clientX, y: event.clientY };
        wake();
      } else if (pointer) {
        leave();
      }
    }

    function viewportExit(event) {
      if (!event.relatedTarget) leave();
    }

    function updateTargets(scroll) {
      for (const point of points.values()) point.tx = point.ty = point.tone = 0;
      if (!pointer) return;

      const py = pointer.y + scroll;
      const x0 = Math.floor((pointer.x - RADIUS - 7) / GAP);
      const x1 = Math.ceil((pointer.x + RADIUS - 7) / GAP);
      const y0 = Math.floor((py - RADIUS - 7) / GAP);
      const y1 = Math.ceil((py + RADIUS - 7) / GAP);

      for (let ix = x0; ix <= x1; ix++) {
        const x = GAP * ix + 7;
        if (x < 0 || x > width || (x >= left && x <= right)) continue;

        for (let iy = y0; iy <= y1; iy++) {
          const y = GAP * iy + 7;
          if (y < scroll - 3 || y > scroll + height + 3) continue;

          const dx = pointer.x - x, dy = py - y;
          const distance = Math.hypot(dx, dy);
          if (distance >= RADIUS) continue;
          const strength = (1 - distance / RADIUS) ** 2;
          if (strength < .012) continue;
          const key = ix + ':' + iy;
          let point = points.get(key);
          if (!point) {
            point = { x, y, dx: 0, dy: 0, glow: 0 };
            points.set(key, point);
          }
          const shift = Math.min(distance * .72, LIMIT * strength);
          const k = distance > .1 ? shift / distance : 0;
          point.tx = dx * k;
          point.ty = dy * k;
          point.tone = strength;
        }
      }
    }

    function paint(now) {
      frame = 0;
      const dt = previous ? Math.min(now - previous, 50) : 16.7;
      previous = now;
      const mix = 1 - Math.exp(-dt / 84);
      const scroll = window.scrollY;
      updateTargets(scroll);
      let moving = false;

      function ease(value, target, epsilon) {
        if (Math.abs(value - target) <= epsilon) return target;
        moving = true;
        return value + (target - value) * mix;
      }

      for (const [key, point] of points) {
        if (point.y < scroll - 20 || point.y > scroll + height + 20) {
          points.delete(key);
          continue;
        }
        point.dx = ease(point.dx, point.tx, .04);
        point.dy = ease(point.dy, point.ty, .04);
        point.glow = ease(point.glow, point.tone, .006);
        if (!point.dx && !point.dy && !point.glow) points.delete(key);
      }

      // Only erase the original CSS dots that are actually moving.
      // Clip both the masks and the displaced dots to the side strips.
      clear();
      context.save();
      context.beginPath();
      context.rect(0, 0, left, height);
      context.rect(right, 0, width - right, height);
      context.clip();
      context.fillStyle = BODY;
      for (const point of points.values()) {
        context.fillRect(point.x - 1.7, point.y - scroll - 1.7, 3.4, 3.4);
      }
      for (const point of points.values()) {
        const { x, y, dx, dy, glow } = point;
        const radius = .82 + .3 * glow;
        const movedX = x < left
          ? Math.min(left - radius, Math.max(radius, x + dx))
          : Math.max(right + radius, Math.min(width - radius, x + dx));
        context.fillStyle = 'rgb(' + [
          Math.round(41 + 91 * glow),
          Math.round(40 + 81 * glow),
          Math.round(49 + 112 * glow)
        ].join(',') + ')';
        context.beginPath();
        context.arc(movedX, y - scroll + dy, radius, 0, Math.PI * 2);
        context.fill();
      }
      context.restore();

      // No idle animation loop: wait for the next input once all points settle.
      if (moving) wake();
      else previous = 0;
    }

    function scroll() {
      if (pointer || points.size) wake();
    }

    resize();
    media.addEventListener('change', resize);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerout', viewportExit);
    window.addEventListener('blur', leave);
    window.addEventListener('scroll', scroll, { passive: true });
    document.addEventListener('visibilitychange', stop);

    return () => {
      stop();
      media.removeEventListener('change', resize);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerout', viewportExit);
      window.removeEventListener('blur', leave);
      window.removeEventListener('scroll', scroll);
      document.removeEventListener('visibilitychange', stop);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-dots" aria-hidden="true"/>;
}
