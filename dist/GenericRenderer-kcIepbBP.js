import { j as e } from "./index-D9u0JtRJ.js";
import { C as m, a as o, b as x, c as j, d as h } from "./card-DPZSpLil.js";
import { B as p } from "./badge-DmghYnjC.js";
const y = ({
  type: t,
  title: i,
  description: n,
  className: c,
  children: a,
  ...l
}) => {
  const d = Object.entries(l).filter(([r, s]) => !(r.startsWith("_") || typeof s == "function" || typeof s == "object" && s !== null && !Array.isArray(s)));
  return /* @__PURE__ */ e.jsxs(m, { className: c, children: [
    /* @__PURE__ */ e.jsx(o, { children: /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ e.jsxs("div", { children: [
        i && /* @__PURE__ */ e.jsx(x, { children: i }),
        n && /* @__PURE__ */ e.jsx(j, { children: n })
      ] }),
      /* @__PURE__ */ e.jsx(p, { variant: "secondary", children: t })
    ] }) }),
    /* @__PURE__ */ e.jsxs(h, { children: [
      a && /* @__PURE__ */ e.jsx("div", { className: "mb-4", children: a }),
      d.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ e.jsx("h4", { className: "text-sm font-medium text-gray-700", children: "Properties:" }),
        /* @__PURE__ */ e.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-2", children: d.map(([r, s]) => /* @__PURE__ */ e.jsxs("div", { className: "flex justify-between items-center p-2 bg-gray-50 rounded", children: [
          /* @__PURE__ */ e.jsxs("span", { className: "text-sm font-medium text-gray-600", children: [
            r,
            ":"
          ] }),
          /* @__PURE__ */ e.jsx("span", { className: "text-sm text-gray-800", children: Array.isArray(s) ? s.join(", ") : String(s) })
        ] }, r)) })
      ] }),
      /* @__PURE__ */ e.jsx("div", { className: "mt-4 p-3 bg-blue-50 border border-blue-200 rounded", children: /* @__PURE__ */ e.jsxs("p", { className: "text-sm text-blue-800", children: [
        "This is a generic renderer for the ",
        /* @__PURE__ */ e.jsx("strong", { children: t }),
        " component. A specific renderer is not yet implemented."
      ] }) })
    ] })
  ] });
};
export {
  y as GenericRenderer
};
