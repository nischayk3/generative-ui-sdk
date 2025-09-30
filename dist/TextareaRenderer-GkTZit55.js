import { j as e } from "./index-D9u0JtRJ.js";
import h from "react";
import { T as j } from "./textarea-dg6drDbq.js";
const T = (r) => {
  const { label: t, placeholder: n, value: o, onChange: a, disabled: c, required: s, rows: x = 3, className: m, ...d } = r, [i, u] = h.useState(o || ""), f = (l) => {
    const p = l.target.value;
    u(p), a && typeof a == "function" && a(l);
  };
  return /* @__PURE__ */ e.jsxs("div", { className: `flex flex-col space-y-2 ${m || ""}`, children: [
    t && /* @__PURE__ */ e.jsxs("label", { className: "text-sm font-medium text-gray-900", children: [
      t,
      s && /* @__PURE__ */ e.jsx("span", { className: "text-red-500 ml-1", children: "*" })
    ] }),
    /* @__PURE__ */ e.jsx(
      j,
      {
        placeholder: n,
        value: i,
        onChange: f,
        disabled: c,
        required: s,
        rows: x,
        ...d
      }
    )
  ] });
};
export {
  T as TextareaRenderer
};
