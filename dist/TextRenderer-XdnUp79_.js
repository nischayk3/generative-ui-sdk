import { j as a } from "./index-D9u0JtRJ.js";
const o = ({
  content: e,
  variant: t = "default",
  className: s = ""
}) => {
  const r = {
    default: "text-base",
    muted: "text-muted-foreground",
    lead: "text-xl font-semibold",
    small: "text-sm"
  };
  return /* @__PURE__ */ a.jsx("p", { className: `${r[t]} ${s}`, children: e });
};
export {
  o as TextRenderer
};
