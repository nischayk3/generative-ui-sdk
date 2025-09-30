import { j as e, d as x } from "./index-D9u0JtRJ.js";
import f from "react";
import { B as p } from "./button-6Ivrhj03.js";
import { f as u, C as h } from "./calendar-BSEZ57Qd.js";
import { P as j, a as P, b as g } from "./popover-BO7JVbry.js";
import { C } from "./calendar-BLwyI51e.js";
const S = (o) => {
  const { date: l, setDate: s, label: a, placeholder: n, required: i, ...c } = o, [t, d] = f.useState(l), m = (r) => {
    d(r), s && typeof s == "function" && s(r);
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col space-y-2", children: [
    a && /* @__PURE__ */ e.jsx("label", { className: "text-sm font-medium text-gray-900", children: a }),
    /* @__PURE__ */ e.jsxs(j, { children: [
      /* @__PURE__ */ e.jsx(P, { asChild: !0, children: /* @__PURE__ */ e.jsxs(
        p,
        {
          variant: "outline",
          className: x(
            "w-[280px] justify-start text-left font-normal",
            !t && "text-muted-foreground"
          ),
          ...c,
          children: [
            /* @__PURE__ */ e.jsx(C, { className: "mr-2 h-4 w-4" }),
            t ? u(t, "PPP") : /* @__PURE__ */ e.jsx("span", { children: n || "Pick a date" })
          ]
        }
      ) }),
      /* @__PURE__ */ e.jsx(g, { className: "w-auto p-0", children: /* @__PURE__ */ e.jsx(
        h,
        {
          mode: "single",
          selected: t,
          onSelect: m,
          initialFocus: !0
        }
      ) })
    ] }),
    i && /* @__PURE__ */ e.jsx("span", { className: "text-xs text-gray-500", children: "* Required" })
  ] });
};
export {
  S as DatePickerRenderer
};
