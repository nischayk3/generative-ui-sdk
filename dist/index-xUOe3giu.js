import * as u from "react";
import { j as C } from "./index-D9u0JtRJ.js";
function $(t, c) {
  const n = u.createContext(c), p = (r) => {
    const { children: e, ...o } = r, s = u.useMemo(() => o, Object.values(o));
    return /* @__PURE__ */ C.jsx(n.Provider, { value: s, children: e });
  };
  p.displayName = t + "Provider";
  function i(r) {
    const e = u.useContext(n);
    if (e) return e;
    if (c !== void 0) return c;
    throw new Error(`\`${r}\` must be used within \`${t}\``);
  }
  return [p, i];
}
function j(t, c = []) {
  let n = [];
  function p(r, e) {
    const o = u.createContext(e), s = n.length;
    n = [...n, e];
    const m = (x) => {
      const { scope: d, children: v, ...a } = x, S = d?.[t]?.[s] || o, h = u.useMemo(() => a, Object.values(a));
      return /* @__PURE__ */ C.jsx(S.Provider, { value: h, children: v });
    };
    m.displayName = r + "Provider";
    function f(x, d) {
      const v = d?.[t]?.[s] || o, a = u.useContext(v);
      if (a) return a;
      if (e !== void 0) return e;
      throw new Error(`\`${x}\` must be used within \`${r}\``);
    }
    return [m, f];
  }
  const i = () => {
    const r = n.map((e) => u.createContext(e));
    return function(o) {
      const s = o?.[t] || r;
      return u.useMemo(
        () => ({ [`__scope${t}`]: { ...o, [t]: s } }),
        [o, s]
      );
    };
  };
  return i.scopeName = t, [p, P(i, ...c)];
}
function P(...t) {
  const c = t[0];
  if (t.length === 1) return c;
  const n = () => {
    const p = t.map((i) => ({
      useScope: i(),
      scopeName: i.scopeName
    }));
    return function(r) {
      const e = p.reduce((o, { useScope: s, scopeName: m }) => {
        const x = s(r)[`__scope${m}`];
        return { ...o, ...x };
      }, {});
      return u.useMemo(() => ({ [`__scope${c.scopeName}`]: e }), [e]);
    };
  };
  return n.scopeName = c.scopeName, n;
}
export {
  $ as a,
  j as c
};
