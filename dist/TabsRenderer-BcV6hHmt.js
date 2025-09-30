import { j as t, d as b, D as T } from "./index-D9u0JtRJ.js";
import * as p from "react";
import P from "react";
import { u as S, c as g } from "./index-C0UREtMP.js";
import { c as M } from "./index-xUOe3giu.js";
import { c as y, R as V, I as k } from "./index-DMf3Gdq_.js";
import { P as D } from "./index-bJPGoA-Y.js";
import { P as v } from "./index-Ck6gzJQD.js";
import { u as F } from "./index-_fjXc5CK.js";
import { u as G } from "./index-xqkGMOJ8.js";
var x = "Tabs", [L] = M(x, [
  y
]), j = y(), [z, h] = L(x), N = p.forwardRef(
  (e, r) => {
    const {
      __scopeTabs: a,
      value: o,
      onValueChange: i,
      defaultValue: c,
      orientation: s = "horizontal",
      dir: n,
      activationMode: u = "automatic",
      ...m
    } = e, d = F(n), [l, f] = S({
      prop: o,
      onChange: i,
      defaultProp: c ?? "",
      caller: x
    });
    return /* @__PURE__ */ t.jsx(
      z,
      {
        scope: a,
        baseId: G(),
        value: l,
        onValueChange: f,
        orientation: s,
        dir: d,
        activationMode: u,
        children: /* @__PURE__ */ t.jsx(
          v.div,
          {
            dir: d,
            "data-orientation": s,
            ...m,
            ref: r
          }
        )
      }
    );
  }
);
N.displayName = x;
var C = "TabsList", w = p.forwardRef(
  (e, r) => {
    const { __scopeTabs: a, loop: o = !0, ...i } = e, c = h(C, a), s = j(a);
    return /* @__PURE__ */ t.jsx(
      V,
      {
        asChild: !0,
        ...s,
        orientation: c.orientation,
        dir: c.dir,
        loop: o,
        children: /* @__PURE__ */ t.jsx(
          v.div,
          {
            role: "tablist",
            "aria-orientation": c.orientation,
            ...i,
            ref: r
          }
        )
      }
    );
  }
);
w.displayName = C;
var R = "TabsTrigger", _ = p.forwardRef(
  (e, r) => {
    const { __scopeTabs: a, value: o, disabled: i = !1, ...c } = e, s = h(R, a), n = j(a), u = $(s.baseId, o), m = E(s.baseId, o), d = o === s.value;
    return /* @__PURE__ */ t.jsx(
      k,
      {
        asChild: !0,
        ...n,
        focusable: !i,
        active: d,
        children: /* @__PURE__ */ t.jsx(
          v.button,
          {
            type: "button",
            role: "tab",
            "aria-selected": d,
            "aria-controls": m,
            "data-state": d ? "active" : "inactive",
            "data-disabled": i ? "" : void 0,
            disabled: i,
            id: u,
            ...c,
            ref: r,
            onMouseDown: g(e.onMouseDown, (l) => {
              !i && l.button === 0 && l.ctrlKey === !1 ? s.onValueChange(o) : l.preventDefault();
            }),
            onKeyDown: g(e.onKeyDown, (l) => {
              [" ", "Enter"].includes(l.key) && s.onValueChange(o);
            }),
            onFocus: g(e.onFocus, () => {
              const l = s.activationMode !== "manual";
              !d && !i && l && s.onValueChange(o);
            })
          }
        )
      }
    );
  }
);
_.displayName = R;
var I = "TabsContent", A = p.forwardRef(
  (e, r) => {
    const { __scopeTabs: a, value: o, forceMount: i, children: c, ...s } = e, n = h(I, a), u = $(n.baseId, o), m = E(n.baseId, o), d = o === n.value, l = p.useRef(d);
    return p.useEffect(() => {
      const f = requestAnimationFrame(() => l.current = !1);
      return () => cancelAnimationFrame(f);
    }, []), /* @__PURE__ */ t.jsx(D, { present: i || d, children: ({ present: f }) => /* @__PURE__ */ t.jsx(
      v.div,
      {
        "data-state": d ? "active" : "inactive",
        "data-orientation": n.orientation,
        role: "tabpanel",
        "aria-labelledby": u,
        hidden: !f,
        id: m,
        tabIndex: 0,
        ...s,
        ref: r,
        style: {
          ...e.style,
          animationDuration: l.current ? "0s" : void 0
        },
        children: f && c
      }
    ) });
  }
);
A.displayName = I;
function $(e, r) {
  return `${e}-trigger-${r}`;
}
function E(e, r) {
  return `${e}-content-${r}`;
}
var K = N, B = w, O = _, q = A;
function H({
  className: e,
  ...r
}) {
  return /* @__PURE__ */ t.jsx(
    K,
    {
      "data-slot": "tabs",
      className: b("flex flex-col gap-2", e),
      ...r
    }
  );
}
function J({
  className: e,
  ...r
}) {
  return /* @__PURE__ */ t.jsx(
    B,
    {
      "data-slot": "tabs-list",
      className: b(
        "bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-[3px]",
        e
      ),
      ...r
    }
  );
}
function W({
  className: e,
  ...r
}) {
  return /* @__PURE__ */ t.jsx(
    O,
    {
      "data-slot": "tabs-trigger",
      className: b(
        "data-[state=active]:bg-background dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        e
      ),
      ...r
    }
  );
}
function Q({
  className: e,
  ...r
}) {
  return /* @__PURE__ */ t.jsx(
    q,
    {
      "data-slot": "tabs-content",
      className: b("flex-1 outline-none", e),
      ...r
    }
  );
}
const U = (e, r) => e && typeof e == "object" && e.type ? /* @__PURE__ */ t.jsx(
  T,
  {
    component: e,
    onError: (a, o) => {
      console.error(`Tab content error for ${o}:`, a);
    }
  }
) : Array.isArray(e) ? /* @__PURE__ */ t.jsx("div", { className: "space-y-4", children: e.map((a, o) => a && typeof a == "object" && a.type ? /* @__PURE__ */ t.jsx(
  T,
  {
    component: a,
    onError: (i, c) => {
      console.error(`Tab content item error for ${c}:`, i);
    }
  },
  `${r}-content-${o}`
) : typeof a == "string" || typeof a == "number" ? /* @__PURE__ */ t.jsx("p", { children: a }, `${r}-content-${o}`) : null) }) : typeof e == "string" ? /* @__PURE__ */ t.jsx("p", { children: e }) : typeof e == "number" ? /* @__PURE__ */ t.jsx("p", { children: e }) : P.isValidElement(e) ? e : e ? /* @__PURE__ */ t.jsx("pre", { className: "text-sm whitespace-pre-wrap", children: JSON.stringify(e, null, 2) }) : /* @__PURE__ */ t.jsx("p", { className: "text-gray-500 italic", children: "No content available" }), se = ({
  tabs: e,
  defaultValue: r,
  orientation: a = "horizontal",
  className: o,
  ...i
}) => {
  if (!e || !Array.isArray(e) || e.length === 0)
    return /* @__PURE__ */ t.jsx("div", { className: "p-4 border border-yellow-200 rounded-md bg-yellow-50", children: /* @__PURE__ */ t.jsx("p", { className: "text-yellow-800 text-sm", children: "No tabs data available" }) });
  const c = e.map((n, u) => ({
    ...n,
    id: n.id || `tab-${u}`,
    title: n.title || `Tab ${u + 1}`
  })), s = c[0]?.id || "tab-0";
  return /* @__PURE__ */ t.jsxs(
    H,
    {
      defaultValue: r || s,
      orientation: a,
      className: o,
      ...i,
      children: [
        /* @__PURE__ */ t.jsx(J, { className: a === "vertical" ? "flex-col h-auto" : "", children: c.map((n, u) => /* @__PURE__ */ t.jsx(
          W,
          {
            value: n.id,
            children: n.title
          },
          n.id
        )) }),
        c.map((n, u) => /* @__PURE__ */ t.jsx(
          Q,
          {
            value: n.id,
            className: "mt-4",
            children: U(n.content, n.id)
          },
          n.id
        ))
      ]
    }
  );
};
export {
  se as TabsRenderer
};
