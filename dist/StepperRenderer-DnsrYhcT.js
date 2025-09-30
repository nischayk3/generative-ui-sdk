import { j as o, d as N, r as Z } from "./index-D9u0JtRJ.js";
import * as R from "react";
import C from "react";
import { C as H } from "./check-DtVBZ1CS.js";
import { C as k, d as A } from "./card-DPZSpLil.js";
import { B as T } from "./button-6Ivrhj03.js";
import { g as W } from "./_commonjsHelpers-C6fGbg64.js";
const G = R.forwardRef(({ className: a, ...r }, s) => /* @__PURE__ */ o.jsx(
  "div",
  {
    ref: s,
    className: N("flex items-center justify-between w-full", a),
    ...r
  }
));
G.displayName = "Stepper";
const B = R.forwardRef(({ className: a, isActive: r, isCompleted: s, isLast: m, ...h }, y) => /* @__PURE__ */ o.jsx(
  "div",
  {
    ref: y,
    className: N(
      "flex items-center",
      !m && "flex-1",
      a
    ),
    ...h
  }
));
B.displayName = "StepperItem";
const J = R.forwardRef(({ className: a, isActive: r, isCompleted: s, step: m, ...h }, y) => /* @__PURE__ */ o.jsx(
  "div",
  {
    ref: y,
    className: N(
      "flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-colors",
      s || r ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
      a
    ),
    ...h,
    children: s ? /* @__PURE__ */ o.jsx(H, { className: "h-4 w-4" }) : m
  }
));
J.displayName = "StepperIndicator";
const Y = R.forwardRef(({ className: a, isCompleted: r, ...s }, m) => /* @__PURE__ */ o.jsx(
  "div",
  {
    ref: m,
    className: N(
      "flex-1 h-0.5 mx-4 transition-colors",
      r ? "bg-primary" : "bg-muted",
      a
    ),
    ...s
  }
));
Y.displayName = "StepperSeparator";
const X = R.forwardRef(({ className: a, ...r }, s) => /* @__PURE__ */ o.jsx(
  "div",
  {
    ref: s,
    className: N("mt-4 text-sm text-muted-foreground", a),
    ...r
  }
));
X.displayName = "StepperContent";
var w = { exports: {} }, L = {}, O;
function I() {
  if (O) return L;
  O = 1;
  function a(r) {
    return r && r.__esModule ? r : { default: r };
  }
  return L._ = a, L;
}
function K(a) {
  throw new Error('Could not dynamically require "' + a + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var D = {}, E = {}, M;
function Q() {
  return M || (M = 1, (function(a) {
    "use client";
    Object.defineProperty(a, "__esModule", {
      value: !0
    }), Object.defineProperty(a, "LoadableContext", {
      enumerable: !0,
      get: function() {
        return m;
      }
    });
    const m = (/* @__PURE__ */ (/* @__PURE__ */ I())._(C)).default.createContext(null);
    process.env.NODE_ENV !== "production" && (m.displayName = "LoadableContext");
  })(E)), E;
}
var $;
function U() {
  return $ || ($ = 1, (function(a) {
    Object.defineProperty(a, "__esModule", {
      value: !0
    }), Object.defineProperty(a, "default", {
      enumerable: !0,
      get: function() {
        return i;
      }
    });
    const s = /* @__PURE__ */ (/* @__PURE__ */ I())._(C), m = Q();
    function h(t) {
      return t && t.default ? t.default : t;
    }
    const y = [], b = [];
    let x = !1;
    function g(t) {
      let n = t(), e = {
        loading: !0,
        loaded: null,
        error: null
      };
      return e.promise = n.then((l) => (e.loading = !1, e.loaded = l, l)).catch((l) => {
        throw e.loading = !1, e.error = l, l;
      }), e;
    }
    function u(t, n) {
      let e = Object.assign({
        loader: null,
        loading: null,
        delay: 200,
        timeout: null,
        webpack: null,
        modules: null
      }, n), l = null;
      function v() {
        if (!l) {
          const f = new d(t, e);
          l = {
            getCurrentValue: f.getCurrentValue.bind(f),
            subscribe: f.subscribe.bind(f),
            retry: f.retry.bind(f),
            promise: f.promise.bind(f)
          };
        }
        return l.promise();
      }
      if (typeof window > "u" && y.push(v), !x && typeof window < "u") {
        const f = e.webpack && typeof K.resolveWeak == "function" ? e.webpack() : e.modules;
        f && b.push((j) => {
          for (const _ of f)
            if (j.includes(_))
              return v();
        });
      }
      function S() {
        v();
        const f = s.default.useContext(m.LoadableContext);
        f && Array.isArray(e.modules) && e.modules.forEach((j) => {
          f(j);
        });
      }
      function q(f, j) {
        S();
        const _ = s.default.useSyncExternalStore(l.subscribe, l.getCurrentValue, l.getCurrentValue);
        return s.default.useImperativeHandle(j, () => ({
          retry: l.retry
        }), []), s.default.useMemo(() => _.loading || _.error ? /* @__PURE__ */ s.default.createElement(e.loading, {
          isLoading: _.loading,
          pastDelay: _.pastDelay,
          timedOut: _.timedOut,
          error: _.error,
          retry: l.retry
        }) : _.loaded ? /* @__PURE__ */ s.default.createElement(h(_.loaded), f) : null, [
          f,
          _
        ]);
      }
      return q.preload = () => v(), q.displayName = "LoadableComponent", /* @__PURE__ */ s.default.forwardRef(q);
    }
    class d {
      promise() {
        return this._res.promise;
      }
      retry() {
        this._clearTimeouts(), this._res = this._loadFn(this._opts.loader), this._state = {
          pastDelay: !1,
          timedOut: !1
        };
        const { _res: n, _opts: e } = this;
        n.loading && (typeof e.delay == "number" && (e.delay === 0 ? this._state.pastDelay = !0 : this._delay = setTimeout(() => {
          this._update({
            pastDelay: !0
          });
        }, e.delay)), typeof e.timeout == "number" && (this._timeout = setTimeout(() => {
          this._update({
            timedOut: !0
          });
        }, e.timeout))), this._res.promise.then(() => {
          this._update({}), this._clearTimeouts();
        }).catch((l) => {
          this._update({}), this._clearTimeouts();
        }), this._update({});
      }
      _update(n) {
        this._state = {
          ...this._state,
          error: this._res.error,
          loaded: this._res.loaded,
          loading: this._res.loading,
          ...n
        }, this._callbacks.forEach((e) => e());
      }
      _clearTimeouts() {
        clearTimeout(this._delay), clearTimeout(this._timeout);
      }
      getCurrentValue() {
        return this._state;
      }
      subscribe(n) {
        return this._callbacks.add(n), () => {
          this._callbacks.delete(n);
        };
      }
      constructor(n, e) {
        this._loadFn = n, this._opts = e, this._callbacks = /* @__PURE__ */ new Set(), this._delay = null, this._timeout = null, this.retry();
      }
    }
    function c(t) {
      return u(g, t);
    }
    function p(t, n) {
      let e = [];
      for (; t.length; ) {
        let l = t.pop();
        e.push(l(n));
      }
      return Promise.all(e).then(() => {
        if (t.length)
          return p(t, n);
      });
    }
    c.preloadAll = () => new Promise((t, n) => {
      p(y).then(t, n);
    }), c.preloadReady = (t) => (t === void 0 && (t = []), new Promise((n) => {
      const e = () => (x = !0, n());
      p(b, t).then(e, e);
    })), typeof window < "u" && (window.__NEXT_PRELOADREADY = c.preloadReady);
    const i = c;
  })(D)), D;
}
var V;
function z() {
  return V || (V = 1, (function(a, r) {
    Object.defineProperty(r, "__esModule", {
      value: !0
    });
    function s(d, c) {
      for (var p in c) Object.defineProperty(d, p, {
        enumerable: !0,
        get: c[p]
      });
    }
    s(r, {
      /**
      * This function lets you dynamically import a component.
      * It uses [React.lazy()](https://react.dev/reference/react/lazy) with [Suspense](https://react.dev/reference/react/Suspense) under the hood.
      *
      * Read more: [Next.js Docs: `next/dynamic`](https://nextjs.org/docs/app/building-your-application/optimizing/lazy-loading#nextdynamic)
      */
      default: function() {
        return u;
      },
      noSSR: function() {
        return g;
      }
    });
    const m = /* @__PURE__ */ I(), h = Z(), y = /* @__PURE__ */ m._(U()), b = typeof window > "u";
    function x(d) {
      return {
        default: d?.default || d
      };
    }
    function g(d, c) {
      if (delete c.webpack, delete c.modules, !b)
        return d(c);
      const p = c.loading;
      return () => /* @__PURE__ */ (0, h.jsx)(p, {
        error: null,
        isLoading: !0,
        pastDelay: !1,
        timedOut: !1
      });
    }
    function u(d, c) {
      let p = y.default, i = {
        // A loading component is not required, so we default it
        loading: (e) => {
          let { error: l, isLoading: v, pastDelay: S } = e;
          if (!S) return null;
          if (process.env.NODE_ENV !== "production") {
            if (v)
              return null;
            if (l)
              return /* @__PURE__ */ (0, h.jsxs)("p", {
                children: [
                  l.message,
                  /* @__PURE__ */ (0, h.jsx)("br", {}),
                  l.stack
                ]
              });
          }
          return null;
        }
      };
      d instanceof Promise ? i.loader = () => d : typeof d == "function" ? i.loader = d : typeof d == "object" && (i = {
        ...i,
        ...d
      }), i = {
        ...i,
        ...c
      };
      const t = i.loader, n = () => t != null ? t().then(x) : Promise.resolve(x(() => null));
      return i.loadableGenerated && (i = {
        ...i,
        ...i.loadableGenerated
      }, delete i.loadableGenerated), typeof i.ssr == "boolean" && !i.ssr ? (delete i.webpack, delete i.modules, g(p, i)) : p({
        ...i,
        loader: n
      });
    }
    (typeof r.default == "function" || typeof r.default == "object" && r.default !== null) && typeof r.default.__esModule > "u" && (Object.defineProperty(r.default, "__esModule", { value: !0 }), Object.assign(r.default, r), a.exports = r.default);
  })(w, w.exports)), w.exports;
}
var P, F;
function ee() {
  return F || (F = 1, P = z()), P;
}
var te = ee();
const re = /* @__PURE__ */ W(te), ne = re(
  () => import("./index-D9u0JtRJ.js").then((a) => a.l).then((a) => ({ default: a.DynamicRenderer })),
  { ssr: !1 }
), de = (a) => {
  const {
    steps: r = [],
    currentStep: s = 0,
    onStepChange: m,
    showContent: h = !0,
    allowSkip: y = !1,
    showNavigation: b = !0,
    className: x,
    ...g
  } = a, [u, d] = C.useState(s), c = (n) => {
    n < 0 || n >= r.length || !y && n > u + 1 || (d(n), m && typeof m == "function" && m(n));
  }, p = () => {
    c(u + 1);
  }, i = () => {
    c(u - 1);
  };
  if (r.length === 0)
    return /* @__PURE__ */ o.jsx(k, { children: /* @__PURE__ */ o.jsx(A, { className: "p-6 text-center text-muted-foreground", children: "No steps configured" }) });
  const t = r[u];
  return /* @__PURE__ */ o.jsxs("div", { className: `space-y-6 ${x || ""}`, ...g, children: [
    /* @__PURE__ */ o.jsx(G, { children: r.map((n, e) => /* @__PURE__ */ o.jsxs(C.Fragment, { children: [
      /* @__PURE__ */ o.jsxs(B, { isLast: e === r.length - 1, children: [
        /* @__PURE__ */ o.jsx(
          J,
          {
            step: e + 1,
            isActive: e === u,
            isCompleted: e < u
          }
        ),
        /* @__PURE__ */ o.jsxs("div", { className: "ml-3 min-w-0 flex-1", children: [
          /* @__PURE__ */ o.jsx("div", { className: `text-sm font-medium ${e === u ? "text-primary" : e < u ? "text-foreground" : "text-muted-foreground"}`, children: n.title || `Step ${e + 1}` }),
          n.description && /* @__PURE__ */ o.jsx("div", { className: "text-xs text-muted-foreground mt-1", children: n.description })
        ] })
      ] }),
      e < r.length - 1 && /* @__PURE__ */ o.jsx(Y, { isCompleted: e < u })
    ] }, e)) }),
    h && t && /* @__PURE__ */ o.jsx(k, { children: /* @__PURE__ */ o.jsxs(A, { className: "p-6", children: [
      t.title && /* @__PURE__ */ o.jsx("h3", { className: "text-lg font-semibold mb-4", children: t.title }),
      t.description && /* @__PURE__ */ o.jsx("p", { className: "text-muted-foreground mb-4", children: t.description }),
      /* @__PURE__ */ o.jsx("div", { className: "space-y-4", children: t.content ? typeof t.content == "string" ? /* @__PURE__ */ o.jsx("div", { className: "text-sm", children: t.content }) : typeof t.content == "object" && t.content.type ? /* @__PURE__ */ o.jsx(ne, { component: t.content }) : /* @__PURE__ */ o.jsx("div", { className: "text-sm", children: JSON.stringify(t.content, null, 2) }) : /* @__PURE__ */ o.jsxs("div", { className: "text-center text-muted-foreground py-8", children: [
        "Step ",
        u + 1,
        " content goes here"
      ] }) })
    ] }) }),
    b && /* @__PURE__ */ o.jsxs("div", { className: "flex justify-between", children: [
      /* @__PURE__ */ o.jsx(
        T,
        {
          variant: "outline",
          onClick: i,
          disabled: u === 0,
          children: "Previous"
        }
      ),
      /* @__PURE__ */ o.jsxs("div", { className: "text-sm text-muted-foreground flex items-center", children: [
        "Step ",
        u + 1,
        " of ",
        r.length
      ] }),
      /* @__PURE__ */ o.jsx(
        T,
        {
          onClick: p,
          disabled: u === r.length - 1,
          children: u === r.length - 1 ? "Complete" : "Next"
        }
      )
    ] })
  ] });
};
export {
  de as StepperRenderer
};
