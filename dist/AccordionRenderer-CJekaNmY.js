import { j as r, d as P } from "./index-D9u0JtRJ.js";
import d from "react";
import { c as Q } from "./index-xUOe3giu.js";
import { c as W, u as X } from "./index-_fjXc5CK.js";
import { u as Z } from "./index-V0MTCoRl.js";
import { u as T, c as ee } from "./index-C0UREtMP.js";
import { P as O } from "./index-Ck6gzJQD.js";
import { c as M, R as oe, T as re, C as te } from "./index-Di4eoo3g.js";
import { u as ne } from "./index-xqkGMOJ8.js";
import { C as ce } from "./chevron-down-CaGYXoMU.js";
var p = "Accordion", ae = ["Home", "End", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"], [E, ie, se] = W(p), [C] = Q(p, [
  se,
  M
]), S = M(), V = d.forwardRef(
  (e, n) => {
    const { type: o, ...c } = e, a = c, t = c;
    return /* @__PURE__ */ r.jsx(E.Provider, { scope: e.__scopeAccordion, children: o === "multiple" ? /* @__PURE__ */ r.jsx(ue, { ...t, ref: n }) : /* @__PURE__ */ r.jsx(pe, { ...a, ref: n }) });
  }
);
V.displayName = p;
var [H, le] = C(p), [$, de] = C(
  p,
  { collapsible: !1 }
), pe = d.forwardRef(
  (e, n) => {
    const {
      value: o,
      defaultValue: c,
      onValueChange: a = () => {
      },
      collapsible: t = !1,
      ...l
    } = e, [i, s] = T({
      prop: o,
      defaultProp: c ?? "",
      onChange: a,
      caller: p
    });
    return /* @__PURE__ */ r.jsx(
      H,
      {
        scope: e.__scopeAccordion,
        value: d.useMemo(() => i ? [i] : [], [i]),
        onItemOpen: s,
        onItemClose: d.useCallback(() => t && s(""), [t, s]),
        children: /* @__PURE__ */ r.jsx($, { scope: e.__scopeAccordion, collapsible: t, children: /* @__PURE__ */ r.jsx(K, { ...l, ref: n }) })
      }
    );
  }
), ue = d.forwardRef((e, n) => {
  const {
    value: o,
    defaultValue: c,
    onValueChange: a = () => {
    },
    ...t
  } = e, [l, i] = T({
    prop: o,
    defaultProp: c ?? [],
    onChange: a,
    caller: p
  }), s = d.useCallback(
    (u) => i((x = []) => [...x, u]),
    [i]
  ), f = d.useCallback(
    (u) => i((x = []) => x.filter((b) => b !== u)),
    [i]
  );
  return /* @__PURE__ */ r.jsx(
    H,
    {
      scope: e.__scopeAccordion,
      value: l,
      onItemOpen: s,
      onItemClose: f,
      children: /* @__PURE__ */ r.jsx($, { scope: e.__scopeAccordion, collapsible: !0, children: /* @__PURE__ */ r.jsx(K, { ...t, ref: n }) })
    }
  );
}), [fe, h] = C(p), K = d.forwardRef(
  (e, n) => {
    const { __scopeAccordion: o, disabled: c, dir: a, orientation: t = "vertical", ...l } = e, i = d.useRef(null), s = Z(i, n), f = ie(o), x = X(a) === "ltr", b = ee(e.onKeyDown, (v) => {
      if (!ae.includes(v.key)) return;
      const F = v.target, j = f().filter((R) => !R.ref.current?.disabled), g = j.findIndex((R) => R.ref.current === F), D = j.length;
      if (g === -1) return;
      v.preventDefault();
      let m = g;
      const I = 0, _ = D - 1, w = () => {
        m = g + 1, m > _ && (m = I);
      }, N = () => {
        m = g - 1, m < I && (m = _);
      };
      switch (v.key) {
        case "Home":
          m = I;
          break;
        case "End":
          m = _;
          break;
        case "ArrowRight":
          t === "horizontal" && (x ? w() : N());
          break;
        case "ArrowDown":
          t === "vertical" && w();
          break;
        case "ArrowLeft":
          t === "horizontal" && (x ? N() : w());
          break;
        case "ArrowUp":
          t === "vertical" && N();
          break;
      }
      const J = m % D;
      j[J].ref.current?.focus();
    });
    return /* @__PURE__ */ r.jsx(
      fe,
      {
        scope: o,
        disabled: c,
        direction: a,
        orientation: t,
        children: /* @__PURE__ */ r.jsx(E.Slot, { scope: o, children: /* @__PURE__ */ r.jsx(
          O.div,
          {
            ...l,
            "data-orientation": t,
            ref: s,
            onKeyDown: c ? void 0 : b
          }
        ) })
      }
    );
  }
), A = "AccordionItem", [me, k] = C(A), z = d.forwardRef(
  (e, n) => {
    const { __scopeAccordion: o, value: c, ...a } = e, t = h(A, o), l = le(A, o), i = S(o), s = ne(), f = c && l.value.includes(c) || !1, u = t.disabled || e.disabled;
    return /* @__PURE__ */ r.jsx(
      me,
      {
        scope: o,
        open: f,
        disabled: u,
        triggerId: s,
        children: /* @__PURE__ */ r.jsx(
          oe,
          {
            "data-orientation": t.orientation,
            "data-state": B(f),
            ...i,
            ...a,
            ref: n,
            disabled: u,
            open: f,
            onOpenChange: (x) => {
              x ? l.onItemOpen(c) : l.onItemClose(c);
            }
          }
        )
      }
    );
  }
);
z.displayName = A;
var L = "AccordionHeader", G = d.forwardRef(
  (e, n) => {
    const { __scopeAccordion: o, ...c } = e, a = h(p, o), t = k(L, o);
    return /* @__PURE__ */ r.jsx(
      O.h3,
      {
        "data-orientation": a.orientation,
        "data-state": B(t.open),
        "data-disabled": t.disabled ? "" : void 0,
        ...c,
        ref: n
      }
    );
  }
);
G.displayName = L;
var y = "AccordionTrigger", U = d.forwardRef(
  (e, n) => {
    const { __scopeAccordion: o, ...c } = e, a = h(p, o), t = k(y, o), l = de(y, o), i = S(o);
    return /* @__PURE__ */ r.jsx(E.ItemSlot, { scope: o, children: /* @__PURE__ */ r.jsx(
      re,
      {
        "aria-disabled": t.open && !l.collapsible || void 0,
        "data-orientation": a.orientation,
        id: t.triggerId,
        ...i,
        ...c,
        ref: n
      }
    ) });
  }
);
U.displayName = y;
var Y = "AccordionContent", q = d.forwardRef(
  (e, n) => {
    const { __scopeAccordion: o, ...c } = e, a = h(p, o), t = k(Y, o), l = S(o);
    return /* @__PURE__ */ r.jsx(
      te,
      {
        role: "region",
        "aria-labelledby": t.triggerId,
        "data-orientation": a.orientation,
        ...l,
        ...c,
        ref: n,
        style: {
          "--radix-accordion-content-height": "var(--radix-collapsible-content-height)",
          "--radix-accordion-content-width": "var(--radix-collapsible-content-width)",
          ...e.style
        }
      }
    );
  }
);
q.displayName = Y;
function B(e) {
  return e ? "open" : "closed";
}
var xe = V, ve = z, ge = G, Ae = U, Ce = q;
function he({
  ...e
}) {
  return /* @__PURE__ */ r.jsx(xe, { "data-slot": "accordion", ...e });
}
function be({
  className: e,
  ...n
}) {
  return /* @__PURE__ */ r.jsx(
    ve,
    {
      "data-slot": "accordion-item",
      className: P("border-b last:border-b-0", e),
      ...n
    }
  );
}
function je({
  className: e,
  children: n,
  ...o
}) {
  return /* @__PURE__ */ r.jsx(ge, { className: "flex", children: /* @__PURE__ */ r.jsxs(
    Ae,
    {
      "data-slot": "accordion-trigger",
      className: P(
        "focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180",
        e
      ),
      ...o,
      children: [
        n,
        /* @__PURE__ */ r.jsx(ce, { className: "text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200" })
      ]
    }
  ) });
}
function Ie({
  className: e,
  children: n,
  ...o
}) {
  return /* @__PURE__ */ r.jsx(
    Ce,
    {
      "data-slot": "accordion-content",
      className: "data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm",
      ...o,
      children: /* @__PURE__ */ r.jsx("div", { className: P("pt-0 pb-4", e), children: n })
    }
  );
}
const Te = ({
  sections: e = [],
  accordionType: n = "single",
  collapsible: o = !0,
  className: c,
  ...a
}) => {
  const { type: t, id: l, ...i } = a;
  return !e || e.length === 0 ? /* @__PURE__ */ r.jsx("div", { className: "p-4 text-center text-gray-500", children: "No accordion sections to display" }) : /* @__PURE__ */ r.jsx(
    he,
    {
      type: n,
      collapsible: o,
      className: c,
      ...i,
      children: e.map((s, f) => {
        const u = s.id || `section-${f}`;
        return /* @__PURE__ */ r.jsxs(be, { value: u, children: [
          /* @__PURE__ */ r.jsx(je, { className: "text-left", children: s.title }),
          /* @__PURE__ */ r.jsx(Ie, { children: /* @__PURE__ */ r.jsx("div", { className: "prose prose-sm max-w-none", children: typeof s.content == "string" ? /* @__PURE__ */ r.jsx("p", { children: s.content }) : /* @__PURE__ */ r.jsx("div", { children: s.content }) }) })
        ] }, u);
      })
    }
  );
};
export {
  Te as AccordionRenderer
};
