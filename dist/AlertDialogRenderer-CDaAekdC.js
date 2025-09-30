import { j as a, d as c } from "./index-D9u0JtRJ.js";
import * as l from "react";
import D from "react";
import { c as W } from "./index-xUOe3giu.js";
import { u as h, b as H } from "./index-V0MTCoRl.js";
import { c as j, R as Y, T as q, W as J, C as K, b as Q, D as U, a as y, P as X, O as Z } from "./index-Btf8pVLP.js";
import { c as ee } from "./index-C0UREtMP.js";
import { b as C, B as x } from "./button-6Ivrhj03.js";
var N = "AlertDialog", [te] = W(N, [
  j
]), i = j(), _ = (t) => {
  const { __scopeAlertDialog: e, ...o } = t, r = i(e);
  return /* @__PURE__ */ a.jsx(Y, { ...r, ...o, modal: !0 });
};
_.displayName = N;
var ae = "AlertDialogTrigger", b = l.forwardRef(
  (t, e) => {
    const { __scopeAlertDialog: o, ...r } = t, n = i(o);
    return /* @__PURE__ */ a.jsx(q, { ...n, ...r, ref: e });
  }
);
b.displayName = ae;
var oe = "AlertDialogPortal", R = (t) => {
  const { __scopeAlertDialog: e, ...o } = t, r = i(e);
  return /* @__PURE__ */ a.jsx(X, { ...r, ...o });
};
R.displayName = oe;
var re = "AlertDialogOverlay", T = l.forwardRef(
  (t, e) => {
    const { __scopeAlertDialog: o, ...r } = t, n = i(o);
    return /* @__PURE__ */ a.jsx(Z, { ...n, ...r, ref: e });
  }
);
T.displayName = re;
var g = "AlertDialogContent", [ne, le] = te(g), ie = H("AlertDialogContent"), E = l.forwardRef(
  (t, e) => {
    const { __scopeAlertDialog: o, children: r, ...n } = t, p = i(o), s = l.useRef(null), u = h(e, s), f = l.useRef(null);
    return /* @__PURE__ */ a.jsx(
      J,
      {
        contentName: g,
        titleName: O,
        docsSlug: "alert-dialog",
        children: /* @__PURE__ */ a.jsx(ne, { scope: o, cancelRef: f, children: /* @__PURE__ */ a.jsxs(
          K,
          {
            role: "alertdialog",
            ...p,
            ...n,
            ref: u,
            onOpenAutoFocus: ee(n.onOpenAutoFocus, (d) => {
              d.preventDefault(), f.current?.focus({ preventScroll: !0 });
            }),
            onPointerDownOutside: (d) => d.preventDefault(),
            onInteractOutside: (d) => d.preventDefault(),
            children: [
              /* @__PURE__ */ a.jsx(ie, { children: r }),
              /* @__PURE__ */ a.jsx(ce, { contentRef: s })
            ]
          }
        ) })
      }
    );
  }
);
E.displayName = g;
var O = "AlertDialogTitle", P = l.forwardRef(
  (t, e) => {
    const { __scopeAlertDialog: o, ...r } = t, n = i(o);
    return /* @__PURE__ */ a.jsx(Q, { ...n, ...r, ref: e });
  }
);
P.displayName = O;
var S = "AlertDialogDescription", w = l.forwardRef((t, e) => {
  const { __scopeAlertDialog: o, ...r } = t, n = i(o);
  return /* @__PURE__ */ a.jsx(U, { ...n, ...r, ref: e });
});
w.displayName = S;
var se = "AlertDialogAction", $ = l.forwardRef(
  (t, e) => {
    const { __scopeAlertDialog: o, ...r } = t, n = i(o);
    return /* @__PURE__ */ a.jsx(y, { ...n, ...r, ref: e });
  }
);
$.displayName = se;
var M = "AlertDialogCancel", I = l.forwardRef(
  (t, e) => {
    const { __scopeAlertDialog: o, ...r } = t, { cancelRef: n } = le(M, o), p = i(o), s = h(e, n);
    return /* @__PURE__ */ a.jsx(y, { ...p, ...r, ref: s });
  }
);
I.displayName = M;
var ce = ({ contentRef: t }) => {
  const e = `\`${g}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${g}\` by passing a \`${S}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${g}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;
  return l.useEffect(() => {
    document.getElementById(
      t.current?.getAttribute("aria-describedby")
    ) || console.warn(e);
  }, [e, t]), null;
}, de = _, ge = b, pe = R, ue = T, fe = E, me = $, ve = I, xe = P, Ae = w;
function De({
  ...t
}) {
  return /* @__PURE__ */ a.jsx(de, { "data-slot": "alert-dialog", ...t });
}
function he({
  ...t
}) {
  return /* @__PURE__ */ a.jsx(ge, { "data-slot": "alert-dialog-trigger", ...t });
}
function je({
  ...t
}) {
  return /* @__PURE__ */ a.jsx(pe, { "data-slot": "alert-dialog-portal", ...t });
}
function ye({
  className: t,
  ...e
}) {
  return /* @__PURE__ */ a.jsx(
    ue,
    {
      "data-slot": "alert-dialog-overlay",
      className: c(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        t
      ),
      ...e
    }
  );
}
function Ce({
  className: t,
  ...e
}) {
  return /* @__PURE__ */ a.jsxs(je, { children: [
    /* @__PURE__ */ a.jsx(ye, {}),
    /* @__PURE__ */ a.jsx(
      fe,
      {
        "data-slot": "alert-dialog-content",
        className: c(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          t
        ),
        ...e
      }
    )
  ] });
}
function Ne({
  className: t,
  ...e
}) {
  return /* @__PURE__ */ a.jsx(
    "div",
    {
      "data-slot": "alert-dialog-header",
      className: c("flex flex-col gap-2 text-center sm:text-left", t),
      ...e
    }
  );
}
function _e({
  className: t,
  ...e
}) {
  return /* @__PURE__ */ a.jsx(
    "div",
    {
      "data-slot": "alert-dialog-footer",
      className: c(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        t
      ),
      ...e
    }
  );
}
function be({
  className: t,
  ...e
}) {
  return /* @__PURE__ */ a.jsx(
    xe,
    {
      "data-slot": "alert-dialog-title",
      className: c("text-lg font-semibold", t),
      ...e
    }
  );
}
function Re({
  className: t,
  ...e
}) {
  return /* @__PURE__ */ a.jsx(
    Ae,
    {
      "data-slot": "alert-dialog-description",
      className: c("text-muted-foreground text-sm", t),
      ...e
    }
  );
}
function Te({
  className: t,
  ...e
}) {
  return /* @__PURE__ */ a.jsx(
    me,
    {
      className: c(C(), t),
      ...e
    }
  );
}
function Ee({
  className: t,
  ...e
}) {
  return /* @__PURE__ */ a.jsx(
    ve,
    {
      className: c(C({ variant: "outline" }), t),
      ...e
    }
  );
}
const ke = (t) => {
  const {
    trigger: e,
    title: o,
    description: r,
    confirmText: n = "Confirm",
    cancelText: p = "Cancel",
    onConfirm: s,
    onCancel: u,
    variant: f = "default",
    className: d,
    open: k,
    onOpenChange: m,
    ...z
  } = t, [F, v] = D.useState(k || !1), L = (A) => {
    v(A), m && typeof m == "function" && m(A);
  }, B = () => {
    s && typeof s == "function" && s(), v(!1);
  }, G = () => {
    u && typeof u == "function" && u(), v(!1);
  }, V = () => typeof e == "string" ? /* @__PURE__ */ a.jsx(x, { variant: "outline", children: e }) : e && typeof e == "object" && e.text ? /* @__PURE__ */ a.jsx(x, { variant: e.variant || "outline", children: e.text }) : D.isValidElement(e) ? e : /* @__PURE__ */ a.jsx(x, { variant: "outline", children: "Open Dialog" });
  return /* @__PURE__ */ a.jsxs(De, { open: F, onOpenChange: L, ...z, children: [
    /* @__PURE__ */ a.jsx(he, { asChild: !0, children: V() }),
    /* @__PURE__ */ a.jsxs(Ce, { className: d, children: [
      /* @__PURE__ */ a.jsxs(Ne, { children: [
        o && /* @__PURE__ */ a.jsx(be, { children: o }),
        r && /* @__PURE__ */ a.jsx(Re, { children: r })
      ] }),
      /* @__PURE__ */ a.jsxs(_e, { children: [
        /* @__PURE__ */ a.jsx(Ee, { onClick: G, children: p }),
        /* @__PURE__ */ a.jsx(
          Te,
          {
            onClick: B,
            className: f === "destructive" ? "bg-destructive text-destructive-foreground hover:bg-destructive/90" : "",
            children: n
          }
        )
      ] })
    ] })
  ] });
};
export {
  ke as AlertDialogRenderer
};
