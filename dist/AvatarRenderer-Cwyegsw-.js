import { j as r, d as m } from "./index-D9u0JtRJ.js";
import * as l from "react";
import { c as C } from "./index-xUOe3giu.js";
import { u as y } from "./index-0ioNhtNM.js";
import { u as f } from "./index-CCKe-Mpx.js";
import { P as v } from "./index-Ck6gzJQD.js";
import { r as _ } from "./index-DPIXOYYJ.js";
var b = _();
function $() {
  return b.useSyncExternalStore(
    k,
    () => !0,
    () => !1
  );
}
function k() {
  return () => {
  };
}
var x = "Avatar", [F] = C(x), [M, j] = F(x), L = l.forwardRef(
  (e, a) => {
    const { __scopeAvatar: s, ...n } = e, [o, t] = l.useState("idle");
    return /* @__PURE__ */ r.jsx(
      M,
      {
        scope: s,
        imageLoadingStatus: o,
        onImageLoadingStatusChange: t,
        children: /* @__PURE__ */ r.jsx(v.span, { ...n, ref: a })
      }
    );
  }
);
L.displayName = x;
var w = "AvatarImage", E = l.forwardRef(
  (e, a) => {
    const { __scopeAvatar: s, src: n, onLoadingStatusChange: o = () => {
    }, ...t } = e, d = j(w, s), i = P(n, t), u = y((c) => {
      o(c), d.onImageLoadingStatusChange(c);
    });
    return f(() => {
      i !== "idle" && u(i);
    }, [i, u]), i === "loaded" ? /* @__PURE__ */ r.jsx(v.img, { ...t, ref: a, src: n }) : null;
  }
);
E.displayName = w;
var N = "AvatarFallback", R = l.forwardRef(
  (e, a) => {
    const { __scopeAvatar: s, delayMs: n, ...o } = e, t = j(N, s), [d, i] = l.useState(n === void 0);
    return l.useEffect(() => {
      if (n !== void 0) {
        const u = window.setTimeout(() => i(!0), n);
        return () => window.clearTimeout(u);
      }
    }, [n]), d && t.imageLoadingStatus !== "loaded" ? /* @__PURE__ */ r.jsx(v.span, { ...o, ref: a }) : null;
  }
);
R.displayName = N;
function h(e, a) {
  return e ? a ? (e.src !== a && (e.src = a), e.complete && e.naturalWidth > 0 ? "loaded" : "loading") : "error" : "idle";
}
function P(e, { referrerPolicy: a, crossOrigin: s }) {
  const n = $(), o = l.useRef(null), t = n ? (o.current || (o.current = new window.Image()), o.current) : null, [d, i] = l.useState(
    () => h(t, e)
  );
  return f(() => {
    i(h(t, e));
  }, [t, e]), f(() => {
    const u = (I) => () => {
      i(I);
    };
    if (!t) return;
    const c = u("loaded"), g = u("error");
    return t.addEventListener("load", c), t.addEventListener("error", g), a && (t.referrerPolicy = a), typeof s == "string" && (t.crossOrigin = s), () => {
      t.removeEventListener("load", c), t.removeEventListener("error", g);
    };
  }, [t, s, a]), d;
}
var z = L, T = E, q = R;
function p({
  className: e,
  ...a
}) {
  return /* @__PURE__ */ r.jsx(
    z,
    {
      "data-slot": "avatar",
      className: m(
        "relative flex size-8 shrink-0 overflow-hidden rounded-full",
        e
      ),
      ...a
    }
  );
}
function A({
  className: e,
  ...a
}) {
  return /* @__PURE__ */ r.jsx(
    T,
    {
      "data-slot": "avatar-image",
      className: m("aspect-square size-full", e),
      ...a
    }
  );
}
function S({
  className: e,
  ...a
}) {
  return /* @__PURE__ */ r.jsx(
    q,
    {
      "data-slot": "avatar-fallback",
      className: m(
        "bg-muted flex size-full items-center justify-center rounded-full",
        e
      ),
      ...a
    }
  );
}
const D = ({
  src: e,
  alt: a,
  fallback: s,
  size: n = "default",
  name: o,
  description: t,
  className: d,
  ...i
}) => {
  const u = () => {
    switch (n) {
      case "sm":
        return "h-6 w-6";
      case "lg":
        return "h-12 w-12";
      case "xl":
        return "h-16 w-16";
      default:
        return "h-10 w-10";
    }
  };
  return o || t ? /* @__PURE__ */ r.jsxs("div", { className: `flex items-center space-x-3 ${d || ""}`, ...i, children: [
    /* @__PURE__ */ r.jsxs(p, { className: u(), children: [
      e && /* @__PURE__ */ r.jsx(A, { src: e, alt: a }),
      s && /* @__PURE__ */ r.jsx(S, { children: s })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: "flex flex-col", children: [
      o && /* @__PURE__ */ r.jsx("span", { className: "font-medium text-sm", children: o }),
      t && /* @__PURE__ */ r.jsx("span", { className: "text-xs text-gray-500", children: t })
    ] })
  ] }) : /* @__PURE__ */ r.jsxs(p, { className: `${u()} ${d || ""}`, ...i, children: [
    e && /* @__PURE__ */ r.jsx(A, { src: e, alt: a }),
    s && /* @__PURE__ */ r.jsx(S, { children: s })
  ] });
};
export {
  D as AvatarRenderer
};
