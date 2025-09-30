import { j as o, d as L } from "./index-D9u0JtRJ.js";
import * as i from "react";
import { u as N } from "./index-V0MTCoRl.js";
import { c as O } from "./index-xUOe3giu.js";
import { u as H, c as j } from "./index-C0UREtMP.js";
import { u as G } from "./index-BZPx6jYI.js";
import { u as K } from "./index-BGQepRFJ.js";
import { P as U } from "./index-bJPGoA-Y.js";
import { P } from "./index-Ck6gzJQD.js";
import { C as X } from "./check-DtVBZ1CS.js";
var y = "Checkbox", [$] = O(y), [J, _] = $(y);
function Q(t) {
  const {
    __scopeCheckbox: n,
    checked: c,
    children: l,
    defaultChecked: s,
    disabled: e,
    form: f,
    name: b,
    onCheckedChange: d,
    required: m,
    value: k = "on",
    // @ts-expect-error
    internal_do_not_use_render: u
  } = t, [p, v] = H({
    prop: c,
    defaultProp: s ?? !1,
    onChange: d,
    caller: y
  }), [C, x] = i.useState(null), [g, r] = i.useState(null), a = i.useRef(!1), R = C ? !!f || !!C.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !0
  ), E = {
    checked: p,
    disabled: e,
    setChecked: v,
    control: C,
    setControl: x,
    name: b,
    form: f,
    value: k,
    hasConsumerStoppedPropagationRef: a,
    required: m,
    defaultChecked: h(s) ? !1 : s,
    isFormControl: R,
    bubbleInput: g,
    setBubbleInput: r
  };
  return /* @__PURE__ */ o.jsx(
    J,
    {
      scope: n,
      ...E,
      children: V(u) ? u(E) : l
    }
  );
}
var w = "CheckboxTrigger", S = i.forwardRef(
  ({ __scopeCheckbox: t, onKeyDown: n, onClick: c, ...l }, s) => {
    const {
      control: e,
      value: f,
      disabled: b,
      checked: d,
      required: m,
      setControl: k,
      setChecked: u,
      hasConsumerStoppedPropagationRef: p,
      isFormControl: v,
      bubbleInput: C
    } = _(w, t), x = N(s, k), g = i.useRef(d);
    return i.useEffect(() => {
      const r = e?.form;
      if (r) {
        const a = () => u(g.current);
        return r.addEventListener("reset", a), () => r.removeEventListener("reset", a);
      }
    }, [e, u]), /* @__PURE__ */ o.jsx(
      P.button,
      {
        type: "button",
        role: "checkbox",
        "aria-checked": h(d) ? "mixed" : d,
        "aria-required": m,
        "data-state": z(d),
        "data-disabled": b ? "" : void 0,
        disabled: b,
        value: f,
        ...l,
        ref: x,
        onKeyDown: j(n, (r) => {
          r.key === "Enter" && r.preventDefault();
        }),
        onClick: j(c, (r) => {
          u((a) => h(a) ? !0 : !a), C && v && (p.current = r.isPropagationStopped(), p.current || r.stopPropagation());
        })
      }
    );
  }
);
S.displayName = w;
var B = i.forwardRef(
  (t, n) => {
    const {
      __scopeCheckbox: c,
      name: l,
      checked: s,
      defaultChecked: e,
      required: f,
      disabled: b,
      value: d,
      onCheckedChange: m,
      form: k,
      ...u
    } = t;
    return /* @__PURE__ */ o.jsx(
      Q,
      {
        __scopeCheckbox: c,
        checked: s,
        defaultChecked: e,
        disabled: b,
        required: f,
        onCheckedChange: m,
        name: l,
        form: k,
        value: d,
        internal_do_not_use_render: ({ isFormControl: p }) => /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          /* @__PURE__ */ o.jsx(
            S,
            {
              ...u,
              ref: n,
              __scopeCheckbox: c
            }
          ),
          p && /* @__PURE__ */ o.jsx(
            A,
            {
              __scopeCheckbox: c
            }
          )
        ] })
      }
    );
  }
);
B.displayName = y;
var M = "CheckboxIndicator", T = i.forwardRef(
  (t, n) => {
    const { __scopeCheckbox: c, forceMount: l, ...s } = t, e = _(M, c);
    return /* @__PURE__ */ o.jsx(
      U,
      {
        present: l || h(e.checked) || e.checked === !0,
        children: /* @__PURE__ */ o.jsx(
          P.span,
          {
            "data-state": z(e.checked),
            "data-disabled": e.disabled ? "" : void 0,
            ...s,
            ref: n,
            style: { pointerEvents: "none", ...t.style }
          }
        )
      }
    );
  }
);
T.displayName = M;
var q = "CheckboxBubbleInput", A = i.forwardRef(
  ({ __scopeCheckbox: t, ...n }, c) => {
    const {
      control: l,
      hasConsumerStoppedPropagationRef: s,
      checked: e,
      defaultChecked: f,
      required: b,
      disabled: d,
      name: m,
      value: k,
      form: u,
      bubbleInput: p,
      setBubbleInput: v
    } = _(q, t), C = N(c, v), x = G(e), g = K(l);
    i.useEffect(() => {
      const a = p;
      if (!a) return;
      const R = window.HTMLInputElement.prototype, I = Object.getOwnPropertyDescriptor(
        R,
        "checked"
      ).set, D = !s.current;
      if (x !== e && I) {
        const F = new Event("click", { bubbles: D });
        a.indeterminate = h(e), I.call(a, h(e) ? !1 : e), a.dispatchEvent(F);
      }
    }, [p, x, e, s]);
    const r = i.useRef(h(e) ? !1 : e);
    return /* @__PURE__ */ o.jsx(
      P.input,
      {
        type: "checkbox",
        "aria-hidden": !0,
        defaultChecked: f ?? r.current,
        required: b,
        disabled: d,
        name: m,
        value: k,
        form: u,
        ...n,
        tabIndex: -1,
        ref: C,
        style: {
          ...n.style,
          ...g,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0,
          // We transform because the input is absolutely positioned but we have
          // rendered it **after** the button. This pulls it back to sit on top
          // of the button.
          transform: "translateX(-100%)"
        }
      }
    );
  }
);
A.displayName = q;
function V(t) {
  return typeof t == "function";
}
function h(t) {
  return t === "indeterminate";
}
function z(t) {
  return h(t) ? "indeterminate" : t ? "checked" : "unchecked";
}
function ae({
  className: t,
  ...n
}) {
  return /* @__PURE__ */ o.jsx(
    B,
    {
      "data-slot": "checkbox",
      className: L(
        "peer border-input dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        t
      ),
      ...n,
      children: /* @__PURE__ */ o.jsx(
        T,
        {
          "data-slot": "checkbox-indicator",
          className: "flex items-center justify-center text-current transition-none",
          children: /* @__PURE__ */ o.jsx(X, { className: "size-3.5" })
        }
      )
    }
  );
}
export {
  ae as C
};
