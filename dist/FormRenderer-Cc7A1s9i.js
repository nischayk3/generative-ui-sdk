import { _ as lt, Z as ut, a as ct, p as dt, b as ft, $ as mt, j as h, d as ue, o as ar, s as _e, e as yt, f as or } from "./index-D9u0JtRJ.js";
import * as q from "react";
import k from "react";
import { S as ht, u as Le } from "./index-V0MTCoRl.js";
import { P as ge } from "./index-Ck6gzJQD.js";
import { B as nr } from "./button-6Ivrhj03.js";
import { C as vt, a as gt, b as bt, c as pt, d as xt } from "./card-DPZSpLil.js";
import { I as _t } from "./input-DCrloU8Y.js";
import { T as Vt } from "./textarea-dg6drDbq.js";
import { S as Ft, a as wt, b as Ct, c as kt, d as At } from "./select-DzG_jNz7.js";
import { C as Rt } from "./checkbox-C3U8yyBS.js";
import { u as St, c as Pe } from "./index-C0UREtMP.js";
import { c as Fr } from "./index-xUOe3giu.js";
import { c as wr, R as Et, I as Dt } from "./index-DMf3Gdq_.js";
import { u as jt } from "./index-_fjXc5CK.js";
import { u as Nt } from "./index-BGQepRFJ.js";
import { u as Pt } from "./index-BZPx6jYI.js";
import { P as It } from "./index-bJPGoA-Y.js";
import { S as Mt } from "./switch-C-0QWmGN.js";
import { S as Ot } from "./slider-DKo2IeUM.js";
import { f as Lt, C as Tt } from "./calendar-BSEZ57Qd.js";
import { P as Ut, a as qt, b as Bt } from "./popover-BO7JVbry.js";
import { C as $t } from "./calendar-BLwyI51e.js";
function Gt(e) {
  return lt(ut, e);
}
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wt = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], Ht = ct("circle", Wt);
var be = (e) => e.type === "checkbox", le = (e) => e instanceof Date, G = (e) => e == null;
const Cr = (e) => typeof e == "object";
var T = (e) => !G(e) && !Array.isArray(e) && Cr(e) && !le(e), kr = (e) => T(e) && e.target ? be(e.target) ? e.target.checked : e.target.value : e, zt = (e) => e.substring(0, e.search(/\.\d+(\.|$)/)) || e, Ar = (e, t) => e.has(zt(t)), Kt = (e) => {
  const t = e.constructor && e.constructor.prototype;
  return T(t) && t.hasOwnProperty("isPrototypeOf");
}, Te = typeof window < "u" && typeof window.HTMLElement < "u" && typeof document < "u";
function U(e) {
  let t;
  const r = Array.isArray(e), s = typeof FileList < "u" ? e instanceof FileList : !1;
  if (e instanceof Date)
    t = new Date(e);
  else if (!(Te && (e instanceof Blob || s)) && (r || T(e)))
    if (t = r ? [] : Object.create(Object.getPrototypeOf(e)), !r && !Kt(e))
      t = e;
    else
      for (const o in e)
        e.hasOwnProperty(o) && (t[o] = U(e[o]));
  else
    return e;
  return t;
}
var Ce = (e) => /^\w*$/.test(e), O = (e) => e === void 0, Ue = (e) => Array.isArray(e) ? e.filter(Boolean) : [], qe = (e) => Ue(e.replace(/["|']|\]/g, "").split(/\.|\[/)), m = (e, t, r) => {
  if (!t || !T(e))
    return r;
  const s = (Ce(t) ? [t] : qe(t)).reduce((o, a) => G(o) ? o : o[a], e);
  return O(s) || s === e ? O(e[t]) ? r : e[t] : s;
}, z = (e) => typeof e == "boolean", S = (e, t, r) => {
  let s = -1;
  const o = Ce(t) ? [t] : qe(t), a = o.length, l = a - 1;
  for (; ++s < a; ) {
    const c = o[s];
    let F = r;
    if (s !== l) {
      const w = e[c];
      F = T(w) || Array.isArray(w) ? w : isNaN(+o[s + 1]) ? {} : [];
    }
    if (c === "__proto__" || c === "constructor" || c === "prototype")
      return;
    e[c] = F, e = e[c];
  }
};
const Ve = {
  BLUR: "blur",
  FOCUS_OUT: "focusout",
  CHANGE: "change"
}, X = {
  onBlur: "onBlur",
  onChange: "onChange",
  onSubmit: "onSubmit",
  onTouched: "onTouched",
  all: "all"
}, se = {
  max: "max",
  min: "min",
  maxLength: "maxLength",
  minLength: "minLength",
  pattern: "pattern",
  required: "required",
  validate: "validate"
}, Be = k.createContext(null);
Be.displayName = "HookFormContext";
const ke = () => k.useContext(Be), Zt = (e) => {
  const { children: t, ...r } = e;
  return k.createElement(Be.Provider, { value: r }, t);
};
var Rr = (e, t, r, s = !0) => {
  const o = {
    defaultValues: t._defaultValues
  };
  for (const a in e)
    Object.defineProperty(o, a, {
      get: () => {
        const l = a;
        return t._proxyFormState[l] !== X.all && (t._proxyFormState[l] = !s || X.all), r && (r[l] = !0), e[l];
      }
    });
  return o;
};
const $e = typeof window < "u" ? k.useLayoutEffect : k.useEffect;
function Sr(e) {
  const t = ke(), { control: r = t.control, disabled: s, name: o, exact: a } = e || {}, [l, c] = k.useState(r._formState), F = k.useRef({
    isDirty: !1,
    isLoading: !1,
    dirtyFields: !1,
    touchedFields: !1,
    validatingFields: !1,
    isValidating: !1,
    isValid: !1,
    errors: !1
  });
  return $e(() => r._subscribe({
    name: o,
    formState: F.current,
    exact: a,
    callback: (w) => {
      !s && c({
        ...r._formState,
        ...w
      });
    }
  }), [o, s, a]), k.useEffect(() => {
    F.current.isValid && r._setValid(!0);
  }, [r]), k.useMemo(() => Rr(l, r, F.current, !1), [l, r]);
}
var K = (e) => typeof e == "string", Er = (e, t, r, s, o) => K(e) ? (s && t.watch.add(e), m(r, e, o)) : Array.isArray(e) ? e.map((a) => (s && t.watch.add(a), m(r, a))) : (s && (t.watchAll = !0), r), Ie = (e) => G(e) || !Cr(e);
function ie(e, t, r = /* @__PURE__ */ new WeakSet()) {
  if (Ie(e) || Ie(t))
    return e === t;
  if (le(e) && le(t))
    return e.getTime() === t.getTime();
  const s = Object.keys(e), o = Object.keys(t);
  if (s.length !== o.length)
    return !1;
  if (r.has(e) || r.has(t))
    return !0;
  r.add(e), r.add(t);
  for (const a of s) {
    const l = e[a];
    if (!o.includes(a))
      return !1;
    if (a !== "ref") {
      const c = t[a];
      if (le(l) && le(c) || T(l) && T(c) || Array.isArray(l) && Array.isArray(c) ? !ie(l, c, r) : l !== c)
        return !1;
    }
  }
  return !0;
}
function Yt(e) {
  const t = ke(), { control: r = t.control, name: s, defaultValue: o, disabled: a, exact: l, compute: c } = e || {}, F = k.useRef(o), w = k.useRef(c), g = k.useRef(void 0);
  w.current = c;
  const _ = k.useMemo(() => r._getWatch(s, F.current), [r, s]), [x, j] = k.useState(w.current ? w.current(_) : _);
  return $e(() => r._subscribe({
    name: s,
    formState: {
      values: !0
    },
    exact: l,
    callback: (D) => {
      if (!a) {
        const b = Er(s, r._names, D.values || r._formValues, !1, F.current);
        if (w.current) {
          const v = w.current(b);
          ie(v, g.current) || (j(v), g.current = v);
        } else
          j(b);
      }
    }
  }), [r, a, s, l]), k.useEffect(() => r._removeUnmounted()), x;
}
function Xt(e) {
  const t = ke(), { name: r, disabled: s, control: o = t.control, shouldUnregister: a, defaultValue: l } = e, c = Ar(o._names.array, r), F = k.useMemo(() => m(o._formValues, r, m(o._defaultValues, r, l)), [o, r, l]), w = Yt({
    control: o,
    name: r,
    defaultValue: F,
    exact: !0
  }), g = Sr({
    control: o,
    name: r,
    exact: !0
  }), _ = k.useRef(e), x = k.useRef(void 0), j = k.useRef(o.register(r, {
    ...e.rules,
    value: w,
    ...z(e.disabled) ? { disabled: e.disabled } : {}
  }));
  _.current = e;
  const D = k.useMemo(() => Object.defineProperties({}, {
    invalid: {
      enumerable: !0,
      get: () => !!m(g.errors, r)
    },
    isDirty: {
      enumerable: !0,
      get: () => !!m(g.dirtyFields, r)
    },
    isTouched: {
      enumerable: !0,
      get: () => !!m(g.touchedFields, r)
    },
    isValidating: {
      enumerable: !0,
      get: () => !!m(g.validatingFields, r)
    },
    error: {
      enumerable: !0,
      get: () => m(g.errors, r)
    }
  }), [g, r]), b = k.useCallback((I) => j.current.onChange({
    target: {
      value: kr(I),
      name: r
    },
    type: Ve.CHANGE
  }), [r]), v = k.useCallback(() => j.current.onBlur({
    target: {
      value: m(o._formValues, r),
      name: r
    },
    type: Ve.BLUR
  }), [r, o._formValues]), V = k.useCallback((I) => {
    const B = m(o._fields, r);
    B && I && (B._f.ref = {
      focus: () => I.focus && I.focus(),
      select: () => I.select && I.select(),
      setCustomValidity: (P) => I.setCustomValidity(P),
      reportValidity: () => I.reportValidity()
    });
  }, [o._fields, r]), C = k.useMemo(() => ({
    name: r,
    value: w,
    ...z(s) || g.disabled ? { disabled: g.disabled || s } : {},
    onChange: b,
    onBlur: v,
    ref: V
  }), [r, s, g.disabled, b, v, V, w]);
  return k.useEffect(() => {
    const I = o._options.shouldUnregister || a, B = x.current;
    B && B !== r && !c && o.unregister(B), o.register(r, {
      ..._.current.rules,
      ...z(_.current.disabled) ? { disabled: _.current.disabled } : {}
    });
    const P = (te, Q) => {
      const oe = m(o._fields, te);
      oe && oe._f && (oe._f.mount = Q);
    };
    if (P(r, !0), I) {
      const te = U(m(o._options.defaultValues, r));
      S(o._defaultValues, r, te), O(m(o._formValues, r)) && S(o._formValues, r, te);
    }
    return !c && o.register(r), x.current = r, () => {
      (c ? I && !o._state.action : I) ? o.unregister(r) : P(r, !1);
    };
  }, [r, o, c, a]), k.useEffect(() => {
    o._setDisabledField({
      disabled: s,
      name: r
    });
  }, [s, r, o]), k.useMemo(() => ({
    field: C,
    formState: g,
    fieldState: D
  }), [C, g, D]);
}
const Jt = (e) => e.render(Xt(e));
var Ge = (e, t, r, s, o) => t ? {
  ...r[e],
  types: {
    ...r[e] && r[e].types ? r[e].types : {},
    [s]: o || !0
  }
} : {}, he = (e) => Array.isArray(e) ? e : [e], lr = () => {
  let e = [];
  return {
    get observers() {
      return e;
    },
    next: (o) => {
      for (const a of e)
        a.next && a.next(o);
    },
    subscribe: (o) => (e.push(o), {
      unsubscribe: () => {
        e = e.filter((a) => a !== o);
      }
    }),
    unsubscribe: () => {
      e = [];
    }
  };
};
function Dr(e, t) {
  const r = {};
  for (const s in e)
    if (e.hasOwnProperty(s)) {
      const o = e[s], a = t[s];
      if (o && T(o) && a) {
        const l = Dr(o, a);
        T(l) && (r[s] = l);
      } else e[s] && (r[s] = a);
    }
  return r;
}
var H = (e) => T(e) && !Object.keys(e).length, We = (e) => e.type === "file", J = (e) => typeof e == "function", Fe = (e) => {
  if (!Te)
    return !1;
  const t = e ? e.ownerDocument : 0;
  return e instanceof (t && t.defaultView ? t.defaultView.HTMLElement : HTMLElement);
}, jr = (e) => e.type === "select-multiple", He = (e) => e.type === "radio", Qt = (e) => He(e) || be(e), Ne = (e) => Fe(e) && e.isConnected;
function es(e, t) {
  const r = t.slice(0, -1).length;
  let s = 0;
  for (; s < r; )
    e = O(e) ? s++ : e[t[s++]];
  return e;
}
function rs(e) {
  for (const t in e)
    if (e.hasOwnProperty(t) && !O(e[t]))
      return !1;
  return !0;
}
function L(e, t) {
  const r = Array.isArray(t) ? t : Ce(t) ? [t] : qe(t), s = r.length === 1 ? e : es(e, r), o = r.length - 1, a = r[o];
  return s && delete s[a], o !== 0 && (T(s) && H(s) || Array.isArray(s) && rs(s)) && L(e, r.slice(0, -1)), e;
}
var ts = (e) => {
  for (const t in e)
    if (J(e[t]))
      return !0;
  return !1;
};
function Nr(e) {
  return Array.isArray(e) || T(e) && !ts(e);
}
function Me(e, t = {}) {
  for (const r in e)
    Nr(e[r]) ? (t[r] = Array.isArray(e[r]) ? [] : {}, Me(e[r], t[r])) : G(e[r]) || (t[r] = !0);
  return t;
}
function fe(e, t, r) {
  r || (r = Me(t));
  for (const s in e)
    Nr(e[s]) ? O(t) || Ie(r[s]) ? r[s] = Me(e[s], Array.isArray(e[s]) ? [] : {}) : fe(e[s], G(t) ? {} : t[s], r[s]) : r[s] = !ie(e[s], t[s]);
  return r;
}
const ur = {
  value: !1,
  isValid: !1
}, cr = { value: !0, isValid: !0 };
var Pr = (e) => {
  if (Array.isArray(e)) {
    if (e.length > 1) {
      const t = e.filter((r) => r && r.checked && !r.disabled).map((r) => r.value);
      return { value: t, isValid: !!t.length };
    }
    return e[0].checked && !e[0].disabled ? (
      // @ts-expect-error expected to work in the browser
      e[0].attributes && !O(e[0].attributes.value) ? O(e[0].value) || e[0].value === "" ? cr : { value: e[0].value, isValid: !0 } : cr
    ) : ur;
  }
  return ur;
}, Ir = (e, { valueAsNumber: t, valueAsDate: r, setValueAs: s }) => O(e) ? e : t ? e === "" ? NaN : e && +e : r && K(e) ? new Date(e) : s ? s(e) : e;
const dr = {
  isValid: !1,
  value: null
};
var Mr = (e) => Array.isArray(e) ? e.reduce((t, r) => r && r.checked && !r.disabled ? {
  isValid: !0,
  value: r.value
} : t, dr) : dr;
function fr(e) {
  const t = e.ref;
  return We(t) ? t.files : He(t) ? Mr(e.refs).value : jr(t) ? [...t.selectedOptions].map(({ value: r }) => r) : be(t) ? Pr(e.refs).value : Ir(O(t.value) ? e.ref.value : t.value, e);
}
var ss = (e, t, r, s) => {
  const o = {};
  for (const a of e) {
    const l = m(t, a);
    l && S(o, a, l._f);
  }
  return {
    criteriaMode: r,
    names: [...e],
    fields: o,
    shouldUseNativeValidation: s
  };
}, we = (e) => e instanceof RegExp, ye = (e) => O(e) ? e : we(e) ? e.source : T(e) ? we(e.value) ? e.value.source : e.value : e, mr = (e) => ({
  isOnSubmit: !e || e === X.onSubmit,
  isOnBlur: e === X.onBlur,
  isOnChange: e === X.onChange,
  isOnAll: e === X.all,
  isOnTouch: e === X.onTouched
});
const yr = "AsyncFunction";
var is = (e) => !!e && !!e.validate && !!(J(e.validate) && e.validate.constructor.name === yr || T(e.validate) && Object.values(e.validate).find((t) => t.constructor.name === yr)), as = (e) => e.mount && (e.required || e.min || e.max || e.maxLength || e.minLength || e.pattern || e.validate), hr = (e, t, r) => !r && (t.watchAll || t.watch.has(e) || [...t.watch].some((s) => e.startsWith(s) && /^\.\w+/.test(e.slice(s.length))));
const ve = (e, t, r, s) => {
  for (const o of r || Object.keys(e)) {
    const a = m(e, o);
    if (a) {
      const { _f: l, ...c } = a;
      if (l) {
        if (l.refs && l.refs[0] && t(l.refs[0], o) && !s)
          return !0;
        if (l.ref && t(l.ref, l.name) && !s)
          return !0;
        if (ve(c, t))
          break;
      } else if (T(c) && ve(c, t))
        break;
    }
  }
};
function vr(e, t, r) {
  const s = m(e, r);
  if (s || Ce(r))
    return {
      error: s,
      name: r
    };
  const o = r.split(".");
  for (; o.length; ) {
    const a = o.join("."), l = m(t, a), c = m(e, a);
    if (l && !Array.isArray(l) && r !== a)
      return { name: r };
    if (c && c.type)
      return {
        name: a,
        error: c
      };
    if (c && c.root && c.root.type)
      return {
        name: `${a}.root`,
        error: c.root
      };
    o.pop();
  }
  return {
    name: r
  };
}
var os = (e, t, r, s) => {
  r(e);
  const { name: o, ...a } = e;
  return H(a) || Object.keys(a).length >= Object.keys(t).length || Object.keys(a).find((l) => t[l] === (!s || X.all));
}, ns = (e, t, r) => !e || !t || e === t || he(e).some((s) => s && (r ? s === t : s.startsWith(t) || t.startsWith(s))), ls = (e, t, r, s, o) => o.isOnAll ? !1 : !r && o.isOnTouch ? !(t || e) : (r ? s.isOnBlur : o.isOnBlur) ? !e : (r ? s.isOnChange : o.isOnChange) ? e : !0, us = (e, t) => !Ue(m(e, t)).length && L(e, t), cs = (e, t, r) => {
  const s = he(m(e, r));
  return S(s, "root", t[r]), S(e, r, s), e;
};
function gr(e, t, r = "validate") {
  if (K(e) || Array.isArray(e) && e.every(K) || z(e) && !e)
    return {
      type: r,
      message: K(e) ? e : "",
      ref: t
    };
}
var de = (e) => T(e) && !we(e) ? e : {
  value: e,
  message: ""
}, br = async (e, t, r, s, o, a) => {
  const { ref: l, refs: c, required: F, maxLength: w, minLength: g, min: _, max: x, pattern: j, validate: D, name: b, valueAsNumber: v, mount: V } = e._f, C = m(r, b);
  if (!V || t.has(b))
    return {};
  const I = c ? c[0] : l, B = (A) => {
    o && I.reportValidity && (I.setCustomValidity(z(A) ? "" : A || ""), I.reportValidity());
  }, P = {}, te = He(l), Q = be(l), oe = te || Q, Y = (v || We(l)) && O(l.value) && O(C) || Fe(l) && l.value === "" || C === "" || Array.isArray(C) && !C.length, ne = Ge.bind(null, b, s, P), ee = (A, E, M, $ = se.maxLength, W = se.minLength) => {
    const re = A ? E : M;
    P[b] = {
      type: A ? $ : W,
      message: re,
      ref: l,
      ...ne(A ? $ : W, re)
    };
  };
  if (a ? !Array.isArray(C) || !C.length : F && (!oe && (Y || G(C)) || z(C) && !C || Q && !Pr(c).isValid || te && !Mr(c).isValid)) {
    const { value: A, message: E } = K(F) ? { value: !!F, message: F } : de(F);
    if (A && (P[b] = {
      type: se.required,
      message: E,
      ref: I,
      ...ne(se.required, E)
    }, !s))
      return B(E), P;
  }
  if (!Y && (!G(_) || !G(x))) {
    let A, E;
    const M = de(x), $ = de(_);
    if (!G(C) && !isNaN(C)) {
      const W = l.valueAsNumber || C && +C;
      G(M.value) || (A = W > M.value), G($.value) || (E = W < $.value);
    } else {
      const W = l.valueAsDate || new Date(C), re = (pe) => /* @__PURE__ */ new Date((/* @__PURE__ */ new Date()).toDateString() + " " + pe), me = l.type == "time", ce = l.type == "week";
      K(M.value) && C && (A = me ? re(C) > re(M.value) : ce ? C > M.value : W > new Date(M.value)), K($.value) && C && (E = me ? re(C) < re($.value) : ce ? C < $.value : W < new Date($.value));
    }
    if ((A || E) && (ee(!!A, M.message, $.message, se.max, se.min), !s))
      return B(P[b].message), P;
  }
  if ((w || g) && !Y && (K(C) || a && Array.isArray(C))) {
    const A = de(w), E = de(g), M = !G(A.value) && C.length > +A.value, $ = !G(E.value) && C.length < +E.value;
    if ((M || $) && (ee(M, A.message, E.message), !s))
      return B(P[b].message), P;
  }
  if (j && !Y && K(C)) {
    const { value: A, message: E } = de(j);
    if (we(A) && !C.match(A) && (P[b] = {
      type: se.pattern,
      message: E,
      ref: l,
      ...ne(se.pattern, E)
    }, !s))
      return B(E), P;
  }
  if (D) {
    if (J(D)) {
      const A = await D(C, r), E = gr(A, I);
      if (E && (P[b] = {
        ...E,
        ...ne(se.validate, E.message)
      }, !s))
        return B(E.message), P;
    } else if (T(D)) {
      let A = {};
      for (const E in D) {
        if (!H(A) && !s)
          break;
        const M = gr(await D[E](C, r), I, E);
        M && (A = {
          ...M,
          ...ne(E, M.message)
        }, B(M.message), s && (P[b] = A));
      }
      if (!H(A) && (P[b] = {
        ref: I,
        ...A
      }, !s))
        return P;
    }
  }
  return B(!0), P;
};
const ds = {
  mode: X.onSubmit,
  reValidateMode: X.onChange,
  shouldFocusError: !0
};
function fs(e = {}) {
  let t = {
    ...ds,
    ...e
  }, r = {
    submitCount: 0,
    isDirty: !1,
    isReady: !1,
    isLoading: J(t.defaultValues),
    isValidating: !1,
    isSubmitted: !1,
    isSubmitting: !1,
    isSubmitSuccessful: !1,
    isValid: !1,
    touchedFields: {},
    dirtyFields: {},
    validatingFields: {},
    errors: t.errors || {},
    disabled: t.disabled || !1
  }, s = {}, o = T(t.defaultValues) || T(t.values) ? U(t.defaultValues || t.values) || {} : {}, a = t.shouldUnregister ? {} : U(o), l = {
    action: !1,
    mount: !1,
    watch: !1
  }, c = {
    mount: /* @__PURE__ */ new Set(),
    disabled: /* @__PURE__ */ new Set(),
    unMount: /* @__PURE__ */ new Set(),
    array: /* @__PURE__ */ new Set(),
    watch: /* @__PURE__ */ new Set()
  }, F, w = 0;
  const g = {
    isDirty: !1,
    dirtyFields: !1,
    validatingFields: !1,
    touchedFields: !1,
    isValidating: !1,
    isValid: !1,
    errors: !1
  };
  let _ = {
    ...g
  };
  const x = {
    array: lr(),
    state: lr()
  }, j = t.criteriaMode === X.all, D = (i) => (n) => {
    clearTimeout(w), w = setTimeout(i, n);
  }, b = async (i) => {
    if (!t.disabled && (g.isValid || _.isValid || i)) {
      const n = t.resolver ? H((await Q()).errors) : await Y(s, !0);
      n !== r.isValid && x.state.next({
        isValid: n
      });
    }
  }, v = (i, n) => {
    !t.disabled && (g.isValidating || g.validatingFields || _.isValidating || _.validatingFields) && ((i || Array.from(c.mount)).forEach((u) => {
      u && (n ? S(r.validatingFields, u, n) : L(r.validatingFields, u));
    }), x.state.next({
      validatingFields: r.validatingFields,
      isValidating: !H(r.validatingFields)
    }));
  }, V = (i, n = [], u, y, f = !0, d = !0) => {
    if (y && u && !t.disabled) {
      if (l.action = !0, d && Array.isArray(m(s, i))) {
        const p = u(m(s, i), y.argA, y.argB);
        f && S(s, i, p);
      }
      if (d && Array.isArray(m(r.errors, i))) {
        const p = u(m(r.errors, i), y.argA, y.argB);
        f && S(r.errors, i, p), us(r.errors, i);
      }
      if ((g.touchedFields || _.touchedFields) && d && Array.isArray(m(r.touchedFields, i))) {
        const p = u(m(r.touchedFields, i), y.argA, y.argB);
        f && S(r.touchedFields, i, p);
      }
      (g.dirtyFields || _.dirtyFields) && (r.dirtyFields = fe(o, a)), x.state.next({
        name: i,
        isDirty: ee(i, n),
        dirtyFields: r.dirtyFields,
        errors: r.errors,
        isValid: r.isValid
      });
    } else
      S(a, i, n);
  }, C = (i, n) => {
    S(r.errors, i, n), x.state.next({
      errors: r.errors
    });
  }, I = (i) => {
    r.errors = i, x.state.next({
      errors: r.errors,
      isValid: !1
    });
  }, B = (i, n, u, y) => {
    const f = m(s, i);
    if (f) {
      const d = m(a, i, O(u) ? m(o, i) : u);
      O(d) || y && y.defaultChecked || n ? S(a, i, n ? d : fr(f._f)) : M(i, d), l.mount && b();
    }
  }, P = (i, n, u, y, f) => {
    let d = !1, p = !1;
    const R = {
      name: i
    };
    if (!t.disabled) {
      if (!u || y) {
        (g.isDirty || _.isDirty) && (p = r.isDirty, r.isDirty = R.isDirty = ee(), d = p !== R.isDirty);
        const N = ie(m(o, i), n);
        p = !!m(r.dirtyFields, i), N ? L(r.dirtyFields, i) : S(r.dirtyFields, i, !0), R.dirtyFields = r.dirtyFields, d = d || (g.dirtyFields || _.dirtyFields) && p !== !N;
      }
      if (u) {
        const N = m(r.touchedFields, i);
        N || (S(r.touchedFields, i, u), R.touchedFields = r.touchedFields, d = d || (g.touchedFields || _.touchedFields) && N !== u);
      }
      d && f && x.state.next(R);
    }
    return d ? R : {};
  }, te = (i, n, u, y) => {
    const f = m(r.errors, i), d = (g.isValid || _.isValid) && z(n) && r.isValid !== n;
    if (t.delayError && u ? (F = D(() => C(i, u)), F(t.delayError)) : (clearTimeout(w), F = null, u ? S(r.errors, i, u) : L(r.errors, i)), (u ? !ie(f, u) : f) || !H(y) || d) {
      const p = {
        ...y,
        ...d && z(n) ? { isValid: n } : {},
        errors: r.errors,
        name: i
      };
      r = {
        ...r,
        ...p
      }, x.state.next(p);
    }
  }, Q = async (i) => {
    v(i, !0);
    const n = await t.resolver(a, t.context, ss(i || c.mount, s, t.criteriaMode, t.shouldUseNativeValidation));
    return v(i), n;
  }, oe = async (i) => {
    const { errors: n } = await Q(i);
    if (i)
      for (const u of i) {
        const y = m(n, u);
        y ? S(r.errors, u, y) : L(r.errors, u);
      }
    else
      r.errors = n;
    return n;
  }, Y = async (i, n, u = {
    valid: !0
  }) => {
    for (const y in i) {
      const f = i[y];
      if (f) {
        const { _f: d, ...p } = f;
        if (d) {
          const R = c.array.has(d.name), N = f._f && is(f._f);
          N && g.validatingFields && v([d.name], !0);
          const Z = await br(f, c.disabled, a, j, t.shouldUseNativeValidation && !n, R);
          if (N && g.validatingFields && v([d.name]), Z[d.name] && (u.valid = !1, n))
            break;
          !n && (m(Z, d.name) ? R ? cs(r.errors, Z, d.name) : S(r.errors, d.name, Z[d.name]) : L(r.errors, d.name));
        }
        !H(p) && await Y(p, n, u);
      }
    }
    return u.valid;
  }, ne = () => {
    for (const i of c.unMount) {
      const n = m(s, i);
      n && (n._f.refs ? n._f.refs.every((u) => !Ne(u)) : !Ne(n._f.ref)) && Re(i);
    }
    c.unMount = /* @__PURE__ */ new Set();
  }, ee = (i, n) => !t.disabled && (i && n && S(a, i, n), !ie(pe(), o)), A = (i, n, u) => Er(i, c, {
    ...l.mount ? a : O(n) ? o : K(i) ? { [i]: n } : n
  }, u, n), E = (i) => Ue(m(l.mount ? a : o, i, t.shouldUnregister ? m(o, i, []) : [])), M = (i, n, u = {}) => {
    const y = m(s, i);
    let f = n;
    if (y) {
      const d = y._f;
      d && (!d.disabled && S(a, i, Ir(n, d)), f = Fe(d.ref) && G(n) ? "" : n, jr(d.ref) ? [...d.ref.options].forEach((p) => p.selected = f.includes(p.value)) : d.refs ? be(d.ref) ? d.refs.forEach((p) => {
        (!p.defaultChecked || !p.disabled) && (Array.isArray(f) ? p.checked = !!f.find((R) => R === p.value) : p.checked = f === p.value || !!f);
      }) : d.refs.forEach((p) => p.checked = p.value === f) : We(d.ref) ? d.ref.value = "" : (d.ref.value = f, d.ref.type || x.state.next({
        name: i,
        values: U(a)
      })));
    }
    (u.shouldDirty || u.shouldTouch) && P(i, f, u.shouldTouch, u.shouldDirty, !0), u.shouldValidate && ce(i);
  }, $ = (i, n, u) => {
    for (const y in n) {
      if (!n.hasOwnProperty(y))
        return;
      const f = n[y], d = i + "." + y, p = m(s, d);
      (c.array.has(i) || T(f) || p && !p._f) && !le(f) ? $(d, f, u) : M(d, f, u);
    }
  }, W = (i, n, u = {}) => {
    const y = m(s, i), f = c.array.has(i), d = U(n);
    S(a, i, d), f ? (x.array.next({
      name: i,
      values: U(a)
    }), (g.isDirty || g.dirtyFields || _.isDirty || _.dirtyFields) && u.shouldDirty && x.state.next({
      name: i,
      dirtyFields: fe(o, a),
      isDirty: ee(i, d)
    })) : y && !y._f && !G(d) ? $(i, d, u) : M(i, d, u), hr(i, c) && x.state.next({ ...r, name: i }), x.state.next({
      name: l.mount ? i : void 0,
      values: U(a)
    });
  }, re = async (i) => {
    l.mount = !0;
    const n = i.target;
    let u = n.name, y = !0;
    const f = m(s, u), d = (N) => {
      y = Number.isNaN(N) || le(N) && isNaN(N.getTime()) || ie(N, m(a, u, N));
    }, p = mr(t.mode), R = mr(t.reValidateMode);
    if (f) {
      let N, Z;
      const xe = n.type ? fr(f._f) : kr(i), ae = i.type === Ve.BLUR || i.type === Ve.FOCUS_OUT, at = !as(f._f) && !t.resolver && !m(r.errors, u) && !f._f.deps || ls(ae, m(r.touchedFields, u), r.isSubmitted, R, p), De = hr(u, c, ae);
      S(a, u, xe), ae ? (!n || !n.readOnly) && (f._f.onBlur && f._f.onBlur(i), F && F(0)) : f._f.onChange && f._f.onChange(i);
      const je = P(u, xe, ae), ot = !H(je) || De;
      if (!ae && x.state.next({
        name: u,
        type: i.type,
        values: U(a)
      }), at)
        return (g.isValid || _.isValid) && (t.mode === "onBlur" ? ae && b() : ae || b()), ot && x.state.next({ name: u, ...De ? {} : je });
      if (!ae && De && x.state.next({ ...r }), t.resolver) {
        const { errors: sr } = await Q([u]);
        if (d(xe), y) {
          const nt = vr(r.errors, s, u), ir = vr(sr, s, nt.name || u);
          N = ir.error, u = ir.name, Z = H(sr);
        }
      } else
        v([u], !0), N = (await br(f, c.disabled, a, j, t.shouldUseNativeValidation))[u], v([u]), d(xe), y && (N ? Z = !1 : (g.isValid || _.isValid) && (Z = await Y(s, !0)));
      y && (f._f.deps && (!Array.isArray(f._f.deps) || f._f.deps.length > 0) && ce(f._f.deps), te(u, Z, N, je));
    }
  }, me = (i, n) => {
    if (m(r.errors, n) && i.focus)
      return i.focus(), 1;
  }, ce = async (i, n = {}) => {
    let u, y;
    const f = he(i);
    if (t.resolver) {
      const d = await oe(O(i) ? i : f);
      u = H(d), y = i ? !f.some((p) => m(d, p)) : u;
    } else i ? (y = (await Promise.all(f.map(async (d) => {
      const p = m(s, d);
      return await Y(p && p._f ? { [d]: p } : p);
    }))).every(Boolean), !(!y && !r.isValid) && b()) : y = u = await Y(s);
    return x.state.next({
      ...!K(i) || (g.isValid || _.isValid) && u !== r.isValid ? {} : { name: i },
      ...t.resolver || !i ? { isValid: u } : {},
      errors: r.errors
    }), n.shouldFocus && !y && ve(s, me, i ? f : c.mount), y;
  }, pe = (i, n) => {
    let u = {
      ...l.mount ? a : o
    };
    return n && (u = Dr(n.dirtyFields ? r.dirtyFields : r.touchedFields, u)), O(i) ? u : K(i) ? m(u, i) : i.map((y) => m(u, y));
  }, Ze = (i, n) => ({
    invalid: !!m((n || r).errors, i),
    isDirty: !!m((n || r).dirtyFields, i),
    error: m((n || r).errors, i),
    isValidating: !!m(r.validatingFields, i),
    isTouched: !!m((n || r).touchedFields, i)
  }), Jr = (i) => {
    i && he(i).forEach((n) => L(r.errors, n)), x.state.next({
      errors: i ? r.errors : {}
    });
  }, Ye = (i, n, u) => {
    const y = (m(s, i, { _f: {} })._f || {}).ref, f = m(r.errors, i) || {}, { ref: d, message: p, type: R, ...N } = f;
    S(r.errors, i, {
      ...N,
      ...n,
      ref: y
    }), x.state.next({
      name: i,
      errors: r.errors,
      isValid: !1
    }), u && u.shouldFocus && y && y.focus && y.focus();
  }, Qr = (i, n) => J(i) ? x.state.subscribe({
    next: (u) => "values" in u && i(A(void 0, n), u)
  }) : A(i, n, !0), Xe = (i) => x.state.subscribe({
    next: (n) => {
      ns(i.name, n.name, i.exact) && os(n, i.formState || g, it, i.reRenderRoot) && i.callback({
        values: { ...a },
        ...r,
        ...n,
        defaultValues: o
      });
    }
  }).unsubscribe, et = (i) => (l.mount = !0, _ = {
    ..._,
    ...i.formState
  }, Xe({
    ...i,
    formState: _
  })), Re = (i, n = {}) => {
    for (const u of i ? he(i) : c.mount)
      c.mount.delete(u), c.array.delete(u), n.keepValue || (L(s, u), L(a, u)), !n.keepError && L(r.errors, u), !n.keepDirty && L(r.dirtyFields, u), !n.keepTouched && L(r.touchedFields, u), !n.keepIsValidating && L(r.validatingFields, u), !t.shouldUnregister && !n.keepDefaultValue && L(o, u);
    x.state.next({
      values: U(a)
    }), x.state.next({
      ...r,
      ...n.keepDirty ? { isDirty: ee() } : {}
    }), !n.keepIsValid && b();
  }, Je = ({ disabled: i, name: n }) => {
    (z(i) && l.mount || i || c.disabled.has(n)) && (i ? c.disabled.add(n) : c.disabled.delete(n));
  }, Se = (i, n = {}) => {
    let u = m(s, i);
    const y = z(n.disabled) || z(t.disabled);
    return S(s, i, {
      ...u || {},
      _f: {
        ...u && u._f ? u._f : { ref: { name: i } },
        name: i,
        mount: !0,
        ...n
      }
    }), c.mount.add(i), u ? Je({
      disabled: z(n.disabled) ? n.disabled : t.disabled,
      name: i
    }) : B(i, !0, n.value), {
      ...y ? { disabled: n.disabled || t.disabled } : {},
      ...t.progressive ? {
        required: !!n.required,
        min: ye(n.min),
        max: ye(n.max),
        minLength: ye(n.minLength),
        maxLength: ye(n.maxLength),
        pattern: ye(n.pattern)
      } : {},
      name: i,
      onChange: re,
      onBlur: re,
      ref: (f) => {
        if (f) {
          Se(i, n), u = m(s, i);
          const d = O(f.value) && f.querySelectorAll && f.querySelectorAll("input,select,textarea")[0] || f, p = Qt(d), R = u._f.refs || [];
          if (p ? R.find((N) => N === d) : d === u._f.ref)
            return;
          S(s, i, {
            _f: {
              ...u._f,
              ...p ? {
                refs: [
                  ...R.filter(Ne),
                  d,
                  ...Array.isArray(m(o, i)) ? [{}] : []
                ],
                ref: { type: d.type, name: i }
              } : { ref: d }
            }
          }), B(i, !1, void 0, d);
        } else
          u = m(s, i, {}), u._f && (u._f.mount = !1), (t.shouldUnregister || n.shouldUnregister) && !(Ar(c.array, i) && l.action) && c.unMount.add(i);
      }
    };
  }, Ee = () => t.shouldFocusError && ve(s, me, c.mount), rt = (i) => {
    z(i) && (x.state.next({ disabled: i }), ve(s, (n, u) => {
      const y = m(s, u);
      y && (n.disabled = y._f.disabled || i, Array.isArray(y._f.refs) && y._f.refs.forEach((f) => {
        f.disabled = y._f.disabled || i;
      }));
    }, 0, !1));
  }, Qe = (i, n) => async (u) => {
    let y;
    u && (u.preventDefault && u.preventDefault(), u.persist && u.persist());
    let f = U(a);
    if (x.state.next({
      isSubmitting: !0
    }), t.resolver) {
      const { errors: d, values: p } = await Q();
      r.errors = d, f = U(p);
    } else
      await Y(s);
    if (c.disabled.size)
      for (const d of c.disabled)
        L(f, d);
    if (L(r.errors, "root"), H(r.errors)) {
      x.state.next({
        errors: {}
      });
      try {
        await i(f, u);
      } catch (d) {
        y = d;
      }
    } else
      n && await n({ ...r.errors }, u), Ee(), setTimeout(Ee);
    if (x.state.next({
      isSubmitted: !0,
      isSubmitting: !1,
      isSubmitSuccessful: H(r.errors) && !y,
      submitCount: r.submitCount + 1,
      errors: r.errors
    }), y)
      throw y;
  }, tt = (i, n = {}) => {
    m(s, i) && (O(n.defaultValue) ? W(i, U(m(o, i))) : (W(i, n.defaultValue), S(o, i, U(n.defaultValue))), n.keepTouched || L(r.touchedFields, i), n.keepDirty || (L(r.dirtyFields, i), r.isDirty = n.defaultValue ? ee(i, U(m(o, i))) : ee()), n.keepError || (L(r.errors, i), g.isValid && b()), x.state.next({ ...r }));
  }, er = (i, n = {}) => {
    const u = i ? U(i) : o, y = U(u), f = H(i), d = f ? o : y;
    if (n.keepDefaultValues || (o = u), !n.keepValues) {
      if (n.keepDirtyValues) {
        const p = /* @__PURE__ */ new Set([
          ...c.mount,
          ...Object.keys(fe(o, a))
        ]);
        for (const R of Array.from(p))
          m(r.dirtyFields, R) ? S(d, R, m(a, R)) : W(R, m(d, R));
      } else {
        if (Te && O(i))
          for (const p of c.mount) {
            const R = m(s, p);
            if (R && R._f) {
              const N = Array.isArray(R._f.refs) ? R._f.refs[0] : R._f.ref;
              if (Fe(N)) {
                const Z = N.closest("form");
                if (Z) {
                  Z.reset();
                  break;
                }
              }
            }
          }
        if (n.keepFieldsRef)
          for (const p of c.mount)
            W(p, m(d, p));
        else
          s = {};
      }
      a = t.shouldUnregister ? n.keepDefaultValues ? U(o) : {} : U(d), x.array.next({
        values: { ...d }
      }), x.state.next({
        values: { ...d }
      });
    }
    c = {
      mount: n.keepDirtyValues ? c.mount : /* @__PURE__ */ new Set(),
      unMount: /* @__PURE__ */ new Set(),
      array: /* @__PURE__ */ new Set(),
      disabled: /* @__PURE__ */ new Set(),
      watch: /* @__PURE__ */ new Set(),
      watchAll: !1,
      focus: ""
    }, l.mount = !g.isValid || !!n.keepIsValid || !!n.keepDirtyValues, l.watch = !!t.shouldUnregister, x.state.next({
      submitCount: n.keepSubmitCount ? r.submitCount : 0,
      isDirty: f ? !1 : n.keepDirty ? r.isDirty : !!(n.keepDefaultValues && !ie(i, o)),
      isSubmitted: n.keepIsSubmitted ? r.isSubmitted : !1,
      dirtyFields: f ? {} : n.keepDirtyValues ? n.keepDefaultValues && a ? fe(o, a) : r.dirtyFields : n.keepDefaultValues && i ? fe(o, i) : n.keepDirty ? r.dirtyFields : {},
      touchedFields: n.keepTouched ? r.touchedFields : {},
      errors: n.keepErrors ? r.errors : {},
      isSubmitSuccessful: n.keepIsSubmitSuccessful ? r.isSubmitSuccessful : !1,
      isSubmitting: !1,
      defaultValues: o
    });
  }, rr = (i, n) => er(J(i) ? i(a) : i, n), st = (i, n = {}) => {
    const u = m(s, i), y = u && u._f;
    if (y) {
      const f = y.refs ? y.refs[0] : y.ref;
      f.focus && (f.focus(), n.shouldSelect && J(f.select) && f.select());
    }
  }, it = (i) => {
    r = {
      ...r,
      ...i
    };
  }, tr = {
    control: {
      register: Se,
      unregister: Re,
      getFieldState: Ze,
      handleSubmit: Qe,
      setError: Ye,
      _subscribe: Xe,
      _runSchema: Q,
      _focusError: Ee,
      _getWatch: A,
      _getDirty: ee,
      _setValid: b,
      _setFieldArray: V,
      _setDisabledField: Je,
      _setErrors: I,
      _getFieldArray: E,
      _reset: er,
      _resetDefaultValues: () => J(t.defaultValues) && t.defaultValues().then((i) => {
        rr(i, t.resetOptions), x.state.next({
          isLoading: !1
        });
      }),
      _removeUnmounted: ne,
      _disableForm: rt,
      _subjects: x,
      _proxyFormState: g,
      get _fields() {
        return s;
      },
      get _formValues() {
        return a;
      },
      get _state() {
        return l;
      },
      set _state(i) {
        l = i;
      },
      get _defaultValues() {
        return o;
      },
      get _names() {
        return c;
      },
      set _names(i) {
        c = i;
      },
      get _formState() {
        return r;
      },
      get _options() {
        return t;
      },
      set _options(i) {
        t = {
          ...t,
          ...i
        };
      }
    },
    subscribe: et,
    trigger: ce,
    register: Se,
    handleSubmit: Qe,
    watch: Qr,
    setValue: W,
    getValues: pe,
    reset: rr,
    resetField: tt,
    clearErrors: Jr,
    unregister: Re,
    setError: Ye,
    setFocus: st,
    getFieldState: Ze
  };
  return {
    ...tr,
    formControl: tr
  };
}
function ms(e = {}) {
  const t = k.useRef(void 0), r = k.useRef(void 0), [s, o] = k.useState({
    isDirty: !1,
    isValidating: !1,
    isLoading: J(e.defaultValues),
    isSubmitted: !1,
    isSubmitting: !1,
    isSubmitSuccessful: !1,
    isValid: !1,
    submitCount: 0,
    dirtyFields: {},
    touchedFields: {},
    validatingFields: {},
    errors: e.errors || {},
    disabled: e.disabled || !1,
    isReady: !1,
    defaultValues: J(e.defaultValues) ? void 0 : e.defaultValues
  });
  if (!t.current)
    if (e.formControl)
      t.current = {
        ...e.formControl,
        formState: s
      }, e.defaultValues && !J(e.defaultValues) && e.formControl.reset(e.defaultValues, e.resetOptions);
    else {
      const { formControl: l, ...c } = fs(e);
      t.current = {
        ...c,
        formState: s
      };
    }
  const a = t.current.control;
  return a._options = e, $e(() => {
    const l = a._subscribe({
      formState: a._proxyFormState,
      callback: () => o({ ...a._formState }),
      reRenderRoot: !0
    });
    return o((c) => ({
      ...c,
      isReady: !0
    })), a._formState.isReady = !0, l;
  }, [a]), k.useEffect(() => a._disableForm(e.disabled), [a, e.disabled]), k.useEffect(() => {
    e.mode && (a._options.mode = e.mode), e.reValidateMode && (a._options.reValidateMode = e.reValidateMode);
  }, [a, e.mode, e.reValidateMode]), k.useEffect(() => {
    e.errors && (a._setErrors(e.errors), a._focusError());
  }, [a, e.errors]), k.useEffect(() => {
    e.shouldUnregister && a._subjects.state.next({
      values: a._getWatch()
    });
  }, [a, e.shouldUnregister]), k.useEffect(() => {
    if (a._proxyFormState.isDirty) {
      const l = a._getDirty();
      l !== s.isDirty && a._subjects.state.next({
        isDirty: l
      });
    }
  }, [a, s.isDirty]), k.useEffect(() => {
    e.values && !ie(e.values, r.current) ? (a._reset(e.values, {
      keepFieldsRef: !0,
      ...a._options.resetOptions
    }), r.current = e.values, o((l) => ({ ...l }))) : a._resetDefaultValues();
  }, [a, e.values]), k.useEffect(() => {
    a._state.mount || (a._setValid(), a._state.mount = !0), a._state.watch && (a._state.watch = !1, a._subjects.state.next({ ...a._formState })), a._removeUnmounted();
  }), t.current.formState = Rr(s, a), t.current;
}
const pr = (e, t, r) => {
  if (e && "reportValidity" in e) {
    const s = m(r, t);
    e.setCustomValidity(s && s.message || ""), e.reportValidity();
  }
}, Oe = (e, t) => {
  for (const r in t.fields) {
    const s = t.fields[r];
    s && s.ref && "reportValidity" in s.ref ? pr(s.ref, r, e) : s && s.refs && s.refs.forEach((o) => pr(o, r, e));
  }
}, xr = (e, t) => {
  t.shouldUseNativeValidation && Oe(e, t);
  const r = {};
  for (const s in e) {
    const o = m(t.fields, s), a = Object.assign(e[s] || {}, { ref: o && o.ref });
    if (ys(t.names || Object.keys(e), s)) {
      const l = Object.assign({}, m(r, s));
      S(l, "root", a), S(r, s, l);
    } else S(r, s, a);
  }
  return r;
}, ys = (e, t) => {
  const r = _r(t);
  return e.some((s) => _r(s).match(`^${r}\\.\\d+`));
};
function _r(e) {
  return e.replace(/\]|\[/g, "");
}
function Vr(e, t) {
  try {
    var r = e();
  } catch (s) {
    return t(s);
  }
  return r && r.then ? r.then(void 0, t) : r;
}
function hs(e, t) {
  for (var r = {}; e.length; ) {
    var s = e[0], o = s.code, a = s.message, l = s.path.join(".");
    if (!r[l]) if ("unionErrors" in s) {
      var c = s.unionErrors[0].errors[0];
      r[l] = { message: c.message, type: c.code };
    } else r[l] = { message: a, type: o };
    if ("unionErrors" in s && s.unionErrors.forEach(function(g) {
      return g.errors.forEach(function(_) {
        return e.push(_);
      });
    }), t) {
      var F = r[l].types, w = F && F[s.code];
      r[l] = Ge(l, t, r, o, w ? [].concat(w, s.message) : s.message);
    }
    e.shift();
  }
  return r;
}
function vs(e, t) {
  for (var r = {}; e.length; ) {
    var s = e[0], o = s.code, a = s.message, l = s.path.join(".");
    if (!r[l]) if (s.code === "invalid_union" && s.errors.length > 0) {
      var c = s.errors[0][0];
      r[l] = { message: c.message, type: c.code };
    } else r[l] = { message: a, type: o };
    if (s.code === "invalid_union" && s.errors.forEach(function(g) {
      return g.forEach(function(_) {
        return e.push(_);
      });
    }), t) {
      var F = r[l].types, w = F && F[s.code];
      r[l] = Ge(l, t, r, o, w ? [].concat(w, s.message) : s.message);
    }
    e.shift();
  }
  return r;
}
function gs(e, t, r) {
  if (r === void 0 && (r = {}), (function(s) {
    return "_def" in s && typeof s._def == "object" && "typeName" in s._def;
  })(e)) return function(s, o, a) {
    try {
      return Promise.resolve(Vr(function() {
        return Promise.resolve(e[r.mode === "sync" ? "parse" : "parseAsync"](s, t)).then(function(l) {
          return a.shouldUseNativeValidation && Oe({}, a), { errors: {}, values: r.raw ? Object.assign({}, s) : l };
        });
      }, function(l) {
        if ((function(c) {
          return Array.isArray(c?.issues);
        })(l)) return { values: {}, errors: xr(hs(l.errors, !a.shouldUseNativeValidation && a.criteriaMode === "all"), a) };
        throw l;
      }));
    } catch (l) {
      return Promise.reject(l);
    }
  };
  if ((function(s) {
    return "_zod" in s && typeof s._zod == "object";
  })(e)) return function(s, o, a) {
    try {
      return Promise.resolve(Vr(function() {
        return Promise.resolve((r.mode === "sync" ? dt : ft)(e, s, t)).then(function(l) {
          return a.shouldUseNativeValidation && Oe({}, a), { errors: {}, values: r.raw ? Object.assign({}, s) : l };
        });
      }, function(l) {
        if ((function(c) {
          return c instanceof mt;
        })(l)) return { values: {}, errors: xr(vs(l.issues, !a.shouldUseNativeValidation && a.criteriaMode === "all"), a) };
        throw l;
      }));
    } catch (l) {
      return Promise.reject(l);
    }
  };
  throw new Error("Invalid input: not a Zod schema");
}
var bs = "Label", Or = q.forwardRef((e, t) => /* @__PURE__ */ h.jsx(
  ge.label,
  {
    ...e,
    ref: t,
    onMouseDown: (r) => {
      r.target.closest("button, input, select, textarea") || (e.onMouseDown?.(r), !r.defaultPrevented && r.detail > 1 && r.preventDefault());
    }
  }
));
Or.displayName = bs;
var ps = Or;
function xs({
  className: e,
  ...t
}) {
  return /* @__PURE__ */ h.jsx(
    ps,
    {
      "data-slot": "label",
      className: ue(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        e
      ),
      ...t
    }
  );
}
const _s = Zt, Lr = q.createContext(
  {}
), Vs = ({
  ...e
}) => /* @__PURE__ */ h.jsx(Lr.Provider, { value: { name: e.name }, children: /* @__PURE__ */ h.jsx(Jt, { ...e }) }), ze = () => {
  const e = q.useContext(Lr), t = q.useContext(Tr), { getFieldState: r } = ke(), s = Sr({ name: e.name }), o = r(e.name, s);
  if (!e)
    throw new Error("useFormField should be used within <FormField>");
  const { id: a } = t;
  return {
    id: a,
    name: e.name,
    formItemId: `${a}-form-item`,
    formDescriptionId: `${a}-form-item-description`,
    formMessageId: `${a}-form-item-message`,
    ...o
  };
}, Tr = q.createContext(
  {}
);
function Fs({ className: e, ...t }) {
  const r = q.useId();
  return /* @__PURE__ */ h.jsx(Tr.Provider, { value: { id: r }, children: /* @__PURE__ */ h.jsx(
    "div",
    {
      "data-slot": "form-item",
      className: ue("grid gap-2", e),
      ...t
    }
  ) });
}
function ws({
  className: e,
  ...t
}) {
  const { error: r, formItemId: s } = ze();
  return /* @__PURE__ */ h.jsx(
    xs,
    {
      "data-slot": "form-label",
      "data-error": !!r,
      className: ue("data-[error=true]:text-destructive", e),
      htmlFor: s,
      ...t
    }
  );
}
function Cs({ ...e }) {
  const { error: t, formItemId: r, formDescriptionId: s, formMessageId: o } = ze();
  return /* @__PURE__ */ h.jsx(
    ht,
    {
      "data-slot": "form-control",
      id: r,
      "aria-describedby": t ? `${s} ${o}` : `${s}`,
      "aria-invalid": !!t,
      ...e
    }
  );
}
function ks({ className: e, ...t }) {
  const { error: r, formMessageId: s } = ze(), o = r ? String(r?.message ?? "") : t.children;
  return o ? /* @__PURE__ */ h.jsx(
    "p",
    {
      "data-slot": "form-message",
      id: s,
      className: ue("text-destructive text-sm", e),
      ...t,
      children: o
    }
  ) : null;
}
var Ke = "Radio", [As, Ur] = Fr(Ke), [Rs, Ss] = As(Ke), qr = q.forwardRef(
  (e, t) => {
    const {
      __scopeRadio: r,
      name: s,
      checked: o = !1,
      required: a,
      disabled: l,
      value: c = "on",
      onCheck: F,
      form: w,
      ...g
    } = e, [_, x] = q.useState(null), j = Le(t, (v) => x(v)), D = q.useRef(!1), b = _ ? w || !!_.closest("form") : !0;
    return /* @__PURE__ */ h.jsxs(Rs, { scope: r, checked: o, disabled: l, children: [
      /* @__PURE__ */ h.jsx(
        ge.button,
        {
          type: "button",
          role: "radio",
          "aria-checked": o,
          "data-state": Wr(o),
          "data-disabled": l ? "" : void 0,
          disabled: l,
          value: c,
          ...g,
          ref: j,
          onClick: Pe(e.onClick, (v) => {
            o || F?.(), b && (D.current = v.isPropagationStopped(), D.current || v.stopPropagation());
          })
        }
      ),
      b && /* @__PURE__ */ h.jsx(
        Gr,
        {
          control: _,
          bubbles: !D.current,
          name: s,
          value: c,
          checked: o,
          required: a,
          disabled: l,
          form: w,
          style: { transform: "translateX(-100%)" }
        }
      )
    ] });
  }
);
qr.displayName = Ke;
var Br = "RadioIndicator", $r = q.forwardRef(
  (e, t) => {
    const { __scopeRadio: r, forceMount: s, ...o } = e, a = Ss(Br, r);
    return /* @__PURE__ */ h.jsx(It, { present: s || a.checked, children: /* @__PURE__ */ h.jsx(
      ge.span,
      {
        "data-state": Wr(a.checked),
        "data-disabled": a.disabled ? "" : void 0,
        ...o,
        ref: t
      }
    ) });
  }
);
$r.displayName = Br;
var Es = "RadioBubbleInput", Gr = q.forwardRef(
  ({
    __scopeRadio: e,
    control: t,
    checked: r,
    bubbles: s = !0,
    ...o
  }, a) => {
    const l = q.useRef(null), c = Le(l, a), F = Pt(r), w = Nt(t);
    return q.useEffect(() => {
      const g = l.current;
      if (!g) return;
      const _ = window.HTMLInputElement.prototype, j = Object.getOwnPropertyDescriptor(
        _,
        "checked"
      ).set;
      if (F !== r && j) {
        const D = new Event("click", { bubbles: s });
        j.call(g, r), g.dispatchEvent(D);
      }
    }, [F, r, s]), /* @__PURE__ */ h.jsx(
      ge.input,
      {
        type: "radio",
        "aria-hidden": !0,
        defaultChecked: r,
        ...o,
        tabIndex: -1,
        ref: c,
        style: {
          ...o.style,
          ...w,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0
        }
      }
    );
  }
);
Gr.displayName = Es;
function Wr(e) {
  return e ? "checked" : "unchecked";
}
var Ds = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"], Ae = "RadioGroup", [js] = Fr(Ae, [
  wr,
  Ur
]), Hr = wr(), zr = Ur(), [Ns, Ps] = js(Ae), Kr = q.forwardRef(
  (e, t) => {
    const {
      __scopeRadioGroup: r,
      name: s,
      defaultValue: o,
      value: a,
      required: l = !1,
      disabled: c = !1,
      orientation: F,
      dir: w,
      loop: g = !0,
      onValueChange: _,
      ...x
    } = e, j = Hr(r), D = jt(w), [b, v] = St({
      prop: a,
      defaultProp: o ?? null,
      onChange: _,
      caller: Ae
    });
    return /* @__PURE__ */ h.jsx(
      Ns,
      {
        scope: r,
        name: s,
        required: l,
        disabled: c,
        value: b,
        onValueChange: v,
        children: /* @__PURE__ */ h.jsx(
          Et,
          {
            asChild: !0,
            ...j,
            orientation: F,
            dir: D,
            loop: g,
            children: /* @__PURE__ */ h.jsx(
              ge.div,
              {
                role: "radiogroup",
                "aria-required": l,
                "aria-orientation": F,
                "data-disabled": c ? "" : void 0,
                dir: D,
                ...x,
                ref: t
              }
            )
          }
        )
      }
    );
  }
);
Kr.displayName = Ae;
var Zr = "RadioGroupItem", Yr = q.forwardRef(
  (e, t) => {
    const { __scopeRadioGroup: r, disabled: s, ...o } = e, a = Ps(Zr, r), l = a.disabled || s, c = Hr(r), F = zr(r), w = q.useRef(null), g = Le(t, w), _ = a.value === o.value, x = q.useRef(!1);
    return q.useEffect(() => {
      const j = (b) => {
        Ds.includes(b.key) && (x.current = !0);
      }, D = () => x.current = !1;
      return document.addEventListener("keydown", j), document.addEventListener("keyup", D), () => {
        document.removeEventListener("keydown", j), document.removeEventListener("keyup", D);
      };
    }, []), /* @__PURE__ */ h.jsx(
      Dt,
      {
        asChild: !0,
        ...c,
        focusable: !l,
        active: _,
        children: /* @__PURE__ */ h.jsx(
          qr,
          {
            disabled: l,
            required: a.required,
            checked: _,
            ...F,
            ...o,
            name: a.name,
            ref: g,
            onCheck: () => a.onValueChange(o.value),
            onKeyDown: Pe((j) => {
              j.key === "Enter" && j.preventDefault();
            }),
            onFocus: Pe(o.onFocus, () => {
              x.current && w.current?.click();
            })
          }
        )
      }
    );
  }
);
Yr.displayName = Zr;
var Is = "RadioGroupIndicator", Xr = q.forwardRef(
  (e, t) => {
    const { __scopeRadioGroup: r, ...s } = e, o = zr(r);
    return /* @__PURE__ */ h.jsx($r, { ...o, ...s, ref: t });
  }
);
Xr.displayName = Is;
var Ms = Kr, Os = Yr, Ls = Xr;
function Ts({
  className: e,
  ...t
}) {
  return /* @__PURE__ */ h.jsx(
    Ms,
    {
      "data-slot": "radio-group",
      className: ue("grid gap-3", e),
      ...t
    }
  );
}
function Us({
  className: e,
  ...t
}) {
  return /* @__PURE__ */ h.jsx(
    Os,
    {
      "data-slot": "radio-group-item",
      className: ue(
        "border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 aspect-square size-4 shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        e
      ),
      ...t,
      children: /* @__PURE__ */ h.jsx(
        Ls,
        {
          "data-slot": "radio-group-indicator",
          className: "relative flex items-center justify-center",
          children: /* @__PURE__ */ h.jsx(Ht, { className: "fill-primary absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2" })
        }
      )
    }
  );
}
const ci = ({
  title: e,
  description: t,
  fields: r = [],
  submitText: s = "Submit",
  onSubmit: o,
  layout: a = "vertical",
  className: l,
  ...c
}) => {
  const w = (() => {
    const b = {};
    return !r || !Array.isArray(r) || r.length === 0 ? (console.warn("FormRenderer: fields prop is undefined, not an array, or empty:", r), ar({
      _placeholder: _e().optional()
      // Minimal schema to prevent TypeScript errors
    })) : (r.forEach((v) => {
      let V;
      switch (v.type) {
        case "email":
          V = _e(), v.required && (V = V.min(1, `${v.label} is required`)), V = V.email("Please enter a valid email address");
          break;
        case "number":
          V = Gt(), v.required && (V = V.min(0, `${v.label} is required`));
          break;
        case "checkbox":
          V = or().default(!1);
          break;
        case "switch":
          V = or().default(!1);
          break;
        case "radio":
          V = _e(), v.required && (V = V.min(1, `${v.label} is required`));
          break;
        case "datePicker":
          V = yt(), v.required && (V = V.refine((C) => C !== void 0, `${v.label} is required`));
          break;
        default:
          V = _e(), v.required && (V = V.min(1, `${v.label} is required`));
          break;
      }
      (!v.required && v.type !== "checkbox" && v.type !== "switch" && v.type !== "datePicker" || !v.required && v.type === "datePicker") && (V = V.optional()), b[v.name] = V;
    }), ar(b));
  })(), g = ms({
    resolver: gs(w)
  }), _ = (b) => {
    o && typeof o == "function" && o(b);
  }, x = (b) => {
    const { key: v, ...V } = {
      key: b.name,
      control: g.control,
      name: b.name,
      render: ({ field: C }) => /* @__PURE__ */ h.jsxs(Fs, { children: [
        /* @__PURE__ */ h.jsx(ws, { children: b.label }),
        /* @__PURE__ */ h.jsx(Cs, { children: j(b, C) }),
        /* @__PURE__ */ h.jsx(ks, {})
      ] })
    };
    return /* @__PURE__ */ h.jsx(Vs, { ...V }, v);
  }, j = (b, v) => {
    switch (b.type) {
      case "textarea":
        return /* @__PURE__ */ h.jsx(
          Vt,
          {
            ...v,
            placeholder: b.placeholder,
            required: b.required
          }
        );
      case "select":
        return /* @__PURE__ */ h.jsxs(Ft, { onValueChange: v.onChange, value: v.value, children: [
          /* @__PURE__ */ h.jsx(wt, { children: /* @__PURE__ */ h.jsx(Ct, { placeholder: b.placeholder || "Select an option" }) }),
          /* @__PURE__ */ h.jsx(kt, { children: b.options?.map((V) => /* @__PURE__ */ h.jsx(At, { value: V, children: V }, V)) })
        ] });
      case "checkbox":
        return /* @__PURE__ */ h.jsxs("div", { className: "flex items-center space-x-2", children: [
          /* @__PURE__ */ h.jsx(
            Rt,
            {
              checked: v.value,
              onCheckedChange: v.onChange,
              required: b.required
            }
          ),
          /* @__PURE__ */ h.jsx("label", { className: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70", children: b.label })
        ] });
      case "radio":
        return /* @__PURE__ */ h.jsx(
          Ts,
          {
            value: v.value,
            onValueChange: v.onChange,
            children: b.options?.map((V) => /* @__PURE__ */ h.jsxs("div", { className: "flex items-center space-x-2", children: [
              /* @__PURE__ */ h.jsx(Us, { value: V, id: V }),
              /* @__PURE__ */ h.jsx("label", { htmlFor: V, className: "text-sm font-medium leading-none", children: V })
            ] }, V))
          }
        );
      case "switch":
        return /* @__PURE__ */ h.jsxs("div", { className: "flex items-center space-x-2", children: [
          /* @__PURE__ */ h.jsx(
            Mt,
            {
              checked: v.value,
              onCheckedChange: v.onChange
            }
          ),
          /* @__PURE__ */ h.jsx("label", { className: "text-sm font-medium leading-none", children: b.label })
        ] });
      case "slider":
        return /* @__PURE__ */ h.jsx(
          Ot,
          {
            value: v.value ? [v.value] : [0],
            onValueChange: (V) => v.onChange(V[0]),
            max: 100,
            step: 1,
            className: "w-full"
          }
        );
      case "datePicker":
        return /* @__PURE__ */ h.jsxs(Ut, { children: [
          /* @__PURE__ */ h.jsx(qt, { asChild: !0, children: /* @__PURE__ */ h.jsxs(
            nr,
            {
              variant: "outline",
              className: ue(
                "w-full justify-start text-left font-normal",
                !v.value && "text-muted-foreground"
              ),
              children: [
                /* @__PURE__ */ h.jsx($t, { className: "mr-2 h-4 w-4" }),
                v.value ? Lt(v.value, "PPP") : /* @__PURE__ */ h.jsx("span", { children: b.placeholder || "Pick a date" })
              ]
            }
          ) }),
          /* @__PURE__ */ h.jsx(Bt, { className: "w-auto p-0", align: "start", children: /* @__PURE__ */ h.jsx(
            Tt,
            {
              mode: "single",
              selected: v.value,
              onSelect: v.onChange,
              initialFocus: !0
            }
          ) })
        ] });
      default:
        return /* @__PURE__ */ h.jsx(
          _t,
          {
            ...v,
            type: b.type,
            placeholder: b.placeholder,
            required: b.required
          }
        );
    }
  }, D = () => {
    switch (a) {
      case "horizontal":
        return "grid grid-cols-1 md:grid-cols-2 gap-4";
      case "grid":
        return "grid grid-cols-1 md:grid-cols-2 gap-4";
      default:
        return "space-y-4";
    }
  };
  return /* @__PURE__ */ h.jsxs(vt, { className: l, ...c, children: [
    (e || t) && /* @__PURE__ */ h.jsxs(gt, { children: [
      e && /* @__PURE__ */ h.jsx(bt, { children: e }),
      t && /* @__PURE__ */ h.jsx(pt, { children: t })
    ] }),
    /* @__PURE__ */ h.jsx(xt, { children: /* @__PURE__ */ h.jsx(_s, { ...g, children: /* @__PURE__ */ h.jsxs("form", { onSubmit: g.handleSubmit(_), className: D(), children: [
      r && Array.isArray(r) && r.length > 0 ? r.map(x) : /* @__PURE__ */ h.jsx("div", { className: "text-center text-muted-foreground py-4", children: "No form fields configured" }),
      /* @__PURE__ */ h.jsx("div", { className: "flex justify-end pt-4 md:col-span-2", children: /* @__PURE__ */ h.jsx(nr, { type: "submit", children: s }) })
    ] }) }) })
  ] });
};
export {
  ci as FormRenderer
};
