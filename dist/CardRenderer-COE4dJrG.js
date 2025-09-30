import { j as e, c as j, D as C } from "./index-D9u0JtRJ.js";
import x from "react";
import { C as b, a as g, b as y, c as v, d as w } from "./card-DPZSpLil.js";
const T = ({
  title: s,
  description: a,
  content: d,
  footer: r,
  components: t,
  variant: m = "default",
  layout: R = "default",
  frameless: f = !1,
  // Default to false
  className: i,
  ...$
}) => {
  const c = () => {
    if (!d && (!t || t.length === 0)) return null;
    const l = d || /* @__PURE__ */ e.jsx("div", { className: "space-y-4", children: t?.map((o, u) => {
      const n = o?.type;
      return !n || !j.isComponentAvailable(n) ? /* @__PURE__ */ e.jsxs("div", { className: "text-xs text-red-500", children: [
        "Unknown component: ",
        n
      ] }, `unknown-${u}`) : /* @__PURE__ */ e.jsx(C, { component: { ...o, frameless: !0 } }, `${n}-${u}`);
    }) });
    return x.isValidElement(l) ? l : /* @__PURE__ */ e.jsx("span", { children: String(l) });
  }, p = () => r ? x.isValidElement(r) ? r : /* @__PURE__ */ e.jsx("span", { children: String(r) }) : null;
  if (f)
    return /* @__PURE__ */ e.jsx("div", { className: i, children: c() });
  const h = () => {
    switch (m) {
      case "elevated":
        return "shadow-lg border-0";
      case "outlined":
        return "border-2 shadow-none";
      case "filled":
        return "bg-gray-50 border-0";
      default:
        return "";
    }
  };
  return /* @__PURE__ */ e.jsxs(b, { className: `${h()} ${i || ""} w-full h-full flex flex-col`, children: [
    (s || a) && /* @__PURE__ */ e.jsxs(g, { children: [
      s && /* @__PURE__ */ e.jsx(y, { children: s }),
      a && /* @__PURE__ */ e.jsx(v, { children: a })
    ] }),
    /* @__PURE__ */ e.jsx(w, { className: "flex-1", children: c() }),
    r && /* @__PURE__ */ e.jsx("div", { className: "px-6 pb-4 border-t pt-4", children: p() })
  ] });
};
export {
  T as CardRenderer
};
