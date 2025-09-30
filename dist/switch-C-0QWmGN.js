import { j as a, d as x } from "./index-D9u0JtRJ.js";
import * as s from "react";
import { u as T, c as I } from "./index-C0UREtMP.js";
import { u as C } from "./index-V0MTCoRl.js";
import { c as M } from "./index-xUOe3giu.js";
import { u as H } from "./index-BZPx6jYI.js";
import { u as z } from "./index-BGQepRFJ.js";
import { P as y } from "./index-Ck6gzJQD.js";
var m = "Switch", [A] = M(m), [U, q] = A(m), P = s.forwardRef(
  (e, r) => {
    const {
      __scopeSwitch: t,
      name: n,
      checked: o,
      defaultChecked: b,
      required: d,
      disabled: c,
      value: u = "on",
      onCheckedChange: k,
      form: i,
      ...w
    } = e, [l, p] = s.useState(null), v = C(r, (f) => p(f)), S = s.useRef(!1), g = l ? i || !!l.closest("form") : !0, [h, N] = T({
      prop: o,
      defaultProp: b ?? !1,
      onChange: k,
      caller: m
    });
    return /* @__PURE__ */ a.jsxs(U, { scope: t, checked: h, disabled: c, children: [
      /* @__PURE__ */ a.jsx(
        y.button,
        {
          type: "button",
          role: "switch",
          "aria-checked": h,
          "aria-required": d,
          "data-state": _(h),
          "data-disabled": c ? "" : void 0,
          disabled: c,
          value: u,
          ...w,
          ref: v,
          onClick: I(e.onClick, (f) => {
            N((B) => !B), g && (S.current = f.isPropagationStopped(), S.current || f.stopPropagation());
          })
        }
      ),
      g && /* @__PURE__ */ a.jsx(
        j,
        {
          control: l,
          bubbles: !S.current,
          name: n,
          value: u,
          checked: h,
          required: d,
          disabled: c,
          form: i,
          style: { transform: "translateX(-100%)" }
        }
      )
    ] });
  }
);
P.displayName = m;
var R = "SwitchThumb", E = s.forwardRef(
  (e, r) => {
    const { __scopeSwitch: t, ...n } = e, o = q(R, t);
    return /* @__PURE__ */ a.jsx(
      y.span,
      {
        "data-state": _(o.checked),
        "data-disabled": o.disabled ? "" : void 0,
        ...n,
        ref: r
      }
    );
  }
);
E.displayName = R;
var L = "SwitchBubbleInput", j = s.forwardRef(
  ({
    __scopeSwitch: e,
    control: r,
    checked: t,
    bubbles: n = !0,
    ...o
  }, b) => {
    const d = s.useRef(null), c = C(d, b), u = H(t), k = z(r);
    return s.useEffect(() => {
      const i = d.current;
      if (!i) return;
      const w = window.HTMLInputElement.prototype, p = Object.getOwnPropertyDescriptor(
        w,
        "checked"
      ).set;
      if (u !== t && p) {
        const v = new Event("click", { bubbles: n });
        p.call(i, t), i.dispatchEvent(v);
      }
    }, [u, t, n]), /* @__PURE__ */ a.jsx(
      "input",
      {
        type: "checkbox",
        "aria-hidden": !0,
        defaultChecked: t,
        ...o,
        tabIndex: -1,
        ref: c,
        style: {
          ...o.style,
          ...k,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0
        }
      }
    );
  }
);
j.displayName = L;
function _(e) {
  return e ? "checked" : "unchecked";
}
var O = P, D = E;
function Q({
  className: e,
  ...r
}) {
  return /* @__PURE__ */ a.jsx(
    O,
    {
      "data-slot": "switch",
      className: x(
        "peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        e
      ),
      ...r,
      children: /* @__PURE__ */ a.jsx(
        D,
        {
          "data-slot": "switch-thumb",
          className: x(
            "bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"
          )
        }
      )
    }
  );
}
export {
  Q as S
};
