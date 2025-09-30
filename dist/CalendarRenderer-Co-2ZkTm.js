import { j as e } from "./index-D9u0JtRJ.js";
import j from "react";
import { C as l } from "./calendar-BSEZ57Qd.js";
import { C as g, a as f, b as u, c as C, d as N } from "./card-DPZSpLil.js";
const w = (o) => {
  const {
    // Simple calendar props
    mode: b = "single",
    selected: m,
    onSelect: t,
    // Event calendar props  
    title: r,
    description: a,
    events: d,
    className: i,
    // Remove non-calendar props
    type: y,
    id: S,
    ...x
  } = o, [n, p] = j.useState(m), c = (s) => {
    p(s), t && typeof t == "function" && t(s);
  };
  return d && d.length > 0 ? /* @__PURE__ */ e.jsxs(g, { className: i, children: [
    (r || a) && /* @__PURE__ */ e.jsxs(f, { children: [
      r && /* @__PURE__ */ e.jsx(u, { children: r }),
      a && /* @__PURE__ */ e.jsx(C, { children: a })
    ] }),
    /* @__PURE__ */ e.jsx(N, { children: /* @__PURE__ */ e.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ e.jsx(
        l,
        {
          mode: "single",
          selected: n,
          onSelect: c,
          className: "rounded-md border"
        }
      ),
      /* @__PURE__ */ e.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ e.jsx("h3", { className: "text-sm font-medium", children: "Upcoming Events" }),
        d.map((s, h) => /* @__PURE__ */ e.jsxs("div", { className: "p-3 border rounded-md bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors", children: [
          /* @__PURE__ */ e.jsx("h4", { className: "font-semibold text-sm", children: s.title }),
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2 text-xs text-gray-600 mt-1", children: [
            /* @__PURE__ */ e.jsxs("span", { children: [
              "📅 ",
              new Date(s.date).toLocaleDateString()
            ] }),
            s.time && /* @__PURE__ */ e.jsxs("span", { children: [
              "🕐 ",
              s.time
            ] }),
            s.location && /* @__PURE__ */ e.jsxs("span", { children: [
              "📍 ",
              s.location
            ] })
          ] }),
          s.description && /* @__PURE__ */ e.jsx("p", { className: "text-xs text-gray-500 mt-2", children: s.description })
        ] }, h))
      ] })
    ] }) })
  ] }) : /* @__PURE__ */ e.jsx(
    l,
    {
      mode: "single",
      selected: n,
      onSelect: c,
      className: `rounded-md border ${i || ""}`,
      ...x
    }
  );
};
export {
  w as CalendarRenderer
};
