import { j as a } from "./index-D9u0JtRJ.js";
import { B as d } from "./badge-DmghYnjC.js";
const p = ({
  children: e,
  text: r,
  variant: t = "default",
  className: o,
  ...n
}) => {
  const s = e || r || "";
  return /* @__PURE__ */ a.jsx(
    d,
    {
      variant: t,
      className: o,
      ...n,
      children: s
    }
  );
};
export {
  p as BadgeRenderer
};
