import Te, { forwardRef as Xr, createElement as Ut, Suspense as po, useMemo as fo } from "react";
var pt = { exports: {} }, rt = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var br;
function mo() {
  if (br) return rt;
  br = 1;
  var e = Te, t = Symbol.for("react.element"), r = Symbol.for("react.fragment"), n = Object.prototype.hasOwnProperty, o = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, i = { key: !0, ref: !0, __self: !0, __source: !0 };
  function a(c, l, d) {
    var m, _ = {}, R = null, P = null;
    d !== void 0 && (R = "" + d), l.key !== void 0 && (R = "" + l.key), l.ref !== void 0 && (P = l.ref);
    for (m in l) n.call(l, m) && !i.hasOwnProperty(m) && (_[m] = l[m]);
    if (c && c.defaultProps) for (m in l = c.defaultProps, l) _[m] === void 0 && (_[m] = l[m]);
    return { $$typeof: t, type: c, key: R, ref: P, props: _, _owner: o.current };
  }
  return rt.Fragment = r, rt.jsx = a, rt.jsxs = a, rt;
}
var nt = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var vr;
function ho() {
  return vr || (vr = 1, process.env.NODE_ENV !== "production" && (function() {
    var e = Te, t = Symbol.for("react.element"), r = Symbol.for("react.portal"), n = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), i = Symbol.for("react.profiler"), a = Symbol.for("react.provider"), c = Symbol.for("react.context"), l = Symbol.for("react.forward_ref"), d = Symbol.for("react.suspense"), m = Symbol.for("react.suspense_list"), _ = Symbol.for("react.memo"), R = Symbol.for("react.lazy"), P = Symbol.for("react.offscreen"), I = Symbol.iterator, Y = "@@iterator";
    function re(s) {
      if (s === null || typeof s != "object")
        return null;
      var f = I && s[I] || s[Y];
      return typeof f == "function" ? f : null;
    }
    var te = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    function B(s) {
      {
        for (var f = arguments.length, h = new Array(f > 1 ? f - 1 : 0), z = 1; z < f; z++)
          h[z - 1] = arguments[z];
        ee("error", s, h);
      }
    }
    function ee(s, f, h) {
      {
        var z = te.ReactDebugCurrentFrame, j = z.getStackAddendum();
        j !== "" && (f += "%s", h = h.concat([j]));
        var N = h.map(function(A) {
          return String(A);
        });
        N.unshift("Warning: " + f), Function.prototype.apply.call(console[s], console, N);
      }
    }
    var K = !1, ae = !1, be = !1, Ce = !1, C = !1, ce;
    ce = Symbol.for("react.module.reference");
    function ct(s) {
      return !!(typeof s == "string" || typeof s == "function" || s === n || s === i || C || s === o || s === d || s === m || Ce || s === P || K || ae || be || typeof s == "object" && s !== null && (s.$$typeof === R || s.$$typeof === _ || s.$$typeof === a || s.$$typeof === c || s.$$typeof === l || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      s.$$typeof === ce || s.getModuleId !== void 0));
    }
    function lt(s, f, h) {
      var z = s.displayName;
      if (z)
        return z;
      var j = f.displayName || f.name || "";
      return j !== "" ? h + "(" + j + ")" : h;
    }
    function Se(s) {
      return s.displayName || "Context";
    }
    function fe(s) {
      if (s == null)
        return null;
      if (typeof s.tag == "number" && B("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof s == "function")
        return s.displayName || s.name || null;
      if (typeof s == "string")
        return s;
      switch (s) {
        case n:
          return "Fragment";
        case r:
          return "Portal";
        case i:
          return "Profiler";
        case o:
          return "StrictMode";
        case d:
          return "Suspense";
        case m:
          return "SuspenseList";
      }
      if (typeof s == "object")
        switch (s.$$typeof) {
          case c:
            var f = s;
            return Se(f) + ".Consumer";
          case a:
            var h = s;
            return Se(h._context) + ".Provider";
          case l:
            return lt(s, s.render, "ForwardRef");
          case _:
            var z = s.displayName || null;
            return z !== null ? z : fe(s.type) || "Memo";
          case R: {
            var j = s, N = j._payload, A = j._init;
            try {
              return fe(A(N));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    var me = Object.assign, le = 0, ue, ge, w, Xe, He, Qe, Oe;
    function H() {
    }
    H.__reactDisabledLog = !0;
    function ne() {
      {
        if (le === 0) {
          ue = console.log, ge = console.info, w = console.warn, Xe = console.error, He = console.group, Qe = console.groupCollapsed, Oe = console.groupEnd;
          var s = {
            configurable: !0,
            enumerable: !0,
            value: H,
            writable: !0
          };
          Object.defineProperties(console, {
            info: s,
            log: s,
            warn: s,
            error: s,
            group: s,
            groupCollapsed: s,
            groupEnd: s
          });
        }
        le++;
      }
    }
    function De() {
      {
        if (le--, le === 0) {
          var s = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: me({}, s, {
              value: ue
            }),
            info: me({}, s, {
              value: ge
            }),
            warn: me({}, s, {
              value: w
            }),
            error: me({}, s, {
              value: Xe
            }),
            group: me({}, s, {
              value: He
            }),
            groupCollapsed: me({}, s, {
              value: Qe
            }),
            groupEnd: me({}, s, {
              value: Oe
            })
          });
        }
        le < 0 && B("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var Ne = te.ReactCurrentDispatcher, q;
    function $e(s, f, h) {
      {
        if (q === void 0)
          try {
            throw Error();
          } catch (j) {
            var z = j.stack.trim().match(/\n( *(at )?)/);
            q = z && z[1] || "";
          }
        return `
` + q + s;
      }
    }
    var _e = !1, ve;
    {
      var et = typeof WeakMap == "function" ? WeakMap : Map;
      ve = new et();
    }
    function Ee(s, f) {
      if (!s || _e)
        return "";
      {
        var h = ve.get(s);
        if (h !== void 0)
          return h;
      }
      var z;
      _e = !0;
      var j = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var N;
      N = Ne.current, Ne.current = null, ne();
      try {
        if (f) {
          var A = function() {
            throw Error();
          };
          if (Object.defineProperty(A.prototype, "props", {
            set: function() {
              throw Error();
            }
          }), typeof Reflect == "object" && Reflect.construct) {
            try {
              Reflect.construct(A, []);
            } catch (ie) {
              z = ie;
            }
            Reflect.construct(s, [], A);
          } else {
            try {
              A.call();
            } catch (ie) {
              z = ie;
            }
            s.call(A.prototype);
          }
        } else {
          try {
            throw Error();
          } catch (ie) {
            z = ie;
          }
          s();
        }
      } catch (ie) {
        if (ie && z && typeof ie.stack == "string") {
          for (var $ = ie.stack.split(`
`), oe = z.stack.split(`
`), W = $.length - 1, J = oe.length - 1; W >= 1 && J >= 0 && $[W] !== oe[J]; )
            J--;
          for (; W >= 1 && J >= 0; W--, J--)
            if ($[W] !== oe[J]) {
              if (W !== 1 || J !== 1)
                do
                  if (W--, J--, J < 0 || $[W] !== oe[J]) {
                    var de = `
` + $[W].replace(" at new ", " at ");
                    return s.displayName && de.includes("<anonymous>") && (de = de.replace("<anonymous>", s.displayName)), typeof s == "function" && ve.set(s, de), de;
                  }
                while (W >= 1 && J >= 0);
              break;
            }
        }
      } finally {
        _e = !1, Ne.current = N, De(), Error.prepareStackTrace = j;
      }
      var Fe = s ? s.displayName || s.name : "", Ze = Fe ? $e(Fe) : "";
      return typeof s == "function" && ve.set(s, Ze), Ze;
    }
    function Gn(s, f, h) {
      return Ee(s, !1);
    }
    function Un(s) {
      var f = s.prototype;
      return !!(f && f.isReactComponent);
    }
    function ut(s, f, h) {
      if (s == null)
        return "";
      if (typeof s == "function")
        return Ee(s, Un(s));
      if (typeof s == "string")
        return $e(s);
      switch (s) {
        case d:
          return $e("Suspense");
        case m:
          return $e("SuspenseList");
      }
      if (typeof s == "object")
        switch (s.$$typeof) {
          case l:
            return Gn(s.render);
          case _:
            return ut(s.type, f, h);
          case R: {
            var z = s, j = z._payload, N = z._init;
            try {
              return ut(N(j), f, h);
            } catch {
            }
          }
        }
      return "";
    }
    var tt = Object.prototype.hasOwnProperty, nr = {}, or = te.ReactDebugCurrentFrame;
    function dt(s) {
      if (s) {
        var f = s._owner, h = ut(s.type, s._source, f ? f.type : null);
        or.setExtraStackFrame(h);
      } else
        or.setExtraStackFrame(null);
    }
    function Ln(s, f, h, z, j) {
      {
        var N = Function.call.bind(tt);
        for (var A in s)
          if (N(s, A)) {
            var $ = void 0;
            try {
              if (typeof s[A] != "function") {
                var oe = Error((z || "React class") + ": " + h + " type `" + A + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof s[A] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw oe.name = "Invariant Violation", oe;
              }
              $ = s[A](f, A, z, h, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (W) {
              $ = W;
            }
            $ && !($ instanceof Error) && (dt(j), B("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", z || "React class", h, A, typeof $), dt(null)), $ instanceof Error && !($.message in nr) && (nr[$.message] = !0, dt(j), B("Failed %s type: %s", h, $.message), dt(null));
          }
      }
    }
    var Vn = Array.isArray;
    function jt(s) {
      return Vn(s);
    }
    function Bn(s) {
      {
        var f = typeof Symbol == "function" && Symbol.toStringTag, h = f && s[Symbol.toStringTag] || s.constructor.name || "Object";
        return h;
      }
    }
    function qn(s) {
      try {
        return ar(s), !1;
      } catch {
        return !0;
      }
    }
    function ar(s) {
      return "" + s;
    }
    function ir(s) {
      if (qn(s))
        return B("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", Bn(s)), ar(s);
    }
    var sr = te.ReactCurrentOwner, Wn = {
      key: !0,
      ref: !0,
      __self: !0,
      __source: !0
    }, cr, lr;
    function Yn(s) {
      if (tt.call(s, "ref")) {
        var f = Object.getOwnPropertyDescriptor(s, "ref").get;
        if (f && f.isReactWarning)
          return !1;
      }
      return s.ref !== void 0;
    }
    function Jn(s) {
      if (tt.call(s, "key")) {
        var f = Object.getOwnPropertyDescriptor(s, "key").get;
        if (f && f.isReactWarning)
          return !1;
      }
      return s.key !== void 0;
    }
    function Kn(s, f) {
      typeof s.ref == "string" && sr.current;
    }
    function Xn(s, f) {
      {
        var h = function() {
          cr || (cr = !0, B("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", f));
        };
        h.isReactWarning = !0, Object.defineProperty(s, "key", {
          get: h,
          configurable: !0
        });
      }
    }
    function Hn(s, f) {
      {
        var h = function() {
          lr || (lr = !0, B("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", f));
        };
        h.isReactWarning = !0, Object.defineProperty(s, "ref", {
          get: h,
          configurable: !0
        });
      }
    }
    var Qn = function(s, f, h, z, j, N, A) {
      var $ = {
        // This tag allows us to uniquely identify this as a React Element
        $$typeof: t,
        // Built-in properties that belong on the element
        type: s,
        key: f,
        ref: h,
        props: A,
        // Record the component responsible for creating this element.
        _owner: N
      };
      return $._store = {}, Object.defineProperty($._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: !1
      }), Object.defineProperty($, "_self", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: z
      }), Object.defineProperty($, "_source", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: j
      }), Object.freeze && (Object.freeze($.props), Object.freeze($)), $;
    };
    function eo(s, f, h, z, j) {
      {
        var N, A = {}, $ = null, oe = null;
        h !== void 0 && (ir(h), $ = "" + h), Jn(f) && (ir(f.key), $ = "" + f.key), Yn(f) && (oe = f.ref, Kn(f, j));
        for (N in f)
          tt.call(f, N) && !Wn.hasOwnProperty(N) && (A[N] = f[N]);
        if (s && s.defaultProps) {
          var W = s.defaultProps;
          for (N in W)
            A[N] === void 0 && (A[N] = W[N]);
        }
        if ($ || oe) {
          var J = typeof s == "function" ? s.displayName || s.name || "Unknown" : s;
          $ && Xn(A, J), oe && Hn(A, J);
        }
        return Qn(s, $, oe, j, z, sr.current, A);
      }
    }
    var Ot = te.ReactCurrentOwner, ur = te.ReactDebugCurrentFrame;
    function Me(s) {
      if (s) {
        var f = s._owner, h = ut(s.type, s._source, f ? f.type : null);
        ur.setExtraStackFrame(h);
      } else
        ur.setExtraStackFrame(null);
    }
    var Dt;
    Dt = !1;
    function Nt(s) {
      return typeof s == "object" && s !== null && s.$$typeof === t;
    }
    function dr() {
      {
        if (Ot.current) {
          var s = fe(Ot.current.type);
          if (s)
            return `

Check the render method of \`` + s + "`.";
        }
        return "";
      }
    }
    function to(s) {
      return "";
    }
    var pr = {};
    function ro(s) {
      {
        var f = dr();
        if (!f) {
          var h = typeof s == "string" ? s : s.displayName || s.name;
          h && (f = `

Check the top-level render call using <` + h + ">.");
        }
        return f;
      }
    }
    function fr(s, f) {
      {
        if (!s._store || s._store.validated || s.key != null)
          return;
        s._store.validated = !0;
        var h = ro(f);
        if (pr[h])
          return;
        pr[h] = !0;
        var z = "";
        s && s._owner && s._owner !== Ot.current && (z = " It was passed a child from " + fe(s._owner.type) + "."), Me(s), B('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', h, z), Me(null);
      }
    }
    function mr(s, f) {
      {
        if (typeof s != "object")
          return;
        if (jt(s))
          for (var h = 0; h < s.length; h++) {
            var z = s[h];
            Nt(z) && fr(z, f);
          }
        else if (Nt(s))
          s._store && (s._store.validated = !0);
        else if (s) {
          var j = re(s);
          if (typeof j == "function" && j !== s.entries)
            for (var N = j.call(s), A; !(A = N.next()).done; )
              Nt(A.value) && fr(A.value, f);
        }
      }
    }
    function no(s) {
      {
        var f = s.type;
        if (f == null || typeof f == "string")
          return;
        var h;
        if (typeof f == "function")
          h = f.propTypes;
        else if (typeof f == "object" && (f.$$typeof === l || // Note: Memo only checks outer props here.
        // Inner props are checked in the reconciler.
        f.$$typeof === _))
          h = f.propTypes;
        else
          return;
        if (h) {
          var z = fe(f);
          Ln(h, s.props, "prop", z, s);
        } else if (f.PropTypes !== void 0 && !Dt) {
          Dt = !0;
          var j = fe(f);
          B("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", j || "Unknown");
        }
        typeof f.getDefaultProps == "function" && !f.getDefaultProps.isReactClassApproved && B("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
      }
    }
    function oo(s) {
      {
        for (var f = Object.keys(s.props), h = 0; h < f.length; h++) {
          var z = f[h];
          if (z !== "children" && z !== "key") {
            Me(s), B("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", z), Me(null);
            break;
          }
        }
        s.ref !== null && (Me(s), B("Invalid attribute `ref` supplied to `React.Fragment`."), Me(null));
      }
    }
    var hr = {};
    function gr(s, f, h, z, j, N) {
      {
        var A = ct(s);
        if (!A) {
          var $ = "";
          (s === void 0 || typeof s == "object" && s !== null && Object.keys(s).length === 0) && ($ += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var oe = to();
          oe ? $ += oe : $ += dr();
          var W;
          s === null ? W = "null" : jt(s) ? W = "array" : s !== void 0 && s.$$typeof === t ? (W = "<" + (fe(s.type) || "Unknown") + " />", $ = " Did you accidentally export a JSX literal instead of a component?") : W = typeof s, B("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", W, $);
        }
        var J = eo(s, f, h, j, N);
        if (J == null)
          return J;
        if (A) {
          var de = f.children;
          if (de !== void 0)
            if (z)
              if (jt(de)) {
                for (var Fe = 0; Fe < de.length; Fe++)
                  mr(de[Fe], s);
                Object.freeze && Object.freeze(de);
              } else
                B("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
            else
              mr(de, s);
        }
        if (tt.call(f, "key")) {
          var Ze = fe(s), ie = Object.keys(f).filter(function(uo) {
            return uo !== "key";
          }), Mt = ie.length > 0 ? "{key: someKey, " + ie.join(": ..., ") + ": ...}" : "{key: someKey}";
          if (!hr[Ze + Mt]) {
            var lo = ie.length > 0 ? "{" + ie.join(": ..., ") + ": ...}" : "{}";
            B(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`, Mt, Ze, lo, Ze), hr[Ze + Mt] = !0;
          }
        }
        return s === n ? oo(J) : no(J), J;
      }
    }
    function ao(s, f, h) {
      return gr(s, f, h, !0);
    }
    function io(s, f, h) {
      return gr(s, f, h, !1);
    }
    var so = io, co = ao;
    nt.Fragment = n, nt.jsx = so, nt.jsxs = co;
  })()), nt;
}
var yr;
function go() {
  return yr || (yr = 1, process.env.NODE_ENV === "production" ? pt.exports = mo() : pt.exports = ho()), pt.exports;
}
var E = go();
function u(e, t, r) {
  function n(c, l) {
    var d;
    Object.defineProperty(c, "_zod", {
      value: c._zod ?? {},
      enumerable: !1
    }), (d = c._zod).traits ?? (d.traits = /* @__PURE__ */ new Set()), c._zod.traits.add(e), t(c, l);
    for (const m in a.prototype)
      m in c || Object.defineProperty(c, m, { value: a.prototype[m].bind(c) });
    c._zod.constr = a, c._zod.def = l;
  }
  const o = r?.Parent ?? Object;
  class i extends o {
  }
  Object.defineProperty(i, "name", { value: e });
  function a(c) {
    var l;
    const d = r?.Parent ? new i() : this;
    n(d, c), (l = d._zod).deferred ?? (l.deferred = []);
    for (const m of d._zod.deferred)
      m();
    return d;
  }
  return Object.defineProperty(a, "init", { value: n }), Object.defineProperty(a, Symbol.hasInstance, {
    value: (c) => r?.Parent && c instanceof r.Parent ? !0 : c?._zod?.traits?.has(e)
  }), Object.defineProperty(a, "name", { value: e }), a;
}
class qe extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}
class Hr extends Error {
  constructor(t) {
    super(`Encountered unidirectional transform during encode: ${t}`), this.name = "ZodEncodeError";
  }
}
const Qr = {};
function xe(e) {
  return Qr;
}
function bo(e) {
  const t = Object.values(e).filter((n) => typeof n == "number");
  return Object.entries(e).filter(([n, o]) => t.indexOf(+n) === -1).map(([n, o]) => o);
}
function Lt(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
function Jt(e) {
  return {
    get value() {
      {
        const t = e();
        return Object.defineProperty(this, "value", { value: t }), t;
      }
    }
  };
}
function Kt(e) {
  return e == null;
}
function Xt(e) {
  const t = e.startsWith("^") ? 1 : 0, r = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, r);
}
function vo(e, t) {
  const r = (e.toString().split(".")[1] || "").length, n = t.toString();
  let o = (n.split(".")[1] || "").length;
  if (o === 0 && /\d?e-\d?/.test(n)) {
    const l = n.match(/\d?e-(\d?)/);
    l?.[1] && (o = Number.parseInt(l[1]));
  }
  const i = r > o ? r : o, a = Number.parseInt(e.toFixed(i).replace(".", "")), c = Number.parseInt(t.toFixed(i).replace(".", ""));
  return a % c / 10 ** i;
}
const wr = Symbol("evaluating");
function F(e, t, r) {
  let n;
  Object.defineProperty(e, t, {
    get() {
      if (n !== wr)
        return n === void 0 && (n = wr, n = r()), n;
    },
    set(o) {
      Object.defineProperty(e, t, {
        value: o
        // configurable: true,
      });
    },
    configurable: !0
  });
}
function Ie(e, t, r) {
  Object.defineProperty(e, t, {
    value: r,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function je(...e) {
  const t = {};
  for (const r of e) {
    const n = Object.getOwnPropertyDescriptors(r);
    Object.assign(t, n);
  }
  return Object.defineProperties({}, t);
}
function _r(e) {
  return JSON.stringify(e);
}
const en = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function kt(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
const yo = Jt(() => {
  if (typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare"))
    return !1;
  try {
    const e = Function;
    return new e(""), !0;
  } catch {
    return !1;
  }
});
function We(e) {
  if (kt(e) === !1)
    return !1;
  const t = e.constructor;
  if (t === void 0)
    return !0;
  const r = t.prototype;
  return !(kt(r) === !1 || Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1);
}
function tn(e) {
  return We(e) ? { ...e } : Array.isArray(e) ? [...e] : e;
}
const wo = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function Ye(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Re(e, t, r) {
  const n = new e._zod.constr(t ?? e._zod.def);
  return (!t || r?.parent) && (n._zod.parent = e), n;
}
function v(e) {
  const t = e;
  if (!t)
    return {};
  if (typeof t == "string")
    return { error: () => t };
  if (t?.message !== void 0) {
    if (t?.error !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    t.error = t.message;
  }
  return delete t.message, typeof t.error == "string" ? { ...t, error: () => t.error } : t;
}
function _o(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin === "optional" && e[t]._zod.optout === "optional");
}
const ko = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function xo(e, t) {
  const r = e._zod.def, n = je(e._zod.def, {
    get shape() {
      const o = {};
      for (const i in t) {
        if (!(i in r.shape))
          throw new Error(`Unrecognized key: "${i}"`);
        t[i] && (o[i] = r.shape[i]);
      }
      return Ie(this, "shape", o), o;
    },
    checks: []
  });
  return Re(e, n);
}
function zo(e, t) {
  const r = e._zod.def, n = je(e._zod.def, {
    get shape() {
      const o = { ...e._zod.def.shape };
      for (const i in t) {
        if (!(i in r.shape))
          throw new Error(`Unrecognized key: "${i}"`);
        t[i] && delete o[i];
      }
      return Ie(this, "shape", o), o;
    },
    checks: []
  });
  return Re(e, n);
}
function Ro(e, t) {
  if (!We(t))
    throw new Error("Invalid input to extend: expected a plain object");
  const r = e._zod.def.checks;
  if (r && r.length > 0)
    throw new Error("Object schemas containing refinements cannot be extended. Use `.safeExtend()` instead.");
  const o = je(e._zod.def, {
    get shape() {
      const i = { ...e._zod.def.shape, ...t };
      return Ie(this, "shape", i), i;
    },
    checks: []
  });
  return Re(e, o);
}
function Co(e, t) {
  if (!We(t))
    throw new Error("Invalid input to safeExtend: expected a plain object");
  const r = {
    ...e._zod.def,
    get shape() {
      const n = { ...e._zod.def.shape, ...t };
      return Ie(this, "shape", n), n;
    },
    checks: e._zod.def.checks
  };
  return Re(e, r);
}
function So(e, t) {
  const r = je(e._zod.def, {
    get shape() {
      const n = { ...e._zod.def.shape, ...t._zod.def.shape };
      return Ie(this, "shape", n), n;
    },
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: []
    // delete existing checks
  });
  return Re(e, r);
}
function $o(e, t, r) {
  const n = je(t._zod.def, {
    get shape() {
      const o = t._zod.def.shape, i = { ...o };
      if (r)
        for (const a in r) {
          if (!(a in o))
            throw new Error(`Unrecognized key: "${a}"`);
          r[a] && (i[a] = e ? new e({
            type: "optional",
            innerType: o[a]
          }) : o[a]);
        }
      else
        for (const a in o)
          i[a] = e ? new e({
            type: "optional",
            innerType: o[a]
          }) : o[a];
      return Ie(this, "shape", i), i;
    },
    checks: []
  });
  return Re(t, n);
}
function Eo(e, t, r) {
  const n = je(t._zod.def, {
    get shape() {
      const o = t._zod.def.shape, i = { ...o };
      if (r)
        for (const a in r) {
          if (!(a in i))
            throw new Error(`Unrecognized key: "${a}"`);
          r[a] && (i[a] = new e({
            type: "nonoptional",
            innerType: o[a]
          }));
        }
      else
        for (const a in o)
          i[a] = new e({
            type: "nonoptional",
            innerType: o[a]
          });
      return Ie(this, "shape", i), i;
    },
    checks: []
  });
  return Re(t, n);
}
function Ue(e, t = 0) {
  if (e.aborted === !0)
    return !0;
  for (let r = t; r < e.issues.length; r++)
    if (e.issues[r]?.continue !== !0)
      return !0;
  return !1;
}
function Pe(e, t) {
  return t.map((r) => {
    var n;
    return (n = r).path ?? (n.path = []), r.path.unshift(e), r;
  });
}
function ft(e) {
  return typeof e == "string" ? e : e?.message;
}
function ze(e, t, r) {
  const n = { ...e, path: e.path ?? [] };
  if (!e.message) {
    const o = ft(e.inst?._zod.def?.error?.(e)) ?? ft(t?.error?.(e)) ?? ft(r.customError?.(e)) ?? ft(r.localeError?.(e)) ?? "Invalid input";
    n.message = o;
  }
  return delete n.inst, delete n.continue, t?.reportInput || delete n.input, n;
}
function Ht(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function it(...e) {
  const [t, r, n] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: r,
    inst: n
  } : { ...t };
}
const rn = (e, t) => {
  e.name = "$ZodError", Object.defineProperty(e, "_zod", {
    value: e._zod,
    enumerable: !1
  }), Object.defineProperty(e, "issues", {
    value: t,
    enumerable: !1
  }), e.message = JSON.stringify(t, Lt, 2), Object.defineProperty(e, "toString", {
    value: () => e.message,
    enumerable: !1
  });
}, nn = u("$ZodError", rn), Et = u("$ZodError", rn, { Parent: Error });
function Zo(e, t = (r) => r.message) {
  const r = {}, n = [];
  for (const o of e.issues)
    o.path.length > 0 ? (r[o.path[0]] = r[o.path[0]] || [], r[o.path[0]].push(t(o))) : n.push(t(o));
  return { formErrors: n, fieldErrors: r };
}
function Ao(e, t) {
  const r = t || function(i) {
    return i.message;
  }, n = { _errors: [] }, o = (i) => {
    for (const a of i.issues)
      if (a.code === "invalid_union" && a.errors.length)
        a.errors.map((c) => o({ issues: c }));
      else if (a.code === "invalid_key")
        o({ issues: a.issues });
      else if (a.code === "invalid_element")
        o({ issues: a.issues });
      else if (a.path.length === 0)
        n._errors.push(r(a));
      else {
        let c = n, l = 0;
        for (; l < a.path.length; ) {
          const d = a.path[l];
          l === a.path.length - 1 ? (c[d] = c[d] || { _errors: [] }, c[d]._errors.push(r(a))) : c[d] = c[d] || { _errors: [] }, c = c[d], l++;
        }
      }
  };
  return o(e), n;
}
const Zt = (e) => (t, r, n, o) => {
  const i = n ? Object.assign(n, { async: !1 }) : { async: !1 }, a = t._zod.run({ value: r, issues: [] }, i);
  if (a instanceof Promise)
    throw new qe();
  if (a.issues.length) {
    const c = new (o?.Err ?? e)(a.issues.map((l) => ze(l, i, xe())));
    throw en(c, o?.callee), c;
  }
  return a.value;
}, kr = /* @__PURE__ */ Zt(Et), At = (e) => async (t, r, n, o) => {
  const i = n ? Object.assign(n, { async: !0 }) : { async: !0 };
  let a = t._zod.run({ value: r, issues: [] }, i);
  if (a instanceof Promise && (a = await a), a.issues.length) {
    const c = new (o?.Err ?? e)(a.issues.map((l) => ze(l, i, xe())));
    throw en(c, o?.callee), c;
  }
  return a.value;
}, xr = /* @__PURE__ */ At(Et), Tt = (e) => (t, r, n) => {
  const o = n ? { ...n, async: !1 } : { async: !1 }, i = t._zod.run({ value: r, issues: [] }, o);
  if (i instanceof Promise)
    throw new qe();
  return i.issues.length ? {
    success: !1,
    error: new (e ?? nn)(i.issues.map((a) => ze(a, o, xe())))
  } : { success: !0, data: i.value };
}, To = /* @__PURE__ */ Tt(Et), Pt = (e) => async (t, r, n) => {
  const o = n ? Object.assign(n, { async: !0 }) : { async: !0 };
  let i = t._zod.run({ value: r, issues: [] }, o);
  return i instanceof Promise && (i = await i), i.issues.length ? {
    success: !1,
    error: new e(i.issues.map((a) => ze(a, o, xe())))
  } : { success: !0, data: i.value };
}, Po = /* @__PURE__ */ Pt(Et), Io = (e) => (t, r, n) => {
  const o = n ? Object.assign(n, { direction: "backward" }) : { direction: "backward" };
  return Zt(e)(t, r, o);
}, jo = (e) => (t, r, n) => Zt(e)(t, r, n), Oo = (e) => async (t, r, n) => {
  const o = n ? Object.assign(n, { direction: "backward" }) : { direction: "backward" };
  return At(e)(t, r, o);
}, Do = (e) => async (t, r, n) => At(e)(t, r, n), No = (e) => (t, r, n) => {
  const o = n ? Object.assign(n, { direction: "backward" }) : { direction: "backward" };
  return Tt(e)(t, r, o);
}, Mo = (e) => (t, r, n) => Tt(e)(t, r, n), Fo = (e) => async (t, r, n) => {
  const o = n ? Object.assign(n, { direction: "backward" }) : { direction: "backward" };
  return Pt(e)(t, r, o);
}, Go = (e) => async (t, r, n) => Pt(e)(t, r, n), Uo = /^[cC][^\s-]{8,}$/, Lo = /^[0-9a-z]+$/, Vo = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/, Bo = /^[0-9a-vA-V]{20}$/, qo = /^[A-Za-z0-9]{27}$/, Wo = /^[a-zA-Z0-9_-]{21}$/, Yo = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Jo = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, zr = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Ko = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Xo = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
function Ho() {
  return new RegExp(Xo, "u");
}
const Qo = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, ea = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, ta = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, ra = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, na = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, on = /^[A-Za-z0-9_-]*$/, oa = /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/, aa = /^\+(?:[0-9]){6,14}[0-9]$/, an = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", ia = /* @__PURE__ */ new RegExp(`^${an}$`);
function sn(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function sa(e) {
  return new RegExp(`^${sn(e)}$`);
}
function ca(e) {
  const t = sn({ precision: e.precision }), r = ["Z"];
  e.local && r.push(""), e.offset && r.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const n = `${t}(?:${r.join("|")})`;
  return new RegExp(`^${an}T(?:${n})$`);
}
const la = (e) => {
  const t = e ? `[\\s\\S]{${e?.minimum ?? 0},${e?.maximum ?? ""}}` : "[\\s\\S]*";
  return new RegExp(`^${t}$`);
}, ua = /^-?\d+$/, da = /^-?\d+(?:\.\d+)?/, pa = /^(?:true|false)$/i, fa = /^[^A-Z]*$/, ma = /^[^a-z]*$/, se = /* @__PURE__ */ u("$ZodCheck", (e, t) => {
  var r;
  e._zod ?? (e._zod = {}), e._zod.def = t, (r = e._zod).onattach ?? (r.onattach = []);
}), cn = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, ln = /* @__PURE__ */ u("$ZodCheckLessThan", (e, t) => {
  se.init(e, t);
  const r = cn[typeof t.value];
  e._zod.onattach.push((n) => {
    const o = n._zod.bag, i = (t.inclusive ? o.maximum : o.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    t.value < i && (t.inclusive ? o.maximum = t.value : o.exclusiveMaximum = t.value);
  }), e._zod.check = (n) => {
    (t.inclusive ? n.value <= t.value : n.value < t.value) || n.issues.push({
      origin: r,
      code: "too_big",
      maximum: t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), un = /* @__PURE__ */ u("$ZodCheckGreaterThan", (e, t) => {
  se.init(e, t);
  const r = cn[typeof t.value];
  e._zod.onattach.push((n) => {
    const o = n._zod.bag, i = (t.inclusive ? o.minimum : o.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    t.value > i && (t.inclusive ? o.minimum = t.value : o.exclusiveMinimum = t.value);
  }), e._zod.check = (n) => {
    (t.inclusive ? n.value >= t.value : n.value > t.value) || n.issues.push({
      origin: r,
      code: "too_small",
      minimum: t.value,
      input: n.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), ha = /* @__PURE__ */ u("$ZodCheckMultipleOf", (e, t) => {
  se.init(e, t), e._zod.onattach.push((r) => {
    var n;
    (n = r._zod.bag).multipleOf ?? (n.multipleOf = t.value);
  }), e._zod.check = (r) => {
    if (typeof r.value != typeof t.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof r.value == "bigint" ? r.value % t.value === BigInt(0) : vo(r.value, t.value) === 0) || r.issues.push({
      origin: typeof r.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), ga = /* @__PURE__ */ u("$ZodCheckNumberFormat", (e, t) => {
  se.init(e, t), t.format = t.format || "float64";
  const r = t.format?.includes("int"), n = r ? "int" : "number", [o, i] = ko[t.format];
  e._zod.onattach.push((a) => {
    const c = a._zod.bag;
    c.format = t.format, c.minimum = o, c.maximum = i, r && (c.pattern = ua);
  }), e._zod.check = (a) => {
    const c = a.value;
    if (r) {
      if (!Number.isInteger(c)) {
        a.issues.push({
          expected: n,
          format: t.format,
          code: "invalid_type",
          continue: !1,
          input: c,
          inst: e
        });
        return;
      }
      if (!Number.isSafeInteger(c)) {
        c > 0 ? a.issues.push({
          input: c,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: n,
          continue: !t.abort
        }) : a.issues.push({
          input: c,
          code: "too_small",
          minimum: Number.MIN_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: n,
          continue: !t.abort
        });
        return;
      }
    }
    c < o && a.issues.push({
      origin: "number",
      input: c,
      code: "too_small",
      minimum: o,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    }), c > i && a.issues.push({
      origin: "number",
      input: c,
      code: "too_big",
      maximum: i,
      inst: e
    });
  };
}), ba = /* @__PURE__ */ u("$ZodCheckMaxLength", (e, t) => {
  var r;
  se.init(e, t), (r = e._zod.def).when ?? (r.when = (n) => {
    const o = n.value;
    return !Kt(o) && o.length !== void 0;
  }), e._zod.onattach.push((n) => {
    const o = n._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    t.maximum < o && (n._zod.bag.maximum = t.maximum);
  }), e._zod.check = (n) => {
    const o = n.value;
    if (o.length <= t.maximum)
      return;
    const a = Ht(o);
    n.issues.push({
      origin: a,
      code: "too_big",
      maximum: t.maximum,
      inclusive: !0,
      input: o,
      inst: e,
      continue: !t.abort
    });
  };
}), va = /* @__PURE__ */ u("$ZodCheckMinLength", (e, t) => {
  var r;
  se.init(e, t), (r = e._zod.def).when ?? (r.when = (n) => {
    const o = n.value;
    return !Kt(o) && o.length !== void 0;
  }), e._zod.onattach.push((n) => {
    const o = n._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    t.minimum > o && (n._zod.bag.minimum = t.minimum);
  }), e._zod.check = (n) => {
    const o = n.value;
    if (o.length >= t.minimum)
      return;
    const a = Ht(o);
    n.issues.push({
      origin: a,
      code: "too_small",
      minimum: t.minimum,
      inclusive: !0,
      input: o,
      inst: e,
      continue: !t.abort
    });
  };
}), ya = /* @__PURE__ */ u("$ZodCheckLengthEquals", (e, t) => {
  var r;
  se.init(e, t), (r = e._zod.def).when ?? (r.when = (n) => {
    const o = n.value;
    return !Kt(o) && o.length !== void 0;
  }), e._zod.onattach.push((n) => {
    const o = n._zod.bag;
    o.minimum = t.length, o.maximum = t.length, o.length = t.length;
  }), e._zod.check = (n) => {
    const o = n.value, i = o.length;
    if (i === t.length)
      return;
    const a = Ht(o), c = i > t.length;
    n.issues.push({
      origin: a,
      ...c ? { code: "too_big", maximum: t.length } : { code: "too_small", minimum: t.length },
      inclusive: !0,
      exact: !0,
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), It = /* @__PURE__ */ u("$ZodCheckStringFormat", (e, t) => {
  var r, n;
  se.init(e, t), e._zod.onattach.push((o) => {
    const i = o._zod.bag;
    i.format = t.format, t.pattern && (i.patterns ?? (i.patterns = /* @__PURE__ */ new Set()), i.patterns.add(t.pattern));
  }), t.pattern ? (r = e._zod).check ?? (r.check = (o) => {
    t.pattern.lastIndex = 0, !t.pattern.test(o.value) && o.issues.push({
      origin: "string",
      code: "invalid_format",
      format: t.format,
      input: o.value,
      ...t.pattern ? { pattern: t.pattern.toString() } : {},
      inst: e,
      continue: !t.abort
    });
  }) : (n = e._zod).check ?? (n.check = () => {
  });
}), wa = /* @__PURE__ */ u("$ZodCheckRegex", (e, t) => {
  It.init(e, t), e._zod.check = (r) => {
    t.pattern.lastIndex = 0, !t.pattern.test(r.value) && r.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: r.value,
      pattern: t.pattern.toString(),
      inst: e,
      continue: !t.abort
    });
  };
}), _a = /* @__PURE__ */ u("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = fa), It.init(e, t);
}), ka = /* @__PURE__ */ u("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = ma), It.init(e, t);
}), xa = /* @__PURE__ */ u("$ZodCheckIncludes", (e, t) => {
  se.init(e, t);
  const r = Ye(t.includes), n = new RegExp(typeof t.position == "number" ? `^.{${t.position}}${r}` : r);
  t.pattern = n, e._zod.onattach.push((o) => {
    const i = o._zod.bag;
    i.patterns ?? (i.patterns = /* @__PURE__ */ new Set()), i.patterns.add(n);
  }), e._zod.check = (o) => {
    o.value.includes(t.includes, t.position) || o.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: t.includes,
      input: o.value,
      inst: e,
      continue: !t.abort
    });
  };
}), za = /* @__PURE__ */ u("$ZodCheckStartsWith", (e, t) => {
  se.init(e, t);
  const r = new RegExp(`^${Ye(t.prefix)}.*`);
  t.pattern ?? (t.pattern = r), e._zod.onattach.push((n) => {
    const o = n._zod.bag;
    o.patterns ?? (o.patterns = /* @__PURE__ */ new Set()), o.patterns.add(r);
  }), e._zod.check = (n) => {
    n.value.startsWith(t.prefix) || n.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: t.prefix,
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Ra = /* @__PURE__ */ u("$ZodCheckEndsWith", (e, t) => {
  se.init(e, t);
  const r = new RegExp(`.*${Ye(t.suffix)}$`);
  t.pattern ?? (t.pattern = r), e._zod.onattach.push((n) => {
    const o = n._zod.bag;
    o.patterns ?? (o.patterns = /* @__PURE__ */ new Set()), o.patterns.add(r);
  }), e._zod.check = (n) => {
    n.value.endsWith(t.suffix) || n.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: t.suffix,
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Ca = /* @__PURE__ */ u("$ZodCheckOverwrite", (e, t) => {
  se.init(e, t), e._zod.check = (r) => {
    r.value = t.tx(r.value);
  };
});
class Sa {
  constructor(t = []) {
    this.content = [], this.indent = 0, this && (this.args = t);
  }
  indented(t) {
    this.indent += 1, t(this), this.indent -= 1;
  }
  write(t) {
    if (typeof t == "function") {
      t(this, { execution: "sync" }), t(this, { execution: "async" });
      return;
    }
    const n = t.split(`
`).filter((a) => a), o = Math.min(...n.map((a) => a.length - a.trimStart().length)), i = n.map((a) => a.slice(o)).map((a) => " ".repeat(this.indent * 2) + a);
    for (const a of i)
      this.content.push(a);
  }
  compile() {
    const t = Function, r = this?.args, o = [...(this?.content ?? [""]).map((i) => `  ${i}`)];
    return new t(...r, o.join(`
`));
  }
}
const $a = {
  major: 4,
  minor: 1,
  patch: 11
}, D = /* @__PURE__ */ u("$ZodType", (e, t) => {
  var r;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = $a;
  const n = [...e._zod.def.checks ?? []];
  e._zod.traits.has("$ZodCheck") && n.unshift(e);
  for (const o of n)
    for (const i of o._zod.onattach)
      i(e);
  if (n.length === 0)
    (r = e._zod).deferred ?? (r.deferred = []), e._zod.deferred?.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    const o = (a, c, l) => {
      let d = Ue(a), m;
      for (const _ of c) {
        if (_._zod.def.when) {
          if (!_._zod.def.when(a))
            continue;
        } else if (d)
          continue;
        const R = a.issues.length, P = _._zod.check(a);
        if (P instanceof Promise && l?.async === !1)
          throw new qe();
        if (m || P instanceof Promise)
          m = (m ?? Promise.resolve()).then(async () => {
            await P, a.issues.length !== R && (d || (d = Ue(a, R)));
          });
        else {
          if (a.issues.length === R)
            continue;
          d || (d = Ue(a, R));
        }
      }
      return m ? m.then(() => a) : a;
    }, i = (a, c, l) => {
      if (Ue(a))
        return a.aborted = !0, a;
      const d = o(c, n, l);
      if (d instanceof Promise) {
        if (l.async === !1)
          throw new qe();
        return d.then((m) => e._zod.parse(m, l));
      }
      return e._zod.parse(d, l);
    };
    e._zod.run = (a, c) => {
      if (c.skipChecks)
        return e._zod.parse(a, c);
      if (c.direction === "backward") {
        const d = e._zod.parse({ value: a.value, issues: [] }, { ...c, skipChecks: !0 });
        return d instanceof Promise ? d.then((m) => i(m, a, c)) : i(d, a, c);
      }
      const l = e._zod.parse(a, c);
      if (l instanceof Promise) {
        if (c.async === !1)
          throw new qe();
        return l.then((d) => o(d, n, c));
      }
      return o(l, n, c);
    };
  }
  e["~standard"] = {
    validate: (o) => {
      try {
        const i = To(e, o);
        return i.success ? { value: i.data } : { issues: i.error?.issues };
      } catch {
        return Po(e, o).then((a) => a.success ? { value: a.data } : { issues: a.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  };
}), Qt = /* @__PURE__ */ u("$ZodString", (e, t) => {
  D.init(e, t), e._zod.pattern = [...e?._zod.bag?.patterns ?? []].pop() ?? la(e._zod.bag), e._zod.parse = (r, n) => {
    if (t.coerce)
      try {
        r.value = String(r.value);
      } catch {
      }
    return typeof r.value == "string" || r.issues.push({
      expected: "string",
      code: "invalid_type",
      input: r.value,
      inst: e
    }), r;
  };
}), L = /* @__PURE__ */ u("$ZodStringFormat", (e, t) => {
  It.init(e, t), Qt.init(e, t);
}), Ea = /* @__PURE__ */ u("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = Jo), L.init(e, t);
}), Za = /* @__PURE__ */ u("$ZodUUID", (e, t) => {
  if (t.version) {
    const n = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    }[t.version];
    if (n === void 0)
      throw new Error(`Invalid UUID version: "${t.version}"`);
    t.pattern ?? (t.pattern = zr(n));
  } else
    t.pattern ?? (t.pattern = zr());
  L.init(e, t);
}), Aa = /* @__PURE__ */ u("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = Ko), L.init(e, t);
}), Ta = /* @__PURE__ */ u("$ZodURL", (e, t) => {
  L.init(e, t), e._zod.check = (r) => {
    try {
      const n = r.value.trim(), o = new URL(n);
      t.hostname && (t.hostname.lastIndex = 0, t.hostname.test(o.hostname) || r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: oa.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      })), t.protocol && (t.protocol.lastIndex = 0, t.protocol.test(o.protocol.endsWith(":") ? o.protocol.slice(0, -1) : o.protocol) || r.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: r.value,
        inst: e,
        continue: !t.abort
      })), t.normalize ? r.value = o.href : r.value = n;
      return;
    } catch {
      r.issues.push({
        code: "invalid_format",
        format: "url",
        input: r.value,
        inst: e,
        continue: !t.abort
      });
    }
  };
}), Pa = /* @__PURE__ */ u("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = Ho()), L.init(e, t);
}), Ia = /* @__PURE__ */ u("$ZodNanoID", (e, t) => {
  t.pattern ?? (t.pattern = Wo), L.init(e, t);
}), ja = /* @__PURE__ */ u("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = Uo), L.init(e, t);
}), Oa = /* @__PURE__ */ u("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = Lo), L.init(e, t);
}), Da = /* @__PURE__ */ u("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = Vo), L.init(e, t);
}), Na = /* @__PURE__ */ u("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = Bo), L.init(e, t);
}), Ma = /* @__PURE__ */ u("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = qo), L.init(e, t);
}), Fa = /* @__PURE__ */ u("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = ca(t)), L.init(e, t);
}), Ga = /* @__PURE__ */ u("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = ia), L.init(e, t);
}), Ua = /* @__PURE__ */ u("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = sa(t)), L.init(e, t);
}), La = /* @__PURE__ */ u("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = Yo), L.init(e, t);
}), Va = /* @__PURE__ */ u("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = Qo), L.init(e, t), e._zod.onattach.push((r) => {
    const n = r._zod.bag;
    n.format = "ipv4";
  });
}), Ba = /* @__PURE__ */ u("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = ea), L.init(e, t), e._zod.onattach.push((r) => {
    const n = r._zod.bag;
    n.format = "ipv6";
  }), e._zod.check = (r) => {
    try {
      new URL(`http://[${r.value}]`);
    } catch {
      r.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: r.value,
        inst: e,
        continue: !t.abort
      });
    }
  };
}), qa = /* @__PURE__ */ u("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = ta), L.init(e, t);
}), Wa = /* @__PURE__ */ u("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = ra), L.init(e, t), e._zod.check = (r) => {
    const n = r.value.split("/");
    try {
      if (n.length !== 2)
        throw new Error();
      const [o, i] = n;
      if (!i)
        throw new Error();
      const a = Number(i);
      if (`${a}` !== i)
        throw new Error();
      if (a < 0 || a > 128)
        throw new Error();
      new URL(`http://[${o}]`);
    } catch {
      r.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: r.value,
        inst: e,
        continue: !t.abort
      });
    }
  };
});
function dn(e) {
  if (e === "")
    return !0;
  if (e.length % 4 !== 0)
    return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
const Ya = /* @__PURE__ */ u("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = na), L.init(e, t), e._zod.onattach.push((r) => {
    r._zod.bag.contentEncoding = "base64";
  }), e._zod.check = (r) => {
    dn(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function Ja(e) {
  if (!on.test(e))
    return !1;
  const t = e.replace(/[-_]/g, (n) => n === "-" ? "+" : "/"), r = t.padEnd(Math.ceil(t.length / 4) * 4, "=");
  return dn(r);
}
const Ka = /* @__PURE__ */ u("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = on), L.init(e, t), e._zod.onattach.push((r) => {
    r._zod.bag.contentEncoding = "base64url";
  }), e._zod.check = (r) => {
    Ja(r.value) || r.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Xa = /* @__PURE__ */ u("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = aa), L.init(e, t);
});
function Ha(e, t = null) {
  try {
    const r = e.split(".");
    if (r.length !== 3)
      return !1;
    const [n] = r;
    if (!n)
      return !1;
    const o = JSON.parse(atob(n));
    return !("typ" in o && o?.typ !== "JWT" || !o.alg || t && (!("alg" in o) || o.alg !== t));
  } catch {
    return !1;
  }
}
const Qa = /* @__PURE__ */ u("$ZodJWT", (e, t) => {
  L.init(e, t), e._zod.check = (r) => {
    Ha(r.value, t.alg) || r.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), pn = /* @__PURE__ */ u("$ZodNumber", (e, t) => {
  D.init(e, t), e._zod.pattern = e._zod.bag.pattern ?? da, e._zod.parse = (r, n) => {
    if (t.coerce)
      try {
        r.value = Number(r.value);
      } catch {
      }
    const o = r.value;
    if (typeof o == "number" && !Number.isNaN(o) && Number.isFinite(o))
      return r;
    const i = typeof o == "number" ? Number.isNaN(o) ? "NaN" : Number.isFinite(o) ? void 0 : "Infinity" : void 0;
    return r.issues.push({
      expected: "number",
      code: "invalid_type",
      input: o,
      inst: e,
      ...i ? { received: i } : {}
    }), r;
  };
}), ei = /* @__PURE__ */ u("$ZodNumber", (e, t) => {
  ga.init(e, t), pn.init(e, t);
}), ti = /* @__PURE__ */ u("$ZodBoolean", (e, t) => {
  D.init(e, t), e._zod.pattern = pa, e._zod.parse = (r, n) => {
    if (t.coerce)
      try {
        r.value = !!r.value;
      } catch {
      }
    const o = r.value;
    return typeof o == "boolean" || r.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input: o,
      inst: e
    }), r;
  };
}), ri = /* @__PURE__ */ u("$ZodAny", (e, t) => {
  D.init(e, t), e._zod.parse = (r) => r;
}), ni = /* @__PURE__ */ u("$ZodUnknown", (e, t) => {
  D.init(e, t), e._zod.parse = (r) => r;
}), oi = /* @__PURE__ */ u("$ZodNever", (e, t) => {
  D.init(e, t), e._zod.parse = (r, n) => (r.issues.push({
    expected: "never",
    code: "invalid_type",
    input: r.value,
    inst: e
  }), r);
}), ai = /* @__PURE__ */ u("$ZodDate", (e, t) => {
  D.init(e, t), e._zod.parse = (r, n) => {
    if (t.coerce)
      try {
        r.value = new Date(r.value);
      } catch {
      }
    const o = r.value, i = o instanceof Date;
    return i && !Number.isNaN(o.getTime()) || r.issues.push({
      expected: "date",
      code: "invalid_type",
      input: o,
      ...i ? { received: "Invalid Date" } : {},
      inst: e
    }), r;
  };
});
function Rr(e, t, r) {
  e.issues.length && t.issues.push(...Pe(r, e.issues)), t.value[r] = e.value;
}
const ii = /* @__PURE__ */ u("$ZodArray", (e, t) => {
  D.init(e, t), e._zod.parse = (r, n) => {
    const o = r.value;
    if (!Array.isArray(o))
      return r.issues.push({
        expected: "array",
        code: "invalid_type",
        input: o,
        inst: e
      }), r;
    r.value = Array(o.length);
    const i = [];
    for (let a = 0; a < o.length; a++) {
      const c = o[a], l = t.element._zod.run({
        value: c,
        issues: []
      }, n);
      l instanceof Promise ? i.push(l.then((d) => Rr(d, r, a))) : Rr(l, r, a);
    }
    return i.length ? Promise.all(i).then(() => r) : r;
  };
});
function xt(e, t, r, n) {
  e.issues.length && t.issues.push(...Pe(r, e.issues)), e.value === void 0 ? r in n && (t.value[r] = void 0) : t.value[r] = e.value;
}
function fn(e) {
  const t = Object.keys(e.shape);
  for (const n of t)
    if (!e.shape?.[n]?._zod?.traits?.has("$ZodType"))
      throw new Error(`Invalid element at key "${n}": expected a Zod schema`);
  const r = _o(e.shape);
  return {
    ...e,
    keys: t,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(r)
  };
}
function mn(e, t, r, n, o, i) {
  const a = [], c = o.keySet, l = o.catchall._zod, d = l.def.type;
  for (const m of Object.keys(t)) {
    if (c.has(m))
      continue;
    if (d === "never") {
      a.push(m);
      continue;
    }
    const _ = l.run({ value: t[m], issues: [] }, n);
    _ instanceof Promise ? e.push(_.then((R) => xt(R, r, m, t))) : xt(_, r, m, t);
  }
  return a.length && r.issues.push({
    code: "unrecognized_keys",
    keys: a,
    input: t,
    inst: i
  }), e.length ? Promise.all(e).then(() => r) : r;
}
const si = /* @__PURE__ */ u("$ZodObject", (e, t) => {
  if (D.init(e, t), !Object.getOwnPropertyDescriptor(t, "shape")?.get) {
    const c = t.shape;
    Object.defineProperty(t, "shape", {
      get: () => {
        const l = { ...c };
        return Object.defineProperty(t, "shape", {
          value: l
        }), l;
      }
    });
  }
  const n = Jt(() => fn(t));
  F(e._zod, "propValues", () => {
    const c = t.shape, l = {};
    for (const d in c) {
      const m = c[d]._zod;
      if (m.values) {
        l[d] ?? (l[d] = /* @__PURE__ */ new Set());
        for (const _ of m.values)
          l[d].add(_);
      }
    }
    return l;
  });
  const o = kt, i = t.catchall;
  let a;
  e._zod.parse = (c, l) => {
    a ?? (a = n.value);
    const d = c.value;
    if (!o(d))
      return c.issues.push({
        expected: "object",
        code: "invalid_type",
        input: d,
        inst: e
      }), c;
    c.value = {};
    const m = [], _ = a.shape;
    for (const R of a.keys) {
      const I = _[R]._zod.run({ value: d[R], issues: [] }, l);
      I instanceof Promise ? m.push(I.then((Y) => xt(Y, c, R, d))) : xt(I, c, R, d);
    }
    return i ? mn(m, d, c, l, n.value, e) : m.length ? Promise.all(m).then(() => c) : c;
  };
}), ci = /* @__PURE__ */ u("$ZodObjectJIT", (e, t) => {
  si.init(e, t);
  const r = e._zod.parse, n = Jt(() => fn(t)), o = (R) => {
    const P = new Sa(["shape", "payload", "ctx"]), I = n.value, Y = (ee) => {
      const K = _r(ee);
      return `shape[${K}]._zod.run({ value: input[${K}], issues: [] }, ctx)`;
    };
    P.write("const input = payload.value;");
    const re = /* @__PURE__ */ Object.create(null);
    let te = 0;
    for (const ee of I.keys)
      re[ee] = `key_${te++}`;
    P.write("const newResult = {};");
    for (const ee of I.keys) {
      const K = re[ee], ae = _r(ee);
      P.write(`const ${K} = ${Y(ee)};`), P.write(`
        if (${K}.issues.length) {
          payload.issues = payload.issues.concat(${K}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${ae}, ...iss.path] : [${ae}]
          })));
        }
        
        
        if (${K}.value === undefined) {
          if (${ae} in input) {
            newResult[${ae}] = undefined;
          }
        } else {
          newResult[${ae}] = ${K}.value;
        }
        
      `);
    }
    P.write("payload.value = newResult;"), P.write("return payload;");
    const B = P.compile();
    return (ee, K) => B(R, ee, K);
  };
  let i;
  const a = kt, c = !Qr.jitless, d = c && yo.value, m = t.catchall;
  let _;
  e._zod.parse = (R, P) => {
    _ ?? (_ = n.value);
    const I = R.value;
    return a(I) ? c && d && P?.async === !1 && P.jitless !== !0 ? (i || (i = o(t.shape)), R = i(R, P), m ? mn([], I, R, P, _, e) : R) : r(R, P) : (R.issues.push({
      expected: "object",
      code: "invalid_type",
      input: I,
      inst: e
    }), R);
  };
});
function Cr(e, t, r, n) {
  for (const i of e)
    if (i.issues.length === 0)
      return t.value = i.value, t;
  const o = e.filter((i) => !Ue(i));
  return o.length === 1 ? (t.value = o[0].value, o[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: r,
    errors: e.map((i) => i.issues.map((a) => ze(a, n, xe())))
  }), t);
}
const li = /* @__PURE__ */ u("$ZodUnion", (e, t) => {
  D.init(e, t), F(e._zod, "optin", () => t.options.some((o) => o._zod.optin === "optional") ? "optional" : void 0), F(e._zod, "optout", () => t.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0), F(e._zod, "values", () => {
    if (t.options.every((o) => o._zod.values))
      return new Set(t.options.flatMap((o) => Array.from(o._zod.values)));
  }), F(e._zod, "pattern", () => {
    if (t.options.every((o) => o._zod.pattern)) {
      const o = t.options.map((i) => i._zod.pattern);
      return new RegExp(`^(${o.map((i) => Xt(i.source)).join("|")})$`);
    }
  });
  const r = t.options.length === 1, n = t.options[0]._zod.run;
  e._zod.parse = (o, i) => {
    if (r)
      return n(o, i);
    let a = !1;
    const c = [];
    for (const l of t.options) {
      const d = l._zod.run({
        value: o.value,
        issues: []
      }, i);
      if (d instanceof Promise)
        c.push(d), a = !0;
      else {
        if (d.issues.length === 0)
          return d;
        c.push(d);
      }
    }
    return a ? Promise.all(c).then((l) => Cr(l, o, e, i)) : Cr(c, o, e, i);
  };
}), ui = /* @__PURE__ */ u("$ZodIntersection", (e, t) => {
  D.init(e, t), e._zod.parse = (r, n) => {
    const o = r.value, i = t.left._zod.run({ value: o, issues: [] }, n), a = t.right._zod.run({ value: o, issues: [] }, n);
    return i instanceof Promise || a instanceof Promise ? Promise.all([i, a]).then(([l, d]) => Sr(r, l, d)) : Sr(r, i, a);
  };
});
function Vt(e, t) {
  if (e === t)
    return { valid: !0, data: e };
  if (e instanceof Date && t instanceof Date && +e == +t)
    return { valid: !0, data: e };
  if (We(e) && We(t)) {
    const r = Object.keys(t), n = Object.keys(e).filter((i) => r.indexOf(i) !== -1), o = { ...e, ...t };
    for (const i of n) {
      const a = Vt(e[i], t[i]);
      if (!a.valid)
        return {
          valid: !1,
          mergeErrorPath: [i, ...a.mergeErrorPath]
        };
      o[i] = a.data;
    }
    return { valid: !0, data: o };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length)
      return { valid: !1, mergeErrorPath: [] };
    const r = [];
    for (let n = 0; n < e.length; n++) {
      const o = e[n], i = t[n], a = Vt(o, i);
      if (!a.valid)
        return {
          valid: !1,
          mergeErrorPath: [n, ...a.mergeErrorPath]
        };
      r.push(a.data);
    }
    return { valid: !0, data: r };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function Sr(e, t, r) {
  if (t.issues.length && e.issues.push(...t.issues), r.issues.length && e.issues.push(...r.issues), Ue(e))
    return e;
  const n = Vt(t.value, r.value);
  if (!n.valid)
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(n.mergeErrorPath)}`);
  return e.value = n.data, e;
}
const hn = /* @__PURE__ */ u("$ZodTuple", (e, t) => {
  D.init(e, t);
  const r = t.items, n = r.length - [...r].reverse().findIndex((o) => o._zod.optin !== "optional");
  e._zod.parse = (o, i) => {
    const a = o.value;
    if (!Array.isArray(a))
      return o.issues.push({
        input: a,
        inst: e,
        expected: "tuple",
        code: "invalid_type"
      }), o;
    o.value = [];
    const c = [];
    if (!t.rest) {
      const d = a.length > r.length, m = a.length < n - 1;
      if (d || m)
        return o.issues.push({
          ...d ? { code: "too_big", maximum: r.length } : { code: "too_small", minimum: r.length },
          input: a,
          inst: e,
          origin: "array"
        }), o;
    }
    let l = -1;
    for (const d of r) {
      if (l++, l >= a.length && l >= n)
        continue;
      const m = d._zod.run({
        value: a[l],
        issues: []
      }, i);
      m instanceof Promise ? c.push(m.then((_) => mt(_, o, l))) : mt(m, o, l);
    }
    if (t.rest) {
      const d = a.slice(r.length);
      for (const m of d) {
        l++;
        const _ = t.rest._zod.run({
          value: m,
          issues: []
        }, i);
        _ instanceof Promise ? c.push(_.then((R) => mt(R, o, l))) : mt(_, o, l);
      }
    }
    return c.length ? Promise.all(c).then(() => o) : o;
  };
});
function mt(e, t, r) {
  e.issues.length && t.issues.push(...Pe(r, e.issues)), t.value[r] = e.value;
}
const di = /* @__PURE__ */ u("$ZodRecord", (e, t) => {
  D.init(e, t), e._zod.parse = (r, n) => {
    const o = r.value;
    if (!We(o))
      return r.issues.push({
        expected: "record",
        code: "invalid_type",
        input: o,
        inst: e
      }), r;
    const i = [];
    if (t.keyType._zod.values) {
      const a = t.keyType._zod.values;
      r.value = {};
      for (const l of a)
        if (typeof l == "string" || typeof l == "number" || typeof l == "symbol") {
          const d = t.valueType._zod.run({ value: o[l], issues: [] }, n);
          d instanceof Promise ? i.push(d.then((m) => {
            m.issues.length && r.issues.push(...Pe(l, m.issues)), r.value[l] = m.value;
          })) : (d.issues.length && r.issues.push(...Pe(l, d.issues)), r.value[l] = d.value);
        }
      let c;
      for (const l in o)
        a.has(l) || (c = c ?? [], c.push(l));
      c && c.length > 0 && r.issues.push({
        code: "unrecognized_keys",
        input: o,
        inst: e,
        keys: c
      });
    } else {
      r.value = {};
      for (const a of Reflect.ownKeys(o)) {
        if (a === "__proto__")
          continue;
        const c = t.keyType._zod.run({ value: a, issues: [] }, n);
        if (c instanceof Promise)
          throw new Error("Async schemas not supported in object keys currently");
        if (c.issues.length) {
          r.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: c.issues.map((d) => ze(d, n, xe())),
            input: a,
            path: [a],
            inst: e
          }), r.value[c.value] = c.value;
          continue;
        }
        const l = t.valueType._zod.run({ value: o[a], issues: [] }, n);
        l instanceof Promise ? i.push(l.then((d) => {
          d.issues.length && r.issues.push(...Pe(a, d.issues)), r.value[c.value] = d.value;
        })) : (l.issues.length && r.issues.push(...Pe(a, l.issues)), r.value[c.value] = l.value);
      }
    }
    return i.length ? Promise.all(i).then(() => r) : r;
  };
}), pi = /* @__PURE__ */ u("$ZodEnum", (e, t) => {
  D.init(e, t);
  const r = bo(t.entries), n = new Set(r);
  e._zod.values = n, e._zod.pattern = new RegExp(`^(${r.filter((o) => wo.has(typeof o)).map((o) => typeof o == "string" ? Ye(o) : o.toString()).join("|")})$`), e._zod.parse = (o, i) => {
    const a = o.value;
    return n.has(a) || o.issues.push({
      code: "invalid_value",
      values: r,
      input: a,
      inst: e
    }), o;
  };
}), fi = /* @__PURE__ */ u("$ZodLiteral", (e, t) => {
  if (D.init(e, t), t.values.length === 0)
    throw new Error("Cannot create literal schema with no valid values");
  e._zod.values = new Set(t.values), e._zod.pattern = new RegExp(`^(${t.values.map((r) => typeof r == "string" ? Ye(r) : r ? Ye(r.toString()) : String(r)).join("|")})$`), e._zod.parse = (r, n) => {
    const o = r.value;
    return e._zod.values.has(o) || r.issues.push({
      code: "invalid_value",
      values: t.values,
      input: o,
      inst: e
    }), r;
  };
}), mi = /* @__PURE__ */ u("$ZodTransform", (e, t) => {
  D.init(e, t), e._zod.parse = (r, n) => {
    if (n.direction === "backward")
      throw new Hr(e.constructor.name);
    const o = t.transform(r.value, r);
    if (n.async)
      return (o instanceof Promise ? o : Promise.resolve(o)).then((a) => (r.value = a, r));
    if (o instanceof Promise)
      throw new qe();
    return r.value = o, r;
  };
});
function $r(e, t) {
  return e.issues.length && t === void 0 ? { issues: [], value: void 0 } : e;
}
const hi = /* @__PURE__ */ u("$ZodOptional", (e, t) => {
  D.init(e, t), e._zod.optin = "optional", e._zod.optout = "optional", F(e._zod, "values", () => t.innerType._zod.values ? /* @__PURE__ */ new Set([...t.innerType._zod.values, void 0]) : void 0), F(e._zod, "pattern", () => {
    const r = t.innerType._zod.pattern;
    return r ? new RegExp(`^(${Xt(r.source)})?$`) : void 0;
  }), e._zod.parse = (r, n) => {
    if (t.innerType._zod.optin === "optional") {
      const o = t.innerType._zod.run(r, n);
      return o instanceof Promise ? o.then((i) => $r(i, r.value)) : $r(o, r.value);
    }
    return r.value === void 0 ? r : t.innerType._zod.run(r, n);
  };
}), gi = /* @__PURE__ */ u("$ZodNullable", (e, t) => {
  D.init(e, t), F(e._zod, "optin", () => t.innerType._zod.optin), F(e._zod, "optout", () => t.innerType._zod.optout), F(e._zod, "pattern", () => {
    const r = t.innerType._zod.pattern;
    return r ? new RegExp(`^(${Xt(r.source)}|null)$`) : void 0;
  }), F(e._zod, "values", () => t.innerType._zod.values ? /* @__PURE__ */ new Set([...t.innerType._zod.values, null]) : void 0), e._zod.parse = (r, n) => r.value === null ? r : t.innerType._zod.run(r, n);
}), bi = /* @__PURE__ */ u("$ZodDefault", (e, t) => {
  D.init(e, t), e._zod.optin = "optional", F(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward")
      return t.innerType._zod.run(r, n);
    if (r.value === void 0)
      return r.value = t.defaultValue, r;
    const o = t.innerType._zod.run(r, n);
    return o instanceof Promise ? o.then((i) => Er(i, t)) : Er(o, t);
  };
});
function Er(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
const vi = /* @__PURE__ */ u("$ZodPrefault", (e, t) => {
  D.init(e, t), e._zod.optin = "optional", F(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (r, n) => (n.direction === "backward" || r.value === void 0 && (r.value = t.defaultValue), t.innerType._zod.run(r, n));
}), yi = /* @__PURE__ */ u("$ZodNonOptional", (e, t) => {
  D.init(e, t), F(e._zod, "values", () => {
    const r = t.innerType._zod.values;
    return r ? new Set([...r].filter((n) => n !== void 0)) : void 0;
  }), e._zod.parse = (r, n) => {
    const o = t.innerType._zod.run(r, n);
    return o instanceof Promise ? o.then((i) => Zr(i, e)) : Zr(o, e);
  };
});
function Zr(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
const wi = /* @__PURE__ */ u("$ZodCatch", (e, t) => {
  D.init(e, t), F(e._zod, "optin", () => t.innerType._zod.optin), F(e._zod, "optout", () => t.innerType._zod.optout), F(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (r, n) => {
    if (n.direction === "backward")
      return t.innerType._zod.run(r, n);
    const o = t.innerType._zod.run(r, n);
    return o instanceof Promise ? o.then((i) => (r.value = i.value, i.issues.length && (r.value = t.catchValue({
      ...r,
      error: {
        issues: i.issues.map((a) => ze(a, n, xe()))
      },
      input: r.value
    }), r.issues = []), r)) : (r.value = o.value, o.issues.length && (r.value = t.catchValue({
      ...r,
      error: {
        issues: o.issues.map((i) => ze(i, n, xe()))
      },
      input: r.value
    }), r.issues = []), r);
  };
}), _i = /* @__PURE__ */ u("$ZodPipe", (e, t) => {
  D.init(e, t), F(e._zod, "values", () => t.in._zod.values), F(e._zod, "optin", () => t.in._zod.optin), F(e._zod, "optout", () => t.out._zod.optout), F(e._zod, "propValues", () => t.in._zod.propValues), e._zod.parse = (r, n) => {
    if (n.direction === "backward") {
      const i = t.out._zod.run(r, n);
      return i instanceof Promise ? i.then((a) => ht(a, t.in, n)) : ht(i, t.in, n);
    }
    const o = t.in._zod.run(r, n);
    return o instanceof Promise ? o.then((i) => ht(i, t.out, n)) : ht(o, t.out, n);
  };
});
function ht(e, t, r) {
  return e.issues.length ? (e.aborted = !0, e) : t._zod.run({ value: e.value, issues: e.issues }, r);
}
const ki = /* @__PURE__ */ u("$ZodReadonly", (e, t) => {
  D.init(e, t), F(e._zod, "propValues", () => t.innerType._zod.propValues), F(e._zod, "values", () => t.innerType._zod.values), F(e._zod, "optin", () => t.innerType._zod.optin), F(e._zod, "optout", () => t.innerType._zod.optout), e._zod.parse = (r, n) => {
    if (n.direction === "backward")
      return t.innerType._zod.run(r, n);
    const o = t.innerType._zod.run(r, n);
    return o instanceof Promise ? o.then(Ar) : Ar(o);
  };
});
function Ar(e) {
  return e.value = Object.freeze(e.value), e;
}
const xi = /* @__PURE__ */ u("$ZodFunction", (e, t) => (D.init(e, t), e._def = t, e._zod.def = t, e.implement = (r) => {
  if (typeof r != "function")
    throw new Error("implement() must be called with a function");
  return function(...n) {
    const o = e._def.input ? kr(e._def.input, n) : n, i = Reflect.apply(r, this, o);
    return e._def.output ? kr(e._def.output, i) : i;
  };
}, e.implementAsync = (r) => {
  if (typeof r != "function")
    throw new Error("implementAsync() must be called with a function");
  return async function(...n) {
    const o = e._def.input ? await xr(e._def.input, n) : n, i = await Reflect.apply(r, this, o);
    return e._def.output ? await xr(e._def.output, i) : i;
  };
}, e._zod.parse = (r, n) => typeof r.value != "function" ? (r.issues.push({
  code: "invalid_type",
  expected: "function",
  input: r.value,
  inst: e
}), r) : (e._def.output && e._def.output._zod.def.type === "promise" ? r.value = e.implementAsync(r.value) : r.value = e.implement(r.value), r), e.input = (...r) => {
  const n = e.constructor;
  return Array.isArray(r[0]) ? new n({
    type: "function",
    input: new hn({
      type: "tuple",
      items: r[0],
      rest: r[1]
    }),
    output: e._def.output
  }) : new n({
    type: "function",
    input: r[0],
    output: e._def.output
  });
}, e.output = (r) => {
  const n = e.constructor;
  return new n({
    type: "function",
    input: e._def.input,
    output: r
  });
}, e)), zi = /* @__PURE__ */ u("$ZodCustom", (e, t) => {
  se.init(e, t), D.init(e, t), e._zod.parse = (r, n) => r, e._zod.check = (r) => {
    const n = r.value, o = t.fn(n);
    if (o instanceof Promise)
      return o.then((i) => Tr(i, r, n, e));
    Tr(o, r, n, e);
  };
});
function Tr(e, t, r, n) {
  if (!e) {
    const o = {
      code: "custom",
      input: r,
      inst: n,
      // incorporates params.error into issue reporting
      path: [...n._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !n._zod.def.abort
      // params: inst._zod.def.params,
    };
    n._zod.def.params && (o.params = n._zod.def.params), t.issues.push(it(o));
  }
}
class Ri {
  constructor() {
    this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
  }
  add(t, ...r) {
    const n = r[0];
    if (this._map.set(t, n), n && typeof n == "object" && "id" in n) {
      if (this._idmap.has(n.id))
        throw new Error(`ID ${n.id} already exists in the registry`);
      this._idmap.set(n.id, t);
    }
    return this;
  }
  clear() {
    return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
  }
  remove(t) {
    const r = this._map.get(t);
    return r && typeof r == "object" && "id" in r && this._idmap.delete(r.id), this._map.delete(t), this;
  }
  get(t) {
    const r = t._zod.parent;
    if (r) {
      const n = { ...this.get(r) ?? {} };
      delete n.id;
      const o = { ...n, ...this._map.get(t) };
      return Object.keys(o).length ? o : void 0;
    }
    return this._map.get(t);
  }
  has(t) {
    return this._map.has(t);
  }
}
function Ci() {
  return new Ri();
}
const gt = /* @__PURE__ */ Ci();
function Si(e, t) {
  return new e({
    type: "string",
    ...v(t)
  });
}
function $i(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...v(t)
  });
}
function Pr(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...v(t)
  });
}
function Ei(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...v(t)
  });
}
function Zi(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...v(t)
  });
}
function Ai(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...v(t)
  });
}
function Ti(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...v(t)
  });
}
function Pi(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...v(t)
  });
}
function Ii(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...v(t)
  });
}
function ji(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...v(t)
  });
}
function Oi(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...v(t)
  });
}
function Di(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...v(t)
  });
}
function Ni(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...v(t)
  });
}
function Mi(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...v(t)
  });
}
function Fi(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...v(t)
  });
}
function Gi(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...v(t)
  });
}
function Ui(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...v(t)
  });
}
function Li(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...v(t)
  });
}
function Vi(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...v(t)
  });
}
function Bi(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...v(t)
  });
}
function qi(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...v(t)
  });
}
function Wi(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...v(t)
  });
}
function Yi(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...v(t)
  });
}
function Ji(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...v(t)
  });
}
function Ki(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...v(t)
  });
}
function Xi(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...v(t)
  });
}
function Hi(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...v(t)
  });
}
function Qi(e, t) {
  return new e({
    type: "number",
    checks: [],
    ...v(t)
  });
}
function Su(e, t) {
  return new e({
    type: "number",
    coerce: !0,
    checks: [],
    ...v(t)
  });
}
function es(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...v(t)
  });
}
function ts(e, t) {
  return new e({
    type: "boolean",
    ...v(t)
  });
}
function rs(e) {
  return new e({
    type: "any"
  });
}
function ns(e) {
  return new e({
    type: "unknown"
  });
}
function os(e, t) {
  return new e({
    type: "never",
    ...v(t)
  });
}
function as(e, t) {
  return new e({
    type: "date",
    ...v(t)
  });
}
function Ir(e, t) {
  return new ln({
    check: "less_than",
    ...v(t),
    value: e,
    inclusive: !1
  });
}
function wt(e, t) {
  return new ln({
    check: "less_than",
    ...v(t),
    value: e,
    inclusive: !0
  });
}
function jr(e, t) {
  return new un({
    check: "greater_than",
    ...v(t),
    value: e,
    inclusive: !1
  });
}
function _t(e, t) {
  return new un({
    check: "greater_than",
    ...v(t),
    value: e,
    inclusive: !0
  });
}
function Or(e, t) {
  return new ha({
    check: "multiple_of",
    ...v(t),
    value: e
  });
}
function gn(e, t) {
  return new ba({
    check: "max_length",
    ...v(t),
    maximum: e
  });
}
function zt(e, t) {
  return new va({
    check: "min_length",
    ...v(t),
    minimum: e
  });
}
function bn(e, t) {
  return new ya({
    check: "length_equals",
    ...v(t),
    length: e
  });
}
function is(e, t) {
  return new wa({
    check: "string_format",
    format: "regex",
    ...v(t),
    pattern: e
  });
}
function ss(e) {
  return new _a({
    check: "string_format",
    format: "lowercase",
    ...v(e)
  });
}
function cs(e) {
  return new ka({
    check: "string_format",
    format: "uppercase",
    ...v(e)
  });
}
function ls(e, t) {
  return new xa({
    check: "string_format",
    format: "includes",
    ...v(t),
    includes: e
  });
}
function us(e, t) {
  return new za({
    check: "string_format",
    format: "starts_with",
    ...v(t),
    prefix: e
  });
}
function ds(e, t) {
  return new Ra({
    check: "string_format",
    format: "ends_with",
    ...v(t),
    suffix: e
  });
}
function st(e) {
  return new Ca({
    check: "overwrite",
    tx: e
  });
}
function ps(e) {
  return st((t) => t.normalize(e));
}
function fs() {
  return st((e) => e.trim());
}
function ms() {
  return st((e) => e.toLowerCase());
}
function hs() {
  return st((e) => e.toUpperCase());
}
function gs(e, t, r) {
  return new e({
    type: "array",
    element: t,
    // get element() {
    //   return element;
    // },
    ...v(r)
  });
}
function bs(e, t, r) {
  const n = v(r);
  return n.abort ?? (n.abort = !0), new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...n
  });
}
function vs(e, t, r) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...v(r)
  });
}
function ys(e) {
  const t = ws((r) => (r.addIssue = (n) => {
    if (typeof n == "string")
      r.issues.push(it(n, r.value, t._zod.def));
    else {
      const o = n;
      o.fatal && (o.continue = !1), o.code ?? (o.code = "custom"), o.input ?? (o.input = r.value), o.inst ?? (o.inst = t), o.continue ?? (o.continue = !t._zod.def.abort), r.issues.push(it(o));
    }
  }, e(r.value, r)));
  return t;
}
function ws(e, t) {
  const r = new se({
    check: "custom",
    ...v(t)
  });
  return r._zod.check = e, r;
}
const _s = /* @__PURE__ */ u("ZodISODateTime", (e, t) => {
  Fa.init(e, t), V.init(e, t);
});
function ks(e) {
  return Ji(_s, e);
}
const xs = /* @__PURE__ */ u("ZodISODate", (e, t) => {
  Ga.init(e, t), V.init(e, t);
});
function zs(e) {
  return Ki(xs, e);
}
const Rs = /* @__PURE__ */ u("ZodISOTime", (e, t) => {
  Ua.init(e, t), V.init(e, t);
});
function Cs(e) {
  return Xi(Rs, e);
}
const Ss = /* @__PURE__ */ u("ZodISODuration", (e, t) => {
  La.init(e, t), V.init(e, t);
});
function $s(e) {
  return Hi(Ss, e);
}
const vn = (e, t) => {
  nn.init(e, t), e.name = "ZodError", Object.defineProperties(e, {
    format: {
      value: (r) => Ao(e, r)
      // enumerable: false,
    },
    flatten: {
      value: (r) => Zo(e, r)
      // enumerable: false,
    },
    addIssue: {
      value: (r) => {
        e.issues.push(r), e.message = JSON.stringify(e.issues, Lt, 2);
      }
      // enumerable: false,
    },
    addIssues: {
      value: (r) => {
        e.issues.push(...r), e.message = JSON.stringify(e.issues, Lt, 2);
      }
      // enumerable: false,
    },
    isEmpty: {
      get() {
        return e.issues.length === 0;
      }
      // enumerable: false,
    }
  });
}, Es = u("ZodError", vn), pe = u("ZodError", vn, {
  Parent: Error
}), Zs = /* @__PURE__ */ Zt(pe), As = /* @__PURE__ */ At(pe), Ts = /* @__PURE__ */ Tt(pe), Ps = /* @__PURE__ */ Pt(pe), Is = /* @__PURE__ */ Io(pe), js = /* @__PURE__ */ jo(pe), Os = /* @__PURE__ */ Oo(pe), Ds = /* @__PURE__ */ Do(pe), Ns = /* @__PURE__ */ No(pe), Ms = /* @__PURE__ */ Mo(pe), Fs = /* @__PURE__ */ Fo(pe), Gs = /* @__PURE__ */ Go(pe), U = /* @__PURE__ */ u("ZodType", (e, t) => (D.init(e, t), e.def = t, e.type = t.type, Object.defineProperty(e, "_def", { value: t }), e.check = (...r) => e.clone(je(t, {
  checks: [
    ...t.checks ?? [],
    ...r.map((n) => typeof n == "function" ? { _zod: { check: n, def: { check: "custom" }, onattach: [] } } : n)
  ]
})), e.clone = (r, n) => Re(e, r, n), e.brand = () => e, e.register = ((r, n) => (r.add(e, n), e)), e.parse = (r, n) => Zs(e, r, n, { callee: e.parse }), e.safeParse = (r, n) => Ts(e, r, n), e.parseAsync = async (r, n) => As(e, r, n, { callee: e.parseAsync }), e.safeParseAsync = async (r, n) => Ps(e, r, n), e.spa = e.safeParseAsync, e.encode = (r, n) => Is(e, r, n), e.decode = (r, n) => js(e, r, n), e.encodeAsync = async (r, n) => Os(e, r, n), e.decodeAsync = async (r, n) => Ds(e, r, n), e.safeEncode = (r, n) => Ns(e, r, n), e.safeDecode = (r, n) => Ms(e, r, n), e.safeEncodeAsync = async (r, n) => Fs(e, r, n), e.safeDecodeAsync = async (r, n) => Gs(e, r, n), e.refine = (r, n) => e.check(Dc(r, n)), e.superRefine = (r) => e.check(Nc(r)), e.overwrite = (r) => e.check(st(r)), e.optional = () => Mr(e), e.nullable = () => Fr(e), e.nullish = () => Mr(Fr(e)), e.nonoptional = (r) => Ec(e, r), e.array = () => T(e), e.or = (r) => we([e, r]), e.and = (r) => bc(e, r), e.transform = (r) => Gr(e, xc(r)), e.default = (r) => Cc(e, r), e.prefault = (r) => $c(e, r), e.catch = (r) => Ac(e, r), e.pipe = (r) => Gr(e, r), e.readonly = () => Ic(e), e.describe = (r) => {
  const n = e.clone();
  return gt.add(n, { description: r }), n;
}, Object.defineProperty(e, "description", {
  get() {
    return gt.get(e)?.description;
  },
  configurable: !0
}), e.meta = (...r) => {
  if (r.length === 0)
    return gt.get(e);
  const n = e.clone();
  return gt.add(n, r[0]), n;
}, e.isOptional = () => e.safeParse(void 0).success, e.isNullable = () => e.safeParse(null).success, e)), yn = /* @__PURE__ */ u("_ZodString", (e, t) => {
  Qt.init(e, t), U.init(e, t);
  const r = e._zod.bag;
  e.format = r.format ?? null, e.minLength = r.minimum ?? null, e.maxLength = r.maximum ?? null, e.regex = (...n) => e.check(is(...n)), e.includes = (...n) => e.check(ls(...n)), e.startsWith = (...n) => e.check(us(...n)), e.endsWith = (...n) => e.check(ds(...n)), e.min = (...n) => e.check(zt(...n)), e.max = (...n) => e.check(gn(...n)), e.length = (...n) => e.check(bn(...n)), e.nonempty = (...n) => e.check(zt(1, ...n)), e.lowercase = (n) => e.check(ss(n)), e.uppercase = (n) => e.check(cs(n)), e.trim = () => e.check(fs()), e.normalize = (...n) => e.check(ps(...n)), e.toLowerCase = () => e.check(ms()), e.toUpperCase = () => e.check(hs());
}), Us = /* @__PURE__ */ u("ZodString", (e, t) => {
  Qt.init(e, t), yn.init(e, t), e.email = (r) => e.check($i(Ls, r)), e.url = (r) => e.check(Pi(Vs, r)), e.jwt = (r) => e.check(Yi(ac, r)), e.emoji = (r) => e.check(Ii(Bs, r)), e.guid = (r) => e.check(Pr(Dr, r)), e.uuid = (r) => e.check(Ei(bt, r)), e.uuidv4 = (r) => e.check(Zi(bt, r)), e.uuidv6 = (r) => e.check(Ai(bt, r)), e.uuidv7 = (r) => e.check(Ti(bt, r)), e.nanoid = (r) => e.check(ji(qs, r)), e.guid = (r) => e.check(Pr(Dr, r)), e.cuid = (r) => e.check(Oi(Ws, r)), e.cuid2 = (r) => e.check(Di(Ys, r)), e.ulid = (r) => e.check(Ni(Js, r)), e.base64 = (r) => e.check(Bi(rc, r)), e.base64url = (r) => e.check(qi(nc, r)), e.xid = (r) => e.check(Mi(Ks, r)), e.ksuid = (r) => e.check(Fi(Xs, r)), e.ipv4 = (r) => e.check(Gi(Hs, r)), e.ipv6 = (r) => e.check(Ui(Qs, r)), e.cidrv4 = (r) => e.check(Li(ec, r)), e.cidrv6 = (r) => e.check(Vi(tc, r)), e.e164 = (r) => e.check(Wi(oc, r)), e.datetime = (r) => e.check(ks(r)), e.date = (r) => e.check(zs(r)), e.time = (r) => e.check(Cs(r)), e.duration = (r) => e.check($s(r));
});
function p(e) {
  return Si(Us, e);
}
const V = /* @__PURE__ */ u("ZodStringFormat", (e, t) => {
  L.init(e, t), yn.init(e, t);
}), Ls = /* @__PURE__ */ u("ZodEmail", (e, t) => {
  Aa.init(e, t), V.init(e, t);
}), Dr = /* @__PURE__ */ u("ZodGUID", (e, t) => {
  Ea.init(e, t), V.init(e, t);
}), bt = /* @__PURE__ */ u("ZodUUID", (e, t) => {
  Za.init(e, t), V.init(e, t);
}), Vs = /* @__PURE__ */ u("ZodURL", (e, t) => {
  Ta.init(e, t), V.init(e, t);
}), Bs = /* @__PURE__ */ u("ZodEmoji", (e, t) => {
  Pa.init(e, t), V.init(e, t);
}), qs = /* @__PURE__ */ u("ZodNanoID", (e, t) => {
  Ia.init(e, t), V.init(e, t);
}), Ws = /* @__PURE__ */ u("ZodCUID", (e, t) => {
  ja.init(e, t), V.init(e, t);
}), Ys = /* @__PURE__ */ u("ZodCUID2", (e, t) => {
  Oa.init(e, t), V.init(e, t);
}), Js = /* @__PURE__ */ u("ZodULID", (e, t) => {
  Da.init(e, t), V.init(e, t);
}), Ks = /* @__PURE__ */ u("ZodXID", (e, t) => {
  Na.init(e, t), V.init(e, t);
}), Xs = /* @__PURE__ */ u("ZodKSUID", (e, t) => {
  Ma.init(e, t), V.init(e, t);
}), Hs = /* @__PURE__ */ u("ZodIPv4", (e, t) => {
  Va.init(e, t), V.init(e, t);
}), Qs = /* @__PURE__ */ u("ZodIPv6", (e, t) => {
  Ba.init(e, t), V.init(e, t);
}), ec = /* @__PURE__ */ u("ZodCIDRv4", (e, t) => {
  qa.init(e, t), V.init(e, t);
}), tc = /* @__PURE__ */ u("ZodCIDRv6", (e, t) => {
  Wa.init(e, t), V.init(e, t);
}), rc = /* @__PURE__ */ u("ZodBase64", (e, t) => {
  Ya.init(e, t), V.init(e, t);
}), nc = /* @__PURE__ */ u("ZodBase64URL", (e, t) => {
  Ka.init(e, t), V.init(e, t);
}), oc = /* @__PURE__ */ u("ZodE164", (e, t) => {
  Xa.init(e, t), V.init(e, t);
}), ac = /* @__PURE__ */ u("ZodJWT", (e, t) => {
  Qa.init(e, t), V.init(e, t);
}), wn = /* @__PURE__ */ u("ZodNumber", (e, t) => {
  pn.init(e, t), U.init(e, t), e.gt = (n, o) => e.check(jr(n, o)), e.gte = (n, o) => e.check(_t(n, o)), e.min = (n, o) => e.check(_t(n, o)), e.lt = (n, o) => e.check(Ir(n, o)), e.lte = (n, o) => e.check(wt(n, o)), e.max = (n, o) => e.check(wt(n, o)), e.int = (n) => e.check(Nr(n)), e.safe = (n) => e.check(Nr(n)), e.positive = (n) => e.check(jr(0, n)), e.nonnegative = (n) => e.check(_t(0, n)), e.negative = (n) => e.check(Ir(0, n)), e.nonpositive = (n) => e.check(wt(0, n)), e.multipleOf = (n, o) => e.check(Or(n, o)), e.step = (n, o) => e.check(Or(n, o)), e.finite = () => e;
  const r = e._zod.bag;
  e.minValue = Math.max(r.minimum ?? Number.NEGATIVE_INFINITY, r.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null, e.maxValue = Math.min(r.maximum ?? Number.POSITIVE_INFINITY, r.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null, e.isInt = (r.format ?? "").includes("int") || Number.isSafeInteger(r.multipleOf ?? 0.5), e.isFinite = !0, e.format = r.format ?? null;
});
function G(e) {
  return Qi(wn, e);
}
const ic = /* @__PURE__ */ u("ZodNumberFormat", (e, t) => {
  ei.init(e, t), wn.init(e, t);
});
function Nr(e) {
  return es(ic, e);
}
const sc = /* @__PURE__ */ u("ZodBoolean", (e, t) => {
  ti.init(e, t), U.init(e, t);
});
function y(e) {
  return ts(sc, e);
}
const cc = /* @__PURE__ */ u("ZodAny", (e, t) => {
  ri.init(e, t), U.init(e, t);
});
function M() {
  return rs(cc);
}
const lc = /* @__PURE__ */ u("ZodUnknown", (e, t) => {
  ni.init(e, t), U.init(e, t);
});
function he() {
  return ns(lc);
}
const uc = /* @__PURE__ */ u("ZodNever", (e, t) => {
  oi.init(e, t), U.init(e, t);
});
function dc(e) {
  return os(uc, e);
}
const pc = /* @__PURE__ */ u("ZodDate", (e, t) => {
  ai.init(e, t), U.init(e, t), e.min = (n, o) => e.check(_t(n, o)), e.max = (n, o) => e.check(wt(n, o));
  const r = e._zod.bag;
  e.minDate = r.minimum ? new Date(r.minimum) : null, e.maxDate = r.maximum ? new Date(r.maximum) : null;
});
function $u(e) {
  return as(pc, e);
}
const fc = /* @__PURE__ */ u("ZodArray", (e, t) => {
  ii.init(e, t), U.init(e, t), e.element = t.element, e.min = (r, n) => e.check(zt(r, n)), e.nonempty = (r) => e.check(zt(1, r)), e.max = (r, n) => e.check(gn(r, n)), e.length = (r, n) => e.check(bn(r, n)), e.unwrap = () => e.element;
});
function T(e, t) {
  return gs(fc, e, t);
}
const mc = /* @__PURE__ */ u("ZodObject", (e, t) => {
  ci.init(e, t), U.init(e, t), F(e, "shape", () => t.shape), e.keyof = () => Z(Object.keys(e._zod.def.shape)), e.catchall = (r) => e.clone({ ...e._zod.def, catchall: r }), e.passthrough = () => e.clone({ ...e._zod.def, catchall: he() }), e.loose = () => e.clone({ ...e._zod.def, catchall: he() }), e.strict = () => e.clone({ ...e._zod.def, catchall: dc() }), e.strip = () => e.clone({ ...e._zod.def, catchall: void 0 }), e.extend = (r) => Ro(e, r), e.safeExtend = (r) => Co(e, r), e.merge = (r) => So(e, r), e.pick = (r) => xo(e, r), e.omit = (r) => zo(e, r), e.partial = (...r) => $o(_n, e, r[0]), e.required = (...r) => Eo(kn, e, r[0]);
});
function O(e, t) {
  const r = {
    type: "object",
    shape: e ?? {},
    ...v(t)
  };
  return new mc(r);
}
const hc = /* @__PURE__ */ u("ZodUnion", (e, t) => {
  li.init(e, t), U.init(e, t), e.options = t.options;
});
function we(e, t) {
  return new hc({
    type: "union",
    options: e,
    ...v(t)
  });
}
const gc = /* @__PURE__ */ u("ZodIntersection", (e, t) => {
  ui.init(e, t), U.init(e, t);
});
function bc(e, t) {
  return new gc({
    type: "intersection",
    left: e,
    right: t
  });
}
const vc = /* @__PURE__ */ u("ZodTuple", (e, t) => {
  hn.init(e, t), U.init(e, t), e.rest = (r) => e.clone({
    ...e._zod.def,
    rest: r
  });
});
function yc(e, t, r) {
  const n = t instanceof D, o = n ? r : t, i = n ? t : null;
  return new vc({
    type: "tuple",
    items: e,
    rest: i,
    ...v(o)
  });
}
const wc = /* @__PURE__ */ u("ZodRecord", (e, t) => {
  di.init(e, t), U.init(e, t), e.keyType = t.keyType, e.valueType = t.valueType;
});
function er(e, t, r) {
  return new wc({
    type: "record",
    keyType: e,
    valueType: t,
    ...v(r)
  });
}
const Bt = /* @__PURE__ */ u("ZodEnum", (e, t) => {
  pi.init(e, t), U.init(e, t), e.enum = t.entries, e.options = Object.values(t.entries);
  const r = new Set(Object.keys(t.entries));
  e.extract = (n, o) => {
    const i = {};
    for (const a of n)
      if (r.has(a))
        i[a] = t.entries[a];
      else
        throw new Error(`Key ${a} not found in enum`);
    return new Bt({
      ...t,
      checks: [],
      ...v(o),
      entries: i
    });
  }, e.exclude = (n, o) => {
    const i = { ...t.entries };
    for (const a of n)
      if (r.has(a))
        delete i[a];
      else
        throw new Error(`Key ${a} not found in enum`);
    return new Bt({
      ...t,
      checks: [],
      ...v(o),
      entries: i
    });
  };
});
function Z(e, t) {
  const r = Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e;
  return new Bt({
    type: "enum",
    entries: r,
    ...v(t)
  });
}
const _c = /* @__PURE__ */ u("ZodLiteral", (e, t) => {
  fi.init(e, t), U.init(e, t), e.values = new Set(t.values), Object.defineProperty(e, "value", {
    get() {
      if (t.values.length > 1)
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      return t.values[0];
    }
  });
});
function k(e, t) {
  return new _c({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...v(t)
  });
}
const kc = /* @__PURE__ */ u("ZodTransform", (e, t) => {
  mi.init(e, t), U.init(e, t), e._zod.parse = (r, n) => {
    if (n.direction === "backward")
      throw new Hr(e.constructor.name);
    r.addIssue = (i) => {
      if (typeof i == "string")
        r.issues.push(it(i, r.value, t));
      else {
        const a = i;
        a.fatal && (a.continue = !1), a.code ?? (a.code = "custom"), a.input ?? (a.input = r.value), a.inst ?? (a.inst = e), r.issues.push(it(a));
      }
    };
    const o = t.transform(r.value, r);
    return o instanceof Promise ? o.then((i) => (r.value = i, r)) : (r.value = o, r);
  };
});
function xc(e) {
  return new kc({
    type: "transform",
    transform: e
  });
}
const _n = /* @__PURE__ */ u("ZodOptional", (e, t) => {
  hi.init(e, t), U.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function Mr(e) {
  return new _n({
    type: "optional",
    innerType: e
  });
}
const zc = /* @__PURE__ */ u("ZodNullable", (e, t) => {
  gi.init(e, t), U.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function Fr(e) {
  return new zc({
    type: "nullable",
    innerType: e
  });
}
const Rc = /* @__PURE__ */ u("ZodDefault", (e, t) => {
  bi.init(e, t), U.init(e, t), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function Cc(e, t) {
  return new Rc({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : tn(t);
    }
  });
}
const Sc = /* @__PURE__ */ u("ZodPrefault", (e, t) => {
  vi.init(e, t), U.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function $c(e, t) {
  return new Sc({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : tn(t);
    }
  });
}
const kn = /* @__PURE__ */ u("ZodNonOptional", (e, t) => {
  yi.init(e, t), U.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function Ec(e, t) {
  return new kn({
    type: "nonoptional",
    innerType: e,
    ...v(t)
  });
}
const Zc = /* @__PURE__ */ u("ZodCatch", (e, t) => {
  wi.init(e, t), U.init(e, t), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function Ac(e, t) {
  return new Zc({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : () => t
  });
}
const Tc = /* @__PURE__ */ u("ZodPipe", (e, t) => {
  _i.init(e, t), U.init(e, t), e.in = t.in, e.out = t.out;
});
function Gr(e, t) {
  return new Tc({
    type: "pipe",
    in: e,
    out: t
    // ...util.normalizeParams(params),
  });
}
const Pc = /* @__PURE__ */ u("ZodReadonly", (e, t) => {
  ki.init(e, t), U.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function Ic(e) {
  return new Pc({
    type: "readonly",
    innerType: e
  });
}
const jc = /* @__PURE__ */ u("ZodFunction", (e, t) => {
  xi.init(e, t), U.init(e, t);
});
function Q(e) {
  return new jc({
    type: "function",
    input: Array.isArray(e?.input) ? yc(e?.input) : T(he()),
    output: he()
  });
}
const xn = /* @__PURE__ */ u("ZodCustom", (e, t) => {
  zi.init(e, t), U.init(e, t);
});
function Oc(e, t) {
  return bs(xn, e ?? (() => !0), t);
}
function Dc(e, t = {}) {
  return vs(xn, e, t);
}
function Nc(e) {
  return ys(e);
}
class Le {
  static instance;
  components = /* @__PURE__ */ new Map();
  categories = /* @__PURE__ */ new Map();
  componentSchemas = /* @__PURE__ */ new Map();
  constructor() {
    this.initializeCategories(), this.registerStaticComponents(), this.generateSchemas();
  }
  static getInstance() {
    return Le.instance || (Le.instance = new Le()), Le.instance;
  }
  initializeCategories() {
    this.categories.set("layout", {
      name: "Layout Components",
      description: "Components for structuring and organizing content",
      components: []
    }), this.categories.set("input", {
      name: "Input Components",
      description: "Components for user input and form controls",
      components: []
    }), this.categories.set("display", {
      name: "Display Components",
      description: "Components for displaying content and data",
      components: []
    }), this.categories.set("feedback", {
      name: "Feedback Components",
      description: "Components for user feedback and notifications",
      components: []
    }), this.categories.set("navigation", {
      name: "Navigation Components",
      description: "Components for navigation and menu systems",
      components: []
    }), this.categories.set("data", {
      name: "Data Components",
      description: "Components for data visualization and tables",
      components: []
    });
  }
  registerStaticComponents() {
    const t = [
      // Layout Components
      "accordion",
      "card",
      "collapsible",
      "section",
      "separator",
      "sheet",
      "tabs",
      "aspectRatio",
      "resizable",
      // Input Components
      "input",
      "textarea",
      "select",
      "checkbox",
      "radioGroup",
      "switch",
      "slider",
      "form",
      "command",
      "toggle",
      "toggleGroup",
      // Display Components
      "avatar",
      "badge",
      "progress",
      "skeleton",
      "text",
      "hoverCard",
      // Feedback Components
      "alert",
      "alertDialog",
      "dialog",
      "drawer",
      "popover",
      "tooltip",
      "sonner",
      // Navigation Components
      "breadcrumb",
      "menubar",
      "navigationMenu",
      "pagination",
      "dropdownMenu",
      "contextMenu",
      // Data Components
      "table",
      "chart",
      // Date/Time Components
      "calendar",
      "datePicker",
      // Multi-step Components
      "stepper",
      "dataTable",
      // Button Component
      "button",
      // Label Component
      "label"
    ];
    for (const r of t) {
      const n = this.createComponentMetadata(r, r);
      this.components.set(r, n), r === "section" && console.log("Registering section component:", n);
      const o = this.determineCategory(r);
      o && this.categories.get(o)?.components.push(r);
    }
  }
  normalizeComponentName(t) {
    return t.replace(/-([a-z])/g, (r, n) => n.toUpperCase());
  }
  determineCategory(t) {
    return {
      // Layout
      accordion: "layout",
      card: "layout",
      collapsible: "layout",
      separator: "layout",
      sheet: "layout",
      tabs: "layout",
      aspectRatio: "layout",
      resizable: "layout",
      // Input
      input: "input",
      textarea: "textarea",
      select: "input",
      checkbox: "input",
      radioGroup: "input",
      switch: "input",
      slider: "input",
      form: "input",
      command: "input",
      toggle: "input",
      toggleGroup: "input",
      // Display
      avatar: "display",
      badge: "display",
      progress: "display",
      skeleton: "display",
      hoverCard: "display",
      // Feedback
      alert: "feedback",
      alertDialog: "feedback",
      dialog: "feedback",
      drawer: "feedback",
      popover: "feedback",
      tooltip: "feedback",
      sonner: "feedback",
      // Navigation
      breadcrumb: "navigation",
      menubar: "navigation",
      navigationMenu: "navigation",
      pagination: "navigation",
      dropdownMenu: "navigation",
      contextMenu: "navigation",
      // Data
      table: "data",
      chart: "data",
      calendar: "input",
      datePicker: "input",
      stepper: "layout",
      dataTable: "display"
    }[t] || "display";
  }
  createComponentMetadata(t, r) {
    const n = {
      accordion: "Collapsible content panels for organizing information",
      alert: "Informational messages and notifications",
      alertDialog: "Modal dialogs for important confirmations",
      aspectRatio: "Container that maintains a specific aspect ratio for content",
      avatar: "User profile pictures and representations",
      badge: "Small status indicators and labels",
      breadcrumb: "Navigation breadcrumb trails",
      button: "Interactive buttons for actions",
      card: "Container for content and actions",
      checkbox: "Boolean selection controls",
      collapsible: "Expandable content sections",
      command: "Searchable command interfaces",
      contextMenu: "Right-click context menus",
      dialog: "Modal dialogs for interactions",
      drawer: "Slide-out panels from screen edges",
      dropdownMenu: "Dropdown menu components",
      form: "Form containers and validation",
      hoverCard: "Cards that appear on hover",
      input: "Text input fields",
      label: "Form field labels",
      menubar: "Horizontal menu bars",
      navigationMenu: "Complex navigation structures",
      pagination: "Page navigation controls",
      popover: "Floating content containers",
      progress: "Progress indicators",
      radioGroup: "Single selection from options",
      resizable: "Resizable panel components",
      scrollArea: "Custom scrollable areas",
      select: "Dropdown selection components",
      separator: "Visual content separators",
      sheet: "Slide-out sheet panels",
      skeleton: "Loading state placeholders",
      slider: "Range selection controls",
      sonner: "Toast notification system",
      switch: "Toggle switches",
      table: "Data table components",
      tabs: "Tabbed content organization",
      textarea: "Multi-line text input",
      toggle: "Toggle buttons",
      toggleGroup: "Grouped toggle controls",
      tooltip: "Informational tooltips",
      chart: "Data visualization charts and graphs",
      calendar: "Interactive calendar for date selection and event display",
      datePicker: "Date picker component for date selection",
      stepper: "Multi-step workflow component for guided processes",
      dataTable: "Enhanced table with search, sort, and filter capabilities"
    };
    return {
      type: t,
      name: this.formatComponentName(t),
      description: n[t] || `${this.formatComponentName(t)} component`,
      category: this.determineCategory(t),
      available: !0,
      filePath: `components/ui/${r}.tsx`,
      examples: this.generateExamples(t)
    };
  }
  formatComponentName(t) {
    return t.replace(/([A-Z])/g, " $1").replace(/^./, (r) => r.toUpperCase()).trim();
  }
  generateExamples(t) {
    return {
      button: [
        "Create a primary action button",
        "Add a cancel button with outline style"
      ],
      input: [
        "Create a text input for user names",
        "Add an email input with validation"
      ],
      card: [
        "Create a user profile card",
        "Build a product information card"
      ],
      table: [
        "Display employee directory data",
        "Create a product catalog table"
      ],
      form: [
        "Build a contact form",
        "Create a registration form with validation"
      ],
      chart: [
        "Generate sales performance charts",
        "Create data visualization for analytics"
      ]
    }[t] || [
      `Create a ${t} component`,
      `Use ${t} for ${this.determineCategory(t)} purposes`
    ];
  }
  generateSchemas() {
    this.componentSchemas.set("button", O({
      variant: Z(["default", "destructive", "outline", "secondary", "ghost", "link"]).optional(),
      size: Z(["default", "sm", "lg", "icon"]).optional(),
      children: p().optional(),
      disabled: y().optional()
    })), this.componentSchemas.set("input", O({
      type: Z(["text", "email", "password", "number"]).optional(),
      placeholder: p().optional(),
      disabled: y().optional(),
      required: y().optional()
    })), this.componentSchemas.set("card", O({
      title: p().optional(),
      description: p().optional(),
      children: M().optional(),
      variant: Z(["default", "elevated", "outlined", "filled"]).optional()
    }));
  }
  // Public API methods
  getComponent(t) {
    return this.components.get(t);
  }
  getAllComponents() {
    return Array.from(this.components.values());
  }
  getComponentsByCategory(t) {
    return this.getAllComponents().filter((r) => r.category === t);
  }
  getCategories() {
    return Array.from(this.categories.values());
  }
  isComponentAvailable(t) {
    return this.getComponent(t)?.available ?? !1;
  }
  getComponentSchema(t) {
    return this.componentSchemas.get(t);
  }
  getComponentExamples(t) {
    return this.getComponent(t)?.examples ?? [];
  }
  refreshDiscovery() {
    this.components.clear(), this.registerStaticComponents(), this.generateSchemas();
  }
}
const zn = Le.getInstance(), x = O({
  type: p(),
  id: p().optional(),
  className: p().optional()
}), Mc = x.extend({
  type: k("card"),
  title: p().optional(),
  description: p().optional(),
  content: he().optional(),
  footer: he().optional(),
  components: T(M()).optional(),
  // Allow any object structure for components
  variant: Z(["default", "elevated", "outlined", "filled"]).optional(),
  layout: Z(["default", "grid", "sidebar", "dashboard", "vertical", "profile"]).optional()
}), Fc = x.extend({
  type: k("accordion"),
  sections: T(O({
    id: p().optional(),
    // Make id optional as it might not always be provided by AI
    title: p(),
    content: he(),
    disabled: y().optional()
  })),
  accordionType: Z(["single", "multiple"]).optional(),
  collapsible: y().optional()
}), Gc = x.extend({
  type: k("text"),
  content: p(),
  variant: Z(["default", "muted", "lead", "small"]).optional()
}), Uc = x.extend({
  type: k("tabs"),
  tabs: T(O({
    id: M().optional(),
    // Allow any type for id, will handle in component
    title: p().optional().default("Tab"),
    content: M(),
    disabled: y().optional()
  })).transform((e) => e.map((t, r) => ({
    ...t,
    id: t.id ? String(t.id) : `tab-${r}`,
    title: t.title || `Tab ${r + 1}`
  }))),
  defaultValue: p().optional(),
  orientation: Z(["horizontal", "vertical"]).optional()
}), Lc = x.extend({
  type: k("separator"),
  orientation: Z(["horizontal", "vertical"]).optional()
}), Vc = x.extend({
  type: k("section"),
  title: p().optional(),
  content: M().optional(),
  fields: T(M()).optional(),
  // Allow flexible field structure
  components: T(M()).optional(),
  // Allow nested components
  layout: Z(["default", "grid", "compact"]).optional()
}), Bc = x.extend({
  type: k("button"),
  children: p(),
  variant: Z(["default", "destructive", "outline", "secondary", "ghost", "link"]).optional(),
  size: Z(["default", "sm", "lg", "icon"]).optional(),
  disabled: y().optional(),
  onClick: Q().optional()
}), qc = x.extend({
  type: k("input"),
  inputType: Z(["text", "email", "password", "number", "tel", "url"]).optional(),
  placeholder: p().optional(),
  value: p().optional(),
  disabled: y().optional(),
  required: y().optional(),
  min: G().optional(),
  max: G().optional(),
  step: G().optional()
}), Wc = x.extend({
  type: k("textarea"),
  placeholder: p().optional(),
  value: p().optional(),
  disabled: y().optional(),
  required: y().optional(),
  rows: G().optional()
}), Yc = x.extend({
  type: k("select"),
  options: T(O({
    value: p(),
    label: p(),
    disabled: y().optional()
  })),
  placeholder: p().optional(),
  value: p().optional(),
  disabled: y().optional(),
  required: y().optional()
}), Jc = x.extend({
  type: k("checkbox"),
  label: p().optional(),
  checked: y().optional(),
  disabled: y().optional(),
  required: y().optional()
}), Kc = x.extend({
  type: k("radioGroup"),
  options: T(O({
    value: p(),
    label: p(),
    disabled: y().optional()
  })),
  value: p().optional(),
  disabled: y().optional(),
  required: y().optional()
}), Xc = x.extend({
  type: k("switch"),
  label: p().optional(),
  checked: y().optional(),
  disabled: y().optional()
}), Hc = x.extend({
  type: k("slider"),
  min: G().optional(),
  max: G().optional(),
  step: G().optional(),
  value: T(G()).optional(),
  disabled: y().optional()
}), Qc = x.extend({
  type: k("toggle"),
  children: M(),
  pressed: y().optional(),
  disabled: y().optional(),
  size: Z(["default", "sm", "lg"]).optional()
}), el = x.extend({
  type: k("toggleGroup"),
  toggleType: Z(["single", "multiple"]).optional(),
  value: we([p(), T(p())]).optional(),
  disabled: y().optional(),
  items: T(O({
    value: p(),
    children: he(),
    disabled: y().optional()
  }))
}), tl = x.extend({
  type: k("avatar"),
  src: p().optional(),
  alt: p().optional(),
  fallback: p().optional(),
  size: Z(["sm", "default", "lg", "xl"]).optional(),
  name: p().optional(),
  description: p().optional()
}), rl = x.extend({
  type: k("badge"),
  children: p().optional(),
  text: p().optional(),
  // Allow both text and children for flexibility
  variant: Z(["default", "secondary", "destructive", "outline"]).optional()
}), nl = x.extend({
  type: k("progress"),
  value: G().min(0).max(100).optional(),
  max: G().optional()
}), ol = x.extend({
  type: k("skeleton"),
  className: p().optional()
}), al = x.extend({
  type: k("alert"),
  title: p().optional(),
  description: p().optional(),
  variant: Z(["default", "destructive"]).optional()
}), il = x.extend({
  type: k("alertDialog"),
  title: p(),
  description: p(),
  cancelText: p().optional(),
  confirmText: p().optional(),
  actionText: p().optional(),
  // Keep for backward compatibility
  variant: Z(["default", "destructive"]).optional(),
  trigger: we([p(), O({ text: p(), variant: p().optional() })]).optional(),
  onConfirm: Q().optional(),
  onCancel: Q().optional(),
  onAction: Q().optional()
  // Keep for backward compatibility
}), sl = x.extend({
  type: k("dialog"),
  title: p().optional(),
  description: p().optional(),
  content: M().optional(),
  trigger: M().optional(),
  open: y().optional(),
  onOpenChange: Q().optional()
}), cl = x.extend({
  type: k("drawer"),
  title: p().optional(),
  description: p().optional(),
  content: M().optional(),
  side: Z(["top", "right", "bottom", "left"]).optional(),
  open: y().optional(),
  onOpenChange: Q().optional()
}), ll = x.extend({
  type: k("sonner"),
  message: p(),
  sonnerType: Z(["success", "error", "warning", "info"]).optional(),
  duration: G().optional()
}), ul = x.extend({
  type: k("breadcrumb"),
  items: T(O({
    label: p(),
    href: p().optional()
  }))
}), dl = x.extend({
  type: k("menubar"),
  items: T(O({
    label: p(),
    children: M().optional(),
    disabled: y().optional()
  }))
}), pl = x.extend({
  type: k("navigationMenu"),
  items: T(O({
    title: p(),
    href: p().optional(),
    description: p().optional(),
    items: T(O({
      title: p(),
      href: p(),
      description: p().optional()
    })).optional()
  }))
}), fl = x.extend({
  type: k("pagination"),
  currentPage: G().min(1),
  totalPages: G().min(1),
  onPageChange: Q().optional(),
  showFirstLast: y().optional(),
  showPrevNext: y().optional()
}), ml = x.extend({
  type: k("table"),
  columns: T(O({
    header: p(),
    field: p(),
    sortable: y().optional(),
    width: p().optional()
  })),
  rows: T(er(p(), he())),
  sortable: y().optional(),
  selectable: y().optional(),
  pagination: y().optional(),
  pageSize: G().optional()
}), hl = x.extend({
  type: k("chart"),
  title: p().optional(),
  description: p().optional(),
  chartType: Z(["bar", "line", "pie", "area", "doughnut", "radar", "scatter"]).optional(),
  data: O({
    labels: T(p()),
    datasets: T(O({
      label: p().optional(),
      data: T(G()),
      backgroundColor: we([p(), T(p())]).optional(),
      borderColor: we([p(), T(p())]).optional(),
      borderWidth: G().optional()
    }))
  }),
  options: er(p(), he()).optional(),
  sparkline: y().optional()
  // Add sparkline prop
}), gl = x.extend({
  type: k("form"),
  title: p().optional(),
  description: p().optional(),
  fields: T(O({
    name: p(),
    label: p(),
    type: Z(["text", "email", "password", "number", "tel", "url", "textarea", "select", "checkbox", "radio", "switch", "slider", "datePicker"]),
    required: y().optional(),
    placeholder: p().optional(),
    options: T(p()).optional(),
    value: M().optional(),
    min: G().optional(),
    max: G().optional(),
    step: G().optional()
  })).default([]),
  submitText: p().optional(),
  onSubmit: Q().optional(),
  layout: Z(["vertical", "horizontal", "grid"]).optional()
}), bl = x.extend({
  type: k("collapsible"),
  title: p(),
  content: M(),
  defaultOpen: y().optional(),
  disabled: y().optional()
}), vl = x.extend({
  type: k("hoverCard"),
  trigger: M(),
  content: M(),
  open: y().optional(),
  onOpenChange: Q().optional(),
  side: Z(["top", "right", "bottom", "left"]).optional(),
  align: Z(["start", "center", "end"]).optional()
}), yl = x.extend({
  type: k("dropdownMenu"),
  trigger: M(),
  items: T(O({
    label: p(),
    onClick: Q().optional(),
    disabled: y().optional(),
    separator: y().optional(),
    items: T(O({
      label: p(),
      onClick: Q().optional(),
      disabled: y().optional()
    })).optional()
  })),
  side: Z(["top", "right", "bottom", "left"]).optional(),
  align: Z(["start", "center", "end"]).optional()
}), wl = x.extend({
  type: k("popover"),
  trigger: M(),
  content: M(),
  open: y().optional(),
  onOpenChange: Q().optional()
}), _l = x.extend({
  type: k("tooltip"),
  content: p(),
  children: M(),
  side: Z(["top", "right", "bottom", "left"]).optional(),
  align: Z(["start", "center", "end"]).optional()
}), kl = x.extend({
  type: k("contextMenu"),
  trigger: M(),
  items: T(O({
    label: p(),
    onClick: Q().optional(),
    disabled: y().optional(),
    separator: y().optional()
  }))
}), xl = x.extend({
  type: k("scrollArea"),
  children: M(),
  height: we([p(), G()]).optional(),
  width: we([p(), G()]).optional()
}), zl = x.extend({
  type: k("sheet"),
  title: p().optional(),
  description: p().optional(),
  content: M(),
  side: Z(["top", "right", "bottom", "left"]).optional(),
  open: y().optional(),
  onOpenChange: Q().optional()
}), Rl = x.extend({
  type: k("aspectRatio"),
  ratio: G().optional(),
  children: M()
}), Cl = x.extend({
  type: k("resizable"),
  direction: Z(["horizontal", "vertical"]).optional(),
  children: M(),
  defaultSize: G().optional(),
  minSize: G().optional(),
  maxSize: G().optional()
});
x.extend({
  type: k("calendar"),
  // Simple calendar props
  mode: Z(["single", "range"]).optional(),
  selected: M().optional(),
  onSelect: Q().optional(),
  // Event calendar props
  title: p().optional(),
  description: p().optional(),
  events: T(O({
    title: p(),
    date: p(),
    time: p().optional(),
    location: p().optional(),
    description: p().optional()
  })).optional(),
  onEventClick: p().optional()
});
x.extend({
  type: k("datePicker"),
  date: M().optional(),
  setDate: Q().optional()
});
const Sl = x.extend({
  type: k("command"),
  placeholder: p().optional(),
  items: T(O({
    value: p(),
    label: p(),
    onSelect: Q().optional()
  })),
  emptyText: p().optional(),
  onValueChange: Q().optional()
}), $l = x.extend({
  type: k("stepper"),
  steps: T(O({
    title: p(),
    description: p().optional(),
    content: we([
      p(),
      O({
        type: p()
      }).passthrough()
    ]).optional()
  })),
  currentStep: G().default(0),
  showContent: y().default(!0),
  allowSkip: y().default(!1),
  showNavigation: y().default(!0)
}), El = x.extend({
  type: k("dataTable"),
  title: p().optional(),
  description: p().optional(),
  data: T(er(p(), he())),
  columns: T(we([
    p(),
    O({
      key: p(),
      title: p(),
      sortable: y().optional()
    }),
    O({
      header: p(),
      field: p(),
      sortable: y().optional()
    })
  ])),
  searchable: y().default(!0),
  sortable: y().default(!0),
  filterable: y().default(!1)
}), Rn = (e) => {
  if (!e || typeof e != "object" || !e.type)
    return !1;
  const t = e.type, n = {
    text: Gc,
    card: Mc,
    accordion: Fc,
    tabs: Uc,
    separator: Lc,
    section: Vc,
    button: Bc,
    input: qc,
    textarea: Wc,
    select: Yc,
    checkbox: Jc,
    radioGroup: Kc,
    switch: Xc,
    slider: Hc,
    toggle: Qc,
    toggleGroup: el,
    avatar: tl,
    badge: rl,
    progress: nl,
    skeleton: ol,
    alert: al,
    alertDialog: il,
    dialog: sl,
    drawer: cl,
    popover: wl,
    tooltip: _l,
    sonner: ll,
    breadcrumb: ul,
    menubar: dl,
    navigationMenu: pl,
    pagination: fl,
    table: ml,
    chart: hl,
    form: gl,
    collapsible: bl,
    hoverCard: vl,
    dropdownMenu: yl,
    contextMenu: kl,
    scrollArea: xl,
    sheet: zl,
    aspectRatio: Rl,
    resizable: Cl,
    command: Sl,
    stepper: $l,
    dataTable: El
  }[t];
  return n ? n.safeParse(e) : !1;
};
Oc((e) => {
  const t = Rn(e);
  return t === !1 ? !1 : t.success;
}, "Invalid component structure");
class Ve {
  static instance;
  components = /* @__PURE__ */ new Map();
  renderers = /* @__PURE__ */ new Map();
  schemas = /* @__PURE__ */ new Map();
  options;
  constructor(t = {}) {
    this.options = {
      enableAutoDiscovery: !0,
      schemaValidation: !0,
      ...t
    }, this.initializeRegistry();
  }
  static getInstance(t) {
    return Ve.instance || (Ve.instance = new Ve(t)), Ve.instance;
  }
  initializeRegistry() {
    if (this.options.enableAutoDiscovery && this.discoverAndRegisterComponents(), this.options.customComponents)
      for (const t of this.options.customComponents)
        this.registerComponent(t);
  }
  discoverAndRegisterComponents() {
    const t = zn.getAllComponents();
    for (const r of t) {
      const n = {
        metadata: r,
        schema: this.getSchemaForComponent(r.type),
        examples: r.examples || [],
        dependencies: r.dependencies || []
      }, o = this.loadRendererForComponent(r.type);
      o && (n.renderer = o), this.registerComponent(n);
    }
  }
  loadRendererForComponent(t) {
    try {
      return this.getRendererComponent(t);
    } catch (r) {
      console.warn(`Failed to load renderer for component type: ${t}`, r);
    }
  }
  getRendererComponent(t) {
    try {
      const n = {
        card: () => require("./renderers/CardRenderer").CardRenderer,
        button: () => require("./renderers/ButtonRenderer").ButtonRenderer,
        input: () => require("./renderers/InputRenderer").InputRenderer,
        form: () => require("./renderers/FormRenderer").FormRenderer,
        table: () => require("./renderers/TableRenderer").TableRenderer,
        chart: () => require("./renderers/ChartRenderer").ChartRenderer,
        accordion: () => require("./renderers/AccordionRenderer").AccordionRenderer,
        tabs: () => require("./renderers/TabsRenderer").TabsRenderer,
        alert: () => require("./renderers/AlertRenderer").AlertRenderer,
        avatar: () => require("./renderers/AvatarRenderer").AvatarRenderer,
        badge: () => require("./renderers/BadgeRenderer").BadgeRenderer,
        progress: () => require("./renderers/ProgressRenderer").ProgressRenderer,
        dialog: () => require("./renderers/DialogRenderer").DialogRenderer,
        section: () => require("./renderers/SectionRenderer").SectionRenderer,
        text: () => require("./renderers/TextRenderer").TextRenderer,
        drawer: () => require("./renderers/DrawerRenderer").DrawerRenderer,
        command: () => require("./renderers/CommandRenderer").CommandRenderer,
        calendar: () => require("./renderers/CalendarRenderer").CalendarRenderer,
        datePicker: () => require("./renderers/DatePickerRenderer").DatePickerRenderer,
        dropdownMenu: () => require("./renderers/DropdownMenuRenderer").DropdownMenuRenderer,
        popover: () => require("./renderers/PopoverRenderer").PopoverRenderer,
        tooltip: () => require("./renderers/TooltipRenderer").TooltipRenderer,
        resizable: () => require("./renderers/ResizableRenderer").ResizableRenderer,
        checkbox: () => require("./renderers/CheckboxRenderer").CheckboxRenderer,
        select: () => require("./renderers/SelectRenderer").SelectRenderer,
        textarea: () => require("./renderers/TextareaRenderer").TextareaRenderer,
        slider: () => require("./renderers/SliderRenderer").SliderRenderer,
        switch: () => require("./renderers/SwitchRenderer").SwitchRenderer,
        separator: () => require("./renderers/SeparatorRenderer").SeparatorRenderer,
        breadcrumb: () => require("./renderers/BreadcrumbRenderer").BreadcrumbRenderer,
        sheet: () => require("./renderers/SheetRenderer").SheetRenderer,
        alertDialog: () => require("./renderers/AlertDialogRenderer").AlertDialogRenderer,
        collapsible: () => require("./renderers/CollapsibleRenderer").CollapsibleRenderer,
        pagination: () => require("./renderers/PaginationRenderer").PaginationRenderer,
        stepper: () => require("./renderers/StepperRenderer").StepperRenderer,
        dataTable: () => require("./renderers/DataTableRenderer").DataTableRenderer,
        aspectRatio: () => require("./renderers/AspectRatioRenderer").AspectRatioRenderer
      }[t];
      if (n)
        try {
          return n();
        } catch {
          console.warn(`Specific renderer not found for ${t}, using GenericRenderer`);
        }
      try {
        return require("./renderers/GenericRenderer").GenericRenderer;
      } catch {
        console.error(`Even GenericRenderer failed to load for ${t}`);
        return;
      }
    } catch (r) {
      console.warn(`Failed to get renderer component for type: ${t}`, r);
      return;
    }
  }
  getSchemaForComponent(t) {
    try {
      const { CardSchema: r } = require("./schemas");
      return r;
    } catch (r) {
      return console.warn("Failed to import CardSchema:", r), O({ type: p() });
    }
  }
  registerComponent(t) {
    this.components.set(t.metadata.type, t), this.schemas.set(t.metadata.type, t.schema), t.renderer && this.renderers.set(t.metadata.type, t.renderer);
  }
  getComponent(t) {
    return this.components.get(t);
  }
  getAllComponents() {
    return Array.from(this.components.values());
  }
  getComponentsByCategory(t) {
    return this.getAllComponents().filter((r) => r.metadata.category === t);
  }
  isComponentAvailable(t) {
    return this.getComponent(t)?.metadata.available ?? !1;
  }
  validateComponentProps(t, r) {
    try {
      const n = Rn(r);
      return n === !1 ? { success: !1, error: new Es([]) } : n && n.success !== void 0 ? n : { success: !0, data: r };
    } catch (n) {
      return console.warn(`Validation failed for ${t}:`, n), { success: !0, data: r };
    }
  }
  getComponentRenderer(t) {
    return this.renderers.get(t);
  }
  setComponentRenderer(t, r) {
    this.renderers.set(t, r);
  }
  getComponentExamples(t) {
    return this.getComponent(t)?.examples ?? [];
  }
  getComponentDependencies(t) {
    return this.getComponent(t)?.dependencies ?? [];
  }
  refreshRegistry() {
    this.components.clear(), this.schemas.clear(), this.renderers.clear(), this.initializeRegistry();
  }
  getRegistryStats() {
    const t = {
      totalComponents: this.components.size,
      componentsByCategory: {},
      availableComponents: 0,
      customComponents: 0
    };
    for (const r of this.components.values())
      t.componentsByCategory[r.metadata.category] = (t.componentsByCategory[r.metadata.category] || 0) + 1, r.metadata.available && t.availableComponents++;
    return t;
  }
}
const Ur = Ve.getInstance();
function Cn(e) {
  var t, r, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (r = Cn(e[t])) && (n && (n += " "), n += r);
  } else for (r in e) e[r] && (n && (n += " "), n += r);
  return n;
}
function Sn() {
  for (var e, t, r = 0, n = "", o = arguments.length; r < o; r++) (e = arguments[r]) && (t = Cn(e)) && (n && (n += " "), n += t);
  return n;
}
const tr = "-", Zl = (e) => {
  const t = Tl(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: n
  } = e;
  return {
    getClassGroupId: (a) => {
      const c = a.split(tr);
      return c[0] === "" && c.length !== 1 && c.shift(), $n(c, t) || Al(a);
    },
    getConflictingClassGroupIds: (a, c) => {
      const l = r[a] || [];
      return c && n[a] ? [...l, ...n[a]] : l;
    }
  };
}, $n = (e, t) => {
  if (e.length === 0)
    return t.classGroupId;
  const r = e[0], n = t.nextPart.get(r), o = n ? $n(e.slice(1), n) : void 0;
  if (o)
    return o;
  if (t.validators.length === 0)
    return;
  const i = e.join(tr);
  return t.validators.find(({
    validator: a
  }) => a(i))?.classGroupId;
}, Lr = /^\[(.+)\]$/, Al = (e) => {
  if (Lr.test(e)) {
    const t = Lr.exec(e)[1], r = t?.substring(0, t.indexOf(":"));
    if (r)
      return "arbitrary.." + r;
  }
}, Tl = (e) => {
  const {
    theme: t,
    classGroups: r
  } = e, n = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  for (const o in r)
    qt(r[o], n, o, t);
  return n;
}, qt = (e, t, r, n) => {
  e.forEach((o) => {
    if (typeof o == "string") {
      const i = o === "" ? t : Vr(t, o);
      i.classGroupId = r;
      return;
    }
    if (typeof o == "function") {
      if (Pl(o)) {
        qt(o(n), t, r, n);
        return;
      }
      t.validators.push({
        validator: o,
        classGroupId: r
      });
      return;
    }
    Object.entries(o).forEach(([i, a]) => {
      qt(a, Vr(t, i), r, n);
    });
  });
}, Vr = (e, t) => {
  let r = e;
  return t.split(tr).forEach((n) => {
    r.nextPart.has(n) || r.nextPart.set(n, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), r = r.nextPart.get(n);
  }), r;
}, Pl = (e) => e.isThemeGetter, Il = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  const o = (i, a) => {
    r.set(i, a), t++, t > e && (t = 0, n = r, r = /* @__PURE__ */ new Map());
  };
  return {
    get(i) {
      let a = r.get(i);
      if (a !== void 0)
        return a;
      if ((a = n.get(i)) !== void 0)
        return o(i, a), a;
    },
    set(i, a) {
      r.has(i) ? r.set(i, a) : o(i, a);
    }
  };
}, Wt = "!", Yt = ":", jl = Yt.length, Ol = (e) => {
  const {
    prefix: t,
    experimentalParseClassName: r
  } = e;
  let n = (o) => {
    const i = [];
    let a = 0, c = 0, l = 0, d;
    for (let I = 0; I < o.length; I++) {
      let Y = o[I];
      if (a === 0 && c === 0) {
        if (Y === Yt) {
          i.push(o.slice(l, I)), l = I + jl;
          continue;
        }
        if (Y === "/") {
          d = I;
          continue;
        }
      }
      Y === "[" ? a++ : Y === "]" ? a-- : Y === "(" ? c++ : Y === ")" && c--;
    }
    const m = i.length === 0 ? o : o.substring(l), _ = Dl(m), R = _ !== m, P = d && d > l ? d - l : void 0;
    return {
      modifiers: i,
      hasImportantModifier: R,
      baseClassName: _,
      maybePostfixModifierPosition: P
    };
  };
  if (t) {
    const o = t + Yt, i = n;
    n = (a) => a.startsWith(o) ? i(a.substring(o.length)) : {
      isExternal: !0,
      modifiers: [],
      hasImportantModifier: !1,
      baseClassName: a,
      maybePostfixModifierPosition: void 0
    };
  }
  if (r) {
    const o = n;
    n = (i) => r({
      className: i,
      parseClassName: o
    });
  }
  return n;
}, Dl = (e) => e.endsWith(Wt) ? e.substring(0, e.length - 1) : e.startsWith(Wt) ? e.substring(1) : e, Nl = (e) => {
  const t = Object.fromEntries(e.orderSensitiveModifiers.map((n) => [n, !0]));
  return (n) => {
    if (n.length <= 1)
      return n;
    const o = [];
    let i = [];
    return n.forEach((a) => {
      a[0] === "[" || t[a] ? (o.push(...i.sort(), a), i = []) : i.push(a);
    }), o.push(...i.sort()), o;
  };
}, Ml = (e) => ({
  cache: Il(e.cacheSize),
  parseClassName: Ol(e),
  sortModifiers: Nl(e),
  ...Zl(e)
}), Fl = /\s+/, Gl = (e, t) => {
  const {
    parseClassName: r,
    getClassGroupId: n,
    getConflictingClassGroupIds: o,
    sortModifiers: i
  } = t, a = [], c = e.trim().split(Fl);
  let l = "";
  for (let d = c.length - 1; d >= 0; d -= 1) {
    const m = c[d], {
      isExternal: _,
      modifiers: R,
      hasImportantModifier: P,
      baseClassName: I,
      maybePostfixModifierPosition: Y
    } = r(m);
    if (_) {
      l = m + (l.length > 0 ? " " + l : l);
      continue;
    }
    let re = !!Y, te = n(re ? I.substring(0, Y) : I);
    if (!te) {
      if (!re) {
        l = m + (l.length > 0 ? " " + l : l);
        continue;
      }
      if (te = n(I), !te) {
        l = m + (l.length > 0 ? " " + l : l);
        continue;
      }
      re = !1;
    }
    const B = i(R).join(":"), ee = P ? B + Wt : B, K = ee + te;
    if (a.includes(K))
      continue;
    a.push(K);
    const ae = o(te, re);
    for (let be = 0; be < ae.length; ++be) {
      const Ce = ae[be];
      a.push(ee + Ce);
    }
    l = m + (l.length > 0 ? " " + l : l);
  }
  return l;
};
function Ul() {
  let e = 0, t, r, n = "";
  for (; e < arguments.length; )
    (t = arguments[e++]) && (r = En(t)) && (n && (n += " "), n += r);
  return n;
}
const En = (e) => {
  if (typeof e == "string")
    return e;
  let t, r = "";
  for (let n = 0; n < e.length; n++)
    e[n] && (t = En(e[n])) && (r && (r += " "), r += t);
  return r;
};
function Ll(e, ...t) {
  let r, n, o, i = a;
  function a(l) {
    const d = t.reduce((m, _) => _(m), e());
    return r = Ml(d), n = r.cache.get, o = r.cache.set, i = c, c(l);
  }
  function c(l) {
    const d = n(l);
    if (d)
      return d;
    const m = Gl(l, r);
    return o(l, m), m;
  }
  return function() {
    return i(Ul.apply(null, arguments));
  };
}
const X = (e) => {
  const t = (r) => r[e] || [];
  return t.isThemeGetter = !0, t;
}, Zn = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, An = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Vl = /^\d+\/\d+$/, Bl = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, ql = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Wl = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Yl = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Jl = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Ge = (e) => Vl.test(e), S = (e) => !!e && !Number.isNaN(Number(e)), ke = (e) => !!e && Number.isInteger(Number(e)), Ft = (e) => e.endsWith("%") && S(e.slice(0, -1)), ye = (e) => Bl.test(e), Kl = () => !0, Xl = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  ql.test(e) && !Wl.test(e)
), Tn = () => !1, Hl = (e) => Yl.test(e), Ql = (e) => Jl.test(e), eu = (e) => !g(e) && !b(e), tu = (e) => Je(e, jn, Tn), g = (e) => Zn.test(e), Ae = (e) => Je(e, On, Xl), Gt = (e) => Je(e, iu, S), Br = (e) => Je(e, Pn, Tn), ru = (e) => Je(e, In, Ql), vt = (e) => Je(e, Dn, Hl), b = (e) => An.test(e), ot = (e) => Ke(e, On), nu = (e) => Ke(e, su), qr = (e) => Ke(e, Pn), ou = (e) => Ke(e, jn), au = (e) => Ke(e, In), yt = (e) => Ke(e, Dn, !0), Je = (e, t, r) => {
  const n = Zn.exec(e);
  return n ? n[1] ? t(n[1]) : r(n[2]) : !1;
}, Ke = (e, t, r = !1) => {
  const n = An.exec(e);
  return n ? n[1] ? t(n[1]) : r : !1;
}, Pn = (e) => e === "position" || e === "percentage", In = (e) => e === "image" || e === "url", jn = (e) => e === "length" || e === "size" || e === "bg-size", On = (e) => e === "length", iu = (e) => e === "number", su = (e) => e === "family-name", Dn = (e) => e === "shadow", cu = () => {
  const e = X("color"), t = X("font"), r = X("text"), n = X("font-weight"), o = X("tracking"), i = X("leading"), a = X("breakpoint"), c = X("container"), l = X("spacing"), d = X("radius"), m = X("shadow"), _ = X("inset-shadow"), R = X("text-shadow"), P = X("drop-shadow"), I = X("blur"), Y = X("perspective"), re = X("aspect"), te = X("ease"), B = X("animate"), ee = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], K = () => [
    "center",
    "top",
    "bottom",
    "left",
    "right",
    "top-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-top",
    "top-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-top",
    "bottom-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-bottom",
    "bottom-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-bottom"
  ], ae = () => [...K(), b, g], be = () => ["auto", "hidden", "clip", "visible", "scroll"], Ce = () => ["auto", "contain", "none"], C = () => [b, g, l], ce = () => [Ge, "full", "auto", ...C()], ct = () => [ke, "none", "subgrid", b, g], lt = () => ["auto", {
    span: ["full", ke, b, g]
  }, ke, b, g], Se = () => [ke, "auto", b, g], fe = () => ["auto", "min", "max", "fr", b, g], me = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], le = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], ue = () => ["auto", ...C()], ge = () => [Ge, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...C()], w = () => [e, b, g], Xe = () => [...K(), qr, Br, {
    position: [b, g]
  }], He = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], Qe = () => ["auto", "cover", "contain", ou, tu, {
    size: [b, g]
  }], Oe = () => [Ft, ot, Ae], H = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    d,
    b,
    g
  ], ne = () => ["", S, ot, Ae], De = () => ["solid", "dashed", "dotted", "double"], Ne = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], q = () => [S, Ft, qr, Br], $e = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    I,
    b,
    g
  ], _e = () => ["none", S, b, g], ve = () => ["none", S, b, g], et = () => [S, b, g], Ee = () => [Ge, "full", ...C()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [ye],
      breakpoint: [ye],
      color: [Kl],
      container: [ye],
      "drop-shadow": [ye],
      ease: ["in", "out", "in-out"],
      font: [eu],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [ye],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [ye],
      shadow: [ye],
      spacing: ["px", S],
      text: [ye],
      "text-shadow": [ye],
      tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
    },
    classGroups: {
      // --------------
      // --- Layout ---
      // --------------
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", Ge, g, b, re]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       * @deprecated since Tailwind CSS v4.0.0
       */
      container: ["container"],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [S, g, b, c]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": ee()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": ee()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      sr: ["sr-only", "not-sr-only"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: ae()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: be()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": be()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": be()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: Ce()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": Ce()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": Ce()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Top / Right / Bottom / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: ce()
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": ce()
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": ce()
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: ce()
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: ce()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: ce()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: ce()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: ce()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: ce()
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: [ke, "auto", b, g]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [Ge, "full", "auto", c, ...C()]
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["nowrap", "wrap", "wrap-reverse"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: [S, Ge, "auto", "initial", "none", g]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", S, b, g]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", S, b, g]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [ke, "first", "last", "none", b, g]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": ct()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: lt()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": Se()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": Se()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": ct()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: lt()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": Se()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": Se()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": fe()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": fe()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: C()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": C()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": C()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...me(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...le(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...le()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...me()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...le(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...le(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": me()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...le(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...le()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: C()
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: C()
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: C()
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: C()
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: C()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: C()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: C()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: C()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: C()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: ue()
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: ue()
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: ue()
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: ue()
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: ue()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: ue()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: ue()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: ue()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: ue()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": C()
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y": [{
        "space-y": C()
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y-reverse": ["space-y-reverse"],
      // --------------
      // --- Sizing ---
      // --------------
      /**
       * Size
       * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
       */
      size: [{
        size: ge()
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [c, "screen", ...ge()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          c,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...ge()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          c,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [a]
          },
          ...ge()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...ge()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...ge()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", ...ge()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", r, ot, Ae]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: [n, b, Gt]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Ft, g]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [nu, g, t]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: [o, b, g]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [S, "none", b, Gt]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          i,
          ...C()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", b, g]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["disc", "decimal", "none", b, g]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://v3.tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: w()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: w()
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...De(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [S, "from-font", "auto", b, Ae]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: w()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [S, "auto", b, g]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: C()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", b, g]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Overflow Wrap
       * @see https://tailwindcss.com/docs/overflow-wrap
       */
      wrap: [{
        wrap: ["break-word", "anywhere", "normal"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", b, g]
      }],
      // -------------------
      // --- Backgrounds ---
      // -------------------
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: Xe()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: He()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: Qe()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, ke, b, g],
          radial: ["", b, g],
          conic: [ke, b, g]
        }, au, ru]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: w()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: Oe()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: Oe()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: Oe()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: w()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: w()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: w()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: H()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": H()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": H()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": H()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": H()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": H()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": H()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": H()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": H()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": H()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": H()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": H()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": H()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": H()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": H()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: ne()
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": ne()
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": ne()
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": ne()
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": ne()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": ne()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": ne()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": ne()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": ne()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": ne()
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y": [{
        "divide-y": ne()
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...De(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...De(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: w()
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": w()
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": w()
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": w()
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": w()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": w()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": w()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": w()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": w()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: w()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...De(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [S, b, g]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", S, ot, Ae]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: w()
      }],
      // ---------------
      // --- Effects ---
      // ---------------
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          m,
          yt,
          vt
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: w()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", _, yt, vt]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": w()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: ne()
      }],
      /**
       * Ring Width Inset
       * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
       */
      "ring-color": [{
        ring: w()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [S, Ae]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": w()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": ne()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": w()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", R, yt, vt]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": w()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [S, b, g]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...Ne(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": Ne()
      }],
      /**
       * Mask Clip
       * @see https://tailwindcss.com/docs/mask-clip
       */
      "mask-clip": [{
        "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
      }, "mask-no-clip"],
      /**
       * Mask Composite
       * @see https://tailwindcss.com/docs/mask-composite
       */
      "mask-composite": [{
        mask: ["add", "subtract", "intersect", "exclude"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image-linear-pos": [{
        "mask-linear": [S]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": q()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": q()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": w()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": w()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": q()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": q()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": w()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": w()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": q()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": q()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": w()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": w()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": q()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": q()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": w()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": w()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": q()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": q()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": w()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": w()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": q()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": q()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": w()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": w()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": q()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": q()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": w()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": w()
      }],
      "mask-image-radial": [{
        "mask-radial": [b, g]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": q()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": q()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": w()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": w()
      }],
      "mask-image-radial-shape": [{
        "mask-radial": ["circle", "ellipse"]
      }],
      "mask-image-radial-size": [{
        "mask-radial": [{
          closest: ["side", "corner"],
          farthest: ["side", "corner"]
        }]
      }],
      "mask-image-radial-pos": [{
        "mask-radial-at": K()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [S]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": q()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": q()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": w()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": w()
      }],
      /**
       * Mask Mode
       * @see https://tailwindcss.com/docs/mask-mode
       */
      "mask-mode": [{
        mask: ["alpha", "luminance", "match"]
      }],
      /**
       * Mask Origin
       * @see https://tailwindcss.com/docs/mask-origin
       */
      "mask-origin": [{
        "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
      }],
      /**
       * Mask Position
       * @see https://tailwindcss.com/docs/mask-position
       */
      "mask-position": [{
        mask: Xe()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: He()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: Qe()
      }],
      /**
       * Mask Type
       * @see https://tailwindcss.com/docs/mask-type
       */
      "mask-type": [{
        "mask-type": ["alpha", "luminance"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image": [{
        mask: ["none", b, g]
      }],
      // ---------------
      // --- Filters ---
      // ---------------
      /**
       * Filter
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          b,
          g
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: $e()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [S, b, g]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [S, b, g]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          P,
          yt,
          vt
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": w()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", S, b, g]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [S, b, g]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", S, b, g]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [S, b, g]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", S, b, g]
      }],
      /**
       * Backdrop Filter
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          b,
          g
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": $e()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [S, b, g]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [S, b, g]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", S, b, g]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [S, b, g]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", S, b, g]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [S, b, g]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [S, b, g]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", S, b, g]
      }],
      // --------------
      // --- Tables ---
      // --------------
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": C()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": C()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": C()
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // ---------------------------------
      // --- Transitions and Animation ---
      // ---------------------------------
      /**
       * Transition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", b, g]
      }],
      /**
       * Transition Behavior
       * @see https://tailwindcss.com/docs/transition-behavior
       */
      "transition-behavior": [{
        transition: ["normal", "discrete"]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: [S, "initial", b, g]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", te, b, g]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [S, b, g]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", B, b, g]
      }],
      // ------------------
      // --- Transforms ---
      // ------------------
      /**
       * Backface Visibility
       * @see https://tailwindcss.com/docs/backface-visibility
       */
      backface: [{
        backface: ["hidden", "visible"]
      }],
      /**
       * Perspective
       * @see https://tailwindcss.com/docs/perspective
       */
      perspective: [{
        perspective: [Y, b, g]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": ae()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: _e()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": _e()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": _e()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": _e()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: ve()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": ve()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": ve()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": ve()
      }],
      /**
       * Scale 3D
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-3d": ["scale-3d"],
      /**
       * Skew
       * @see https://tailwindcss.com/docs/skew
       */
      skew: [{
        skew: et()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": et()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": et()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [b, g, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: ae()
      }],
      /**
       * Transform Style
       * @see https://tailwindcss.com/docs/transform-style
       */
      "transform-style": [{
        transform: ["3d", "flat"]
      }],
      /**
       * Translate
       * @see https://tailwindcss.com/docs/translate
       */
      translate: [{
        translate: Ee()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": Ee()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": Ee()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": Ee()
      }],
      /**
       * Translate None
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-none": ["translate-none"],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: w()
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: w()
      }],
      /**
       * Color Scheme
       * @see https://tailwindcss.com/docs/color-scheme
       */
      "color-scheme": [{
        scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", b, g]
      }],
      /**
       * Field Sizing
       * @see https://tailwindcss.com/docs/field-sizing
       */
      "field-sizing": [{
        "field-sizing": ["fixed", "content"]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["auto", "none"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "", "y", "x"]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": C()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": C()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": C()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": C()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": C()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": C()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": C()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": C()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": C()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": C()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": C()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": C()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": C()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": C()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": C()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": C()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": C()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": C()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", b, g]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...w()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [S, ot, Ae, Gt]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...w()]
      }],
      // ---------------------
      // --- Accessibility ---
      // ---------------------
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["right", "left"],
      "inset-y": ["top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
      px: ["pr", "pl"],
      py: ["pt", "pb"],
      m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
      mx: ["mr", "ml"],
      my: ["mt", "mb"],
      size: ["w", "h"],
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-r", "border-w-l"],
      "border-w-y": ["border-w-t", "border-w-b"],
      "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-r", "border-color-l"],
      "border-color-y": ["border-color-t", "border-color-b"],
      translate: ["translate-x", "translate-y", "translate-none"],
      "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pt", "scroll-pb"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      "font-size": ["leading"]
    },
    orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
  };
}, lu = /* @__PURE__ */ Ll(cu);
function rr(...e) {
  return lu(Sn(e));
}
function uu({ className: e, ...t }) {
  return /* @__PURE__ */ E.jsx(
    "div",
    {
      "data-slot": "skeleton",
      className: rr(
        "bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-md",
        e
      ),
      ...t
    }
  );
}
const Wr = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Yr = Sn, du = (e, t) => (r) => {
  var n;
  if (t?.variants == null) return Yr(e, r?.class, r?.className);
  const { variants: o, defaultVariants: i } = t, a = Object.keys(o).map((d) => {
    const m = r?.[d], _ = i?.[d];
    if (m === null) return null;
    const R = Wr(m) || Wr(_);
    return o[d][R];
  }), c = r && Object.entries(r).reduce((d, m) => {
    let [_, R] = m;
    return R === void 0 || (d[_] = R), d;
  }, {}), l = t == null || (n = t.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((d, m) => {
    let { class: _, className: R, ...P } = m;
    return Object.entries(P).every((I) => {
      let [Y, re] = I;
      return Array.isArray(re) ? re.includes({
        ...i,
        ...c
      }[Y]) : {
        ...i,
        ...c
      }[Y] === re;
    }) ? [
      ...d,
      _,
      R
    ] : d;
  }, []);
  return Yr(e, a, l, r?.class, r?.className);
}, pu = du(
  "relative w-full rounded-lg border px-4 py-3 text-sm grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        destructive: "text-destructive bg-card [&>svg]:text-current *:data-[slot=alert-description]:text-destructive/90"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Rt({
  className: e,
  variant: t,
  ...r
}) {
  return /* @__PURE__ */ E.jsx(
    "div",
    {
      "data-slot": "alert",
      role: "alert",
      className: rr(pu({ variant: t }), e),
      ...r
    }
  );
}
function Ct({
  className: e,
  ...t
}) {
  return /* @__PURE__ */ E.jsx(
    "div",
    {
      "data-slot": "alert-description",
      className: rr(
        "text-muted-foreground col-start-2 grid justify-items-start gap-1 text-sm [&_p]:leading-relaxed",
        e
      ),
      ...t
    }
  );
}
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fu = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), mu = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, r, n) => n ? n.toUpperCase() : r.toLowerCase()
), Jr = (e) => {
  const t = mu(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, Nn = (...e) => e.filter((t, r, n) => !!t && t.trim() !== "" && n.indexOf(t) === r).join(" ").trim(), hu = (e) => {
  for (const t in e)
    if (t.startsWith("aria-") || t === "role" || t === "title")
      return !0;
};
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var gu = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bu = Xr(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: n,
    className: o = "",
    children: i,
    iconNode: a,
    ...c
  }, l) => Ut(
    "svg",
    {
      ref: l,
      ...gu,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: n ? Number(r) * 24 / Number(t) : r,
      className: Nn("lucide", o),
      ...!i && !hu(c) && { "aria-hidden": "true" },
      ...c
    },
    [
      ...a.map(([d, m]) => Ut(d, m)),
      ...Array.isArray(i) ? i : [i]
    ]
  )
);
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mn = (e, t) => {
  const r = Xr(
    ({ className: n, ...o }, i) => Ut(bu, {
      ref: i,
      iconNode: t,
      className: Nn(
        `lucide-${fu(Jr(e))}`,
        `lucide-${e}`,
        n
      ),
      ...o
    })
  );
  return r.displayName = Jr(e), r;
};
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vu = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], yu = Mn("loader-circle", vu);
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wu = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], St = Mn("triangle-alert", wu);
class _u extends Te.Component {
  constructor(t) {
    super(t), this.state = { hasError: !1, error: null, componentType: t.componentType };
  }
  static getDerivedStateFromError(t) {
    return { hasError: !0, error: t, componentType: "" };
  }
  componentDidCatch(t, r) {
    console.error("DynamicRenderer Error:", t, r), this.props.onError?.(t, this.props.componentType);
  }
  render() {
    return this.state.hasError ? /* @__PURE__ */ E.jsxs(Rt, { className: "border-red-200 bg-red-50", children: [
      /* @__PURE__ */ E.jsx(St, { className: "h-4 w-4 text-red-600" }),
      /* @__PURE__ */ E.jsxs(Ct, { className: "text-red-800", children: [
        "Failed to render ",
        this.props.componentType,
        " component: ",
        this.state.error?.message
      ] })
    ] }) : this.props.children;
  }
}
const Fn = ({ componentType: e }) => /* @__PURE__ */ E.jsxs("div", { className: "space-y-2 p-4 border border-gray-200 rounded-lg", children: [
  /* @__PURE__ */ E.jsxs("div", { className: "flex items-center space-x-2", children: [
    /* @__PURE__ */ E.jsx(yu, { className: "h-4 w-4 animate-spin text-gray-600" }),
    /* @__PURE__ */ E.jsxs("span", { className: "text-sm text-gray-600", children: [
      "Loading ",
      e,
      "..."
    ] })
  ] }),
  /* @__PURE__ */ E.jsx(uu, { className: "h-20 w-full" })
] }), Kr = ({ componentType: e, error: t }) => /* @__PURE__ */ E.jsxs(Rt, { className: "border-yellow-200 bg-yellow-50", children: [
  /* @__PURE__ */ E.jsx(St, { className: "h-4 w-4 text-yellow-600" }),
  /* @__PURE__ */ E.jsxs(Ct, { className: "text-yellow-800", children: [
    'Component "',
    e,
    '" is not available: ',
    t.message
  ] })
] }), at = /* @__PURE__ */ new Map(), ku = async (e) => {
  try {
    if (at.has(e))
      return at.get(e);
    let t = null;
    switch (e) {
      case "card":
        try {
          const { CardRenderer: r } = await import("./CardRenderer-COE4dJrG.js");
          t = r;
        } catch {
          console.warn("CardRenderer not found, using GenericRenderer");
        }
        break;
      case "button":
        try {
          const { ButtonRenderer: r } = await import("./ButtonRenderer-Ge8S22Tj.js");
          t = r;
        } catch {
          console.warn("ButtonRenderer not found, using GenericRenderer");
        }
        break;
      case "input":
        try {
          const { InputRenderer: r } = await import("./InputRenderer-CkOceuEG.js");
          t = r;
        } catch {
          console.warn("InputRenderer not found, using GenericRenderer");
        }
        break;
      case "form":
        try {
          const { FormRenderer: r } = await import("./FormRenderer-Cc7A1s9i.js");
          t = r;
        } catch {
          console.warn("FormRenderer not found, using GenericRenderer");
        }
        break;
      case "table":
        try {
          const { TableRenderer: r } = await import("./TableRenderer-CVIPf9xa.js");
          t = r;
        } catch {
          console.warn("TableRenderer not found, using GenericRenderer");
        }
        break;
      case "chart":
        try {
          const { ChartRenderer: r } = await import("./ChartRenderer-C1NOCMp3.js");
          t = r;
        } catch {
          console.warn("ChartRenderer not found, using GenericRenderer");
        }
        break;
      case "accordion":
        try {
          const { AccordionRenderer: r } = await import("./AccordionRenderer-CJekaNmY.js");
          t = r;
        } catch {
          console.warn("AccordionRenderer not found, using GenericRenderer");
        }
        break;
      case "tabs":
        try {
          const { TabsRenderer: r } = await import("./TabsRenderer-BcV6hHmt.js");
          t = r;
        } catch {
          console.warn("TabsRenderer not found, using GenericRenderer");
        }
        break;
      case "dialog":
        try {
          const { DialogRenderer: r } = await import("./DialogRenderer-DS1N15vw.js");
          t = r;
        } catch {
          console.warn("DialogRenderer not found, using GenericRenderer");
        }
        break;
      case "alert":
        try {
          const { AlertRenderer: r } = await import("./AlertRenderer-Cb2ot47H.js");
          t = r;
        } catch {
          console.warn("AlertRenderer not found, using GenericRenderer");
        }
        break;
      case "avatar":
        try {
          const { AvatarRenderer: r } = await import("./AvatarRenderer-Cwyegsw-.js");
          t = r;
        } catch {
          console.warn("AvatarRenderer not found, using GenericRenderer");
        }
        break;
      case "badge":
        try {
          const { BadgeRenderer: r } = await import("./BadgeRenderer-DMed5DLs.js");
          t = r;
        } catch {
          console.warn("BadgeRenderer not found, using GenericRenderer");
        }
        break;
      case "progress":
        try {
          const { ProgressRenderer: r } = await import("./ProgressRenderer-DX5qPtkU.js");
          t = r;
        } catch {
          console.warn("ProgressRenderer not found, using GenericRenderer");
        }
        break;
      case "section":
        try {
          const { SectionRenderer: r } = await import("./SectionRenderer-f_Kceqoj.js");
          t = r;
        } catch {
          console.warn("SectionRenderer not found, using GenericRenderer");
        }
        break;
      case "text":
        try {
          const { TextRenderer: r } = await import("./TextRenderer-XdnUp79_.js");
          t = r;
        } catch {
          console.warn("TextRenderer not found, using GenericRenderer");
        }
        break;
      case "drawer":
        try {
          const { DrawerRenderer: r } = await import("./DrawerRenderer-DqAHZ86a.js");
          t = r;
        } catch {
          console.warn("DrawerRenderer not found, using GenericRenderer");
        }
        break;
      case "command":
        try {
          const { CommandRenderer: r } = await import("./CommandRenderer-Di94nM38.js");
          t = r;
        } catch {
          console.warn("CommandRenderer not found, using GenericRenderer");
        }
        break;
      case "calendar":
        try {
          const { CalendarRenderer: r } = await import("./CalendarRenderer-Co-2ZkTm.js");
          t = r;
        } catch {
          console.warn("CalendarRenderer not found, using GenericRenderer");
        }
        break;
      case "dropdownMenu":
        try {
          const { DropdownMenuRenderer: r } = await import("./DropdownMenuRenderer-BZIjYTMX.js");
          t = r;
        } catch {
          console.warn("DropdownMenuRenderer not found, using GenericRenderer");
        }
        break;
      case "popover":
        try {
          const { PopoverRenderer: r } = await import("./PopoverRenderer-PIejdgWB.js");
          t = r;
        } catch {
          console.warn("PopoverRenderer not found, using GenericRenderer");
        }
        break;
      case "tooltip":
        try {
          const { TooltipRenderer: r } = await import("./TooltipRenderer-Drf2TuWk.js");
          t = r;
        } catch {
          console.warn("TooltipRenderer not found, using GenericRenderer");
        }
        break;
      case "resizable":
        try {
          const { ResizableRenderer: r } = await import("./ResizableRenderer-D00ge-5N.js");
          t = r;
        } catch {
          console.warn("ResizableRenderer not found, using GenericRenderer");
        }
        break;
      case "datePicker":
        try {
          const { DatePickerRenderer: r } = await import("./DatePickerRenderer-DijLanf3.js");
          t = r;
        } catch {
          console.warn("DatePickerRenderer not found, using GenericRenderer");
        }
        break;
      case "checkbox":
        try {
          const { CheckboxRenderer: r } = await import("./CheckboxRenderer-9tFX2VEh.js");
          t = r;
        } catch {
          console.warn("CheckboxRenderer not found, using GenericRenderer");
        }
        break;
      case "select":
        try {
          const { SelectRenderer: r } = await import("./SelectRenderer-f9tLL6B2.js");
          t = r;
        } catch {
          console.warn("SelectRenderer not found, using GenericRenderer");
        }
        break;
      case "textarea":
        try {
          const { TextareaRenderer: r } = await import("./TextareaRenderer-GkTZit55.js");
          t = r;
        } catch {
          console.warn("TextareaRenderer not found, using GenericRenderer");
        }
        break;
      case "slider":
        try {
          const { SliderRenderer: r } = await import("./SliderRenderer-CB5S53z6.js");
          t = r;
        } catch {
          console.warn("SliderRenderer not found, using GenericRenderer");
        }
        break;
      case "switch":
        try {
          const { SwitchRenderer: r } = await import("./SwitchRenderer-CG-MnDcY.js");
          t = r;
        } catch {
          console.warn("SwitchRenderer not found, using GenericRenderer");
        }
        break;
      case "separator":
        try {
          const { SeparatorRenderer: r } = await import("./SeparatorRenderer-B0hAxhff.js");
          t = r;
        } catch {
          console.warn("SeparatorRenderer not found, using GenericRenderer");
        }
        break;
      case "breadcrumb":
        try {
          const { BreadcrumbRenderer: r } = await import("./BreadcrumbRenderer-kyeZDd5D.js");
          t = r;
        } catch {
          console.warn("BreadcrumbRenderer not found, using GenericRenderer");
        }
        break;
      case "sheet":
        try {
          const { SheetRenderer: r } = await import("./SheetRenderer-DpGL_wjL.js");
          t = r;
        } catch {
          console.warn("SheetRenderer not found, using GenericRenderer");
        }
        break;
      case "alertDialog":
        try {
          const { AlertDialogRenderer: r } = await import("./AlertDialogRenderer-CDaAekdC.js");
          t = r;
        } catch {
          console.warn("AlertDialogRenderer not found, using GenericRenderer");
        }
        break;
      case "collapsible":
        try {
          const { CollapsibleRenderer: r } = await import("./CollapsibleRenderer-4t0k1YJe.js");
          t = r;
        } catch {
          console.warn("CollapsibleRenderer not found, using GenericRenderer");
        }
        break;
      case "pagination":
        try {
          const { PaginationRenderer: r } = await import("./PaginationRenderer-BRa-0PtT.js");
          t = r;
        } catch {
          console.warn("PaginationRenderer not found, using GenericRenderer");
        }
        break;
      case "stepper":
        try {
          const { StepperRenderer: r } = await import("./StepperRenderer-DnsrYhcT.js");
          t = r;
        } catch {
          console.warn("StepperRenderer not found, using GenericRenderer");
        }
        break;
      case "dataTable":
        try {
          const { DataTableRenderer: r } = await import("./DataTableRenderer-BeC-Ytc0.js");
          t = r;
        } catch {
          console.warn("DataTableRenderer not found, using GenericRenderer");
        }
        break;
      case "aspectRatio":
        try {
          const { AspectRatioRenderer: r } = await import("./AspectRatioRenderer-Bz4niK8v.js");
          t = r;
        } catch {
          console.warn("AspectRatioRenderer not found, using GenericRenderer");
        }
        break;
      default:
        try {
          const { GenericRenderer: r } = await import("./GenericRenderer-kcIepbBP.js");
          t = r;
        } catch {
          console.error(`Even GenericRenderer failed to load for ${e}`);
        }
        break;
    }
    if (t)
      at.set(e, t);
    else
      try {
        const { GenericRenderer: r } = await import("./GenericRenderer-kcIepbBP.js");
        t = r, at.set(e, t);
      } catch {
        console.error(`Failed to load any renderer for ${e}`);
      }
    return t;
  } catch (t) {
    console.error(`Failed to load renderer for ${e}:`, t);
    try {
      const { GenericRenderer: r } = await import("./GenericRenderer-kcIepbBP.js");
      return at.set(e, r), r;
    } catch {
      return console.error(`Critical error: Could not load any renderer for ${e}`), null;
    }
  }
}, xu = ({ component: e, onRender: t }) => {
  const [r, n] = Te.useState(null), [o, i] = Te.useState(!0), [a, c] = Te.useState(null);
  return Te.useEffect(() => {
    (async () => {
      try {
        i(!0), c(null);
        const d = await ku(e.type);
        if (d)
          n(() => d), t?.(e.type, e);
        else
          throw new Error(`No renderer available for component type: ${e.type}`);
      } catch (d) {
        c(d instanceof Error ? d : new Error("Unknown error"));
      } finally {
        i(!1);
      }
    })();
  }, [e.type, t]), o ? /* @__PURE__ */ E.jsx(Fn, { componentType: e.type }) : a ? /* @__PURE__ */ E.jsx(Kr, { componentType: e.type, error: a }) : r ? /* @__PURE__ */ E.jsx(r, { ...e }) : /* @__PURE__ */ E.jsx(Kr, { componentType: e.type, error: new Error("Renderer not found") });
}, $t = ({
  component: e,
  fallback: t,
  onError: r,
  onRender: n
}) => {
  const o = Ur.validateComponentProps(e.type, e);
  return o.success ? Ur.isComponentAvailable(e.type) ? /* @__PURE__ */ E.jsx(
    _u,
    {
      componentType: e.type,
      onError: r,
      children: /* @__PURE__ */ E.jsx(po, { fallback: t || /* @__PURE__ */ E.jsx(Fn, { componentType: e.type }), children: /* @__PURE__ */ E.jsx(
        xu,
        {
          component: o.data,
          onRender: n
        }
      ) })
    }
  ) : /* @__PURE__ */ E.jsxs(Rt, { className: "border-yellow-200 bg-yellow-50", children: [
    /* @__PURE__ */ E.jsx(St, { className: "h-4 w-4 text-yellow-600" }),
    /* @__PURE__ */ E.jsxs(Ct, { className: "text-yellow-800", children: [
      'Component "',
      e.type,
      '" is not available'
    ] })
  ] }) : (console.error("Component validation failed:", o.error), console.error("Component data:", e), console.error("Component type:", e.type), /* @__PURE__ */ E.jsxs(Rt, { className: "border-red-200 bg-red-50", children: [
    /* @__PURE__ */ E.jsx(St, { className: "h-4 w-4 text-red-600" }),
    /* @__PURE__ */ E.jsxs(Ct, { className: "text-red-800", children: [
      "Invalid props for ",
      e.type,
      " component: ",
      o.error?.message
    ] })
  ] }));
}, Eu = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DynamicRenderer: $t
}, Symbol.toStringTag, { value: "Module" }));
class Be {
  static instance;
  constructor() {
  }
  static getInstance() {
    return Be.instance || (Be.instance = new Be()), Be.instance;
  }
  generateDashboard(t, r = {}) {
    const n = {
      title: "Professional Dashboard",
      theme: "light",
      layout: "professional",
      density: "comfortable",
      ...r
    }, o = this.generateProfessionalLayout(t), i = this.generateProfessionalStyles(n);
    return {
      config: n,
      components: t,
      layout: o,
      styles: i
    };
  }
  isMajorComponent(t) {
    return t.type === "table" || t.type === "chart" && !t.sparkline || t.type === "tabs";
  }
  generateProfessionalLayout(t) {
    const r = [];
    let n = [];
    return t.forEach((o) => {
      this.isMajorComponent(o) ? (n.length > 0 && (r.push(n), n = []), r.push([o])) : n.push(o);
    }), n.length > 0 && r.push(n), { groups: r };
  }
  generateProfessionalStyles(t) {
    return {
      container: `
      min-h-screen w-full
      bg-gray-50
      ${t.theme === "dark" ? "dark bg-gray-900" : ""}
      p-4 md:p-6 lg:p-8
      flex flex-col
      ${t.density === "compact" ? "gap-4" : t.density === "spacious" ? "gap-8" : "gap-6"}
    `,
      group: `
      grid
      gap-6
      grid-cols-1
      md:grid-cols-2
    `,
      item: `
      w-full
      h-full
    `
    };
  }
}
const zu = Be.getInstance(), Ru = ({
  components: e,
  layoutType: t = "auto",
  className: r
}) => {
  const n = fo(() => t === "dashboard" || t === "auto" && e.length > 1 ? zu.generateDashboard(e, { layout: "professional" }) : null, [e, t]);
  if (n) {
    const o = n;
    return /* @__PURE__ */ E.jsx("div", { className: `${o.styles.container} ${r || ""}`, children: o.layout.groups.map((i, a) => /* @__PURE__ */ E.jsx("div", { className: o.styles.group, children: i.map((c, l) => {
      const d = i.length === 1 ? "md:col-span-2" : "";
      return /* @__PURE__ */ E.jsx("div", { className: `${o.styles.item} ${d}`, children: /* @__PURE__ */ E.jsx(
        $t,
        {
          component: c,
          onError: (m, _) => {
            console.error(`Dashboard rendering error for ${_}:`, m);
          }
        }
      ) }, l);
    }) }, a)) });
  }
  return /* @__PURE__ */ E.jsx("div", { className: `p-4 ${r || ""}`, children: e.map((o, i) => /* @__PURE__ */ E.jsx(
    $t,
    {
      component: o,
      onError: (a, c) => {
        console.error(`Rendering error for ${c}:`, a);
      }
    },
    i
  )) });
}, Zu = ({ json: e }) => Array.isArray(e) ? /* @__PURE__ */ E.jsx(Ru, { components: e }) : /* @__PURE__ */ E.jsx($t, { component: e }), Au = () => zn.getAllComponents().map((r) => ({
  type: r.type,
  name: r.name,
  description: r.description
  // We can add more metadata here if needed, like props schema
}));
export {
  nn as $,
  Rt as A,
  $t as D,
  Zu as G,
  wn as Z,
  Su as _,
  Mn as a,
  xr as b,
  Ur as c,
  rr as d,
  $u as e,
  y as f,
  Sn as g,
  Ct as h,
  du as i,
  E as j,
  Au as k,
  Eu as l,
  O as o,
  kr as p,
  go as r,
  p as s
};
