import * as A from "react";
import r from "react";
import { c as D } from "./index-xUOe3giu.js";
import { u as S, a as M } from "./index-V0MTCoRl.js";
import { j as d } from "./index-D9u0JtRJ.js";
function h(l) {
  const i = l + "CollectionProvider", [E, N] = D(i), [_, m] = E(
    i,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), p = (c) => {
    const { scope: e, children: s } = c, t = r.useRef(null), o = r.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ d.jsx(_, { scope: e, itemMap: o, collectionRef: t, children: s });
  };
  p.displayName = i;
  const f = l + "CollectionSlot", v = M(f), C = r.forwardRef(
    (c, e) => {
      const { scope: s, children: t } = c, o = m(f, s), n = S(e, o.collectionRef);
      return /* @__PURE__ */ d.jsx(v, { ref: n, children: t });
    }
  );
  C.displayName = f;
  const u = l + "CollectionItemSlot", R = "data-radix-collection-item", T = M(u), x = r.forwardRef(
    (c, e) => {
      const { scope: s, children: t, ...o } = c, n = r.useRef(null), I = S(e, n), a = m(u, s);
      return r.useEffect(() => (a.itemMap.set(n, { ref: n, ...o }), () => void a.itemMap.delete(n))), /* @__PURE__ */ d.jsx(T, { [R]: "", ref: I, children: t });
    }
  );
  x.displayName = u;
  function O(c) {
    const e = m(l + "CollectionConsumer", c);
    return r.useCallback(() => {
      const t = e.collectionRef.current;
      if (!t) return [];
      const o = Array.from(t.querySelectorAll(`[${R}]`));
      return Array.from(e.itemMap.values()).sort(
        (a, y) => o.indexOf(a.ref.current) - o.indexOf(y.ref.current)
      );
    }, [e.collectionRef, e.itemMap]);
  }
  return [
    { Provider: p, Slot: C, ItemSlot: x },
    O,
    N
  ];
}
var j = A.createContext(void 0);
function b(l) {
  const i = A.useContext(j);
  return l || i || "ltr";
}
export {
  h as c,
  b as u
};
