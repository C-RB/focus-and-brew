const NS = 'http://www.w3.org/2000/svg';

function circle(c: number, r: number, className: string): SVGCircleElement {
  const element = document.createElementNS(NS, 'circle');
  for (const [name, value] of Object.entries({ cx: c, cy: c, r, class: className, pathLength: 100 })) {
    element.setAttribute(name, String(value));
  }
  return element;
}

export interface Ring {
  svg: SVGSVGElement;
  /** Fraction of time left, 0..1. */
  set(fraction: number): void;
}

export function ring(size: number, trackRadius: number, arcRadius: number): Ring {
  const c = size / 2;
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('class', 'ring-svg');
  const arc = circle(c, arcRadius, 'arc');
  svg.append(circle(c, trackRadius, 'track'), arc);
  return {
    svg,
    set(fraction) {
      // The arc starts at 12 o'clock and extends counter-clockwise.
      arc.setAttribute('transform', `translate(${c} ${c}) scale(-1 1) rotate(-90) translate(${-c} ${-c})`);
      arc.style.strokeDasharray = `${fraction * 100} 100`;
      arc.style.visibility = fraction > 0 ? 'visible' : 'hidden';
    },
  };
}
