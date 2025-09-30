import { j as R, d as ot } from "./index-D9u0JtRJ.js";
import * as ge from "react";
import r, { useLayoutEffect as ve, useEffect as ye, useMemo as be, useState as xe } from "react";
import { B as Ut } from "./button-6Ivrhj03.js";
import { T as Se, b as Te, D as De, a as Re, R as Ee, C as Oe, P as Ce, O as $e } from "./index-Btf8pVLP.js";
function Ae(t) {
  if (typeof document > "u") return;
  let n = document.head || document.getElementsByTagName("head")[0], e = document.createElement("style");
  e.type = "text/css", n.appendChild(e), e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
const Yt = r.createContext({
  drawerRef: {
    current: null
  },
  overlayRef: {
    current: null
  },
  onPress: () => {
  },
  onRelease: () => {
  },
  onDrag: () => {
  },
  onNestedDrag: () => {
  },
  onNestedOpenChange: () => {
  },
  onNestedRelease: () => {
  },
  openProp: void 0,
  dismissible: !1,
  isOpen: !1,
  isDragging: !1,
  keyboardIsOpen: {
    current: !1
  },
  snapPointsOffset: null,
  snapPoints: null,
  handleOnly: !1,
  modal: !1,
  shouldFade: !1,
  activeSnapPoint: null,
  onOpenChange: () => {
  },
  setActiveSnapPoint: () => {
  },
  closeDrawer: () => {
  },
  direction: "bottom",
  shouldAnimate: {
    current: !0
  },
  shouldScaleBackground: !1,
  setBackgroundColorOnScale: !0,
  noBodyStyles: !1,
  container: null,
  autoFocus: !1
}), mt = () => {
  const t = r.useContext(Yt);
  if (!t)
    throw new Error("useDrawerContext must be used within a Drawer.Root");
  return t;
};
Ae(`[data-vaul-drawer]{touch-action:none;will-change:transform;transition:transform .5s cubic-bezier(.32, .72, 0, 1);animation-duration:.5s;animation-timing-function:cubic-bezier(0.32,0.72,0,1)}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=bottom][data-state=open]{animation-name:slideFromBottom}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=bottom][data-state=closed]{animation-name:slideToBottom}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=top][data-state=open]{animation-name:slideFromTop}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=top][data-state=closed]{animation-name:slideToTop}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=left][data-state=open]{animation-name:slideFromLeft}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=left][data-state=closed]{animation-name:slideToLeft}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=right][data-state=open]{animation-name:slideFromRight}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=right][data-state=closed]{animation-name:slideToRight}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=bottom]{transform:translate3d(0,var(--initial-transform,100%),0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=top]{transform:translate3d(0,calc(var(--initial-transform,100%) * -1),0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=left]{transform:translate3d(calc(var(--initial-transform,100%) * -1),0,0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=right]{transform:translate3d(var(--initial-transform,100%),0,0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=top]{transform:translate3d(0,var(--snap-point-height,0),0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=bottom]{transform:translate3d(0,var(--snap-point-height,0),0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=left]{transform:translate3d(var(--snap-point-height,0),0,0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=right]{transform:translate3d(var(--snap-point-height,0),0,0)}[data-vaul-overlay][data-vaul-snap-points=false]{animation-duration:.5s;animation-timing-function:cubic-bezier(0.32,0.72,0,1)}[data-vaul-overlay][data-vaul-snap-points=false][data-state=open]{animation-name:fadeIn}[data-vaul-overlay][data-state=closed]{animation-name:fadeOut}[data-vaul-animate=false]{animation:none!important}[data-vaul-overlay][data-vaul-snap-points=true]{opacity:0;transition:opacity .5s cubic-bezier(.32, .72, 0, 1)}[data-vaul-overlay][data-vaul-snap-points=true]{opacity:1}[data-vaul-drawer]:not([data-vaul-custom-container=true])::after{content:'';position:absolute;background:inherit;background-color:inherit}[data-vaul-drawer][data-vaul-drawer-direction=top]::after{top:initial;bottom:100%;left:0;right:0;height:200%}[data-vaul-drawer][data-vaul-drawer-direction=bottom]::after{top:100%;bottom:initial;left:0;right:0;height:200%}[data-vaul-drawer][data-vaul-drawer-direction=left]::after{left:initial;right:100%;top:0;bottom:0;width:200%}[data-vaul-drawer][data-vaul-drawer-direction=right]::after{left:100%;right:initial;top:0;bottom:0;width:200%}[data-vaul-overlay][data-vaul-snap-points=true]:not([data-vaul-snap-points-overlay=true]):not(
[data-state=closed]
){opacity:0}[data-vaul-overlay][data-vaul-snap-points-overlay=true]{opacity:1}[data-vaul-handle]{display:block;position:relative;opacity:.7;background:#e2e2e4;margin-left:auto;margin-right:auto;height:5px;width:32px;border-radius:1rem;touch-action:pan-y}[data-vaul-handle]:active,[data-vaul-handle]:hover{opacity:1}[data-vaul-handle-hitarea]{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:max(100%,2.75rem);height:max(100%,2.75rem);touch-action:inherit}@media (hover:hover) and (pointer:fine){[data-vaul-drawer]{user-select:none}}@media (pointer:fine){[data-vaul-handle-hitarea]:{width:100%;height:100%}}@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes fadeOut{to{opacity:0}}@keyframes slideFromBottom{from{transform:translate3d(0,var(--initial-transform,100%),0)}to{transform:translate3d(0,0,0)}}@keyframes slideToBottom{to{transform:translate3d(0,var(--initial-transform,100%),0)}}@keyframes slideFromTop{from{transform:translate3d(0,calc(var(--initial-transform,100%) * -1),0)}to{transform:translate3d(0,0,0)}}@keyframes slideToTop{to{transform:translate3d(0,calc(var(--initial-transform,100%) * -1),0)}}@keyframes slideFromLeft{from{transform:translate3d(calc(var(--initial-transform,100%) * -1),0,0)}to{transform:translate3d(0,0,0)}}@keyframes slideToLeft{to{transform:translate3d(calc(var(--initial-transform,100%) * -1),0,0)}}@keyframes slideFromRight{from{transform:translate3d(var(--initial-transform,100%),0,0)}to{transform:translate3d(0,0,0)}}@keyframes slideToRight{to{transform:translate3d(var(--initial-transform,100%),0,0)}}`);
function Me() {
  const t = navigator.userAgent;
  return typeof window < "u" && (/Firefox/.test(t) && /Mobile/.test(t) || // Android Firefox
  /FxiOS/.test(t));
}
function Pe() {
  return At(/^Mac/);
}
function Ie() {
  return At(/^iPhone/);
}
function Ft() {
  return /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
}
function Ne() {
  return At(/^iPad/) || // iPadOS 13 lies and says it's a Mac, but we can distinguish by detecting touch support.
  Pe() && navigator.maxTouchPoints > 1;
}
function qt() {
  return Ie() || Ne();
}
function At(t) {
  return typeof window < "u" && window.navigator != null ? t.test(window.navigator.platform) : void 0;
}
const _e = 24, He = typeof window < "u" ? ve : ye;
function Wt(...t) {
  return (...n) => {
    for (let e of t)
      typeof e == "function" && e(...n);
  };
}
const Dt = typeof document < "u" && window.visualViewport;
function zt(t) {
  let n = window.getComputedStyle(t);
  return /(auto|scroll)/.test(n.overflow + n.overflowX + n.overflowY);
}
function Xt(t) {
  for (zt(t) && (t = t.parentElement); t && !zt(t); )
    t = t.parentElement;
  return t || document.scrollingElement || document.documentElement;
}
const je = /* @__PURE__ */ new Set([
  "checkbox",
  "radio",
  "range",
  "color",
  "file",
  "image",
  "button",
  "submit",
  "reset"
]);
let gt = 0, Rt;
function ke(t = {}) {
  let { isDisabled: n } = t;
  He(() => {
    if (!n)
      return gt++, gt === 1 && qt() && (Rt = Le()), () => {
        gt--, gt === 0 && Rt?.();
      };
  }, [
    n
  ]);
}
function Le() {
  let t, n = 0, e = (c) => {
    t = Xt(c.target), !(t === document.documentElement && t === document.body) && (n = c.changedTouches[0].pageY);
  }, o = (c) => {
    if (!t || t === document.documentElement || t === document.body) {
      c.preventDefault();
      return;
    }
    let m = c.changedTouches[0].pageY, _ = t.scrollTop, L = t.scrollHeight - t.clientHeight;
    L !== 0 && ((_ <= 0 && m > n || _ >= L && m < n) && c.preventDefault(), n = m);
  }, i = (c) => {
    let m = c.target;
    Ct(m) && m !== document.activeElement && (c.preventDefault(), m.style.transform = "translateY(-2000px)", m.focus(), requestAnimationFrame(() => {
      m.style.transform = "";
    }));
  }, a = (c) => {
    let m = c.target;
    Ct(m) && (m.style.transform = "translateY(-2000px)", requestAnimationFrame(() => {
      m.style.transform = "", Dt && (Dt.height < window.innerHeight ? requestAnimationFrame(() => {
        Vt(m);
      }) : Dt.addEventListener("resize", () => Vt(m), {
        once: !0
      }));
    }));
  }, g = () => {
    window.scrollTo(0, 0);
  }, p = window.pageXOffset, S = window.pageYOffset, T = Wt(Be(document.documentElement, "paddingRight", `${window.innerWidth - document.documentElement.clientWidth}px`));
  window.scrollTo(0, 0);
  let h = Wt(dt(document, "touchstart", e, {
    passive: !1,
    capture: !0
  }), dt(document, "touchmove", o, {
    passive: !1,
    capture: !0
  }), dt(document, "touchend", i, {
    passive: !1,
    capture: !0
  }), dt(document, "focus", a, !0), dt(window, "scroll", g));
  return () => {
    T(), h(), window.scrollTo(p, S);
  };
}
function Be(t, n, e) {
  let o = t.style[n];
  return t.style[n] = e, () => {
    t.style[n] = o;
  };
}
function dt(t, n, e, o) {
  return t.addEventListener(n, e, o), () => {
    t.removeEventListener(n, e, o);
  };
}
function Vt(t) {
  let n = document.scrollingElement || document.documentElement;
  for (; t && t !== n; ) {
    let e = Xt(t);
    if (e !== document.documentElement && e !== document.body && e !== t) {
      let o = e.getBoundingClientRect().top, i = t.getBoundingClientRect().top, a = t.getBoundingClientRect().bottom;
      const g = e.getBoundingClientRect().bottom + _e;
      a > g && (e.scrollTop += i - o);
    }
    t = e.parentElement;
  }
}
function Ct(t) {
  return t instanceof HTMLInputElement && !je.has(t.type) || t instanceof HTMLTextAreaElement || t instanceof HTMLElement && t.isContentEditable;
}
function Ue(t, n) {
  typeof t == "function" ? t(n) : t != null && (t.current = n);
}
function Fe(...t) {
  return (n) => t.forEach((e) => Ue(e, n));
}
function Kt(...t) {
  return ge.useCallback(Fe(...t), t);
}
const Gt = /* @__PURE__ */ new WeakMap();
function A(t, n, e = !1) {
  if (!t || !(t instanceof HTMLElement)) return;
  let o = {};
  Object.entries(n).forEach(([i, a]) => {
    if (i.startsWith("--")) {
      t.style.setProperty(i, a);
      return;
    }
    o[i] = t.style[i], t.style[i] = a;
  }), !e && Gt.set(t, o);
}
function We(t, n) {
  if (!t || !(t instanceof HTMLElement)) return;
  let e = Gt.get(t);
  e && (t.style[n] = e[n]);
}
const $ = (t) => {
  switch (t) {
    case "top":
    case "bottom":
      return !0;
    case "left":
    case "right":
      return !1;
    default:
      return t;
  }
};
function vt(t, n) {
  if (!t)
    return null;
  const e = window.getComputedStyle(t), o = (
    // @ts-ignore
    e.transform || e.webkitTransform || e.mozTransform
  );
  let i = o.match(/^matrix3d\((.+)\)$/);
  return i ? parseFloat(i[1].split(", ")[$(n) ? 13 : 12]) : (i = o.match(/^matrix\((.+)\)$/), i ? parseFloat(i[1].split(", ")[$(n) ? 5 : 4]) : null);
}
function ze(t) {
  return 8 * (Math.log(t + 1) - 2);
}
function Et(t, n) {
  if (!t) return () => {
  };
  const e = t.style.cssText;
  return Object.assign(t.style, n), () => {
    t.style.cssText = e;
  };
}
function Ve(...t) {
  return (...n) => {
    for (const e of t)
      typeof e == "function" && e(...n);
  };
}
const O = {
  DURATION: 0.5,
  EASE: [
    0.32,
    0.72,
    0,
    1
  ]
}, Jt = 0.4, Ye = 0.25, qe = 100, Qt = 8, et = 16, $t = 26, Ot = "vaul-dragging";
function Zt(t) {
  const n = r.useRef(t);
  return r.useEffect(() => {
    n.current = t;
  }), r.useMemo(() => (...e) => n.current == null ? void 0 : n.current.call(n, ...e), []);
}
function Xe({ defaultProp: t, onChange: n }) {
  const e = r.useState(t), [o] = e, i = r.useRef(o), a = Zt(n);
  return r.useEffect(() => {
    i.current !== o && (a(o), i.current = o);
  }, [
    o,
    i,
    a
  ]), e;
}
function te({ prop: t, defaultProp: n, onChange: e = () => {
} }) {
  const [o, i] = Xe({
    defaultProp: n,
    onChange: e
  }), a = t !== void 0, g = a ? t : o, p = Zt(e), S = r.useCallback((T) => {
    if (a) {
      const c = typeof T == "function" ? T(t) : T;
      c !== t && p(c);
    } else
      i(T);
  }, [
    a,
    t,
    i,
    p
  ]);
  return [
    g,
    S
  ];
}
function Ke({ activeSnapPointProp: t, setActiveSnapPointProp: n, snapPoints: e, drawerRef: o, overlayRef: i, fadeFromIndex: a, onSnapPointChange: g, direction: p = "bottom", container: S, snapToSequentialPoint: T }) {
  const [h, c] = te({
    prop: t,
    defaultProp: e?.[0],
    onChange: n
  }), [m, _] = r.useState(typeof window < "u" ? {
    innerWidth: window.innerWidth,
    innerHeight: window.innerHeight
  } : void 0);
  r.useEffect(() => {
    function u() {
      _({
        innerWidth: window.innerWidth,
        innerHeight: window.innerHeight
      });
    }
    return window.addEventListener("resize", u), () => window.removeEventListener("resize", u);
  }, []);
  const L = r.useMemo(() => h === e?.[e.length - 1] || null, [
    e,
    h
  ]), E = r.useMemo(() => {
    var u;
    return (u = e?.findIndex((b) => b === h)) != null ? u : null;
  }, [
    e,
    h
  ]), U = e && e.length > 0 && (a || a === 0) && !Number.isNaN(a) && e[a] === h || !e, w = r.useMemo(() => {
    const u = S ? {
      width: S.getBoundingClientRect().width,
      height: S.getBoundingClientRect().height
    } : typeof window < "u" ? {
      width: window.innerWidth,
      height: window.innerHeight
    } : {
      width: 0,
      height: 0
    };
    var b;
    return (b = e?.map((y) => {
      const H = typeof y == "string";
      let I = 0;
      if (H && (I = parseInt(y, 10)), $(p)) {
        const s = H ? I : m ? y * u.height : 0;
        return m ? p === "bottom" ? u.height - s : -u.height + s : s;
      }
      const W = H ? I : m ? y * u.width : 0;
      return m ? p === "right" ? u.width - W : -u.width + W : W;
    })) != null ? b : [];
  }, [
    e,
    m,
    S
  ]), P = r.useMemo(() => E !== null ? w?.[E] : null, [
    w,
    E
  ]), M = r.useCallback((u) => {
    var b;
    const y = (b = w?.findIndex((H) => H === u)) != null ? b : null;
    g(y), A(o.current, {
      transition: `transform ${O.DURATION}s cubic-bezier(${O.EASE.join(",")})`,
      transform: $(p) ? `translate3d(0, ${u}px, 0)` : `translate3d(${u}px, 0, 0)`
    }), w && y !== w.length - 1 && a !== void 0 && y !== a && y < a ? A(i.current, {
      transition: `opacity ${O.DURATION}s cubic-bezier(${O.EASE.join(",")})`,
      opacity: "0"
    }) : A(i.current, {
      transition: `opacity ${O.DURATION}s cubic-bezier(${O.EASE.join(",")})`,
      opacity: "1"
    }), c(e?.[Math.max(y, 0)]);
  }, [
    o.current,
    e,
    w,
    a,
    i,
    c
  ]);
  r.useEffect(() => {
    if (h || t) {
      var u;
      const b = (u = e?.findIndex((y) => y === t || y === h)) != null ? u : -1;
      w && b !== -1 && typeof w[b] == "number" && M(w[b]);
    }
  }, [
    h,
    t,
    e,
    w,
    M
  ]);
  function d({ draggedDistance: u, closeDrawer: b, velocity: y, dismissible: H }) {
    if (a === void 0) return;
    const I = p === "bottom" || p === "right" ? (P ?? 0) - u : (P ?? 0) + u, W = E === a - 1, s = E === 0, F = u > 0;
    if (W && A(i.current, {
      transition: `opacity ${O.DURATION}s cubic-bezier(${O.EASE.join(",")})`
    }), !T && y > 2 && !F) {
      H ? b() : M(w[0]);
      return;
    }
    if (!T && y > 2 && F && w && e) {
      M(w[e.length - 1]);
      return;
    }
    const j = w?.reduce((N, X) => typeof N != "number" || typeof X != "number" ? N : Math.abs(X - I) < Math.abs(N - I) ? X : N), z = $(p) ? window.innerHeight : window.innerWidth;
    if (y > Jt && Math.abs(u) < z * 0.4) {
      const N = F ? 1 : -1;
      if (N > 0 && L && e) {
        M(w[e.length - 1]);
        return;
      }
      if (s && N < 0 && H && b(), E === null) return;
      M(w[E + N]);
      return;
    }
    M(j);
  }
  function Y({ draggedDistance: u }) {
    if (P === null) return;
    const b = p === "bottom" || p === "right" ? P - u : P + u;
    (p === "bottom" || p === "right") && b < w[w.length - 1] || (p === "top" || p === "left") && b > w[w.length - 1] || A(o.current, {
      transform: $(p) ? `translate3d(0, ${b}px, 0)` : `translate3d(${b}px, 0, 0)`
    });
  }
  function Z(u, b) {
    if (!e || typeof E != "number" || !w || a === void 0) return null;
    const y = E === a - 1;
    if (E >= a && b)
      return 0;
    if (y && !b) return 1;
    if (!U && !y) return null;
    const I = y ? E + 1 : E - 1, W = y ? w[I] - w[I - 1] : w[I + 1] - w[I], s = u / Math.abs(W);
    return y ? 1 - s : s;
  }
  return {
    isLastSnapPoint: L,
    activeSnapPoint: h,
    shouldFade: U,
    getPercentageDragged: Z,
    setActiveSnapPoint: c,
    activeSnapPointIndex: E,
    onRelease: d,
    onDrag: Y,
    snapPointsOffset: w
  };
}
const Ge = () => () => {
};
function Je() {
  const { direction: t, isOpen: n, shouldScaleBackground: e, setBackgroundColorOnScale: o, noBodyStyles: i } = mt(), a = r.useRef(null), g = be(() => document.body.style.backgroundColor, []);
  function p() {
    return (window.innerWidth - $t) / window.innerWidth;
  }
  r.useEffect(() => {
    if (n && e) {
      a.current && clearTimeout(a.current);
      const S = document.querySelector("[data-vaul-drawer-wrapper]") || document.querySelector("[vaul-drawer-wrapper]");
      if (!S) return;
      Ve(o && !i ? Et(document.body, {
        background: "black"
      }) : Ge, Et(S, {
        transformOrigin: $(t) ? "top" : "left",
        transitionProperty: "transform, border-radius",
        transitionDuration: `${O.DURATION}s`,
        transitionTimingFunction: `cubic-bezier(${O.EASE.join(",")})`
      }));
      const T = Et(S, {
        borderRadius: `${Qt}px`,
        overflow: "hidden",
        ...$(t) ? {
          transform: `scale(${p()}) translate3d(0, calc(env(safe-area-inset-top) + 14px), 0)`
        } : {
          transform: `scale(${p()}) translate3d(calc(env(safe-area-inset-top) + 14px), 0, 0)`
        }
      });
      return () => {
        T(), a.current = window.setTimeout(() => {
          g ? document.body.style.background = g : document.body.style.removeProperty("background");
        }, O.DURATION * 1e3);
      };
    }
  }, [
    n,
    e,
    g
  ]);
}
let ft = null;
function Qe({ isOpen: t, modal: n, nested: e, hasBeenOpened: o, preventScrollRestoration: i, noBodyStyles: a }) {
  const [g, p] = r.useState(() => typeof window < "u" ? window.location.href : ""), S = r.useRef(0), T = r.useCallback(() => {
    if (Ft() && ft === null && t && !a) {
      ft = {
        position: document.body.style.position,
        top: document.body.style.top,
        left: document.body.style.left,
        height: document.body.style.height,
        right: "unset"
      };
      const { scrollX: c, innerHeight: m } = window;
      document.body.style.setProperty("position", "fixed", "important"), Object.assign(document.body.style, {
        top: `${-S.current}px`,
        left: `${-c}px`,
        right: "0px",
        height: "auto"
      }), window.setTimeout(() => window.requestAnimationFrame(() => {
        const _ = m - window.innerHeight;
        _ && S.current >= m && (document.body.style.top = `${-(S.current + _)}px`);
      }), 300);
    }
  }, [
    t
  ]), h = r.useCallback(() => {
    if (Ft() && ft !== null && !a) {
      const c = -parseInt(document.body.style.top, 10), m = -parseInt(document.body.style.left, 10);
      Object.assign(document.body.style, ft), window.requestAnimationFrame(() => {
        if (i && g !== window.location.href) {
          p(window.location.href);
          return;
        }
        window.scrollTo(m, c);
      }), ft = null;
    }
  }, [
    g
  ]);
  return r.useEffect(() => {
    function c() {
      S.current = window.scrollY;
    }
    return c(), window.addEventListener("scroll", c), () => {
      window.removeEventListener("scroll", c);
    };
  }, []), r.useEffect(() => {
    if (n)
      return () => {
        typeof document > "u" || document.querySelector("[data-vaul-drawer]") || h();
      };
  }, [
    n,
    h
  ]), r.useEffect(() => {
    e || !o || (t ? (!window.matchMedia("(display-mode: standalone)").matches && T(), n || window.setTimeout(() => {
      h();
    }, 500)) : h());
  }, [
    t,
    o,
    g,
    n,
    e,
    T,
    h
  ]), {
    restorePositionSetting: h
  };
}
function Ze({ open: t, onOpenChange: n, children: e, onDrag: o, onRelease: i, snapPoints: a, shouldScaleBackground: g = !1, setBackgroundColorOnScale: p = !0, closeThreshold: S = Ye, scrollLockTimeout: T = qe, dismissible: h = !0, handleOnly: c = !1, fadeFromIndex: m = a && a.length - 1, activeSnapPoint: _, setActiveSnapPoint: L, fixed: E, modal: U = !0, onClose: w, nested: P, noBodyStyles: M = !1, direction: d = "bottom", defaultOpen: Y = !1, disablePreventScroll: Z = !0, snapToSequentialPoint: u = !1, preventScrollRestoration: b = !1, repositionInputs: y = !0, onAnimationEnd: H, container: I, autoFocus: W = !1 }) {
  var s, F;
  const [j = !1, z] = te({
    defaultProp: Y,
    prop: t,
    onChange: (l) => {
      n?.(l), !l && !P && ue(), setTimeout(() => {
        H?.(l);
      }, O.DURATION * 1e3), l && !U && typeof window < "u" && window.requestAnimationFrame(() => {
        document.body.style.pointerEvents = "auto";
      }), l || (document.body.style.pointerEvents = "auto");
    }
  }), [N, X] = r.useState(!1), [K, it] = r.useState(!1), [re, Mt] = r.useState(!1), nt = r.useRef(null), wt = r.useRef(null), yt = r.useRef(null), bt = r.useRef(null), lt = r.useRef(null), st = r.useRef(!1), xt = r.useRef(null), St = r.useRef(0), rt = r.useRef(!1), Pt = r.useRef(!Y), It = r.useRef(0), f = r.useRef(null), Nt = r.useRef(((s = f.current) == null ? void 0 : s.getBoundingClientRect().height) || 0), _t = r.useRef(((F = f.current) == null ? void 0 : F.getBoundingClientRect().width) || 0), Tt = r.useRef(0), ae = r.useCallback((l) => {
    a && l === ut.length - 1 && (wt.current = /* @__PURE__ */ new Date());
  }, []), { activeSnapPoint: oe, activeSnapPointIndex: at, setActiveSnapPoint: Ht, onRelease: ie, snapPointsOffset: ut, onDrag: le, shouldFade: jt, getPercentageDragged: se } = Ke({
    snapPoints: a,
    activeSnapPointProp: _,
    setActiveSnapPointProp: L,
    drawerRef: f,
    fadeFromIndex: m,
    overlayRef: nt,
    onSnapPointChange: ae,
    direction: d,
    container: I,
    snapToSequentialPoint: u
  });
  ke({
    isDisabled: !j || K || !U || re || !N || !y || !Z
  });
  const { restorePositionSetting: ue } = Qe({
    isOpen: j,
    modal: U,
    nested: P ?? !1,
    hasBeenOpened: N,
    preventScrollRestoration: b,
    noBodyStyles: M
  });
  function pt() {
    return (window.innerWidth - $t) / window.innerWidth;
  }
  function ce(l) {
    var x, D;
    !h && !a || f.current && !f.current.contains(l.target) || (Nt.current = ((x = f.current) == null ? void 0 : x.getBoundingClientRect().height) || 0, _t.current = ((D = f.current) == null ? void 0 : D.getBoundingClientRect().width) || 0, it(!0), yt.current = /* @__PURE__ */ new Date(), qt() && window.addEventListener("touchend", () => st.current = !1, {
      once: !0
    }), l.target.setPointerCapture(l.pointerId), St.current = $(d) ? l.pageY : l.pageX);
  }
  function kt(l, x) {
    var D;
    let v = l;
    const C = (D = window.getSelection()) == null ? void 0 : D.toString(), B = f.current ? vt(f.current, d) : null, k = /* @__PURE__ */ new Date();
    if (v.tagName === "SELECT" || v.hasAttribute("data-vaul-no-drag") || v.closest("[data-vaul-no-drag]"))
      return !1;
    if (d === "right" || d === "left")
      return !0;
    if (wt.current && k.getTime() - wt.current.getTime() < 500)
      return !1;
    if (B !== null && (d === "bottom" ? B > 0 : B < 0))
      return !0;
    if (C && C.length > 0)
      return !1;
    if (lt.current && k.getTime() - lt.current.getTime() < T && B === 0 || x)
      return lt.current = k, !1;
    for (; v; ) {
      if (v.scrollHeight > v.clientHeight) {
        if (v.scrollTop !== 0)
          return lt.current = /* @__PURE__ */ new Date(), !1;
        if (v.getAttribute("role") === "dialog")
          return !0;
      }
      v = v.parentNode;
    }
    return !0;
  }
  function de(l) {
    if (f.current && K) {
      const x = d === "bottom" || d === "right" ? 1 : -1, D = (St.current - ($(d) ? l.pageY : l.pageX)) * x, v = D > 0, C = a && !h && !v;
      if (C && at === 0) return;
      const B = Math.abs(D), k = document.querySelector("[data-vaul-drawer-wrapper]"), G = d === "bottom" || d === "top" ? Nt.current : _t.current;
      let V = B / G;
      const tt = se(B, v);
      if (tt !== null && (V = tt), C && V >= 1 || !st.current && !kt(l.target, v)) return;
      if (f.current.classList.add(Ot), st.current = !0, A(f.current, {
        transition: "none"
      }), A(nt.current, {
        transition: "none"
      }), a && le({
        draggedDistance: D
      }), v && !a) {
        const q = ze(D), ht = Math.min(q * -1, 0) * x;
        A(f.current, {
          transform: $(d) ? `translate3d(0, ${ht}px, 0)` : `translate3d(${ht}px, 0, 0)`
        });
        return;
      }
      const J = 1 - V;
      if ((jt || m && at === m - 1) && (o?.(l, V), A(nt.current, {
        opacity: `${J}`,
        transition: "none"
      }, !0)), k && nt.current && g) {
        const q = Math.min(pt() + V * (1 - pt()), 1), ht = 8 - V * 8, Bt = Math.max(0, 14 - V * 14);
        A(k, {
          borderRadius: `${ht}px`,
          transform: $(d) ? `scale(${q}) translate3d(0, ${Bt}px, 0)` : `scale(${q}) translate3d(${Bt}px, 0, 0)`,
          transition: "none"
        }, !0);
      }
      if (!a) {
        const q = B * x;
        A(f.current, {
          transform: $(d) ? `translate3d(0, ${q}px, 0)` : `translate3d(${q}px, 0, 0)`
        });
      }
    }
  }
  r.useEffect(() => {
    window.requestAnimationFrame(() => {
      Pt.current = !0;
    });
  }, []), r.useEffect(() => {
    var l;
    function x() {
      if (!f.current || !y) return;
      const D = document.activeElement;
      if (Ct(D) || rt.current) {
        var v;
        const C = ((v = window.visualViewport) == null ? void 0 : v.height) || 0, B = window.innerHeight;
        let k = B - C;
        const G = f.current.getBoundingClientRect().height || 0, V = G > B * 0.8;
        Tt.current || (Tt.current = G);
        const tt = f.current.getBoundingClientRect().top;
        if (Math.abs(It.current - k) > 60 && (rt.current = !rt.current), a && a.length > 0 && ut && at) {
          const J = ut[at] || 0;
          k += J;
        }
        if (It.current = k, G > C || rt.current) {
          const J = f.current.getBoundingClientRect().height;
          let q = J;
          J > C && (q = C - (V ? tt : $t)), E ? f.current.style.height = `${J - Math.max(k, 0)}px` : f.current.style.height = `${Math.max(q, C - tt)}px`;
        } else Me() || (f.current.style.height = `${Tt.current}px`);
        a && a.length > 0 && !rt.current ? f.current.style.bottom = "0px" : f.current.style.bottom = `${Math.max(k, 0)}px`;
      }
    }
    return (l = window.visualViewport) == null || l.addEventListener("resize", x), () => {
      var D;
      return (D = window.visualViewport) == null ? void 0 : D.removeEventListener("resize", x);
    };
  }, [
    at,
    a,
    ut
  ]);
  function ct(l) {
    fe(), w?.(), l || z(!1), setTimeout(() => {
      a && Ht(a[0]);
    }, O.DURATION * 1e3);
  }
  function Lt() {
    if (!f.current) return;
    const l = document.querySelector("[data-vaul-drawer-wrapper]"), x = vt(f.current, d);
    A(f.current, {
      transform: "translate3d(0, 0, 0)",
      transition: `transform ${O.DURATION}s cubic-bezier(${O.EASE.join(",")})`
    }), A(nt.current, {
      transition: `opacity ${O.DURATION}s cubic-bezier(${O.EASE.join(",")})`,
      opacity: "1"
    }), g && x && x > 0 && j && A(l, {
      borderRadius: `${Qt}px`,
      overflow: "hidden",
      ...$(d) ? {
        transform: `scale(${pt()}) translate3d(0, calc(env(safe-area-inset-top) + 14px), 0)`,
        transformOrigin: "top"
      } : {
        transform: `scale(${pt()}) translate3d(calc(env(safe-area-inset-top) + 14px), 0, 0)`,
        transformOrigin: "left"
      },
      transitionProperty: "transform, border-radius",
      transitionDuration: `${O.DURATION}s`,
      transitionTimingFunction: `cubic-bezier(${O.EASE.join(",")})`
    }, !0);
  }
  function fe() {
    !K || !f.current || (f.current.classList.remove(Ot), st.current = !1, it(!1), bt.current = /* @__PURE__ */ new Date());
  }
  function me(l) {
    if (!K || !f.current) return;
    f.current.classList.remove(Ot), st.current = !1, it(!1), bt.current = /* @__PURE__ */ new Date();
    const x = vt(f.current, d);
    if (!l || !kt(l.target, !1) || !x || Number.isNaN(x) || yt.current === null) return;
    const D = bt.current.getTime() - yt.current.getTime(), v = St.current - ($(d) ? l.pageY : l.pageX), C = Math.abs(v) / D;
    if (C > 0.05 && (Mt(!0), setTimeout(() => {
      Mt(!1);
    }, 200)), a) {
      ie({
        draggedDistance: v * (d === "bottom" || d === "right" ? 1 : -1),
        closeDrawer: ct,
        velocity: C,
        dismissible: h
      }), i?.(l, !0);
      return;
    }
    if (d === "bottom" || d === "right" ? v > 0 : v < 0) {
      Lt(), i?.(l, !0);
      return;
    }
    if (C > Jt) {
      ct(), i?.(l, !1);
      return;
    }
    var B;
    const k = Math.min((B = f.current.getBoundingClientRect().height) != null ? B : 0, window.innerHeight);
    var G;
    const V = Math.min((G = f.current.getBoundingClientRect().width) != null ? G : 0, window.innerWidth), tt = d === "left" || d === "right";
    if (Math.abs(x) >= (tt ? V : k) * S) {
      ct(), i?.(l, !1);
      return;
    }
    i?.(l, !0), Lt();
  }
  r.useEffect(() => (j && (A(document.documentElement, {
    scrollBehavior: "auto"
  }), wt.current = /* @__PURE__ */ new Date()), () => {
    We(document.documentElement, "scrollBehavior");
  }), [
    j
  ]);
  function we(l) {
    const x = l ? (window.innerWidth - et) / window.innerWidth : 1, D = l ? -et : 0;
    xt.current && window.clearTimeout(xt.current), A(f.current, {
      transition: `transform ${O.DURATION}s cubic-bezier(${O.EASE.join(",")})`,
      transform: $(d) ? `scale(${x}) translate3d(0, ${D}px, 0)` : `scale(${x}) translate3d(${D}px, 0, 0)`
    }), !l && f.current && (xt.current = setTimeout(() => {
      const v = vt(f.current, d);
      A(f.current, {
        transition: "none",
        transform: $(d) ? `translate3d(0, ${v}px, 0)` : `translate3d(${v}px, 0, 0)`
      });
    }, 500));
  }
  function pe(l, x) {
    if (x < 0) return;
    const D = (window.innerWidth - et) / window.innerWidth, v = D + x * (1 - D), C = -et + x * et;
    A(f.current, {
      transform: $(d) ? `scale(${v}) translate3d(0, ${C}px, 0)` : `scale(${v}) translate3d(${C}px, 0, 0)`,
      transition: "none"
    });
  }
  function he(l, x) {
    const D = $(d) ? window.innerHeight : window.innerWidth, v = x ? (D - et) / D : 1, C = x ? -et : 0;
    x && A(f.current, {
      transition: `transform ${O.DURATION}s cubic-bezier(${O.EASE.join(",")})`,
      transform: $(d) ? `scale(${v}) translate3d(0, ${C}px, 0)` : `scale(${v}) translate3d(${C}px, 0, 0)`
    });
  }
  return r.useEffect(() => {
    U || window.requestAnimationFrame(() => {
      document.body.style.pointerEvents = "auto";
    });
  }, [
    U
  ]), /* @__PURE__ */ r.createElement(Ee, {
    defaultOpen: Y,
    onOpenChange: (l) => {
      !h && !l || (l ? X(!0) : ct(!0), z(l));
    },
    open: j
  }, /* @__PURE__ */ r.createElement(Yt.Provider, {
    value: {
      activeSnapPoint: oe,
      snapPoints: a,
      setActiveSnapPoint: Ht,
      drawerRef: f,
      overlayRef: nt,
      onOpenChange: n,
      onPress: ce,
      onRelease: me,
      onDrag: de,
      dismissible: h,
      shouldAnimate: Pt,
      handleOnly: c,
      isOpen: j,
      isDragging: K,
      shouldFade: jt,
      closeDrawer: ct,
      onNestedDrag: pe,
      onNestedOpenChange: we,
      onNestedRelease: he,
      keyboardIsOpen: rt,
      modal: U,
      snapPointsOffset: ut,
      activeSnapPointIndex: at,
      direction: d,
      shouldScaleBackground: g,
      setBackgroundColorOnScale: p,
      noBodyStyles: M,
      container: I,
      autoFocus: W
    }
  }, e));
}
const ee = /* @__PURE__ */ r.forwardRef(function({ ...t }, n) {
  const { overlayRef: e, snapPoints: o, onRelease: i, shouldFade: a, isOpen: g, modal: p, shouldAnimate: S } = mt(), T = Kt(n, e), h = o && o.length > 0;
  if (!p)
    return null;
  const c = r.useCallback((m) => i(m), [
    i
  ]);
  return /* @__PURE__ */ r.createElement($e, {
    onMouseUp: c,
    ref: T,
    "data-vaul-overlay": "",
    "data-vaul-snap-points": g && h ? "true" : "false",
    "data-vaul-snap-points-overlay": g && a ? "true" : "false",
    "data-vaul-animate": S?.current ? "true" : "false",
    ...t
  });
});
ee.displayName = "Drawer.Overlay";
const ne = /* @__PURE__ */ r.forwardRef(function({ onPointerDownOutside: t, style: n, onOpenAutoFocus: e, ...o }, i) {
  const { drawerRef: a, onPress: g, onRelease: p, onDrag: S, keyboardIsOpen: T, snapPointsOffset: h, activeSnapPointIndex: c, modal: m, isOpen: _, direction: L, snapPoints: E, container: U, handleOnly: w, shouldAnimate: P, autoFocus: M } = mt(), [d, Y] = r.useState(!1), Z = Kt(i, a), u = r.useRef(null), b = r.useRef(null), y = r.useRef(!1), H = E && E.length > 0;
  Je();
  const I = (s, F, j = 0) => {
    if (y.current) return !0;
    const z = Math.abs(s.y), N = Math.abs(s.x), X = N > z, K = [
      "bottom",
      "right"
    ].includes(F) ? 1 : -1;
    if (F === "left" || F === "right") {
      if (!(s.x * K < 0) && N >= 0 && N <= j)
        return X;
    } else if (!(s.y * K < 0) && z >= 0 && z <= j)
      return !X;
    return y.current = !0, !0;
  };
  r.useEffect(() => {
    H && window.requestAnimationFrame(() => {
      Y(!0);
    });
  }, []);
  function W(s) {
    u.current = null, y.current = !1, p(s);
  }
  return /* @__PURE__ */ r.createElement(Oe, {
    "data-vaul-drawer-direction": L,
    "data-vaul-drawer": "",
    "data-vaul-delayed-snap-points": d ? "true" : "false",
    "data-vaul-snap-points": _ && H ? "true" : "false",
    "data-vaul-custom-container": U ? "true" : "false",
    "data-vaul-animate": P?.current ? "true" : "false",
    ...o,
    ref: Z,
    style: h && h.length > 0 ? {
      "--snap-point-height": `${h[c ?? 0]}px`,
      ...n
    } : n,
    onPointerDown: (s) => {
      w || (o.onPointerDown == null || o.onPointerDown.call(o, s), u.current = {
        x: s.pageX,
        y: s.pageY
      }, g(s));
    },
    onOpenAutoFocus: (s) => {
      e?.(s), M || s.preventDefault();
    },
    onPointerDownOutside: (s) => {
      if (t?.(s), !m || s.defaultPrevented) {
        s.preventDefault();
        return;
      }
      T.current && (T.current = !1);
    },
    onFocusOutside: (s) => {
      if (!m) {
        s.preventDefault();
        return;
      }
    },
    onPointerMove: (s) => {
      if (b.current = s, w || (o.onPointerMove == null || o.onPointerMove.call(o, s), !u.current)) return;
      const F = s.pageY - u.current.y, j = s.pageX - u.current.x, z = s.pointerType === "touch" ? 10 : 2;
      I({
        x: j,
        y: F
      }, L, z) ? S(s) : (Math.abs(j) > z || Math.abs(F) > z) && (u.current = null);
    },
    onPointerUp: (s) => {
      o.onPointerUp == null || o.onPointerUp.call(o, s), u.current = null, y.current = !1, p(s);
    },
    onPointerOut: (s) => {
      o.onPointerOut == null || o.onPointerOut.call(o, s), W(b.current);
    },
    onContextMenu: (s) => {
      o.onContextMenu == null || o.onContextMenu.call(o, s), b.current && W(b.current);
    }
  });
});
ne.displayName = "Drawer.Content";
const tn = 250, en = 120, nn = /* @__PURE__ */ r.forwardRef(function({ preventCycle: t = !1, children: n, ...e }, o) {
  const { closeDrawer: i, isDragging: a, snapPoints: g, activeSnapPoint: p, setActiveSnapPoint: S, dismissible: T, handleOnly: h, isOpen: c, onPress: m, onDrag: _ } = mt(), L = r.useRef(null), E = r.useRef(!1);
  function U() {
    if (E.current) {
      M();
      return;
    }
    window.setTimeout(() => {
      w();
    }, en);
  }
  function w() {
    if (a || t || E.current) {
      M();
      return;
    }
    if (M(), !g || g.length === 0) {
      T || i();
      return;
    }
    if (p === g[g.length - 1] && T) {
      i();
      return;
    }
    const Y = g.findIndex((u) => u === p);
    if (Y === -1) return;
    const Z = g[Y + 1];
    S(Z);
  }
  function P() {
    L.current = window.setTimeout(() => {
      E.current = !0;
    }, tn);
  }
  function M() {
    L.current && window.clearTimeout(L.current), E.current = !1;
  }
  return /* @__PURE__ */ r.createElement("div", {
    onClick: U,
    onPointerCancel: M,
    onPointerDown: (d) => {
      h && m(d), P();
    },
    onPointerMove: (d) => {
      h && _(d);
    },
    // onPointerUp is already handled by the content component
    ref: o,
    "data-vaul-drawer-visible": c ? "true" : "false",
    "data-vaul-handle": "",
    "aria-hidden": "true",
    ...e
  }, /* @__PURE__ */ r.createElement("span", {
    "data-vaul-handle-hitarea": "",
    "aria-hidden": "true"
  }, n));
});
nn.displayName = "Drawer.Handle";
function rn(t) {
  const n = mt(), { container: e = n.container, ...o } = t;
  return /* @__PURE__ */ r.createElement(Ce, {
    container: e,
    ...o
  });
}
const Q = {
  Root: Ze,
  Content: ne,
  Overlay: ee,
  Trigger: Se,
  Portal: rn,
  Close: Re,
  Title: Te,
  Description: De
};
function an({
  ...t
}) {
  return /* @__PURE__ */ R.jsx(Q.Root, { "data-slot": "drawer", ...t });
}
function on({
  ...t
}) {
  return /* @__PURE__ */ R.jsx(Q.Trigger, { "data-slot": "drawer-trigger", ...t });
}
function ln({
  ...t
}) {
  return /* @__PURE__ */ R.jsx(Q.Portal, { "data-slot": "drawer-portal", ...t });
}
function sn({
  ...t
}) {
  return /* @__PURE__ */ R.jsx(Q.Close, { "data-slot": "drawer-close", ...t });
}
function un({
  className: t,
  ...n
}) {
  return /* @__PURE__ */ R.jsx(
    Q.Overlay,
    {
      "data-slot": "drawer-overlay",
      className: ot(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        t
      ),
      ...n
    }
  );
}
function cn({
  className: t,
  children: n,
  ...e
}) {
  return /* @__PURE__ */ R.jsxs(ln, { "data-slot": "drawer-portal", children: [
    /* @__PURE__ */ R.jsx(un, {}),
    /* @__PURE__ */ R.jsxs(
      Q.Content,
      {
        "data-slot": "drawer-content",
        className: ot(
          "group/drawer-content bg-background fixed z-50 flex h-auto flex-col",
          "data-[vaul-drawer-direction=top]:inset-x-0 data-[vaul-drawer-direction=top]:top-0 data-[vaul-drawer-direction=top]:mb-24 data-[vaul-drawer-direction=top]:max-h-[80vh] data-[vaul-drawer-direction=top]:rounded-b-lg data-[vaul-drawer-direction=top]:border-b",
          "data-[vaul-drawer-direction=bottom]:inset-x-0 data-[vaul-drawer-direction=bottom]:bottom-0 data-[vaul-drawer-direction=bottom]:mt-24 data-[vaul-drawer-direction=bottom]:max-h-[80vh] data-[vaul-drawer-direction=bottom]:rounded-t-lg data-[vaul-drawer-direction=bottom]:border-t",
          "data-[vaul-drawer-direction=right]:inset-y-0 data-[vaul-drawer-direction=right]:right-0 data-[vaul-drawer-direction=right]:w-3/4 data-[vaul-drawer-direction=right]:border-l data-[vaul-drawer-direction=right]:sm:max-w-sm",
          "data-[vaul-drawer-direction=left]:inset-y-0 data-[vaul-drawer-direction=left]:left-0 data-[vaul-drawer-direction=left]:w-3/4 data-[vaul-drawer-direction=left]:border-r data-[vaul-drawer-direction=left]:sm:max-w-sm",
          t
        ),
        ...e,
        children: [
          /* @__PURE__ */ R.jsx("div", { className: "bg-muted mx-auto mt-4 hidden h-2 w-[100px] shrink-0 rounded-full group-data-[vaul-drawer-direction=bottom]/drawer-content:block" }),
          n
        ]
      }
    )
  ] });
}
function dn({ className: t, ...n }) {
  return /* @__PURE__ */ R.jsx(
    "div",
    {
      "data-slot": "drawer-header",
      className: ot(
        "flex flex-col gap-0.5 p-4 group-data-[vaul-drawer-direction=bottom]/drawer-content:text-center group-data-[vaul-drawer-direction=top]/drawer-content:text-center md:gap-1.5 md:text-left",
        t
      ),
      ...n
    }
  );
}
function fn({ className: t, ...n }) {
  return /* @__PURE__ */ R.jsx(
    "div",
    {
      "data-slot": "drawer-footer",
      className: ot("mt-auto flex flex-col gap-2 p-4", t),
      ...n
    }
  );
}
function mn({
  className: t,
  ...n
}) {
  return /* @__PURE__ */ R.jsx(
    Q.Title,
    {
      "data-slot": "drawer-title",
      className: ot("text-foreground font-semibold", t),
      ...n
    }
  );
}
function wn({
  className: t,
  ...n
}) {
  return /* @__PURE__ */ R.jsx(
    Q.Description,
    {
      "data-slot": "drawer-description",
      className: ot("text-muted-foreground text-sm", t),
      ...n
    }
  );
}
const yn = ({
  title: t,
  description: n,
  content: e,
  side: o = "right",
  open: i,
  onOpenChange: a,
  className: g = ""
}) => {
  const [p, S] = xe(!1), T = i !== void 0, h = T ? i : p, c = T ? a : S, m = (_) => {
    c && c(_);
  };
  return /* @__PURE__ */ R.jsxs(an, { open: h, onOpenChange: m, children: [
    /* @__PURE__ */ R.jsx(on, { asChild: !0, children: /* @__PURE__ */ R.jsx(Ut, { variant: "outline", className: g, children: t || "Open Drawer" }) }),
    /* @__PURE__ */ R.jsxs(cn, { children: [
      (t || n) && /* @__PURE__ */ R.jsxs(dn, { children: [
        t && /* @__PURE__ */ R.jsx(mn, { children: t }),
        n && /* @__PURE__ */ R.jsx(wn, { children: n })
      ] }),
      /* @__PURE__ */ R.jsx("div", { className: "px-4", children: e }),
      /* @__PURE__ */ R.jsx(fn, { children: /* @__PURE__ */ R.jsx(sn, { asChild: !0, children: /* @__PURE__ */ R.jsx(Ut, { variant: "outline", children: "Close" }) }) })
    ] })
  ] });
};
export {
  yn as DrawerRenderer
};
