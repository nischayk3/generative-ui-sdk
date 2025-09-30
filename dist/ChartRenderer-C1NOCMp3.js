import { g as V, j as L } from "./index-D9u0JtRJ.js";
import { C as ab, a as ob, b as ub, c as cb, d as lb } from "./card-DPZSpLil.js";
import * as g from "react";
import Qi, { isValidElement as vt, Children as sb, forwardRef as Qe, useContext as wt, createContext as lt, PureComponent as Ji, useState as Ke, useCallback as se, useEffect as ae, useMemo as Mt, useRef as re, cloneElement as qr, createElement as vh, useImperativeHandle as hh, Component as fb, useLayoutEffect as db } from "react";
import { g as Gt } from "./_commonjsHelpers-C6fGbg64.js";
import { r as ph } from "./index-DPIXOYYJ.js";
import { createPortal as mh } from "react-dom";
var ka = {}, Ia = {}, us;
function vb() {
  return us || (us = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    function t(r) {
      return r === "__proto__";
    }
    e.isUnsafeProperty = t;
  })(Ia)), Ia;
}
var Na = {}, cs;
function yh() {
  return cs || (cs = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    function t(r) {
      switch (typeof r) {
        case "number":
        case "symbol":
          return !1;
        case "string":
          return r.includes(".") || r.includes("[") || r.includes("]");
      }
    }
    e.isDeepKey = t;
  })(Na)), Na;
}
var $a = {}, ls;
function gh() {
  return ls || (ls = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    function t(r) {
      return typeof r == "string" || typeof r == "symbol" ? r : Object.is(r?.valueOf?.(), -0) ? "-0" : String(r);
    }
    e.toKey = t;
  })($a)), $a;
}
var Ra = {}, ss;
function ac() {
  return ss || (ss = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    function t(r) {
      const n = [], i = r.length;
      if (i === 0)
        return n;
      let a = 0, o = "", u = "", c = !1;
      for (r.charCodeAt(0) === 46 && (n.push(""), a++); a < i; ) {
        const s = r[a];
        u ? s === "\\" && a + 1 < i ? (a++, o += r[a]) : s === u ? u = "" : o += s : c ? s === '"' || s === "'" ? u = s : s === "]" ? (c = !1, n.push(o), o = "") : o += s : s === "[" ? (c = !0, o && (n.push(o), o = "")) : s === "." ? o && (n.push(o), o = "") : o += s, a++;
      }
      return o && n.push(o), n;
    }
    e.toPath = t;
  })(Ra)), Ra;
}
var fs;
function oc() {
  return fs || (fs = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ vb(), r = /* @__PURE__ */ yh(), n = /* @__PURE__ */ gh(), i = /* @__PURE__ */ ac();
    function a(u, c, s) {
      if (u == null)
        return s;
      switch (typeof c) {
        case "string": {
          if (t.isUnsafeProperty(c))
            return s;
          const l = u[c];
          return l === void 0 ? r.isDeepKey(c) ? a(u, i.toPath(c), s) : s : l;
        }
        case "number":
        case "symbol": {
          typeof c == "number" && (c = n.toKey(c));
          const l = u[c];
          return l === void 0 ? s : l;
        }
        default: {
          if (Array.isArray(c))
            return o(u, c, s);
          if (Object.is(c?.valueOf(), -0) ? c = "-0" : c = String(c), t.isUnsafeProperty(c))
            return s;
          const l = u[c];
          return l === void 0 ? s : l;
        }
      }
    }
    function o(u, c, s) {
      if (c.length === 0)
        return s;
      let l = u;
      for (let f = 0; f < c.length; f++) {
        if (l == null || t.isUnsafeProperty(c[f]))
          return s;
        l = l[c[f]];
      }
      return l === void 0 ? s : l;
    }
    e.get = a;
  })(ka)), ka;
}
var La, ds;
function hb() {
  return ds || (ds = 1, La = oc().get), La;
}
var pb = /* @__PURE__ */ hb();
const mr = /* @__PURE__ */ Gt(pb);
var Un = { exports: {} }, Z = {};
/**
 * @license React
 * react-is.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var vs;
function mb() {
  if (vs) return Z;
  vs = 1;
  var e = Symbol.for("react.transitional.element"), t = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), n = Symbol.for("react.strict_mode"), i = Symbol.for("react.profiler"), a = Symbol.for("react.consumer"), o = Symbol.for("react.context"), u = Symbol.for("react.forward_ref"), c = Symbol.for("react.suspense"), s = Symbol.for("react.suspense_list"), l = Symbol.for("react.memo"), f = Symbol.for("react.lazy"), d = Symbol.for("react.view_transition"), v = Symbol.for("react.client.reference");
  function p(h) {
    if (typeof h == "object" && h !== null) {
      var m = h.$$typeof;
      switch (m) {
        case e:
          switch (h = h.type, h) {
            case r:
            case i:
            case n:
            case c:
            case s:
            case d:
              return h;
            default:
              switch (h = h && h.$$typeof, h) {
                case o:
                case u:
                case f:
                case l:
                  return h;
                case a:
                  return h;
                default:
                  return m;
              }
          }
        case t:
          return m;
      }
    }
  }
  return Z.ContextConsumer = a, Z.ContextProvider = o, Z.Element = e, Z.ForwardRef = u, Z.Fragment = r, Z.Lazy = f, Z.Memo = l, Z.Portal = t, Z.Profiler = i, Z.StrictMode = n, Z.Suspense = c, Z.SuspenseList = s, Z.isContextConsumer = function(h) {
    return p(h) === a;
  }, Z.isContextProvider = function(h) {
    return p(h) === o;
  }, Z.isElement = function(h) {
    return typeof h == "object" && h !== null && h.$$typeof === e;
  }, Z.isForwardRef = function(h) {
    return p(h) === u;
  }, Z.isFragment = function(h) {
    return p(h) === r;
  }, Z.isLazy = function(h) {
    return p(h) === f;
  }, Z.isMemo = function(h) {
    return p(h) === l;
  }, Z.isPortal = function(h) {
    return p(h) === t;
  }, Z.isProfiler = function(h) {
    return p(h) === i;
  }, Z.isStrictMode = function(h) {
    return p(h) === n;
  }, Z.isSuspense = function(h) {
    return p(h) === c;
  }, Z.isSuspenseList = function(h) {
    return p(h) === s;
  }, Z.isValidElementType = function(h) {
    return typeof h == "string" || typeof h == "function" || h === r || h === i || h === n || h === c || h === s || typeof h == "object" && h !== null && (h.$$typeof === f || h.$$typeof === l || h.$$typeof === o || h.$$typeof === a || h.$$typeof === u || h.$$typeof === v || h.getModuleId !== void 0);
  }, Z.typeOf = p, Z;
}
var Q = {};
/**
 * @license React
 * react-is.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var hs;
function yb() {
  return hs || (hs = 1, process.env.NODE_ENV !== "production" && (function() {
    function e(h) {
      if (typeof h == "object" && h !== null) {
        var m = h.$$typeof;
        switch (m) {
          case t:
            switch (h = h.type, h) {
              case n:
              case a:
              case i:
              case s:
              case l:
              case v:
                return h;
              default:
                switch (h = h && h.$$typeof, h) {
                  case u:
                  case c:
                  case d:
                  case f:
                    return h;
                  case o:
                    return h;
                  default:
                    return m;
                }
            }
          case r:
            return m;
        }
      }
    }
    var t = Symbol.for("react.transitional.element"), r = Symbol.for("react.portal"), n = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), u = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), s = Symbol.for("react.suspense"), l = Symbol.for("react.suspense_list"), f = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), v = Symbol.for("react.view_transition"), p = Symbol.for("react.client.reference");
    Q.ContextConsumer = o, Q.ContextProvider = u, Q.Element = t, Q.ForwardRef = c, Q.Fragment = n, Q.Lazy = d, Q.Memo = f, Q.Portal = r, Q.Profiler = a, Q.StrictMode = i, Q.Suspense = s, Q.SuspenseList = l, Q.isContextConsumer = function(h) {
      return e(h) === o;
    }, Q.isContextProvider = function(h) {
      return e(h) === u;
    }, Q.isElement = function(h) {
      return typeof h == "object" && h !== null && h.$$typeof === t;
    }, Q.isForwardRef = function(h) {
      return e(h) === c;
    }, Q.isFragment = function(h) {
      return e(h) === n;
    }, Q.isLazy = function(h) {
      return e(h) === d;
    }, Q.isMemo = function(h) {
      return e(h) === f;
    }, Q.isPortal = function(h) {
      return e(h) === r;
    }, Q.isProfiler = function(h) {
      return e(h) === a;
    }, Q.isStrictMode = function(h) {
      return e(h) === i;
    }, Q.isSuspense = function(h) {
      return e(h) === s;
    }, Q.isSuspenseList = function(h) {
      return e(h) === l;
    }, Q.isValidElementType = function(h) {
      return typeof h == "string" || typeof h == "function" || h === n || h === a || h === i || h === s || h === l || typeof h == "object" && h !== null && (h.$$typeof === d || h.$$typeof === f || h.$$typeof === u || h.$$typeof === o || h.$$typeof === c || h.$$typeof === p || h.getModuleId !== void 0);
    }, Q.typeOf = e;
  })()), Q;
}
var ps;
function gb() {
  return ps || (ps = 1, process.env.NODE_ENV === "production" ? Un.exports = /* @__PURE__ */ mb() : Un.exports = /* @__PURE__ */ yb()), Un.exports;
}
var bb = /* @__PURE__ */ gb(), Ae = (e) => e === 0 ? 0 : e > 0 ? 1 : -1, Ge = (e) => typeof e == "number" && e != +e, ur = (e) => typeof e == "string" && e.indexOf("%") === e.length - 1, R = (e) => (typeof e == "number" || e instanceof Number) && !Ge(e), gt = (e) => R(e) || typeof e == "string", wb = 0, vn = (e) => {
  var t = ++wb;
  return "".concat(e || "").concat(t);
}, ke = function(t, r) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0, i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
  if (!R(t) && typeof t != "string")
    return n;
  var a;
  if (ur(t)) {
    if (r == null)
      return n;
    var o = t.indexOf("%");
    a = r * parseFloat(t.slice(0, o)) / 100;
  } else
    a = +t;
  return Ge(a) && (a = n), i && r != null && a > r && (a = r), a;
}, bh = (e) => {
  if (!Array.isArray(e))
    return !1;
  for (var t = e.length, r = {}, n = 0; n < t; n++)
    if (!r[e[n]])
      r[e[n]] = !0;
    else
      return !0;
  return !1;
};
function he(e, t, r) {
  return R(e) && R(t) ? e + r * (t - e) : t;
}
function wh(e, t, r) {
  if (!(!e || !e.length))
    return e.find((n) => n && (typeof t == "function" ? t(n) : mr(n, t)) === r);
}
var ce = (e) => e === null || typeof e > "u", An = (e) => ce(e) ? e : "".concat(e.charAt(0).toUpperCase()).concat(e.slice(1)), xb = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"];
function uc(e) {
  if (typeof e != "string")
    return !1;
  var t = xb;
  return t.includes(e);
}
var Ob = ["viewBox", "children"], ms = ["points", "pathLength"], Ba = {
  svg: Ob,
  polygon: ms,
  polyline: ms
}, cc = (e, t) => {
  if (!e || typeof e == "function" || typeof e == "boolean")
    return null;
  var r = e;
  if (/* @__PURE__ */ vt(e) && (r = e.props), typeof r != "object" && typeof r != "function")
    return null;
  var n = {};
  return Object.keys(r).forEach((i) => {
    uc(i) && (n[i] = ((a) => r[i](r, a)));
  }), n;
}, Pb = (e, t, r) => (n) => (e(t, r, n), null), En = (e, t, r) => {
  if (e === null || typeof e != "object" && typeof e != "function")
    return null;
  var n = null;
  return Object.keys(e).forEach((i) => {
    var a = e[i];
    uc(i) && typeof a == "function" && (n || (n = {}), n[i] = Pb(a, t, r));
  }), n;
}, Ab = [
  "aria-activedescendant",
  "aria-atomic",
  "aria-autocomplete",
  "aria-busy",
  "aria-checked",
  "aria-colcount",
  "aria-colindex",
  "aria-colspan",
  "aria-controls",
  "aria-current",
  "aria-describedby",
  "aria-details",
  "aria-disabled",
  "aria-errormessage",
  "aria-expanded",
  "aria-flowto",
  "aria-haspopup",
  "aria-hidden",
  "aria-invalid",
  "aria-keyshortcuts",
  "aria-label",
  "aria-labelledby",
  "aria-level",
  "aria-live",
  "aria-modal",
  "aria-multiline",
  "aria-multiselectable",
  "aria-orientation",
  "aria-owns",
  "aria-placeholder",
  "aria-posinset",
  "aria-pressed",
  "aria-readonly",
  "aria-relevant",
  "aria-required",
  "aria-roledescription",
  "aria-rowcount",
  "aria-rowindex",
  "aria-rowspan",
  "aria-selected",
  "aria-setsize",
  "aria-sort",
  "aria-valuemax",
  "aria-valuemin",
  "aria-valuenow",
  "aria-valuetext",
  "className",
  "color",
  "height",
  "id",
  "lang",
  "max",
  "media",
  "method",
  "min",
  "name",
  "style",
  /*
   * removed 'type' SVGElementPropKey because we do not currently use any SVG elements
   * that can use it, and it conflicts with the recharts prop 'type'
   * https://github.com/recharts/recharts/pull/3327
   * https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/type
   */
  // 'type',
  "target",
  "width",
  "role",
  "tabIndex",
  "accentHeight",
  "accumulate",
  "additive",
  "alignmentBaseline",
  "allowReorder",
  "alphabetic",
  "amplitude",
  "arabicForm",
  "ascent",
  "attributeName",
  "attributeType",
  "autoReverse",
  "azimuth",
  "baseFrequency",
  "baselineShift",
  "baseProfile",
  "bbox",
  "begin",
  "bias",
  "by",
  "calcMode",
  "capHeight",
  "clip",
  "clipPath",
  "clipPathUnits",
  "clipRule",
  "colorInterpolation",
  "colorInterpolationFilters",
  "colorProfile",
  "colorRendering",
  "contentScriptType",
  "contentStyleType",
  "cursor",
  "cx",
  "cy",
  "d",
  "decelerate",
  "descent",
  "diffuseConstant",
  "direction",
  "display",
  "divisor",
  "dominantBaseline",
  "dur",
  "dx",
  "dy",
  "edgeMode",
  "elevation",
  "enableBackground",
  "end",
  "exponent",
  "externalResourcesRequired",
  "fill",
  "fillOpacity",
  "fillRule",
  "filter",
  "filterRes",
  "filterUnits",
  "floodColor",
  "floodOpacity",
  "focusable",
  "fontFamily",
  "fontSize",
  "fontSizeAdjust",
  "fontStretch",
  "fontStyle",
  "fontVariant",
  "fontWeight",
  "format",
  "from",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyphName",
  "glyphOrientationHorizontal",
  "glyphOrientationVertical",
  "glyphRef",
  "gradientTransform",
  "gradientUnits",
  "hanging",
  "horizAdvX",
  "horizOriginX",
  "href",
  "ideographic",
  "imageRendering",
  "in2",
  "in",
  "intercept",
  "k1",
  "k2",
  "k3",
  "k4",
  "k",
  "kernelMatrix",
  "kernelUnitLength",
  "kerning",
  "keyPoints",
  "keySplines",
  "keyTimes",
  "lengthAdjust",
  "letterSpacing",
  "lightingColor",
  "limitingConeAngle",
  "local",
  "markerEnd",
  "markerHeight",
  "markerMid",
  "markerStart",
  "markerUnits",
  "markerWidth",
  "mask",
  "maskContentUnits",
  "maskUnits",
  "mathematical",
  "mode",
  "numOctaves",
  "offset",
  "opacity",
  "operator",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "overlinePosition",
  "overlineThickness",
  "paintOrder",
  "panose1",
  "pathLength",
  "patternContentUnits",
  "patternTransform",
  "patternUnits",
  "pointerEvents",
  "pointsAtX",
  "pointsAtY",
  "pointsAtZ",
  "preserveAlpha",
  "preserveAspectRatio",
  "primitiveUnits",
  "r",
  "radius",
  "refX",
  "refY",
  "renderingIntent",
  "repeatCount",
  "repeatDur",
  "requiredExtensions",
  "requiredFeatures",
  "restart",
  "result",
  "rotate",
  "rx",
  "ry",
  "seed",
  "shapeRendering",
  "slope",
  "spacing",
  "specularConstant",
  "specularExponent",
  "speed",
  "spreadMethod",
  "startOffset",
  "stdDeviation",
  "stemh",
  "stemv",
  "stitchTiles",
  "stopColor",
  "stopOpacity",
  "strikethroughPosition",
  "strikethroughThickness",
  "string",
  "stroke",
  "strokeDasharray",
  "strokeDashoffset",
  "strokeLinecap",
  "strokeLinejoin",
  "strokeMiterlimit",
  "strokeOpacity",
  "strokeWidth",
  "surfaceScale",
  "systemLanguage",
  "tableValues",
  "targetX",
  "targetY",
  "textAnchor",
  "textDecoration",
  "textLength",
  "textRendering",
  "to",
  "transform",
  "u1",
  "u2",
  "underlinePosition",
  "underlineThickness",
  "unicode",
  "unicodeBidi",
  "unicodeRange",
  "unitsPerEm",
  "vAlphabetic",
  "values",
  "vectorEffect",
  "version",
  "vertAdvY",
  "vertOriginX",
  "vertOriginY",
  "vHanging",
  "vIdeographic",
  "viewTarget",
  "visibility",
  "vMathematical",
  "widths",
  "wordSpacing",
  "writingMode",
  "x1",
  "x2",
  "x",
  "xChannelSelector",
  "xHeight",
  "xlinkActuate",
  "xlinkArcrole",
  "xlinkHref",
  "xlinkRole",
  "xlinkShow",
  "xlinkTitle",
  "xlinkType",
  "xmlBase",
  "xmlLang",
  "xmlns",
  "xmlnsXlink",
  "xmlSpace",
  "y1",
  "y2",
  "y",
  "yChannelSelector",
  "z",
  "zoomAndPan",
  "ref",
  "key",
  "angle"
];
function xh(e) {
  if (typeof e != "string")
    return !1;
  var t = Ab;
  return t.includes(e);
}
function xt(e) {
  var t = Object.entries(e).filter((r) => {
    var [n] = r;
    return xh(n);
  });
  return Object.fromEntries(t);
}
var ys = (e) => typeof e == "string" ? e : e ? e.displayName || e.name || "Component" : "", gs = null, Ka = null, Oh = (e) => {
  if (e === gs && Array.isArray(Ka))
    return Ka;
  var t = [];
  return sb.forEach(e, (r) => {
    ce(r) || (bb.isFragment(r) ? t = t.concat(Oh(r.props.children)) : t.push(r));
  }), Ka = t, gs = e, t;
};
function lc(e, t) {
  var r = [], n = [];
  return Array.isArray(t) ? n = t.map((i) => ys(i)) : n = [ys(t)], Oh(e).forEach((i) => {
    var a = mr(i, "type.displayName") || mr(i, "type.name");
    n.indexOf(a) !== -1 && r.push(i);
  }), r;
}
var Ph = (e) => e && typeof e == "object" && "clipDot" in e ? !!e.clipDot : !0, Eb = (e, t, r, n) => {
  var i;
  if (typeof t == "symbol" || typeof t == "number")
    return !0;
  var a = (i = n && Ba?.[n]) !== null && i !== void 0 ? i : [], o = t.startsWith("data-"), u = typeof e != "function" && (!!n && a.includes(t) || xh(t)), c = !!r && uc(t);
  return o || u || c;
}, fe = (e, t, r) => {
  if (!e || typeof e == "function" || typeof e == "boolean")
    return null;
  var n = e;
  if (/* @__PURE__ */ vt(e) && (n = e.props), typeof n != "object" && typeof n != "function")
    return null;
  var i = {};
  return Object.keys(n).forEach((a) => {
    var o;
    Eb((o = n) === null || o === void 0 ? void 0 : o[a], a, t, r) && (i[a] = n[a]);
  }), i;
}, Sb = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];
function lu() {
  return lu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, lu.apply(null, arguments);
}
function _b(e, t) {
  if (e == null) return {};
  var r, n, i = Tb(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function Tb(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var sc = /* @__PURE__ */ Qe((e, t) => {
  var {
    children: r,
    width: n,
    height: i,
    viewBox: a,
    className: o,
    style: u,
    title: c,
    desc: s
  } = e, l = _b(e, Sb), f = a || {
    width: n,
    height: i,
    x: 0,
    y: 0
  }, d = V("recharts-surface", o);
  return /* @__PURE__ */ g.createElement("svg", lu({}, fe(l, !0, "svg"), {
    className: d,
    width: n,
    height: i,
    style: u,
    viewBox: "".concat(f.x, " ").concat(f.y, " ").concat(f.width, " ").concat(f.height),
    ref: t
  }), /* @__PURE__ */ g.createElement("title", null, c), /* @__PURE__ */ g.createElement("desc", null, s), r);
}), jb = ["children", "className"];
function su() {
  return su = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, su.apply(null, arguments);
}
function Cb(e, t) {
  if (e == null) return {};
  var r, n, i = Db(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function Db(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var je = /* @__PURE__ */ g.forwardRef((e, t) => {
  var {
    children: r,
    className: n
  } = e, i = Cb(e, jb), a = V("recharts-layer", n);
  return /* @__PURE__ */ g.createElement("g", su({
    className: a
  }, fe(i, !0), {
    ref: t
  }), r);
}), Ah = /* @__PURE__ */ lt(null), Mb = () => wt(Ah);
function te(e) {
  return function() {
    return e;
  };
}
const Eh = Math.cos, pi = Math.sin, ht = Math.sqrt, mi = Math.PI, ea = 2 * mi, fu = Math.PI, du = 2 * fu, ir = 1e-6, kb = du - ir;
function Sh(e) {
  this._ += e[0];
  for (let t = 1, r = e.length; t < r; ++t)
    this._ += arguments[t] + e[t];
}
function Ib(e) {
  let t = Math.floor(e);
  if (!(t >= 0)) throw new Error(`invalid digits: ${e}`);
  if (t > 15) return Sh;
  const r = 10 ** t;
  return function(n) {
    this._ += n[0];
    for (let i = 1, a = n.length; i < a; ++i)
      this._ += Math.round(arguments[i] * r) / r + n[i];
  };
}
class Nb {
  constructor(t) {
    this._x0 = this._y0 = // start of current subpath
    this._x1 = this._y1 = null, this._ = "", this._append = t == null ? Sh : Ib(t);
  }
  moveTo(t, r) {
    this._append`M${this._x0 = this._x1 = +t},${this._y0 = this._y1 = +r}`;
  }
  closePath() {
    this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`);
  }
  lineTo(t, r) {
    this._append`L${this._x1 = +t},${this._y1 = +r}`;
  }
  quadraticCurveTo(t, r, n, i) {
    this._append`Q${+t},${+r},${this._x1 = +n},${this._y1 = +i}`;
  }
  bezierCurveTo(t, r, n, i, a, o) {
    this._append`C${+t},${+r},${+n},${+i},${this._x1 = +a},${this._y1 = +o}`;
  }
  arcTo(t, r, n, i, a) {
    if (t = +t, r = +r, n = +n, i = +i, a = +a, a < 0) throw new Error(`negative radius: ${a}`);
    let o = this._x1, u = this._y1, c = n - t, s = i - r, l = o - t, f = u - r, d = l * l + f * f;
    if (this._x1 === null)
      this._append`M${this._x1 = t},${this._y1 = r}`;
    else if (d > ir) if (!(Math.abs(f * c - s * l) > ir) || !a)
      this._append`L${this._x1 = t},${this._y1 = r}`;
    else {
      let v = n - o, p = i - u, h = c * c + s * s, m = v * v + p * p, y = Math.sqrt(h), w = Math.sqrt(d), b = a * Math.tan((fu - Math.acos((h + d - m) / (2 * y * w))) / 2), P = b / w, O = b / y;
      Math.abs(P - 1) > ir && this._append`L${t + P * l},${r + P * f}`, this._append`A${a},${a},0,0,${+(f * v > l * p)},${this._x1 = t + O * c},${this._y1 = r + O * s}`;
    }
  }
  arc(t, r, n, i, a, o) {
    if (t = +t, r = +r, n = +n, o = !!o, n < 0) throw new Error(`negative radius: ${n}`);
    let u = n * Math.cos(i), c = n * Math.sin(i), s = t + u, l = r + c, f = 1 ^ o, d = o ? i - a : a - i;
    this._x1 === null ? this._append`M${s},${l}` : (Math.abs(this._x1 - s) > ir || Math.abs(this._y1 - l) > ir) && this._append`L${s},${l}`, n && (d < 0 && (d = d % du + du), d > kb ? this._append`A${n},${n},0,1,${f},${t - u},${r - c}A${n},${n},0,1,${f},${this._x1 = s},${this._y1 = l}` : d > ir && this._append`A${n},${n},0,${+(d >= fu)},${f},${this._x1 = t + n * Math.cos(a)},${this._y1 = r + n * Math.sin(a)}`);
  }
  rect(t, r, n, i) {
    this._append`M${this._x0 = this._x1 = +t},${this._y0 = this._y1 = +r}h${n = +n}v${+i}h${-n}Z`;
  }
  toString() {
    return this._;
  }
}
function fc(e) {
  let t = 3;
  return e.digits = function(r) {
    if (!arguments.length) return t;
    if (r == null)
      t = null;
    else {
      const n = Math.floor(r);
      if (!(n >= 0)) throw new RangeError(`invalid digits: ${r}`);
      t = n;
    }
    return e;
  }, () => new Nb(t);
}
function dc(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function _h(e) {
  this._context = e;
}
_h.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
      // falls through
      default:
        this._context.lineTo(e, t);
        break;
    }
  }
};
function ta(e) {
  return new _h(e);
}
function Th(e) {
  return e[0];
}
function jh(e) {
  return e[1];
}
function Ch(e, t) {
  var r = te(!0), n = null, i = ta, a = null, o = fc(u);
  e = typeof e == "function" ? e : e === void 0 ? Th : te(e), t = typeof t == "function" ? t : t === void 0 ? jh : te(t);
  function u(c) {
    var s, l = (c = dc(c)).length, f, d = !1, v;
    for (n == null && (a = i(v = o())), s = 0; s <= l; ++s)
      !(s < l && r(f = c[s], s, c)) === d && ((d = !d) ? a.lineStart() : a.lineEnd()), d && a.point(+e(f, s, c), +t(f, s, c));
    if (v) return a = null, v + "" || null;
  }
  return u.x = function(c) {
    return arguments.length ? (e = typeof c == "function" ? c : te(+c), u) : e;
  }, u.y = function(c) {
    return arguments.length ? (t = typeof c == "function" ? c : te(+c), u) : t;
  }, u.defined = function(c) {
    return arguments.length ? (r = typeof c == "function" ? c : te(!!c), u) : r;
  }, u.curve = function(c) {
    return arguments.length ? (i = c, n != null && (a = i(n)), u) : i;
  }, u.context = function(c) {
    return arguments.length ? (c == null ? n = a = null : a = i(n = c), u) : n;
  }, u;
}
function Vn(e, t, r) {
  var n = null, i = te(!0), a = null, o = ta, u = null, c = fc(s);
  e = typeof e == "function" ? e : e === void 0 ? Th : te(+e), t = typeof t == "function" ? t : te(t === void 0 ? 0 : +t), r = typeof r == "function" ? r : r === void 0 ? jh : te(+r);
  function s(f) {
    var d, v, p, h = (f = dc(f)).length, m, y = !1, w, b = new Array(h), P = new Array(h);
    for (a == null && (u = o(w = c())), d = 0; d <= h; ++d) {
      if (!(d < h && i(m = f[d], d, f)) === y)
        if (y = !y)
          v = d, u.areaStart(), u.lineStart();
        else {
          for (u.lineEnd(), u.lineStart(), p = d - 1; p >= v; --p)
            u.point(b[p], P[p]);
          u.lineEnd(), u.areaEnd();
        }
      y && (b[d] = +e(m, d, f), P[d] = +t(m, d, f), u.point(n ? +n(m, d, f) : b[d], r ? +r(m, d, f) : P[d]));
    }
    if (w) return u = null, w + "" || null;
  }
  function l() {
    return Ch().defined(i).curve(o).context(a);
  }
  return s.x = function(f) {
    return arguments.length ? (e = typeof f == "function" ? f : te(+f), n = null, s) : e;
  }, s.x0 = function(f) {
    return arguments.length ? (e = typeof f == "function" ? f : te(+f), s) : e;
  }, s.x1 = function(f) {
    return arguments.length ? (n = f == null ? null : typeof f == "function" ? f : te(+f), s) : n;
  }, s.y = function(f) {
    return arguments.length ? (t = typeof f == "function" ? f : te(+f), r = null, s) : t;
  }, s.y0 = function(f) {
    return arguments.length ? (t = typeof f == "function" ? f : te(+f), s) : t;
  }, s.y1 = function(f) {
    return arguments.length ? (r = f == null ? null : typeof f == "function" ? f : te(+f), s) : r;
  }, s.lineX0 = s.lineY0 = function() {
    return l().x(e).y(t);
  }, s.lineY1 = function() {
    return l().x(e).y(r);
  }, s.lineX1 = function() {
    return l().x(n).y(t);
  }, s.defined = function(f) {
    return arguments.length ? (i = typeof f == "function" ? f : te(!!f), s) : i;
  }, s.curve = function(f) {
    return arguments.length ? (o = f, a != null && (u = o(a)), s) : o;
  }, s.context = function(f) {
    return arguments.length ? (f == null ? a = u = null : u = o(a = f), s) : a;
  }, s;
}
class Dh {
  constructor(t, r) {
    this._context = t, this._x = r;
  }
  areaStart() {
    this._line = 0;
  }
  areaEnd() {
    this._line = NaN;
  }
  lineStart() {
    this._point = 0;
  }
  lineEnd() {
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  }
  point(t, r) {
    switch (t = +t, r = +r, this._point) {
      case 0: {
        this._point = 1, this._line ? this._context.lineTo(t, r) : this._context.moveTo(t, r);
        break;
      }
      case 1:
        this._point = 2;
      // falls through
      default: {
        this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + t) / 2, this._y0, this._x0, r, t, r) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + r) / 2, t, this._y0, t, r);
        break;
      }
    }
    this._x0 = t, this._y0 = r;
  }
}
function $b(e) {
  return new Dh(e, !0);
}
function Rb(e) {
  return new Dh(e, !1);
}
const vc = {
  draw(e, t) {
    const r = ht(t / mi);
    e.moveTo(r, 0), e.arc(0, 0, r, 0, ea);
  }
}, Lb = {
  draw(e, t) {
    const r = ht(t / 5) / 2;
    e.moveTo(-3 * r, -r), e.lineTo(-r, -r), e.lineTo(-r, -3 * r), e.lineTo(r, -3 * r), e.lineTo(r, -r), e.lineTo(3 * r, -r), e.lineTo(3 * r, r), e.lineTo(r, r), e.lineTo(r, 3 * r), e.lineTo(-r, 3 * r), e.lineTo(-r, r), e.lineTo(-3 * r, r), e.closePath();
  }
}, Mh = ht(1 / 3), Bb = Mh * 2, Kb = {
  draw(e, t) {
    const r = ht(t / Bb), n = r * Mh;
    e.moveTo(0, -r), e.lineTo(n, 0), e.lineTo(0, r), e.lineTo(-n, 0), e.closePath();
  }
}, zb = {
  draw(e, t) {
    const r = ht(t), n = -r / 2;
    e.rect(n, n, r, r);
  }
}, Fb = 0.8908130915292852, kh = pi(mi / 10) / pi(7 * mi / 10), qb = pi(ea / 10) * kh, Wb = -Eh(ea / 10) * kh, Ub = {
  draw(e, t) {
    const r = ht(t * Fb), n = qb * r, i = Wb * r;
    e.moveTo(0, -r), e.lineTo(n, i);
    for (let a = 1; a < 5; ++a) {
      const o = ea * a / 5, u = Eh(o), c = pi(o);
      e.lineTo(c * r, -u * r), e.lineTo(u * n - c * i, c * n + u * i);
    }
    e.closePath();
  }
}, za = ht(3), Vb = {
  draw(e, t) {
    const r = -ht(t / (za * 3));
    e.moveTo(0, r * 2), e.lineTo(-za * r, -r), e.lineTo(za * r, -r), e.closePath();
  }
}, tt = -0.5, rt = ht(3) / 2, vu = 1 / ht(12), Yb = (vu / 2 + 1) * 3, Hb = {
  draw(e, t) {
    const r = ht(t / Yb), n = r / 2, i = r * vu, a = n, o = r * vu + r, u = -a, c = o;
    e.moveTo(n, i), e.lineTo(a, o), e.lineTo(u, c), e.lineTo(tt * n - rt * i, rt * n + tt * i), e.lineTo(tt * a - rt * o, rt * a + tt * o), e.lineTo(tt * u - rt * c, rt * u + tt * c), e.lineTo(tt * n + rt * i, tt * i - rt * n), e.lineTo(tt * a + rt * o, tt * o - rt * a), e.lineTo(tt * u + rt * c, tt * c - rt * u), e.closePath();
  }
};
function Gb(e, t) {
  let r = null, n = fc(i);
  e = typeof e == "function" ? e : te(e || vc), t = typeof t == "function" ? t : te(t === void 0 ? 64 : +t);
  function i() {
    let a;
    if (r || (r = a = n()), e.apply(this, arguments).draw(r, +t.apply(this, arguments)), a) return r = null, a + "" || null;
  }
  return i.type = function(a) {
    return arguments.length ? (e = typeof a == "function" ? a : te(a), i) : e;
  }, i.size = function(a) {
    return arguments.length ? (t = typeof a == "function" ? a : te(+a), i) : t;
  }, i.context = function(a) {
    return arguments.length ? (r = a ?? null, i) : r;
  }, i;
}
function yi() {
}
function gi(e, t, r) {
  e._context.bezierCurveTo(
    (2 * e._x0 + e._x1) / 3,
    (2 * e._y0 + e._y1) / 3,
    (e._x0 + 2 * e._x1) / 3,
    (e._y0 + 2 * e._y1) / 3,
    (e._x0 + 4 * e._x1 + t) / 6,
    (e._y0 + 4 * e._y1 + r) / 6
  );
}
function Ih(e) {
  this._context = e;
}
Ih.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 3:
        gi(this, this._x1, this._y1);
      // falls through
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
      // falls through
      default:
        gi(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
  }
};
function Xb(e) {
  return new Ih(e);
}
function Nh(e) {
  this._context = e;
}
Nh.prototype = {
  areaStart: yi,
  areaEnd: yi,
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 1: {
        this._context.moveTo(this._x2, this._y2), this._context.closePath();
        break;
      }
      case 2: {
        this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3), this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3), this._context.closePath();
        break;
      }
      case 3: {
        this.point(this._x2, this._y2), this.point(this._x3, this._y3), this.point(this._x4, this._y4);
        break;
      }
    }
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._x2 = e, this._y2 = t;
        break;
      case 1:
        this._point = 2, this._x3 = e, this._y3 = t;
        break;
      case 2:
        this._point = 3, this._x4 = e, this._y4 = t, this._context.moveTo((this._x0 + 4 * this._x1 + e) / 6, (this._y0 + 4 * this._y1 + t) / 6);
        break;
      default:
        gi(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
  }
};
function Zb(e) {
  return new Nh(e);
}
function $h(e) {
  this._context = e;
}
$h.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
        var r = (this._x0 + 4 * this._x1 + e) / 6, n = (this._y0 + 4 * this._y1 + t) / 6;
        this._line ? this._context.lineTo(r, n) : this._context.moveTo(r, n);
        break;
      case 3:
        this._point = 4;
      // falls through
      default:
        gi(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
  }
};
function Qb(e) {
  return new $h(e);
}
function Rh(e) {
  this._context = e;
}
Rh.prototype = {
  areaStart: yi,
  areaEnd: yi,
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    this._point && this._context.closePath();
  },
  point: function(e, t) {
    e = +e, t = +t, this._point ? this._context.lineTo(e, t) : (this._point = 1, this._context.moveTo(e, t));
  }
};
function Jb(e) {
  return new Rh(e);
}
function bs(e) {
  return e < 0 ? -1 : 1;
}
function ws(e, t, r) {
  var n = e._x1 - e._x0, i = t - e._x1, a = (e._y1 - e._y0) / (n || i < 0 && -0), o = (r - e._y1) / (i || n < 0 && -0), u = (a * i + o * n) / (n + i);
  return (bs(a) + bs(o)) * Math.min(Math.abs(a), Math.abs(o), 0.5 * Math.abs(u)) || 0;
}
function xs(e, t) {
  var r = e._x1 - e._x0;
  return r ? (3 * (e._y1 - e._y0) / r - t) / 2 : t;
}
function Fa(e, t, r) {
  var n = e._x0, i = e._y0, a = e._x1, o = e._y1, u = (a - n) / 3;
  e._context.bezierCurveTo(n + u, i + u * t, a - u, o - u * r, a, o);
}
function bi(e) {
  this._context = e;
}
bi.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
      case 3:
        Fa(this, this._t0, xs(this, this._t0));
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    var r = NaN;
    if (e = +e, t = +t, !(e === this._x1 && t === this._y1)) {
      switch (this._point) {
        case 0:
          this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3, Fa(this, xs(this, r = ws(this, e, t)), r);
          break;
        default:
          Fa(this, this._t0, r = ws(this, e, t));
          break;
      }
      this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t, this._t0 = r;
    }
  }
};
function Lh(e) {
  this._context = new Bh(e);
}
(Lh.prototype = Object.create(bi.prototype)).point = function(e, t) {
  bi.prototype.point.call(this, t, e);
};
function Bh(e) {
  this._context = e;
}
Bh.prototype = {
  moveTo: function(e, t) {
    this._context.moveTo(t, e);
  },
  closePath: function() {
    this._context.closePath();
  },
  lineTo: function(e, t) {
    this._context.lineTo(t, e);
  },
  bezierCurveTo: function(e, t, r, n, i, a) {
    this._context.bezierCurveTo(t, e, n, r, a, i);
  }
};
function e0(e) {
  return new bi(e);
}
function t0(e) {
  return new Lh(e);
}
function Kh(e) {
  this._context = e;
}
Kh.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x = [], this._y = [];
  },
  lineEnd: function() {
    var e = this._x, t = this._y, r = e.length;
    if (r)
      if (this._line ? this._context.lineTo(e[0], t[0]) : this._context.moveTo(e[0], t[0]), r === 2)
        this._context.lineTo(e[1], t[1]);
      else
        for (var n = Os(e), i = Os(t), a = 0, o = 1; o < r; ++a, ++o)
          this._context.bezierCurveTo(n[0][a], i[0][a], n[1][a], i[1][a], e[o], t[o]);
    (this._line || this._line !== 0 && r === 1) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null;
  },
  point: function(e, t) {
    this._x.push(+e), this._y.push(+t);
  }
};
function Os(e) {
  var t, r = e.length - 1, n, i = new Array(r), a = new Array(r), o = new Array(r);
  for (i[0] = 0, a[0] = 2, o[0] = e[0] + 2 * e[1], t = 1; t < r - 1; ++t) i[t] = 1, a[t] = 4, o[t] = 4 * e[t] + 2 * e[t + 1];
  for (i[r - 1] = 2, a[r - 1] = 7, o[r - 1] = 8 * e[r - 1] + e[r], t = 1; t < r; ++t) n = i[t] / a[t - 1], a[t] -= n, o[t] -= n * o[t - 1];
  for (i[r - 1] = o[r - 1] / a[r - 1], t = r - 2; t >= 0; --t) i[t] = (o[t] - i[t + 1]) / a[t];
  for (a[r - 1] = (e[r] + i[r - 1]) / 2, t = 0; t < r - 1; ++t) a[t] = 2 * e[t + 1] - i[t + 1];
  return [i, a];
}
function r0(e) {
  return new Kh(e);
}
function ra(e, t) {
  this._context = e, this._t = t;
}
ra.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x = this._y = NaN, this._point = 0;
  },
  lineEnd: function() {
    0 < this._t && this._t < 1 && this._point === 2 && this._context.lineTo(this._x, this._y), (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line);
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
      // falls through
      default: {
        if (this._t <= 0)
          this._context.lineTo(this._x, t), this._context.lineTo(e, t);
        else {
          var r = this._x * (1 - this._t) + e * this._t;
          this._context.lineTo(r, this._y), this._context.lineTo(r, t);
        }
        break;
      }
    }
    this._x = e, this._y = t;
  }
};
function n0(e) {
  return new ra(e, 0.5);
}
function i0(e) {
  return new ra(e, 0);
}
function a0(e) {
  return new ra(e, 1);
}
function kr(e, t) {
  if ((o = e.length) > 1)
    for (var r = 1, n, i, a = e[t[0]], o, u = a.length; r < o; ++r)
      for (i = a, a = e[t[r]], n = 0; n < u; ++n)
        a[n][1] += a[n][0] = isNaN(i[n][1]) ? i[n][0] : i[n][1];
}
function hu(e) {
  for (var t = e.length, r = new Array(t); --t >= 0; ) r[t] = t;
  return r;
}
function o0(e, t) {
  return e[t];
}
function u0(e) {
  const t = [];
  return t.key = e, t;
}
function c0() {
  var e = te([]), t = hu, r = kr, n = o0;
  function i(a) {
    var o = Array.from(e.apply(this, arguments), u0), u, c = o.length, s = -1, l;
    for (const f of a)
      for (u = 0, ++s; u < c; ++u)
        (o[u][s] = [0, +n(f, o[u].key, s, a)]).data = f;
    for (u = 0, l = dc(t(o)); u < c; ++u)
      o[l[u]].index = u;
    return r(o, l), o;
  }
  return i.keys = function(a) {
    return arguments.length ? (e = typeof a == "function" ? a : te(Array.from(a)), i) : e;
  }, i.value = function(a) {
    return arguments.length ? (n = typeof a == "function" ? a : te(+a), i) : n;
  }, i.order = function(a) {
    return arguments.length ? (t = a == null ? hu : typeof a == "function" ? a : te(Array.from(a)), i) : t;
  }, i.offset = function(a) {
    return arguments.length ? (r = a ?? kr, i) : r;
  }, i;
}
function l0(e, t) {
  if ((n = e.length) > 0) {
    for (var r, n, i = 0, a = e[0].length, o; i < a; ++i) {
      for (o = r = 0; r < n; ++r) o += e[r][i][1] || 0;
      if (o) for (r = 0; r < n; ++r) e[r][i][1] /= o;
    }
    kr(e, t);
  }
}
function s0(e, t) {
  if ((i = e.length) > 0) {
    for (var r = 0, n = e[t[0]], i, a = n.length; r < a; ++r) {
      for (var o = 0, u = 0; o < i; ++o) u += e[o][r][1] || 0;
      n[r][1] += n[r][0] = -u / 2;
    }
    kr(e, t);
  }
}
function f0(e, t) {
  if (!(!((o = e.length) > 0) || !((a = (i = e[t[0]]).length) > 0))) {
    for (var r = 0, n = 1, i, a, o; n < a; ++n) {
      for (var u = 0, c = 0, s = 0; u < o; ++u) {
        for (var l = e[t[u]], f = l[n][1] || 0, d = l[n - 1][1] || 0, v = (f - d) / 2, p = 0; p < u; ++p) {
          var h = e[t[p]], m = h[n][1] || 0, y = h[n - 1][1] || 0;
          v += m - y;
        }
        c += f, s += v * f;
      }
      i[n - 1][1] += i[n - 1][0] = r, c && (r -= s / c);
    }
    i[n - 1][1] += i[n - 1][0] = r, kr(e, t);
  }
}
var d0 = ["type", "size", "sizeType"];
function pu() {
  return pu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, pu.apply(null, arguments);
}
function Ps(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function As(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ps(Object(r), !0).forEach(function(n) {
      v0(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Ps(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function v0(e, t, r) {
  return (t = h0(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function h0(e) {
  var t = p0(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function p0(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function m0(e, t) {
  if (e == null) return {};
  var r, n, i = y0(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function y0(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var zh = {
  symbolCircle: vc,
  symbolCross: Lb,
  symbolDiamond: Kb,
  symbolSquare: zb,
  symbolStar: Ub,
  symbolTriangle: Vb,
  symbolWye: Hb
}, g0 = Math.PI / 180, b0 = (e) => {
  var t = "symbol".concat(An(e));
  return zh[t] || vc;
}, w0 = (e, t, r) => {
  if (t === "area")
    return e;
  switch (r) {
    case "cross":
      return 5 * e * e / 9;
    case "diamond":
      return 0.5 * e * e / Math.sqrt(3);
    case "square":
      return e * e;
    case "star": {
      var n = 18 * g0;
      return 1.25 * e * e * (Math.tan(n) - Math.tan(n * 2) * Math.tan(n) ** 2);
    }
    case "triangle":
      return Math.sqrt(3) * e * e / 4;
    case "wye":
      return (21 - 10 * Math.sqrt(3)) * e * e / 8;
    default:
      return Math.PI * e * e / 4;
  }
}, x0 = (e, t) => {
  zh["symbol".concat(An(e))] = t;
}, hc = (e) => {
  var {
    type: t = "circle",
    size: r = 64,
    sizeType: n = "area"
  } = e, i = m0(e, d0), a = As(As({}, i), {}, {
    type: t,
    size: r,
    sizeType: n
  }), o = "circle";
  typeof t == "string" && (o = t);
  var u = () => {
    var d = b0(o), v = Gb().type(d).size(w0(r, n, o));
    return v();
  }, {
    className: c,
    cx: s,
    cy: l
  } = a, f = fe(a, !0);
  return s === +s && l === +l && r === +r ? /* @__PURE__ */ g.createElement("path", pu({}, f, {
    className: V("recharts-symbols", c),
    transform: "translate(".concat(s, ", ").concat(l, ")"),
    d: u()
  })) : null;
};
hc.registerSymbol = x0;
function mu() {
  return mu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, mu.apply(null, arguments);
}
function Es(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function O0(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Es(Object(r), !0).forEach(function(n) {
      pc(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Es(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function pc(e, t, r) {
  return (t = P0(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function P0(e) {
  var t = A0(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function A0(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var nt = 32;
class mc extends Ji {
  /**
   * Render the path of icon
   * @param data Data of each legend item
   * @param iconType if defined, it will always render this icon. If undefined then it uses icon from data.type
   * @return Path element
   */
  renderIcon(t, r) {
    var {
      inactiveColor: n
    } = this.props, i = nt / 2, a = nt / 6, o = nt / 3, u = t.inactive ? n : t.color, c = r ?? t.type;
    if (c === "none")
      return null;
    if (c === "plainline")
      return /* @__PURE__ */ g.createElement("line", {
        strokeWidth: 4,
        fill: "none",
        stroke: u,
        strokeDasharray: t.payload.strokeDasharray,
        x1: 0,
        y1: i,
        x2: nt,
        y2: i,
        className: "recharts-legend-icon"
      });
    if (c === "line")
      return /* @__PURE__ */ g.createElement("path", {
        strokeWidth: 4,
        fill: "none",
        stroke: u,
        d: "M0,".concat(i, "h").concat(o, `
            A`).concat(a, ",").concat(a, ",0,1,1,").concat(2 * o, ",").concat(i, `
            H`).concat(nt, "M").concat(2 * o, ",").concat(i, `
            A`).concat(a, ",").concat(a, ",0,1,1,").concat(o, ",").concat(i),
        className: "recharts-legend-icon"
      });
    if (c === "rect")
      return /* @__PURE__ */ g.createElement("path", {
        stroke: "none",
        fill: u,
        d: "M0,".concat(nt / 8, "h").concat(nt, "v").concat(nt * 3 / 4, "h").concat(-nt, "z"),
        className: "recharts-legend-icon"
      });
    if (/* @__PURE__ */ g.isValidElement(t.legendIcon)) {
      var s = O0({}, t);
      return delete s.legendIcon, /* @__PURE__ */ g.cloneElement(t.legendIcon, s);
    }
    return /* @__PURE__ */ g.createElement(hc, {
      fill: u,
      cx: i,
      cy: i,
      size: nt,
      sizeType: "diameter",
      type: c
    });
  }
  /**
   * Draw items of legend
   * @return Items
   */
  renderItems() {
    var {
      payload: t,
      iconSize: r,
      layout: n,
      formatter: i,
      inactiveColor: a,
      iconType: o
    } = this.props, u = {
      x: 0,
      y: 0,
      width: nt,
      height: nt
    }, c = {
      display: n === "horizontal" ? "inline-block" : "block",
      marginRight: 10
    }, s = {
      display: "inline-block",
      verticalAlign: "middle",
      marginRight: 4
    };
    return t.map((l, f) => {
      var d = l.formatter || i, v = V({
        "recharts-legend-item": !0,
        ["legend-item-".concat(f)]: !0,
        inactive: l.inactive
      });
      if (l.type === "none")
        return null;
      var p = l.inactive ? a : l.color, h = d ? d(l.value, l, f) : l.value;
      return /* @__PURE__ */ g.createElement("li", mu({
        className: v,
        style: c,
        key: "legend-item-".concat(f)
      }, En(this.props, l, f)), /* @__PURE__ */ g.createElement(sc, {
        width: r,
        height: r,
        viewBox: u,
        style: s,
        "aria-label": "".concat(h, " legend icon")
      }, this.renderIcon(l, o)), /* @__PURE__ */ g.createElement("span", {
        className: "recharts-legend-item-text",
        style: {
          color: p
        }
      }, h));
    });
  }
  render() {
    var {
      payload: t,
      layout: r,
      align: n
    } = this.props;
    if (!t || !t.length)
      return null;
    var i = {
      padding: 0,
      margin: 0,
      textAlign: r === "horizontal" ? n : "left"
    };
    return /* @__PURE__ */ g.createElement("ul", {
      className: "recharts-default-legend",
      style: i
    }, this.renderItems());
  }
}
pc(mc, "displayName", "Legend");
pc(mc, "defaultProps", {
  align: "center",
  iconSize: 14,
  inactiveColor: "#ccc",
  layout: "horizontal",
  verticalAlign: "middle"
});
var qa = {}, Wa = {}, Ss;
function E0() {
  return Ss || (Ss = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    function t(r, n) {
      const i = /* @__PURE__ */ new Map();
      for (let a = 0; a < r.length; a++) {
        const o = r[a], u = n(o);
        i.has(u) || i.set(u, o);
      }
      return Array.from(i.values());
    }
    e.uniqBy = t;
  })(Wa)), Wa;
}
var Ua = {}, _s;
function Fh() {
  return _s || (_s = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    function t(r) {
      return r;
    }
    e.identity = t;
  })(Ua)), Ua;
}
var Va = {}, Ya = {}, Ha = {}, Ts;
function S0() {
  return Ts || (Ts = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    function t(r) {
      return Number.isSafeInteger(r) && r >= 0;
    }
    e.isLength = t;
  })(Ha)), Ha;
}
var js;
function yc() {
  return js || (js = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ S0();
    function r(n) {
      return n != null && typeof n != "function" && t.isLength(n.length);
    }
    e.isArrayLike = r;
  })(Ya)), Ya;
}
var Ga = {}, Cs;
function _0() {
  return Cs || (Cs = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    function t(r) {
      return typeof r == "object" && r !== null;
    }
    e.isObjectLike = t;
  })(Ga)), Ga;
}
var Ds;
function T0() {
  return Ds || (Ds = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ yc(), r = /* @__PURE__ */ _0();
    function n(i) {
      return r.isObjectLike(i) && t.isArrayLike(i);
    }
    e.isArrayLikeObject = n;
  })(Va)), Va;
}
var Xa = {}, Za = {}, Ms;
function j0() {
  return Ms || (Ms = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ oc();
    function r(n) {
      return function(i) {
        return t.get(i, n);
      };
    }
    e.property = r;
  })(Za)), Za;
}
var Qa = {}, Ja = {}, eo = {}, to = {}, ks;
function qh() {
  return ks || (ks = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    function t(r) {
      return r !== null && (typeof r == "object" || typeof r == "function");
    }
    e.isObject = t;
  })(to)), to;
}
var ro = {}, Is;
function Wh() {
  return Is || (Is = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    function t(r) {
      return r == null || typeof r != "object" && typeof r != "function";
    }
    e.isPrimitive = t;
  })(ro)), ro;
}
var no = {}, Ns;
function Uh() {
  return Ns || (Ns = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    function t(r, n) {
      return r === n || Number.isNaN(r) && Number.isNaN(n);
    }
    e.eq = t;
  })(no)), no;
}
var $s;
function C0() {
  return $s || ($s = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ gc(), r = /* @__PURE__ */ qh(), n = /* @__PURE__ */ Wh(), i = /* @__PURE__ */ Uh();
    function a(f, d, v) {
      return typeof v != "function" ? t.isMatch(f, d) : o(f, d, function p(h, m, y, w, b, P) {
        const O = v(h, m, y, w, b, P);
        return O !== void 0 ? !!O : o(h, m, p, P);
      }, /* @__PURE__ */ new Map());
    }
    function o(f, d, v, p) {
      if (d === f)
        return !0;
      switch (typeof d) {
        case "object":
          return u(f, d, v, p);
        case "function":
          return Object.keys(d).length > 0 ? o(f, { ...d }, v, p) : i.eq(f, d);
        default:
          return r.isObject(f) ? typeof d == "string" ? d === "" : !0 : i.eq(f, d);
      }
    }
    function u(f, d, v, p) {
      if (d == null)
        return !0;
      if (Array.isArray(d))
        return s(f, d, v, p);
      if (d instanceof Map)
        return c(f, d, v, p);
      if (d instanceof Set)
        return l(f, d, v, p);
      const h = Object.keys(d);
      if (f == null)
        return h.length === 0;
      if (h.length === 0)
        return !0;
      if (p && p.has(d))
        return p.get(d) === f;
      p && p.set(d, f);
      try {
        for (let m = 0; m < h.length; m++) {
          const y = h[m];
          if (!n.isPrimitive(f) && !(y in f) || d[y] === void 0 && f[y] !== void 0 || d[y] === null && f[y] !== null || !v(f[y], d[y], y, f, d, p))
            return !1;
        }
        return !0;
      } finally {
        p && p.delete(d);
      }
    }
    function c(f, d, v, p) {
      if (d.size === 0)
        return !0;
      if (!(f instanceof Map))
        return !1;
      for (const [h, m] of d.entries()) {
        const y = f.get(h);
        if (v(y, m, h, f, d, p) === !1)
          return !1;
      }
      return !0;
    }
    function s(f, d, v, p) {
      if (d.length === 0)
        return !0;
      if (!Array.isArray(f))
        return !1;
      const h = /* @__PURE__ */ new Set();
      for (let m = 0; m < d.length; m++) {
        const y = d[m];
        let w = !1;
        for (let b = 0; b < f.length; b++) {
          if (h.has(b))
            continue;
          const P = f[b];
          let O = !1;
          if (v(P, y, m, f, d, p) && (O = !0), O) {
            h.add(b), w = !0;
            break;
          }
        }
        if (!w)
          return !1;
      }
      return !0;
    }
    function l(f, d, v, p) {
      return d.size === 0 ? !0 : f instanceof Set ? s([...f], [...d], v, p) : !1;
    }
    e.isMatchWith = a, e.isSetMatch = l;
  })(eo)), eo;
}
var Rs;
function gc() {
  return Rs || (Rs = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ C0();
    function r(n, i) {
      return t.isMatchWith(n, i, () => {
      });
    }
    e.isMatch = r;
  })(Ja)), Ja;
}
var io = {}, ao = {}, oo = {}, Ls;
function D0() {
  return Ls || (Ls = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    function t(r) {
      return Object.getOwnPropertySymbols(r).filter((n) => Object.prototype.propertyIsEnumerable.call(r, n));
    }
    e.getSymbols = t;
  })(oo)), oo;
}
var uo = {}, Bs;
function Vh() {
  return Bs || (Bs = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    function t(r) {
      return r == null ? r === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(r);
    }
    e.getTag = t;
  })(uo)), uo;
}
var co = {}, Ks;
function Yh() {
  return Ks || (Ks = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = "[object RegExp]", r = "[object String]", n = "[object Number]", i = "[object Boolean]", a = "[object Arguments]", o = "[object Symbol]", u = "[object Date]", c = "[object Map]", s = "[object Set]", l = "[object Array]", f = "[object Function]", d = "[object ArrayBuffer]", v = "[object Object]", p = "[object Error]", h = "[object DataView]", m = "[object Uint8Array]", y = "[object Uint8ClampedArray]", w = "[object Uint16Array]", b = "[object Uint32Array]", P = "[object BigUint64Array]", O = "[object Int8Array]", x = "[object Int16Array]", A = "[object Int32Array]", S = "[object BigInt64Array]", C = "[object Float32Array]", D = "[object Float64Array]";
    e.argumentsTag = a, e.arrayBufferTag = d, e.arrayTag = l, e.bigInt64ArrayTag = S, e.bigUint64ArrayTag = P, e.booleanTag = i, e.dataViewTag = h, e.dateTag = u, e.errorTag = p, e.float32ArrayTag = C, e.float64ArrayTag = D, e.functionTag = f, e.int16ArrayTag = x, e.int32ArrayTag = A, e.int8ArrayTag = O, e.mapTag = c, e.numberTag = n, e.objectTag = v, e.regexpTag = t, e.setTag = s, e.stringTag = r, e.symbolTag = o, e.uint16ArrayTag = w, e.uint32ArrayTag = b, e.uint8ArrayTag = m, e.uint8ClampedArrayTag = y;
  })(co)), co;
}
var lo = {}, zs;
function M0() {
  return zs || (zs = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    function t(r) {
      return ArrayBuffer.isView(r) && !(r instanceof DataView);
    }
    e.isTypedArray = t;
  })(lo)), lo;
}
var Fs;
function Hh() {
  return Fs || (Fs = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ D0(), r = /* @__PURE__ */ Vh(), n = /* @__PURE__ */ Yh(), i = /* @__PURE__ */ Wh(), a = /* @__PURE__ */ M0();
    function o(l, f) {
      return u(l, void 0, l, /* @__PURE__ */ new Map(), f);
    }
    function u(l, f, d, v = /* @__PURE__ */ new Map(), p = void 0) {
      const h = p?.(l, f, d, v);
      if (h !== void 0)
        return h;
      if (i.isPrimitive(l))
        return l;
      if (v.has(l))
        return v.get(l);
      if (Array.isArray(l)) {
        const m = new Array(l.length);
        v.set(l, m);
        for (let y = 0; y < l.length; y++)
          m[y] = u(l[y], y, d, v, p);
        return Object.hasOwn(l, "index") && (m.index = l.index), Object.hasOwn(l, "input") && (m.input = l.input), m;
      }
      if (l instanceof Date)
        return new Date(l.getTime());
      if (l instanceof RegExp) {
        const m = new RegExp(l.source, l.flags);
        return m.lastIndex = l.lastIndex, m;
      }
      if (l instanceof Map) {
        const m = /* @__PURE__ */ new Map();
        v.set(l, m);
        for (const [y, w] of l)
          m.set(y, u(w, y, d, v, p));
        return m;
      }
      if (l instanceof Set) {
        const m = /* @__PURE__ */ new Set();
        v.set(l, m);
        for (const y of l)
          m.add(u(y, void 0, d, v, p));
        return m;
      }
      if (typeof Buffer < "u" && Buffer.isBuffer(l))
        return l.subarray();
      if (a.isTypedArray(l)) {
        const m = new (Object.getPrototypeOf(l)).constructor(l.length);
        v.set(l, m);
        for (let y = 0; y < l.length; y++)
          m[y] = u(l[y], y, d, v, p);
        return m;
      }
      if (l instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && l instanceof SharedArrayBuffer)
        return l.slice(0);
      if (l instanceof DataView) {
        const m = new DataView(l.buffer.slice(0), l.byteOffset, l.byteLength);
        return v.set(l, m), c(m, l, d, v, p), m;
      }
      if (typeof File < "u" && l instanceof File) {
        const m = new File([l], l.name, {
          type: l.type
        });
        return v.set(l, m), c(m, l, d, v, p), m;
      }
      if (l instanceof Blob) {
        const m = new Blob([l], { type: l.type });
        return v.set(l, m), c(m, l, d, v, p), m;
      }
      if (l instanceof Error) {
        const m = new l.constructor();
        return v.set(l, m), m.message = l.message, m.name = l.name, m.stack = l.stack, m.cause = l.cause, c(m, l, d, v, p), m;
      }
      if (typeof l == "object" && s(l)) {
        const m = Object.create(Object.getPrototypeOf(l));
        return v.set(l, m), c(m, l, d, v, p), m;
      }
      return l;
    }
    function c(l, f, d = l, v, p) {
      const h = [...Object.keys(f), ...t.getSymbols(f)];
      for (let m = 0; m < h.length; m++) {
        const y = h[m], w = Object.getOwnPropertyDescriptor(l, y);
        (w == null || w.writable) && (l[y] = u(f[y], y, d, v, p));
      }
    }
    function s(l) {
      switch (r.getTag(l)) {
        case n.argumentsTag:
        case n.arrayTag:
        case n.arrayBufferTag:
        case n.dataViewTag:
        case n.booleanTag:
        case n.dateTag:
        case n.float32ArrayTag:
        case n.float64ArrayTag:
        case n.int8ArrayTag:
        case n.int16ArrayTag:
        case n.int32ArrayTag:
        case n.mapTag:
        case n.numberTag:
        case n.objectTag:
        case n.regexpTag:
        case n.setTag:
        case n.stringTag:
        case n.symbolTag:
        case n.uint8ArrayTag:
        case n.uint8ClampedArrayTag:
        case n.uint16ArrayTag:
        case n.uint32ArrayTag:
          return !0;
        default:
          return !1;
      }
    }
    e.cloneDeepWith = o, e.cloneDeepWithImpl = u, e.copyProperties = c;
  })(ao)), ao;
}
var qs;
function k0() {
  return qs || (qs = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ Hh();
    function r(n) {
      return t.cloneDeepWithImpl(n, void 0, n, /* @__PURE__ */ new Map(), void 0);
    }
    e.cloneDeep = r;
  })(io)), io;
}
var Ws;
function I0() {
  return Ws || (Ws = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ gc(), r = /* @__PURE__ */ k0();
    function n(i) {
      return i = r.cloneDeep(i), (a) => t.isMatch(a, i);
    }
    e.matches = n;
  })(Qa)), Qa;
}
var so = {}, fo = {}, vo = {}, Us;
function N0() {
  return Us || (Us = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ Hh(), r = /* @__PURE__ */ Yh();
    function n(i, a) {
      return t.cloneDeepWith(i, (o, u, c, s) => {
        const l = a?.(o, u, c, s);
        if (l !== void 0)
          return l;
        if (typeof i == "object")
          switch (Object.prototype.toString.call(i)) {
            case r.numberTag:
            case r.stringTag:
            case r.booleanTag: {
              const f = new i.constructor(i?.valueOf());
              return t.copyProperties(f, i), f;
            }
            case r.argumentsTag: {
              const f = {};
              return t.copyProperties(f, i), f.length = i.length, f[Symbol.iterator] = i[Symbol.iterator], f;
            }
            default:
              return;
          }
      });
    }
    e.cloneDeepWith = n;
  })(vo)), vo;
}
var Vs;
function $0() {
  return Vs || (Vs = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ N0();
    function r(n) {
      return t.cloneDeepWith(n);
    }
    e.cloneDeep = r;
  })(fo)), fo;
}
var ho = {}, po = {}, Ys;
function Gh() {
  return Ys || (Ys = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /^(?:0|[1-9]\d*)$/;
    function r(n, i = Number.MAX_SAFE_INTEGER) {
      switch (typeof n) {
        case "number":
          return Number.isInteger(n) && n >= 0 && n < i;
        case "symbol":
          return !1;
        case "string":
          return t.test(n);
      }
    }
    e.isIndex = r;
  })(po)), po;
}
var mo = {}, Hs;
function R0() {
  return Hs || (Hs = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ Vh();
    function r(n) {
      return n !== null && typeof n == "object" && t.getTag(n) === "[object Arguments]";
    }
    e.isArguments = r;
  })(mo)), mo;
}
var Gs;
function L0() {
  return Gs || (Gs = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ yh(), r = /* @__PURE__ */ Gh(), n = /* @__PURE__ */ R0(), i = /* @__PURE__ */ ac();
    function a(o, u) {
      let c;
      if (Array.isArray(u) ? c = u : typeof u == "string" && t.isDeepKey(u) && o?.[u] == null ? c = i.toPath(u) : c = [u], c.length === 0)
        return !1;
      let s = o;
      for (let l = 0; l < c.length; l++) {
        const f = c[l];
        if ((s == null || !Object.hasOwn(s, f)) && !((Array.isArray(s) || n.isArguments(s)) && r.isIndex(f) && f < s.length))
          return !1;
        s = s[f];
      }
      return !0;
    }
    e.has = a;
  })(ho)), ho;
}
var Xs;
function B0() {
  return Xs || (Xs = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ gc(), r = /* @__PURE__ */ gh(), n = /* @__PURE__ */ $0(), i = /* @__PURE__ */ oc(), a = /* @__PURE__ */ L0();
    function o(u, c) {
      switch (typeof u) {
        case "object": {
          Object.is(u?.valueOf(), -0) && (u = "-0");
          break;
        }
        case "number": {
          u = r.toKey(u);
          break;
        }
      }
      return c = n.cloneDeep(c), function(s) {
        const l = i.get(s, u);
        return l === void 0 ? a.has(s, u) : c === void 0 ? l === void 0 : t.isMatch(l, c);
      };
    }
    e.matchesProperty = o;
  })(so)), so;
}
var Zs;
function K0() {
  return Zs || (Zs = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ Fh(), r = /* @__PURE__ */ j0(), n = /* @__PURE__ */ I0(), i = /* @__PURE__ */ B0();
    function a(o) {
      if (o == null)
        return t.identity;
      switch (typeof o) {
        case "function":
          return o;
        case "object":
          return Array.isArray(o) && o.length === 2 ? i.matchesProperty(o[0], o[1]) : n.matches(o);
        case "string":
        case "symbol":
        case "number":
          return r.property(o);
      }
    }
    e.iteratee = a;
  })(Xa)), Xa;
}
var Qs;
function z0() {
  return Qs || (Qs = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ E0(), r = /* @__PURE__ */ Fh(), n = /* @__PURE__ */ T0(), i = /* @__PURE__ */ K0();
    function a(o, u = r.identity) {
      return n.isArrayLikeObject(o) ? t.uniqBy(Array.from(o), i.iteratee(u)) : [];
    }
    e.uniqBy = a;
  })(qa)), qa;
}
var yo, Js;
function F0() {
  return Js || (Js = 1, yo = z0().uniqBy), yo;
}
var q0 = /* @__PURE__ */ F0();
const ef = /* @__PURE__ */ Gt(q0);
function Xh(e, t, r) {
  return t === !0 ? ef(e, r) : typeof t == "function" ? ef(e, t) : e;
}
var Yn = { exports: {} }, go = {};
/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var tf;
function W0() {
  if (tf) return go;
  tf = 1;
  var e = Qi, t = ph();
  function r(s, l) {
    return s === l && (s !== 0 || 1 / s === 1 / l) || s !== s && l !== l;
  }
  var n = typeof Object.is == "function" ? Object.is : r, i = t.useSyncExternalStore, a = e.useRef, o = e.useEffect, u = e.useMemo, c = e.useDebugValue;
  return go.useSyncExternalStoreWithSelector = function(s, l, f, d, v) {
    var p = a(null);
    if (p.current === null) {
      var h = { hasValue: !1, value: null };
      p.current = h;
    } else h = p.current;
    p = u(
      function() {
        function y(x) {
          if (!w) {
            if (w = !0, b = x, x = d(x), v !== void 0 && h.hasValue) {
              var A = h.value;
              if (v(A, x))
                return P = A;
            }
            return P = x;
          }
          if (A = P, n(b, x)) return A;
          var S = d(x);
          return v !== void 0 && v(A, S) ? (b = x, A) : (b = x, P = S);
        }
        var w = !1, b, P, O = f === void 0 ? null : f;
        return [
          function() {
            return y(l());
          },
          O === null ? void 0 : function() {
            return y(O());
          }
        ];
      },
      [l, f, d, v]
    );
    var m = i(s, p[0], p[1]);
    return o(
      function() {
        h.hasValue = !0, h.value = m;
      },
      [m]
    ), c(m), m;
  }, go;
}
var bo = {};
/**
 * @license React
 * use-sync-external-store-shim/with-selector.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var rf;
function U0() {
  return rf || (rf = 1, process.env.NODE_ENV !== "production" && (function() {
    function e(s, l) {
      return s === l && (s !== 0 || 1 / s === 1 / l) || s !== s && l !== l;
    }
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    var t = Qi, r = ph(), n = typeof Object.is == "function" ? Object.is : e, i = r.useSyncExternalStore, a = t.useRef, o = t.useEffect, u = t.useMemo, c = t.useDebugValue;
    bo.useSyncExternalStoreWithSelector = function(s, l, f, d, v) {
      var p = a(null);
      if (p.current === null) {
        var h = { hasValue: !1, value: null };
        p.current = h;
      } else h = p.current;
      p = u(
        function() {
          function y(x) {
            if (!w) {
              if (w = !0, b = x, x = d(x), v !== void 0 && h.hasValue) {
                var A = h.value;
                if (v(A, x))
                  return P = A;
              }
              return P = x;
            }
            if (A = P, n(b, x))
              return A;
            var S = d(x);
            return v !== void 0 && v(A, S) ? (b = x, A) : (b = x, P = S);
          }
          var w = !1, b, P, O = f === void 0 ? null : f;
          return [
            function() {
              return y(l());
            },
            O === null ? void 0 : function() {
              return y(O());
            }
          ];
        },
        [l, f, d, v]
      );
      var m = i(s, p[0], p[1]);
      return o(
        function() {
          h.hasValue = !0, h.value = m;
        },
        [m]
      ), c(m), m;
    }, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
  })()), bo;
}
var nf;
function V0() {
  return nf || (nf = 1, process.env.NODE_ENV === "production" ? Yn.exports = W0() : Yn.exports = U0()), Yn.exports;
}
var Y0 = V0(), bc = /* @__PURE__ */ lt(null), H0 = (e) => e, de = () => {
  var e = wt(bc);
  return e ? e.store.dispatch : H0;
}, di = () => {
}, G0 = () => di, X0 = (e, t) => e === t;
function I(e) {
  var t = wt(bc);
  return Y0.useSyncExternalStoreWithSelector(t ? t.subscription.addNestedSub : G0, t ? t.store.getState : di, t ? t.store.getState : di, t ? e : di, X0);
}
var Z0 = (e, t, r) => {
  if (t.length === 1 && t[0] === r) {
    let n = !1;
    try {
      const i = {};
      e(i) === i && (n = !0);
    } catch {
    }
    if (n) {
      let i;
      try {
        throw new Error();
      } catch (a) {
        ({ stack: i } = a);
      }
      console.warn(
        `The result function returned its own inputs without modification. e.g
\`createSelector([state => state.todos], todos => todos)\`
This could lead to inefficient memoization and unnecessary re-renders.
Ensure transformation logic is in the result function, and extraction logic is in the input selectors.`,
        { stack: i }
      );
    }
  }
}, Q0 = (e, t, r) => {
  const { memoize: n, memoizeOptions: i } = t, { inputSelectorResults: a, inputSelectorResultsCopy: o } = e, u = n(() => ({}), ...i);
  if (!(u.apply(null, a) === u.apply(null, o))) {
    let s;
    try {
      throw new Error();
    } catch (l) {
      ({ stack: s } = l);
    }
    console.warn(
      `An input selector returned a different result when passed same arguments.
This means your output selector will likely run more frequently than intended.
Avoid returning a new reference inside your input selector, e.g.
\`createSelector([state => state.todos.map(todo => todo.id)], todoIds => todoIds.length)\``,
      {
        arguments: r,
        firstInputs: a,
        secondInputs: o,
        stack: s
      }
    );
  }
}, J0 = {
  inputStabilityCheck: "once",
  identityFunctionCheck: "once"
};
function ew(e, t = `expected a function, instead received ${typeof e}`) {
  if (typeof e != "function")
    throw new TypeError(t);
}
function tw(e, t = `expected an object, instead received ${typeof e}`) {
  if (typeof e != "object")
    throw new TypeError(t);
}
function rw(e, t = "expected all items to be functions, instead received the following types: ") {
  if (!e.every((r) => typeof r == "function")) {
    const r = e.map(
      (n) => typeof n == "function" ? `function ${n.name || "unnamed"}()` : typeof n
    ).join(", ");
    throw new TypeError(`${t}[${r}]`);
  }
}
var af = (e) => Array.isArray(e) ? e : [e];
function nw(e) {
  const t = Array.isArray(e[0]) ? e[0] : e;
  return rw(
    t,
    "createSelector expects all input-selectors to be functions, but received the following types: "
  ), t;
}
function of(e, t) {
  const r = [], { length: n } = e;
  for (let i = 0; i < n; i++)
    r.push(e[i].apply(null, t));
  return r;
}
var iw = (e, t) => {
  const { identityFunctionCheck: r, inputStabilityCheck: n } = {
    ...J0,
    ...t
  };
  return {
    identityFunctionCheck: {
      shouldRun: r === "always" || r === "once" && e,
      run: Z0
    },
    inputStabilityCheck: {
      shouldRun: n === "always" || n === "once" && e,
      run: Q0
    }
  };
}, aw = class {
  constructor(e) {
    this.value = e;
  }
  deref() {
    return this.value;
  }
}, ow = typeof WeakRef < "u" ? WeakRef : aw, uw = 0, uf = 1;
function Hn() {
  return {
    s: uw,
    v: void 0,
    o: null,
    p: null
  };
}
function Zh(e, t = {}) {
  let r = Hn();
  const { resultEqualityCheck: n } = t;
  let i, a = 0;
  function o() {
    let u = r;
    const { length: c } = arguments;
    for (let f = 0, d = c; f < d; f++) {
      const v = arguments[f];
      if (typeof v == "function" || typeof v == "object" && v !== null) {
        let p = u.o;
        p === null && (u.o = p = /* @__PURE__ */ new WeakMap());
        const h = p.get(v);
        h === void 0 ? (u = Hn(), p.set(v, u)) : u = h;
      } else {
        let p = u.p;
        p === null && (u.p = p = /* @__PURE__ */ new Map());
        const h = p.get(v);
        h === void 0 ? (u = Hn(), p.set(v, u)) : u = h;
      }
    }
    const s = u;
    let l;
    if (u.s === uf)
      l = u.v;
    else if (l = e.apply(null, arguments), a++, n) {
      const f = i?.deref?.() ?? i;
      f != null && n(f, l) && (l = f, a !== 0 && a--), i = typeof l == "object" && l !== null || typeof l == "function" ? new ow(l) : l;
    }
    return s.s = uf, s.v = l, l;
  }
  return o.clearCache = () => {
    r = Hn(), o.resetResultsCount();
  }, o.resultsCount = () => a, o.resetResultsCount = () => {
    a = 0;
  }, o;
}
function cw(e, ...t) {
  const r = typeof e == "function" ? {
    memoize: e,
    memoizeOptions: t
  } : e, n = (...i) => {
    let a = 0, o = 0, u, c = {}, s = i.pop();
    typeof s == "object" && (c = s, s = i.pop()), ew(
      s,
      `createSelector expects an output function after the inputs, but received: [${typeof s}]`
    );
    const l = {
      ...r,
      ...c
    }, {
      memoize: f,
      memoizeOptions: d = [],
      argsMemoize: v = Zh,
      argsMemoizeOptions: p = [],
      devModeChecks: h = {}
    } = l, m = af(d), y = af(p), w = nw(i), b = f(function() {
      return a++, s.apply(
        null,
        arguments
      );
    }, ...m);
    let P = !0;
    const O = v(function() {
      o++;
      const A = of(
        w,
        arguments
      );
      if (u = b.apply(null, A), process.env.NODE_ENV !== "production") {
        const { identityFunctionCheck: S, inputStabilityCheck: C } = iw(P, h);
        if (S.shouldRun && S.run(
          s,
          A,
          u
        ), C.shouldRun) {
          const D = of(
            w,
            arguments
          );
          C.run(
            { inputSelectorResults: A, inputSelectorResultsCopy: D },
            { memoize: f, memoizeOptions: m },
            arguments
          );
        }
        P && (P = !1);
      }
      return u;
    }, ...y);
    return Object.assign(O, {
      resultFunc: s,
      memoizedResultFunc: b,
      dependencies: w,
      dependencyRecomputations: () => o,
      resetDependencyRecomputations: () => {
        o = 0;
      },
      lastResult: () => u,
      recomputations: () => a,
      resetRecomputations: () => {
        a = 0;
      },
      memoize: f,
      argsMemoize: v
    });
  };
  return Object.assign(n, {
    withTypes: () => n
  }), n;
}
var E = /* @__PURE__ */ cw(Zh), lw = Object.assign(
  (e, t = E) => {
    tw(
      e,
      `createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof e}`
    );
    const r = Object.keys(e), n = r.map(
      (a) => e[a]
    );
    return t(
      n,
      (...a) => a.reduce((o, u, c) => (o[r[c]] = u, o), {})
    );
  },
  { withTypes: () => lw }
), wo = {}, xo = {}, Oo = {}, cf;
function sw() {
  return cf || (cf = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    function t(n) {
      return typeof n == "symbol" ? 1 : n === null ? 2 : n === void 0 ? 3 : n !== n ? 4 : 0;
    }
    const r = (n, i, a) => {
      if (n !== i) {
        const o = t(n), u = t(i);
        if (o === u && o === 0) {
          if (n < i)
            return a === "desc" ? 1 : -1;
          if (n > i)
            return a === "desc" ? -1 : 1;
        }
        return a === "desc" ? u - o : o - u;
      }
      return 0;
    };
    e.compareValues = r;
  })(Oo)), Oo;
}
var Po = {}, Ao = {}, lf;
function Qh() {
  return lf || (lf = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    function t(r) {
      return typeof r == "symbol" || r instanceof Symbol;
    }
    e.isSymbol = t;
  })(Ao)), Ao;
}
var sf;
function fw() {
  return sf || (sf = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ Qh(), r = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
    function i(a, o) {
      return Array.isArray(a) ? !1 : typeof a == "number" || typeof a == "boolean" || a == null || t.isSymbol(a) ? !0 : typeof a == "string" && (n.test(a) || !r.test(a)) || o != null && Object.hasOwn(o, a);
    }
    e.isKey = i;
  })(Po)), Po;
}
var ff;
function dw() {
  return ff || (ff = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ sw(), r = /* @__PURE__ */ fw(), n = /* @__PURE__ */ ac();
    function i(a, o, u, c) {
      if (a == null)
        return [];
      u = c ? void 0 : u, Array.isArray(a) || (a = Object.values(a)), Array.isArray(o) || (o = o == null ? [null] : [o]), o.length === 0 && (o = [null]), Array.isArray(u) || (u = u == null ? [] : [u]), u = u.map((v) => String(v));
      const s = (v, p) => {
        let h = v;
        for (let m = 0; m < p.length && h != null; ++m)
          h = h[p[m]];
        return h;
      }, l = (v, p) => p == null || v == null ? p : typeof v == "object" && "key" in v ? Object.hasOwn(p, v.key) ? p[v.key] : s(p, v.path) : typeof v == "function" ? v(p) : Array.isArray(v) ? s(p, v) : typeof p == "object" ? p[v] : p, f = o.map((v) => (Array.isArray(v) && v.length === 1 && (v = v[0]), v == null || typeof v == "function" || Array.isArray(v) || r.isKey(v) ? v : { key: v, path: n.toPath(v) }));
      return a.map((v) => ({
        original: v,
        criteria: f.map((p) => l(p, v))
      })).slice().sort((v, p) => {
        for (let h = 0; h < f.length; h++) {
          const m = t.compareValues(v.criteria[h], p.criteria[h], u[h]);
          if (m !== 0)
            return m;
        }
        return 0;
      }).map((v) => v.original);
    }
    e.orderBy = i;
  })(xo)), xo;
}
var Eo = {}, df;
function vw() {
  return df || (df = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    function t(r, n = 1) {
      const i = [], a = Math.floor(n), o = (u, c) => {
        for (let s = 0; s < u.length; s++) {
          const l = u[s];
          Array.isArray(l) && c < a ? o(l, c + 1) : i.push(l);
        }
      };
      return o(r, 0), i;
    }
    e.flatten = t;
  })(Eo)), Eo;
}
var So = {}, vf;
function Jh() {
  return vf || (vf = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ Gh(), r = /* @__PURE__ */ yc(), n = /* @__PURE__ */ qh(), i = /* @__PURE__ */ Uh();
    function a(o, u, c) {
      return n.isObject(c) && (typeof u == "number" && r.isArrayLike(c) && t.isIndex(u) && u < c.length || typeof u == "string" && u in c) ? i.eq(c[u], o) : !1;
    }
    e.isIterateeCall = a;
  })(So)), So;
}
var hf;
function hw() {
  return hf || (hf = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ dw(), r = /* @__PURE__ */ vw(), n = /* @__PURE__ */ Jh();
    function i(a, ...o) {
      const u = o.length;
      return u > 1 && n.isIterateeCall(a, o[0], o[1]) ? o = [] : u > 2 && n.isIterateeCall(o[0], o[1], o[2]) && (o = [o[0]]), t.orderBy(a, r.flatten(o), ["asc"]);
    }
    e.sortBy = i;
  })(wo)), wo;
}
var _o, pf;
function pw() {
  return pf || (pf = 1, _o = hw().sortBy), _o;
}
var mw = /* @__PURE__ */ pw();
const na = /* @__PURE__ */ Gt(mw);
var ep = (e) => e.legend.settings, yw = (e) => e.legend.size, gw = (e) => e.legend.payload, bw = E([gw, ep], (e, t) => {
  var {
    itemSorter: r
  } = t, n = e.flat(1);
  return r ? na(n, r) : n;
});
function ww() {
  return I(bw);
}
var Gn = 1;
function tp() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [], [t, r] = Ke({
    height: 0,
    left: 0,
    top: 0,
    width: 0
  }), n = se(
    (i) => {
      if (i != null) {
        var a = i.getBoundingClientRect(), o = {
          height: a.height,
          left: a.left,
          top: a.top,
          width: a.width
        };
        (Math.abs(o.height - t.height) > Gn || Math.abs(o.left - t.left) > Gn || Math.abs(o.top - t.top) > Gn || Math.abs(o.width - t.width) > Gn) && r({
          height: o.height,
          left: o.left,
          top: o.top,
          width: o.width
        });
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t.width, t.height, t.top, t.left, ...e]
  );
  return [t, n];
}
function _e(e) {
  return `Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
var xw = typeof Symbol == "function" && Symbol.observable || "@@observable", mf = xw, To = () => Math.random().toString(36).substring(7).split("").join("."), Ow = {
  INIT: `@@redux/INIT${/* @__PURE__ */ To()}`,
  REPLACE: `@@redux/REPLACE${/* @__PURE__ */ To()}`,
  PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${To()}`
}, fr = Ow;
function Sn(e) {
  if (typeof e != "object" || e === null)
    return !1;
  let t = e;
  for (; Object.getPrototypeOf(t) !== null; )
    t = Object.getPrototypeOf(t);
  return Object.getPrototypeOf(e) === t || Object.getPrototypeOf(e) === null;
}
function Pw(e) {
  if (e === void 0)
    return "undefined";
  if (e === null)
    return "null";
  const t = typeof e;
  switch (t) {
    case "boolean":
    case "string":
    case "number":
    case "symbol":
    case "function":
      return t;
  }
  if (Array.isArray(e))
    return "array";
  if (Sw(e))
    return "date";
  if (Ew(e))
    return "error";
  const r = Aw(e);
  switch (r) {
    case "Symbol":
    case "Promise":
    case "WeakMap":
    case "WeakSet":
    case "Map":
    case "Set":
      return r;
  }
  return Object.prototype.toString.call(e).slice(8, -1).toLowerCase().replace(/\s/g, "");
}
function Aw(e) {
  return typeof e.constructor == "function" ? e.constructor.name : null;
}
function Ew(e) {
  return e instanceof Error || typeof e.message == "string" && e.constructor && typeof e.constructor.stackTraceLimit == "number";
}
function Sw(e) {
  return e instanceof Date ? !0 : typeof e.toDateString == "function" && typeof e.getDate == "function" && typeof e.setDate == "function";
}
function Bt(e) {
  let t = typeof e;
  return process.env.NODE_ENV !== "production" && (t = Pw(e)), t;
}
function rp(e, t, r) {
  if (typeof e != "function")
    throw new Error(process.env.NODE_ENV === "production" ? _e(2) : `Expected the root reducer to be a function. Instead, received: '${Bt(e)}'`);
  if (typeof t == "function" && typeof r == "function" || typeof r == "function" && typeof arguments[3] == "function")
    throw new Error(process.env.NODE_ENV === "production" ? _e(0) : "It looks like you are passing several store enhancers to createStore(). This is not supported. Instead, compose them together to a single function. See https://redux.js.org/tutorials/fundamentals/part-4-store#creating-a-store-with-enhancers for an example.");
  if (typeof t == "function" && typeof r > "u" && (r = t, t = void 0), typeof r < "u") {
    if (typeof r != "function")
      throw new Error(process.env.NODE_ENV === "production" ? _e(1) : `Expected the enhancer to be a function. Instead, received: '${Bt(r)}'`);
    return r(rp)(e, t);
  }
  let n = e, i = t, a = /* @__PURE__ */ new Map(), o = a, u = 0, c = !1;
  function s() {
    o === a && (o = /* @__PURE__ */ new Map(), a.forEach((m, y) => {
      o.set(y, m);
    }));
  }
  function l() {
    if (c)
      throw new Error(process.env.NODE_ENV === "production" ? _e(3) : "You may not call store.getState() while the reducer is executing. The reducer has already received the state as an argument. Pass it down from the top reducer instead of reading it from the store.");
    return i;
  }
  function f(m) {
    if (typeof m != "function")
      throw new Error(process.env.NODE_ENV === "production" ? _e(4) : `Expected the listener to be a function. Instead, received: '${Bt(m)}'`);
    if (c)
      throw new Error(process.env.NODE_ENV === "production" ? _e(5) : "You may not call store.subscribe() while the reducer is executing. If you would like to be notified after the store has been updated, subscribe from a component and invoke store.getState() in the callback to access the latest state. See https://redux.js.org/api/store#subscribelistener for more details.");
    let y = !0;
    s();
    const w = u++;
    return o.set(w, m), function() {
      if (y) {
        if (c)
          throw new Error(process.env.NODE_ENV === "production" ? _e(6) : "You may not unsubscribe from a store listener while the reducer is executing. See https://redux.js.org/api/store#subscribelistener for more details.");
        y = !1, s(), o.delete(w), a = null;
      }
    };
  }
  function d(m) {
    if (!Sn(m))
      throw new Error(process.env.NODE_ENV === "production" ? _e(7) : `Actions must be plain objects. Instead, the actual type was: '${Bt(m)}'. You may need to add middleware to your store setup to handle dispatching other values, such as 'redux-thunk' to handle dispatching functions. See https://redux.js.org/tutorials/fundamentals/part-4-store#middleware and https://redux.js.org/tutorials/fundamentals/part-6-async-logic#using-the-redux-thunk-middleware for examples.`);
    if (typeof m.type > "u")
      throw new Error(process.env.NODE_ENV === "production" ? _e(8) : 'Actions may not have an undefined "type" property. You may have misspelled an action type string constant.');
    if (typeof m.type != "string")
      throw new Error(process.env.NODE_ENV === "production" ? _e(17) : `Action "type" property must be a string. Instead, the actual type was: '${Bt(m.type)}'. Value was: '${m.type}' (stringified)`);
    if (c)
      throw new Error(process.env.NODE_ENV === "production" ? _e(9) : "Reducers may not dispatch actions.");
    try {
      c = !0, i = n(i, m);
    } finally {
      c = !1;
    }
    return (a = o).forEach((w) => {
      w();
    }), m;
  }
  function v(m) {
    if (typeof m != "function")
      throw new Error(process.env.NODE_ENV === "production" ? _e(10) : `Expected the nextReducer to be a function. Instead, received: '${Bt(m)}`);
    n = m, d({
      type: fr.REPLACE
    });
  }
  function p() {
    const m = f;
    return {
      /**
       * The minimal observable subscription method.
       * @param observer Any object that can be used as an observer.
       * The observer object should have a `next` method.
       * @returns An object with an `unsubscribe` method that can
       * be used to unsubscribe the observable from the store, and prevent further
       * emission of values from the observable.
       */
      subscribe(y) {
        if (typeof y != "object" || y === null)
          throw new Error(process.env.NODE_ENV === "production" ? _e(11) : `Expected the observer to be an object. Instead, received: '${Bt(y)}'`);
        function w() {
          const P = y;
          P.next && P.next(l());
        }
        return w(), {
          unsubscribe: m(w)
        };
      },
      [mf]() {
        return this;
      }
    };
  }
  return d({
    type: fr.INIT
  }), {
    dispatch: d,
    subscribe: f,
    getState: l,
    replaceReducer: v,
    [mf]: p
  };
}
function yf(e) {
  typeof console < "u" && typeof console.error == "function" && console.error(e);
  try {
    throw new Error(e);
  } catch {
  }
}
function _w(e, t, r, n) {
  const i = Object.keys(t), a = r && r.type === fr.INIT ? "preloadedState argument passed to createStore" : "previous state received by the reducer";
  if (i.length === 0)
    return "Store does not have a valid reducer. Make sure the argument passed to combineReducers is an object whose values are reducers.";
  if (!Sn(e))
    return `The ${a} has unexpected type of "${Bt(e)}". Expected argument to be an object with the following keys: "${i.join('", "')}"`;
  const o = Object.keys(e).filter((u) => !t.hasOwnProperty(u) && !n[u]);
  if (o.forEach((u) => {
    n[u] = !0;
  }), !(r && r.type === fr.REPLACE) && o.length > 0)
    return `Unexpected ${o.length > 1 ? "keys" : "key"} "${o.join('", "')}" found in ${a}. Expected to find one of the known reducer keys instead: "${i.join('", "')}". Unexpected keys will be ignored.`;
}
function Tw(e) {
  Object.keys(e).forEach((t) => {
    const r = e[t];
    if (typeof r(void 0, {
      type: fr.INIT
    }) > "u")
      throw new Error(process.env.NODE_ENV === "production" ? _e(12) : `The slice reducer for key "${t}" returned undefined during initialization. If the state passed to the reducer is undefined, you must explicitly return the initial state. The initial state may not be undefined. If you don't want to set a value for this reducer, you can use null instead of undefined.`);
    if (typeof r(void 0, {
      type: fr.PROBE_UNKNOWN_ACTION()
    }) > "u")
      throw new Error(process.env.NODE_ENV === "production" ? _e(13) : `The slice reducer for key "${t}" returned undefined when probed with a random type. Don't try to handle '${fr.INIT}' or other actions in "redux/*" namespace. They are considered private. Instead, you must return the current state for any unknown actions, unless it is undefined, in which case you must return the initial state, regardless of the action type. The initial state may not be undefined, but can be null.`);
  });
}
function np(e) {
  const t = Object.keys(e), r = {};
  for (let o = 0; o < t.length; o++) {
    const u = t[o];
    process.env.NODE_ENV !== "production" && typeof e[u] > "u" && yf(`No reducer provided for key "${u}"`), typeof e[u] == "function" && (r[u] = e[u]);
  }
  const n = Object.keys(r);
  let i;
  process.env.NODE_ENV !== "production" && (i = {});
  let a;
  try {
    Tw(r);
  } catch (o) {
    a = o;
  }
  return function(u = {}, c) {
    if (a)
      throw a;
    if (process.env.NODE_ENV !== "production") {
      const f = _w(u, r, c, i);
      f && yf(f);
    }
    let s = !1;
    const l = {};
    for (let f = 0; f < n.length; f++) {
      const d = n[f], v = r[d], p = u[d], h = v(p, c);
      if (typeof h > "u") {
        const m = c && c.type;
        throw new Error(process.env.NODE_ENV === "production" ? _e(14) : `When called with an action of type ${m ? `"${String(m)}"` : "(unknown type)"}, the slice reducer for key "${d}" returned undefined. To ignore an action, you must explicitly return the previous state. If you want this reducer to hold no value, you can return null instead of undefined.`);
      }
      l[d] = h, s = s || h !== p;
    }
    return s = s || n.length !== Object.keys(u).length, s ? l : u;
  };
}
function wi(...e) {
  return e.length === 0 ? (t) => t : e.length === 1 ? e[0] : e.reduce((t, r) => (...n) => t(r(...n)));
}
function jw(...e) {
  return (t) => (r, n) => {
    const i = t(r, n);
    let a = () => {
      throw new Error(process.env.NODE_ENV === "production" ? _e(15) : "Dispatching while constructing your middleware is not allowed. Other middleware would not be applied to this dispatch.");
    };
    const o = {
      getState: i.getState,
      dispatch: (c, ...s) => a(c, ...s)
    }, u = e.map((c) => c(o));
    return a = wi(...u)(i.dispatch), {
      ...i,
      dispatch: a
    };
  };
}
function wc(e) {
  return Sn(e) && "type" in e && typeof e.type == "string";
}
var ip = Symbol.for("immer-nothing"), gf = Symbol.for("immer-draftable"), Xe = Symbol.for("immer-state"), Cw = process.env.NODE_ENV !== "production" ? [
  // All error codes, starting by 0:
  function(e) {
    return `The plugin for '${e}' has not been loaded into Immer. To enable the plugin, import and call \`enable${e}()\` when initializing your application.`;
  },
  function(e) {
    return `produce can only be called on things that are draftable: plain objects, arrays, Map, Set or classes that are marked with '[immerable]: true'. Got '${e}'`;
  },
  "This object has been frozen and should not be mutated",
  function(e) {
    return "Cannot use a proxy that has been revoked. Did you pass an object from inside an immer function to an async process? " + e;
  },
  "An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.",
  "Immer forbids circular references",
  "The first or second argument to `produce` must be a function",
  "The third argument to `produce` must be a function or undefined",
  "First argument to `createDraft` must be a plain object, an array, or an immerable object",
  "First argument to `finishDraft` must be a draft returned by `createDraft`",
  function(e) {
    return `'current' expects a draft, got: ${e}`;
  },
  "Object.defineProperty() cannot be used on an Immer draft",
  "Object.setPrototypeOf() cannot be used on an Immer draft",
  "Immer only supports deleting array indices",
  "Immer only supports setting array indices and the 'length' property",
  function(e) {
    return `'original' expects a draft, got: ${e}`;
  }
  // Note: if more errors are added, the errorOffset in Patches.ts should be increased
  // See Patches.ts for additional errors
] : [];
function Le(e, ...t) {
  if (process.env.NODE_ENV !== "production") {
    const r = Cw[e], n = typeof r == "function" ? r.apply(null, t) : r;
    throw new Error(`[Immer] ${n}`);
  }
  throw new Error(
    `[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`
  );
}
var Ir = Object.getPrototypeOf;
function yr(e) {
  return !!e && !!e[Xe];
}
function Tt(e) {
  return e ? ap(e) || Array.isArray(e) || !!e[gf] || !!e.constructor?.[gf] || _n(e) || aa(e) : !1;
}
var Dw = Object.prototype.constructor.toString();
function ap(e) {
  if (!e || typeof e != "object")
    return !1;
  const t = Ir(e);
  if (t === null)
    return !0;
  const r = Object.hasOwnProperty.call(t, "constructor") && t.constructor;
  return r === Object ? !0 : typeof r == "function" && Function.toString.call(r) === Dw;
}
function xi(e, t) {
  ia(e) === 0 ? Reflect.ownKeys(e).forEach((r) => {
    t(r, e[r], e);
  }) : e.forEach((r, n) => t(n, r, e));
}
function ia(e) {
  const t = e[Xe];
  return t ? t.type_ : Array.isArray(e) ? 1 : _n(e) ? 2 : aa(e) ? 3 : 0;
}
function yu(e, t) {
  return ia(e) === 2 ? e.has(t) : Object.prototype.hasOwnProperty.call(e, t);
}
function op(e, t, r) {
  const n = ia(e);
  n === 2 ? e.set(t, r) : n === 3 ? e.add(r) : e[t] = r;
}
function Mw(e, t) {
  return e === t ? e !== 0 || 1 / e === 1 / t : e !== e && t !== t;
}
function _n(e) {
  return e instanceof Map;
}
function aa(e) {
  return e instanceof Set;
}
function ar(e) {
  return e.copy_ || e.base_;
}
function gu(e, t) {
  if (_n(e))
    return new Map(e);
  if (aa(e))
    return new Set(e);
  if (Array.isArray(e))
    return Array.prototype.slice.call(e);
  const r = ap(e);
  if (t === !0 || t === "class_only" && !r) {
    const n = Object.getOwnPropertyDescriptors(e);
    delete n[Xe];
    let i = Reflect.ownKeys(n);
    for (let a = 0; a < i.length; a++) {
      const o = i[a], u = n[o];
      u.writable === !1 && (u.writable = !0, u.configurable = !0), (u.get || u.set) && (n[o] = {
        configurable: !0,
        writable: !0,
        // could live with !!desc.set as well here...
        enumerable: u.enumerable,
        value: e[o]
      });
    }
    return Object.create(Ir(e), n);
  } else {
    const n = Ir(e);
    if (n !== null && r)
      return { ...e };
    const i = Object.create(n);
    return Object.assign(i, e);
  }
}
function xc(e, t = !1) {
  return oa(e) || yr(e) || !Tt(e) || (ia(e) > 1 && Object.defineProperties(e, {
    set: { value: Xn },
    add: { value: Xn },
    clear: { value: Xn },
    delete: { value: Xn }
  }), Object.freeze(e), t && Object.values(e).forEach((r) => xc(r, !0))), e;
}
function Xn() {
  Le(2);
}
function oa(e) {
  return Object.isFrozen(e);
}
var kw = {};
function gr(e) {
  const t = kw[e];
  return t || Le(0, e), t;
}
var hn;
function up() {
  return hn;
}
function Iw(e, t) {
  return {
    drafts_: [],
    parent_: e,
    immer_: t,
    // Whenever the modified draft contains a draft from another scope, we
    // need to prevent auto-freezing so the unowned draft can be finalized.
    canAutoFreeze_: !0,
    unfinalizedDrafts_: 0
  };
}
function bf(e, t) {
  t && (gr("Patches"), e.patches_ = [], e.inversePatches_ = [], e.patchListener_ = t);
}
function bu(e) {
  wu(e), e.drafts_.forEach(Nw), e.drafts_ = null;
}
function wu(e) {
  e === hn && (hn = e.parent_);
}
function wf(e) {
  return hn = Iw(hn, e);
}
function Nw(e) {
  const t = e[Xe];
  t.type_ === 0 || t.type_ === 1 ? t.revoke_() : t.revoked_ = !0;
}
function xf(e, t) {
  t.unfinalizedDrafts_ = t.drafts_.length;
  const r = t.drafts_[0];
  return e !== void 0 && e !== r ? (r[Xe].modified_ && (bu(t), Le(4)), Tt(e) && (e = Oi(t, e), t.parent_ || Pi(t, e)), t.patches_ && gr("Patches").generateReplacementPatches_(
    r[Xe].base_,
    e,
    t.patches_,
    t.inversePatches_
  )) : e = Oi(t, r, []), bu(t), t.patches_ && t.patchListener_(t.patches_, t.inversePatches_), e !== ip ? e : void 0;
}
function Oi(e, t, r) {
  if (oa(t))
    return t;
  const n = t[Xe];
  if (!n)
    return xi(
      t,
      (i, a) => Of(e, n, t, i, a, r)
    ), t;
  if (n.scope_ !== e)
    return t;
  if (!n.modified_)
    return Pi(e, n.base_, !0), n.base_;
  if (!n.finalized_) {
    n.finalized_ = !0, n.scope_.unfinalizedDrafts_--;
    const i = n.copy_;
    let a = i, o = !1;
    n.type_ === 3 && (a = new Set(i), i.clear(), o = !0), xi(
      a,
      (u, c) => Of(e, n, i, u, c, r, o)
    ), Pi(e, i, !1), r && e.patches_ && gr("Patches").generatePatches_(
      n,
      r,
      e.patches_,
      e.inversePatches_
    );
  }
  return n.copy_;
}
function Of(e, t, r, n, i, a, o) {
  if (process.env.NODE_ENV !== "production" && i === r && Le(5), yr(i)) {
    const u = a && t && t.type_ !== 3 && // Set objects are atomic since they have no keys.
    !yu(t.assigned_, n) ? a.concat(n) : void 0, c = Oi(e, i, u);
    if (op(r, n, c), yr(c))
      e.canAutoFreeze_ = !1;
    else
      return;
  } else o && r.add(i);
  if (Tt(i) && !oa(i)) {
    if (!e.immer_.autoFreeze_ && e.unfinalizedDrafts_ < 1)
      return;
    Oi(e, i), (!t || !t.scope_.parent_) && typeof n != "symbol" && (_n(r) ? r.has(n) : Object.prototype.propertyIsEnumerable.call(r, n)) && Pi(e, i);
  }
}
function Pi(e, t, r = !1) {
  !e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_ && xc(t, r);
}
function $w(e, t) {
  const r = Array.isArray(e), n = {
    type_: r ? 1 : 0,
    // Track which produce call this is associated with.
    scope_: t ? t.scope_ : up(),
    // True for both shallow and deep changes.
    modified_: !1,
    // Used during finalization.
    finalized_: !1,
    // Track which properties have been assigned (true) or deleted (false).
    assigned_: {},
    // The parent draft state.
    parent_: t,
    // The base state.
    base_: e,
    // The base proxy.
    draft_: null,
    // set below
    // The base copy with any updated values.
    copy_: null,
    // Called by the `produce` function.
    revoke_: null,
    isManual_: !1
  };
  let i = n, a = Oc;
  r && (i = [n], a = pn);
  const { revoke: o, proxy: u } = Proxy.revocable(i, a);
  return n.draft_ = u, n.revoke_ = o, u;
}
var Oc = {
  get(e, t) {
    if (t === Xe)
      return e;
    const r = ar(e);
    if (!yu(r, t))
      return Rw(e, r, t);
    const n = r[t];
    return e.finalized_ || !Tt(n) ? n : n === jo(e.base_, t) ? (Co(e), e.copy_[t] = Ou(n, e)) : n;
  },
  has(e, t) {
    return t in ar(e);
  },
  ownKeys(e) {
    return Reflect.ownKeys(ar(e));
  },
  set(e, t, r) {
    const n = cp(ar(e), t);
    if (n?.set)
      return n.set.call(e.draft_, r), !0;
    if (!e.modified_) {
      const i = jo(ar(e), t), a = i?.[Xe];
      if (a && a.base_ === r)
        return e.copy_[t] = r, e.assigned_[t] = !1, !0;
      if (Mw(r, i) && (r !== void 0 || yu(e.base_, t)))
        return !0;
      Co(e), xu(e);
    }
    return e.copy_[t] === r && // special case: handle new props with value 'undefined'
    (r !== void 0 || t in e.copy_) || // special case: NaN
    Number.isNaN(r) && Number.isNaN(e.copy_[t]) || (e.copy_[t] = r, e.assigned_[t] = !0), !0;
  },
  deleteProperty(e, t) {
    return jo(e.base_, t) !== void 0 || t in e.base_ ? (e.assigned_[t] = !1, Co(e), xu(e)) : delete e.assigned_[t], e.copy_ && delete e.copy_[t], !0;
  },
  // Note: We never coerce `desc.value` into an Immer draft, because we can't make
  // the same guarantee in ES5 mode.
  getOwnPropertyDescriptor(e, t) {
    const r = ar(e), n = Reflect.getOwnPropertyDescriptor(r, t);
    return n && {
      writable: !0,
      configurable: e.type_ !== 1 || t !== "length",
      enumerable: n.enumerable,
      value: r[t]
    };
  },
  defineProperty() {
    Le(11);
  },
  getPrototypeOf(e) {
    return Ir(e.base_);
  },
  setPrototypeOf() {
    Le(12);
  }
}, pn = {};
xi(Oc, (e, t) => {
  pn[e] = function() {
    return arguments[0] = arguments[0][0], t.apply(this, arguments);
  };
});
pn.deleteProperty = function(e, t) {
  return process.env.NODE_ENV !== "production" && isNaN(parseInt(t)) && Le(13), pn.set.call(this, e, t, void 0);
};
pn.set = function(e, t, r) {
  return process.env.NODE_ENV !== "production" && t !== "length" && isNaN(parseInt(t)) && Le(14), Oc.set.call(this, e[0], t, r, e[0]);
};
function jo(e, t) {
  const r = e[Xe];
  return (r ? ar(r) : e)[t];
}
function Rw(e, t, r) {
  const n = cp(t, r);
  return n ? "value" in n ? n.value : (
    // This is a very special case, if the prop is a getter defined by the
    // prototype, we should invoke it with the draft as context!
    n.get?.call(e.draft_)
  ) : void 0;
}
function cp(e, t) {
  if (!(t in e))
    return;
  let r = Ir(e);
  for (; r; ) {
    const n = Object.getOwnPropertyDescriptor(r, t);
    if (n)
      return n;
    r = Ir(r);
  }
}
function xu(e) {
  e.modified_ || (e.modified_ = !0, e.parent_ && xu(e.parent_));
}
function Co(e) {
  e.copy_ || (e.copy_ = gu(
    e.base_,
    e.scope_.immer_.useStrictShallowCopy_
  ));
}
var Lw = class {
  constructor(e) {
    this.autoFreeze_ = !0, this.useStrictShallowCopy_ = !1, this.produce = (t, r, n) => {
      if (typeof t == "function" && typeof r != "function") {
        const a = r;
        r = t;
        const o = this;
        return function(c = a, ...s) {
          return o.produce(c, (l) => r.call(this, l, ...s));
        };
      }
      typeof r != "function" && Le(6), n !== void 0 && typeof n != "function" && Le(7);
      let i;
      if (Tt(t)) {
        const a = wf(this), o = Ou(t, void 0);
        let u = !0;
        try {
          i = r(o), u = !1;
        } finally {
          u ? bu(a) : wu(a);
        }
        return bf(a, n), xf(i, a);
      } else if (!t || typeof t != "object") {
        if (i = r(t), i === void 0 && (i = t), i === ip && (i = void 0), this.autoFreeze_ && xc(i, !0), n) {
          const a = [], o = [];
          gr("Patches").generateReplacementPatches_(t, i, a, o), n(a, o);
        }
        return i;
      } else
        Le(1, t);
    }, this.produceWithPatches = (t, r) => {
      if (typeof t == "function")
        return (o, ...u) => this.produceWithPatches(o, (c) => t(c, ...u));
      let n, i;
      return [this.produce(t, r, (o, u) => {
        n = o, i = u;
      }), n, i];
    }, typeof e?.autoFreeze == "boolean" && this.setAutoFreeze(e.autoFreeze), typeof e?.useStrictShallowCopy == "boolean" && this.setUseStrictShallowCopy(e.useStrictShallowCopy);
  }
  createDraft(e) {
    Tt(e) || Le(8), yr(e) && (e = St(e));
    const t = wf(this), r = Ou(e, void 0);
    return r[Xe].isManual_ = !0, wu(t), r;
  }
  finishDraft(e, t) {
    const r = e && e[Xe];
    (!r || !r.isManual_) && Le(9);
    const { scope_: n } = r;
    return bf(n, t), xf(void 0, n);
  }
  /**
   * Pass true to automatically freeze all copies created by Immer.
   *
   * By default, auto-freezing is enabled.
   */
  setAutoFreeze(e) {
    this.autoFreeze_ = e;
  }
  /**
   * Pass true to enable strict shallow copy.
   *
   * By default, immer does not copy the object descriptors such as getter, setter and non-enumrable properties.
   */
  setUseStrictShallowCopy(e) {
    this.useStrictShallowCopy_ = e;
  }
  applyPatches(e, t) {
    let r;
    for (r = t.length - 1; r >= 0; r--) {
      const i = t[r];
      if (i.path.length === 0 && i.op === "replace") {
        e = i.value;
        break;
      }
    }
    r > -1 && (t = t.slice(r + 1));
    const n = gr("Patches").applyPatches_;
    return yr(e) ? n(e, t) : this.produce(
      e,
      (i) => n(i, t)
    );
  }
};
function Ou(e, t) {
  const r = _n(e) ? gr("MapSet").proxyMap_(e, t) : aa(e) ? gr("MapSet").proxySet_(e, t) : $w(e, t);
  return (t ? t.scope_ : up()).drafts_.push(r), r;
}
function St(e) {
  return yr(e) || Le(10, e), lp(e);
}
function lp(e) {
  if (!Tt(e) || oa(e))
    return e;
  const t = e[Xe];
  let r;
  if (t) {
    if (!t.modified_)
      return t.base_;
    t.finalized_ = !0, r = gu(e, t.scope_.immer_.useStrictShallowCopy_);
  } else
    r = gu(e, !0);
  return xi(r, (n, i) => {
    op(r, n, lp(i));
  }), t && (t.finalized_ = !1), r;
}
var Bw = new Lw(), sp = Bw.produce;
function fp(e) {
  return ({ dispatch: r, getState: n }) => (i) => (a) => typeof a == "function" ? a(r, n, e) : i(a);
}
var Kw = fp(), zw = fp, Fw = typeof window < "u" && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ : function() {
  if (arguments.length !== 0)
    return typeof arguments[0] == "object" ? wi : wi.apply(null, arguments);
}, qw = (e) => e && typeof e.match == "function";
function ut(e, t) {
  function r(...n) {
    if (t) {
      let i = t(...n);
      if (!i)
        throw new Error(process.env.NODE_ENV === "production" ? H(0) : "prepareAction did not return an object");
      return {
        type: e,
        payload: i.payload,
        ..."meta" in i && {
          meta: i.meta
        },
        ..."error" in i && {
          error: i.error
        }
      };
    }
    return {
      type: e,
      payload: n[0]
    };
  }
  return r.toString = () => `${e}`, r.type = e, r.match = (n) => wc(n) && n.type === e, r;
}
function Ww(e) {
  return typeof e == "function" && "type" in e && // hasMatchFunction only wants Matchers but I don't see the point in rewriting it
  qw(e);
}
function Uw(e) {
  const t = e ? `${e}`.split("/") : [], r = t[t.length - 1] || "actionCreator";
  return `Detected an action creator with type "${e || "unknown"}" being dispatched. 
Make sure you're calling the action creator before dispatching, i.e. \`dispatch(${r}())\` instead of \`dispatch(${r})\`. This is necessary even if the action has no payload.`;
}
function Vw(e = {}) {
  if (process.env.NODE_ENV === "production")
    return () => (r) => (n) => r(n);
  const {
    isActionCreator: t = Ww
  } = e;
  return () => (r) => (n) => (t(n) && console.warn(Uw(n.type)), r(n));
}
function dp(e, t) {
  let r = 0;
  return {
    measureTime(n) {
      const i = Date.now();
      try {
        return n();
      } finally {
        const a = Date.now();
        r += a - i;
      }
    },
    warnIfExceeded() {
      r > e && console.warn(`${t} took ${r}ms, which is more than the warning threshold of ${e}ms. 
If your state or actions are very large, you may want to disable the middleware as it might cause too much of a slowdown in development mode. See https://redux-toolkit.js.org/api/getDefaultMiddleware for instructions.
It is disabled in production builds, so you don't need to worry about that.`);
    }
  };
}
var vp = class ln extends Array {
  constructor(...t) {
    super(...t), Object.setPrototypeOf(this, ln.prototype);
  }
  static get [Symbol.species]() {
    return ln;
  }
  concat(...t) {
    return super.concat.apply(this, t);
  }
  prepend(...t) {
    return t.length === 1 && Array.isArray(t[0]) ? new ln(...t[0].concat(this)) : new ln(...t.concat(this));
  }
};
function Pf(e) {
  return Tt(e) ? sp(e, () => {
  }) : e;
}
function Zn(e, t, r) {
  return e.has(t) ? e.get(t) : e.set(t, r(t)).get(t);
}
function Yw(e) {
  return typeof e != "object" || e == null || Object.isFrozen(e);
}
function Hw(e, t, r) {
  const n = hp(e, t, r);
  return {
    detectMutations() {
      return pp(e, t, n, r);
    }
  };
}
function hp(e, t = [], r, n = "", i = /* @__PURE__ */ new Set()) {
  const a = {
    value: r
  };
  if (!e(r) && !i.has(r)) {
    i.add(r), a.children = {};
    for (const o in r) {
      const u = n ? n + "." + o : o;
      t.length && t.indexOf(u) !== -1 || (a.children[o] = hp(e, t, r[o], u));
    }
  }
  return a;
}
function pp(e, t = [], r, n, i = !1, a = "") {
  const o = r ? r.value : void 0, u = o === n;
  if (i && !u && !Number.isNaN(n))
    return {
      wasMutated: !0,
      path: a
    };
  if (e(o) || e(n))
    return {
      wasMutated: !1
    };
  const c = {};
  for (let l in r.children)
    c[l] = !0;
  for (let l in n)
    c[l] = !0;
  const s = t.length > 0;
  for (let l in c) {
    const f = a ? a + "." + l : l;
    if (s && t.some((p) => p instanceof RegExp ? p.test(f) : f === p))
      continue;
    const d = pp(e, t, r.children[l], n[l], u, f);
    if (d.wasMutated)
      return d;
  }
  return {
    wasMutated: !1
  };
}
function Gw(e = {}) {
  if (process.env.NODE_ENV === "production")
    return () => (t) => (r) => t(r);
  {
    let t = function(u, c, s, l) {
      return JSON.stringify(u, r(c, l), s);
    }, r = function(u, c) {
      let s = [], l = [];
      return c || (c = function(f, d) {
        return s[0] === d ? "[Circular ~]" : "[Circular ~." + l.slice(0, s.indexOf(d)).join(".") + "]";
      }), function(f, d) {
        if (s.length > 0) {
          var v = s.indexOf(this);
          ~v ? s.splice(v + 1) : s.push(this), ~v ? l.splice(v, 1 / 0, f) : l.push(f), ~s.indexOf(d) && (d = c.call(this, f, d));
        } else s.push(d);
        return u == null ? d : u.call(this, f, d);
      };
    }, {
      isImmutable: n = Yw,
      ignoredPaths: i,
      warnAfter: a = 32
    } = e;
    const o = Hw.bind(null, n, i);
    return ({
      getState: u
    }) => {
      let c = u(), s = o(c), l;
      return (f) => (d) => {
        const v = dp(a, "ImmutableStateInvariantMiddleware");
        v.measureTime(() => {
          if (c = u(), l = s.detectMutations(), s = o(c), l.wasMutated)
            throw new Error(process.env.NODE_ENV === "production" ? H(19) : `A state mutation was detected between dispatches, in the path '${l.path || ""}'.  This may cause incorrect behavior. (https://redux.js.org/style-guide/style-guide#do-not-mutate-state)`);
        });
        const p = f(d);
        return v.measureTime(() => {
          if (c = u(), l = s.detectMutations(), s = o(c), l.wasMutated)
            throw new Error(process.env.NODE_ENV === "production" ? H(20) : `A state mutation was detected inside a dispatch, in the path: ${l.path || ""}. Take a look at the reducer(s) handling the action ${t(d)}. (https://redux.js.org/style-guide/style-guide#do-not-mutate-state)`);
        }), v.warnIfExceeded(), p;
      };
    };
  }
}
function mp(e) {
  const t = typeof e;
  return e == null || t === "string" || t === "boolean" || t === "number" || Array.isArray(e) || Sn(e);
}
function Pu(e, t = "", r = mp, n, i = [], a) {
  let o;
  if (!r(e))
    return {
      keyPath: t || "<root>",
      value: e
    };
  if (typeof e != "object" || e === null || a?.has(e)) return !1;
  const u = n != null ? n(e) : Object.entries(e), c = i.length > 0;
  for (const [s, l] of u) {
    const f = t ? t + "." + s : s;
    if (!(c && i.some((v) => v instanceof RegExp ? v.test(f) : f === v))) {
      if (!r(l))
        return {
          keyPath: f,
          value: l
        };
      if (typeof l == "object" && (o = Pu(l, f, r, n, i, a), o))
        return o;
    }
  }
  return a && yp(e) && a.add(e), !1;
}
function yp(e) {
  if (!Object.isFrozen(e)) return !1;
  for (const t of Object.values(e))
    if (!(typeof t != "object" || t === null) && !yp(t))
      return !1;
  return !0;
}
function Xw(e = {}) {
  if (process.env.NODE_ENV === "production")
    return () => (t) => (r) => t(r);
  {
    const {
      isSerializable: t = mp,
      getEntries: r,
      ignoredActions: n = [],
      ignoredActionPaths: i = ["meta.arg", "meta.baseQueryMeta"],
      ignoredPaths: a = [],
      warnAfter: o = 32,
      ignoreState: u = !1,
      ignoreActions: c = !1,
      disableCache: s = !1
    } = e, l = !s && WeakSet ? /* @__PURE__ */ new WeakSet() : void 0;
    return (f) => (d) => (v) => {
      if (!wc(v))
        return d(v);
      const p = d(v), h = dp(o, "SerializableStateInvariantMiddleware");
      return !c && !(n.length && n.indexOf(v.type) !== -1) && h.measureTime(() => {
        const m = Pu(v, "", t, r, i, l);
        if (m) {
          const {
            keyPath: y,
            value: w
          } = m;
          console.error(`A non-serializable value was detected in an action, in the path: \`${y}\`. Value:`, w, `
Take a look at the logic that dispatched this action: `, v, `
(See https://redux.js.org/faq/actions#why-should-type-be-a-string-or-at-least-serializable-why-should-my-action-types-be-constants)`, `
(To allow non-serializable values see: https://redux-toolkit.js.org/usage/usage-guide#working-with-non-serializable-data)`);
        }
      }), u || (h.measureTime(() => {
        const m = f.getState(), y = Pu(m, "", t, r, a, l);
        if (y) {
          const {
            keyPath: w,
            value: b
          } = y;
          console.error(`A non-serializable value was detected in the state, in the path: \`${w}\`. Value:`, b, `
Take a look at the reducer(s) handling this action type: ${v.type}.
(See https://redux.js.org/faq/organizing-state#can-i-put-functions-promises-or-other-non-serializable-items-in-my-store-state)`);
        }
      }), h.warnIfExceeded()), p;
    };
  }
}
function Qn(e) {
  return typeof e == "boolean";
}
var Zw = () => function(t) {
  const {
    thunk: r = !0,
    immutableCheck: n = !0,
    serializableCheck: i = !0,
    actionCreatorCheck: a = !0
  } = t ?? {};
  let o = new vp();
  if (r && (Qn(r) ? o.push(Kw) : o.push(zw(r.extraArgument))), process.env.NODE_ENV !== "production") {
    if (n) {
      let u = {};
      Qn(n) || (u = n), o.unshift(Gw(u));
    }
    if (i) {
      let u = {};
      Qn(i) || (u = i), o.push(Xw(u));
    }
    if (a) {
      let u = {};
      Qn(a) || (u = a), o.unshift(Vw(u));
    }
  }
  return o;
}, Qw = "RTK_autoBatch", Af = (e) => (t) => {
  setTimeout(t, e);
}, Jw = (e = {
  type: "raf"
}) => (t) => (...r) => {
  const n = t(...r);
  let i = !0, a = !1, o = !1;
  const u = /* @__PURE__ */ new Set(), c = e.type === "tick" ? queueMicrotask : e.type === "raf" ? (
    // requestAnimationFrame won't exist in SSR environments. Fall back to a vague approximation just to keep from erroring.
    typeof window < "u" && window.requestAnimationFrame ? window.requestAnimationFrame : Af(10)
  ) : e.type === "callback" ? e.queueNotification : Af(e.timeout), s = () => {
    o = !1, a && (a = !1, u.forEach((l) => l()));
  };
  return Object.assign({}, n, {
    // Override the base `store.subscribe` method to keep original listeners
    // from running if we're delaying notifications
    subscribe(l) {
      const f = () => i && l(), d = n.subscribe(f);
      return u.add(l), () => {
        d(), u.delete(l);
      };
    },
    // Override the base `store.dispatch` method so that we can check actions
    // for the `shouldAutoBatch` flag and determine if batching is active
    dispatch(l) {
      try {
        return i = !l?.meta?.[Qw], a = !i, a && (o || (o = !0, c(s))), n.dispatch(l);
      } finally {
        i = !0;
      }
    }
  });
}, ex = (e) => function(r) {
  const {
    autoBatch: n = !0
  } = r ?? {};
  let i = new vp(e);
  return n && i.push(Jw(typeof n == "object" ? n : void 0)), i;
};
function tx(e) {
  const t = Zw(), {
    reducer: r = void 0,
    middleware: n,
    devTools: i = !0,
    duplicateMiddlewareCheck: a = !0,
    preloadedState: o = void 0,
    enhancers: u = void 0
  } = e || {};
  let c;
  if (typeof r == "function")
    c = r;
  else if (Sn(r))
    c = np(r);
  else
    throw new Error(process.env.NODE_ENV === "production" ? H(1) : "`reducer` is a required argument, and must be a function or an object of functions that can be passed to combineReducers");
  if (process.env.NODE_ENV !== "production" && n && typeof n != "function")
    throw new Error(process.env.NODE_ENV === "production" ? H(2) : "`middleware` field must be a callback");
  let s;
  if (typeof n == "function") {
    if (s = n(t), process.env.NODE_ENV !== "production" && !Array.isArray(s))
      throw new Error(process.env.NODE_ENV === "production" ? H(3) : "when using a middleware builder function, an array of middleware must be returned");
  } else
    s = t();
  if (process.env.NODE_ENV !== "production" && s.some((h) => typeof h != "function"))
    throw new Error(process.env.NODE_ENV === "production" ? H(4) : "each middleware provided to configureStore must be a function");
  if (process.env.NODE_ENV !== "production" && a) {
    let h = /* @__PURE__ */ new Set();
    s.forEach((m) => {
      if (h.has(m))
        throw new Error(process.env.NODE_ENV === "production" ? H(42) : "Duplicate middleware references found when creating the store. Ensure that each middleware is only included once.");
      h.add(m);
    });
  }
  let l = wi;
  i && (l = Fw({
    // Enable capture of stack traces for dispatched Redux actions
    trace: process.env.NODE_ENV !== "production",
    ...typeof i == "object" && i
  }));
  const f = jw(...s), d = ex(f);
  if (process.env.NODE_ENV !== "production" && u && typeof u != "function")
    throw new Error(process.env.NODE_ENV === "production" ? H(5) : "`enhancers` field must be a callback");
  let v = typeof u == "function" ? u(d) : d();
  if (process.env.NODE_ENV !== "production" && !Array.isArray(v))
    throw new Error(process.env.NODE_ENV === "production" ? H(6) : "`enhancers` callback must return an array");
  if (process.env.NODE_ENV !== "production" && v.some((h) => typeof h != "function"))
    throw new Error(process.env.NODE_ENV === "production" ? H(7) : "each enhancer provided to configureStore must be a function");
  process.env.NODE_ENV !== "production" && s.length && !v.includes(f) && console.error("middlewares were provided, but middleware enhancer was not included in final enhancers - make sure to call `getDefaultEnhancers`");
  const p = l(...v);
  return rp(c, o, p);
}
function gp(e) {
  const t = {}, r = [];
  let n;
  const i = {
    addCase(a, o) {
      if (process.env.NODE_ENV !== "production") {
        if (r.length > 0)
          throw new Error(process.env.NODE_ENV === "production" ? H(26) : "`builder.addCase` should only be called before calling `builder.addMatcher`");
        if (n)
          throw new Error(process.env.NODE_ENV === "production" ? H(27) : "`builder.addCase` should only be called before calling `builder.addDefaultCase`");
      }
      const u = typeof a == "string" ? a : a.type;
      if (!u)
        throw new Error(process.env.NODE_ENV === "production" ? H(28) : "`builder.addCase` cannot be called with an empty action type");
      if (u in t)
        throw new Error(process.env.NODE_ENV === "production" ? H(29) : `\`builder.addCase\` cannot be called with two reducers for the same action type '${u}'`);
      return t[u] = o, i;
    },
    addAsyncThunk(a, o) {
      if (process.env.NODE_ENV !== "production" && n)
        throw new Error(process.env.NODE_ENV === "production" ? H(43) : "`builder.addAsyncThunk` should only be called before calling `builder.addDefaultCase`");
      return o.pending && (t[a.pending.type] = o.pending), o.rejected && (t[a.rejected.type] = o.rejected), o.fulfilled && (t[a.fulfilled.type] = o.fulfilled), o.settled && r.push({
        matcher: a.settled,
        reducer: o.settled
      }), i;
    },
    addMatcher(a, o) {
      if (process.env.NODE_ENV !== "production" && n)
        throw new Error(process.env.NODE_ENV === "production" ? H(30) : "`builder.addMatcher` should only be called before calling `builder.addDefaultCase`");
      return r.push({
        matcher: a,
        reducer: o
      }), i;
    },
    addDefaultCase(a) {
      if (process.env.NODE_ENV !== "production" && n)
        throw new Error(process.env.NODE_ENV === "production" ? H(31) : "`builder.addDefaultCase` can only be called once");
      return n = a, i;
    }
  };
  return e(i), [t, r, n];
}
function rx(e) {
  return typeof e == "function";
}
function nx(e, t) {
  if (process.env.NODE_ENV !== "production" && typeof t == "object")
    throw new Error(process.env.NODE_ENV === "production" ? H(8) : "The object notation for `createReducer` has been removed. Please use the 'builder callback' notation instead: https://redux-toolkit.js.org/api/createReducer");
  let [r, n, i] = gp(t), a;
  if (rx(e))
    a = () => Pf(e());
  else {
    const u = Pf(e);
    a = () => u;
  }
  function o(u = a(), c) {
    let s = [r[c.type], ...n.filter(({
      matcher: l
    }) => l(c)).map(({
      reducer: l
    }) => l)];
    return s.filter((l) => !!l).length === 0 && (s = [i]), s.reduce((l, f) => {
      if (f)
        if (yr(l)) {
          const v = f(l, c);
          return v === void 0 ? l : v;
        } else {
          if (Tt(l))
            return sp(l, (d) => f(d, c));
          {
            const d = f(l, c);
            if (d === void 0) {
              if (l === null)
                return l;
              throw Error("A case reducer on a non-draftable value must not return undefined");
            }
            return d;
          }
        }
      return l;
    }, u);
  }
  return o.getInitialState = a, o;
}
var ix = "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW", ax = (e = 21) => {
  let t = "", r = e;
  for (; r--; )
    t += ix[Math.random() * 64 | 0];
  return t;
}, ox = /* @__PURE__ */ Symbol.for("rtk-slice-createasyncthunk");
function ux(e, t) {
  return `${e}/${t}`;
}
function cx({
  creators: e
} = {}) {
  const t = e?.asyncThunk?.[ox];
  return function(n) {
    const {
      name: i,
      reducerPath: a = i
    } = n;
    if (!i)
      throw new Error(process.env.NODE_ENV === "production" ? H(11) : "`name` is a required option for createSlice");
    typeof process < "u" && process.env.NODE_ENV === "development" && n.initialState === void 0 && console.error("You must provide an `initialState` value that is not `undefined`. You may have misspelled `initialState`");
    const o = (typeof n.reducers == "function" ? n.reducers(sx()) : n.reducers) || {}, u = Object.keys(o), c = {
      sliceCaseReducersByName: {},
      sliceCaseReducersByType: {},
      actionCreators: {},
      sliceMatchers: []
    }, s = {
      addCase(b, P) {
        const O = typeof b == "string" ? b : b.type;
        if (!O)
          throw new Error(process.env.NODE_ENV === "production" ? H(12) : "`context.addCase` cannot be called with an empty action type");
        if (O in c.sliceCaseReducersByType)
          throw new Error(process.env.NODE_ENV === "production" ? H(13) : "`context.addCase` cannot be called with two reducers for the same action type: " + O);
        return c.sliceCaseReducersByType[O] = P, s;
      },
      addMatcher(b, P) {
        return c.sliceMatchers.push({
          matcher: b,
          reducer: P
        }), s;
      },
      exposeAction(b, P) {
        return c.actionCreators[b] = P, s;
      },
      exposeCaseReducer(b, P) {
        return c.sliceCaseReducersByName[b] = P, s;
      }
    };
    u.forEach((b) => {
      const P = o[b], O = {
        reducerName: b,
        type: ux(i, b),
        createNotation: typeof n.reducers == "function"
      };
      dx(P) ? hx(O, P, s, t) : fx(O, P, s);
    });
    function l() {
      if (process.env.NODE_ENV !== "production" && typeof n.extraReducers == "object")
        throw new Error(process.env.NODE_ENV === "production" ? H(14) : "The object notation for `createSlice.extraReducers` has been removed. Please use the 'builder callback' notation instead: https://redux-toolkit.js.org/api/createSlice");
      const [b = {}, P = [], O = void 0] = typeof n.extraReducers == "function" ? gp(n.extraReducers) : [n.extraReducers], x = {
        ...b,
        ...c.sliceCaseReducersByType
      };
      return nx(n.initialState, (A) => {
        for (let S in x)
          A.addCase(S, x[S]);
        for (let S of c.sliceMatchers)
          A.addMatcher(S.matcher, S.reducer);
        for (let S of P)
          A.addMatcher(S.matcher, S.reducer);
        O && A.addDefaultCase(O);
      });
    }
    const f = (b) => b, d = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new WeakMap();
    let p;
    function h(b, P) {
      return p || (p = l()), p(b, P);
    }
    function m() {
      return p || (p = l()), p.getInitialState();
    }
    function y(b, P = !1) {
      function O(A) {
        let S = A[b];
        if (typeof S > "u") {
          if (P)
            S = Zn(v, O, m);
          else if (process.env.NODE_ENV !== "production")
            throw new Error(process.env.NODE_ENV === "production" ? H(15) : "selectSlice returned undefined for an uninjected slice reducer");
        }
        return S;
      }
      function x(A = f) {
        const S = Zn(d, P, () => /* @__PURE__ */ new WeakMap());
        return Zn(S, A, () => {
          const C = {};
          for (const [D, T] of Object.entries(n.selectors ?? {}))
            C[D] = lx(T, A, () => Zn(v, A, m), P);
          return C;
        });
      }
      return {
        reducerPath: b,
        getSelectors: x,
        get selectors() {
          return x(O);
        },
        selectSlice: O
      };
    }
    const w = {
      name: i,
      reducer: h,
      actions: c.actionCreators,
      caseReducers: c.sliceCaseReducersByName,
      getInitialState: m,
      ...y(a),
      injectInto(b, {
        reducerPath: P,
        ...O
      } = {}) {
        const x = P ?? a;
        return b.inject({
          reducerPath: x,
          reducer: h
        }, O), {
          ...w,
          ...y(x, !0)
        };
      }
    };
    return w;
  };
}
function lx(e, t, r, n) {
  function i(a, ...o) {
    let u = t(a);
    if (typeof u > "u") {
      if (n)
        u = r();
      else if (process.env.NODE_ENV !== "production")
        throw new Error(process.env.NODE_ENV === "production" ? H(16) : "selectState returned undefined for an uninjected slice reducer");
    }
    return e(u, ...o);
  }
  return i.unwrapped = e, i;
}
var Je = /* @__PURE__ */ cx();
function sx() {
  function e(t, r) {
    return {
      _reducerDefinitionType: "asyncThunk",
      payloadCreator: t,
      ...r
    };
  }
  return e.withTypes = () => e, {
    reducer(t) {
      return Object.assign({
        // hack so the wrapping function has the same name as the original
        // we need to create a wrapper so the `reducerDefinitionType` is not assigned to the original
        [t.name](...r) {
          return t(...r);
        }
      }[t.name], {
        _reducerDefinitionType: "reducer"
        /* reducer */
      });
    },
    preparedReducer(t, r) {
      return {
        _reducerDefinitionType: "reducerWithPrepare",
        prepare: t,
        reducer: r
      };
    },
    asyncThunk: e
  };
}
function fx({
  type: e,
  reducerName: t,
  createNotation: r
}, n, i) {
  let a, o;
  if ("reducer" in n) {
    if (r && !vx(n))
      throw new Error(process.env.NODE_ENV === "production" ? H(17) : "Please use the `create.preparedReducer` notation for prepared action creators with the `create` notation.");
    a = n.reducer, o = n.prepare;
  } else
    a = n;
  i.addCase(e, a).exposeCaseReducer(t, a).exposeAction(t, o ? ut(e, o) : ut(e));
}
function dx(e) {
  return e._reducerDefinitionType === "asyncThunk";
}
function vx(e) {
  return e._reducerDefinitionType === "reducerWithPrepare";
}
function hx({
  type: e,
  reducerName: t
}, r, n, i) {
  if (!i)
    throw new Error(process.env.NODE_ENV === "production" ? H(18) : "Cannot use `create.asyncThunk` in the built-in `createSlice`. Use `buildCreateSlice({ creators: { asyncThunk: asyncThunkCreator } })` to create a customised version of `createSlice`.");
  const {
    payloadCreator: a,
    fulfilled: o,
    pending: u,
    rejected: c,
    settled: s,
    options: l
  } = r, f = i(e, a, l);
  n.exposeAction(t, f), o && n.addCase(f.fulfilled, o), u && n.addCase(f.pending, u), c && n.addCase(f.rejected, c), s && n.addMatcher(f.settled, s), n.exposeCaseReducer(t, {
    fulfilled: o || Jn,
    pending: u || Jn,
    rejected: c || Jn,
    settled: s || Jn
  });
}
function Jn() {
}
var px = "task", bp = "listener", wp = "completed", Pc = "cancelled", mx = `task-${Pc}`, yx = `task-${wp}`, Au = `${bp}-${Pc}`, gx = `${bp}-${wp}`, ua = class {
  constructor(e) {
    this.code = e, this.message = `${px} ${Pc} (reason: ${e})`;
  }
  name = "TaskAbortError";
  message;
}, Ac = (e, t) => {
  if (typeof e != "function")
    throw new TypeError(process.env.NODE_ENV === "production" ? H(32) : `${t} is not a function`);
}, Ai = () => {
}, xp = (e, t = Ai) => (e.catch(t), e), Op = (e, t) => (e.addEventListener("abort", t, {
  once: !0
}), () => e.removeEventListener("abort", t)), dr = (e, t) => {
  const r = e.signal;
  r.aborted || ("reason" in r || Object.defineProperty(r, "reason", {
    enumerable: !0,
    value: t,
    configurable: !0,
    writable: !0
  }), e.abort(t));
}, vr = (e) => {
  if (e.aborted) {
    const {
      reason: t
    } = e;
    throw new ua(t);
  }
};
function Pp(e, t) {
  let r = Ai;
  return new Promise((n, i) => {
    const a = () => i(new ua(e.reason));
    if (e.aborted) {
      a();
      return;
    }
    r = Op(e, a), t.finally(() => r()).then(n, i);
  }).finally(() => {
    r = Ai;
  });
}
var bx = async (e, t) => {
  try {
    return await Promise.resolve(), {
      status: "ok",
      value: await e()
    };
  } catch (r) {
    return {
      status: r instanceof ua ? "cancelled" : "rejected",
      error: r
    };
  } finally {
    t?.();
  }
}, Ei = (e) => (t) => xp(Pp(e, t).then((r) => (vr(e), r))), Ap = (e) => {
  const t = Ei(e);
  return (r) => t(new Promise((n) => setTimeout(n, r)));
}, {
  assign: Dr
} = Object, Ef = {}, Tn = "listenerMiddleware", wx = (e, t) => {
  const r = (n) => Op(e, () => dr(n, e.reason));
  return (n, i) => {
    Ac(n, "taskExecutor");
    const a = new AbortController();
    r(a);
    const o = bx(async () => {
      vr(e), vr(a.signal);
      const u = await n({
        pause: Ei(a.signal),
        delay: Ap(a.signal),
        signal: a.signal
      });
      return vr(a.signal), u;
    }, () => dr(a, yx));
    return i?.autoJoin && t.push(o.catch(Ai)), {
      result: Ei(e)(o),
      cancel() {
        dr(a, mx);
      }
    };
  };
}, xx = (e, t) => {
  const r = async (n, i) => {
    vr(t);
    let a = () => {
    };
    const u = [new Promise((c, s) => {
      let l = e({
        predicate: n,
        effect: (f, d) => {
          d.unsubscribe(), c([f, d.getState(), d.getOriginalState()]);
        }
      });
      a = () => {
        l(), s();
      };
    })];
    i != null && u.push(new Promise((c) => setTimeout(c, i, null)));
    try {
      const c = await Pp(t, Promise.race(u));
      return vr(t), c;
    } finally {
      a();
    }
  };
  return (n, i) => xp(r(n, i));
}, Ep = (e) => {
  let {
    type: t,
    actionCreator: r,
    matcher: n,
    predicate: i,
    effect: a
  } = e;
  if (t)
    i = ut(t).match;
  else if (r)
    t = r.type, i = r.match;
  else if (n)
    i = n;
  else if (!i) throw new Error(process.env.NODE_ENV === "production" ? H(21) : "Creating or removing a listener requires one of the known fields for matching an action");
  return Ac(a, "options.listener"), {
    predicate: i,
    type: t,
    effect: a
  };
}, Sp = /* @__PURE__ */ Dr((e) => {
  const {
    type: t,
    predicate: r,
    effect: n
  } = Ep(e);
  return {
    id: ax(),
    effect: n,
    type: t,
    predicate: r,
    pending: /* @__PURE__ */ new Set(),
    unsubscribe: () => {
      throw new Error(process.env.NODE_ENV === "production" ? H(22) : "Unsubscribe not initialized");
    }
  };
}, {
  withTypes: () => Sp
}), Sf = (e, t) => {
  const {
    type: r,
    effect: n,
    predicate: i
  } = Ep(t);
  return Array.from(e.values()).find((a) => (typeof r == "string" ? a.type === r : a.predicate === i) && a.effect === n);
}, Eu = (e) => {
  e.pending.forEach((t) => {
    dr(t, Au);
  });
}, Ox = (e) => () => {
  e.forEach(Eu), e.clear();
}, _f = (e, t, r) => {
  try {
    e(t, r);
  } catch (n) {
    setTimeout(() => {
      throw n;
    }, 0);
  }
}, _p = /* @__PURE__ */ Dr(/* @__PURE__ */ ut(`${Tn}/add`), {
  withTypes: () => _p
}), Px = /* @__PURE__ */ ut(`${Tn}/removeAll`), Tp = /* @__PURE__ */ Dr(/* @__PURE__ */ ut(`${Tn}/remove`), {
  withTypes: () => Tp
}), Ax = (...e) => {
  console.error(`${Tn}/error`, ...e);
}, jn = (e = {}) => {
  const t = /* @__PURE__ */ new Map(), {
    extra: r,
    onError: n = Ax
  } = e;
  Ac(n, "onError");
  const i = (l) => (l.unsubscribe = () => t.delete(l.id), t.set(l.id, l), (f) => {
    l.unsubscribe(), f?.cancelActive && Eu(l);
  }), a = (l) => {
    const f = Sf(t, l) ?? Sp(l);
    return i(f);
  };
  Dr(a, {
    withTypes: () => a
  });
  const o = (l) => {
    const f = Sf(t, l);
    return f && (f.unsubscribe(), l.cancelActive && Eu(f)), !!f;
  };
  Dr(o, {
    withTypes: () => o
  });
  const u = async (l, f, d, v) => {
    const p = new AbortController(), h = xx(a, p.signal), m = [];
    try {
      l.pending.add(p), await Promise.resolve(l.effect(
        f,
        // Use assign() rather than ... to avoid extra helper functions added to bundle
        Dr({}, d, {
          getOriginalState: v,
          condition: (y, w) => h(y, w).then(Boolean),
          take: h,
          delay: Ap(p.signal),
          pause: Ei(p.signal),
          extra: r,
          signal: p.signal,
          fork: wx(p.signal, m),
          unsubscribe: l.unsubscribe,
          subscribe: () => {
            t.set(l.id, l);
          },
          cancelActiveListeners: () => {
            l.pending.forEach((y, w, b) => {
              y !== p && (dr(y, Au), b.delete(y));
            });
          },
          cancel: () => {
            dr(p, Au), l.pending.delete(p);
          },
          throwIfCancelled: () => {
            vr(p.signal);
          }
        })
      ));
    } catch (y) {
      y instanceof ua || _f(n, y, {
        raisedBy: "effect"
      });
    } finally {
      await Promise.all(m), dr(p, gx), l.pending.delete(p);
    }
  }, c = Ox(t);
  return {
    middleware: (l) => (f) => (d) => {
      if (!wc(d))
        return f(d);
      if (_p.match(d))
        return a(d.payload);
      if (Px.match(d)) {
        c();
        return;
      }
      if (Tp.match(d))
        return o(d.payload);
      let v = l.getState();
      const p = () => {
        if (v === Ef)
          throw new Error(process.env.NODE_ENV === "production" ? H(23) : `${Tn}: getOriginalState can only be called synchronously`);
        return v;
      };
      let h;
      try {
        if (h = f(d), t.size > 0) {
          const m = l.getState(), y = Array.from(t.values());
          for (const w of y) {
            let b = !1;
            try {
              b = w.predicate(d, m, v);
            } catch (P) {
              b = !1, _f(n, P, {
                raisedBy: "predicate"
              });
            }
            b && u(w, d, l, p);
          }
        }
      } finally {
        v = Ef;
      }
      return h;
    },
    startListening: a,
    stopListening: o,
    clearListeners: c
  };
};
function H(e) {
  return `Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
var Ex = {
  layoutType: "horizontal",
  width: 0,
  height: 0,
  margin: {
    top: 5,
    right: 5,
    bottom: 5,
    left: 5
  },
  scale: 1
}, jp = Je({
  name: "chartLayout",
  initialState: Ex,
  reducers: {
    setLayout(e, t) {
      e.layoutType = t.payload;
    },
    setChartSize(e, t) {
      e.width = t.payload.width, e.height = t.payload.height;
    },
    setMargin(e, t) {
      var r, n, i, a;
      e.margin.top = (r = t.payload.top) !== null && r !== void 0 ? r : 0, e.margin.right = (n = t.payload.right) !== null && n !== void 0 ? n : 0, e.margin.bottom = (i = t.payload.bottom) !== null && i !== void 0 ? i : 0, e.margin.left = (a = t.payload.left) !== null && a !== void 0 ? a : 0;
    },
    setScale(e, t) {
      e.scale = t.payload;
    }
  }
}), {
  setMargin: Sx,
  setLayout: _x,
  setChartSize: Tx,
  setScale: jx
} = jp.actions, Cx = jp.reducer;
function Tf(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function jf(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Tf(Object(r), !0).forEach(function(n) {
      Dx(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Tf(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function Dx(e, t, r) {
  return (t = Mx(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function Mx(e) {
  var t = kx(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function kx(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Si = Math.PI / 180, Ix = (e) => e * 180 / Math.PI, ye = (e, t, r, n) => ({
  x: e + Math.cos(-Si * n) * r,
  y: t + Math.sin(-Si * n) * r
}), Cp = function(t, r) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  };
  return Math.min(Math.abs(t - (n.left || 0) - (n.right || 0)), Math.abs(r - (n.top || 0) - (n.bottom || 0))) / 2;
}, Nx = (e, t) => {
  var {
    x: r,
    y: n
  } = e, {
    x: i,
    y: a
  } = t;
  return Math.sqrt((r - i) ** 2 + (n - a) ** 2);
}, $x = (e, t) => {
  var {
    x: r,
    y: n
  } = e, {
    cx: i,
    cy: a
  } = t, o = Nx({
    x: r,
    y: n
  }, {
    x: i,
    y: a
  });
  if (o <= 0)
    return {
      radius: o,
      angle: 0
    };
  var u = (r - i) / o, c = Math.acos(u);
  return n > a && (c = 2 * Math.PI - c), {
    radius: o,
    angle: Ix(c),
    angleInRadian: c
  };
}, Rx = (e) => {
  var {
    startAngle: t,
    endAngle: r
  } = e, n = Math.floor(t / 360), i = Math.floor(r / 360), a = Math.min(n, i);
  return {
    startAngle: t - a * 360,
    endAngle: r - a * 360
  };
}, Lx = (e, t) => {
  var {
    startAngle: r,
    endAngle: n
  } = t, i = Math.floor(r / 360), a = Math.floor(n / 360), o = Math.min(i, a);
  return e + o * 360;
}, Bx = (e, t) => {
  var {
    x: r,
    y: n
  } = e, {
    radius: i,
    angle: a
  } = $x({
    x: r,
    y: n
  }, t), {
    innerRadius: o,
    outerRadius: u
  } = t;
  if (i < o || i > u || i === 0)
    return null;
  var {
    startAngle: c,
    endAngle: s
  } = Rx(t), l = a, f;
  if (c <= s) {
    for (; l > s; )
      l -= 360;
    for (; l < c; )
      l += 360;
    f = l >= c && l <= s;
  } else {
    for (; l > c; )
      l -= 360;
    for (; l < s; )
      l += 360;
    f = l >= s && l <= c;
  }
  return f ? jf(jf({}, t), {}, {
    radius: i,
    angle: Lx(l, t)
  }) : null;
};
function Dp(e, t, r) {
  return Array.isArray(e) && e && t + r !== 0 ? e.slice(t, r + 1) : e;
}
function Cf(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function at(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Cf(Object(r), !0).forEach(function(n) {
      Kx(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Cf(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function Kx(e, t, r) {
  return (t = zx(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function zx(e) {
  var t = Fx(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Fx(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function ne(e, t, r) {
  return ce(e) || ce(t) ? r : gt(t) ? mr(e, t, r) : typeof t == "function" ? t(e) : r;
}
var qx = (e, t, r, n, i) => {
  var a, o = -1, u = (a = t?.length) !== null && a !== void 0 ? a : 0;
  if (u <= 1 || e == null)
    return 0;
  if (n === "angleAxis" && i != null && Math.abs(Math.abs(i[1] - i[0]) - 360) <= 1e-6)
    for (var c = 0; c < u; c++) {
      var s = c > 0 ? r[c - 1].coordinate : r[u - 1].coordinate, l = r[c].coordinate, f = c >= u - 1 ? r[0].coordinate : r[c + 1].coordinate, d = void 0;
      if (Ae(l - s) !== Ae(f - l)) {
        var v = [];
        if (Ae(f - l) === Ae(i[1] - i[0])) {
          d = f;
          var p = l + i[1] - i[0];
          v[0] = Math.min(p, (p + s) / 2), v[1] = Math.max(p, (p + s) / 2);
        } else {
          d = s;
          var h = f + i[1] - i[0];
          v[0] = Math.min(l, (h + l) / 2), v[1] = Math.max(l, (h + l) / 2);
        }
        var m = [Math.min(l, (d + l) / 2), Math.max(l, (d + l) / 2)];
        if (e > m[0] && e <= m[1] || e >= v[0] && e <= v[1]) {
          ({
            index: o
          } = r[c]);
          break;
        }
      } else {
        var y = Math.min(s, f), w = Math.max(s, f);
        if (e > (y + l) / 2 && e <= (w + l) / 2) {
          ({
            index: o
          } = r[c]);
          break;
        }
      }
    }
  else if (t) {
    for (var b = 0; b < u; b++)
      if (b === 0 && e <= (t[b].coordinate + t[b + 1].coordinate) / 2 || b > 0 && b < u - 1 && e > (t[b].coordinate + t[b - 1].coordinate) / 2 && e <= (t[b].coordinate + t[b + 1].coordinate) / 2 || b === u - 1 && e > (t[b].coordinate + t[b - 1].coordinate) / 2) {
        ({
          index: o
        } = t[b]);
        break;
      }
  }
  return o;
}, Wx = (e, t, r) => {
  if (t && r) {
    var {
      width: n,
      height: i
    } = r, {
      align: a,
      verticalAlign: o,
      layout: u
    } = t;
    if ((u === "vertical" || u === "horizontal" && o === "middle") && a !== "center" && R(e[a]))
      return at(at({}, e), {}, {
        [a]: e[a] + (n || 0)
      });
    if ((u === "horizontal" || u === "vertical" && a === "center") && o !== "middle" && R(e[o]))
      return at(at({}, e), {}, {
        [o]: e[o] + (i || 0)
      });
  }
  return e;
}, Xt = (e, t) => e === "horizontal" && t === "xAxis" || e === "vertical" && t === "yAxis" || e === "centric" && t === "angleAxis" || e === "radial" && t === "radiusAxis", Mp = (e, t, r, n) => {
  if (n)
    return e.map((u) => u.coordinate);
  var i, a, o = e.map((u) => (u.coordinate === t && (i = !0), u.coordinate === r && (a = !0), u.coordinate));
  return i || o.push(t), a || o.push(r), o;
}, kp = (e, t, r) => {
  if (!e)
    return null;
  var {
    duplicateDomain: n,
    type: i,
    range: a,
    scale: o,
    realScaleType: u,
    isCategorical: c,
    categoricalDomain: s,
    tickCount: l,
    ticks: f,
    niceTicks: d,
    axisType: v
  } = e;
  if (!o)
    return null;
  var p = u === "scaleBand" && o.bandwidth ? o.bandwidth() / 2 : 2, h = i === "category" && o.bandwidth ? o.bandwidth() / p : 0;
  if (h = v === "angleAxis" && a && a.length >= 2 ? Ae(a[0] - a[1]) * 2 * h : h, f || d) {
    var m = (f || d || []).map((y, w) => {
      var b = n ? n.indexOf(y) : y;
      return {
        // If the scaleContent is not a number, the coordinate will be NaN.
        // That could be the case for example with a PointScale and a string as domain.
        coordinate: o(b) + h,
        value: y,
        offset: h,
        index: w
      };
    });
    return m.filter((y) => !Ge(y.coordinate));
  }
  return c && s ? s.map((y, w) => ({
    coordinate: o(y) + h,
    value: y,
    index: w,
    offset: h
  })) : o.ticks && l != null ? o.ticks(l).map((y, w) => ({
    coordinate: o(y) + h,
    value: y,
    offset: h,
    index: w
  })) : o.domain().map((y, w) => ({
    coordinate: o(y) + h,
    value: n ? n[y] : y,
    index: w,
    offset: h
  }));
}, Df = 1e-4, Ux = (e) => {
  var t = e.domain();
  if (!(!t || t.length <= 2)) {
    var r = t.length, n = e.range(), i = Math.min(n[0], n[1]) - Df, a = Math.max(n[0], n[1]) + Df, o = e(t[0]), u = e(t[r - 1]);
    (o < i || o > a || u < i || u > a) && e.domain([t[0], t[r - 1]]);
  }
}, Vx = (e, t) => {
  if (!t || t.length !== 2 || !R(t[0]) || !R(t[1]))
    return e;
  var r = Math.min(t[0], t[1]), n = Math.max(t[0], t[1]), i = [e[0], e[1]];
  return (!R(e[0]) || e[0] < r) && (i[0] = r), (!R(e[1]) || e[1] > n) && (i[1] = n), i[0] > n && (i[0] = n), i[1] < r && (i[1] = r), i;
}, Yx = (e) => {
  var t = e.length;
  if (!(t <= 0))
    for (var r = 0, n = e[0].length; r < n; ++r)
      for (var i = 0, a = 0, o = 0; o < t; ++o) {
        var u = Ge(e[o][r][1]) ? e[o][r][0] : e[o][r][1];
        u >= 0 ? (e[o][r][0] = i, e[o][r][1] = i + u, i = e[o][r][1]) : (e[o][r][0] = a, e[o][r][1] = a + u, a = e[o][r][1]);
      }
}, Hx = (e) => {
  var t = e.length;
  if (!(t <= 0))
    for (var r = 0, n = e[0].length; r < n; ++r)
      for (var i = 0, a = 0; a < t; ++a) {
        var o = Ge(e[a][r][1]) ? e[a][r][0] : e[a][r][1];
        o >= 0 ? (e[a][r][0] = i, e[a][r][1] = i + o, i = e[a][r][1]) : (e[a][r][0] = 0, e[a][r][1] = 0);
      }
}, Gx = {
  sign: Yx,
  // @ts-expect-error definitelytyped types are incorrect
  expand: l0,
  // @ts-expect-error definitelytyped types are incorrect
  none: kr,
  // @ts-expect-error definitelytyped types are incorrect
  silhouette: s0,
  // @ts-expect-error definitelytyped types are incorrect
  wiggle: f0,
  positive: Hx
}, Xx = (e, t, r) => {
  var n = Gx[r], i = c0().keys(t).value((a, o) => +ne(a, o, 0)).order(hu).offset(n);
  return i(e);
};
function Zx(e) {
  return e == null ? void 0 : String(e);
}
function Mf(e) {
  var {
    axis: t,
    ticks: r,
    bandSize: n,
    entry: i,
    index: a,
    dataKey: o
  } = e;
  if (t.type === "category") {
    if (!t.allowDuplicatedCategory && t.dataKey && !ce(i[t.dataKey])) {
      var u = wh(r, "value", i[t.dataKey]);
      if (u)
        return u.coordinate + n / 2;
    }
    return r[a] ? r[a].coordinate + n / 2 : null;
  }
  var c = ne(i, ce(o) ? t.dataKey : o);
  return ce(c) ? null : t.scale(c);
}
var kf = (e) => {
  var {
    axis: t,
    ticks: r,
    offset: n,
    bandSize: i,
    entry: a,
    index: o
  } = e;
  if (t.type === "category")
    return r[o] ? r[o].coordinate + n : null;
  var u = ne(a, t.dataKey, t.scale.domain()[o]);
  return ce(u) ? null : t.scale(u) - i / 2 + n;
}, Qx = (e) => {
  var {
    numericAxis: t
  } = e, r = t.scale.domain();
  if (t.type === "number") {
    var n = Math.min(r[0], r[1]), i = Math.max(r[0], r[1]);
    return n <= 0 && i >= 0 ? 0 : i < 0 ? i : n;
  }
  return r[0];
}, Jx = (e) => {
  var t = e.flat(2).filter(R);
  return [Math.min(...t), Math.max(...t)];
}, eO = (e) => [e[0] === 1 / 0 ? 0 : e[0], e[1] === -1 / 0 ? 0 : e[1]], tO = (e, t, r) => {
  if (e != null)
    return eO(Object.keys(e).reduce((n, i) => {
      var a = e[i], {
        stackedData: o
      } = a, u = o.reduce((c, s) => {
        var l = Dp(s, t, r), f = Jx(l);
        return [Math.min(c[0], f[0]), Math.max(c[1], f[1])];
      }, [1 / 0, -1 / 0]);
      return [Math.min(u[0], n[0]), Math.max(u[1], n[1])];
    }, [1 / 0, -1 / 0]));
}, If = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/, Nf = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/, mn = (e, t, r) => {
  if (e && e.scale && e.scale.bandwidth) {
    var n = e.scale.bandwidth();
    if (!r || n > 0)
      return n;
  }
  if (e && t && t.length >= 2) {
    for (var i = na(t, (l) => l.coordinate), a = 1 / 0, o = 1, u = i.length; o < u; o++) {
      var c = i[o], s = i[o - 1];
      a = Math.min((c.coordinate || 0) - (s.coordinate || 0), a);
    }
    return a === 1 / 0 ? 0 : a;
  }
  return r ? void 0 : 0;
};
function $f(e) {
  var {
    tooltipEntrySettings: t,
    dataKey: r,
    payload: n,
    value: i,
    name: a
  } = e;
  return at(at({}, t), {}, {
    dataKey: r,
    payload: n,
    value: i,
    name: a
  });
}
function Wr(e, t) {
  if (e)
    return String(e);
  if (typeof t == "string")
    return t;
}
function rO(e, t, r, n, i) {
  if (r === "horizontal" || r === "vertical") {
    var a = e >= i.left && e <= i.left + i.width && t >= i.top && t <= i.top + i.height;
    return a ? {
      x: e,
      y: t
    } : null;
  }
  return n ? Bx({
    x: e,
    y: t
  }, n) : null;
}
var nO = (e, t, r, n) => {
  var i = t.find((s) => s && s.index === r);
  if (i) {
    if (e === "horizontal")
      return {
        x: i.coordinate,
        y: n.y
      };
    if (e === "vertical")
      return {
        x: n.x,
        y: i.coordinate
      };
    if (e === "centric") {
      var a = i.coordinate, {
        radius: o
      } = n;
      return at(at(at({}, n), ye(n.cx, n.cy, o, a)), {}, {
        angle: a,
        radius: o
      });
    }
    var u = i.coordinate, {
      angle: c
    } = n;
    return at(at(at({}, n), ye(n.cx, n.cy, u, c)), {}, {
      angle: c,
      radius: u
    });
  }
  return {
    x: 0,
    y: 0
  };
}, iO = (e, t) => t === "horizontal" ? e.x : t === "vertical" ? e.y : t === "centric" ? e.angle : e.radius, kt = (e) => e.layout.width, It = (e) => e.layout.height, aO = (e) => e.layout.scale, Ip = (e) => e.layout.margin, ca = E((e) => e.cartesianAxis.xAxis, (e) => Object.values(e)), la = E((e) => e.cartesianAxis.yAxis, (e) => Object.values(e)), Np = "data-recharts-item-index", $p = "data-recharts-item-data-key", Cn = 60;
function Rf(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function ei(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Rf(Object(r), !0).forEach(function(n) {
      oO(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Rf(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function oO(e, t, r) {
  return (t = uO(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function uO(e) {
  var t = cO(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function cO(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var lO = (e) => e.brush.height;
function sO(e) {
  var t = la(e);
  return t.reduce((r, n) => {
    if (n.orientation === "left" && !n.mirror && !n.hide) {
      var i = typeof n.width == "number" ? n.width : Cn;
      return r + i;
    }
    return r;
  }, 0);
}
function fO(e) {
  var t = la(e);
  return t.reduce((r, n) => {
    if (n.orientation === "right" && !n.mirror && !n.hide) {
      var i = typeof n.width == "number" ? n.width : Cn;
      return r + i;
    }
    return r;
  }, 0);
}
function dO(e) {
  var t = ca(e);
  return t.reduce((r, n) => n.orientation === "top" && !n.mirror && !n.hide ? r + n.height : r, 0);
}
function vO(e) {
  var t = ca(e);
  return t.reduce((r, n) => n.orientation === "bottom" && !n.mirror && !n.hide ? r + n.height : r, 0);
}
var we = E([kt, It, Ip, lO, sO, fO, dO, vO, ep, yw], (e, t, r, n, i, a, o, u, c, s) => {
  var l = {
    left: (r.left || 0) + i,
    right: (r.right || 0) + a
  }, f = {
    top: (r.top || 0) + o,
    bottom: (r.bottom || 0) + u
  }, d = ei(ei({}, f), l), v = d.bottom;
  d.bottom += n, d = Wx(d, c, s);
  var p = e - d.left - d.right, h = t - d.top - d.bottom;
  return ei(ei({
    brushBottom: v
  }, d), {}, {
    // never return negative values for height and width
    width: Math.max(p, 0),
    height: Math.max(h, 0)
  });
}), hO = E(we, (e) => ({
  x: e.left,
  y: e.top,
  width: e.width,
  height: e.height
})), Ec = E(kt, It, (e, t) => ({
  x: 0,
  y: 0,
  width: e,
  height: t
})), pO = /* @__PURE__ */ lt(null), ze = () => wt(pO) != null, sa = (e) => e.brush, fa = E([sa, we, Ip], (e, t, r) => ({
  height: e.height,
  x: R(e.x) ? e.x : t.left,
  y: R(e.y) ? e.y : t.top + t.height + t.brushBottom - (r?.bottom || 0),
  width: R(e.width) ? e.width : t.width
})), Sc = () => {
  var e, t = ze(), r = I(hO), n = I(fa), i = (e = I(sa)) === null || e === void 0 ? void 0 : e.padding;
  return !t || !n || !i ? r : {
    width: n.width - i.left - i.right,
    height: n.height - i.top - i.bottom,
    x: i.left,
    y: i.top
  };
}, mO = {
  top: 0,
  bottom: 0,
  left: 0,
  right: 0,
  width: 0,
  height: 0,
  brushBottom: 0
}, Rp = () => {
  var e;
  return (e = I(we)) !== null && e !== void 0 ? e : mO;
}, _c = () => I(kt), Tc = () => I(It), yO = () => I((e) => e.layout.margin), q = (e) => e.layout.layoutType, da = () => I(q), gO = {
  settings: {
    layout: "horizontal",
    align: "center",
    verticalAlign: "middle",
    itemSorter: "value"
  },
  size: {
    width: 0,
    height: 0
  },
  payload: []
}, Lp = Je({
  name: "legend",
  initialState: gO,
  reducers: {
    setLegendSize(e, t) {
      e.size.width = t.payload.width, e.size.height = t.payload.height;
    },
    setLegendSettings(e, t) {
      e.settings.align = t.payload.align, e.settings.layout = t.payload.layout, e.settings.verticalAlign = t.payload.verticalAlign, e.settings.itemSorter = t.payload.itemSorter;
    },
    addLegendPayload(e, t) {
      e.payload.push(t.payload);
    },
    removeLegendPayload(e, t) {
      var r = St(e).payload.indexOf(t.payload);
      r > -1 && e.payload.splice(r, 1);
    }
  }
}), {
  setLegendSize: Lf,
  setLegendSettings: bO,
  addLegendPayload: Bp,
  removeLegendPayload: Kp
} = Lp.actions, wO = Lp.reducer, xO = ["contextPayload"];
function Su() {
  return Su = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Su.apply(null, arguments);
}
function Bf(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Nr(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Bf(Object(r), !0).forEach(function(n) {
      jc(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Bf(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function jc(e, t, r) {
  return (t = OO(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function OO(e) {
  var t = PO(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function PO(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function AO(e, t) {
  if (e == null) return {};
  var r, n, i = EO(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function EO(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function SO(e) {
  return e.value;
}
function _O(e) {
  var {
    contextPayload: t
  } = e, r = AO(e, xO), n = Xh(t, e.payloadUniqBy, SO), i = Nr(Nr({}, r), {}, {
    payload: n
  });
  return /* @__PURE__ */ g.isValidElement(e.content) ? /* @__PURE__ */ g.cloneElement(e.content, i) : typeof e.content == "function" ? /* @__PURE__ */ g.createElement(e.content, i) : /* @__PURE__ */ g.createElement(mc, i);
}
function TO(e, t, r, n, i, a) {
  var {
    layout: o,
    align: u,
    verticalAlign: c
  } = t, s, l;
  return (!e || (e.left === void 0 || e.left === null) && (e.right === void 0 || e.right === null)) && (u === "center" && o === "vertical" ? s = {
    left: ((n || 0) - a.width) / 2
  } : s = u === "right" ? {
    right: r && r.right || 0
  } : {
    left: r && r.left || 0
  }), (!e || (e.top === void 0 || e.top === null) && (e.bottom === void 0 || e.bottom === null)) && (c === "middle" ? l = {
    top: ((i || 0) - a.height) / 2
  } : l = c === "bottom" ? {
    bottom: r && r.bottom || 0
  } : {
    top: r && r.top || 0
  }), Nr(Nr({}, s), l);
}
function jO(e) {
  var t = de();
  return ae(() => {
    t(bO(e));
  }, [t, e]), null;
}
function CO(e) {
  var t = de();
  return ae(() => (t(Lf(e)), () => {
    t(Lf({
      width: 0,
      height: 0
    }));
  }), [t, e]), null;
}
function DO(e) {
  var t = ww(), r = Mb(), n = yO(), {
    width: i,
    height: a,
    wrapperStyle: o,
    portal: u
  } = e, [c, s] = tp([t]), l = _c(), f = Tc();
  if (l == null || f == null)
    return null;
  var d = l - (n.left || 0) - (n.right || 0), v = pt.getWidthOrHeight(e.layout, a, i, d), p = u ? o : Nr(Nr({
    position: "absolute",
    width: v?.width || i || "auto",
    height: v?.height || a || "auto"
  }, TO(o, e, n, l, f, c)), o), h = u ?? r;
  if (h == null)
    return null;
  var m = /* @__PURE__ */ g.createElement("div", {
    className: "recharts-legend-wrapper",
    style: p,
    ref: s
  }, /* @__PURE__ */ g.createElement(jO, {
    layout: e.layout,
    align: e.align,
    verticalAlign: e.verticalAlign,
    itemSorter: e.itemSorter
  }), /* @__PURE__ */ g.createElement(CO, {
    width: c.width,
    height: c.height
  }), /* @__PURE__ */ g.createElement(_O, Su({}, e, v, {
    margin: n,
    chartWidth: l,
    chartHeight: f,
    contextPayload: t
  })));
  return /* @__PURE__ */ mh(m, h);
}
class pt extends Ji {
  static getWidthOrHeight(t, r, n, i) {
    return t === "vertical" && R(r) ? {
      height: r
    } : t === "horizontal" ? {
      width: n || i
    } : null;
  }
  render() {
    return /* @__PURE__ */ g.createElement(DO, this.props);
  }
}
jc(pt, "displayName", "Legend");
jc(pt, "defaultProps", {
  align: "center",
  iconSize: 14,
  itemSorter: "value",
  layout: "horizontal",
  verticalAlign: "bottom"
});
function _u() {
  return _u = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, _u.apply(null, arguments);
}
function Kf(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Do(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Kf(Object(r), !0).forEach(function(n) {
      MO(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Kf(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function MO(e, t, r) {
  return (t = kO(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function kO(e) {
  var t = IO(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function IO(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function NO(e) {
  return Array.isArray(e) && gt(e[0]) && gt(e[1]) ? e.join(" ~ ") : e;
}
var $O = (e) => {
  var {
    separator: t = " : ",
    contentStyle: r = {},
    itemStyle: n = {},
    labelStyle: i = {},
    payload: a,
    formatter: o,
    itemSorter: u,
    wrapperClassName: c,
    labelClassName: s,
    label: l,
    labelFormatter: f,
    accessibilityLayer: d = !1
  } = e, v = () => {
    if (a && a.length) {
      var O = {
        padding: 0,
        margin: 0
      }, x = (u ? na(a, u) : a).map((A, S) => {
        if (A.type === "none")
          return null;
        var C = A.formatter || o || NO, {
          value: D,
          name: T
        } = A, j = D, N = T;
        if (C) {
          var $ = C(D, T, A, S, a);
          if (Array.isArray($))
            [j, N] = $;
          else if ($ != null)
            j = $;
          else
            return null;
        }
        var B = Do({
          display: "block",
          paddingTop: 4,
          paddingBottom: 4,
          color: A.color || "#000"
        }, n);
        return (
          // eslint-disable-next-line react/no-array-index-key
          /* @__PURE__ */ g.createElement("li", {
            className: "recharts-tooltip-item",
            key: "tooltip-item-".concat(S),
            style: B
          }, gt(N) ? /* @__PURE__ */ g.createElement("span", {
            className: "recharts-tooltip-item-name"
          }, N) : null, gt(N) ? /* @__PURE__ */ g.createElement("span", {
            className: "recharts-tooltip-item-separator"
          }, t) : null, /* @__PURE__ */ g.createElement("span", {
            className: "recharts-tooltip-item-value"
          }, j), /* @__PURE__ */ g.createElement("span", {
            className: "recharts-tooltip-item-unit"
          }, A.unit || ""))
        );
      });
      return /* @__PURE__ */ g.createElement("ul", {
        className: "recharts-tooltip-item-list",
        style: O
      }, x);
    }
    return null;
  }, p = Do({
    margin: 0,
    padding: 10,
    backgroundColor: "#fff",
    border: "1px solid #ccc",
    whiteSpace: "nowrap"
  }, r), h = Do({
    margin: 0
  }, i), m = !ce(l), y = m ? l : "", w = V("recharts-default-tooltip", c), b = V("recharts-tooltip-label", s);
  m && f && a !== void 0 && a !== null && (y = f(l, a));
  var P = d ? {
    role: "status",
    "aria-live": "assertive"
  } : {};
  return /* @__PURE__ */ g.createElement("div", _u({
    className: w,
    style: p
  }, P), /* @__PURE__ */ g.createElement("p", {
    className: b,
    style: h
  }, /* @__PURE__ */ g.isValidElement(y) ? y : "".concat(y)), v());
}, en = "recharts-tooltip-wrapper", RO = {
  visibility: "hidden"
};
function LO(e) {
  var {
    coordinate: t,
    translateX: r,
    translateY: n
  } = e;
  return V(en, {
    ["".concat(en, "-right")]: R(r) && t && R(t.x) && r >= t.x,
    ["".concat(en, "-left")]: R(r) && t && R(t.x) && r < t.x,
    ["".concat(en, "-bottom")]: R(n) && t && R(t.y) && n >= t.y,
    ["".concat(en, "-top")]: R(n) && t && R(t.y) && n < t.y
  });
}
function zf(e) {
  var {
    allowEscapeViewBox: t,
    coordinate: r,
    key: n,
    offsetTopLeft: i,
    position: a,
    reverseDirection: o,
    tooltipDimension: u,
    viewBox: c,
    viewBoxDimension: s
  } = e;
  if (a && R(a[n]))
    return a[n];
  var l = r[n] - u - (i > 0 ? i : 0), f = r[n] + i;
  if (t[n])
    return o[n] ? l : f;
  var d = c[n];
  if (d == null)
    return 0;
  if (o[n]) {
    var v = l, p = d;
    return v < p ? Math.max(f, d) : Math.max(l, d);
  }
  if (s == null)
    return 0;
  var h = f + u, m = d + s;
  return h > m ? Math.max(l, d) : Math.max(f, d);
}
function BO(e) {
  var {
    translateX: t,
    translateY: r,
    useTranslate3d: n
  } = e;
  return {
    transform: n ? "translate3d(".concat(t, "px, ").concat(r, "px, 0)") : "translate(".concat(t, "px, ").concat(r, "px)")
  };
}
function KO(e) {
  var {
    allowEscapeViewBox: t,
    coordinate: r,
    offsetTopLeft: n,
    position: i,
    reverseDirection: a,
    tooltipBox: o,
    useTranslate3d: u,
    viewBox: c
  } = e, s, l, f;
  return o.height > 0 && o.width > 0 && r ? (l = zf({
    allowEscapeViewBox: t,
    coordinate: r,
    key: "x",
    offsetTopLeft: n,
    position: i,
    reverseDirection: a,
    tooltipDimension: o.width,
    viewBox: c,
    viewBoxDimension: c.width
  }), f = zf({
    allowEscapeViewBox: t,
    coordinate: r,
    key: "y",
    offsetTopLeft: n,
    position: i,
    reverseDirection: a,
    tooltipDimension: o.height,
    viewBox: c,
    viewBoxDimension: c.height
  }), s = BO({
    translateX: l,
    translateY: f,
    useTranslate3d: u
  })) : s = RO, {
    cssProperties: s,
    cssClasses: LO({
      translateX: l,
      translateY: f,
      coordinate: r
    })
  };
}
function Ff(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function ti(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ff(Object(r), !0).forEach(function(n) {
      Tu(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Ff(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function Tu(e, t, r) {
  return (t = zO(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function zO(e) {
  var t = FO(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function FO(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
class qO extends Ji {
  constructor() {
    super(...arguments), Tu(this, "state", {
      dismissed: !1,
      dismissedAtCoordinate: {
        x: 0,
        y: 0
      }
    }), Tu(this, "handleKeyDown", (t) => {
      if (t.key === "Escape") {
        var r, n, i, a;
        this.setState({
          dismissed: !0,
          dismissedAtCoordinate: {
            x: (r = (n = this.props.coordinate) === null || n === void 0 ? void 0 : n.x) !== null && r !== void 0 ? r : 0,
            y: (i = (a = this.props.coordinate) === null || a === void 0 ? void 0 : a.y) !== null && i !== void 0 ? i : 0
          }
        });
      }
    });
  }
  componentDidMount() {
    document.addEventListener("keydown", this.handleKeyDown);
  }
  componentWillUnmount() {
    document.removeEventListener("keydown", this.handleKeyDown);
  }
  componentDidUpdate() {
    var t, r;
    this.state.dismissed && (((t = this.props.coordinate) === null || t === void 0 ? void 0 : t.x) !== this.state.dismissedAtCoordinate.x || ((r = this.props.coordinate) === null || r === void 0 ? void 0 : r.y) !== this.state.dismissedAtCoordinate.y) && (this.state.dismissed = !1);
  }
  render() {
    var {
      active: t,
      allowEscapeViewBox: r,
      animationDuration: n,
      animationEasing: i,
      children: a,
      coordinate: o,
      hasPayload: u,
      isAnimationActive: c,
      offset: s,
      position: l,
      reverseDirection: f,
      useTranslate3d: d,
      viewBox: v,
      wrapperStyle: p,
      lastBoundingBox: h,
      innerRef: m,
      hasPortalFromProps: y
    } = this.props, {
      cssClasses: w,
      cssProperties: b
    } = KO({
      allowEscapeViewBox: r,
      coordinate: o,
      offsetTopLeft: s,
      position: l,
      reverseDirection: f,
      tooltipBox: {
        height: h.height,
        width: h.width
      },
      useTranslate3d: d,
      viewBox: v
    }), P = y ? {} : ti(ti({
      transition: c && t ? "transform ".concat(n, "ms ").concat(i) : void 0
    }, b), {}, {
      pointerEvents: "none",
      visibility: !this.state.dismissed && t && u ? "visible" : "hidden",
      position: "absolute",
      top: 0,
      left: 0
    }), O = ti(ti({}, P), {}, {
      visibility: !this.state.dismissed && t && u ? "visible" : "hidden"
    }, p);
    return (
      // This element allow listening to the `Escape` key. See https://github.com/recharts/recharts/pull/2925
      /* @__PURE__ */ g.createElement("div", {
        // @ts-expect-error typescript library does not recognize xmlns attribute, but it's required for an HTML chunk inside SVG.
        xmlns: "http://www.w3.org/1999/xhtml",
        tabIndex: -1,
        className: w,
        style: O,
        ref: m
      }, a)
    );
  }
}
var WO = () => !(typeof window < "u" && window.document && window.document.createElement && window.setTimeout), Zt = {
  devToolsEnabled: !1,
  isSsr: WO()
}, zp = () => I((e) => e.rootProps.accessibilityLayer);
function Ze(e) {
  return Number.isFinite(e);
}
function $r(e) {
  return typeof e == "number" && e > 0 && Number.isFinite(e);
}
function ju() {
  return ju = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, ju.apply(null, arguments);
}
function qf(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Wf(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? qf(Object(r), !0).forEach(function(n) {
      UO(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : qf(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function UO(e, t, r) {
  return (t = VO(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function VO(e) {
  var t = YO(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function YO(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Uf = {
  curveBasisClosed: Zb,
  curveBasisOpen: Qb,
  curveBasis: Xb,
  curveBumpX: $b,
  curveBumpY: Rb,
  curveLinearClosed: Jb,
  curveLinear: ta,
  curveMonotoneX: e0,
  curveMonotoneY: t0,
  curveNatural: r0,
  curveStep: n0,
  curveStepAfter: a0,
  curveStepBefore: i0
}, ri = (e) => Ze(e.x) && Ze(e.y), tn = (e) => e.x, rn = (e) => e.y, HO = (e, t) => {
  if (typeof e == "function")
    return e;
  var r = "curve".concat(An(e));
  return (r === "curveMonotone" || r === "curveBump") && t ? Uf["".concat(r).concat(t === "vertical" ? "Y" : "X")] : Uf[r] || ta;
}, GO = (e) => {
  var {
    type: t = "linear",
    points: r = [],
    baseLine: n,
    layout: i,
    connectNulls: a = !1
  } = e, o = HO(t, i), u = a ? r.filter(ri) : r, c;
  if (Array.isArray(n)) {
    var s = a ? n.filter((f) => ri(f)) : n, l = u.map((f, d) => Wf(Wf({}, f), {}, {
      base: s[d]
    }));
    return i === "vertical" ? c = Vn().y(rn).x1(tn).x0((f) => f.base.x) : c = Vn().x(tn).y1(rn).y0((f) => f.base.y), c.defined(ri).curve(o), c(l);
  }
  return i === "vertical" && R(n) ? c = Vn().y(rn).x1(tn).x0(n) : R(n) ? c = Vn().x(tn).y1(rn).y0(n) : c = Ch().x(tn).y(rn), c.defined(ri).curve(o), c(u);
}, Cc = (e) => {
  var {
    className: t,
    points: r,
    path: n,
    pathRef: i
  } = e;
  if ((!r || !r.length) && !n)
    return null;
  var a = r && r.length ? GO(e) : n;
  return /* @__PURE__ */ g.createElement("path", ju({}, xt(e), cc(e), {
    className: V("recharts-curve", t),
    d: a === null ? void 0 : a,
    ref: i
  }));
}, XO = ["x", "y", "top", "left", "width", "height", "className"];
function Cu() {
  return Cu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Cu.apply(null, arguments);
}
function Vf(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function ZO(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Vf(Object(r), !0).forEach(function(n) {
      QO(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Vf(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function QO(e, t, r) {
  return (t = JO(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function JO(e) {
  var t = eP(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function eP(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function tP(e, t) {
  if (e == null) return {};
  var r, n, i = rP(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function rP(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var nP = (e, t, r, n, i, a) => "M".concat(e, ",").concat(i, "v").concat(n, "M").concat(a, ",").concat(t, "h").concat(r), iP = (e) => {
  var {
    x: t = 0,
    y: r = 0,
    top: n = 0,
    left: i = 0,
    width: a = 0,
    height: o = 0,
    className: u
  } = e, c = tP(e, XO), s = ZO({
    x: t,
    y: r,
    top: n,
    left: i,
    width: a,
    height: o
  }, c);
  return !R(t) || !R(r) || !R(a) || !R(o) || !R(n) || !R(i) ? null : /* @__PURE__ */ g.createElement("path", Cu({}, fe(s, !0), {
    className: V("recharts-cross", u),
    d: nP(t, r, a, o, n, i)
  }));
};
function aP(e, t, r, n) {
  var i = n / 2;
  return {
    stroke: "none",
    fill: "#ccc",
    x: e === "horizontal" ? t.x - i : r.left + 0.5,
    y: e === "horizontal" ? r.top + 0.5 : t.y - i,
    width: e === "horizontal" ? n : r.width - 1,
    height: e === "horizontal" ? r.height - 1 : n
  };
}
function Yf(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function oP(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Yf(Object(r), !0).forEach(function(n) {
      uP(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Yf(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function uP(e, t, r) {
  return (t = cP(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function cP(e) {
  var t = lP(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function lP(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Ce(e, t) {
  var r = oP({}, e), n = t, i = Object.keys(t), a = i.reduce((o, u) => (o[u] === void 0 && n[u] !== void 0 && (o[u] = n[u]), o), r);
  return a;
}
function sP() {
}
function Hf(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Gf(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Hf(Object(r), !0).forEach(function(n) {
      fP(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Hf(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function fP(e, t, r) {
  return (t = dP(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function dP(e) {
  var t = vP(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function vP(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var hP = (e) => e.replace(/([A-Z])/g, (t) => "-".concat(t.toLowerCase())), Fp = (e, t, r) => e.map((n) => "".concat(hP(n), " ").concat(t, "ms ").concat(r)).join(","), pP = (e, t) => [Object.keys(e), Object.keys(t)].reduce((r, n) => r.filter((i) => n.includes(i))), yn = (e, t) => Object.keys(t).reduce((r, n) => Gf(Gf({}, r), {}, {
  [n]: e(n, t[n])
}), {});
function Xf(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Te(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Xf(Object(r), !0).forEach(function(n) {
      mP(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Xf(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function mP(e, t, r) {
  return (t = yP(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function yP(e) {
  var t = gP(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function gP(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var _i = (e, t, r) => e + (t - e) * r, Du = (e) => {
  var {
    from: t,
    to: r
  } = e;
  return t !== r;
}, qp = (e, t, r) => {
  var n = yn((i, a) => {
    if (Du(a)) {
      var [o, u] = e(a.from, a.to, a.velocity);
      return Te(Te({}, a), {}, {
        from: o,
        velocity: u
      });
    }
    return a;
  }, t);
  return r < 1 ? yn((i, a) => Du(a) ? Te(Te({}, a), {}, {
    velocity: _i(a.velocity, n[i].velocity, r),
    from: _i(a.from, n[i].from, r)
  }) : a, t) : qp(e, n, r - 1);
};
function bP(e, t, r, n, i, a) {
  var o, u = n.reduce((d, v) => Te(Te({}, d), {}, {
    [v]: {
      from: e[v],
      velocity: 0,
      to: t[v]
    }
  }), {}), c = () => yn((d, v) => v.from, u), s = () => !Object.values(u).filter(Du).length, l = null, f = (d) => {
    o || (o = d);
    var v = d - o, p = v / r.dt;
    u = qp(r, u, p), i(Te(Te(Te({}, e), t), c())), o = d, s() || (l = a.setTimeout(f));
  };
  return () => (l = a.setTimeout(f), () => {
    l();
  });
}
function wP(e, t, r, n, i, a, o) {
  var u = null, c = i.reduce((f, d) => Te(Te({}, f), {}, {
    [d]: [e[d], t[d]]
  }), {}), s, l = (f) => {
    s || (s = f);
    var d = (f - s) / n, v = yn((h, m) => _i(...m, r(d)), c);
    if (a(Te(Te(Te({}, e), t), v)), d < 1)
      u = o.setTimeout(l);
    else {
      var p = yn((h, m) => _i(...m, r(1)), c);
      a(Te(Te(Te({}, e), t), p));
    }
  };
  return () => (u = o.setTimeout(l), () => {
    u();
  });
}
const xP = (e, t, r, n, i, a) => {
  var o = pP(e, t);
  return r.isStepper === !0 ? bP(e, t, r, o, i, a) : wP(e, t, r, n, o, i, a);
};
var Ti = 1e-4, Wp = (e, t) => [0, 3 * e, 3 * t - 6 * e, 3 * e - 3 * t + 1], Up = (e, t) => e.map((r, n) => r * t ** n).reduce((r, n) => r + n), Zf = (e, t) => (r) => {
  var n = Wp(e, t);
  return Up(n, r);
}, OP = (e, t) => (r) => {
  var n = Wp(e, t), i = [...n.map((a, o) => a * o).slice(1), 0];
  return Up(i, r);
}, Qf = function() {
  for (var t, r, n, i, a = arguments.length, o = new Array(a), u = 0; u < a; u++)
    o[u] = arguments[u];
  if (o.length === 1)
    switch (o[0]) {
      case "linear":
        [t, n, r, i] = [0, 0, 1, 1];
        break;
      case "ease":
        [t, n, r, i] = [0.25, 0.1, 0.25, 1];
        break;
      case "ease-in":
        [t, n, r, i] = [0.42, 0, 1, 1];
        break;
      case "ease-out":
        [t, n, r, i] = [0.42, 0, 0.58, 1];
        break;
      case "ease-in-out":
        [t, n, r, i] = [0, 0, 0.58, 1];
        break;
      default: {
        var c = o[0].split("(");
        c[0] === "cubic-bezier" && c[1].split(")")[0].split(",").length === 4 && ([t, n, r, i] = c[1].split(")")[0].split(",").map((p) => parseFloat(p)));
      }
    }
  else o.length === 4 && ([t, n, r, i] = o);
  var s = Zf(t, r), l = Zf(n, i), f = OP(t, r), d = (p) => p > 1 ? 1 : p < 0 ? 0 : p, v = (p) => {
    for (var h = p > 1 ? 1 : p, m = h, y = 0; y < 8; ++y) {
      var w = s(m) - h, b = f(m);
      if (Math.abs(w - h) < Ti || b < Ti)
        return l(m);
      m = d(m - w / b);
    }
    return l(m);
  };
  return v.isStepper = !1, v;
}, PP = function() {
  var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, {
    stiff: r = 100,
    damping: n = 8,
    dt: i = 17
  } = t, a = (o, u, c) => {
    var s = -(o - u) * r, l = c * n, f = c + (s - l) * i / 1e3, d = c * i / 1e3 + o;
    return Math.abs(d - u) < Ti && Math.abs(f) < Ti ? [u, 0] : [d, f];
  };
  return a.isStepper = !0, a.dt = i, a;
}, AP = (e) => {
  if (typeof e == "string")
    switch (e) {
      case "ease":
      case "ease-in-out":
      case "ease-out":
      case "ease-in":
      case "linear":
        return Qf(e);
      case "spring":
        return PP();
      default:
        if (e.split("(")[0] === "cubic-bezier")
          return Qf(e);
    }
  return typeof e == "function" ? e : null;
};
function EP(e) {
  var t, r = () => null, n = !1, i = null, a = (o) => {
    if (!n) {
      if (Array.isArray(o)) {
        if (!o.length)
          return;
        var u = o, [c, ...s] = u;
        if (typeof c == "number") {
          i = e.setTimeout(a.bind(null, s), c);
          return;
        }
        a(c), i = e.setTimeout(a.bind(null, s));
        return;
      }
      typeof o == "string" && (t = o, r(t)), typeof o == "object" && (t = o, r(t)), typeof o == "function" && o();
    }
  };
  return {
    stop: () => {
      n = !0;
    },
    start: (o) => {
      n = !1, i && (i(), i = null), a(o);
    },
    subscribe: (o) => (r = o, () => {
      r = () => null;
    }),
    getTimeoutController: () => e
  };
}
class SP {
  setTimeout(t) {
    var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, n = performance.now(), i = null, a = (o) => {
      o - n >= r ? t(o) : typeof requestAnimationFrame == "function" && (i = requestAnimationFrame(a));
    };
    return i = requestAnimationFrame(a), () => {
      cancelAnimationFrame(i);
    };
  }
}
function _P() {
  return EP(new SP());
}
var TP = /* @__PURE__ */ lt(_P);
function jP(e, t) {
  var r = wt(TP);
  return Mt(() => t ?? r(e), [e, t, r]);
}
var CP = {
  begin: 0,
  duration: 1e3,
  easing: "ease",
  isActive: !0,
  canBegin: !0,
  onAnimationEnd: () => {
  },
  onAnimationStart: () => {
  }
}, Jf = {
  t: 0
}, Mo = {
  t: 1
};
function Dn(e) {
  var t = Ce(e, CP), {
    isActive: r,
    canBegin: n,
    duration: i,
    easing: a,
    begin: o,
    onAnimationEnd: u,
    onAnimationStart: c,
    children: s
  } = t, l = jP(t.animationId, t.animationManager), [f, d] = Ke(r ? Jf : Mo), v = re(null);
  return ae(() => {
    r || d(Mo);
  }, [r]), ae(() => {
    if (!r || !n)
      return sP;
    var p = xP(Jf, Mo, AP(a), i, d, l.getTimeoutController()), h = () => {
      v.current = p();
    };
    return l.start([c, o, h, i, u]), () => {
      l.stop(), v.current && v.current(), u();
    };
  }, [r, n, i, a, o, c, u, l]), s(f.t);
}
function Mn(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "animation-", r = re(vn(t)), n = re(e);
  return n.current !== e && (r.current = vn(t), n.current = e), r.current;
}
function ed(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function td(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? ed(Object(r), !0).forEach(function(n) {
      DP(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ed(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function DP(e, t, r) {
  return (t = MP(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function MP(e) {
  var t = kP(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function kP(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function ji() {
  return ji = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, ji.apply(null, arguments);
}
var rd = (e, t, r, n, i) => {
  var a = Math.min(Math.abs(r) / 2, Math.abs(n) / 2), o = n >= 0 ? 1 : -1, u = r >= 0 ? 1 : -1, c = n >= 0 && r >= 0 || n < 0 && r < 0 ? 1 : 0, s;
  if (a > 0 && i instanceof Array) {
    for (var l = [0, 0, 0, 0], f = 0, d = 4; f < d; f++)
      l[f] = i[f] > a ? a : i[f];
    s = "M".concat(e, ",").concat(t + o * l[0]), l[0] > 0 && (s += "A ".concat(l[0], ",").concat(l[0], ",0,0,").concat(c, ",").concat(e + u * l[0], ",").concat(t)), s += "L ".concat(e + r - u * l[1], ",").concat(t), l[1] > 0 && (s += "A ".concat(l[1], ",").concat(l[1], ",0,0,").concat(c, `,
        `).concat(e + r, ",").concat(t + o * l[1])), s += "L ".concat(e + r, ",").concat(t + n - o * l[2]), l[2] > 0 && (s += "A ".concat(l[2], ",").concat(l[2], ",0,0,").concat(c, `,
        `).concat(e + r - u * l[2], ",").concat(t + n)), s += "L ".concat(e + u * l[3], ",").concat(t + n), l[3] > 0 && (s += "A ".concat(l[3], ",").concat(l[3], ",0,0,").concat(c, `,
        `).concat(e, ",").concat(t + n - o * l[3])), s += "Z";
  } else if (a > 0 && i === +i && i > 0) {
    var v = Math.min(a, i);
    s = "M ".concat(e, ",").concat(t + o * v, `
            A `).concat(v, ",").concat(v, ",0,0,").concat(c, ",").concat(e + u * v, ",").concat(t, `
            L `).concat(e + r - u * v, ",").concat(t, `
            A `).concat(v, ",").concat(v, ",0,0,").concat(c, ",").concat(e + r, ",").concat(t + o * v, `
            L `).concat(e + r, ",").concat(t + n - o * v, `
            A `).concat(v, ",").concat(v, ",0,0,").concat(c, ",").concat(e + r - u * v, ",").concat(t + n, `
            L `).concat(e + u * v, ",").concat(t + n, `
            A `).concat(v, ",").concat(v, ",0,0,").concat(c, ",").concat(e, ",").concat(t + n - o * v, " Z");
  } else
    s = "M ".concat(e, ",").concat(t, " h ").concat(r, " v ").concat(n, " h ").concat(-r, " Z");
  return s;
}, IP = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  // The radius of border
  // The radius of four corners when radius is a number
  // The radius of left-top, right-top, right-bottom, left-bottom when radius is an array
  radius: 0,
  isAnimationActive: !1,
  isUpdateAnimationActive: !1,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease"
}, Vp = (e) => {
  var t = Ce(e, IP), r = re(null), [n, i] = Ke(-1);
  ae(() => {
    if (r.current && r.current.getTotalLength)
      try {
        var $ = r.current.getTotalLength();
        $ && i($);
      } catch {
      }
  }, []);
  var {
    x: a,
    y: o,
    width: u,
    height: c,
    radius: s,
    className: l
  } = t, {
    animationEasing: f,
    animationDuration: d,
    animationBegin: v,
    isAnimationActive: p,
    isUpdateAnimationActive: h
  } = t, m = re(u), y = re(c), w = re(a), b = re(o), P = Mt(() => ({
    x: a,
    y: o,
    width: u,
    height: c,
    radius: s
  }), [a, o, u, c, s]), O = Mn(P, "rectangle-");
  if (a !== +a || o !== +o || u !== +u || c !== +c || u === 0 || c === 0)
    return null;
  var x = V("recharts-rectangle", l);
  if (!h)
    return /* @__PURE__ */ g.createElement("path", ji({}, fe(t, !0), {
      className: x,
      d: rd(a, o, u, c, s)
    }));
  var A = m.current, S = y.current, C = w.current, D = b.current, T = "0px ".concat(n === -1 ? 1 : n, "px"), j = "".concat(n, "px 0px"), N = Fp(["strokeDasharray"], d, typeof f == "string" ? f : void 0);
  return /* @__PURE__ */ g.createElement(Dn, {
    animationId: O,
    key: O,
    canBegin: n > 0,
    duration: d,
    easing: f,
    isActive: h,
    begin: v
  }, ($) => {
    var B = he(A, u, $), W = he(S, c, $), z = he(C, a, $), ve = he(D, o, $);
    r.current && (m.current = B, y.current = W, w.current = z, b.current = ve);
    var X;
    return p ? $ > 0 ? X = {
      transition: N,
      strokeDasharray: j
    } : X = {
      strokeDasharray: T
    } : X = {
      strokeDasharray: j
    }, /* @__PURE__ */ g.createElement("path", ji({}, fe(t, !0), {
      className: x,
      d: rd(z, ve, B, W, s),
      ref: r,
      style: td(td({}, X), t.style)
    }));
  });
};
function Yp(e) {
  var {
    cx: t,
    cy: r,
    radius: n,
    startAngle: i,
    endAngle: a
  } = e, o = ye(t, r, n, i), u = ye(t, r, n, a);
  return {
    points: [o, u],
    cx: t,
    cy: r,
    radius: n,
    startAngle: i,
    endAngle: a
  };
}
function Mu() {
  return Mu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Mu.apply(null, arguments);
}
var NP = (e, t) => {
  var r = Ae(t - e), n = Math.min(Math.abs(t - e), 359.999);
  return r * n;
}, ni = (e) => {
  var {
    cx: t,
    cy: r,
    radius: n,
    angle: i,
    sign: a,
    isExternal: o,
    cornerRadius: u,
    cornerIsExternal: c
  } = e, s = u * (o ? 1 : -1) + n, l = Math.asin(u / s) / Si, f = c ? i : i + a * l, d = ye(t, r, s, f), v = ye(t, r, n, f), p = c ? i - a * l : i, h = ye(t, r, s * Math.cos(l * Si), p);
  return {
    center: d,
    circleTangency: v,
    lineTangency: h,
    theta: l
  };
}, Hp = (e) => {
  var {
    cx: t,
    cy: r,
    innerRadius: n,
    outerRadius: i,
    startAngle: a,
    endAngle: o
  } = e, u = NP(a, o), c = a + u, s = ye(t, r, i, a), l = ye(t, r, i, c), f = "M ".concat(s.x, ",").concat(s.y, `
    A `).concat(i, ",").concat(i, `,0,
    `).concat(+(Math.abs(u) > 180), ",").concat(+(a > c), `,
    `).concat(l.x, ",").concat(l.y, `
  `);
  if (n > 0) {
    var d = ye(t, r, n, a), v = ye(t, r, n, c);
    f += "L ".concat(v.x, ",").concat(v.y, `
            A `).concat(n, ",").concat(n, `,0,
            `).concat(+(Math.abs(u) > 180), ",").concat(+(a <= c), `,
            `).concat(d.x, ",").concat(d.y, " Z");
  } else
    f += "L ".concat(t, ",").concat(r, " Z");
  return f;
}, $P = (e) => {
  var {
    cx: t,
    cy: r,
    innerRadius: n,
    outerRadius: i,
    cornerRadius: a,
    forceCornerRadius: o,
    cornerIsExternal: u,
    startAngle: c,
    endAngle: s
  } = e, l = Ae(s - c), {
    circleTangency: f,
    lineTangency: d,
    theta: v
  } = ni({
    cx: t,
    cy: r,
    radius: i,
    angle: c,
    sign: l,
    cornerRadius: a,
    cornerIsExternal: u
  }), {
    circleTangency: p,
    lineTangency: h,
    theta: m
  } = ni({
    cx: t,
    cy: r,
    radius: i,
    angle: s,
    sign: -l,
    cornerRadius: a,
    cornerIsExternal: u
  }), y = u ? Math.abs(c - s) : Math.abs(c - s) - v - m;
  if (y < 0)
    return o ? "M ".concat(d.x, ",").concat(d.y, `
        a`).concat(a, ",").concat(a, ",0,0,1,").concat(a * 2, `,0
        a`).concat(a, ",").concat(a, ",0,0,1,").concat(-a * 2, `,0
      `) : Hp({
      cx: t,
      cy: r,
      innerRadius: n,
      outerRadius: i,
      startAngle: c,
      endAngle: s
    });
  var w = "M ".concat(d.x, ",").concat(d.y, `
    A`).concat(a, ",").concat(a, ",0,0,").concat(+(l < 0), ",").concat(f.x, ",").concat(f.y, `
    A`).concat(i, ",").concat(i, ",0,").concat(+(y > 180), ",").concat(+(l < 0), ",").concat(p.x, ",").concat(p.y, `
    A`).concat(a, ",").concat(a, ",0,0,").concat(+(l < 0), ",").concat(h.x, ",").concat(h.y, `
  `);
  if (n > 0) {
    var {
      circleTangency: b,
      lineTangency: P,
      theta: O
    } = ni({
      cx: t,
      cy: r,
      radius: n,
      angle: c,
      sign: l,
      isExternal: !0,
      cornerRadius: a,
      cornerIsExternal: u
    }), {
      circleTangency: x,
      lineTangency: A,
      theta: S
    } = ni({
      cx: t,
      cy: r,
      radius: n,
      angle: s,
      sign: -l,
      isExternal: !0,
      cornerRadius: a,
      cornerIsExternal: u
    }), C = u ? Math.abs(c - s) : Math.abs(c - s) - O - S;
    if (C < 0 && a === 0)
      return "".concat(w, "L").concat(t, ",").concat(r, "Z");
    w += "L".concat(A.x, ",").concat(A.y, `
      A`).concat(a, ",").concat(a, ",0,0,").concat(+(l < 0), ",").concat(x.x, ",").concat(x.y, `
      A`).concat(n, ",").concat(n, ",0,").concat(+(C > 180), ",").concat(+(l > 0), ",").concat(b.x, ",").concat(b.y, `
      A`).concat(a, ",").concat(a, ",0,0,").concat(+(l < 0), ",").concat(P.x, ",").concat(P.y, "Z");
  } else
    w += "L".concat(t, ",").concat(r, "Z");
  return w;
}, RP = {
  cx: 0,
  cy: 0,
  innerRadius: 0,
  outerRadius: 0,
  startAngle: 0,
  endAngle: 0,
  cornerRadius: 0,
  forceCornerRadius: !1,
  cornerIsExternal: !1
}, Gp = (e) => {
  var t = Ce(e, RP), {
    cx: r,
    cy: n,
    innerRadius: i,
    outerRadius: a,
    cornerRadius: o,
    forceCornerRadius: u,
    cornerIsExternal: c,
    startAngle: s,
    endAngle: l,
    className: f
  } = t;
  if (a < i || s === l)
    return null;
  var d = V("recharts-sector", f), v = a - i, p = ke(o, v, 0, !0), h;
  return p > 0 && Math.abs(s - l) < 360 ? h = $P({
    cx: r,
    cy: n,
    innerRadius: i,
    outerRadius: a,
    cornerRadius: Math.min(p, v / 2),
    forceCornerRadius: u,
    cornerIsExternal: c,
    startAngle: s,
    endAngle: l
  }) : h = Hp({
    cx: r,
    cy: n,
    innerRadius: i,
    outerRadius: a,
    startAngle: s,
    endAngle: l
  }), /* @__PURE__ */ g.createElement("path", Mu({}, fe(t, !0), {
    className: d,
    d: h
  }));
};
function LP(e, t, r) {
  var n, i, a, o;
  if (e === "horizontal")
    n = t.x, a = n, i = r.top, o = r.top + r.height;
  else if (e === "vertical")
    i = t.y, o = i, n = r.left, a = r.left + r.width;
  else if (t.cx != null && t.cy != null)
    if (e === "centric") {
      var {
        cx: u,
        cy: c,
        innerRadius: s,
        outerRadius: l,
        angle: f
      } = t, d = ye(u, c, s, f), v = ye(u, c, l, f);
      n = d.x, i = d.y, a = v.x, o = v.y;
    } else
      return Yp(t);
  return [{
    x: n,
    y: i
  }, {
    x: a,
    y: o
  }];
}
var ko = {}, Io = {}, No = {}, nd;
function BP() {
  return nd || (nd = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ Qh();
    function r(n) {
      return t.isSymbol(n) ? NaN : Number(n);
    }
    e.toNumber = r;
  })(No)), No;
}
var id;
function KP() {
  return id || (id = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ BP();
    function r(n) {
      return n ? (n = t.toNumber(n), n === 1 / 0 || n === -1 / 0 ? (n < 0 ? -1 : 1) * Number.MAX_VALUE : n === n ? n : 0) : n === 0 ? n : 0;
    }
    e.toFinite = r;
  })(Io)), Io;
}
var ad;
function zP() {
  return ad || (ad = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ Jh(), r = /* @__PURE__ */ KP();
    function n(i, a, o) {
      o && typeof o != "number" && t.isIterateeCall(i, a, o) && (a = o = void 0), i = r.toFinite(i), a === void 0 ? (a = i, i = 0) : a = r.toFinite(a), o = o === void 0 ? i < a ? 1 : -1 : r.toFinite(o);
      const u = Math.max(Math.ceil((a - i) / (o || 1)), 0), c = new Array(u);
      for (let s = 0; s < u; s++)
        c[s] = i, i += o;
      return c;
    }
    e.range = n;
  })(ko)), ko;
}
var $o, od;
function FP() {
  return od || (od = 1, $o = zP().range), $o;
}
var qP = /* @__PURE__ */ FP();
const Xp = /* @__PURE__ */ Gt(qP);
function qt(e, t) {
  return e == null || t == null ? NaN : e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function WP(e, t) {
  return e == null || t == null ? NaN : t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
}
function Dc(e) {
  let t, r, n;
  e.length !== 2 ? (t = qt, r = (u, c) => qt(e(u), c), n = (u, c) => e(u) - c) : (t = e === qt || e === WP ? e : UP, r = e, n = e);
  function i(u, c, s = 0, l = u.length) {
    if (s < l) {
      if (t(c, c) !== 0) return l;
      do {
        const f = s + l >>> 1;
        r(u[f], c) < 0 ? s = f + 1 : l = f;
      } while (s < l);
    }
    return s;
  }
  function a(u, c, s = 0, l = u.length) {
    if (s < l) {
      if (t(c, c) !== 0) return l;
      do {
        const f = s + l >>> 1;
        r(u[f], c) <= 0 ? s = f + 1 : l = f;
      } while (s < l);
    }
    return s;
  }
  function o(u, c, s = 0, l = u.length) {
    const f = i(u, c, s, l - 1);
    return f > s && n(u[f - 1], c) > -n(u[f], c) ? f - 1 : f;
  }
  return { left: i, center: o, right: a };
}
function UP() {
  return 0;
}
function Zp(e) {
  return e === null ? NaN : +e;
}
function* VP(e, t) {
  for (let r of e)
    r != null && (r = +r) >= r && (yield r);
}
const YP = Dc(qt), kn = YP.right;
Dc(Zp).center;
class ud extends Map {
  constructor(t, r = XP) {
    if (super(), Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: r } }), t != null) for (const [n, i] of t) this.set(n, i);
  }
  get(t) {
    return super.get(cd(this, t));
  }
  has(t) {
    return super.has(cd(this, t));
  }
  set(t, r) {
    return super.set(HP(this, t), r);
  }
  delete(t) {
    return super.delete(GP(this, t));
  }
}
function cd({ _intern: e, _key: t }, r) {
  const n = t(r);
  return e.has(n) ? e.get(n) : r;
}
function HP({ _intern: e, _key: t }, r) {
  const n = t(r);
  return e.has(n) ? e.get(n) : (e.set(n, r), r);
}
function GP({ _intern: e, _key: t }, r) {
  const n = t(r);
  return e.has(n) && (r = e.get(n), e.delete(n)), r;
}
function XP(e) {
  return e !== null && typeof e == "object" ? e.valueOf() : e;
}
function ZP(e = qt) {
  if (e === qt) return Qp;
  if (typeof e != "function") throw new TypeError("compare is not a function");
  return (t, r) => {
    const n = e(t, r);
    return n || n === 0 ? n : (e(r, r) === 0) - (e(t, t) === 0);
  };
}
function Qp(e, t) {
  return (e == null || !(e >= e)) - (t == null || !(t >= t)) || (e < t ? -1 : e > t ? 1 : 0);
}
const QP = Math.sqrt(50), JP = Math.sqrt(10), e1 = Math.sqrt(2);
function Ci(e, t, r) {
  const n = (t - e) / Math.max(0, r), i = Math.floor(Math.log10(n)), a = n / Math.pow(10, i), o = a >= QP ? 10 : a >= JP ? 5 : a >= e1 ? 2 : 1;
  let u, c, s;
  return i < 0 ? (s = Math.pow(10, -i) / o, u = Math.round(e * s), c = Math.round(t * s), u / s < e && ++u, c / s > t && --c, s = -s) : (s = Math.pow(10, i) * o, u = Math.round(e / s), c = Math.round(t / s), u * s < e && ++u, c * s > t && --c), c < u && 0.5 <= r && r < 2 ? Ci(e, t, r * 2) : [u, c, s];
}
function ku(e, t, r) {
  if (t = +t, e = +e, r = +r, !(r > 0)) return [];
  if (e === t) return [e];
  const n = t < e, [i, a, o] = n ? Ci(t, e, r) : Ci(e, t, r);
  if (!(a >= i)) return [];
  const u = a - i + 1, c = new Array(u);
  if (n)
    if (o < 0) for (let s = 0; s < u; ++s) c[s] = (a - s) / -o;
    else for (let s = 0; s < u; ++s) c[s] = (a - s) * o;
  else if (o < 0) for (let s = 0; s < u; ++s) c[s] = (i + s) / -o;
  else for (let s = 0; s < u; ++s) c[s] = (i + s) * o;
  return c;
}
function Iu(e, t, r) {
  return t = +t, e = +e, r = +r, Ci(e, t, r)[2];
}
function Nu(e, t, r) {
  t = +t, e = +e, r = +r;
  const n = t < e, i = n ? Iu(t, e, r) : Iu(e, t, r);
  return (n ? -1 : 1) * (i < 0 ? 1 / -i : i);
}
function ld(e, t) {
  let r;
  for (const n of e)
    n != null && (r < n || r === void 0 && n >= n) && (r = n);
  return r;
}
function sd(e, t) {
  let r;
  for (const n of e)
    n != null && (r > n || r === void 0 && n >= n) && (r = n);
  return r;
}
function Jp(e, t, r = 0, n = 1 / 0, i) {
  if (t = Math.floor(t), r = Math.floor(Math.max(0, r)), n = Math.floor(Math.min(e.length - 1, n)), !(r <= t && t <= n)) return e;
  for (i = i === void 0 ? Qp : ZP(i); n > r; ) {
    if (n - r > 600) {
      const c = n - r + 1, s = t - r + 1, l = Math.log(c), f = 0.5 * Math.exp(2 * l / 3), d = 0.5 * Math.sqrt(l * f * (c - f) / c) * (s - c / 2 < 0 ? -1 : 1), v = Math.max(r, Math.floor(t - s * f / c + d)), p = Math.min(n, Math.floor(t + (c - s) * f / c + d));
      Jp(e, t, v, p, i);
    }
    const a = e[t];
    let o = r, u = n;
    for (nn(e, r, t), i(e[n], a) > 0 && nn(e, r, n); o < u; ) {
      for (nn(e, o, u), ++o, --u; i(e[o], a) < 0; ) ++o;
      for (; i(e[u], a) > 0; ) --u;
    }
    i(e[r], a) === 0 ? nn(e, r, u) : (++u, nn(e, u, n)), u <= t && (r = u + 1), t <= u && (n = u - 1);
  }
  return e;
}
function nn(e, t, r) {
  const n = e[t];
  e[t] = e[r], e[r] = n;
}
function t1(e, t, r) {
  if (e = Float64Array.from(VP(e)), !(!(n = e.length) || isNaN(t = +t))) {
    if (t <= 0 || n < 2) return sd(e);
    if (t >= 1) return ld(e);
    var n, i = (n - 1) * t, a = Math.floor(i), o = ld(Jp(e, a).subarray(0, a + 1)), u = sd(e.subarray(a + 1));
    return o + (u - o) * (i - a);
  }
}
function r1(e, t, r = Zp) {
  if (!(!(n = e.length) || isNaN(t = +t))) {
    if (t <= 0 || n < 2) return +r(e[0], 0, e);
    if (t >= 1) return +r(e[n - 1], n - 1, e);
    var n, i = (n - 1) * t, a = Math.floor(i), o = +r(e[a], a, e), u = +r(e[a + 1], a + 1, e);
    return o + (u - o) * (i - a);
  }
}
function n1(e, t, r) {
  e = +e, t = +t, r = (i = arguments.length) < 2 ? (t = e, e = 0, 1) : i < 3 ? 1 : +r;
  for (var n = -1, i = Math.max(0, Math.ceil((t - e) / r)) | 0, a = new Array(i); ++n < i; )
    a[n] = e + n * r;
  return a;
}
function st(e, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1:
      this.range(e);
      break;
    default:
      this.range(t).domain(e);
      break;
  }
  return this;
}
function Nt(e, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1: {
      typeof e == "function" ? this.interpolator(e) : this.range(e);
      break;
    }
    default: {
      this.domain(e), typeof t == "function" ? this.interpolator(t) : this.range(t);
      break;
    }
  }
  return this;
}
const $u = Symbol("implicit");
function Mc() {
  var e = new ud(), t = [], r = [], n = $u;
  function i(a) {
    let o = e.get(a);
    if (o === void 0) {
      if (n !== $u) return n;
      e.set(a, o = t.push(a) - 1);
    }
    return r[o % r.length];
  }
  return i.domain = function(a) {
    if (!arguments.length) return t.slice();
    t = [], e = new ud();
    for (const o of a)
      e.has(o) || e.set(o, t.push(o) - 1);
    return i;
  }, i.range = function(a) {
    return arguments.length ? (r = Array.from(a), i) : r.slice();
  }, i.unknown = function(a) {
    return arguments.length ? (n = a, i) : n;
  }, i.copy = function() {
    return Mc(t, r).unknown(n);
  }, st.apply(i, arguments), i;
}
function kc() {
  var e = Mc().unknown(void 0), t = e.domain, r = e.range, n = 0, i = 1, a, o, u = !1, c = 0, s = 0, l = 0.5;
  delete e.unknown;
  function f() {
    var d = t().length, v = i < n, p = v ? i : n, h = v ? n : i;
    a = (h - p) / Math.max(1, d - c + s * 2), u && (a = Math.floor(a)), p += (h - p - a * (d - c)) * l, o = a * (1 - c), u && (p = Math.round(p), o = Math.round(o));
    var m = n1(d).map(function(y) {
      return p + a * y;
    });
    return r(v ? m.reverse() : m);
  }
  return e.domain = function(d) {
    return arguments.length ? (t(d), f()) : t();
  }, e.range = function(d) {
    return arguments.length ? ([n, i] = d, n = +n, i = +i, f()) : [n, i];
  }, e.rangeRound = function(d) {
    return [n, i] = d, n = +n, i = +i, u = !0, f();
  }, e.bandwidth = function() {
    return o;
  }, e.step = function() {
    return a;
  }, e.round = function(d) {
    return arguments.length ? (u = !!d, f()) : u;
  }, e.padding = function(d) {
    return arguments.length ? (c = Math.min(1, s = +d), f()) : c;
  }, e.paddingInner = function(d) {
    return arguments.length ? (c = Math.min(1, d), f()) : c;
  }, e.paddingOuter = function(d) {
    return arguments.length ? (s = +d, f()) : s;
  }, e.align = function(d) {
    return arguments.length ? (l = Math.max(0, Math.min(1, d)), f()) : l;
  }, e.copy = function() {
    return kc(t(), [n, i]).round(u).paddingInner(c).paddingOuter(s).align(l);
  }, st.apply(f(), arguments);
}
function em(e) {
  var t = e.copy;
  return e.padding = e.paddingOuter, delete e.paddingInner, delete e.paddingOuter, e.copy = function() {
    return em(t());
  }, e;
}
function i1() {
  return em(kc.apply(null, arguments).paddingInner(1));
}
function Ic(e, t, r) {
  e.prototype = t.prototype = r, r.constructor = e;
}
function tm(e, t) {
  var r = Object.create(e.prototype);
  for (var n in t) r[n] = t[n];
  return r;
}
function In() {
}
var gn = 0.7, Di = 1 / gn, Mr = "\\s*([+-]?\\d+)\\s*", bn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", yt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", a1 = /^#([0-9a-f]{3,8})$/, o1 = new RegExp(`^rgb\\(${Mr},${Mr},${Mr}\\)$`), u1 = new RegExp(`^rgb\\(${yt},${yt},${yt}\\)$`), c1 = new RegExp(`^rgba\\(${Mr},${Mr},${Mr},${bn}\\)$`), l1 = new RegExp(`^rgba\\(${yt},${yt},${yt},${bn}\\)$`), s1 = new RegExp(`^hsl\\(${bn},${yt},${yt}\\)$`), f1 = new RegExp(`^hsla\\(${bn},${yt},${yt},${bn}\\)$`), fd = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};
Ic(In, wn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: dd,
  // Deprecated! Use color.formatHex.
  formatHex: dd,
  formatHex8: d1,
  formatHsl: v1,
  formatRgb: vd,
  toString: vd
});
function dd() {
  return this.rgb().formatHex();
}
function d1() {
  return this.rgb().formatHex8();
}
function v1() {
  return rm(this).formatHsl();
}
function vd() {
  return this.rgb().formatRgb();
}
function wn(e) {
  var t, r;
  return e = (e + "").trim().toLowerCase(), (t = a1.exec(e)) ? (r = t[1].length, t = parseInt(t[1], 16), r === 6 ? hd(t) : r === 3 ? new Be(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : r === 8 ? ii(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : r === 4 ? ii(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = o1.exec(e)) ? new Be(t[1], t[2], t[3], 1) : (t = u1.exec(e)) ? new Be(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = c1.exec(e)) ? ii(t[1], t[2], t[3], t[4]) : (t = l1.exec(e)) ? ii(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = s1.exec(e)) ? yd(t[1], t[2] / 100, t[3] / 100, 1) : (t = f1.exec(e)) ? yd(t[1], t[2] / 100, t[3] / 100, t[4]) : fd.hasOwnProperty(e) ? hd(fd[e]) : e === "transparent" ? new Be(NaN, NaN, NaN, 0) : null;
}
function hd(e) {
  return new Be(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function ii(e, t, r, n) {
  return n <= 0 && (e = t = r = NaN), new Be(e, t, r, n);
}
function h1(e) {
  return e instanceof In || (e = wn(e)), e ? (e = e.rgb(), new Be(e.r, e.g, e.b, e.opacity)) : new Be();
}
function Ru(e, t, r, n) {
  return arguments.length === 1 ? h1(e) : new Be(e, t, r, n ?? 1);
}
function Be(e, t, r, n) {
  this.r = +e, this.g = +t, this.b = +r, this.opacity = +n;
}
Ic(Be, Ru, tm(In, {
  brighter(e) {
    return e = e == null ? Di : Math.pow(Di, e), new Be(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? gn : Math.pow(gn, e), new Be(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Be(hr(this.r), hr(this.g), hr(this.b), Mi(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: pd,
  // Deprecated! Use color.formatHex.
  formatHex: pd,
  formatHex8: p1,
  formatRgb: md,
  toString: md
}));
function pd() {
  return `#${cr(this.r)}${cr(this.g)}${cr(this.b)}`;
}
function p1() {
  return `#${cr(this.r)}${cr(this.g)}${cr(this.b)}${cr((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function md() {
  const e = Mi(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${hr(this.r)}, ${hr(this.g)}, ${hr(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Mi(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function hr(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function cr(e) {
  return e = hr(e), (e < 16 ? "0" : "") + e.toString(16);
}
function yd(e, t, r, n) {
  return n <= 0 ? e = t = r = NaN : r <= 0 || r >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new dt(e, t, r, n);
}
function rm(e) {
  if (e instanceof dt) return new dt(e.h, e.s, e.l, e.opacity);
  if (e instanceof In || (e = wn(e)), !e) return new dt();
  if (e instanceof dt) return e;
  e = e.rgb();
  var t = e.r / 255, r = e.g / 255, n = e.b / 255, i = Math.min(t, r, n), a = Math.max(t, r, n), o = NaN, u = a - i, c = (a + i) / 2;
  return u ? (t === a ? o = (r - n) / u + (r < n) * 6 : r === a ? o = (n - t) / u + 2 : o = (t - r) / u + 4, u /= c < 0.5 ? a + i : 2 - a - i, o *= 60) : u = c > 0 && c < 1 ? 0 : o, new dt(o, u, c, e.opacity);
}
function m1(e, t, r, n) {
  return arguments.length === 1 ? rm(e) : new dt(e, t, r, n ?? 1);
}
function dt(e, t, r, n) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +n;
}
Ic(dt, m1, tm(In, {
  brighter(e) {
    return e = e == null ? Di : Math.pow(Di, e), new dt(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? gn : Math.pow(gn, e), new dt(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, r = this.l, n = r + (r < 0.5 ? r : 1 - r) * t, i = 2 * r - n;
    return new Be(
      Ro(e >= 240 ? e - 240 : e + 120, i, n),
      Ro(e, i, n),
      Ro(e < 120 ? e + 240 : e - 120, i, n),
      this.opacity
    );
  },
  clamp() {
    return new dt(gd(this.h), ai(this.s), ai(this.l), Mi(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Mi(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${gd(this.h)}, ${ai(this.s) * 100}%, ${ai(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function gd(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function ai(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Ro(e, t, r) {
  return (e < 60 ? t + (r - t) * e / 60 : e < 180 ? r : e < 240 ? t + (r - t) * (240 - e) / 60 : t) * 255;
}
const Nc = (e) => () => e;
function y1(e, t) {
  return function(r) {
    return e + r * t;
  };
}
function g1(e, t, r) {
  return e = Math.pow(e, r), t = Math.pow(t, r) - e, r = 1 / r, function(n) {
    return Math.pow(e + n * t, r);
  };
}
function b1(e) {
  return (e = +e) == 1 ? nm : function(t, r) {
    return r - t ? g1(t, r, e) : Nc(isNaN(t) ? r : t);
  };
}
function nm(e, t) {
  var r = t - e;
  return r ? y1(e, r) : Nc(isNaN(e) ? t : e);
}
const bd = (function e(t) {
  var r = b1(t);
  function n(i, a) {
    var o = r((i = Ru(i)).r, (a = Ru(a)).r), u = r(i.g, a.g), c = r(i.b, a.b), s = nm(i.opacity, a.opacity);
    return function(l) {
      return i.r = o(l), i.g = u(l), i.b = c(l), i.opacity = s(l), i + "";
    };
  }
  return n.gamma = e, n;
})(1);
function w1(e, t) {
  t || (t = []);
  var r = e ? Math.min(t.length, e.length) : 0, n = t.slice(), i;
  return function(a) {
    for (i = 0; i < r; ++i) n[i] = e[i] * (1 - a) + t[i] * a;
    return n;
  };
}
function x1(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function O1(e, t) {
  var r = t ? t.length : 0, n = e ? Math.min(r, e.length) : 0, i = new Array(n), a = new Array(r), o;
  for (o = 0; o < n; ++o) i[o] = Ur(e[o], t[o]);
  for (; o < r; ++o) a[o] = t[o];
  return function(u) {
    for (o = 0; o < n; ++o) a[o] = i[o](u);
    return a;
  };
}
function P1(e, t) {
  var r = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(n) {
    return r.setTime(e * (1 - n) + t * n), r;
  };
}
function ki(e, t) {
  return e = +e, t = +t, function(r) {
    return e * (1 - r) + t * r;
  };
}
function A1(e, t) {
  var r = {}, n = {}, i;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (i in t)
    i in e ? r[i] = Ur(e[i], t[i]) : n[i] = t[i];
  return function(a) {
    for (i in r) n[i] = r[i](a);
    return n;
  };
}
var Lu = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Lo = new RegExp(Lu.source, "g");
function E1(e) {
  return function() {
    return e;
  };
}
function S1(e) {
  return function(t) {
    return e(t) + "";
  };
}
function _1(e, t) {
  var r = Lu.lastIndex = Lo.lastIndex = 0, n, i, a, o = -1, u = [], c = [];
  for (e = e + "", t = t + ""; (n = Lu.exec(e)) && (i = Lo.exec(t)); )
    (a = i.index) > r && (a = t.slice(r, a), u[o] ? u[o] += a : u[++o] = a), (n = n[0]) === (i = i[0]) ? u[o] ? u[o] += i : u[++o] = i : (u[++o] = null, c.push({ i: o, x: ki(n, i) })), r = Lo.lastIndex;
  return r < t.length && (a = t.slice(r), u[o] ? u[o] += a : u[++o] = a), u.length < 2 ? c[0] ? S1(c[0].x) : E1(t) : (t = c.length, function(s) {
    for (var l = 0, f; l < t; ++l) u[(f = c[l]).i] = f.x(s);
    return u.join("");
  });
}
function Ur(e, t) {
  var r = typeof t, n;
  return t == null || r === "boolean" ? Nc(t) : (r === "number" ? ki : r === "string" ? (n = wn(t)) ? (t = n, bd) : _1 : t instanceof wn ? bd : t instanceof Date ? P1 : x1(t) ? w1 : Array.isArray(t) ? O1 : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? A1 : ki)(e, t);
}
function $c(e, t) {
  return e = +e, t = +t, function(r) {
    return Math.round(e * (1 - r) + t * r);
  };
}
function T1(e, t) {
  t === void 0 && (t = e, e = Ur);
  for (var r = 0, n = t.length - 1, i = t[0], a = new Array(n < 0 ? 0 : n); r < n; ) a[r] = e(i, i = t[++r]);
  return function(o) {
    var u = Math.max(0, Math.min(n - 1, Math.floor(o *= n)));
    return a[u](o - u);
  };
}
function j1(e) {
  return function() {
    return e;
  };
}
function Ii(e) {
  return +e;
}
var wd = [0, 1];
function Ne(e) {
  return e;
}
function Bu(e, t) {
  return (t -= e = +e) ? function(r) {
    return (r - e) / t;
  } : j1(isNaN(t) ? NaN : 0.5);
}
function C1(e, t) {
  var r;
  return e > t && (r = e, e = t, t = r), function(n) {
    return Math.max(e, Math.min(t, n));
  };
}
function D1(e, t, r) {
  var n = e[0], i = e[1], a = t[0], o = t[1];
  return i < n ? (n = Bu(i, n), a = r(o, a)) : (n = Bu(n, i), a = r(a, o)), function(u) {
    return a(n(u));
  };
}
function M1(e, t, r) {
  var n = Math.min(e.length, t.length) - 1, i = new Array(n), a = new Array(n), o = -1;
  for (e[n] < e[0] && (e = e.slice().reverse(), t = t.slice().reverse()); ++o < n; )
    i[o] = Bu(e[o], e[o + 1]), a[o] = r(t[o], t[o + 1]);
  return function(u) {
    var c = kn(e, u, 1, n) - 1;
    return a[c](i[c](u));
  };
}
function Nn(e, t) {
  return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown());
}
function va() {
  var e = wd, t = wd, r = Ur, n, i, a, o = Ne, u, c, s;
  function l() {
    var d = Math.min(e.length, t.length);
    return o !== Ne && (o = C1(e[0], e[d - 1])), u = d > 2 ? M1 : D1, c = s = null, f;
  }
  function f(d) {
    return d == null || isNaN(d = +d) ? a : (c || (c = u(e.map(n), t, r)))(n(o(d)));
  }
  return f.invert = function(d) {
    return o(i((s || (s = u(t, e.map(n), ki)))(d)));
  }, f.domain = function(d) {
    return arguments.length ? (e = Array.from(d, Ii), l()) : e.slice();
  }, f.range = function(d) {
    return arguments.length ? (t = Array.from(d), l()) : t.slice();
  }, f.rangeRound = function(d) {
    return t = Array.from(d), r = $c, l();
  }, f.clamp = function(d) {
    return arguments.length ? (o = d ? !0 : Ne, l()) : o !== Ne;
  }, f.interpolate = function(d) {
    return arguments.length ? (r = d, l()) : r;
  }, f.unknown = function(d) {
    return arguments.length ? (a = d, f) : a;
  }, function(d, v) {
    return n = d, i = v, l();
  };
}
function Rc() {
  return va()(Ne, Ne);
}
function k1(e) {
  return Math.abs(e = Math.round(e)) >= 1e21 ? e.toLocaleString("en").replace(/,/g, "") : e.toString(10);
}
function Ni(e, t) {
  if ((r = (e = t ? e.toExponential(t - 1) : e.toExponential()).indexOf("e")) < 0) return null;
  var r, n = e.slice(0, r);
  return [
    n.length > 1 ? n[0] + n.slice(2) : n,
    +e.slice(r + 1)
  ];
}
function Rr(e) {
  return e = Ni(Math.abs(e)), e ? e[1] : NaN;
}
function I1(e, t) {
  return function(r, n) {
    for (var i = r.length, a = [], o = 0, u = e[0], c = 0; i > 0 && u > 0 && (c + u + 1 > n && (u = Math.max(1, n - c)), a.push(r.substring(i -= u, i + u)), !((c += u + 1) > n)); )
      u = e[o = (o + 1) % e.length];
    return a.reverse().join(t);
  };
}
function N1(e) {
  return function(t) {
    return t.replace(/[0-9]/g, function(r) {
      return e[+r];
    });
  };
}
var $1 = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function xn(e) {
  if (!(t = $1.exec(e))) throw new Error("invalid format: " + e);
  var t;
  return new Lc({
    fill: t[1],
    align: t[2],
    sign: t[3],
    symbol: t[4],
    zero: t[5],
    width: t[6],
    comma: t[7],
    precision: t[8] && t[8].slice(1),
    trim: t[9],
    type: t[10]
  });
}
xn.prototype = Lc.prototype;
function Lc(e) {
  this.fill = e.fill === void 0 ? " " : e.fill + "", this.align = e.align === void 0 ? ">" : e.align + "", this.sign = e.sign === void 0 ? "-" : e.sign + "", this.symbol = e.symbol === void 0 ? "" : e.symbol + "", this.zero = !!e.zero, this.width = e.width === void 0 ? void 0 : +e.width, this.comma = !!e.comma, this.precision = e.precision === void 0 ? void 0 : +e.precision, this.trim = !!e.trim, this.type = e.type === void 0 ? "" : e.type + "";
}
Lc.prototype.toString = function() {
  return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
function R1(e) {
  e: for (var t = e.length, r = 1, n = -1, i; r < t; ++r)
    switch (e[r]) {
      case ".":
        n = i = r;
        break;
      case "0":
        n === 0 && (n = r), i = r;
        break;
      default:
        if (!+e[r]) break e;
        n > 0 && (n = 0);
        break;
    }
  return n > 0 ? e.slice(0, n) + e.slice(i + 1) : e;
}
var im;
function L1(e, t) {
  var r = Ni(e, t);
  if (!r) return e + "";
  var n = r[0], i = r[1], a = i - (im = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1, o = n.length;
  return a === o ? n : a > o ? n + new Array(a - o + 1).join("0") : a > 0 ? n.slice(0, a) + "." + n.slice(a) : "0." + new Array(1 - a).join("0") + Ni(e, Math.max(0, t + a - 1))[0];
}
function xd(e, t) {
  var r = Ni(e, t);
  if (!r) return e + "";
  var n = r[0], i = r[1];
  return i < 0 ? "0." + new Array(-i).join("0") + n : n.length > i + 1 ? n.slice(0, i + 1) + "." + n.slice(i + 1) : n + new Array(i - n.length + 2).join("0");
}
const Od = {
  "%": (e, t) => (e * 100).toFixed(t),
  b: (e) => Math.round(e).toString(2),
  c: (e) => e + "",
  d: k1,
  e: (e, t) => e.toExponential(t),
  f: (e, t) => e.toFixed(t),
  g: (e, t) => e.toPrecision(t),
  o: (e) => Math.round(e).toString(8),
  p: (e, t) => xd(e * 100, t),
  r: xd,
  s: L1,
  X: (e) => Math.round(e).toString(16).toUpperCase(),
  x: (e) => Math.round(e).toString(16)
};
function Pd(e) {
  return e;
}
var Ad = Array.prototype.map, Ed = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
function B1(e) {
  var t = e.grouping === void 0 || e.thousands === void 0 ? Pd : I1(Ad.call(e.grouping, Number), e.thousands + ""), r = e.currency === void 0 ? "" : e.currency[0] + "", n = e.currency === void 0 ? "" : e.currency[1] + "", i = e.decimal === void 0 ? "." : e.decimal + "", a = e.numerals === void 0 ? Pd : N1(Ad.call(e.numerals, String)), o = e.percent === void 0 ? "%" : e.percent + "", u = e.minus === void 0 ? "−" : e.minus + "", c = e.nan === void 0 ? "NaN" : e.nan + "";
  function s(f) {
    f = xn(f);
    var d = f.fill, v = f.align, p = f.sign, h = f.symbol, m = f.zero, y = f.width, w = f.comma, b = f.precision, P = f.trim, O = f.type;
    O === "n" ? (w = !0, O = "g") : Od[O] || (b === void 0 && (b = 12), P = !0, O = "g"), (m || d === "0" && v === "=") && (m = !0, d = "0", v = "=");
    var x = h === "$" ? r : h === "#" && /[boxX]/.test(O) ? "0" + O.toLowerCase() : "", A = h === "$" ? n : /[%p]/.test(O) ? o : "", S = Od[O], C = /[defgprs%]/.test(O);
    b = b === void 0 ? 6 : /[gprs]/.test(O) ? Math.max(1, Math.min(21, b)) : Math.max(0, Math.min(20, b));
    function D(T) {
      var j = x, N = A, $, B, W;
      if (O === "c")
        N = S(T) + N, T = "";
      else {
        T = +T;
        var z = T < 0 || 1 / T < 0;
        if (T = isNaN(T) ? c : S(Math.abs(T), b), P && (T = R1(T)), z && +T == 0 && p !== "+" && (z = !1), j = (z ? p === "(" ? p : u : p === "-" || p === "(" ? "" : p) + j, N = (O === "s" ? Ed[8 + im / 3] : "") + N + (z && p === "(" ? ")" : ""), C) {
          for ($ = -1, B = T.length; ++$ < B; )
            if (W = T.charCodeAt($), 48 > W || W > 57) {
              N = (W === 46 ? i + T.slice($ + 1) : T.slice($)) + N, T = T.slice(0, $);
              break;
            }
        }
      }
      w && !m && (T = t(T, 1 / 0));
      var ve = j.length + T.length + N.length, X = ve < y ? new Array(y - ve + 1).join(d) : "";
      switch (w && m && (T = t(X + T, X.length ? y - N.length : 1 / 0), X = ""), v) {
        case "<":
          T = j + T + N + X;
          break;
        case "=":
          T = j + X + T + N;
          break;
        case "^":
          T = X.slice(0, ve = X.length >> 1) + j + T + N + X.slice(ve);
          break;
        default:
          T = X + j + T + N;
          break;
      }
      return a(T);
    }
    return D.toString = function() {
      return f + "";
    }, D;
  }
  function l(f, d) {
    var v = s((f = xn(f), f.type = "f", f)), p = Math.max(-8, Math.min(8, Math.floor(Rr(d) / 3))) * 3, h = Math.pow(10, -p), m = Ed[8 + p / 3];
    return function(y) {
      return v(h * y) + m;
    };
  }
  return {
    format: s,
    formatPrefix: l
  };
}
var oi, Bc, am;
K1({
  thousands: ",",
  grouping: [3],
  currency: ["$", ""]
});
function K1(e) {
  return oi = B1(e), Bc = oi.format, am = oi.formatPrefix, oi;
}
function z1(e) {
  return Math.max(0, -Rr(Math.abs(e)));
}
function F1(e, t) {
  return Math.max(0, Math.max(-8, Math.min(8, Math.floor(Rr(t) / 3))) * 3 - Rr(Math.abs(e)));
}
function q1(e, t) {
  return e = Math.abs(e), t = Math.abs(t) - e, Math.max(0, Rr(t) - Rr(e)) + 1;
}
function om(e, t, r, n) {
  var i = Nu(e, t, r), a;
  switch (n = xn(n ?? ",f"), n.type) {
    case "s": {
      var o = Math.max(Math.abs(e), Math.abs(t));
      return n.precision == null && !isNaN(a = F1(i, o)) && (n.precision = a), am(n, o);
    }
    case "":
    case "e":
    case "g":
    case "p":
    case "r": {
      n.precision == null && !isNaN(a = q1(i, Math.max(Math.abs(e), Math.abs(t)))) && (n.precision = a - (n.type === "e"));
      break;
    }
    case "f":
    case "%": {
      n.precision == null && !isNaN(a = z1(i)) && (n.precision = a - (n.type === "%") * 2);
      break;
    }
  }
  return Bc(n);
}
function Qt(e) {
  var t = e.domain;
  return e.ticks = function(r) {
    var n = t();
    return ku(n[0], n[n.length - 1], r ?? 10);
  }, e.tickFormat = function(r, n) {
    var i = t();
    return om(i[0], i[i.length - 1], r ?? 10, n);
  }, e.nice = function(r) {
    r == null && (r = 10);
    var n = t(), i = 0, a = n.length - 1, o = n[i], u = n[a], c, s, l = 10;
    for (u < o && (s = o, o = u, u = s, s = i, i = a, a = s); l-- > 0; ) {
      if (s = Iu(o, u, r), s === c)
        return n[i] = o, n[a] = u, t(n);
      if (s > 0)
        o = Math.floor(o / s) * s, u = Math.ceil(u / s) * s;
      else if (s < 0)
        o = Math.ceil(o * s) / s, u = Math.floor(u * s) / s;
      else
        break;
      c = s;
    }
    return e;
  }, e;
}
function um() {
  var e = Rc();
  return e.copy = function() {
    return Nn(e, um());
  }, st.apply(e, arguments), Qt(e);
}
function cm(e) {
  var t;
  function r(n) {
    return n == null || isNaN(n = +n) ? t : n;
  }
  return r.invert = r, r.domain = r.range = function(n) {
    return arguments.length ? (e = Array.from(n, Ii), r) : e.slice();
  }, r.unknown = function(n) {
    return arguments.length ? (t = n, r) : t;
  }, r.copy = function() {
    return cm(e).unknown(t);
  }, e = arguments.length ? Array.from(e, Ii) : [0, 1], Qt(r);
}
function lm(e, t) {
  e = e.slice();
  var r = 0, n = e.length - 1, i = e[r], a = e[n], o;
  return a < i && (o = r, r = n, n = o, o = i, i = a, a = o), e[r] = t.floor(i), e[n] = t.ceil(a), e;
}
function Sd(e) {
  return Math.log(e);
}
function _d(e) {
  return Math.exp(e);
}
function W1(e) {
  return -Math.log(-e);
}
function U1(e) {
  return -Math.exp(-e);
}
function V1(e) {
  return isFinite(e) ? +("1e" + e) : e < 0 ? 0 : e;
}
function Y1(e) {
  return e === 10 ? V1 : e === Math.E ? Math.exp : (t) => Math.pow(e, t);
}
function H1(e) {
  return e === Math.E ? Math.log : e === 10 && Math.log10 || e === 2 && Math.log2 || (e = Math.log(e), (t) => Math.log(t) / e);
}
function Td(e) {
  return (t, r) => -e(-t, r);
}
function Kc(e) {
  const t = e(Sd, _d), r = t.domain;
  let n = 10, i, a;
  function o() {
    return i = H1(n), a = Y1(n), r()[0] < 0 ? (i = Td(i), a = Td(a), e(W1, U1)) : e(Sd, _d), t;
  }
  return t.base = function(u) {
    return arguments.length ? (n = +u, o()) : n;
  }, t.domain = function(u) {
    return arguments.length ? (r(u), o()) : r();
  }, t.ticks = (u) => {
    const c = r();
    let s = c[0], l = c[c.length - 1];
    const f = l < s;
    f && ([s, l] = [l, s]);
    let d = i(s), v = i(l), p, h;
    const m = u == null ? 10 : +u;
    let y = [];
    if (!(n % 1) && v - d < m) {
      if (d = Math.floor(d), v = Math.ceil(v), s > 0) {
        for (; d <= v; ++d)
          for (p = 1; p < n; ++p)
            if (h = d < 0 ? p / a(-d) : p * a(d), !(h < s)) {
              if (h > l) break;
              y.push(h);
            }
      } else for (; d <= v; ++d)
        for (p = n - 1; p >= 1; --p)
          if (h = d > 0 ? p / a(-d) : p * a(d), !(h < s)) {
            if (h > l) break;
            y.push(h);
          }
      y.length * 2 < m && (y = ku(s, l, m));
    } else
      y = ku(d, v, Math.min(v - d, m)).map(a);
    return f ? y.reverse() : y;
  }, t.tickFormat = (u, c) => {
    if (u == null && (u = 10), c == null && (c = n === 10 ? "s" : ","), typeof c != "function" && (!(n % 1) && (c = xn(c)).precision == null && (c.trim = !0), c = Bc(c)), u === 1 / 0) return c;
    const s = Math.max(1, n * u / t.ticks().length);
    return (l) => {
      let f = l / a(Math.round(i(l)));
      return f * n < n - 0.5 && (f *= n), f <= s ? c(l) : "";
    };
  }, t.nice = () => r(lm(r(), {
    floor: (u) => a(Math.floor(i(u))),
    ceil: (u) => a(Math.ceil(i(u)))
  })), t;
}
function sm() {
  const e = Kc(va()).domain([1, 10]);
  return e.copy = () => Nn(e, sm()).base(e.base()), st.apply(e, arguments), e;
}
function jd(e) {
  return function(t) {
    return Math.sign(t) * Math.log1p(Math.abs(t / e));
  };
}
function Cd(e) {
  return function(t) {
    return Math.sign(t) * Math.expm1(Math.abs(t)) * e;
  };
}
function zc(e) {
  var t = 1, r = e(jd(t), Cd(t));
  return r.constant = function(n) {
    return arguments.length ? e(jd(t = +n), Cd(t)) : t;
  }, Qt(r);
}
function fm() {
  var e = zc(va());
  return e.copy = function() {
    return Nn(e, fm()).constant(e.constant());
  }, st.apply(e, arguments);
}
function Dd(e) {
  return function(t) {
    return t < 0 ? -Math.pow(-t, e) : Math.pow(t, e);
  };
}
function G1(e) {
  return e < 0 ? -Math.sqrt(-e) : Math.sqrt(e);
}
function X1(e) {
  return e < 0 ? -e * e : e * e;
}
function Fc(e) {
  var t = e(Ne, Ne), r = 1;
  function n() {
    return r === 1 ? e(Ne, Ne) : r === 0.5 ? e(G1, X1) : e(Dd(r), Dd(1 / r));
  }
  return t.exponent = function(i) {
    return arguments.length ? (r = +i, n()) : r;
  }, Qt(t);
}
function qc() {
  var e = Fc(va());
  return e.copy = function() {
    return Nn(e, qc()).exponent(e.exponent());
  }, st.apply(e, arguments), e;
}
function Z1() {
  return qc.apply(null, arguments).exponent(0.5);
}
function Md(e) {
  return Math.sign(e) * e * e;
}
function Q1(e) {
  return Math.sign(e) * Math.sqrt(Math.abs(e));
}
function dm() {
  var e = Rc(), t = [0, 1], r = !1, n;
  function i(a) {
    var o = Q1(e(a));
    return isNaN(o) ? n : r ? Math.round(o) : o;
  }
  return i.invert = function(a) {
    return e.invert(Md(a));
  }, i.domain = function(a) {
    return arguments.length ? (e.domain(a), i) : e.domain();
  }, i.range = function(a) {
    return arguments.length ? (e.range((t = Array.from(a, Ii)).map(Md)), i) : t.slice();
  }, i.rangeRound = function(a) {
    return i.range(a).round(!0);
  }, i.round = function(a) {
    return arguments.length ? (r = !!a, i) : r;
  }, i.clamp = function(a) {
    return arguments.length ? (e.clamp(a), i) : e.clamp();
  }, i.unknown = function(a) {
    return arguments.length ? (n = a, i) : n;
  }, i.copy = function() {
    return dm(e.domain(), t).round(r).clamp(e.clamp()).unknown(n);
  }, st.apply(i, arguments), Qt(i);
}
function vm() {
  var e = [], t = [], r = [], n;
  function i() {
    var o = 0, u = Math.max(1, t.length);
    for (r = new Array(u - 1); ++o < u; ) r[o - 1] = r1(e, o / u);
    return a;
  }
  function a(o) {
    return o == null || isNaN(o = +o) ? n : t[kn(r, o)];
  }
  return a.invertExtent = function(o) {
    var u = t.indexOf(o);
    return u < 0 ? [NaN, NaN] : [
      u > 0 ? r[u - 1] : e[0],
      u < r.length ? r[u] : e[e.length - 1]
    ];
  }, a.domain = function(o) {
    if (!arguments.length) return e.slice();
    e = [];
    for (let u of o) u != null && !isNaN(u = +u) && e.push(u);
    return e.sort(qt), i();
  }, a.range = function(o) {
    return arguments.length ? (t = Array.from(o), i()) : t.slice();
  }, a.unknown = function(o) {
    return arguments.length ? (n = o, a) : n;
  }, a.quantiles = function() {
    return r.slice();
  }, a.copy = function() {
    return vm().domain(e).range(t).unknown(n);
  }, st.apply(a, arguments);
}
function hm() {
  var e = 0, t = 1, r = 1, n = [0.5], i = [0, 1], a;
  function o(c) {
    return c != null && c <= c ? i[kn(n, c, 0, r)] : a;
  }
  function u() {
    var c = -1;
    for (n = new Array(r); ++c < r; ) n[c] = ((c + 1) * t - (c - r) * e) / (r + 1);
    return o;
  }
  return o.domain = function(c) {
    return arguments.length ? ([e, t] = c, e = +e, t = +t, u()) : [e, t];
  }, o.range = function(c) {
    return arguments.length ? (r = (i = Array.from(c)).length - 1, u()) : i.slice();
  }, o.invertExtent = function(c) {
    var s = i.indexOf(c);
    return s < 0 ? [NaN, NaN] : s < 1 ? [e, n[0]] : s >= r ? [n[r - 1], t] : [n[s - 1], n[s]];
  }, o.unknown = function(c) {
    return arguments.length && (a = c), o;
  }, o.thresholds = function() {
    return n.slice();
  }, o.copy = function() {
    return hm().domain([e, t]).range(i).unknown(a);
  }, st.apply(Qt(o), arguments);
}
function pm() {
  var e = [0.5], t = [0, 1], r, n = 1;
  function i(a) {
    return a != null && a <= a ? t[kn(e, a, 0, n)] : r;
  }
  return i.domain = function(a) {
    return arguments.length ? (e = Array.from(a), n = Math.min(e.length, t.length - 1), i) : e.slice();
  }, i.range = function(a) {
    return arguments.length ? (t = Array.from(a), n = Math.min(e.length, t.length - 1), i) : t.slice();
  }, i.invertExtent = function(a) {
    var o = t.indexOf(a);
    return [e[o - 1], e[o]];
  }, i.unknown = function(a) {
    return arguments.length ? (r = a, i) : r;
  }, i.copy = function() {
    return pm().domain(e).range(t).unknown(r);
  }, st.apply(i, arguments);
}
const Bo = /* @__PURE__ */ new Date(), Ko = /* @__PURE__ */ new Date();
function xe(e, t, r, n) {
  function i(a) {
    return e(a = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+a)), a;
  }
  return i.floor = (a) => (e(a = /* @__PURE__ */ new Date(+a)), a), i.ceil = (a) => (e(a = new Date(a - 1)), t(a, 1), e(a), a), i.round = (a) => {
    const o = i(a), u = i.ceil(a);
    return a - o < u - a ? o : u;
  }, i.offset = (a, o) => (t(a = /* @__PURE__ */ new Date(+a), o == null ? 1 : Math.floor(o)), a), i.range = (a, o, u) => {
    const c = [];
    if (a = i.ceil(a), u = u == null ? 1 : Math.floor(u), !(a < o) || !(u > 0)) return c;
    let s;
    do
      c.push(s = /* @__PURE__ */ new Date(+a)), t(a, u), e(a);
    while (s < a && a < o);
    return c;
  }, i.filter = (a) => xe((o) => {
    if (o >= o) for (; e(o), !a(o); ) o.setTime(o - 1);
  }, (o, u) => {
    if (o >= o)
      if (u < 0) for (; ++u <= 0; )
        for (; t(o, -1), !a(o); )
          ;
      else for (; --u >= 0; )
        for (; t(o, 1), !a(o); )
          ;
  }), r && (i.count = (a, o) => (Bo.setTime(+a), Ko.setTime(+o), e(Bo), e(Ko), Math.floor(r(Bo, Ko))), i.every = (a) => (a = Math.floor(a), !isFinite(a) || !(a > 0) ? null : a > 1 ? i.filter(n ? (o) => n(o) % a === 0 : (o) => i.count(0, o) % a === 0) : i)), i;
}
const $i = xe(() => {
}, (e, t) => {
  e.setTime(+e + t);
}, (e, t) => t - e);
$i.every = (e) => (e = Math.floor(e), !isFinite(e) || !(e > 0) ? null : e > 1 ? xe((t) => {
  t.setTime(Math.floor(t / e) * e);
}, (t, r) => {
  t.setTime(+t + r * e);
}, (t, r) => (r - t) / e) : $i);
$i.range;
const At = 1e3, ot = At * 60, Et = ot * 60, jt = Et * 24, Wc = jt * 7, kd = jt * 30, zo = jt * 365, lr = xe((e) => {
  e.setTime(e - e.getMilliseconds());
}, (e, t) => {
  e.setTime(+e + t * At);
}, (e, t) => (t - e) / At, (e) => e.getUTCSeconds());
lr.range;
const Uc = xe((e) => {
  e.setTime(e - e.getMilliseconds() - e.getSeconds() * At);
}, (e, t) => {
  e.setTime(+e + t * ot);
}, (e, t) => (t - e) / ot, (e) => e.getMinutes());
Uc.range;
const Vc = xe((e) => {
  e.setUTCSeconds(0, 0);
}, (e, t) => {
  e.setTime(+e + t * ot);
}, (e, t) => (t - e) / ot, (e) => e.getUTCMinutes());
Vc.range;
const Yc = xe((e) => {
  e.setTime(e - e.getMilliseconds() - e.getSeconds() * At - e.getMinutes() * ot);
}, (e, t) => {
  e.setTime(+e + t * Et);
}, (e, t) => (t - e) / Et, (e) => e.getHours());
Yc.range;
const Hc = xe((e) => {
  e.setUTCMinutes(0, 0, 0);
}, (e, t) => {
  e.setTime(+e + t * Et);
}, (e, t) => (t - e) / Et, (e) => e.getUTCHours());
Hc.range;
const $n = xe(
  (e) => e.setHours(0, 0, 0, 0),
  (e, t) => e.setDate(e.getDate() + t),
  (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * ot) / jt,
  (e) => e.getDate() - 1
);
$n.range;
const ha = xe((e) => {
  e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / jt, (e) => e.getUTCDate() - 1);
ha.range;
const mm = xe((e) => {
  e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / jt, (e) => Math.floor(e / jt));
mm.range;
function Or(e) {
  return xe((t) => {
    t.setDate(t.getDate() - (t.getDay() + 7 - e) % 7), t.setHours(0, 0, 0, 0);
  }, (t, r) => {
    t.setDate(t.getDate() + r * 7);
  }, (t, r) => (r - t - (r.getTimezoneOffset() - t.getTimezoneOffset()) * ot) / Wc);
}
const pa = Or(0), Ri = Or(1), J1 = Or(2), eA = Or(3), Lr = Or(4), tA = Or(5), rA = Or(6);
pa.range;
Ri.range;
J1.range;
eA.range;
Lr.range;
tA.range;
rA.range;
function Pr(e) {
  return xe((t) => {
    t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e) % 7), t.setUTCHours(0, 0, 0, 0);
  }, (t, r) => {
    t.setUTCDate(t.getUTCDate() + r * 7);
  }, (t, r) => (r - t) / Wc);
}
const ma = Pr(0), Li = Pr(1), nA = Pr(2), iA = Pr(3), Br = Pr(4), aA = Pr(5), oA = Pr(6);
ma.range;
Li.range;
nA.range;
iA.range;
Br.range;
aA.range;
oA.range;
const Gc = xe((e) => {
  e.setDate(1), e.setHours(0, 0, 0, 0);
}, (e, t) => {
  e.setMonth(e.getMonth() + t);
}, (e, t) => t.getMonth() - e.getMonth() + (t.getFullYear() - e.getFullYear()) * 12, (e) => e.getMonth());
Gc.range;
const Xc = xe((e) => {
  e.setUTCDate(1), e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCMonth(e.getUTCMonth() + t);
}, (e, t) => t.getUTCMonth() - e.getUTCMonth() + (t.getUTCFullYear() - e.getUTCFullYear()) * 12, (e) => e.getUTCMonth());
Xc.range;
const Ct = xe((e) => {
  e.setMonth(0, 1), e.setHours(0, 0, 0, 0);
}, (e, t) => {
  e.setFullYear(e.getFullYear() + t);
}, (e, t) => t.getFullYear() - e.getFullYear(), (e) => e.getFullYear());
Ct.every = (e) => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : xe((t) => {
  t.setFullYear(Math.floor(t.getFullYear() / e) * e), t.setMonth(0, 1), t.setHours(0, 0, 0, 0);
}, (t, r) => {
  t.setFullYear(t.getFullYear() + r * e);
});
Ct.range;
const Dt = xe((e) => {
  e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCFullYear(e.getUTCFullYear() + t);
}, (e, t) => t.getUTCFullYear() - e.getUTCFullYear(), (e) => e.getUTCFullYear());
Dt.every = (e) => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : xe((t) => {
  t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e), t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0);
}, (t, r) => {
  t.setUTCFullYear(t.getUTCFullYear() + r * e);
});
Dt.range;
function ym(e, t, r, n, i, a) {
  const o = [
    [lr, 1, At],
    [lr, 5, 5 * At],
    [lr, 15, 15 * At],
    [lr, 30, 30 * At],
    [a, 1, ot],
    [a, 5, 5 * ot],
    [a, 15, 15 * ot],
    [a, 30, 30 * ot],
    [i, 1, Et],
    [i, 3, 3 * Et],
    [i, 6, 6 * Et],
    [i, 12, 12 * Et],
    [n, 1, jt],
    [n, 2, 2 * jt],
    [r, 1, Wc],
    [t, 1, kd],
    [t, 3, 3 * kd],
    [e, 1, zo]
  ];
  function u(s, l, f) {
    const d = l < s;
    d && ([s, l] = [l, s]);
    const v = f && typeof f.range == "function" ? f : c(s, l, f), p = v ? v.range(s, +l + 1) : [];
    return d ? p.reverse() : p;
  }
  function c(s, l, f) {
    const d = Math.abs(l - s) / f, v = Dc(([, , m]) => m).right(o, d);
    if (v === o.length) return e.every(Nu(s / zo, l / zo, f));
    if (v === 0) return $i.every(Math.max(Nu(s, l, f), 1));
    const [p, h] = o[d / o[v - 1][2] < o[v][2] / d ? v - 1 : v];
    return p.every(h);
  }
  return [u, c];
}
const [uA, cA] = ym(Dt, Xc, ma, mm, Hc, Vc), [lA, sA] = ym(Ct, Gc, pa, $n, Yc, Uc);
function Fo(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(-1, e.m, e.d, e.H, e.M, e.S, e.L);
    return t.setFullYear(e.y), t;
  }
  return new Date(e.y, e.m, e.d, e.H, e.M, e.S, e.L);
}
function qo(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(Date.UTC(-1, e.m, e.d, e.H, e.M, e.S, e.L));
    return t.setUTCFullYear(e.y), t;
  }
  return new Date(Date.UTC(e.y, e.m, e.d, e.H, e.M, e.S, e.L));
}
function an(e, t, r) {
  return { y: e, m: t, d: r, H: 0, M: 0, S: 0, L: 0 };
}
function fA(e) {
  var t = e.dateTime, r = e.date, n = e.time, i = e.periods, a = e.days, o = e.shortDays, u = e.months, c = e.shortMonths, s = on(i), l = un(i), f = on(a), d = un(a), v = on(o), p = un(o), h = on(u), m = un(u), y = on(c), w = un(c), b = {
    a: z,
    A: ve,
    b: X,
    B: ft,
    c: null,
    d: Bd,
    e: Bd,
    f: IA,
    g: WA,
    G: VA,
    H: DA,
    I: MA,
    j: kA,
    L: gm,
    m: NA,
    M: $A,
    p: Er,
    q: K,
    Q: Fd,
    s: qd,
    S: RA,
    u: LA,
    U: BA,
    V: KA,
    w: zA,
    W: FA,
    x: null,
    X: null,
    y: qA,
    Y: UA,
    Z: YA,
    "%": zd
  }, P = {
    a: Da,
    A: Ma,
    b: et,
    B: rb,
    c: null,
    d: Kd,
    e: Kd,
    f: ZA,
    g: uE,
    G: lE,
    H: HA,
    I: GA,
    j: XA,
    L: wm,
    m: QA,
    M: JA,
    p: nb,
    q: ib,
    Q: Fd,
    s: qd,
    S: eE,
    u: tE,
    U: rE,
    V: nE,
    w: iE,
    W: aE,
    x: null,
    X: null,
    y: oE,
    Y: cE,
    Z: sE,
    "%": zd
  }, O = {
    a: D,
    A: T,
    b: j,
    B: N,
    c: $,
    d: Rd,
    e: Rd,
    f: _A,
    g: $d,
    G: Nd,
    H: Ld,
    I: Ld,
    j: PA,
    L: SA,
    m: OA,
    M: AA,
    p: C,
    q: xA,
    Q: jA,
    s: CA,
    S: EA,
    u: mA,
    U: yA,
    V: gA,
    w: pA,
    W: bA,
    x: B,
    X: W,
    y: $d,
    Y: Nd,
    Z: wA,
    "%": TA
  };
  b.x = x(r, b), b.X = x(n, b), b.c = x(t, b), P.x = x(r, P), P.X = x(n, P), P.c = x(t, P);
  function x(k, F) {
    return function(U) {
      var _ = [], $e = -1, ee = 0, Fe = k.length, qe, tr, os;
      for (U instanceof Date || (U = /* @__PURE__ */ new Date(+U)); ++$e < Fe; )
        k.charCodeAt($e) === 37 && (_.push(k.slice(ee, $e)), (tr = Id[qe = k.charAt(++$e)]) != null ? qe = k.charAt(++$e) : tr = qe === "e" ? " " : "0", (os = F[qe]) && (qe = os(U, tr)), _.push(qe), ee = $e + 1);
      return _.push(k.slice(ee, $e)), _.join("");
    };
  }
  function A(k, F) {
    return function(U) {
      var _ = an(1900, void 0, 1), $e = S(_, k, U += "", 0), ee, Fe;
      if ($e != U.length) return null;
      if ("Q" in _) return new Date(_.Q);
      if ("s" in _) return new Date(_.s * 1e3 + ("L" in _ ? _.L : 0));
      if (F && !("Z" in _) && (_.Z = 0), "p" in _ && (_.H = _.H % 12 + _.p * 12), _.m === void 0 && (_.m = "q" in _ ? _.q : 0), "V" in _) {
        if (_.V < 1 || _.V > 53) return null;
        "w" in _ || (_.w = 1), "Z" in _ ? (ee = qo(an(_.y, 0, 1)), Fe = ee.getUTCDay(), ee = Fe > 4 || Fe === 0 ? Li.ceil(ee) : Li(ee), ee = ha.offset(ee, (_.V - 1) * 7), _.y = ee.getUTCFullYear(), _.m = ee.getUTCMonth(), _.d = ee.getUTCDate() + (_.w + 6) % 7) : (ee = Fo(an(_.y, 0, 1)), Fe = ee.getDay(), ee = Fe > 4 || Fe === 0 ? Ri.ceil(ee) : Ri(ee), ee = $n.offset(ee, (_.V - 1) * 7), _.y = ee.getFullYear(), _.m = ee.getMonth(), _.d = ee.getDate() + (_.w + 6) % 7);
      } else ("W" in _ || "U" in _) && ("w" in _ || (_.w = "u" in _ ? _.u % 7 : "W" in _ ? 1 : 0), Fe = "Z" in _ ? qo(an(_.y, 0, 1)).getUTCDay() : Fo(an(_.y, 0, 1)).getDay(), _.m = 0, _.d = "W" in _ ? (_.w + 6) % 7 + _.W * 7 - (Fe + 5) % 7 : _.w + _.U * 7 - (Fe + 6) % 7);
      return "Z" in _ ? (_.H += _.Z / 100 | 0, _.M += _.Z % 100, qo(_)) : Fo(_);
    };
  }
  function S(k, F, U, _) {
    for (var $e = 0, ee = F.length, Fe = U.length, qe, tr; $e < ee; ) {
      if (_ >= Fe) return -1;
      if (qe = F.charCodeAt($e++), qe === 37) {
        if (qe = F.charAt($e++), tr = O[qe in Id ? F.charAt($e++) : qe], !tr || (_ = tr(k, U, _)) < 0) return -1;
      } else if (qe != U.charCodeAt(_++))
        return -1;
    }
    return _;
  }
  function C(k, F, U) {
    var _ = s.exec(F.slice(U));
    return _ ? (k.p = l.get(_[0].toLowerCase()), U + _[0].length) : -1;
  }
  function D(k, F, U) {
    var _ = v.exec(F.slice(U));
    return _ ? (k.w = p.get(_[0].toLowerCase()), U + _[0].length) : -1;
  }
  function T(k, F, U) {
    var _ = f.exec(F.slice(U));
    return _ ? (k.w = d.get(_[0].toLowerCase()), U + _[0].length) : -1;
  }
  function j(k, F, U) {
    var _ = y.exec(F.slice(U));
    return _ ? (k.m = w.get(_[0].toLowerCase()), U + _[0].length) : -1;
  }
  function N(k, F, U) {
    var _ = h.exec(F.slice(U));
    return _ ? (k.m = m.get(_[0].toLowerCase()), U + _[0].length) : -1;
  }
  function $(k, F, U) {
    return S(k, t, F, U);
  }
  function B(k, F, U) {
    return S(k, r, F, U);
  }
  function W(k, F, U) {
    return S(k, n, F, U);
  }
  function z(k) {
    return o[k.getDay()];
  }
  function ve(k) {
    return a[k.getDay()];
  }
  function X(k) {
    return c[k.getMonth()];
  }
  function ft(k) {
    return u[k.getMonth()];
  }
  function Er(k) {
    return i[+(k.getHours() >= 12)];
  }
  function K(k) {
    return 1 + ~~(k.getMonth() / 3);
  }
  function Da(k) {
    return o[k.getUTCDay()];
  }
  function Ma(k) {
    return a[k.getUTCDay()];
  }
  function et(k) {
    return c[k.getUTCMonth()];
  }
  function rb(k) {
    return u[k.getUTCMonth()];
  }
  function nb(k) {
    return i[+(k.getUTCHours() >= 12)];
  }
  function ib(k) {
    return 1 + ~~(k.getUTCMonth() / 3);
  }
  return {
    format: function(k) {
      var F = x(k += "", b);
      return F.toString = function() {
        return k;
      }, F;
    },
    parse: function(k) {
      var F = A(k += "", !1);
      return F.toString = function() {
        return k;
      }, F;
    },
    utcFormat: function(k) {
      var F = x(k += "", P);
      return F.toString = function() {
        return k;
      }, F;
    },
    utcParse: function(k) {
      var F = A(k += "", !0);
      return F.toString = function() {
        return k;
      }, F;
    }
  };
}
var Id = { "-": "", _: " ", 0: "0" }, Ee = /^\s*\d+/, dA = /^%/, vA = /[\\^$*+?|[\]().{}]/g;
function Y(e, t, r) {
  var n = e < 0 ? "-" : "", i = (n ? -e : e) + "", a = i.length;
  return n + (a < r ? new Array(r - a + 1).join(t) + i : i);
}
function hA(e) {
  return e.replace(vA, "\\$&");
}
function on(e) {
  return new RegExp("^(?:" + e.map(hA).join("|") + ")", "i");
}
function un(e) {
  return new Map(e.map((t, r) => [t.toLowerCase(), r]));
}
function pA(e, t, r) {
  var n = Ee.exec(t.slice(r, r + 1));
  return n ? (e.w = +n[0], r + n[0].length) : -1;
}
function mA(e, t, r) {
  var n = Ee.exec(t.slice(r, r + 1));
  return n ? (e.u = +n[0], r + n[0].length) : -1;
}
function yA(e, t, r) {
  var n = Ee.exec(t.slice(r, r + 2));
  return n ? (e.U = +n[0], r + n[0].length) : -1;
}
function gA(e, t, r) {
  var n = Ee.exec(t.slice(r, r + 2));
  return n ? (e.V = +n[0], r + n[0].length) : -1;
}
function bA(e, t, r) {
  var n = Ee.exec(t.slice(r, r + 2));
  return n ? (e.W = +n[0], r + n[0].length) : -1;
}
function Nd(e, t, r) {
  var n = Ee.exec(t.slice(r, r + 4));
  return n ? (e.y = +n[0], r + n[0].length) : -1;
}
function $d(e, t, r) {
  var n = Ee.exec(t.slice(r, r + 2));
  return n ? (e.y = +n[0] + (+n[0] > 68 ? 1900 : 2e3), r + n[0].length) : -1;
}
function wA(e, t, r) {
  var n = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(r, r + 6));
  return n ? (e.Z = n[1] ? 0 : -(n[2] + (n[3] || "00")), r + n[0].length) : -1;
}
function xA(e, t, r) {
  var n = Ee.exec(t.slice(r, r + 1));
  return n ? (e.q = n[0] * 3 - 3, r + n[0].length) : -1;
}
function OA(e, t, r) {
  var n = Ee.exec(t.slice(r, r + 2));
  return n ? (e.m = n[0] - 1, r + n[0].length) : -1;
}
function Rd(e, t, r) {
  var n = Ee.exec(t.slice(r, r + 2));
  return n ? (e.d = +n[0], r + n[0].length) : -1;
}
function PA(e, t, r) {
  var n = Ee.exec(t.slice(r, r + 3));
  return n ? (e.m = 0, e.d = +n[0], r + n[0].length) : -1;
}
function Ld(e, t, r) {
  var n = Ee.exec(t.slice(r, r + 2));
  return n ? (e.H = +n[0], r + n[0].length) : -1;
}
function AA(e, t, r) {
  var n = Ee.exec(t.slice(r, r + 2));
  return n ? (e.M = +n[0], r + n[0].length) : -1;
}
function EA(e, t, r) {
  var n = Ee.exec(t.slice(r, r + 2));
  return n ? (e.S = +n[0], r + n[0].length) : -1;
}
function SA(e, t, r) {
  var n = Ee.exec(t.slice(r, r + 3));
  return n ? (e.L = +n[0], r + n[0].length) : -1;
}
function _A(e, t, r) {
  var n = Ee.exec(t.slice(r, r + 6));
  return n ? (e.L = Math.floor(n[0] / 1e3), r + n[0].length) : -1;
}
function TA(e, t, r) {
  var n = dA.exec(t.slice(r, r + 1));
  return n ? r + n[0].length : -1;
}
function jA(e, t, r) {
  var n = Ee.exec(t.slice(r));
  return n ? (e.Q = +n[0], r + n[0].length) : -1;
}
function CA(e, t, r) {
  var n = Ee.exec(t.slice(r));
  return n ? (e.s = +n[0], r + n[0].length) : -1;
}
function Bd(e, t) {
  return Y(e.getDate(), t, 2);
}
function DA(e, t) {
  return Y(e.getHours(), t, 2);
}
function MA(e, t) {
  return Y(e.getHours() % 12 || 12, t, 2);
}
function kA(e, t) {
  return Y(1 + $n.count(Ct(e), e), t, 3);
}
function gm(e, t) {
  return Y(e.getMilliseconds(), t, 3);
}
function IA(e, t) {
  return gm(e, t) + "000";
}
function NA(e, t) {
  return Y(e.getMonth() + 1, t, 2);
}
function $A(e, t) {
  return Y(e.getMinutes(), t, 2);
}
function RA(e, t) {
  return Y(e.getSeconds(), t, 2);
}
function LA(e) {
  var t = e.getDay();
  return t === 0 ? 7 : t;
}
function BA(e, t) {
  return Y(pa.count(Ct(e) - 1, e), t, 2);
}
function bm(e) {
  var t = e.getDay();
  return t >= 4 || t === 0 ? Lr(e) : Lr.ceil(e);
}
function KA(e, t) {
  return e = bm(e), Y(Lr.count(Ct(e), e) + (Ct(e).getDay() === 4), t, 2);
}
function zA(e) {
  return e.getDay();
}
function FA(e, t) {
  return Y(Ri.count(Ct(e) - 1, e), t, 2);
}
function qA(e, t) {
  return Y(e.getFullYear() % 100, t, 2);
}
function WA(e, t) {
  return e = bm(e), Y(e.getFullYear() % 100, t, 2);
}
function UA(e, t) {
  return Y(e.getFullYear() % 1e4, t, 4);
}
function VA(e, t) {
  var r = e.getDay();
  return e = r >= 4 || r === 0 ? Lr(e) : Lr.ceil(e), Y(e.getFullYear() % 1e4, t, 4);
}
function YA(e) {
  var t = e.getTimezoneOffset();
  return (t > 0 ? "-" : (t *= -1, "+")) + Y(t / 60 | 0, "0", 2) + Y(t % 60, "0", 2);
}
function Kd(e, t) {
  return Y(e.getUTCDate(), t, 2);
}
function HA(e, t) {
  return Y(e.getUTCHours(), t, 2);
}
function GA(e, t) {
  return Y(e.getUTCHours() % 12 || 12, t, 2);
}
function XA(e, t) {
  return Y(1 + ha.count(Dt(e), e), t, 3);
}
function wm(e, t) {
  return Y(e.getUTCMilliseconds(), t, 3);
}
function ZA(e, t) {
  return wm(e, t) + "000";
}
function QA(e, t) {
  return Y(e.getUTCMonth() + 1, t, 2);
}
function JA(e, t) {
  return Y(e.getUTCMinutes(), t, 2);
}
function eE(e, t) {
  return Y(e.getUTCSeconds(), t, 2);
}
function tE(e) {
  var t = e.getUTCDay();
  return t === 0 ? 7 : t;
}
function rE(e, t) {
  return Y(ma.count(Dt(e) - 1, e), t, 2);
}
function xm(e) {
  var t = e.getUTCDay();
  return t >= 4 || t === 0 ? Br(e) : Br.ceil(e);
}
function nE(e, t) {
  return e = xm(e), Y(Br.count(Dt(e), e) + (Dt(e).getUTCDay() === 4), t, 2);
}
function iE(e) {
  return e.getUTCDay();
}
function aE(e, t) {
  return Y(Li.count(Dt(e) - 1, e), t, 2);
}
function oE(e, t) {
  return Y(e.getUTCFullYear() % 100, t, 2);
}
function uE(e, t) {
  return e = xm(e), Y(e.getUTCFullYear() % 100, t, 2);
}
function cE(e, t) {
  return Y(e.getUTCFullYear() % 1e4, t, 4);
}
function lE(e, t) {
  var r = e.getUTCDay();
  return e = r >= 4 || r === 0 ? Br(e) : Br.ceil(e), Y(e.getUTCFullYear() % 1e4, t, 4);
}
function sE() {
  return "+0000";
}
function zd() {
  return "%";
}
function Fd(e) {
  return +e;
}
function qd(e) {
  return Math.floor(+e / 1e3);
}
var Sr, Om, Pm;
fE({
  dateTime: "%x, %X",
  date: "%-m/%-d/%Y",
  time: "%-I:%M:%S %p",
  periods: ["AM", "PM"],
  days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
});
function fE(e) {
  return Sr = fA(e), Om = Sr.format, Sr.parse, Pm = Sr.utcFormat, Sr.utcParse, Sr;
}
function dE(e) {
  return new Date(e);
}
function vE(e) {
  return e instanceof Date ? +e : +/* @__PURE__ */ new Date(+e);
}
function Zc(e, t, r, n, i, a, o, u, c, s) {
  var l = Rc(), f = l.invert, d = l.domain, v = s(".%L"), p = s(":%S"), h = s("%I:%M"), m = s("%I %p"), y = s("%a %d"), w = s("%b %d"), b = s("%B"), P = s("%Y");
  function O(x) {
    return (c(x) < x ? v : u(x) < x ? p : o(x) < x ? h : a(x) < x ? m : n(x) < x ? i(x) < x ? y : w : r(x) < x ? b : P)(x);
  }
  return l.invert = function(x) {
    return new Date(f(x));
  }, l.domain = function(x) {
    return arguments.length ? d(Array.from(x, vE)) : d().map(dE);
  }, l.ticks = function(x) {
    var A = d();
    return e(A[0], A[A.length - 1], x ?? 10);
  }, l.tickFormat = function(x, A) {
    return A == null ? O : s(A);
  }, l.nice = function(x) {
    var A = d();
    return (!x || typeof x.range != "function") && (x = t(A[0], A[A.length - 1], x ?? 10)), x ? d(lm(A, x)) : l;
  }, l.copy = function() {
    return Nn(l, Zc(e, t, r, n, i, a, o, u, c, s));
  }, l;
}
function hE() {
  return st.apply(Zc(lA, sA, Ct, Gc, pa, $n, Yc, Uc, lr, Om).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments);
}
function pE() {
  return st.apply(Zc(uA, cA, Dt, Xc, ma, ha, Hc, Vc, lr, Pm).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments);
}
function ya() {
  var e = 0, t = 1, r, n, i, a, o = Ne, u = !1, c;
  function s(f) {
    return f == null || isNaN(f = +f) ? c : o(i === 0 ? 0.5 : (f = (a(f) - r) * i, u ? Math.max(0, Math.min(1, f)) : f));
  }
  s.domain = function(f) {
    return arguments.length ? ([e, t] = f, r = a(e = +e), n = a(t = +t), i = r === n ? 0 : 1 / (n - r), s) : [e, t];
  }, s.clamp = function(f) {
    return arguments.length ? (u = !!f, s) : u;
  }, s.interpolator = function(f) {
    return arguments.length ? (o = f, s) : o;
  };
  function l(f) {
    return function(d) {
      var v, p;
      return arguments.length ? ([v, p] = d, o = f(v, p), s) : [o(0), o(1)];
    };
  }
  return s.range = l(Ur), s.rangeRound = l($c), s.unknown = function(f) {
    return arguments.length ? (c = f, s) : c;
  }, function(f) {
    return a = f, r = f(e), n = f(t), i = r === n ? 0 : 1 / (n - r), s;
  };
}
function Jt(e, t) {
  return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown());
}
function Am() {
  var e = Qt(ya()(Ne));
  return e.copy = function() {
    return Jt(e, Am());
  }, Nt.apply(e, arguments);
}
function Em() {
  var e = Kc(ya()).domain([1, 10]);
  return e.copy = function() {
    return Jt(e, Em()).base(e.base());
  }, Nt.apply(e, arguments);
}
function Sm() {
  var e = zc(ya());
  return e.copy = function() {
    return Jt(e, Sm()).constant(e.constant());
  }, Nt.apply(e, arguments);
}
function Qc() {
  var e = Fc(ya());
  return e.copy = function() {
    return Jt(e, Qc()).exponent(e.exponent());
  }, Nt.apply(e, arguments);
}
function mE() {
  return Qc.apply(null, arguments).exponent(0.5);
}
function _m() {
  var e = [], t = Ne;
  function r(n) {
    if (n != null && !isNaN(n = +n)) return t((kn(e, n, 1) - 1) / (e.length - 1));
  }
  return r.domain = function(n) {
    if (!arguments.length) return e.slice();
    e = [];
    for (let i of n) i != null && !isNaN(i = +i) && e.push(i);
    return e.sort(qt), r;
  }, r.interpolator = function(n) {
    return arguments.length ? (t = n, r) : t;
  }, r.range = function() {
    return e.map((n, i) => t(i / (e.length - 1)));
  }, r.quantiles = function(n) {
    return Array.from({ length: n + 1 }, (i, a) => t1(e, a / n));
  }, r.copy = function() {
    return _m(t).domain(e);
  }, Nt.apply(r, arguments);
}
function ga() {
  var e = 0, t = 0.5, r = 1, n = 1, i, a, o, u, c, s = Ne, l, f = !1, d;
  function v(h) {
    return isNaN(h = +h) ? d : (h = 0.5 + ((h = +l(h)) - a) * (n * h < n * a ? u : c), s(f ? Math.max(0, Math.min(1, h)) : h));
  }
  v.domain = function(h) {
    return arguments.length ? ([e, t, r] = h, i = l(e = +e), a = l(t = +t), o = l(r = +r), u = i === a ? 0 : 0.5 / (a - i), c = a === o ? 0 : 0.5 / (o - a), n = a < i ? -1 : 1, v) : [e, t, r];
  }, v.clamp = function(h) {
    return arguments.length ? (f = !!h, v) : f;
  }, v.interpolator = function(h) {
    return arguments.length ? (s = h, v) : s;
  };
  function p(h) {
    return function(m) {
      var y, w, b;
      return arguments.length ? ([y, w, b] = m, s = T1(h, [y, w, b]), v) : [s(0), s(0.5), s(1)];
    };
  }
  return v.range = p(Ur), v.rangeRound = p($c), v.unknown = function(h) {
    return arguments.length ? (d = h, v) : d;
  }, function(h) {
    return l = h, i = h(e), a = h(t), o = h(r), u = i === a ? 0 : 0.5 / (a - i), c = a === o ? 0 : 0.5 / (o - a), n = a < i ? -1 : 1, v;
  };
}
function Tm() {
  var e = Qt(ga()(Ne));
  return e.copy = function() {
    return Jt(e, Tm());
  }, Nt.apply(e, arguments);
}
function jm() {
  var e = Kc(ga()).domain([0.1, 1, 10]);
  return e.copy = function() {
    return Jt(e, jm()).base(e.base());
  }, Nt.apply(e, arguments);
}
function Cm() {
  var e = zc(ga());
  return e.copy = function() {
    return Jt(e, Cm()).constant(e.constant());
  }, Nt.apply(e, arguments);
}
function Jc() {
  var e = Fc(ga());
  return e.copy = function() {
    return Jt(e, Jc()).exponent(e.exponent());
  }, Nt.apply(e, arguments);
}
function yE() {
  return Jc.apply(null, arguments).exponent(0.5);
}
const sn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  scaleBand: kc,
  scaleDiverging: Tm,
  scaleDivergingLog: jm,
  scaleDivergingPow: Jc,
  scaleDivergingSqrt: yE,
  scaleDivergingSymlog: Cm,
  scaleIdentity: cm,
  scaleImplicit: $u,
  scaleLinear: um,
  scaleLog: sm,
  scaleOrdinal: Mc,
  scalePoint: i1,
  scalePow: qc,
  scaleQuantile: vm,
  scaleQuantize: hm,
  scaleRadial: dm,
  scaleSequential: Am,
  scaleSequentialLog: Em,
  scaleSequentialPow: Qc,
  scaleSequentialQuantile: _m,
  scaleSequentialSqrt: mE,
  scaleSequentialSymlog: Sm,
  scaleSqrt: Z1,
  scaleSymlog: fm,
  scaleThreshold: pm,
  scaleTime: hE,
  scaleUtc: pE,
  tickFormat: om
}, Symbol.toStringTag, { value: "Module" }));
var er = (e) => e.chartData, el = E([er], (e) => {
  var t = e.chartData != null ? e.chartData.length - 1 : 0;
  return {
    chartData: e.chartData,
    computedData: e.computedData,
    dataEndIndex: t,
    dataStartIndex: 0
  };
}), ba = (e, t, r, n) => n ? el(e) : er(e);
function Kr(e) {
  if (Array.isArray(e) && e.length === 2) {
    var [t, r] = e;
    if (Ze(t) && Ze(r))
      return !0;
  }
  return !1;
}
function Wd(e, t, r) {
  return r ? e : [Math.min(e[0], t[0]), Math.max(e[1], t[1])];
}
function gE(e, t) {
  if (t && typeof e != "function" && Array.isArray(e) && e.length === 2) {
    var [r, n] = e, i, a;
    if (Ze(r))
      i = r;
    else if (typeof r == "function")
      return;
    if (Ze(n))
      a = n;
    else if (typeof n == "function")
      return;
    var o = [i, a];
    if (Kr(o))
      return o;
  }
}
function bE(e, t, r) {
  if (!(!r && t == null)) {
    if (typeof e == "function" && t != null)
      try {
        var n = e(t, r);
        if (Kr(n))
          return Wd(n, t, r);
      } catch {
      }
    if (Array.isArray(e) && e.length === 2) {
      var [i, a] = e, o, u;
      if (i === "auto")
        t != null && (o = Math.min(...t));
      else if (R(i))
        o = i;
      else if (typeof i == "function")
        try {
          t != null && (o = i(t?.[0]));
        } catch {
        }
      else if (typeof i == "string" && If.test(i)) {
        var c = If.exec(i);
        if (c == null || t == null)
          o = void 0;
        else {
          var s = +c[1];
          o = t[0] - s;
        }
      } else
        o = t?.[0];
      if (a === "auto")
        t != null && (u = Math.max(...t));
      else if (R(a))
        u = a;
      else if (typeof a == "function")
        try {
          t != null && (u = a(t?.[1]));
        } catch {
        }
      else if (typeof a == "string" && Nf.test(a)) {
        var l = Nf.exec(a);
        if (l == null || t == null)
          u = void 0;
        else {
          var f = +l[1];
          u = t[1] + f;
        }
      } else
        u = t?.[1];
      var d = [o, u];
      if (Kr(d))
        return t == null ? d : Wd(d, t, r);
    }
  }
}
var Vr = 1e9, wE = {
  // These values must be integers within the stated ranges (inclusive).
  // Most of these values can be changed during run-time using `Decimal.config`.
  // The maximum number of significant digits of the result of a calculation or base conversion.
  // E.g. `Decimal.config({ precision: 20 });`
  precision: 20,
  // 1 to MAX_DIGITS
  // The rounding mode used by default by `toInteger`, `toDecimalPlaces`, `toExponential`,
  // `toFixed`, `toPrecision` and `toSignificantDigits`.
  //
  // ROUND_UP         0 Away from zero.
  // ROUND_DOWN       1 Towards zero.
  // ROUND_CEIL       2 Towards +Infinity.
  // ROUND_FLOOR      3 Towards -Infinity.
  // ROUND_HALF_UP    4 Towards nearest neighbour. If equidistant, up.
  // ROUND_HALF_DOWN  5 Towards nearest neighbour. If equidistant, down.
  // ROUND_HALF_EVEN  6 Towards nearest neighbour. If equidistant, towards even neighbour.
  // ROUND_HALF_CEIL  7 Towards nearest neighbour. If equidistant, towards +Infinity.
  // ROUND_HALF_FLOOR 8 Towards nearest neighbour. If equidistant, towards -Infinity.
  //
  // E.g.
  // `Decimal.rounding = 4;`
  // `Decimal.rounding = Decimal.ROUND_HALF_UP;`
  rounding: 4,
  // 0 to 8
  // The exponent value at and beneath which `toString` returns exponential notation.
  // JavaScript numbers: -7
  toExpNeg: -7,
  // 0 to -MAX_E
  // The exponent value at and above which `toString` returns exponential notation.
  // JavaScript numbers: 21
  toExpPos: 21,
  // 0 to MAX_E
  // The natural logarithm of 10.
  // 115 digits
  LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
}, rl, ue = !0, ct = "[DecimalError] ", pr = ct + "Invalid argument: ", tl = ct + "Exponent out of range: ", Yr = Math.floor, or = Math.pow, xE = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, He, Pe = 1e7, ie = 7, Dm = 9007199254740991, Bi = Yr(Dm / ie), M = {};
M.absoluteValue = M.abs = function() {
  var e = new this.constructor(this);
  return e.s && (e.s = 1), e;
};
M.comparedTo = M.cmp = function(e) {
  var t, r, n, i, a = this;
  if (e = new a.constructor(e), a.s !== e.s) return a.s || -e.s;
  if (a.e !== e.e) return a.e > e.e ^ a.s < 0 ? 1 : -1;
  for (n = a.d.length, i = e.d.length, t = 0, r = n < i ? n : i; t < r; ++t)
    if (a.d[t] !== e.d[t]) return a.d[t] > e.d[t] ^ a.s < 0 ? 1 : -1;
  return n === i ? 0 : n > i ^ a.s < 0 ? 1 : -1;
};
M.decimalPlaces = M.dp = function() {
  var e = this, t = e.d.length - 1, r = (t - e.e) * ie;
  if (t = e.d[t], t) for (; t % 10 == 0; t /= 10) r--;
  return r < 0 ? 0 : r;
};
M.dividedBy = M.div = function(e) {
  return _t(this, new this.constructor(e));
};
M.dividedToIntegerBy = M.idiv = function(e) {
  var t = this, r = t.constructor;
  return J(_t(t, new r(e), 0, 1), r.precision);
};
M.equals = M.eq = function(e) {
  return !this.cmp(e);
};
M.exponent = function() {
  return ge(this);
};
M.greaterThan = M.gt = function(e) {
  return this.cmp(e) > 0;
};
M.greaterThanOrEqualTo = M.gte = function(e) {
  return this.cmp(e) >= 0;
};
M.isInteger = M.isint = function() {
  return this.e > this.d.length - 2;
};
M.isNegative = M.isneg = function() {
  return this.s < 0;
};
M.isPositive = M.ispos = function() {
  return this.s > 0;
};
M.isZero = function() {
  return this.s === 0;
};
M.lessThan = M.lt = function(e) {
  return this.cmp(e) < 0;
};
M.lessThanOrEqualTo = M.lte = function(e) {
  return this.cmp(e) < 1;
};
M.logarithm = M.log = function(e) {
  var t, r = this, n = r.constructor, i = n.precision, a = i + 5;
  if (e === void 0)
    e = new n(10);
  else if (e = new n(e), e.s < 1 || e.eq(He)) throw Error(ct + "NaN");
  if (r.s < 1) throw Error(ct + (r.s ? "NaN" : "-Infinity"));
  return r.eq(He) ? new n(0) : (ue = !1, t = _t(On(r, a), On(e, a), a), ue = !0, J(t, i));
};
M.minus = M.sub = function(e) {
  var t = this;
  return e = new t.constructor(e), t.s == e.s ? Im(t, e) : Mm(t, (e.s = -e.s, e));
};
M.modulo = M.mod = function(e) {
  var t, r = this, n = r.constructor, i = n.precision;
  if (e = new n(e), !e.s) throw Error(ct + "NaN");
  return r.s ? (ue = !1, t = _t(r, e, 0, 1).times(e), ue = !0, r.minus(t)) : J(new n(r), i);
};
M.naturalExponential = M.exp = function() {
  return km(this);
};
M.naturalLogarithm = M.ln = function() {
  return On(this);
};
M.negated = M.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s || 0, e;
};
M.plus = M.add = function(e) {
  var t = this;
  return e = new t.constructor(e), t.s == e.s ? Mm(t, e) : Im(t, (e.s = -e.s, e));
};
M.precision = M.sd = function(e) {
  var t, r, n, i = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(pr + e);
  if (t = ge(i) + 1, n = i.d.length - 1, r = n * ie + 1, n = i.d[n], n) {
    for (; n % 10 == 0; n /= 10) r--;
    for (n = i.d[0]; n >= 10; n /= 10) r++;
  }
  return e && t > r ? t : r;
};
M.squareRoot = M.sqrt = function() {
  var e, t, r, n, i, a, o, u = this, c = u.constructor;
  if (u.s < 1) {
    if (!u.s) return new c(0);
    throw Error(ct + "NaN");
  }
  for (e = ge(u), ue = !1, i = Math.sqrt(+u), i == 0 || i == 1 / 0 ? (t = mt(u.d), (t.length + e) % 2 == 0 && (t += "0"), i = Math.sqrt(t), e = Yr((e + 1) / 2) - (e < 0 || e % 2), i == 1 / 0 ? t = "5e" + e : (t = i.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + e), n = new c(t)) : n = new c(i.toString()), r = c.precision, i = o = r + 3; ; )
    if (a = n, n = a.plus(_t(u, a, o + 2)).times(0.5), mt(a.d).slice(0, o) === (t = mt(n.d)).slice(0, o)) {
      if (t = t.slice(o - 3, o + 1), i == o && t == "4999") {
        if (J(a, r + 1, 0), a.times(a).eq(u)) {
          n = a;
          break;
        }
      } else if (t != "9999")
        break;
      o += 4;
    }
  return ue = !0, J(n, r);
};
M.times = M.mul = function(e) {
  var t, r, n, i, a, o, u, c, s, l = this, f = l.constructor, d = l.d, v = (e = new f(e)).d;
  if (!l.s || !e.s) return new f(0);
  for (e.s *= l.s, r = l.e + e.e, c = d.length, s = v.length, c < s && (a = d, d = v, v = a, o = c, c = s, s = o), a = [], o = c + s, n = o; n--; ) a.push(0);
  for (n = s; --n >= 0; ) {
    for (t = 0, i = c + n; i > n; )
      u = a[i] + v[n] * d[i - n - 1] + t, a[i--] = u % Pe | 0, t = u / Pe | 0;
    a[i] = (a[i] + t) % Pe | 0;
  }
  for (; !a[--o]; ) a.pop();
  return t ? ++r : a.shift(), e.d = a, e.e = r, ue ? J(e, f.precision) : e;
};
M.toDecimalPlaces = M.todp = function(e, t) {
  var r = this, n = r.constructor;
  return r = new n(r), e === void 0 ? r : (bt(e, 0, Vr), t === void 0 ? t = n.rounding : bt(t, 0, 8), J(r, e + ge(r) + 1, t));
};
M.toExponential = function(e, t) {
  var r, n = this, i = n.constructor;
  return e === void 0 ? r = br(n, !0) : (bt(e, 0, Vr), t === void 0 ? t = i.rounding : bt(t, 0, 8), n = J(new i(n), e + 1, t), r = br(n, !0, e + 1)), r;
};
M.toFixed = function(e, t) {
  var r, n, i = this, a = i.constructor;
  return e === void 0 ? br(i) : (bt(e, 0, Vr), t === void 0 ? t = a.rounding : bt(t, 0, 8), n = J(new a(i), e + ge(i) + 1, t), r = br(n.abs(), !1, e + ge(n) + 1), i.isneg() && !i.isZero() ? "-" + r : r);
};
M.toInteger = M.toint = function() {
  var e = this, t = e.constructor;
  return J(new t(e), ge(e) + 1, t.rounding);
};
M.toNumber = function() {
  return +this;
};
M.toPower = M.pow = function(e) {
  var t, r, n, i, a, o, u = this, c = u.constructor, s = 12, l = +(e = new c(e));
  if (!e.s) return new c(He);
  if (u = new c(u), !u.s) {
    if (e.s < 1) throw Error(ct + "Infinity");
    return u;
  }
  if (u.eq(He)) return u;
  if (n = c.precision, e.eq(He)) return J(u, n);
  if (t = e.e, r = e.d.length - 1, o = t >= r, a = u.s, o) {
    if ((r = l < 0 ? -l : l) <= Dm) {
      for (i = new c(He), t = Math.ceil(n / ie + 4), ue = !1; r % 2 && (i = i.times(u), Vd(i.d, t)), r = Yr(r / 2), r !== 0; )
        u = u.times(u), Vd(u.d, t);
      return ue = !0, e.s < 0 ? new c(He).div(i) : J(i, n);
    }
  } else if (a < 0) throw Error(ct + "NaN");
  return a = a < 0 && e.d[Math.max(t, r)] & 1 ? -1 : 1, u.s = 1, ue = !1, i = e.times(On(u, n + s)), ue = !0, i = km(i), i.s = a, i;
};
M.toPrecision = function(e, t) {
  var r, n, i = this, a = i.constructor;
  return e === void 0 ? (r = ge(i), n = br(i, r <= a.toExpNeg || r >= a.toExpPos)) : (bt(e, 1, Vr), t === void 0 ? t = a.rounding : bt(t, 0, 8), i = J(new a(i), e, t), r = ge(i), n = br(i, e <= r || r <= a.toExpNeg, e)), n;
};
M.toSignificantDigits = M.tosd = function(e, t) {
  var r = this, n = r.constructor;
  return e === void 0 ? (e = n.precision, t = n.rounding) : (bt(e, 1, Vr), t === void 0 ? t = n.rounding : bt(t, 0, 8)), J(new n(r), e, t);
};
M.toString = M.valueOf = M.val = M.toJSON = M[Symbol.for("nodejs.util.inspect.custom")] = function() {
  var e = this, t = ge(e), r = e.constructor;
  return br(e, t <= r.toExpNeg || t >= r.toExpPos);
};
function Mm(e, t) {
  var r, n, i, a, o, u, c, s, l = e.constructor, f = l.precision;
  if (!e.s || !t.s)
    return t.s || (t = new l(e)), ue ? J(t, f) : t;
  if (c = e.d, s = t.d, o = e.e, i = t.e, c = c.slice(), a = o - i, a) {
    for (a < 0 ? (n = c, a = -a, u = s.length) : (n = s, i = o, u = c.length), o = Math.ceil(f / ie), u = o > u ? o + 1 : u + 1, a > u && (a = u, n.length = 1), n.reverse(); a--; ) n.push(0);
    n.reverse();
  }
  for (u = c.length, a = s.length, u - a < 0 && (a = u, n = s, s = c, c = n), r = 0; a; )
    r = (c[--a] = c[a] + s[a] + r) / Pe | 0, c[a] %= Pe;
  for (r && (c.unshift(r), ++i), u = c.length; c[--u] == 0; ) c.pop();
  return t.d = c, t.e = i, ue ? J(t, f) : t;
}
function bt(e, t, r) {
  if (e !== ~~e || e < t || e > r)
    throw Error(pr + e);
}
function mt(e) {
  var t, r, n, i = e.length - 1, a = "", o = e[0];
  if (i > 0) {
    for (a += o, t = 1; t < i; t++)
      n = e[t] + "", r = ie - n.length, r && (a += Kt(r)), a += n;
    o = e[t], n = o + "", r = ie - n.length, r && (a += Kt(r));
  } else if (o === 0)
    return "0";
  for (; o % 10 === 0; ) o /= 10;
  return a + o;
}
var _t = /* @__PURE__ */ (function() {
  function e(n, i) {
    var a, o = 0, u = n.length;
    for (n = n.slice(); u--; )
      a = n[u] * i + o, n[u] = a % Pe | 0, o = a / Pe | 0;
    return o && n.unshift(o), n;
  }
  function t(n, i, a, o) {
    var u, c;
    if (a != o)
      c = a > o ? 1 : -1;
    else
      for (u = c = 0; u < a; u++)
        if (n[u] != i[u]) {
          c = n[u] > i[u] ? 1 : -1;
          break;
        }
    return c;
  }
  function r(n, i, a) {
    for (var o = 0; a--; )
      n[a] -= o, o = n[a] < i[a] ? 1 : 0, n[a] = o * Pe + n[a] - i[a];
    for (; !n[0] && n.length > 1; ) n.shift();
  }
  return function(n, i, a, o) {
    var u, c, s, l, f, d, v, p, h, m, y, w, b, P, O, x, A, S, C = n.constructor, D = n.s == i.s ? 1 : -1, T = n.d, j = i.d;
    if (!n.s) return new C(n);
    if (!i.s) throw Error(ct + "Division by zero");
    for (c = n.e - i.e, A = j.length, O = T.length, v = new C(D), p = v.d = [], s = 0; j[s] == (T[s] || 0); ) ++s;
    if (j[s] > (T[s] || 0) && --c, a == null ? w = a = C.precision : o ? w = a + (ge(n) - ge(i)) + 1 : w = a, w < 0) return new C(0);
    if (w = w / ie + 2 | 0, s = 0, A == 1)
      for (l = 0, j = j[0], w++; (s < O || l) && w--; s++)
        b = l * Pe + (T[s] || 0), p[s] = b / j | 0, l = b % j | 0;
    else {
      for (l = Pe / (j[0] + 1) | 0, l > 1 && (j = e(j, l), T = e(T, l), A = j.length, O = T.length), P = A, h = T.slice(0, A), m = h.length; m < A; ) h[m++] = 0;
      S = j.slice(), S.unshift(0), x = j[0], j[1] >= Pe / 2 && ++x;
      do
        l = 0, u = t(j, h, A, m), u < 0 ? (y = h[0], A != m && (y = y * Pe + (h[1] || 0)), l = y / x | 0, l > 1 ? (l >= Pe && (l = Pe - 1), f = e(j, l), d = f.length, m = h.length, u = t(f, h, d, m), u == 1 && (l--, r(f, A < d ? S : j, d))) : (l == 0 && (u = l = 1), f = j.slice()), d = f.length, d < m && f.unshift(0), r(h, f, m), u == -1 && (m = h.length, u = t(j, h, A, m), u < 1 && (l++, r(h, A < m ? S : j, m))), m = h.length) : u === 0 && (l++, h = [0]), p[s++] = l, u && h[0] ? h[m++] = T[P] || 0 : (h = [T[P]], m = 1);
      while ((P++ < O || h[0] !== void 0) && w--);
    }
    return p[0] || p.shift(), v.e = c, J(v, o ? a + ge(v) + 1 : a);
  };
})();
function km(e, t) {
  var r, n, i, a, o, u, c = 0, s = 0, l = e.constructor, f = l.precision;
  if (ge(e) > 16) throw Error(tl + ge(e));
  if (!e.s) return new l(He);
  for (ue = !1, u = f, o = new l(0.03125); e.abs().gte(0.1); )
    e = e.times(o), s += 5;
  for (n = Math.log(or(2, s)) / Math.LN10 * 2 + 5 | 0, u += n, r = i = a = new l(He), l.precision = u; ; ) {
    if (i = J(i.times(e), u), r = r.times(++c), o = a.plus(_t(i, r, u)), mt(o.d).slice(0, u) === mt(a.d).slice(0, u)) {
      for (; s--; ) a = J(a.times(a), u);
      return l.precision = f, t == null ? (ue = !0, J(a, f)) : a;
    }
    a = o;
  }
}
function ge(e) {
  for (var t = e.e * ie, r = e.d[0]; r >= 10; r /= 10) t++;
  return t;
}
function Wo(e, t, r) {
  if (t > e.LN10.sd())
    throw ue = !0, r && (e.precision = r), Error(ct + "LN10 precision limit exceeded");
  return J(new e(e.LN10), t);
}
function Kt(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function On(e, t) {
  var r, n, i, a, o, u, c, s, l, f = 1, d = 10, v = e, p = v.d, h = v.constructor, m = h.precision;
  if (v.s < 1) throw Error(ct + (v.s ? "NaN" : "-Infinity"));
  if (v.eq(He)) return new h(0);
  if (t == null ? (ue = !1, s = m) : s = t, v.eq(10))
    return t == null && (ue = !0), Wo(h, s);
  if (s += d, h.precision = s, r = mt(p), n = r.charAt(0), a = ge(v), Math.abs(a) < 15e14) {
    for (; n < 7 && n != 1 || n == 1 && r.charAt(1) > 3; )
      v = v.times(e), r = mt(v.d), n = r.charAt(0), f++;
    a = ge(v), n > 1 ? (v = new h("0." + r), a++) : v = new h(n + "." + r.slice(1));
  } else
    return c = Wo(h, s + 2, m).times(a + ""), v = On(new h(n + "." + r.slice(1)), s - d).plus(c), h.precision = m, t == null ? (ue = !0, J(v, m)) : v;
  for (u = o = v = _t(v.minus(He), v.plus(He), s), l = J(v.times(v), s), i = 3; ; ) {
    if (o = J(o.times(l), s), c = u.plus(_t(o, new h(i), s)), mt(c.d).slice(0, s) === mt(u.d).slice(0, s))
      return u = u.times(2), a !== 0 && (u = u.plus(Wo(h, s + 2, m).times(a + ""))), u = _t(u, new h(f), s), h.precision = m, t == null ? (ue = !0, J(u, m)) : u;
    u = c, i += 2;
  }
}
function Ud(e, t) {
  var r, n, i;
  for ((r = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (n = t.search(/e/i)) > 0 ? (r < 0 && (r = n), r += +t.slice(n + 1), t = t.substring(0, n)) : r < 0 && (r = t.length), n = 0; t.charCodeAt(n) === 48; ) ++n;
  for (i = t.length; t.charCodeAt(i - 1) === 48; ) --i;
  if (t = t.slice(n, i), t) {
    if (i -= n, r = r - n - 1, e.e = Yr(r / ie), e.d = [], n = (r + 1) % ie, r < 0 && (n += ie), n < i) {
      for (n && e.d.push(+t.slice(0, n)), i -= ie; n < i; ) e.d.push(+t.slice(n, n += ie));
      t = t.slice(n), n = ie - t.length;
    } else
      n -= i;
    for (; n--; ) t += "0";
    if (e.d.push(+t), ue && (e.e > Bi || e.e < -Bi)) throw Error(tl + r);
  } else
    e.s = 0, e.e = 0, e.d = [0];
  return e;
}
function J(e, t, r) {
  var n, i, a, o, u, c, s, l, f = e.d;
  for (o = 1, a = f[0]; a >= 10; a /= 10) o++;
  if (n = t - o, n < 0)
    n += ie, i = t, s = f[l = 0];
  else {
    if (l = Math.ceil((n + 1) / ie), a = f.length, l >= a) return e;
    for (s = a = f[l], o = 1; a >= 10; a /= 10) o++;
    n %= ie, i = n - ie + o;
  }
  if (r !== void 0 && (a = or(10, o - i - 1), u = s / a % 10 | 0, c = t < 0 || f[l + 1] !== void 0 || s % a, c = r < 4 ? (u || c) && (r == 0 || r == (e.s < 0 ? 3 : 2)) : u > 5 || u == 5 && (r == 4 || c || r == 6 && // Check whether the digit to the left of the rounding digit is odd.
  (n > 0 ? i > 0 ? s / or(10, o - i) : 0 : f[l - 1]) % 10 & 1 || r == (e.s < 0 ? 8 : 7))), t < 1 || !f[0])
    return c ? (a = ge(e), f.length = 1, t = t - a - 1, f[0] = or(10, (ie - t % ie) % ie), e.e = Yr(-t / ie) || 0) : (f.length = 1, f[0] = e.e = e.s = 0), e;
  if (n == 0 ? (f.length = l, a = 1, l--) : (f.length = l + 1, a = or(10, ie - n), f[l] = i > 0 ? (s / or(10, o - i) % or(10, i) | 0) * a : 0), c)
    for (; ; )
      if (l == 0) {
        (f[0] += a) == Pe && (f[0] = 1, ++e.e);
        break;
      } else {
        if (f[l] += a, f[l] != Pe) break;
        f[l--] = 0, a = 1;
      }
  for (n = f.length; f[--n] === 0; ) f.pop();
  if (ue && (e.e > Bi || e.e < -Bi))
    throw Error(tl + ge(e));
  return e;
}
function Im(e, t) {
  var r, n, i, a, o, u, c, s, l, f, d = e.constructor, v = d.precision;
  if (!e.s || !t.s)
    return t.s ? t.s = -t.s : t = new d(e), ue ? J(t, v) : t;
  if (c = e.d, f = t.d, n = t.e, s = e.e, c = c.slice(), o = s - n, o) {
    for (l = o < 0, l ? (r = c, o = -o, u = f.length) : (r = f, n = s, u = c.length), i = Math.max(Math.ceil(v / ie), u) + 2, o > i && (o = i, r.length = 1), r.reverse(), i = o; i--; ) r.push(0);
    r.reverse();
  } else {
    for (i = c.length, u = f.length, l = i < u, l && (u = i), i = 0; i < u; i++)
      if (c[i] != f[i]) {
        l = c[i] < f[i];
        break;
      }
    o = 0;
  }
  for (l && (r = c, c = f, f = r, t.s = -t.s), u = c.length, i = f.length - u; i > 0; --i) c[u++] = 0;
  for (i = f.length; i > o; ) {
    if (c[--i] < f[i]) {
      for (a = i; a && c[--a] === 0; ) c[a] = Pe - 1;
      --c[a], c[i] += Pe;
    }
    c[i] -= f[i];
  }
  for (; c[--u] === 0; ) c.pop();
  for (; c[0] === 0; c.shift()) --n;
  return c[0] ? (t.d = c, t.e = n, ue ? J(t, v) : t) : new d(0);
}
function br(e, t, r) {
  var n, i = ge(e), a = mt(e.d), o = a.length;
  return t ? (r && (n = r - o) > 0 ? a = a.charAt(0) + "." + a.slice(1) + Kt(n) : o > 1 && (a = a.charAt(0) + "." + a.slice(1)), a = a + (i < 0 ? "e" : "e+") + i) : i < 0 ? (a = "0." + Kt(-i - 1) + a, r && (n = r - o) > 0 && (a += Kt(n))) : i >= o ? (a += Kt(i + 1 - o), r && (n = r - i - 1) > 0 && (a = a + "." + Kt(n))) : ((n = i + 1) < o && (a = a.slice(0, n) + "." + a.slice(n)), r && (n = r - o) > 0 && (i + 1 === o && (a += "."), a += Kt(n))), e.s < 0 ? "-" + a : a;
}
function Vd(e, t) {
  if (e.length > t)
    return e.length = t, !0;
}
function Nm(e) {
  var t, r, n;
  function i(a) {
    var o = this;
    if (!(o instanceof i)) return new i(a);
    if (o.constructor = i, a instanceof i) {
      o.s = a.s, o.e = a.e, o.d = (a = a.d) ? a.slice() : a;
      return;
    }
    if (typeof a == "number") {
      if (a * 0 !== 0)
        throw Error(pr + a);
      if (a > 0)
        o.s = 1;
      else if (a < 0)
        a = -a, o.s = -1;
      else {
        o.s = 0, o.e = 0, o.d = [0];
        return;
      }
      if (a === ~~a && a < 1e7) {
        o.e = 0, o.d = [a];
        return;
      }
      return Ud(o, a.toString());
    } else if (typeof a != "string")
      throw Error(pr + a);
    if (a.charCodeAt(0) === 45 ? (a = a.slice(1), o.s = -1) : o.s = 1, xE.test(a)) Ud(o, a);
    else throw Error(pr + a);
  }
  if (i.prototype = M, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.clone = Nm, i.config = i.set = OE, e === void 0 && (e = {}), e)
    for (n = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], t = 0; t < n.length; ) e.hasOwnProperty(r = n[t++]) || (e[r] = this[r]);
  return i.config(e), i;
}
function OE(e) {
  if (!e || typeof e != "object")
    throw Error(ct + "Object expected");
  var t, r, n, i = [
    "precision",
    1,
    Vr,
    "rounding",
    0,
    8,
    "toExpNeg",
    -1 / 0,
    0,
    "toExpPos",
    0,
    1 / 0
  ];
  for (t = 0; t < i.length; t += 3)
    if ((n = e[r = i[t]]) !== void 0)
      if (Yr(n) === n && n >= i[t + 1] && n <= i[t + 2]) this[r] = n;
      else throw Error(pr + r + ": " + n);
  if ((n = e[r = "LN10"]) !== void 0)
    if (n == Math.LN10) this[r] = new this(n);
    else throw Error(pr + r + ": " + n);
  return this;
}
var rl = Nm(wE);
He = new rl(1);
const G = rl;
var PE = (e) => e, $m = {}, Rm = (e) => e === $m, Yd = (e) => function t() {
  return arguments.length === 0 || arguments.length === 1 && Rm(arguments.length <= 0 ? void 0 : arguments[0]) ? t : e(...arguments);
}, Lm = (e, t) => e === 1 ? t : Yd(function() {
  for (var r = arguments.length, n = new Array(r), i = 0; i < r; i++)
    n[i] = arguments[i];
  var a = n.filter((o) => o !== $m).length;
  return a >= e ? t(...n) : Lm(e - a, Yd(function() {
    for (var o = arguments.length, u = new Array(o), c = 0; c < o; c++)
      u[c] = arguments[c];
    var s = n.map((l) => Rm(l) ? u.shift() : l);
    return t(...s, ...u);
  }));
}), wa = (e) => Lm(e.length, e), Ku = (e, t) => {
  for (var r = [], n = e; n < t; ++n)
    r[n - e] = n;
  return r;
}, AE = wa((e, t) => Array.isArray(t) ? t.map(e) : Object.keys(t).map((r) => t[r]).map(e)), EE = function() {
  for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++)
    r[n] = arguments[n];
  if (!r.length)
    return PE;
  var i = r.reverse(), a = i[0], o = i.slice(1);
  return function() {
    return o.reduce((u, c) => c(u), a(...arguments));
  };
}, zu = (e) => Array.isArray(e) ? e.reverse() : e.split("").reverse().join(""), Bm = (e) => {
  var t = null, r = null;
  return function() {
    for (var n = arguments.length, i = new Array(n), a = 0; a < n; a++)
      i[a] = arguments[a];
    return t && i.every((o, u) => {
      var c;
      return o === ((c = t) === null || c === void 0 ? void 0 : c[u]);
    }) || (t = i, r = e(...i)), r;
  };
};
function Km(e) {
  var t;
  return e === 0 ? t = 1 : t = Math.floor(new G(e).abs().log(10).toNumber()) + 1, t;
}
function zm(e, t, r) {
  for (var n = new G(e), i = 0, a = []; n.lt(t) && i < 1e5; )
    a.push(n.toNumber()), n = n.add(r), i++;
  return a;
}
wa((e, t, r) => {
  var n = +e, i = +t;
  return n + r * (i - n);
});
wa((e, t, r) => {
  var n = t - +e;
  return n = n || 1 / 0, (r - e) / n;
});
wa((e, t, r) => {
  var n = t - +e;
  return n = n || 1 / 0, Math.max(0, Math.min(1, (r - e) / n));
});
var Fm = (e) => {
  var [t, r] = e, [n, i] = [t, r];
  return t > r && ([n, i] = [r, t]), [n, i];
}, qm = (e, t, r) => {
  if (e.lte(0))
    return new G(0);
  var n = Km(e.toNumber()), i = new G(10).pow(n), a = e.div(i), o = n !== 1 ? 0.05 : 0.1, u = new G(Math.ceil(a.div(o).toNumber())).add(r).mul(o), c = u.mul(i);
  return t ? new G(c.toNumber()) : new G(Math.ceil(c.toNumber()));
}, SE = (e, t, r) => {
  var n = new G(1), i = new G(e);
  if (!i.isint() && r) {
    var a = Math.abs(e);
    a < 1 ? (n = new G(10).pow(Km(e) - 1), i = new G(Math.floor(i.div(n).toNumber())).mul(n)) : a > 1 && (i = new G(Math.floor(e)));
  } else e === 0 ? i = new G(Math.floor((t - 1) / 2)) : r || (i = new G(Math.floor(e)));
  var o = Math.floor((t - 1) / 2), u = EE(AE((c) => i.add(new G(c - o).mul(n)).toNumber()), Ku);
  return u(0, t);
}, Wm = function(t, r, n, i) {
  var a = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : 0;
  if (!Number.isFinite((r - t) / (n - 1)))
    return {
      step: new G(0),
      tickMin: new G(0),
      tickMax: new G(0)
    };
  var o = qm(new G(r).sub(t).div(n - 1), i, a), u;
  t <= 0 && r >= 0 ? u = new G(0) : (u = new G(t).add(r).div(2), u = u.sub(new G(u).mod(o)));
  var c = Math.ceil(u.sub(t).div(o).toNumber()), s = Math.ceil(new G(r).sub(u).div(o).toNumber()), l = c + s + 1;
  return l > n ? Wm(t, r, n, i, a + 1) : (l < n && (s = r > 0 ? s + (n - l) : s, c = r > 0 ? c : c + (n - l)), {
    step: o,
    tickMin: u.sub(new G(c).mul(o)),
    tickMax: u.add(new G(s).mul(o))
  });
};
function _E(e) {
  var [t, r] = e, n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 6, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0, a = Math.max(n, 2), [o, u] = Fm([t, r]);
  if (o === -1 / 0 || u === 1 / 0) {
    var c = u === 1 / 0 ? [o, ...Ku(0, n - 1).map(() => 1 / 0)] : [...Ku(0, n - 1).map(() => -1 / 0), u];
    return t > r ? zu(c) : c;
  }
  if (o === u)
    return SE(o, n, i);
  var {
    step: s,
    tickMin: l,
    tickMax: f
  } = Wm(o, u, a, i, 0), d = zm(l, f.add(new G(0.1).mul(s)), s);
  return t > r ? zu(d) : d;
}
function TE(e, t) {
  var [r, n] = e, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0, [a, o] = Fm([r, n]);
  if (a === -1 / 0 || o === 1 / 0)
    return [r, n];
  if (a === o)
    return [a];
  var u = Math.max(t, 2), c = qm(new G(o).sub(a).div(u - 1), i, 0), s = [...zm(new G(a), new G(o), c), o];
  return i === !1 && (s = s.map((l) => Math.round(l))), r > n ? zu(s) : s;
}
var jE = Bm(_E), CE = Bm(TE), Um = (e) => e.rootProps.maxBarSize, DE = (e) => e.rootProps.barGap, Vm = (e) => e.rootProps.barCategoryGap, ME = (e) => e.rootProps.barSize, Rn = (e) => e.rootProps.stackOffset, nl = (e) => e.options.chartName, il = (e) => e.rootProps.syncId, Ym = (e) => e.rootProps.syncMethod, al = (e) => e.options.eventEmitter, Ot = {
  allowDuplicatedCategory: !0,
  // if I set this to false then Tooltip synchronisation stops working in Radar, wtf
  angleAxisId: 0,
  reversed: !1,
  scale: "auto",
  tick: !0,
  type: "category"
}, Ve = {
  allowDataOverflow: !1,
  allowDuplicatedCategory: !0,
  radiusAxisId: 0,
  scale: "auto",
  tick: !0,
  tickCount: 5,
  type: "number"
}, xa = (e, t) => {
  if (!(!e || !t))
    return e != null && e.reversed ? [t[1], t[0]] : t;
}, kE = {
  allowDataOverflow: !1,
  allowDecimals: !1,
  allowDuplicatedCategory: !1,
  // defaultPolarAngleAxisProps.allowDuplicatedCategory has it set to true but the actual axis rendering ignores the prop because reasons,
  dataKey: void 0,
  domain: void 0,
  id: Ot.angleAxisId,
  includeHidden: !1,
  name: void 0,
  reversed: Ot.reversed,
  scale: Ot.scale,
  tick: Ot.tick,
  tickCount: void 0,
  ticks: void 0,
  type: Ot.type,
  unit: void 0
}, IE = {
  allowDataOverflow: Ve.allowDataOverflow,
  allowDecimals: !1,
  allowDuplicatedCategory: Ve.allowDuplicatedCategory,
  dataKey: void 0,
  domain: void 0,
  id: Ve.radiusAxisId,
  includeHidden: !1,
  name: void 0,
  reversed: !1,
  scale: Ve.scale,
  tick: Ve.tick,
  tickCount: Ve.tickCount,
  ticks: void 0,
  type: Ve.type,
  unit: void 0
}, NE = {
  allowDataOverflow: !1,
  allowDecimals: !1,
  allowDuplicatedCategory: Ot.allowDuplicatedCategory,
  dataKey: void 0,
  domain: void 0,
  id: Ot.angleAxisId,
  includeHidden: !1,
  name: void 0,
  reversed: !1,
  scale: Ot.scale,
  tick: Ot.tick,
  tickCount: void 0,
  ticks: void 0,
  type: "number",
  unit: void 0
}, $E = {
  allowDataOverflow: Ve.allowDataOverflow,
  allowDecimals: !1,
  allowDuplicatedCategory: Ve.allowDuplicatedCategory,
  dataKey: void 0,
  domain: void 0,
  id: Ve.radiusAxisId,
  includeHidden: !1,
  name: void 0,
  reversed: !1,
  scale: Ve.scale,
  tick: Ve.tick,
  tickCount: Ve.tickCount,
  ticks: void 0,
  type: "category",
  unit: void 0
}, ol = (e, t) => e.polarAxis.angleAxis[t] != null ? e.polarAxis.angleAxis[t] : e.layout.layoutType === "radial" ? NE : kE, ul = (e, t) => e.polarAxis.radiusAxis[t] != null ? e.polarAxis.radiusAxis[t] : e.layout.layoutType === "radial" ? $E : IE, Oa = (e) => e.polarOptions, cl = E([kt, It, we], Cp), Hm = E([Oa, cl], (e, t) => {
  if (e != null)
    return ke(e.innerRadius, t, 0);
}), Gm = E([Oa, cl], (e, t) => {
  if (e != null)
    return ke(e.outerRadius, t, t * 0.8);
}), RE = (e) => {
  if (e == null)
    return [0, 0];
  var {
    startAngle: t,
    endAngle: r
  } = e;
  return [t, r];
}, Xm = E([Oa], RE);
E([ol, Xm], xa);
var Zm = E([cl, Hm, Gm], (e, t, r) => {
  if (!(e == null || t == null || r == null))
    return [t, r];
});
E([ul, Zm], xa);
var Qm = E([q, Oa, Hm, Gm, kt, It], (e, t, r, n, i, a) => {
  if (!(e !== "centric" && e !== "radial" || t == null || r == null || n == null)) {
    var {
      cx: o,
      cy: u,
      startAngle: c,
      endAngle: s
    } = t;
    return {
      cx: ke(o, i, i / 2),
      cy: ke(u, a, a / 2),
      innerRadius: r,
      outerRadius: n,
      startAngle: c,
      endAngle: s,
      clockWise: !1
      // this property look useful, why not use it?
    };
  }
}), le = (e, t) => t, Ln = (e, t, r) => r;
function ll(e) {
  return e?.id;
}
var Oe = (e) => {
  var t = q(e);
  return t === "horizontal" ? "xAxis" : t === "vertical" ? "yAxis" : t === "centric" ? "angleAxis" : "radiusAxis";
}, Hr = (e) => e.tooltip.settings.axisId, Se = (e) => {
  var t = Oe(e), r = Hr(e);
  return Bn(e, t, r);
}, Jm = E([Se], (e) => e?.dataKey);
function ey(e, t, r) {
  var {
    chartData: n = []
  } = t, {
    allowDuplicatedCategory: i,
    dataKey: a
  } = r, o = /* @__PURE__ */ new Map();
  return e.forEach((u) => {
    var c, s = (c = u.data) !== null && c !== void 0 ? c : n;
    if (!(s == null || s.length === 0)) {
      var l = ll(u);
      s.forEach((f, d) => {
        var v = a == null || i ? d : String(ne(f, a, null)), p = ne(f, u.dataKey, 0), h;
        o.has(v) ? h = o.get(v) : h = {}, Object.assign(h, {
          [l]: p
        }), o.set(v, h);
      });
    }
  }), Array.from(o.values());
}
function Pa(e) {
  return e.stackId != null && e.dataKey != null;
}
function Hd(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ki(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Hd(Object(r), !0).forEach(function(n) {
      LE(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Hd(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function LE(e, t, r) {
  return (t = BE(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function BE(e) {
  var t = KE(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function KE(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Fu = [0, "auto"], We = {
  allowDataOverflow: !1,
  allowDecimals: !0,
  allowDuplicatedCategory: !0,
  angle: 0,
  dataKey: void 0,
  domain: void 0,
  height: 30,
  hide: !0,
  id: 0,
  includeHidden: !1,
  interval: "preserveEnd",
  minTickGap: 5,
  mirror: !1,
  name: void 0,
  orientation: "bottom",
  padding: {
    left: 0,
    right: 0
  },
  reversed: !1,
  scale: "auto",
  tick: !0,
  tickCount: 5,
  tickFormatter: void 0,
  ticks: void 0,
  type: "category",
  unit: void 0
}, ty = (e, t) => e.cartesianAxis.xAxis[t], $t = (e, t) => {
  var r = ty(e, t);
  return r ?? We;
}, Ue = {
  allowDataOverflow: !1,
  allowDecimals: !0,
  allowDuplicatedCategory: !0,
  angle: 0,
  dataKey: void 0,
  domain: Fu,
  hide: !0,
  id: 0,
  includeHidden: !1,
  interval: "preserveEnd",
  minTickGap: 5,
  mirror: !1,
  name: void 0,
  orientation: "left",
  padding: {
    top: 0,
    bottom: 0
  },
  reversed: !1,
  scale: "auto",
  tick: !0,
  tickCount: 5,
  tickFormatter: void 0,
  ticks: void 0,
  type: "number",
  unit: void 0,
  width: Cn
}, ry = (e, t) => e.cartesianAxis.yAxis[t], Rt = (e, t) => {
  var r = ry(e, t);
  return r ?? Ue;
}, zE = {
  domain: [0, "auto"],
  includeHidden: !1,
  reversed: !1,
  allowDataOverflow: !1,
  allowDuplicatedCategory: !1,
  dataKey: void 0,
  id: 0,
  name: "",
  range: [64, 64],
  scale: "auto",
  type: "number",
  unit: ""
}, sl = (e, t) => {
  var r = e.cartesianAxis.zAxis[t];
  return r ?? zE;
}, me = (e, t, r) => {
  switch (t) {
    case "xAxis":
      return $t(e, r);
    case "yAxis":
      return Rt(e, r);
    case "zAxis":
      return sl(e, r);
    case "angleAxis":
      return ol(e, r);
    case "radiusAxis":
      return ul(e, r);
    default:
      throw new Error("Unexpected axis type: ".concat(t));
  }
}, FE = (e, t, r) => {
  switch (t) {
    case "xAxis":
      return $t(e, r);
    case "yAxis":
      return Rt(e, r);
    default:
      throw new Error("Unexpected axis type: ".concat(t));
  }
}, Bn = (e, t, r) => {
  switch (t) {
    case "xAxis":
      return $t(e, r);
    case "yAxis":
      return Rt(e, r);
    case "angleAxis":
      return ol(e, r);
    case "radiusAxis":
      return ul(e, r);
    default:
      throw new Error("Unexpected axis type: ".concat(t));
  }
}, ny = (e) => e.graphicalItems.cartesianItems.some((t) => t.type === "bar") || e.graphicalItems.polarItems.some((t) => t.type === "radialBar");
function fl(e, t) {
  return (r) => {
    switch (e) {
      case "xAxis":
        return "xAxisId" in r && r.xAxisId === t;
      case "yAxis":
        return "yAxisId" in r && r.yAxisId === t;
      case "zAxis":
        return "zAxisId" in r && r.zAxisId === t;
      case "angleAxis":
        return "angleAxisId" in r && r.angleAxisId === t;
      case "radiusAxis":
        return "radiusAxisId" in r && r.radiusAxisId === t;
      default:
        return !1;
    }
  };
}
var Aa = (e) => e.graphicalItems.cartesianItems, qE = E([le, Ln], fl), dl = (e, t, r) => e.filter(r).filter((n) => t?.includeHidden === !0 ? !0 : !n.hide), Kn = E([Aa, me, qE], dl), iy = E([Kn], (e) => e.filter((t) => t.type === "area" || t.type === "bar").filter(Pa)), ay = (e) => e.filter((t) => !("stackId" in t) || t.stackId === void 0), oy = E([Kn], ay), vl = (e) => e.map((t) => t.data).filter(Boolean).flat(1), WE = E([Kn], vl), hl = (e, t) => {
  var {
    chartData: r = [],
    dataStartIndex: n,
    dataEndIndex: i
  } = t;
  return e.length > 0 ? e : r.slice(n, i + 1);
}, pl = E([WE, ba], hl), ml = (e, t, r) => t?.dataKey != null ? e.map((n) => ({
  value: ne(n, t.dataKey)
})) : r.length > 0 ? r.map((n) => n.dataKey).flatMap((n) => e.map((i) => ({
  value: ne(i, n)
}))) : e.map((n) => ({
  value: n
})), Ea = E([pl, me, Kn], ml);
function uy(e, t) {
  switch (e) {
    case "xAxis":
      return t.direction === "x";
    case "yAxis":
      return t.direction === "y";
    default:
      return !1;
  }
}
function Ar(e) {
  return e.filter((t) => gt(t) || t instanceof Date).map(Number).filter((t) => Ge(t) === !1);
}
function UE(e, t, r) {
  return !r || typeof t != "number" || Ge(t) ? [] : r.length ? Ar(r.flatMap((n) => {
    var i = ne(e, n.dataKey), a, o;
    if (Array.isArray(i) ? [a, o] = i : a = o = i, !(!Ze(a) || !Ze(o)))
      return [t - a, t + o];
  })) : [];
}
var VE = E([iy, ba, Se], ey), cy = (e, t, r) => {
  var n = {}, i = t.reduce((a, o) => (o.stackId == null || (a[o.stackId] == null && (a[o.stackId] = []), a[o.stackId].push(o)), a), n);
  return Object.fromEntries(Object.entries(i).map((a) => {
    var [o, u] = a, c = u.map(ll);
    return [o, {
      // @ts-expect-error getStackedData requires that the input is array of objects, Recharts does not test for that
      stackedData: Xx(e, c, r),
      graphicalItems: u
    }];
  }));
}, qu = E([VE, iy, Rn], cy), ly = (e, t, r) => {
  var {
    dataStartIndex: n,
    dataEndIndex: i
  } = t;
  if (r !== "zAxis") {
    var a = tO(e, n, i);
    if (!(a != null && a[0] === 0 && a[1] === 0))
      return a;
  }
}, YE = E([qu, er, le], ly), sy = (e, t, r, n, i) => r.length > 0 ? e.flatMap((a) => r.flatMap((o) => {
  var u, c, s = (u = n[o.id]) === null || u === void 0 ? void 0 : u.filter((f) => uy(i, f)), l = ne(a, (c = t.dataKey) !== null && c !== void 0 ? c : o.dataKey);
  return {
    value: l,
    errorDomain: UE(a, l, s)
  };
})).filter(Boolean) : t?.dataKey != null ? e.map((a) => ({
  value: ne(a, t.dataKey),
  errorDomain: []
})) : e.map((a) => ({
  value: a,
  errorDomain: []
})), Sa = (e) => e.errorBars, fy = (e, t, r) => e.flatMap((n) => t[n.id]).filter(Boolean).filter((n) => uy(r, n));
E([oy, Sa, le], fy);
var HE = E([pl, me, oy, Sa, le], sy);
function GE(e) {
  var {
    value: t
  } = e;
  if (gt(t) || t instanceof Date)
    return t;
}
var Gd = (e) => {
  var t = e.flatMap((n) => [n.value, n.errorDomain]).flat(1), r = Ar(t);
  if (r.length !== 0)
    return [Math.min(...r), Math.max(...r)];
}, XE = (e, t, r) => {
  var n = e.map(GE).filter((i) => i != null);
  return r && (t.dataKey == null || t.allowDuplicatedCategory && bh(n)) ? Xp(0, e.length) : t.allowDuplicatedCategory ? n : Array.from(new Set(n));
}, yl = (e) => {
  var t;
  if (e == null || !("domain" in e))
    return Fu;
  if (e.domain != null)
    return e.domain;
  if (e.ticks != null) {
    if (e.type === "number") {
      var r = Ar(e.ticks);
      return [Math.min(...r), Math.max(...r)];
    }
    if (e.type === "category")
      return e.ticks.map(String);
  }
  return (t = e?.domain) !== null && t !== void 0 ? t : Fu;
}, zi = function() {
  for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++)
    r[n] = arguments[n];
  var i = r.filter(Boolean);
  if (i.length !== 0) {
    var a = i.flat(), o = Math.min(...a), u = Math.max(...a);
    return [o, u];
  }
}, dy = (e) => e.referenceElements.dots, Gr = (e, t, r) => e.filter((n) => n.ifOverflow === "extendDomain").filter((n) => t === "xAxis" ? n.xAxisId === r : n.yAxisId === r), ZE = E([dy, le, Ln], Gr), vy = (e) => e.referenceElements.areas, QE = E([vy, le, Ln], Gr), hy = (e) => e.referenceElements.lines, JE = E([hy, le, Ln], Gr), py = (e, t) => {
  var r = Ar(e.map((n) => t === "xAxis" ? n.x : n.y));
  if (r.length !== 0)
    return [Math.min(...r), Math.max(...r)];
}, eS = E(ZE, le, py), my = (e, t) => {
  var r = Ar(e.flatMap((n) => [t === "xAxis" ? n.x1 : n.y1, t === "xAxis" ? n.x2 : n.y2]));
  if (r.length !== 0)
    return [Math.min(...r), Math.max(...r)];
}, tS = E([QE, le], my), yy = (e, t) => {
  var r = Ar(e.map((n) => t === "xAxis" ? n.x : n.y));
  if (r.length !== 0)
    return [Math.min(...r), Math.max(...r)];
}, rS = E(JE, le, yy), nS = E(eS, rS, tS, (e, t, r) => zi(e, r, t)), gy = E([me], yl), gl = (e, t, r, n, i, a, o) => {
  var u = gE(t, e.allowDataOverflow);
  if (u != null)
    return u;
  var c = a === "vertical" && o === "xAxis" || a === "horizontal" && o === "yAxis", s = c ? zi(r, i, Gd(n)) : zi(i, Gd(n));
  return bE(t, s, e.allowDataOverflow);
}, iS = E([me, gy, YE, HE, nS, q, le], gl), aS = [0, 1], bl = (e, t, r, n, i, a, o) => {
  if (!((e == null || r == null || r.length === 0) && o === void 0)) {
    var {
      dataKey: u,
      type: c
    } = e, s = Xt(t, a);
    return s && u == null ? Xp(0, r.length) : c === "category" ? XE(n, e, s) : i === "expand" ? aS : o;
  }
}, wl = E([me, q, pl, Ea, Rn, le, iS], bl), by = (e, t, r, n, i) => {
  if (e != null) {
    var {
      scale: a,
      type: o
    } = e;
    if (a === "auto")
      return t === "radial" && i === "radiusAxis" ? "band" : t === "radial" && i === "angleAxis" ? "linear" : o === "category" && n && (n.indexOf("LineChart") >= 0 || n.indexOf("AreaChart") >= 0 || n.indexOf("ComposedChart") >= 0 && !r) ? "point" : o === "category" ? "band" : "linear";
    if (typeof a == "string") {
      var u = "scale".concat(An(a));
      return u in sn ? u : "point";
    }
  }
}, Xr = E([me, q, ny, nl, le], by);
function oS(e) {
  if (e != null) {
    if (e in sn)
      return sn[e]();
    var t = "scale".concat(An(e));
    if (t in sn)
      return sn[t]();
  }
}
function xl(e, t, r, n) {
  if (!(r == null || n == null)) {
    if (typeof e.scale == "function")
      return e.scale.copy().domain(r).range(n);
    var i = oS(t);
    if (i != null) {
      var a = i.domain(r).range(n);
      return Ux(a), a;
    }
  }
}
var Ol = (e, t, r) => {
  var n = yl(t);
  if (!(r !== "auto" && r !== "linear")) {
    if (t != null && t.tickCount && Array.isArray(n) && (n[0] === "auto" || n[1] === "auto") && Kr(e))
      return jE(e, t.tickCount, t.allowDecimals);
    if (t != null && t.tickCount && t.type === "number" && Kr(e))
      return CE(e, t.tickCount, t.allowDecimals);
  }
}, Pl = E([wl, Bn, Xr], Ol), Al = (e, t, r, n) => {
  if (
    /*
     * Angle axis for some reason uses nice ticks when rendering axis tick labels,
     * but doesn't use nice ticks for extending domain like all the other axes do.
     * Not really sure why? Is there a good reason,
     * or is it just because someone added support for nice ticks to the other axes and forgot this one?
     */
    n !== "angleAxis" && e?.type === "number" && Kr(t) && Array.isArray(r) && r.length > 0
  ) {
    var i = t[0], a = r[0], o = t[1], u = r[r.length - 1];
    return [Math.min(i, a), Math.max(o, u)];
  }
  return t;
}, uS = E([me, wl, Pl, le], Al), cS = E(Ea, me, (e, t) => {
  if (!(!t || t.type !== "number")) {
    var r = 1 / 0, n = Array.from(Ar(e.map((u) => u.value))).sort((u, c) => u - c);
    if (n.length < 2)
      return 1 / 0;
    var i = n[n.length - 1] - n[0];
    if (i === 0)
      return 1 / 0;
    for (var a = 0; a < n.length - 1; a++) {
      var o = n[a + 1] - n[a];
      r = Math.min(r, o);
    }
    return r / i;
  }
}), wy = E(cS, q, Vm, we, (e, t, r, n) => n, (e, t, r, n, i) => {
  if (!Ze(e))
    return 0;
  var a = t === "vertical" ? n.height : n.width;
  if (i === "gap")
    return e * a / 2;
  if (i === "no-gap") {
    var o = ke(r, e * a), u = e * a / 2;
    return u - o - (u - o) / a * o;
  }
  return 0;
}), lS = (e, t) => {
  var r = $t(e, t);
  return r == null || typeof r.padding != "string" ? 0 : wy(e, "xAxis", t, r.padding);
}, sS = (e, t) => {
  var r = Rt(e, t);
  return r == null || typeof r.padding != "string" ? 0 : wy(e, "yAxis", t, r.padding);
}, fS = E($t, lS, (e, t) => {
  var r, n;
  if (e == null)
    return {
      left: 0,
      right: 0
    };
  var {
    padding: i
  } = e;
  return typeof i == "string" ? {
    left: t,
    right: t
  } : {
    left: ((r = i.left) !== null && r !== void 0 ? r : 0) + t,
    right: ((n = i.right) !== null && n !== void 0 ? n : 0) + t
  };
}), dS = E(Rt, sS, (e, t) => {
  var r, n;
  if (e == null)
    return {
      top: 0,
      bottom: 0
    };
  var {
    padding: i
  } = e;
  return typeof i == "string" ? {
    top: t,
    bottom: t
  } : {
    top: ((r = i.top) !== null && r !== void 0 ? r : 0) + t,
    bottom: ((n = i.bottom) !== null && n !== void 0 ? n : 0) + t
  };
}), vS = E([we, fS, fa, sa, (e, t, r) => r], (e, t, r, n, i) => {
  var {
    padding: a
  } = n;
  return i ? [a.left, r.width - a.right] : [e.left + t.left, e.left + e.width - t.right];
}), hS = E([we, q, dS, fa, sa, (e, t, r) => r], (e, t, r, n, i, a) => {
  var {
    padding: o
  } = i;
  return a ? [n.height - o.bottom, o.top] : t === "horizontal" ? [e.top + e.height - r.bottom, e.top + r.top] : [e.top + r.top, e.top + e.height - r.bottom];
}), zn = (e, t, r, n) => {
  var i;
  switch (t) {
    case "xAxis":
      return vS(e, r, n);
    case "yAxis":
      return hS(e, r, n);
    case "zAxis":
      return (i = sl(e, r)) === null || i === void 0 ? void 0 : i.range;
    case "angleAxis":
      return Xm(e);
    case "radiusAxis":
      return Zm(e, r);
    default:
      return;
  }
}, xy = E([me, zn], xa), Zr = E([me, Xr, uS, xy], xl);
E([Kn, Sa, le], fy);
function Oy(e, t) {
  return e.id < t.id ? -1 : e.id > t.id ? 1 : 0;
}
var _a = (e, t) => t, Ta = (e, t, r) => r, pS = E(ca, _a, Ta, (e, t, r) => e.filter((n) => n.orientation === t).filter((n) => n.mirror === r).sort(Oy)), mS = E(la, _a, Ta, (e, t, r) => e.filter((n) => n.orientation === t).filter((n) => n.mirror === r).sort(Oy)), Py = (e, t) => ({
  width: e.width,
  height: t.height
}), yS = (e, t) => {
  var r = typeof t.width == "number" ? t.width : Cn;
  return {
    width: r,
    height: e.height
  };
}, Ay = E(we, $t, Py), gS = (e, t, r) => {
  switch (t) {
    case "top":
      return e.top;
    case "bottom":
      return r - e.bottom;
    default:
      return 0;
  }
}, bS = (e, t, r) => {
  switch (t) {
    case "left":
      return e.left;
    case "right":
      return r - e.right;
    default:
      return 0;
  }
}, wS = E(It, we, pS, _a, Ta, (e, t, r, n, i) => {
  var a = {}, o;
  return r.forEach((u) => {
    var c = Py(t, u);
    o == null && (o = gS(t, n, e));
    var s = n === "top" && !i || n === "bottom" && i;
    a[u.id] = o - Number(s) * c.height, o += (s ? -1 : 1) * c.height;
  }), a;
}), xS = E(kt, we, mS, _a, Ta, (e, t, r, n, i) => {
  var a = {}, o;
  return r.forEach((u) => {
    var c = yS(t, u);
    o == null && (o = bS(t, n, e));
    var s = n === "left" && !i || n === "right" && i;
    a[u.id] = o - Number(s) * c.width, o += (s ? -1 : 1) * c.width;
  }), a;
}), OS = (e, t) => {
  var r = $t(e, t);
  if (r != null)
    return wS(e, r.orientation, r.mirror);
}, PS = E([we, $t, OS, (e, t) => t], (e, t, r, n) => {
  if (t != null) {
    var i = r?.[n];
    return i == null ? {
      x: e.left,
      y: 0
    } : {
      x: e.left,
      y: i
    };
  }
}), AS = (e, t) => {
  var r = Rt(e, t);
  if (r != null)
    return xS(e, r.orientation, r.mirror);
}, ES = E([we, Rt, AS, (e, t) => t], (e, t, r, n) => {
  if (t != null) {
    var i = r?.[n];
    return i == null ? {
      x: 0,
      y: e.top
    } : {
      x: i,
      y: e.top
    };
  }
}), Ey = E(we, Rt, (e, t) => {
  var r = typeof t.width == "number" ? t.width : Cn;
  return {
    width: r,
    height: e.height
  };
}), Xd = (e, t, r) => {
  switch (t) {
    case "xAxis":
      return Ay(e, r).width;
    case "yAxis":
      return Ey(e, r).height;
    default:
      return;
  }
}, Sy = (e, t, r, n) => {
  if (r != null) {
    var {
      allowDuplicatedCategory: i,
      type: a,
      dataKey: o
    } = r, u = Xt(e, n), c = t.map((s) => s.value);
    if (o && u && a === "category" && i && bh(c))
      return c;
  }
}, El = E([q, Ea, me, le], Sy), _y = (e, t, r, n) => {
  if (!(r == null || r.dataKey == null)) {
    var {
      type: i,
      scale: a
    } = r, o = Xt(e, n);
    if (o && (i === "number" || a !== "auto"))
      return t.map((u) => u.value);
  }
}, Sl = E([q, Ea, Bn, le], _y), Zd = E([q, FE, Xr, Zr, El, Sl, zn, Pl, le], (e, t, r, n, i, a, o, u, c) => {
  if (t == null)
    return null;
  var s = Xt(e, c);
  return {
    angle: t.angle,
    interval: t.interval,
    minTickGap: t.minTickGap,
    orientation: t.orientation,
    tick: t.tick,
    tickCount: t.tickCount,
    tickFormatter: t.tickFormatter,
    ticks: t.ticks,
    type: t.type,
    unit: t.unit,
    axisType: c,
    categoricalDomain: a,
    duplicateDomain: i,
    isCategorical: s,
    niceTicks: u,
    range: o,
    realScaleType: r,
    scale: n
  };
}), SS = (e, t, r, n, i, a, o, u, c) => {
  if (!(t == null || n == null)) {
    var s = Xt(e, c), {
      type: l,
      ticks: f,
      tickCount: d
    } = t, v = r === "scaleBand" && typeof n.bandwidth == "function" ? n.bandwidth() / 2 : 2, p = l === "category" && n.bandwidth ? n.bandwidth() / v : 0;
    p = c === "angleAxis" && a != null && a.length >= 2 ? Ae(a[0] - a[1]) * 2 * p : p;
    var h = f || i;
    if (h) {
      var m = h.map((y, w) => {
        var b = o ? o.indexOf(y) : y;
        return {
          index: w,
          // If the scaleContent is not a number, the coordinate will be NaN.
          // That could be the case for example with a PointScale and a string as domain.
          coordinate: n(b) + p,
          value: y,
          offset: p
        };
      });
      return m.filter((y) => !Ge(y.coordinate));
    }
    return s && u ? u.map((y, w) => ({
      coordinate: n(y) + p,
      value: y,
      index: w,
      offset: p
    })) : n.ticks ? n.ticks(d).map((y) => ({
      coordinate: n(y) + p,
      value: y,
      offset: p
    })) : n.domain().map((y, w) => ({
      coordinate: n(y) + p,
      value: o ? o[y] : y,
      index: w,
      offset: p
    }));
  }
}, Ty = E([q, Bn, Xr, Zr, Pl, zn, El, Sl, le], SS), _S = (e, t, r, n, i, a, o) => {
  if (!(t == null || r == null || n == null || n[0] === n[1])) {
    var u = Xt(e, o), {
      tickCount: c
    } = t, s = 0;
    return s = o === "angleAxis" && n?.length >= 2 ? Ae(n[0] - n[1]) * 2 * s : s, u && a ? a.map((l, f) => ({
      coordinate: r(l) + s,
      value: l,
      index: f,
      offset: s
    })) : r.ticks ? r.ticks(c).map((l) => ({
      coordinate: r(l) + s,
      value: l,
      offset: s
    })) : r.domain().map((l, f) => ({
      coordinate: r(l) + s,
      value: i ? i[l] : l,
      index: f,
      offset: s
    }));
  }
}, Wt = E([q, Bn, Zr, zn, El, Sl, le], _S), Ut = E(me, Zr, (e, t) => {
  if (!(e == null || t == null))
    return Ki(Ki({}, e), {}, {
      scale: t
    });
}), TS = E([me, Xr, wl, xy], xl);
E((e, t, r) => sl(e, r), TS, (e, t) => {
  if (!(e == null || t == null))
    return Ki(Ki({}, e), {}, {
      scale: t
    });
});
var jS = E([q, ca, la], (e, t, r) => {
  switch (e) {
    case "horizontal":
      return t.some((n) => n.reversed) ? "right-to-left" : "left-to-right";
    case "vertical":
      return r.some((n) => n.reversed) ? "bottom-to-top" : "top-to-bottom";
    // TODO: make this better. For now, right arrow triggers "forward", left arrow "back"
    // however, the tooltip moves an unintuitive direction because of how the indices are rendered
    case "centric":
    case "radial":
      return "left-to-right";
    default:
      return;
  }
}), jy = (e) => e.options.defaultTooltipEventType, Cy = (e) => e.options.validateTooltipEventTypes;
function Dy(e, t, r) {
  if (e == null)
    return t;
  var n = e ? "axis" : "item";
  return r == null ? t : r.includes(n) ? n : t;
}
function _l(e, t) {
  var r = jy(e), n = Cy(e);
  return Dy(t, r, n);
}
function CS(e) {
  return I((t) => _l(t, e));
}
var My = (e, t) => {
  var r, n = Number(t);
  if (!(Ge(n) || t == null))
    return n >= 0 ? e == null || (r = e[n]) === null || r === void 0 ? void 0 : r.value : void 0;
}, DS = (e) => e.tooltip.settings, Ft = {
  active: !1,
  index: null,
  dataKey: void 0,
  coordinate: void 0
}, MS = {
  itemInteraction: {
    click: Ft,
    hover: Ft
  },
  axisInteraction: {
    click: Ft,
    hover: Ft
  },
  keyboardInteraction: Ft,
  syncInteraction: {
    active: !1,
    index: null,
    dataKey: void 0,
    label: void 0,
    coordinate: void 0
  },
  tooltipItemPayloads: [],
  settings: {
    shared: void 0,
    trigger: "hover",
    axisId: 0,
    active: !1,
    defaultIndex: void 0
  }
}, ky = Je({
  name: "tooltip",
  initialState: MS,
  reducers: {
    addTooltipEntrySettings(e, t) {
      e.tooltipItemPayloads.push(t.payload);
    },
    removeTooltipEntrySettings(e, t) {
      var r = St(e).tooltipItemPayloads.indexOf(t.payload);
      r > -1 && e.tooltipItemPayloads.splice(r, 1);
    },
    setTooltipSettingsState(e, t) {
      e.settings = t.payload;
    },
    setActiveMouseOverItemIndex(e, t) {
      e.syncInteraction.active = !1, e.keyboardInteraction.active = !1, e.itemInteraction.hover.active = !0, e.itemInteraction.hover.index = t.payload.activeIndex, e.itemInteraction.hover.dataKey = t.payload.activeDataKey, e.itemInteraction.hover.coordinate = t.payload.activeCoordinate;
    },
    mouseLeaveChart(e) {
      e.itemInteraction.hover.active = !1, e.axisInteraction.hover.active = !1;
    },
    mouseLeaveItem(e) {
      e.itemInteraction.hover.active = !1;
    },
    setActiveClickItemIndex(e, t) {
      e.syncInteraction.active = !1, e.itemInteraction.click.active = !0, e.keyboardInteraction.active = !1, e.itemInteraction.click.index = t.payload.activeIndex, e.itemInteraction.click.dataKey = t.payload.activeDataKey, e.itemInteraction.click.coordinate = t.payload.activeCoordinate;
    },
    setMouseOverAxisIndex(e, t) {
      e.syncInteraction.active = !1, e.axisInteraction.hover.active = !0, e.keyboardInteraction.active = !1, e.axisInteraction.hover.index = t.payload.activeIndex, e.axisInteraction.hover.dataKey = t.payload.activeDataKey, e.axisInteraction.hover.coordinate = t.payload.activeCoordinate;
    },
    setMouseClickAxisIndex(e, t) {
      e.syncInteraction.active = !1, e.keyboardInteraction.active = !1, e.axisInteraction.click.active = !0, e.axisInteraction.click.index = t.payload.activeIndex, e.axisInteraction.click.dataKey = t.payload.activeDataKey, e.axisInteraction.click.coordinate = t.payload.activeCoordinate;
    },
    setSyncInteraction(e, t) {
      e.syncInteraction = t.payload;
    },
    setKeyboardInteraction(e, t) {
      e.keyboardInteraction.active = t.payload.active, e.keyboardInteraction.index = t.payload.activeIndex, e.keyboardInteraction.coordinate = t.payload.activeCoordinate, e.keyboardInteraction.dataKey = t.payload.activeDataKey;
    }
  }
}), {
  addTooltipEntrySettings: kS,
  removeTooltipEntrySettings: IS,
  setTooltipSettingsState: NS,
  setActiveMouseOverItemIndex: Iy,
  mouseLeaveItem: $S,
  mouseLeaveChart: Ny,
  setActiveClickItemIndex: RS,
  setMouseOverAxisIndex: $y,
  setMouseClickAxisIndex: LS,
  setSyncInteraction: Wu,
  setKeyboardInteraction: Uu
} = ky.actions, BS = ky.reducer;
function Qd(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function ui(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Qd(Object(r), !0).forEach(function(n) {
      KS(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Qd(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function KS(e, t, r) {
  return (t = zS(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function zS(e) {
  var t = FS(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function FS(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function qS(e, t, r) {
  return t === "axis" ? r === "click" ? e.axisInteraction.click : e.axisInteraction.hover : r === "click" ? e.itemInteraction.click : e.itemInteraction.hover;
}
function WS(e) {
  return e.index != null;
}
var Ry = (e, t, r, n) => {
  if (t == null)
    return Ft;
  var i = qS(e, t, r);
  if (i == null)
    return Ft;
  if (i.active)
    return i;
  if (e.keyboardInteraction.active)
    return e.keyboardInteraction;
  if (e.syncInteraction.active && e.syncInteraction.index != null)
    return e.syncInteraction;
  var a = e.settings.active === !0;
  if (WS(i)) {
    if (a)
      return ui(ui({}, i), {}, {
        active: !0
      });
  } else if (n != null)
    return {
      active: !0,
      coordinate: void 0,
      dataKey: void 0,
      index: n
    };
  return ui(ui({}, Ft), {}, {
    coordinate: i.coordinate
  });
}, Tl = (e, t) => {
  var r = e?.index;
  if (r == null)
    return null;
  var n = Number(r);
  if (!Ze(n))
    return r;
  var i = 0, a = 1 / 0;
  return t.length > 0 && (a = t.length - 1), String(Math.max(i, Math.min(n, a)));
}, Ly = (e, t, r, n, i, a, o, u) => {
  if (!(a == null || u == null)) {
    var c = o[0], s = c == null ? void 0 : u(c.positions, a);
    if (s != null)
      return s;
    var l = i?.[Number(a)];
    if (l)
      switch (r) {
        case "horizontal":
          return {
            x: l.coordinate,
            y: (n.top + t) / 2
          };
        default:
          return {
            x: (n.left + e) / 2,
            y: l.coordinate
          };
      }
  }
}, By = (e, t, r, n) => {
  if (t === "axis")
    return e.tooltipItemPayloads;
  if (e.tooltipItemPayloads.length === 0)
    return [];
  var i;
  return r === "hover" ? i = e.itemInteraction.hover.dataKey : i = e.itemInteraction.click.dataKey, i == null && n != null ? [e.tooltipItemPayloads[0]] : e.tooltipItemPayloads.filter((a) => {
    var o;
    return ((o = a.settings) === null || o === void 0 ? void 0 : o.dataKey) === i;
  });
}, Fn = (e) => e.options.tooltipPayloadSearcher, Qr = (e) => e.tooltip;
function Jd(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function ev(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Jd(Object(r), !0).forEach(function(n) {
      US(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Jd(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function US(e, t, r) {
  return (t = VS(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function VS(e) {
  var t = YS(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function YS(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function HS(e, t) {
  return e ?? t;
}
var Ky = (e, t, r, n, i, a, o) => {
  if (!(t == null || a == null)) {
    var {
      chartData: u,
      computedData: c,
      dataStartIndex: s,
      dataEndIndex: l
    } = r, f = [];
    return e.reduce((d, v) => {
      var p, {
        dataDefinedOnItem: h,
        settings: m
      } = v, y = HS(h, u), w = Array.isArray(y) ? Dp(y, s, l) : y, b = (p = m?.dataKey) !== null && p !== void 0 ? p : n, P = m?.nameKey, O;
      if (n && Array.isArray(w) && /*
       * findEntryInArray won't work for Scatter because Scatter provides an array of arrays
       * as tooltip payloads and findEntryInArray is not prepared to handle that.
       * Sad but also ScatterChart only allows 'item' tooltipEventType
       * and also this is only a problem if there are multiple Scatters and each has its own data array
       * so let's fix that some other time.
       */
      !Array.isArray(w[0]) && /*
       * If the tooltipEventType is 'axis', we should search for the dataKey in the sliced data
       * because thanks to allowDuplicatedCategory=false, the order of elements in the array
       * no longer matches the order of elements in the original data
       * and so we need to search by the active dataKey + label rather than by index.
       *
       * The same happens if multiple graphical items are present in the chart
       * and each of them has its own data array. Those arrays get concatenated
       * and again the tooltip index no longer matches the original data.
       *
       * On the other hand the tooltipEventType 'item' should always search by index
       * because we get the index from interacting over the individual elements
       * which is always accurate, irrespective of the allowDuplicatedCategory setting.
       */
      o === "axis" ? O = wh(w, n, i) : O = a(w, t, c, P), Array.isArray(O))
        O.forEach((A) => {
          var S = ev(ev({}, m), {}, {
            name: A.name,
            unit: A.unit,
            // color and fill are erased to keep 100% the identical behaviour to recharts 2.x - but there's nothing stopping us from returning them here. It's technically a breaking change.
            color: void 0,
            // color and fill are erased to keep 100% the identical behaviour to recharts 2.x - but there's nothing stopping us from returning them here. It's technically a breaking change.
            fill: void 0
          });
          d.push($f({
            tooltipEntrySettings: S,
            dataKey: A.dataKey,
            payload: A.payload,
            // @ts-expect-error getValueByDataKey does not validate the output type
            value: ne(A.payload, A.dataKey),
            name: A.name
          }));
        });
      else {
        var x;
        d.push($f({
          tooltipEntrySettings: m,
          dataKey: b,
          payload: O,
          // @ts-expect-error getValueByDataKey does not validate the output type
          value: ne(O, b),
          // @ts-expect-error getValueByDataKey does not validate the output type
          name: (x = ne(O, P)) !== null && x !== void 0 ? x : m?.name
        }));
      }
      return d;
    }, f);
  }
}, jl = E([Se, q, ny, nl, Oe], by), GS = E([(e) => e.graphicalItems.cartesianItems, (e) => e.graphicalItems.polarItems], (e, t) => [...e, ...t]), XS = E([Oe, Hr], fl), qn = E([GS, Se, XS], dl), ZS = E([qn], (e) => e.filter(Pa)), QS = E([qn], vl), Jr = E([QS, er], hl), JS = E([ZS, er, Se], ey), Cl = E([Jr, Se, qn], ml), e_ = E([Se], yl), t_ = E([qn], (e) => e.filter(Pa)), r_ = E([JS, t_, Rn], cy), n_ = E([r_, er, Oe], ly), i_ = E([qn], ay), a_ = E([Jr, Se, i_, Sa, Oe], sy), o_ = E([dy, Oe, Hr], Gr), u_ = E([o_, Oe], py), c_ = E([vy, Oe, Hr], Gr), l_ = E([c_, Oe], my), s_ = E([hy, Oe, Hr], Gr), f_ = E([s_, Oe], yy), d_ = E([u_, f_, l_], zi), v_ = E([Se, e_, n_, a_, d_, q, Oe], gl), zy = E([Se, q, Jr, Cl, Rn, Oe, v_], bl), h_ = E([zy, Se, jl], Ol), p_ = E([Se, zy, h_, Oe], Al), Fy = (e) => {
  var t = Oe(e), r = Hr(e), n = !1;
  return zn(e, t, r, n);
}, qy = E([Se, Fy], xa), Wy = E([Se, jl, p_, qy], xl), m_ = E([q, Cl, Se, Oe], Sy), y_ = E([q, Cl, Se, Oe], _y), g_ = (e, t, r, n, i, a, o, u) => {
  if (t) {
    var {
      type: c
    } = t, s = Xt(e, u);
    if (n) {
      var l = r === "scaleBand" && n.bandwidth ? n.bandwidth() / 2 : 2, f = c === "category" && n.bandwidth ? n.bandwidth() / l : 0;
      return f = u === "angleAxis" && i != null && i?.length >= 2 ? Ae(i[0] - i[1]) * 2 * f : f, s && o ? o.map((d, v) => ({
        coordinate: n(d) + f,
        value: d,
        index: v,
        offset: f
      })) : n.domain().map((d, v) => ({
        coordinate: n(d) + f,
        value: a ? a[d] : d,
        index: v,
        offset: f
      }));
    }
  }
}, Lt = E([q, Se, jl, Wy, Fy, m_, y_, Oe], g_), Dl = E([jy, Cy, DS], (e, t, r) => Dy(r.shared, e, t)), Uy = (e) => e.tooltip.settings.trigger, Ml = (e) => e.tooltip.settings.defaultIndex, ja = E([Qr, Dl, Uy, Ml], Ry), Vt = E([ja, Jr], Tl), Vy = E([Lt, Vt], My), Yy = E([ja], (e) => {
  if (e)
    return e.dataKey;
}), Hy = E([Qr, Dl, Uy, Ml], By), b_ = E([kt, It, q, we, Lt, Ml, Hy, Fn], Ly), w_ = E([ja, b_], (e, t) => e != null && e.coordinate ? e.coordinate : t), x_ = E([ja], (e) => e.active), O_ = E([Hy, Vt, er, Jm, Vy, Fn, Dl], Ky), P_ = E([O_], (e) => {
  if (e != null) {
    var t = e.map((r) => r.payload).filter((r) => r != null);
    return Array.from(new Set(t));
  }
});
function tv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function rv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? tv(Object(r), !0).forEach(function(n) {
      A_(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : tv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function A_(e, t, r) {
  return (t = E_(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function E_(e) {
  var t = S_(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function S_(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var __ = () => I(Se), T_ = () => {
  var e = __(), t = I(Lt), r = I(Wy);
  return mn(rv(rv({}, e), {}, {
    scale: r
  }), t);
}, j_ = () => I(nl), kl = (e, t) => t, Gy = (e, t, r) => r, Il = (e, t, r, n) => n, C_ = E(Lt, (e) => na(e, (t) => t.coordinate)), Nl = E([Qr, kl, Gy, Il], Ry), Xy = E([Nl, Jr], Tl), D_ = (e, t, r) => {
  if (t != null) {
    var n = Qr(e);
    return t === "axis" ? r === "hover" ? n.axisInteraction.hover.dataKey : n.axisInteraction.click.dataKey : r === "hover" ? n.itemInteraction.hover.dataKey : n.itemInteraction.click.dataKey;
  }
}, Zy = E([Qr, kl, Gy, Il], By), Fi = E([kt, It, q, we, Lt, Il, Zy, Fn], Ly), M_ = E([Nl, Fi], (e, t) => {
  var r;
  return (r = e.coordinate) !== null && r !== void 0 ? r : t;
}), Qy = E(Lt, Xy, My), k_ = E([Zy, Xy, er, Jm, Qy, Fn, kl], Ky), I_ = E([Nl], (e) => ({
  isActive: e.active,
  activeIndex: e.index
})), N_ = (e, t, r, n, i, a, o, u) => {
  if (!(!e || !t || !n || !i || !a)) {
    var c = rO(e.chartX, e.chartY, t, r, u);
    if (c) {
      var s = iO(c, t), l = qx(s, o, a, n, i), f = nO(t, a, l, c);
      return {
        activeIndex: String(l),
        activeCoordinate: f
      };
    }
  }
};
function Vu() {
  return Vu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Vu.apply(null, arguments);
}
function nv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function ci(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? nv(Object(r), !0).forEach(function(n) {
      $_(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : nv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function $_(e, t, r) {
  return (t = R_(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function R_(e) {
  var t = L_(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function L_(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function B_(e) {
  var {
    coordinate: t,
    payload: r,
    index: n,
    offset: i,
    tooltipAxisBandSize: a,
    layout: o,
    cursor: u,
    tooltipEventType: c,
    chartName: s
  } = e, l = t, f = r, d = n;
  if (!u || !l || s !== "ScatterChart" && c !== "axis")
    return null;
  var v, p;
  if (s === "ScatterChart")
    v = l, p = iP;
  else if (s === "BarChart")
    v = aP(o, l, i, a), p = Vp;
  else if (o === "radial") {
    var {
      cx: h,
      cy: m,
      radius: y,
      startAngle: w,
      endAngle: b
    } = Yp(l);
    v = {
      cx: h,
      cy: m,
      startAngle: w,
      endAngle: b,
      innerRadius: y,
      outerRadius: y
    }, p = Gp;
  } else
    v = {
      points: LP(o, l, i)
    }, p = Cc;
  var P = typeof u == "object" && "className" in u ? u.className : void 0, O = ci(ci(ci(ci({
    stroke: "#ccc",
    pointerEvents: "none"
  }, i), v), fe(u, !1)), {}, {
    payload: f,
    payloadIndex: d,
    className: V("recharts-tooltip-cursor", P)
  });
  return /* @__PURE__ */ vt(u) ? /* @__PURE__ */ qr(u, O) : /* @__PURE__ */ vh(p, O);
}
function K_(e) {
  var t = T_(), r = Rp(), n = da(), i = j_();
  return /* @__PURE__ */ g.createElement(B_, Vu({}, e, {
    coordinate: e.coordinate,
    index: e.index,
    payload: e.payload,
    offset: r,
    layout: n,
    tooltipAxisBandSize: t,
    chartName: i
  }));
}
var Jy = /* @__PURE__ */ lt(null), z_ = () => wt(Jy), Uo = { exports: {} }, iv;
function F_() {
  return iv || (iv = 1, (function(e) {
    var t = Object.prototype.hasOwnProperty, r = "~";
    function n() {
    }
    Object.create && (n.prototype = /* @__PURE__ */ Object.create(null), new n().__proto__ || (r = !1));
    function i(c, s, l) {
      this.fn = c, this.context = s, this.once = l || !1;
    }
    function a(c, s, l, f, d) {
      if (typeof l != "function")
        throw new TypeError("The listener must be a function");
      var v = new i(l, f || c, d), p = r ? r + s : s;
      return c._events[p] ? c._events[p].fn ? c._events[p] = [c._events[p], v] : c._events[p].push(v) : (c._events[p] = v, c._eventsCount++), c;
    }
    function o(c, s) {
      --c._eventsCount === 0 ? c._events = new n() : delete c._events[s];
    }
    function u() {
      this._events = new n(), this._eventsCount = 0;
    }
    u.prototype.eventNames = function() {
      var s = [], l, f;
      if (this._eventsCount === 0) return s;
      for (f in l = this._events)
        t.call(l, f) && s.push(r ? f.slice(1) : f);
      return Object.getOwnPropertySymbols ? s.concat(Object.getOwnPropertySymbols(l)) : s;
    }, u.prototype.listeners = function(s) {
      var l = r ? r + s : s, f = this._events[l];
      if (!f) return [];
      if (f.fn) return [f.fn];
      for (var d = 0, v = f.length, p = new Array(v); d < v; d++)
        p[d] = f[d].fn;
      return p;
    }, u.prototype.listenerCount = function(s) {
      var l = r ? r + s : s, f = this._events[l];
      return f ? f.fn ? 1 : f.length : 0;
    }, u.prototype.emit = function(s, l, f, d, v, p) {
      var h = r ? r + s : s;
      if (!this._events[h]) return !1;
      var m = this._events[h], y = arguments.length, w, b;
      if (m.fn) {
        switch (m.once && this.removeListener(s, m.fn, void 0, !0), y) {
          case 1:
            return m.fn.call(m.context), !0;
          case 2:
            return m.fn.call(m.context, l), !0;
          case 3:
            return m.fn.call(m.context, l, f), !0;
          case 4:
            return m.fn.call(m.context, l, f, d), !0;
          case 5:
            return m.fn.call(m.context, l, f, d, v), !0;
          case 6:
            return m.fn.call(m.context, l, f, d, v, p), !0;
        }
        for (b = 1, w = new Array(y - 1); b < y; b++)
          w[b - 1] = arguments[b];
        m.fn.apply(m.context, w);
      } else {
        var P = m.length, O;
        for (b = 0; b < P; b++)
          switch (m[b].once && this.removeListener(s, m[b].fn, void 0, !0), y) {
            case 1:
              m[b].fn.call(m[b].context);
              break;
            case 2:
              m[b].fn.call(m[b].context, l);
              break;
            case 3:
              m[b].fn.call(m[b].context, l, f);
              break;
            case 4:
              m[b].fn.call(m[b].context, l, f, d);
              break;
            default:
              if (!w) for (O = 1, w = new Array(y - 1); O < y; O++)
                w[O - 1] = arguments[O];
              m[b].fn.apply(m[b].context, w);
          }
      }
      return !0;
    }, u.prototype.on = function(s, l, f) {
      return a(this, s, l, f, !1);
    }, u.prototype.once = function(s, l, f) {
      return a(this, s, l, f, !0);
    }, u.prototype.removeListener = function(s, l, f, d) {
      var v = r ? r + s : s;
      if (!this._events[v]) return this;
      if (!l)
        return o(this, v), this;
      var p = this._events[v];
      if (p.fn)
        p.fn === l && (!d || p.once) && (!f || p.context === f) && o(this, v);
      else {
        for (var h = 0, m = [], y = p.length; h < y; h++)
          (p[h].fn !== l || d && !p[h].once || f && p[h].context !== f) && m.push(p[h]);
        m.length ? this._events[v] = m.length === 1 ? m[0] : m : o(this, v);
      }
      return this;
    }, u.prototype.removeAllListeners = function(s) {
      var l;
      return s ? (l = r ? r + s : s, this._events[l] && o(this, l)) : (this._events = new n(), this._eventsCount = 0), this;
    }, u.prototype.off = u.prototype.removeListener, u.prototype.addListener = u.prototype.on, u.prefixed = r, u.EventEmitter = u, e.exports = u;
  })(Uo)), Uo.exports;
}
var q_ = F_();
const W_ = /* @__PURE__ */ Gt(q_);
var Pn = new W_(), Yu = "recharts.syncEvent.tooltip", av = "recharts.syncEvent.brush";
function $l(e, t) {
  if (t) {
    var r = Number.parseInt(t, 10);
    if (!Ge(r))
      return e?.[r];
  }
}
var U_ = {
  chartName: "",
  tooltipPayloadSearcher: void 0,
  eventEmitter: void 0,
  defaultTooltipEventType: "axis"
}, eg = Je({
  name: "options",
  initialState: U_,
  reducers: {
    createEventEmitter: (e) => {
      e.eventEmitter == null && (e.eventEmitter = Symbol("rechartsEventEmitter"));
    }
  }
}), V_ = eg.reducer, {
  createEventEmitter: Y_
} = eg.actions;
function H_(e) {
  return e.tooltip.syncInteraction;
}
var G_ = {
  chartData: void 0,
  computedData: void 0,
  dataStartIndex: 0,
  dataEndIndex: 0
}, tg = Je({
  name: "chartData",
  initialState: G_,
  reducers: {
    setChartData(e, t) {
      if (e.chartData = t.payload, t.payload == null) {
        e.dataStartIndex = 0, e.dataEndIndex = 0;
        return;
      }
      t.payload.length > 0 && e.dataEndIndex !== t.payload.length - 1 && (e.dataEndIndex = t.payload.length - 1);
    },
    setComputedData(e, t) {
      e.computedData = t.payload;
    },
    setDataStartEndIndexes(e, t) {
      var {
        startIndex: r,
        endIndex: n
      } = t.payload;
      r != null && (e.dataStartIndex = r), n != null && (e.dataEndIndex = n);
    }
  }
}), {
  setChartData: ov,
  setDataStartEndIndexes: X_,
  setComputedData: mN
} = tg.actions, Z_ = tg.reducer, Q_ = ["x", "y"];
function uv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function rr(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? uv(Object(r), !0).forEach(function(n) {
      J_(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : uv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function J_(e, t, r) {
  return (t = eT(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function eT(e) {
  var t = tT(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function tT(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function rT(e, t) {
  if (e == null) return {};
  var r, n, i = nT(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function nT(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var rg = () => {
};
function iT() {
  var e = I(il), t = I(al), r = de(), n = I(Ym), i = I(Lt), a = da(), o = Sc(), u = I((c) => c.rootProps.className);
  ae(() => {
    if (e == null)
      return rg;
    var c = (s, l, f) => {
      if (t !== f && e === s) {
        if (n === "index") {
          var d;
          if (o && l !== null && l !== void 0 && (d = l.payload) !== null && d !== void 0 && d.coordinate) {
            var v = l.payload.coordinate, {
              x: p,
              y: h
            } = v, m = rT(v, Q_), y = rr(rr(rr({}, m), typeof p == "number" && {
              x: Math.max(o.x, Math.min(p, o.x + o.width))
            }), typeof h == "number" && {
              y: Math.max(o.y, Math.min(h, o.y + o.height))
            }), w = rr(rr({}, l), {}, {
              payload: rr(rr({}, l.payload), {}, {
                coordinate: y
              })
            });
            r(w);
          } else
            r(l);
          return;
        }
        if (i != null) {
          var b;
          if (typeof n == "function") {
            var P = {
              activeTooltipIndex: l.payload.index == null ? void 0 : Number(l.payload.index),
              isTooltipActive: l.payload.active,
              activeIndex: l.payload.index == null ? void 0 : Number(l.payload.index),
              activeLabel: l.payload.label,
              activeDataKey: l.payload.dataKey,
              activeCoordinate: l.payload.coordinate
            }, O = n(i, P);
            b = i[O];
          } else n === "value" && (b = i.find((N) => String(N.value) === l.payload.label));
          var {
            coordinate: x
          } = l.payload;
          if (b == null || l.payload.active === !1 || x == null || o == null) {
            r(Wu({
              active: !1,
              coordinate: void 0,
              dataKey: void 0,
              index: null,
              label: void 0
            }));
            return;
          }
          var {
            x: A,
            y: S
          } = x, C = Math.min(A, o.x + o.width), D = Math.min(S, o.y + o.height), T = {
            x: a === "horizontal" ? b.coordinate : C,
            y: a === "horizontal" ? D : b.coordinate
          }, j = Wu({
            active: l.payload.active,
            coordinate: T,
            dataKey: l.payload.dataKey,
            index: String(b.index),
            label: l.payload.label
          });
          r(j);
        }
      }
    };
    return Pn.on(Yu, c), () => {
      Pn.off(Yu, c);
    };
  }, [u, r, t, e, n, i, a, o]);
}
function aT() {
  var e = I(il), t = I(al), r = de();
  ae(() => {
    if (e == null)
      return rg;
    var n = (i, a, o) => {
      t !== o && e === i && r(X_(a));
    };
    return Pn.on(av, n), () => {
      Pn.off(av, n);
    };
  }, [r, t, e]);
}
function oT() {
  var e = de();
  ae(() => {
    e(Y_());
  }, [e]), iT(), aT();
}
function uT(e, t, r, n, i, a) {
  var o = I((d) => D_(d, e, t)), u = I(al), c = I(il), s = I(Ym), l = I(H_), f = l?.active;
  ae(() => {
    if (!f && c != null && u != null) {
      var d = Wu({
        active: a,
        coordinate: r,
        dataKey: o,
        index: i,
        label: typeof n == "number" ? String(n) : n
      });
      Pn.emit(Yu, c, d, u);
    }
  }, [f, r, o, i, n, u, c, s, a]);
}
function cv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function lv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? cv(Object(r), !0).forEach(function(n) {
      cT(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : cv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function cT(e, t, r) {
  return (t = lT(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function lT(e) {
  var t = sT(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function sT(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function fT(e) {
  return e.dataKey;
}
function dT(e, t) {
  return /* @__PURE__ */ g.isValidElement(e) ? /* @__PURE__ */ g.cloneElement(e, t) : typeof e == "function" ? /* @__PURE__ */ g.createElement(e, t) : /* @__PURE__ */ g.createElement($O, t);
}
var sv = [], vT = {
  allowEscapeViewBox: {
    x: !1,
    y: !1
  },
  animationDuration: 400,
  animationEasing: "ease",
  axisId: 0,
  contentStyle: {},
  cursor: !0,
  filterNull: !0,
  isAnimationActive: !Zt.isSsr,
  itemSorter: "name",
  itemStyle: {},
  labelStyle: {},
  offset: 10,
  reverseDirection: {
    x: !1,
    y: !1
  },
  separator: " : ",
  trigger: "hover",
  useTranslate3d: !1,
  wrapperStyle: {}
};
function nr(e) {
  var t = Ce(e, vT), {
    active: r,
    allowEscapeViewBox: n,
    animationDuration: i,
    animationEasing: a,
    content: o,
    filterNull: u,
    isAnimationActive: c,
    offset: s,
    payloadUniqBy: l,
    position: f,
    reverseDirection: d,
    useTranslate3d: v,
    wrapperStyle: p,
    cursor: h,
    shared: m,
    trigger: y,
    defaultIndex: w,
    portal: b,
    axisId: P
  } = t, O = de(), x = typeof w == "number" ? String(w) : w;
  ae(() => {
    O(NS({
      shared: m,
      trigger: y,
      axisId: P,
      active: r,
      defaultIndex: x
    }));
  }, [O, m, y, P, r, x]);
  var A = Sc(), S = zp(), C = CS(m), {
    activeIndex: D,
    isActive: T
  } = I((et) => I_(et, C, y, x)), j = I((et) => k_(et, C, y, x)), N = I((et) => Qy(et, C, y, x)), $ = I((et) => M_(et, C, y, x)), B = j, W = z_(), z = r ?? T, [ve, X] = tp([B, z]), ft = C === "axis" ? N : void 0;
  uT(C, y, $, ft, D, z);
  var Er = b ?? W;
  if (Er == null)
    return null;
  var K = B ?? sv;
  z || (K = sv), u && K.length && (K = Xh(B.filter((et) => et.value != null && (et.hide !== !0 || t.includeHidden)), l, fT));
  var Da = K.length > 0, Ma = /* @__PURE__ */ g.createElement(qO, {
    allowEscapeViewBox: n,
    animationDuration: i,
    animationEasing: a,
    isAnimationActive: c,
    active: z,
    coordinate: $,
    hasPayload: Da,
    offset: s,
    position: f,
    reverseDirection: d,
    useTranslate3d: v,
    viewBox: A,
    wrapperStyle: p,
    lastBoundingBox: ve,
    innerRef: X,
    hasPortalFromProps: !!b
  }, dT(o, lv(lv({}, t), {}, {
    // @ts-expect-error renderContent method expects the payload to be mutable, TODO make it immutable
    payload: K,
    label: ft,
    active: z,
    coordinate: $,
    accessibilityLayer: S
  })));
  return /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ mh(Ma, Er), z && /* @__PURE__ */ g.createElement(K_, {
    cursor: h,
    tooltipEventType: C,
    coordinate: $,
    payload: B,
    index: D
  }));
}
var Vo = {}, Yo = {}, Ho = {}, fv;
function hT() {
  return fv || (fv = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    function t(r, n, { signal: i, edges: a } = {}) {
      let o, u = null;
      const c = a != null && a.includes("leading"), s = a == null || a.includes("trailing"), l = () => {
        u !== null && (r.apply(o, u), o = void 0, u = null);
      }, f = () => {
        s && l(), h();
      };
      let d = null;
      const v = () => {
        d != null && clearTimeout(d), d = setTimeout(() => {
          d = null, f();
        }, n);
      }, p = () => {
        d !== null && (clearTimeout(d), d = null);
      }, h = () => {
        p(), o = void 0, u = null;
      }, m = () => {
        l();
      }, y = function(...w) {
        if (i?.aborted)
          return;
        o = this, u = w;
        const b = d == null;
        v(), c && b && l();
      };
      return y.schedule = v, y.cancel = h, y.flush = m, i?.addEventListener("abort", h, { once: !0 }), y;
    }
    e.debounce = t;
  })(Ho)), Ho;
}
var dv;
function pT() {
  return dv || (dv = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ hT();
    function r(n, i = 0, a = {}) {
      typeof a != "object" && (a = {});
      const { leading: o = !1, trailing: u = !0, maxWait: c } = a, s = Array(2);
      o && (s[0] = "leading"), u && (s[1] = "trailing");
      let l, f = null;
      const d = t.debounce(function(...h) {
        l = n.apply(this, h), f = null;
      }, i, { edges: s }), v = function(...h) {
        return c != null && (f === null && (f = Date.now()), Date.now() - f >= c) ? (l = n.apply(this, h), f = Date.now(), d.cancel(), d.schedule(), l) : (d.apply(this, h), l);
      }, p = () => (d.flush(), l);
      return v.cancel = d.cancel, v.flush = p, v;
    }
    e.debounce = r;
  })(Yo)), Yo;
}
var vv;
function mT() {
  return vv || (vv = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ pT();
    function r(n, i = 0, a = {}) {
      const { leading: o = !0, trailing: u = !0 } = a;
      return t.debounce(n, i, {
        leading: o,
        maxWait: i,
        trailing: u
      });
    }
    e.throttle = r;
  })(Vo)), Vo;
}
var Go, hv;
function yT() {
  return hv || (hv = 1, Go = mT().throttle), Go;
}
var gT = /* @__PURE__ */ yT();
const bT = /* @__PURE__ */ Gt(gT);
var wT = process.env.NODE_ENV !== "production", fn = function(t, r) {
  for (var n = arguments.length, i = new Array(n > 2 ? n - 2 : 0), a = 2; a < n; a++)
    i[a - 2] = arguments[a];
  if (wT && typeof console < "u" && console.warn && (r === void 0 && console.warn("LogUtils requires an error message argument"), !t))
    if (r === void 0)
      console.warn("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");
    else {
      var o = 0;
      console.warn(r.replace(/%s/g, () => i[o++]));
    }
};
function pv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Xo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? pv(Object(r), !0).forEach(function(n) {
      xT(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : pv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function xT(e, t, r) {
  return (t = OT(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function OT(e) {
  var t = PT(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function PT(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var AT = /* @__PURE__ */ Qe((e, t) => {
  var {
    aspect: r,
    initialDimension: n = {
      width: -1,
      height: -1
    },
    width: i = "100%",
    height: a = "100%",
    /*
     * default min-width to 0 if not specified - 'auto' causes issues with flexbox
     * https://github.com/recharts/recharts/issues/172
     */
    minWidth: o = 0,
    minHeight: u,
    maxHeight: c,
    children: s,
    debounce: l = 0,
    id: f,
    className: d,
    onResize: v,
    style: p = {}
  } = e, h = re(null), m = re();
  m.current = v, hh(t, () => h.current);
  var [y, w] = Ke({
    containerWidth: n.width,
    containerHeight: n.height
  }), b = se((O, x) => {
    w((A) => {
      var S = Math.round(O), C = Math.round(x);
      return A.containerWidth === S && A.containerHeight === C ? A : {
        containerWidth: S,
        containerHeight: C
      };
    });
  }, []);
  ae(() => {
    var O = (C) => {
      var D, {
        width: T,
        height: j
      } = C[0].contentRect;
      b(T, j), (D = m.current) === null || D === void 0 || D.call(m, T, j);
    };
    l > 0 && (O = bT(O, l, {
      trailing: !0,
      leading: !1
    }));
    var x = new ResizeObserver(O), {
      width: A,
      height: S
    } = h.current.getBoundingClientRect();
    return b(A, S), x.observe(h.current), () => {
      x.disconnect();
    };
  }, [b, l]);
  var P = Mt(() => {
    var {
      containerWidth: O,
      containerHeight: x
    } = y;
    if (O < 0 || x < 0)
      return null;
    fn(ur(i) || ur(a), `The width(%s) and height(%s) are both fixed numbers,
       maybe you don't need to use a ResponsiveContainer.`, i, a), fn(!r || r > 0, "The aspect(%s) must be greater than zero.", r);
    var A = ur(i) ? O : i, S = ur(a) ? x : a;
    return r && r > 0 && (A ? S = A / r : S && (A = S * r), c && S > c && (S = c)), fn(A > 0 || S > 0, `The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`, A, S, i, a, o, u, r), g.Children.map(s, (C) => /* @__PURE__ */ qr(C, {
      width: A,
      height: S,
      // calculate the actual size and override it.
      style: Xo({
        width: A,
        height: S
      }, C.props.style)
    }));
  }, [r, s, a, c, u, o, y, i]);
  return /* @__PURE__ */ g.createElement("div", {
    id: f ? "".concat(f) : void 0,
    className: V("recharts-responsive-container", d),
    style: Xo(Xo({}, p), {}, {
      width: i,
      height: a,
      minWidth: o,
      minHeight: u,
      maxHeight: c
    }),
    ref: h
  }, /* @__PURE__ */ g.createElement("div", {
    style: {
      width: 0,
      height: 0,
      overflow: "visible"
    }
  }, P));
}), zr = (e) => null;
zr.displayName = "Cell";
function ET(e, t, r) {
  return (t = ST(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function ST(e) {
  var t = _T(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function _T(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
class TT {
  constructor(t) {
    ET(this, "cache", /* @__PURE__ */ new Map()), this.maxSize = t;
  }
  get(t) {
    var r = this.cache.get(t);
    return r !== void 0 && (this.cache.delete(t), this.cache.set(t, r)), r;
  }
  set(t, r) {
    if (this.cache.has(t))
      this.cache.delete(t);
    else if (this.cache.size >= this.maxSize) {
      var n = this.cache.keys().next().value;
      this.cache.delete(n);
    }
    this.cache.set(t, r);
  }
  clear() {
    this.cache.clear();
  }
  size() {
    return this.cache.size;
  }
}
function mv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function jT(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? mv(Object(r), !0).forEach(function(n) {
      CT(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : mv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function CT(e, t, r) {
  return (t = DT(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function DT(e) {
  var t = MT(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function MT(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var kT = {
  cacheSize: 2e3,
  enableCache: !0
}, ng = jT({}, kT), yv = new TT(ng.cacheSize), IT = {
  position: "absolute",
  top: "-20000px",
  left: 0,
  padding: 0,
  margin: 0,
  border: "none",
  whiteSpace: "pre"
}, gv = "recharts_measurement_span";
function NT(e, t) {
  var r = t.fontSize || "", n = t.fontFamily || "", i = t.fontWeight || "", a = t.fontStyle || "", o = t.letterSpacing || "", u = t.textTransform || "";
  return "".concat(e, "|").concat(r, "|").concat(n, "|").concat(i, "|").concat(a, "|").concat(o, "|").concat(u);
}
var bv = (e, t) => {
  try {
    var r = document.getElementById(gv);
    r || (r = document.createElement("span"), r.setAttribute("id", gv), r.setAttribute("aria-hidden", "true"), document.body.appendChild(r)), Object.assign(r.style, IT, t), r.textContent = "".concat(e);
    var n = r.getBoundingClientRect();
    return {
      width: n.width,
      height: n.height
    };
  } catch {
    return {
      width: 0,
      height: 0
    };
  }
}, dn = function(t) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  if (t == null || Zt.isSsr)
    return {
      width: 0,
      height: 0
    };
  if (!ng.enableCache)
    return bv(t, r);
  var n = NT(t, r), i = yv.get(n);
  if (i)
    return i;
  var a = bv(t, r);
  return yv.set(n, a), a;
}, wv = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/, xv = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/, $T = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/, RT = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/, ig = {
  cm: 96 / 2.54,
  mm: 96 / 25.4,
  pt: 96 / 72,
  pc: 96 / 6,
  in: 96,
  Q: 96 / (2.54 * 40),
  px: 1
}, LT = Object.keys(ig), Cr = "NaN";
function BT(e, t) {
  return e * ig[t];
}
class Re {
  static parse(t) {
    var r, [, n, i] = (r = RT.exec(t)) !== null && r !== void 0 ? r : [];
    return new Re(parseFloat(n), i ?? "");
  }
  constructor(t, r) {
    this.num = t, this.unit = r, this.num = t, this.unit = r, Ge(t) && (this.unit = ""), r !== "" && !$T.test(r) && (this.num = NaN, this.unit = ""), LT.includes(r) && (this.num = BT(t, r), this.unit = "px");
  }
  add(t) {
    return this.unit !== t.unit ? new Re(NaN, "") : new Re(this.num + t.num, this.unit);
  }
  subtract(t) {
    return this.unit !== t.unit ? new Re(NaN, "") : new Re(this.num - t.num, this.unit);
  }
  multiply(t) {
    return this.unit !== "" && t.unit !== "" && this.unit !== t.unit ? new Re(NaN, "") : new Re(this.num * t.num, this.unit || t.unit);
  }
  divide(t) {
    return this.unit !== "" && t.unit !== "" && this.unit !== t.unit ? new Re(NaN, "") : new Re(this.num / t.num, this.unit || t.unit);
  }
  toString() {
    return "".concat(this.num).concat(this.unit);
  }
  isNaN() {
    return Ge(this.num);
  }
}
function ag(e) {
  if (e.includes(Cr))
    return Cr;
  for (var t = e; t.includes("*") || t.includes("/"); ) {
    var r, [, n, i, a] = (r = wv.exec(t)) !== null && r !== void 0 ? r : [], o = Re.parse(n ?? ""), u = Re.parse(a ?? ""), c = i === "*" ? o.multiply(u) : o.divide(u);
    if (c.isNaN())
      return Cr;
    t = t.replace(wv, c.toString());
  }
  for (; t.includes("+") || /.-\d+(?:\.\d+)?/.test(t); ) {
    var s, [, l, f, d] = (s = xv.exec(t)) !== null && s !== void 0 ? s : [], v = Re.parse(l ?? ""), p = Re.parse(d ?? ""), h = f === "+" ? v.add(p) : v.subtract(p);
    if (h.isNaN())
      return Cr;
    t = t.replace(xv, h.toString());
  }
  return t;
}
var Ov = /\(([^()]*)\)/;
function KT(e) {
  for (var t = e, r; (r = Ov.exec(t)) != null; ) {
    var [, n] = r;
    t = t.replace(Ov, ag(n));
  }
  return t;
}
function zT(e) {
  var t = e.replace(/\s+/g, "");
  return t = KT(t), t = ag(t), t;
}
function FT(e) {
  try {
    return zT(e);
  } catch {
    return Cr;
  }
}
function Zo(e) {
  var t = FT(e.slice(5, -1));
  return t === Cr ? "" : t;
}
var qT = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"], WT = ["dx", "dy", "angle", "className", "breakAll"];
function Hu() {
  return Hu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Hu.apply(null, arguments);
}
function Pv(e, t) {
  if (e == null) return {};
  var r, n, i = UT(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function UT(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var og = /[ \f\n\r\t\v\u2028\u2029]+/, ug = (e) => {
  var {
    children: t,
    breakAll: r,
    style: n
  } = e;
  try {
    var i = [];
    ce(t) || (r ? i = t.toString().split("") : i = t.toString().split(og));
    var a = i.map((u) => ({
      word: u,
      width: dn(u, n).width
    })), o = r ? 0 : dn(" ", n).width;
    return {
      wordsWithComputedWidth: a,
      spaceWidth: o
    };
  } catch {
    return null;
  }
}, VT = (e, t, r, n, i) => {
  var {
    maxLines: a,
    children: o,
    style: u,
    breakAll: c
  } = e, s = R(a), l = o, f = function() {
    var T = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [];
    return T.reduce((j, N) => {
      var {
        word: $,
        width: B
      } = N, W = j[j.length - 1];
      if (W && (n == null || i || W.width + B + r < Number(n)))
        W.words.push($), W.width += B + r;
      else {
        var z = {
          words: [$],
          width: B
        };
        j.push(z);
      }
      return j;
    }, []);
  }, d = f(t), v = (D) => D.reduce((T, j) => T.width > j.width ? T : j);
  if (!s || i)
    return d;
  var p = d.length > a || v(d).width > Number(n);
  if (!p)
    return d;
  for (var h = "…", m = (D) => {
    var T = l.slice(0, D), j = ug({
      breakAll: c,
      style: u,
      children: T + h
    }).wordsWithComputedWidth, N = f(j), $ = N.length > a || v(N).width > Number(n);
    return [$, N];
  }, y = 0, w = l.length - 1, b = 0, P; y <= w && b <= l.length - 1; ) {
    var O = Math.floor((y + w) / 2), x = O - 1, [A, S] = m(x), [C] = m(O);
    if (!A && !C && (y = O + 1), A && C && (w = O - 1), !A && C) {
      P = S;
      break;
    }
    b++;
  }
  return P || d;
}, Av = (e) => {
  var t = ce(e) ? [] : e.toString().split(og);
  return [{
    words: t
  }];
}, YT = (e) => {
  var {
    width: t,
    scaleToFit: r,
    children: n,
    style: i,
    breakAll: a,
    maxLines: o
  } = e;
  if ((t || r) && !Zt.isSsr) {
    var u, c, s = ug({
      breakAll: a,
      children: n,
      style: i
    });
    if (s) {
      var {
        wordsWithComputedWidth: l,
        spaceWidth: f
      } = s;
      u = l, c = f;
    } else
      return Av(n);
    return VT({
      breakAll: a,
      children: n,
      maxLines: o,
      style: i
    }, u, c, t, r);
  }
  return Av(n);
}, Ev = "#808080", Ca = /* @__PURE__ */ Qe((e, t) => {
  var {
    x: r = 0,
    y: n = 0,
    lineHeight: i = "1em",
    // Magic number from d3
    capHeight: a = "0.71em",
    scaleToFit: o = !1,
    textAnchor: u = "start",
    // Maintain compat with existing charts / default SVG behavior
    verticalAnchor: c = "end",
    fill: s = Ev
  } = e, l = Pv(e, qT), f = Mt(() => YT({
    breakAll: l.breakAll,
    children: l.children,
    maxLines: l.maxLines,
    scaleToFit: o,
    style: l.style,
    width: l.width
  }), [l.breakAll, l.children, l.maxLines, o, l.style, l.width]), {
    dx: d,
    dy: v,
    angle: p,
    className: h,
    breakAll: m
  } = l, y = Pv(l, WT);
  if (!gt(r) || !gt(n) || f.length === 0)
    return null;
  var w = r + (R(d) ? d : 0), b = n + (R(v) ? v : 0), P;
  switch (c) {
    case "start":
      P = Zo("calc(".concat(a, ")"));
      break;
    case "middle":
      P = Zo("calc(".concat((f.length - 1) / 2, " * -").concat(i, " + (").concat(a, " / 2))"));
      break;
    default:
      P = Zo("calc(".concat(f.length - 1, " * -").concat(i, ")"));
      break;
  }
  var O = [];
  if (o) {
    var x = f[0].width, {
      width: A
    } = l;
    O.push("scale(".concat(R(A) ? A / x : 1, ")"));
  }
  return p && O.push("rotate(".concat(p, ", ").concat(w, ", ").concat(b, ")")), O.length && (y.transform = O.join(" ")), /* @__PURE__ */ g.createElement("text", Hu({}, fe(y, !0), {
    ref: t,
    x: w,
    y: b,
    className: V("recharts-text", h),
    textAnchor: u,
    fill: s.includes("url") ? Ev : s
  }), f.map((S, C) => {
    var D = S.words.join(m ? "" : " ");
    return (
      // duplicate words will cause duplicate keys
      // eslint-disable-next-line react/no-array-index-key
      /* @__PURE__ */ g.createElement("tspan", {
        x: w,
        dy: C === 0 ? P : i,
        key: "".concat(D, "-").concat(C)
      }, D)
    );
  }));
});
Ca.displayName = "Text";
var HT = ["labelRef"];
function GT(e, t) {
  if (e == null) return {};
  var r, n, i = XT(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function XT(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function Sv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function pe(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Sv(Object(r), !0).forEach(function(n) {
      ZT(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Sv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function ZT(e, t, r) {
  return (t = QT(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function QT(e) {
  var t = JT(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function JT(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Pt() {
  return Pt = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Pt.apply(null, arguments);
}
var cg = /* @__PURE__ */ lt(null), ej = (e) => {
  var {
    x: t,
    y: r,
    width: n,
    height: i,
    children: a
  } = e, o = Mt(() => ({
    x: t,
    y: r,
    width: n,
    height: i
  }), [t, r, n, i]);
  return /* @__PURE__ */ g.createElement(cg.Provider, {
    value: o
  }, a);
}, lg = () => {
  var e = wt(cg), t = Sc();
  return e || t;
}, tj = /* @__PURE__ */ lt(null), rj = () => {
  var e = wt(tj), t = I(Qm);
  return e || t;
}, nj = (e) => {
  var {
    value: t,
    formatter: r
  } = e, n = ce(e.children) ? t : e.children;
  return typeof r == "function" ? r(n) : n;
}, Rl = (e) => e != null && typeof e == "function", ij = (e, t) => {
  var r = Ae(t - e), n = Math.min(Math.abs(t - e), 360);
  return r * n;
}, aj = (e, t, r, n, i) => {
  var {
    offset: a,
    className: o
  } = e, {
    cx: u,
    cy: c,
    innerRadius: s,
    outerRadius: l,
    startAngle: f,
    endAngle: d,
    clockWise: v
  } = i, p = (s + l) / 2, h = ij(f, d), m = h >= 0 ? 1 : -1, y, w;
  switch (t) {
    case "insideStart":
      y = f + m * a, w = v;
      break;
    case "insideEnd":
      y = d - m * a, w = !v;
      break;
    case "end":
      y = d + m * a, w = v;
      break;
    default:
      throw new Error("Unsupported position ".concat(t));
  }
  w = h <= 0 ? w : !w;
  var b = ye(u, c, p, y), P = ye(u, c, p, y + (w ? 1 : -1) * 359), O = "M".concat(b.x, ",").concat(b.y, `
    A`).concat(p, ",").concat(p, ",0,1,").concat(w ? 0 : 1, `,
    `).concat(P.x, ",").concat(P.y), x = ce(e.id) ? vn("recharts-radial-line-") : e.id;
  return /* @__PURE__ */ g.createElement("text", Pt({}, n, {
    dominantBaseline: "central",
    className: V("recharts-radial-bar-label", o)
  }), /* @__PURE__ */ g.createElement("defs", null, /* @__PURE__ */ g.createElement("path", {
    id: x,
    d: O
  })), /* @__PURE__ */ g.createElement("textPath", {
    xlinkHref: "#".concat(x)
  }, r));
}, oj = (e, t, r) => {
  var {
    cx: n,
    cy: i,
    innerRadius: a,
    outerRadius: o,
    startAngle: u,
    endAngle: c
  } = e, s = (u + c) / 2;
  if (r === "outside") {
    var {
      x: l,
      y: f
    } = ye(n, i, o + t, s);
    return {
      x: l,
      y: f,
      textAnchor: l >= n ? "start" : "end",
      verticalAnchor: "middle"
    };
  }
  if (r === "center")
    return {
      x: n,
      y: i,
      textAnchor: "middle",
      verticalAnchor: "middle"
    };
  if (r === "centerTop")
    return {
      x: n,
      y: i,
      textAnchor: "middle",
      verticalAnchor: "start"
    };
  if (r === "centerBottom")
    return {
      x: n,
      y: i,
      textAnchor: "middle",
      verticalAnchor: "end"
    };
  var d = (a + o) / 2, {
    x: v,
    y: p
  } = ye(n, i, d, s);
  return {
    x: v,
    y: p,
    textAnchor: "middle",
    verticalAnchor: "middle"
  };
}, sg = (e) => "cx" in e && R(e.cx), uj = (e, t) => {
  var {
    parentViewBox: r,
    offset: n,
    position: i
  } = e, a;
  r != null && !sg(r) && (a = r);
  var {
    x: o,
    y: u,
    width: c,
    height: s
  } = t, l = s >= 0 ? 1 : -1, f = l * n, d = l > 0 ? "end" : "start", v = l > 0 ? "start" : "end", p = c >= 0 ? 1 : -1, h = p * n, m = p > 0 ? "end" : "start", y = p > 0 ? "start" : "end";
  if (i === "top") {
    var w = {
      x: o + c / 2,
      y: u - l * n,
      textAnchor: "middle",
      verticalAnchor: d
    };
    return pe(pe({}, w), a ? {
      height: Math.max(u - a.y, 0),
      width: c
    } : {});
  }
  if (i === "bottom") {
    var b = {
      x: o + c / 2,
      y: u + s + f,
      textAnchor: "middle",
      verticalAnchor: v
    };
    return pe(pe({}, b), a ? {
      height: Math.max(a.y + a.height - (u + s), 0),
      width: c
    } : {});
  }
  if (i === "left") {
    var P = {
      x: o - h,
      y: u + s / 2,
      textAnchor: m,
      verticalAnchor: "middle"
    };
    return pe(pe({}, P), a ? {
      width: Math.max(P.x - a.x, 0),
      height: s
    } : {});
  }
  if (i === "right") {
    var O = {
      x: o + c + h,
      y: u + s / 2,
      textAnchor: y,
      verticalAnchor: "middle"
    };
    return pe(pe({}, O), a ? {
      width: Math.max(a.x + a.width - O.x, 0),
      height: s
    } : {});
  }
  var x = a ? {
    width: c,
    height: s
  } : {};
  return i === "insideLeft" ? pe({
    x: o + h,
    y: u + s / 2,
    textAnchor: y,
    verticalAnchor: "middle"
  }, x) : i === "insideRight" ? pe({
    x: o + c - h,
    y: u + s / 2,
    textAnchor: m,
    verticalAnchor: "middle"
  }, x) : i === "insideTop" ? pe({
    x: o + c / 2,
    y: u + f,
    textAnchor: "middle",
    verticalAnchor: v
  }, x) : i === "insideBottom" ? pe({
    x: o + c / 2,
    y: u + s - f,
    textAnchor: "middle",
    verticalAnchor: d
  }, x) : i === "insideTopLeft" ? pe({
    x: o + h,
    y: u + f,
    textAnchor: y,
    verticalAnchor: v
  }, x) : i === "insideTopRight" ? pe({
    x: o + c - h,
    y: u + f,
    textAnchor: m,
    verticalAnchor: v
  }, x) : i === "insideBottomLeft" ? pe({
    x: o + h,
    y: u + s - f,
    textAnchor: y,
    verticalAnchor: d
  }, x) : i === "insideBottomRight" ? pe({
    x: o + c - h,
    y: u + s - f,
    textAnchor: m,
    verticalAnchor: d
  }, x) : i && typeof i == "object" && (R(i.x) || ur(i.x)) && (R(i.y) || ur(i.y)) ? pe({
    x: o + ke(i.x, c),
    y: u + ke(i.y, s),
    textAnchor: "end",
    verticalAnchor: "end"
  }, x) : pe({
    x: o + c / 2,
    y: u + s / 2,
    textAnchor: "middle",
    verticalAnchor: "middle"
  }, x);
}, cj = {
  offset: 5
};
function zt(e) {
  var t = Ce(e, cj), {
    viewBox: r,
    position: n,
    value: i,
    children: a,
    content: o,
    className: u = "",
    textBreakAll: c,
    labelRef: s
  } = t, l = rj(), f = lg(), d = n === "center" ? f : l ?? f, v = r || d;
  if (!v || ce(i) && ce(a) && !/* @__PURE__ */ vt(o) && typeof o != "function")
    return null;
  var p = pe(pe({}, t), {}, {
    viewBox: v
  });
  if (/* @__PURE__ */ vt(o)) {
    var {
      labelRef: h
    } = p, m = GT(p, HT);
    return /* @__PURE__ */ qr(o, m);
  }
  var y;
  if (typeof o == "function") {
    if (y = /* @__PURE__ */ vh(o, p), /* @__PURE__ */ vt(y))
      return y;
  } else
    y = nj(t);
  var w = sg(v), b = fe(t, !0);
  if (w && (n === "insideStart" || n === "insideEnd" || n === "end"))
    return aj(t, n, y, b, v);
  var P = w ? oj(v, t.offset, t.position) : uj(t, v);
  return /* @__PURE__ */ g.createElement(Ca, Pt({
    ref: s,
    className: V("recharts-label", u)
  }, b, P, {
    breakAll: c
  }), y);
}
zt.displayName = "Label";
var lj = (e, t, r) => {
  if (!e)
    return null;
  var n = {
    viewBox: t,
    labelRef: r
  };
  return e === !0 ? /* @__PURE__ */ g.createElement(zt, Pt({
    key: "label-implicit"
  }, n)) : gt(e) ? /* @__PURE__ */ g.createElement(zt, Pt({
    key: "label-implicit",
    value: e
  }, n)) : /* @__PURE__ */ vt(e) ? e.type === zt ? /* @__PURE__ */ qr(e, pe({
    key: "label-implicit"
  }, n)) : /* @__PURE__ */ g.createElement(zt, Pt({
    key: "label-implicit",
    content: e
  }, n)) : Rl(e) ? /* @__PURE__ */ g.createElement(zt, Pt({
    key: "label-implicit",
    content: e
  }, n)) : e && typeof e == "object" ? /* @__PURE__ */ g.createElement(zt, Pt({}, e, {
    key: "label-implicit"
  }, n)) : null;
};
function sj(e) {
  var {
    label: t
  } = e, r = lg();
  return lj(t, r) || null;
}
var Qo = {}, Jo = {}, _v;
function fj() {
  return _v || (_v = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    function t(r) {
      return r[r.length - 1];
    }
    e.last = t;
  })(Jo)), Jo;
}
var eu = {}, Tv;
function dj() {
  return Tv || (Tv = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    function t(r) {
      return Array.isArray(r) ? r : Array.from(r);
    }
    e.toArray = t;
  })(eu)), eu;
}
var jv;
function vj() {
  return jv || (jv = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    const t = /* @__PURE__ */ fj(), r = /* @__PURE__ */ dj(), n = /* @__PURE__ */ yc();
    function i(a) {
      if (n.isArrayLike(a))
        return t.last(r.toArray(a));
    }
    e.last = i;
  })(Qo)), Qo;
}
var tu, Cv;
function hj() {
  return Cv || (Cv = 1, tu = vj().last), tu;
}
var pj = /* @__PURE__ */ hj();
const mj = /* @__PURE__ */ Gt(pj);
var yj = ["valueAccessor"], gj = ["dataKey", "clockWise", "id", "textBreakAll"];
function qi() {
  return qi = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, qi.apply(null, arguments);
}
function Dv(e, t) {
  if (e == null) return {};
  var r, n, i = bj(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function bj(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var wj = (e) => Array.isArray(e.value) ? mj(e.value) : e.value, fg = /* @__PURE__ */ lt(void 0), dg = fg.Provider, vg = /* @__PURE__ */ lt(void 0), xj = vg.Provider;
function Oj() {
  return wt(fg);
}
function Pj() {
  return wt(vg);
}
function vi(e) {
  var {
    valueAccessor: t = wj
  } = e, r = Dv(e, yj), {
    dataKey: n,
    clockWise: i,
    id: a,
    textBreakAll: o
  } = r, u = Dv(r, gj), c = Oj(), s = Pj(), l = c || s;
  return !l || !l.length ? null : /* @__PURE__ */ g.createElement(je, {
    className: "recharts-label-list"
  }, l.map((f, d) => {
    var v, p = ce(n) ? t(f, d) : ne(f && f.payload, n), h = ce(a) ? {} : {
      id: "".concat(a, "-").concat(d)
    };
    return /* @__PURE__ */ g.createElement(zt, qi({}, fe(f, !0), u, h, {
      /*
       * Prefer to use the explicit fill from LabelList props.
       * Only in an absence of that, fall back to the fill of the entry.
       * The entry fill can be quite difficult to see especially in Bar, Pie, RadialBar in inside positions.
       * On the other hand it's quite convenient in Scatter, Line, or when the position is outside the Bar, Pie filled shapes.
       */
      fill: (v = r.fill) !== null && v !== void 0 ? v : f.fill,
      parentViewBox: f.parentViewBox,
      value: p,
      textBreakAll: o,
      viewBox: f.viewBox,
      key: "label-".concat(d),
      index: d
    }));
  }));
}
vi.displayName = "LabelList";
function Ll(e) {
  var {
    label: t
  } = e;
  return t ? t === !0 ? /* @__PURE__ */ g.createElement(vi, {
    key: "labelList-implicit"
  }) : /* @__PURE__ */ g.isValidElement(t) || Rl(t) ? /* @__PURE__ */ g.createElement(vi, {
    key: "labelList-implicit",
    content: t
  }) : typeof t == "object" ? /* @__PURE__ */ g.createElement(vi, qi({
    key: "labelList-implicit"
  }, t, {
    type: String(t.type)
  })) : null : null;
}
function Gu() {
  return Gu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Gu.apply(null, arguments);
}
var hg = (e) => {
  var {
    cx: t,
    cy: r,
    r: n,
    className: i
  } = e, a = V("recharts-dot", i);
  return t === +t && r === +r && n === +n ? /* @__PURE__ */ g.createElement("circle", Gu({}, xt(e), cc(e), {
    className: a,
    cx: t,
    cy: r,
    r: n
  })) : null;
}, pg = (e) => e.graphicalItems.polarItems, Aj = E([le, Ln], fl), Bl = E([pg, me, Aj], dl), Ej = E([Bl], vl), Kl = E([Ej, el], hl), Sj = E([Kl, me, Bl], ml), _j = E([Kl, me, Bl], (e, t, r) => r.length > 0 ? e.flatMap((n) => r.flatMap((i) => {
  var a, o = ne(n, (a = t.dataKey) !== null && a !== void 0 ? a : i.dataKey);
  return {
    value: o,
    errorDomain: []
    // polar charts do not have error bars
  };
})).filter(Boolean) : t?.dataKey != null ? e.map((n) => ({
  value: ne(n, t.dataKey),
  errorDomain: []
})) : e.map((n) => ({
  value: n,
  errorDomain: []
}))), Mv = () => {
}, Tj = E([me, gy, Mv, _j, Mv, q, le], gl), mg = E([me, q, Kl, Sj, Rn, le, Tj], bl), jj = E([mg, me, Xr], Ol);
E([me, mg, jj, le], Al);
var Cj = {
  radiusAxis: {},
  angleAxis: {}
}, yg = Je({
  name: "polarAxis",
  initialState: Cj,
  reducers: {
    addRadiusAxis(e, t) {
      e.radiusAxis[t.payload.id] = t.payload;
    },
    removeRadiusAxis(e, t) {
      delete e.radiusAxis[t.payload.id];
    },
    addAngleAxis(e, t) {
      e.angleAxis[t.payload.id] = t.payload;
    },
    removeAngleAxis(e, t) {
      delete e.angleAxis[t.payload.id];
    }
  }
}), {
  addRadiusAxis: yN,
  removeRadiusAxis: gN,
  addAngleAxis: bN,
  removeAngleAxis: wN
} = yg.actions, Dj = yg.reducer;
function kv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Iv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? kv(Object(r), !0).forEach(function(n) {
      Mj(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : kv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function Mj(e, t, r) {
  return (t = kj(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function kj(e) {
  var t = Ij(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Ij(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Nj = (e, t) => t, zl = E([pg, Nj], (e, t) => e.filter((r) => r.type === "pie").find((r) => r.id === t)), $j = [], Fl = (e, t, r) => r?.length === 0 ? $j : r, gg = E([el, zl, Fl], (e, t, r) => {
  var {
    chartData: n
  } = e;
  if (t != null) {
    var i;
    if (t?.data != null && t.data.length > 0 ? i = t.data : i = n, (!i || !i.length) && r != null && (i = r.map((a) => Iv(Iv({}, t.presentationProps), a.props))), i != null)
      return i;
  }
}), Rj = E([gg, zl, Fl], (e, t, r) => {
  if (!(e == null || t == null))
    return e.map((n, i) => {
      var a, o = ne(n, t.nameKey, t.name), u;
      return r != null && (a = r[i]) !== null && a !== void 0 && (a = a.props) !== null && a !== void 0 && a.fill ? u = r[i].props.fill : typeof n == "object" && n != null && "fill" in n ? u = n.fill : u = t.fill, {
        value: Wr(o, t.dataKey),
        color: u,
        payload: n,
        type: t.legendType
      };
    });
}), Lj = E([gg, zl, Fl, we], (e, t, r, n) => {
  if (!(t == null || e == null))
    return NC({
      offset: n,
      pieSettings: t,
      displayedData: e,
      cells: r
    });
}), ru = {}, Nv;
function Bj() {
  return Nv || (Nv = 1, (function(e) {
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
    function t(r) {
      if (typeof r != "object" || r == null)
        return !1;
      if (Object.getPrototypeOf(r) === null)
        return !0;
      if (Object.prototype.toString.call(r) !== "[object Object]") {
        const i = r[Symbol.toStringTag];
        return i == null || !Object.getOwnPropertyDescriptor(r, Symbol.toStringTag)?.writable ? !1 : r.toString() === `[object ${i}]`;
      }
      let n = r;
      for (; Object.getPrototypeOf(n) !== null; )
        n = Object.getPrototypeOf(n);
      return Object.getPrototypeOf(r) === n;
    }
    e.isPlainObject = t;
  })(ru)), ru;
}
var nu, $v;
function Kj() {
  return $v || ($v = 1, nu = Bj().isPlainObject), nu;
}
var zj = /* @__PURE__ */ Kj();
const Fj = /* @__PURE__ */ Gt(zj);
function Rv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Lv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Rv(Object(r), !0).forEach(function(n) {
      qj(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Rv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function qj(e, t, r) {
  return (t = Wj(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function Wj(e) {
  var t = Uj(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Uj(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Wi() {
  return Wi = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Wi.apply(null, arguments);
}
var Bv = (e, t, r, n, i) => {
  var a = r - n, o;
  return o = "M ".concat(e, ",").concat(t), o += "L ".concat(e + r, ",").concat(t), o += "L ".concat(e + r - a / 2, ",").concat(t + i), o += "L ".concat(e + r - a / 2 - n, ",").concat(t + i), o += "L ".concat(e, ",").concat(t, " Z"), o;
}, Vj = {
  x: 0,
  y: 0,
  upperWidth: 0,
  lowerWidth: 0,
  height: 0,
  isUpdateAnimationActive: !1,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease"
}, Yj = (e) => {
  var t = Ce(e, Vj), {
    x: r,
    y: n,
    upperWidth: i,
    lowerWidth: a,
    height: o,
    className: u
  } = t, {
    animationEasing: c,
    animationDuration: s,
    animationBegin: l,
    isUpdateAnimationActive: f
  } = t, d = re(), [v, p] = Ke(-1), h = re(i), m = re(a), y = re(o), w = re(r), b = re(n), P = Mn(e, "trapezoid-");
  if (ae(() => {
    if (d.current && d.current.getTotalLength)
      try {
        var $ = d.current.getTotalLength();
        $ && p($);
      } catch {
      }
  }, []), r !== +r || n !== +n || i !== +i || a !== +a || o !== +o || i === 0 && a === 0 || o === 0)
    return null;
  var O = V("recharts-trapezoid", u);
  if (!f)
    return /* @__PURE__ */ g.createElement("g", null, /* @__PURE__ */ g.createElement("path", Wi({}, fe(t, !0), {
      className: O,
      d: Bv(r, n, i, a, o)
    })));
  var x = h.current, A = m.current, S = y.current, C = w.current, D = b.current, T = "0px ".concat(v === -1 ? 1 : v, "px"), j = "".concat(v, "px 0px"), N = Fp(["strokeDasharray"], s, c);
  return /* @__PURE__ */ g.createElement(Dn, {
    animationId: P,
    key: P,
    canBegin: v > 0,
    duration: s,
    easing: c,
    isActive: f,
    begin: l
  }, ($) => {
    var B = he(x, i, $), W = he(A, a, $), z = he(S, o, $), ve = he(C, r, $), X = he(D, n, $);
    d.current && (h.current = B, m.current = W, y.current = z, w.current = ve, b.current = X);
    var ft = $ > 0 ? {
      transition: N,
      strokeDasharray: j
    } : {
      strokeDasharray: T
    };
    return /* @__PURE__ */ g.createElement("path", Wi({}, fe(t, !0), {
      className: O,
      d: Bv(ve, X, B, W, z),
      ref: d,
      style: Lv(Lv({}, ft), t.style)
    }));
  });
}, Hj = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];
function Gj(e, t) {
  if (e == null) return {};
  var r, n, i = Xj(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function Xj(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function Kv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ui(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Kv(Object(r), !0).forEach(function(n) {
      Zj(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Kv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function Zj(e, t, r) {
  return (t = Qj(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function Qj(e) {
  var t = Jj(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Jj(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function eC(e, t) {
  return Ui(Ui({}, t), e);
}
function tC(e, t) {
  return e === "symbols";
}
function zv(e) {
  var {
    shapeType: t,
    elementProps: r
  } = e;
  switch (t) {
    case "rectangle":
      return /* @__PURE__ */ g.createElement(Vp, r);
    case "trapezoid":
      return /* @__PURE__ */ g.createElement(Yj, r);
    case "sector":
      return /* @__PURE__ */ g.createElement(Gp, r);
    case "symbols":
      if (tC(t))
        return /* @__PURE__ */ g.createElement(hc, r);
      break;
    default:
      return null;
  }
}
function rC(e) {
  return /* @__PURE__ */ vt(e) ? e.props : e;
}
function bg(e) {
  var {
    option: t,
    shapeType: r,
    propTransformer: n = eC,
    activeClassName: i = "recharts-active-shape",
    isActive: a
  } = e, o = Gj(e, Hj), u;
  if (/* @__PURE__ */ vt(t))
    u = /* @__PURE__ */ qr(t, Ui(Ui({}, o), rC(t)));
  else if (typeof t == "function")
    u = t(o);
  else if (Fj(t) && typeof t != "boolean") {
    var c = n(t, o);
    u = /* @__PURE__ */ g.createElement(zv, {
      shapeType: r,
      elementProps: c
    });
  } else {
    var s = o;
    u = /* @__PURE__ */ g.createElement(zv, {
      shapeType: r,
      elementProps: s
    });
  }
  return a ? /* @__PURE__ */ g.createElement(je, {
    className: i
  }, u) : u;
}
var ql = (e, t) => {
  var r = de();
  return (n, i) => (a) => {
    e?.(n, i, a), r(Iy({
      activeIndex: String(i),
      activeDataKey: t,
      activeCoordinate: n.tooltipPosition
    }));
  };
}, Wl = (e) => {
  var t = de();
  return (r, n) => (i) => {
    e?.(r, n, i), t($S());
  };
}, Ul = (e, t) => {
  var r = de();
  return (n, i) => (a) => {
    e?.(n, i, a), r(RS({
      activeIndex: String(i),
      activeDataKey: t,
      activeCoordinate: n.tooltipPosition
    }));
  };
};
function Vl(e) {
  var {
    fn: t,
    args: r
  } = e, n = de(), i = ze();
  return ae(() => {
    if (!i) {
      var a = t(r);
      return n(kS(a)), () => {
        n(IS(a));
      };
    }
  }, [t, r, n, i]), null;
}
var wg = () => {
};
function xg(e) {
  var {
    legendPayload: t
  } = e, r = de(), n = ze();
  return ae(() => n ? wg : (r(Bp(t)), () => {
    r(Kp(t));
  }), [r, n, t]), null;
}
function nC(e) {
  var {
    legendPayload: t
  } = e, r = de(), n = I(q);
  return ae(() => n !== "centric" && n !== "radial" ? wg : (r(Bp(t)), () => {
    r(Kp(t));
  }), [r, n, t]), null;
}
var iu, iC = () => {
  var [e] = g.useState(() => vn("uid-"));
  return e;
}, aC = (iu = g.useId) !== null && iu !== void 0 ? iu : iC;
function oC(e, t) {
  var r = aC();
  return t || (e ? "".concat(e, "-").concat(r) : r);
}
var uC = /* @__PURE__ */ lt(void 0), Yl = (e) => {
  var {
    id: t,
    type: r,
    children: n
  } = e, i = oC("recharts-".concat(r), t);
  return /* @__PURE__ */ g.createElement(uC.Provider, {
    value: i
  }, n(i));
}, cC = {
  cartesianItems: [],
  polarItems: []
}, Og = Je({
  name: "graphicalItems",
  initialState: cC,
  reducers: {
    addCartesianGraphicalItem(e, t) {
      e.cartesianItems.push(t.payload);
    },
    replaceCartesianGraphicalItem(e, t) {
      var {
        prev: r,
        next: n
      } = t.payload, i = St(e).cartesianItems.indexOf(r);
      i > -1 && (e.cartesianItems[i] = n);
    },
    removeCartesianGraphicalItem(e, t) {
      var r = St(e).cartesianItems.indexOf(t.payload);
      r > -1 && e.cartesianItems.splice(r, 1);
    },
    addPolarGraphicalItem(e, t) {
      e.polarItems.push(t.payload);
    },
    removePolarGraphicalItem(e, t) {
      var r = St(e).polarItems.indexOf(t.payload);
      r > -1 && e.polarItems.splice(r, 1);
    }
  }
}), {
  addCartesianGraphicalItem: lC,
  replaceCartesianGraphicalItem: sC,
  removeCartesianGraphicalItem: fC,
  addPolarGraphicalItem: dC,
  removePolarGraphicalItem: vC
} = Og.actions, hC = Og.reducer;
function Pg(e) {
  var t = de(), r = re(null);
  return ae(() => {
    r.current === null ? t(lC(e)) : r.current !== e && t(sC({
      prev: r.current,
      next: e
    })), r.current = e;
  }, [t, e]), ae(() => () => {
    r.current && (t(fC(r.current)), r.current = null);
  }, [t]), null;
}
function pC(e) {
  var t = de();
  return ae(() => (t(dC(e)), () => {
    t(vC(e));
  }), [t, e]), null;
}
var mC = ["onMouseEnter", "onClick", "onMouseLeave"], yC = ["id"], gC = ["id"];
function Hl(e, t) {
  if (e == null) return {};
  var r, n, i = bC(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function bC(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function Fv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function oe(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Fv(Object(r), !0).forEach(function(n) {
      wC(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Fv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function wC(e, t, r) {
  return (t = xC(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function xC(e) {
  var t = OC(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function OC(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Yt() {
  return Yt = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Yt.apply(null, arguments);
}
function PC(e) {
  var t = Mt(() => lc(e.children, zr), [e.children]), r = I((n) => Rj(n, e.id, t));
  return r == null ? null : /* @__PURE__ */ g.createElement(nC, {
    legendPayload: r
  });
}
function AC(e) {
  var {
    dataKey: t,
    nameKey: r,
    sectors: n,
    stroke: i,
    strokeWidth: a,
    fill: o,
    name: u,
    hide: c,
    tooltipType: s
  } = e;
  return {
    dataDefinedOnItem: n.map((l) => l.tooltipPayload),
    positions: n.map((l) => l.tooltipPosition),
    settings: {
      stroke: i,
      strokeWidth: a,
      fill: o,
      dataKey: t,
      nameKey: r,
      name: Wr(u, t),
      hide: c,
      type: s,
      color: o,
      unit: ""
      // why doesn't Pie support unit?
    }
  };
}
var EC = (e, t) => e > t ? "start" : e < t ? "end" : "middle", SC = (e, t, r) => ke(typeof t == "function" ? t(e) : t, r, r * 0.8), _C = (e, t, r) => {
  var {
    top: n,
    left: i,
    width: a,
    height: o
  } = t, u = Cp(a, o), c = i + ke(e.cx, a, a / 2), s = n + ke(e.cy, o, o / 2), l = ke(e.innerRadius, u, 0), f = SC(r, e.outerRadius, u), d = e.maxRadius || Math.sqrt(a * a + o * o) / 2;
  return {
    cx: c,
    cy: s,
    innerRadius: l,
    outerRadius: f,
    maxRadius: d
  };
}, TC = (e, t) => {
  var r = Ae(t - e), n = Math.min(Math.abs(t - e), 360);
  return r * n;
};
function jC(e) {
  return e && typeof e == "object" && "className" in e && typeof e.className == "string" ? e.className : "";
}
var CC = (e, t) => {
  if (/* @__PURE__ */ g.isValidElement(e))
    return /* @__PURE__ */ g.cloneElement(e, t);
  if (typeof e == "function")
    return e(t);
  var r = V("recharts-pie-label-line", typeof e != "boolean" ? e.className : "");
  return /* @__PURE__ */ g.createElement(Cc, Yt({}, t, {
    type: "linear",
    className: r
  }));
}, DC = (e, t, r) => {
  if (/* @__PURE__ */ g.isValidElement(e))
    return /* @__PURE__ */ g.cloneElement(e, t);
  var n = r;
  if (typeof e == "function" && (n = e(t), /* @__PURE__ */ g.isValidElement(n)))
    return n;
  var i = V("recharts-pie-label-text", jC(e));
  return /* @__PURE__ */ g.createElement(Ca, Yt({}, t, {
    alignmentBaseline: "middle",
    className: i
  }), n);
};
function MC(e) {
  var {
    sectors: t,
    props: r,
    showLabels: n
  } = e, {
    label: i,
    labelLine: a,
    dataKey: o
  } = r;
  if (!n || !i || !t)
    return null;
  var u = xt(r), c = fe(i, !1), s = fe(a, !1), l = typeof i == "object" && "offsetRadius" in i && typeof i.offsetRadius == "number" && i.offsetRadius || 20, f = t.map((d, v) => {
    var p = (d.startAngle + d.endAngle) / 2, h = ye(d.cx, d.cy, d.outerRadius + l, p), m = oe(oe(oe(oe({}, u), d), {}, {
      stroke: "none"
    }, c), {}, {
      index: v,
      textAnchor: EC(h.x, d.cx)
    }, h), y = oe(oe(oe(oe({}, u), d), {}, {
      fill: "none",
      stroke: d.fill
    }, s), {}, {
      index: v,
      points: [ye(d.cx, d.cy, d.outerRadius, p), h],
      key: "line"
    });
    return (
      // eslint-disable-next-line react/no-array-index-key
      /* @__PURE__ */ g.createElement(je, {
        key: "label-".concat(d.startAngle, "-").concat(d.endAngle, "-").concat(d.midAngle, "-").concat(v)
      }, a && CC(a, y), DC(i, m, ne(d, o)))
    );
  });
  return /* @__PURE__ */ g.createElement(je, {
    className: "recharts-pie-labels"
  }, f);
}
function kC(e) {
  var {
    sectors: t,
    props: r,
    showLabels: n
  } = e, {
    label: i
  } = r;
  return typeof i == "object" && i != null && "position" in i ? /* @__PURE__ */ g.createElement(Ll, {
    label: i
  }) : /* @__PURE__ */ g.createElement(MC, {
    sectors: t,
    props: r,
    showLabels: n
  });
}
function IC(e) {
  var {
    sectors: t,
    activeShape: r,
    inactiveShape: n,
    allOtherPieProps: i
  } = e, a = I(Vt), {
    onMouseEnter: o,
    onClick: u,
    onMouseLeave: c
  } = i, s = Hl(i, mC), l = ql(o, i.dataKey), f = Wl(c), d = Ul(u, i.dataKey);
  return t == null || t.length === 0 ? null : /* @__PURE__ */ g.createElement(g.Fragment, null, t.map((v, p) => {
    if (v?.startAngle === 0 && v?.endAngle === 0 && t.length !== 1) return null;
    var h = r && String(p) === a, m = a ? n : null, y = h ? r : m, w = oe(oe({}, v), {}, {
      stroke: v.stroke,
      tabIndex: -1,
      [Np]: p,
      [$p]: i.dataKey
    });
    return /* @__PURE__ */ g.createElement(je, Yt({
      tabIndex: -1,
      className: "recharts-pie-sector"
    }, En(s, v, p), {
      // @ts-expect-error the types need a bit of attention
      onMouseEnter: l(v, p),
      onMouseLeave: f(v, p),
      onClick: d(v, p),
      key: "sector-".concat(v?.startAngle, "-").concat(v?.endAngle, "-").concat(v.midAngle, "-").concat(p)
    }), /* @__PURE__ */ g.createElement(bg, Yt({
      option: y,
      isActive: h,
      shapeType: "sector"
    }, w)));
  }));
}
function NC(e) {
  var t, {
    pieSettings: r,
    displayedData: n,
    cells: i,
    offset: a
  } = e, {
    cornerRadius: o,
    startAngle: u,
    endAngle: c,
    dataKey: s,
    nameKey: l,
    tooltipType: f
  } = r, d = Math.abs(r.minAngle), v = TC(u, c), p = Math.abs(v), h = n.length <= 1 ? 0 : (t = r.paddingAngle) !== null && t !== void 0 ? t : 0, m = n.filter((x) => ne(x, s, 0) !== 0).length, y = (p >= 360 ? m : m - 1) * h, w = p - m * d - y, b = n.reduce((x, A) => {
    var S = ne(A, s, 0);
    return x + (R(S) ? S : 0);
  }, 0), P;
  if (b > 0) {
    var O;
    P = n.map((x, A) => {
      var S = ne(x, s, 0), C = ne(x, l, A), D = _C(r, a, x), T = (R(S) ? S : 0) / b, j, N = oe(oe({}, x), i && i[A] && i[A].props);
      A ? j = O.endAngle + Ae(v) * h * (S !== 0 ? 1 : 0) : j = u;
      var $ = j + Ae(v) * ((S !== 0 ? d : 0) + T * w), B = (j + $) / 2, W = (D.innerRadius + D.outerRadius) / 2, z = [{
        name: C,
        value: S,
        payload: N,
        dataKey: s,
        type: f
      }], ve = ye(D.cx, D.cy, W, B);
      return O = oe(oe(oe(oe({}, r.presentationProps), {}, {
        percent: T,
        cornerRadius: o,
        name: C,
        tooltipPayload: z,
        midAngle: B,
        middleRadius: W,
        tooltipPosition: ve
      }, N), D), {}, {
        value: S,
        startAngle: j,
        endAngle: $,
        payload: N,
        paddingAngle: Ae(v) * h
      }), O;
    });
  }
  return P;
}
function $C(e) {
  var {
    showLabels: t,
    sectors: r,
    children: n
  } = e, i = Mt(() => !t || !r ? [] : r.map((a) => ({
    value: a.value,
    payload: a.payload,
    clockWise: !1,
    parentViewBox: void 0,
    viewBox: {
      cx: a.cx,
      cy: a.cy,
      innerRadius: a.innerRadius,
      outerRadius: a.outerRadius,
      startAngle: a.startAngle,
      endAngle: a.endAngle,
      clockWise: !1
    },
    fill: a.fill
  })), [r, t]);
  return /* @__PURE__ */ g.createElement(xj, {
    value: t ? i : void 0
  }, n);
}
function RC(e) {
  var {
    props: t,
    previousSectorsRef: r
  } = e, {
    sectors: n,
    isAnimationActive: i,
    animationBegin: a,
    animationDuration: o,
    animationEasing: u,
    activeShape: c,
    inactiveShape: s,
    onAnimationStart: l,
    onAnimationEnd: f
  } = t, d = Mn(t, "recharts-pie-"), v = r.current, [p, h] = Ke(!1), m = se(() => {
    typeof f == "function" && f(), h(!1);
  }, [f]), y = se(() => {
    typeof l == "function" && l(), h(!0);
  }, [l]);
  return /* @__PURE__ */ g.createElement($C, {
    showLabels: !p,
    sectors: n
  }, /* @__PURE__ */ g.createElement(Dn, {
    animationId: d,
    begin: a,
    duration: o,
    isActive: i,
    easing: u,
    onAnimationStart: y,
    onAnimationEnd: m,
    key: d
  }, (w) => {
    var b = [], P = n && n[0], O = P?.startAngle;
    return n?.forEach((x, A) => {
      var S = v && v[A], C = A > 0 ? mr(x, "paddingAngle", 0) : 0;
      if (S) {
        var D = he(S.endAngle - S.startAngle, x.endAngle - x.startAngle, w), T = oe(oe({}, x), {}, {
          startAngle: O + C,
          endAngle: O + D + C
        });
        b.push(T), O = T.endAngle;
      } else {
        var {
          endAngle: j,
          startAngle: N
        } = x, $ = he(0, j - N, w), B = oe(oe({}, x), {}, {
          startAngle: O + C,
          endAngle: O + $ + C
        });
        b.push(B), O = B.endAngle;
      }
    }), r.current = b, /* @__PURE__ */ g.createElement(je, null, /* @__PURE__ */ g.createElement(IC, {
      sectors: b,
      activeShape: c,
      inactiveShape: s,
      allOtherPieProps: t
    }));
  }), /* @__PURE__ */ g.createElement(kC, {
    showLabels: !p,
    sectors: n,
    props: t
  }), t.children);
}
var LC = {
  animationBegin: 400,
  animationDuration: 1500,
  animationEasing: "ease",
  cx: "50%",
  cy: "50%",
  dataKey: "value",
  endAngle: 360,
  fill: "#808080",
  hide: !1,
  innerRadius: 0,
  isAnimationActive: !Zt.isSsr,
  labelLine: !0,
  legendType: "rect",
  minAngle: 0,
  nameKey: "name",
  outerRadius: "80%",
  paddingAngle: 0,
  rootTabIndex: 0,
  startAngle: 0,
  stroke: "#fff"
};
function BC(e) {
  var {
    id: t
  } = e, r = Hl(e, yC), {
    hide: n,
    className: i,
    rootTabIndex: a
  } = e, o = Mt(() => lc(e.children, zr), [e.children]), u = I((l) => Lj(l, t, o)), c = re(null), s = V("recharts-pie", i);
  return n || u == null ? (c.current = null, /* @__PURE__ */ g.createElement(je, {
    tabIndex: a,
    className: s
  })) : /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement(Vl, {
    fn: AC,
    args: oe(oe({}, e), {}, {
      sectors: u
    })
  }), /* @__PURE__ */ g.createElement(je, {
    tabIndex: a,
    className: s
  }, /* @__PURE__ */ g.createElement(RC, {
    props: oe(oe({}, r), {}, {
      sectors: u
    }),
    previousSectorsRef: c
  })));
}
function Xu(e) {
  var t = Ce(e, LC), {
    id: r
  } = t, n = Hl(t, gC), i = xt(n);
  return /* @__PURE__ */ g.createElement(Yl, {
    id: r,
    type: "pie"
  }, (a) => /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement(pC, {
    type: "pie",
    id: a,
    data: n.data,
    dataKey: n.dataKey,
    hide: n.hide,
    angleAxisId: 0,
    radiusAxisId: 0,
    name: n.name,
    nameKey: n.nameKey,
    tooltipType: n.tooltipType,
    legendType: n.legendType,
    fill: n.fill,
    cx: n.cx,
    cy: n.cy,
    startAngle: n.startAngle,
    endAngle: n.endAngle,
    paddingAngle: n.paddingAngle,
    minAngle: n.minAngle,
    innerRadius: n.innerRadius,
    outerRadius: n.outerRadius,
    cornerRadius: n.cornerRadius,
    presentationProps: i,
    maxRadius: t.maxRadius
  }), /* @__PURE__ */ g.createElement(PC, Yt({}, n, {
    id: a
  })), /* @__PURE__ */ g.createElement(BC, Yt({}, n, {
    id: a
  }))));
}
Xu.displayName = "Pie";
function qv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Wv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? qv(Object(r), !0).forEach(function(n) {
      KC(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : qv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function KC(e, t, r) {
  return (t = zC(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function zC(e) {
  var t = FC(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function FC(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var qC = {
  xAxis: {},
  yAxis: {},
  zAxis: {}
}, Ag = Je({
  name: "cartesianAxis",
  initialState: qC,
  reducers: {
    addXAxis(e, t) {
      e.xAxis[t.payload.id] = t.payload;
    },
    removeXAxis(e, t) {
      delete e.xAxis[t.payload.id];
    },
    addYAxis(e, t) {
      e.yAxis[t.payload.id] = t.payload;
    },
    removeYAxis(e, t) {
      delete e.yAxis[t.payload.id];
    },
    addZAxis(e, t) {
      e.zAxis[t.payload.id] = t.payload;
    },
    removeZAxis(e, t) {
      delete e.zAxis[t.payload.id];
    },
    updateYAxisWidth(e, t) {
      var {
        id: r,
        width: n
      } = t.payload;
      e.yAxis[r] && (e.yAxis[r] = Wv(Wv({}, e.yAxis[r]), {}, {
        width: n
      }));
    }
  }
}), {
  addXAxis: WC,
  removeXAxis: UC,
  addYAxis: VC,
  removeYAxis: YC,
  addZAxis: xN,
  removeZAxis: ON,
  updateYAxisWidth: HC
} = Ag.actions, GC = Ag.reducer, XC = E([we], (e) => {
  if (e)
    return {
      top: e.top,
      bottom: e.bottom,
      left: e.left,
      right: e.right
    };
}), ZC = E([XC, kt, It], (e, t, r) => {
  if (!(!e || t == null || r == null))
    return {
      x: e.left,
      y: e.top,
      width: Math.max(0, t - e.left - e.right),
      height: Math.max(0, r - e.top - e.bottom)
    };
}), Gl = () => I(ZC), QC = () => I(P_);
function Uv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Vv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Uv(Object(r), !0).forEach(function(n) {
      JC(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Uv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function JC(e, t, r) {
  return (t = eD(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function eD(e) {
  var t = tD(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function tD(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var rD = (e) => {
  var {
    point: t,
    childIndex: r,
    mainColor: n,
    activeDot: i,
    dataKey: a
  } = e;
  if (i === !1 || t.x == null || t.y == null)
    return null;
  var o = Vv(Vv({
    index: r,
    dataKey: a,
    cx: t.x,
    cy: t.y,
    r: 4,
    fill: n ?? "none",
    strokeWidth: 2,
    stroke: "#fff",
    payload: t.payload,
    value: t.value
  }, fe(i, !1)), cc(i)), u;
  return /* @__PURE__ */ vt(i) ? u = /* @__PURE__ */ qr(i, o) : typeof i == "function" ? u = i(o) : u = /* @__PURE__ */ g.createElement(hg, o), /* @__PURE__ */ g.createElement(je, {
    className: "recharts-active-dot"
  }, u);
};
function nD(e) {
  var {
    points: t,
    mainColor: r,
    activeDot: n,
    itemDataKey: i
  } = e, a = I(Vt), o = QC();
  if (t == null || o == null)
    return null;
  var u = t.find((c) => o.includes(c.payload));
  return ce(u) ? null : rD({
    point: u,
    childIndex: Number(a),
    mainColor: r,
    dataKey: i,
    activeDot: n
  });
}
var iD = process.env.NODE_ENV === "production", au = "Invariant failed";
function Yv(e, t) {
  if (iD)
    throw new Error(au);
  var r = typeof t == "function" ? t() : t, n = r ? "".concat(au, ": ").concat(r) : au;
  throw new Error(n);
}
var aD = ["x", "y"];
function Zu() {
  return Zu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Zu.apply(null, arguments);
}
function Hv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function cn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Hv(Object(r), !0).forEach(function(n) {
      oD(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Hv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function oD(e, t, r) {
  return (t = uD(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function uD(e) {
  var t = cD(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function cD(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function lD(e, t) {
  if (e == null) return {};
  var r, n, i = sD(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function sD(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function fD(e, t) {
  var {
    x: r,
    y: n
  } = e, i = lD(e, aD), a = "".concat(r), o = parseInt(a, 10), u = "".concat(n), c = parseInt(u, 10), s = "".concat(t.height || i.height), l = parseInt(s, 10), f = "".concat(t.width || i.width), d = parseInt(f, 10);
  return cn(cn(cn(cn(cn({}, t), i), o ? {
    x: o
  } : {}), c ? {
    y: c
  } : {}), {}, {
    height: l,
    width: d,
    name: t.name,
    radius: t.radius
  });
}
function Xl(e) {
  return /* @__PURE__ */ g.createElement(bg, Zu({
    shapeType: "rectangle",
    propTransformer: fD,
    activeClassName: "recharts-active-bar"
  }, e));
}
var dD = function(t) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
  return (n, i) => {
    if (R(t)) return t;
    var a = R(n) || ce(n);
    return a ? t(n, i) : (a || (process.env.NODE_ENV !== "production" ? Yv(!1, "minPointSize callback function received a value with type of ".concat(typeof n, ". Currently only numbers or null/undefined are supported.")) : Yv()), r);
  };
}, vD = {}, Eg = Je({
  name: "errorBars",
  initialState: vD,
  reducers: {
    addErrorBar: (e, t) => {
      var {
        itemId: r,
        errorBar: n
      } = t.payload;
      e[r] || (e[r] = []), e[r].push(n);
    },
    replaceErrorBar: (e, t) => {
      var {
        itemId: r,
        prev: n,
        next: i
      } = t.payload;
      e[r] && (e[r] = e[r].map((a) => a.dataKey === n.dataKey && a.direction === n.direction ? i : a));
    },
    removeErrorBar: (e, t) => {
      var {
        itemId: r,
        errorBar: n
      } = t.payload;
      e[r] && (e[r] = e[r].filter((i) => i.dataKey !== n.dataKey || i.direction !== n.direction));
    }
  }
}), {
  addErrorBar: PN,
  replaceErrorBar: AN,
  removeErrorBar: EN
} = Eg.actions, hD = Eg.reducer, pD = ["children"];
function mD(e, t) {
  if (e == null) return {};
  var r, n, i = yD(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function yD(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var gD = {
  data: [],
  xAxisId: "xAxis-0",
  yAxisId: "yAxis-0",
  dataPointFormatter: () => ({
    x: 0,
    y: 0,
    value: 0
  }),
  errorBarOffset: 0
}, bD = /* @__PURE__ */ lt(gD);
function Sg(e) {
  var {
    children: t
  } = e, r = mD(e, pD);
  return /* @__PURE__ */ g.createElement(bD.Provider, {
    value: r
  }, t);
}
function Zl(e, t) {
  var r, n, i = I((s) => $t(s, e)), a = I((s) => Rt(s, t)), o = (r = i?.allowDataOverflow) !== null && r !== void 0 ? r : We.allowDataOverflow, u = (n = a?.allowDataOverflow) !== null && n !== void 0 ? n : Ue.allowDataOverflow, c = o || u;
  return {
    needClip: c,
    needClipX: o,
    needClipY: u
  };
}
function _g(e) {
  var {
    xAxisId: t,
    yAxisId: r,
    clipPathId: n
  } = e, i = Gl(), {
    needClipX: a,
    needClipY: o,
    needClip: u
  } = Zl(t, r);
  if (!u)
    return null;
  var {
    x: c,
    y: s,
    width: l,
    height: f
  } = i;
  return /* @__PURE__ */ g.createElement("clipPath", {
    id: "clipPath-".concat(n)
  }, /* @__PURE__ */ g.createElement("rect", {
    x: a ? c : c - l / 2,
    y: o ? s : s - f / 2,
    width: a ? l : l * 2,
    height: o ? f : f * 2
  }));
}
var wD = ["onMouseEnter", "onMouseLeave", "onClick"], xD = ["value", "background", "tooltipPosition"], OD = ["id"], PD = ["onMouseEnter", "onClick", "onMouseLeave"];
function Ht() {
  return Ht = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Ht.apply(null, arguments);
}
function Gv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ie(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Gv(Object(r), !0).forEach(function(n) {
      AD(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Gv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function AD(e, t, r) {
  return (t = ED(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function ED(e) {
  var t = SD(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function SD(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Vi(e, t) {
  if (e == null) return {};
  var r, n, i = _D(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function _D(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var TD = (e) => {
  var {
    dataKey: t,
    name: r,
    fill: n,
    legendType: i,
    hide: a
  } = e;
  return [{
    inactive: a,
    dataKey: t,
    type: i,
    color: n,
    value: Wr(r, t),
    payload: e
  }];
};
function jD(e) {
  var {
    dataKey: t,
    stroke: r,
    strokeWidth: n,
    fill: i,
    name: a,
    hide: o,
    unit: u
  } = e;
  return {
    dataDefinedOnItem: void 0,
    positions: void 0,
    settings: {
      stroke: r,
      strokeWidth: n,
      fill: i,
      dataKey: t,
      nameKey: void 0,
      name: Wr(a, t),
      hide: o,
      type: e.tooltipType,
      color: e.fill,
      unit: u
    }
  };
}
function CD(e) {
  var t = I(Vt), {
    data: r,
    dataKey: n,
    background: i,
    allOtherBarProps: a
  } = e, {
    onMouseEnter: o,
    onMouseLeave: u,
    onClick: c
  } = a, s = Vi(a, wD), l = ql(o, n), f = Wl(u), d = Ul(c, n);
  if (!i || r == null)
    return null;
  var v = fe(i, !1);
  return /* @__PURE__ */ g.createElement(g.Fragment, null, r.map((p, h) => {
    var {
      value: m,
      background: y,
      tooltipPosition: w
    } = p, b = Vi(p, xD);
    if (!y)
      return null;
    var P = l(p, h), O = f(p, h), x = d(p, h), A = Ie(Ie(Ie(Ie(Ie({
      option: i,
      isActive: String(h) === t
    }, b), {}, {
      // @ts-expect-error BarRectangle props do not accept `fill` property.
      fill: "#eee"
    }, y), v), En(s, p, h)), {}, {
      onMouseEnter: P,
      onMouseLeave: O,
      onClick: x,
      dataKey: n,
      index: h,
      className: "recharts-bar-background-rectangle"
    });
    return /* @__PURE__ */ g.createElement(Xl, Ht({
      key: "background-bar-".concat(A.index)
    }, A));
  }));
}
function DD(e) {
  var {
    showLabels: t,
    children: r,
    rects: n
  } = e, i = n?.map((a) => {
    var o = {
      x: a.x,
      y: a.y,
      width: a.width,
      height: a.height
    };
    return Ie(Ie({}, o), {}, {
      value: a.value,
      payload: a.payload,
      parentViewBox: a.parentViewBox,
      viewBox: o,
      fill: a.fill
    });
  });
  return /* @__PURE__ */ g.createElement(dg, {
    value: t ? i : void 0
  }, r);
}
function MD(e) {
  var {
    shape: t,
    activeBar: r,
    baseProps: n,
    entry: i,
    index: a,
    dataKey: o
  } = e, u = I(Vt), c = I(Yy), s = r && String(a) === u && (c == null || o === c), l = s ? r : t;
  return /* @__PURE__ */ g.createElement(Xl, Ht({}, n, i, {
    isActive: s,
    option: l,
    index: a,
    dataKey: o
  }));
}
function kD(e) {
  var {
    shape: t,
    baseProps: r,
    entry: n,
    index: i,
    dataKey: a
  } = e;
  return /* @__PURE__ */ g.createElement(Xl, Ht({}, r, n, {
    isActive: !1,
    option: t,
    index: i,
    dataKey: a
  }));
}
function ID(e) {
  var {
    data: t,
    props: r
  } = e, n = xt(r), {
    id: i
  } = n, a = Vi(n, OD), {
    shape: o,
    dataKey: u,
    activeBar: c
  } = r, {
    onMouseEnter: s,
    onClick: l,
    onMouseLeave: f
  } = r, d = Vi(r, PD), v = ql(s, u), p = Wl(f), h = Ul(l, u);
  return t ? /* @__PURE__ */ g.createElement(g.Fragment, null, t.map((m, y) => /* @__PURE__ */ g.createElement(je, Ht({
    className: "recharts-bar-rectangle"
  }, En(d, m, y), {
    // @ts-expect-error BarRectangleItem type definition says it's missing properties, but I can see them present in debugger!
    onMouseEnter: v(m, y),
    onMouseLeave: p(m, y),
    onClick: h(m, y),
    key: "rectangle-".concat(m?.x, "-").concat(m?.y, "-").concat(m?.value, "-").concat(y)
  }), c ? /* @__PURE__ */ g.createElement(MD, {
    shape: o,
    activeBar: c,
    baseProps: a,
    entry: m,
    index: y,
    dataKey: u
  }) : (
    /*
     * If the `activeBar` prop is falsy, then let's call the variant without hooks.
     * Using the `selectActiveTooltipIndex` selector is usually fast
     * but in charts with large-ish amount of data even the few nanoseconds add up to a noticeable jank.
     * If the activeBar is false then we don't need to know which index is active - because we won't use it anyway.
     * So let's just skip the hooks altogether. That way, React can skip rendering the component,
     * and can skip the tree reconciliation for its children too.
     * Because we can't call hooks conditionally, we need to have a separate component for that.
     */
    /* @__PURE__ */ g.createElement(kD, {
      shape: o,
      baseProps: a,
      entry: m,
      index: y,
      dataKey: u
    })
  )))) : null;
}
function ND(e) {
  var {
    props: t,
    previousRectanglesRef: r
  } = e, {
    data: n,
    layout: i,
    isAnimationActive: a,
    animationBegin: o,
    animationDuration: u,
    animationEasing: c,
    onAnimationEnd: s,
    onAnimationStart: l
  } = t, f = r.current, d = Mn(t, "recharts-bar-"), [v, p] = Ke(!1), h = !v, m = se(() => {
    typeof s == "function" && s(), p(!1);
  }, [s]), y = se(() => {
    typeof l == "function" && l(), p(!0);
  }, [l]);
  return /* @__PURE__ */ g.createElement(DD, {
    showLabels: h,
    rects: n
  }, /* @__PURE__ */ g.createElement(Dn, {
    animationId: d,
    begin: o,
    duration: u,
    isActive: a,
    easing: c,
    onAnimationEnd: m,
    onAnimationStart: y,
    key: d
  }, (w) => {
    var b = w === 1 ? n : n?.map((P, O) => {
      var x = f && f[O];
      if (x)
        return Ie(Ie({}, P), {}, {
          x: he(x.x, P.x, w),
          y: he(x.y, P.y, w),
          width: he(x.width, P.width, w),
          height: he(x.height, P.height, w)
        });
      if (i === "horizontal") {
        var A = he(0, P.height, w);
        return Ie(Ie({}, P), {}, {
          y: P.y + P.height - A,
          height: A
        });
      }
      var S = he(0, P.width, w);
      return Ie(Ie({}, P), {}, {
        width: S
      });
    });
    return w > 0 && (r.current = b ?? null), b == null ? null : /* @__PURE__ */ g.createElement(je, null, /* @__PURE__ */ g.createElement(ID, {
      props: t,
      data: b
    }));
  }), /* @__PURE__ */ g.createElement(Ll, {
    label: t.label
  }), t.children);
}
function $D(e) {
  var t = re(null);
  return /* @__PURE__ */ g.createElement(ND, {
    previousRectanglesRef: t,
    props: e
  });
}
var Tg = 0, RD = (e, t) => {
  var r = Array.isArray(e.value) ? e.value[1] : e.value;
  return {
    x: e.x,
    y: e.y,
    value: r,
    // @ts-expect-error getValueByDataKey does not validate the output type
    errorVal: ne(e, t)
  };
};
class LD extends Ji {
  render() {
    var {
      hide: t,
      data: r,
      dataKey: n,
      className: i,
      xAxisId: a,
      yAxisId: o,
      needClip: u,
      background: c,
      id: s
    } = this.props;
    if (t || r == null)
      return null;
    var l = V("recharts-bar", i), f = s;
    return /* @__PURE__ */ g.createElement(je, {
      className: l,
      id: s
    }, u && /* @__PURE__ */ g.createElement("defs", null, /* @__PURE__ */ g.createElement(_g, {
      clipPathId: f,
      xAxisId: a,
      yAxisId: o
    })), /* @__PURE__ */ g.createElement(je, {
      className: "recharts-bar-rectangles",
      clipPath: u ? "url(#clipPath-".concat(f, ")") : void 0
    }, /* @__PURE__ */ g.createElement(CD, {
      data: r,
      dataKey: n,
      background: c,
      allOtherBarProps: this.props
    }), /* @__PURE__ */ g.createElement($D, this.props)));
  }
}
var BD = {
  activeBar: !1,
  animationBegin: 0,
  animationDuration: 400,
  animationEasing: "ease",
  hide: !1,
  isAnimationActive: !Zt.isSsr,
  legendType: "rect",
  minPointSize: Tg,
  xAxisId: 0,
  yAxisId: 0
};
function KD(e) {
  var {
    xAxisId: t,
    yAxisId: r,
    hide: n,
    legendType: i,
    minPointSize: a,
    activeBar: o,
    animationBegin: u,
    animationDuration: c,
    animationEasing: s,
    isAnimationActive: l
  } = e, {
    needClip: f
  } = Zl(t, r), d = da(), v = ze(), p = lc(e.children, zr), h = I((w) => hM(w, t, r, v, e.id, p));
  if (d !== "vertical" && d !== "horizontal")
    return null;
  var m, y = h?.[0];
  return y == null || y.height == null || y.width == null ? m = 0 : m = d === "vertical" ? y.height / 2 : y.width / 2, /* @__PURE__ */ g.createElement(Sg, {
    xAxisId: t,
    yAxisId: r,
    data: h,
    dataPointFormatter: RD,
    errorBarOffset: m
  }, /* @__PURE__ */ g.createElement(LD, Ht({}, e, {
    layout: d,
    needClip: f,
    data: h,
    xAxisId: t,
    yAxisId: r,
    hide: n,
    legendType: i,
    minPointSize: a,
    activeBar: o,
    animationBegin: u,
    animationDuration: c,
    animationEasing: s,
    isAnimationActive: l
  })));
}
function zD(e) {
  var {
    layout: t,
    barSettings: {
      dataKey: r,
      minPointSize: n
    },
    pos: i,
    bandSize: a,
    xAxis: o,
    yAxis: u,
    xAxisTicks: c,
    yAxisTicks: s,
    stackedData: l,
    displayedData: f,
    offset: d,
    cells: v,
    parentViewBox: p
  } = e, h = t === "horizontal" ? u : o, m = l ? h.scale.domain() : null, y = Qx({
    numericAxis: h
  });
  return f.map((w, b) => {
    var P, O, x, A, S, C;
    l ? P = Vx(l[b], m) : (P = ne(w, r), Array.isArray(P) || (P = [y, P]));
    var D = dD(n, Tg)(P[1], b);
    if (t === "horizontal") {
      var T, [j, N] = [u.scale(P[0]), u.scale(P[1])];
      O = kf({
        axis: o,
        ticks: c,
        bandSize: a,
        offset: i.offset,
        entry: w,
        index: b
      }), x = (T = N ?? j) !== null && T !== void 0 ? T : void 0, A = i.size;
      var $ = j - N;
      if (S = Ge($) ? 0 : $, C = {
        x: O,
        y: d.top,
        width: A,
        height: d.height
      }, Math.abs(D) > 0 && Math.abs(S) < Math.abs(D)) {
        var B = Ae(S || D) * (Math.abs(D) - Math.abs(S));
        x -= B, S += B;
      }
    } else {
      var [W, z] = [o.scale(P[0]), o.scale(P[1])];
      if (O = W, x = kf({
        axis: u,
        ticks: s,
        bandSize: a,
        offset: i.offset,
        entry: w,
        index: b
      }), A = z - W, S = i.size, C = {
        x: d.left,
        y: x,
        width: d.width,
        height: S
      }, Math.abs(D) > 0 && Math.abs(A) < Math.abs(D)) {
        var ve = Ae(A || D) * (Math.abs(D) - Math.abs(A));
        A += ve;
      }
    }
    if (O == null || x == null || A == null || S == null)
      return null;
    var X = Ie(Ie({}, w), {}, {
      x: O,
      y: x,
      width: A,
      height: S,
      value: l ? P : P[1],
      payload: w,
      background: C,
      tooltipPosition: {
        x: O + A / 2,
        y: x + S / 2
      },
      parentViewBox: p
    }, v && v[b] && v[b].props);
    return X;
  }).filter(Boolean);
}
function FD(e) {
  var t = Ce(e, BD), r = ze();
  return /* @__PURE__ */ g.createElement(Yl, {
    id: t.id,
    type: "bar"
  }, (n) => /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement(xg, {
    legendPayload: TD(t)
  }), /* @__PURE__ */ g.createElement(Vl, {
    fn: jD,
    args: t
  }), /* @__PURE__ */ g.createElement(Pg, {
    type: "bar",
    id: n,
    data: void 0,
    xAxisId: t.xAxisId,
    yAxisId: t.yAxisId,
    zAxisId: 0,
    dataKey: t.dataKey,
    stackId: Zx(t.stackId),
    hide: t.hide,
    barSize: t.barSize,
    minPointSize: t.minPointSize,
    maxBarSize: t.maxBarSize,
    isPanorama: r
  }), /* @__PURE__ */ g.createElement(KD, Ht({}, t, {
    id: n
  }))));
}
var Qu = /* @__PURE__ */ g.memo(FD);
Qu.displayName = "Bar";
function Xv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function li(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Xv(Object(r), !0).forEach(function(n) {
      qD(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Xv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function qD(e, t, r) {
  return (t = WD(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function WD(e) {
  var t = UD(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function UD(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var VD = (e, t) => t, YD = (e, t, r) => r, HD = (e, t, r, n) => n, GD = (e, t, r, n, i) => i, Wn = E([Aa, GD], (e, t) => e.filter((r) => r.type === "bar").find((r) => r.id === t)), XD = E([Wn], (e) => e?.maxBarSize), ZD = (e, t, r, n, i, a) => a, Zv = (e, t, r) => {
  var n = r ?? e;
  if (!ce(n))
    return ke(n, t, 0);
}, QD = E([q, Aa, VD, YD, HD], (e, t, r, n, i) => t.filter((a) => e === "horizontal" ? a.xAxisId === r : a.yAxisId === n).filter((a) => a.isPanorama === i).filter((a) => a.hide === !1).filter((a) => a.type === "bar")), JD = (e, t, r, n) => {
  var i = q(e);
  return i === "horizontal" ? qu(e, "yAxis", r, n) : qu(e, "xAxis", t, n);
}, eM = (e, t, r) => {
  var n = q(e);
  return n === "horizontal" ? Xd(e, "xAxis", t) : Xd(e, "yAxis", r);
}, tM = (e, t, r) => {
  var n = {}, i = e.filter(Pa), a = e.filter((s) => s.stackId == null), o = i.reduce((s, l) => (s[l.stackId] || (s[l.stackId] = []), s[l.stackId].push(l), s), n), u = Object.entries(o).map((s) => {
    var [l, f] = s, d = f.map((p) => p.dataKey), v = Zv(t, r, f[0].barSize);
    return {
      stackId: l,
      dataKeys: d,
      barSize: v
    };
  }), c = a.map((s) => {
    var l = [s.dataKey].filter((d) => d != null), f = Zv(t, r, s.barSize);
    return {
      stackId: void 0,
      dataKeys: l,
      barSize: f
    };
  });
  return [...u, ...c];
}, rM = E([QD, ME, eM], tM), nM = (e, t, r, n, i) => {
  var a, o, u = Wn(e, t, r, n, i);
  if (u != null) {
    var c = q(e), s = Um(e), {
      maxBarSize: l
    } = u, f = ce(l) ? s : l, d, v;
    return c === "horizontal" ? (d = Ut(e, "xAxis", t, n), v = Wt(e, "xAxis", t, n)) : (d = Ut(e, "yAxis", r, n), v = Wt(e, "yAxis", r, n)), (a = (o = mn(d, v, !0)) !== null && o !== void 0 ? o : f) !== null && a !== void 0 ? a : 0;
  }
}, jg = (e, t, r, n) => {
  var i = q(e), a, o;
  return i === "horizontal" ? (a = Ut(e, "xAxis", t, n), o = Wt(e, "xAxis", t, n)) : (a = Ut(e, "yAxis", r, n), o = Wt(e, "yAxis", r, n)), mn(a, o);
};
function iM(e, t, r, n, i) {
  var a = n.length;
  if (!(a < 1)) {
    var o = ke(e, r, 0, !0), u, c = [];
    if (Ze(n[0].barSize)) {
      var s = !1, l = r / a, f = n.reduce((y, w) => y + (w.barSize || 0), 0);
      f += (a - 1) * o, f >= r && (f -= (a - 1) * o, o = 0), f >= r && l > 0 && (s = !0, l *= 0.9, f = a * l);
      var d = (r - f) / 2 >> 0, v = {
        offset: d - o,
        size: 0
      };
      u = n.reduce((y, w) => {
        var b, P = {
          stackId: w.stackId,
          dataKeys: w.dataKeys,
          position: {
            offset: v.offset + v.size + o,
            size: s ? l : (b = w.barSize) !== null && b !== void 0 ? b : 0
          }
        }, O = [...y, P];
        return v = O[O.length - 1].position, O;
      }, c);
    } else {
      var p = ke(t, r, 0, !0);
      r - 2 * p - (a - 1) * o <= 0 && (o = 0);
      var h = (r - 2 * p - (a - 1) * o) / a;
      h > 1 && (h >>= 0);
      var m = Ze(i) ? Math.min(h, i) : h;
      u = n.reduce((y, w, b) => [...y, {
        stackId: w.stackId,
        dataKeys: w.dataKeys,
        position: {
          offset: p + (h + o) * b + (h - m) / 2,
          size: m
        }
      }], c);
    }
    return u;
  }
}
var aM = (e, t, r, n, i, a, o) => {
  var u = ce(o) ? t : o, c = iM(r, n, i !== a ? i : a, e, u);
  return i !== a && c != null && (c = c.map((s) => li(li({}, s), {}, {
    position: li(li({}, s.position), {}, {
      offset: s.position.offset - i / 2
    })
  }))), c;
}, oM = E([rM, Um, DE, Vm, nM, jg, XD], aM), uM = (e, t, r, n) => Ut(e, "xAxis", t, n), cM = (e, t, r, n) => Ut(e, "yAxis", r, n), lM = (e, t, r, n) => Wt(e, "xAxis", t, n), sM = (e, t, r, n) => Wt(e, "yAxis", r, n), fM = E([oM, Wn], (e, t) => {
  if (!(e == null || t == null)) {
    var r = e.find((n) => n.stackId === t.stackId && t.dataKey != null && n.dataKeys.includes(t.dataKey));
    if (r != null)
      return r.position;
  }
}), dM = (e, t) => {
  var r = ll(t);
  if (!(!e || r == null || t == null)) {
    var {
      stackId: n
    } = t;
    if (n != null) {
      var i = e[n];
      if (i) {
        var {
          stackedData: a
        } = i;
        if (a)
          return a.find((o) => o.key === r);
      }
    }
  }
}, vM = E([JD, Wn], dM), hM = E([we, Ec, uM, cM, lM, sM, fM, q, ba, jg, vM, Wn, ZD], (e, t, r, n, i, a, o, u, c, s, l, f, d) => {
  var {
    chartData: v,
    dataStartIndex: p,
    dataEndIndex: h
  } = c;
  if (!(f == null || o == null || t == null || u !== "horizontal" && u !== "vertical" || r == null || n == null || i == null || a == null || s == null)) {
    var {
      data: m
    } = f, y;
    if (m != null && m.length > 0 ? y = m : y = v?.slice(p, h + 1), y != null)
      return zD({
        layout: u,
        barSettings: f,
        pos: o,
        parentViewBox: t,
        bandSize: s,
        xAxis: r,
        yAxis: n,
        xAxisTicks: i,
        yAxisTicks: a,
        stackedData: l,
        displayedData: y,
        offset: e,
        cells: d
      });
  }
}), Cg = (e) => {
  var {
    chartData: t
  } = e, r = de(), n = ze();
  return ae(() => n ? () => {
  } : (r(ov(t)), () => {
    r(ov(void 0));
  }), [t, r, n]), null;
}, Qv = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  padding: {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  }
}, Dg = Je({
  name: "brush",
  initialState: Qv,
  reducers: {
    setBrushSettings(e, t) {
      return t.payload == null ? Qv : t.payload;
    }
  }
}), {
  setBrushSettings: SN
} = Dg.actions, pM = Dg.reducer;
function mM(e, t, r) {
  return (t = yM(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function yM(e) {
  var t = gM(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function gM(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
class Ql {
  static create(t) {
    return new Ql(t);
  }
  constructor(t) {
    this.scale = t;
  }
  get domain() {
    return this.scale.domain;
  }
  get range() {
    return this.scale.range;
  }
  get rangeMin() {
    return this.range()[0];
  }
  get rangeMax() {
    return this.range()[1];
  }
  get bandwidth() {
    return this.scale.bandwidth;
  }
  apply(t) {
    var {
      bandAware: r,
      position: n
    } = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    if (t !== void 0) {
      if (n)
        switch (n) {
          case "start":
            return this.scale(t);
          case "middle": {
            var i = this.bandwidth ? this.bandwidth() / 2 : 0;
            return this.scale(t) + i;
          }
          case "end": {
            var a = this.bandwidth ? this.bandwidth() : 0;
            return this.scale(t) + a;
          }
          default:
            return this.scale(t);
        }
      if (r) {
        var o = this.bandwidth ? this.bandwidth() / 2 : 0;
        return this.scale(t) + o;
      }
      return this.scale(t);
    }
  }
  isInRange(t) {
    var r = this.range(), n = r[0], i = r[r.length - 1];
    return n <= i ? t >= n && t <= i : t >= i && t <= n;
  }
}
mM(Ql, "EPS", 1e-4);
function bM(e) {
  return (e % 180 + 180) % 180;
}
var wM = function(t) {
  var {
    width: r,
    height: n
  } = t, i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, a = bM(i), o = a * Math.PI / 180, u = Math.atan(n / r), c = o > u && o < Math.PI - u ? n / Math.sin(o) : r / Math.cos(o);
  return Math.abs(c);
}, xM = {
  dots: [],
  areas: [],
  lines: []
}, Mg = Je({
  name: "referenceElements",
  initialState: xM,
  reducers: {
    addDot: (e, t) => {
      e.dots.push(t.payload);
    },
    removeDot: (e, t) => {
      var r = St(e).dots.findIndex((n) => n === t.payload);
      r !== -1 && e.dots.splice(r, 1);
    },
    addArea: (e, t) => {
      e.areas.push(t.payload);
    },
    removeArea: (e, t) => {
      var r = St(e).areas.findIndex((n) => n === t.payload);
      r !== -1 && e.areas.splice(r, 1);
    },
    addLine: (e, t) => {
      e.lines.push(t.payload);
    },
    removeLine: (e, t) => {
      var r = St(e).lines.findIndex((n) => n === t.payload);
      r !== -1 && e.lines.splice(r, 1);
    }
  }
}), {
  addDot: _N,
  removeDot: TN,
  addArea: jN,
  removeArea: CN,
  addLine: DN,
  removeLine: MN
} = Mg.actions, OM = Mg.reducer, PM = /* @__PURE__ */ lt(void 0), AM = (e) => {
  var {
    children: t
  } = e, [r] = Ke("".concat(vn("recharts"), "-clip")), n = Gl();
  if (n == null)
    return null;
  var {
    x: i,
    y: a,
    width: o,
    height: u
  } = n;
  return /* @__PURE__ */ g.createElement(PM.Provider, {
    value: r
  }, /* @__PURE__ */ g.createElement("defs", null, /* @__PURE__ */ g.createElement("clipPath", {
    id: r
  }, /* @__PURE__ */ g.createElement("rect", {
    x: i,
    y: a,
    height: u,
    width: o
  }))), t);
};
function Fr(e, t) {
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r) && (!{}.hasOwnProperty.call(t, r) || e[r] !== t[r]))
      return !1;
  for (var n in t)
    if ({}.hasOwnProperty.call(t, n) && !{}.hasOwnProperty.call(e, n))
      return !1;
  return !0;
}
function kg(e, t, r) {
  if (t < 1)
    return [];
  if (t === 1 && r === void 0)
    return e;
  for (var n = [], i = 0; i < e.length; i += t)
    n.push(e[i]);
  return n;
}
function EM(e, t, r) {
  var n = {
    width: e.width + t.width,
    height: e.height + t.height
  };
  return wM(n, r);
}
function SM(e, t, r) {
  var n = r === "width", {
    x: i,
    y: a,
    width: o,
    height: u
  } = e;
  return t === 1 ? {
    start: n ? i : a,
    end: n ? i + o : a + u
  } : {
    start: n ? i + o : a + u,
    end: n ? i : a
  };
}
function Yi(e, t, r, n, i) {
  if (e * t < e * n || e * t > e * i)
    return !1;
  var a = r();
  return e * (t - e * a / 2 - n) >= 0 && e * (t + e * a / 2 - i) <= 0;
}
function _M(e, t) {
  return kg(e, t + 1);
}
function TM(e, t, r, n, i) {
  for (var a = (n || []).slice(), {
    start: o,
    end: u
  } = t, c = 0, s = 1, l = o, f = function() {
    var p = n?.[c];
    if (p === void 0)
      return {
        v: kg(n, s)
      };
    var h = c, m, y = () => (m === void 0 && (m = r(p, h)), m), w = p.coordinate, b = c === 0 || Yi(e, w, y, l, u);
    b || (c = 0, l = o, s += 1), b && (l = w + e * (y() / 2 + i), c += s);
  }, d; s <= a.length; )
    if (d = f(), d) return d.v;
  return [];
}
function Jv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function De(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Jv(Object(r), !0).forEach(function(n) {
      jM(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Jv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function jM(e, t, r) {
  return (t = CM(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function CM(e) {
  var t = DM(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function DM(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function MM(e, t, r, n, i) {
  for (var a = (n || []).slice(), o = a.length, {
    start: u
  } = t, {
    end: c
  } = t, s = function(d) {
    var v = a[d], p, h = () => (p === void 0 && (p = r(v, d)), p);
    if (d === o - 1) {
      var m = e * (v.coordinate + e * h() / 2 - c);
      a[d] = v = De(De({}, v), {}, {
        tickCoord: m > 0 ? v.coordinate - m * e : v.coordinate
      });
    } else
      a[d] = v = De(De({}, v), {}, {
        tickCoord: v.coordinate
      });
    var y = Yi(e, v.tickCoord, h, u, c);
    y && (c = v.tickCoord - e * (h() / 2 + i), a[d] = De(De({}, v), {}, {
      isShow: !0
    }));
  }, l = o - 1; l >= 0; l--)
    s(l);
  return a;
}
function kM(e, t, r, n, i, a) {
  var o = (n || []).slice(), u = o.length, {
    start: c,
    end: s
  } = t;
  if (a) {
    var l = n[u - 1], f = r(l, u - 1), d = e * (l.coordinate + e * f / 2 - s);
    o[u - 1] = l = De(De({}, l), {}, {
      tickCoord: d > 0 ? l.coordinate - d * e : l.coordinate
    });
    var v = Yi(e, l.tickCoord, () => f, c, s);
    v && (s = l.tickCoord - e * (f / 2 + i), o[u - 1] = De(De({}, l), {}, {
      isShow: !0
    }));
  }
  for (var p = a ? u - 1 : u, h = function(w) {
    var b = o[w], P, O = () => (P === void 0 && (P = r(b, w)), P);
    if (w === 0) {
      var x = e * (b.coordinate - e * O() / 2 - c);
      o[w] = b = De(De({}, b), {}, {
        tickCoord: x < 0 ? b.coordinate - x * e : b.coordinate
      });
    } else
      o[w] = b = De(De({}, b), {}, {
        tickCoord: b.coordinate
      });
    var A = Yi(e, b.tickCoord, O, c, s);
    A && (c = b.tickCoord + e * (O() / 2 + i), o[w] = De(De({}, b), {}, {
      isShow: !0
    }));
  }, m = 0; m < p; m++)
    h(m);
  return o;
}
function Jl(e, t, r) {
  var {
    tick: n,
    ticks: i,
    viewBox: a,
    minTickGap: o,
    orientation: u,
    interval: c,
    tickFormatter: s,
    unit: l,
    angle: f
  } = e;
  if (!i || !i.length || !n)
    return [];
  if (R(c) || Zt.isSsr) {
    var d;
    return (d = _M(i, R(c) ? c : 0)) !== null && d !== void 0 ? d : [];
  }
  var v = [], p = u === "top" || u === "bottom" ? "width" : "height", h = l && p === "width" ? dn(l, {
    fontSize: t,
    letterSpacing: r
  }) : {
    width: 0,
    height: 0
  }, m = (b, P) => {
    var O = typeof s == "function" ? s(b.value, P) : b.value;
    return p === "width" ? EM(dn(O, {
      fontSize: t,
      letterSpacing: r
    }), h, f) : dn(O, {
      fontSize: t,
      letterSpacing: r
    })[p];
  }, y = i.length >= 2 ? Ae(i[1].coordinate - i[0].coordinate) : 1, w = SM(a, y, p);
  return c === "equidistantPreserveStart" ? TM(y, w, m, i, o) : (c === "preserveStart" || c === "preserveStartEnd" ? v = kM(y, w, m, i, o, c === "preserveStartEnd") : v = MM(y, w, m, i, o), v.filter((b) => b.isShow));
}
var IM = (e) => {
  var {
    ticks: t,
    label: r,
    labelGapWithTick: n = 5,
    // Default gap between label and tick
    tickSize: i = 0,
    tickMargin: a = 0
  } = e, o = 0;
  if (t) {
    t.forEach((l) => {
      if (l) {
        var f = l.getBoundingClientRect();
        f.width > o && (o = f.width);
      }
    });
    var u = r ? r.getBoundingClientRect().width : 0, c = i + a, s = o + c + u + (r ? n : 0);
    return Math.round(s);
  }
  return 0;
}, NM = ["axisLine", "width", "height", "className", "hide", "ticks"], $M = ["viewBox"], RM = ["viewBox"];
function Ju(e, t) {
  if (e == null) return {};
  var r, n, i = LM(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function LM(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function wr() {
  return wr = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, wr.apply(null, arguments);
}
function eh(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function be(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? eh(Object(r), !0).forEach(function(n) {
      BM(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : eh(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function BM(e, t, r) {
  return (t = KM(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function KM(e) {
  var t = zM(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function zM(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var es = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  viewBox: {
    x: 0,
    y: 0,
    width: 0,
    height: 0
  },
  // The orientation of axis
  orientation: "bottom",
  // The ticks
  ticks: [],
  stroke: "#666",
  tickLine: !0,
  axisLine: !0,
  tick: !0,
  mirror: !1,
  minTickGap: 5,
  // The width or height of tick
  tickSize: 6,
  tickMargin: 2,
  interval: "preserveEnd"
};
function FM(e) {
  var {
    x: t,
    y: r,
    width: n,
    height: i,
    orientation: a,
    mirror: o,
    axisLine: u,
    otherSvgProps: c
  } = e;
  if (!u)
    return null;
  var s = be(be(be({}, c), fe(u, !1)), {}, {
    fill: "none"
  });
  if (a === "top" || a === "bottom") {
    var l = +(a === "top" && !o || a === "bottom" && o);
    s = be(be({}, s), {}, {
      x1: t,
      y1: r + l * i,
      x2: t + n,
      y2: r + l * i
    });
  } else {
    var f = +(a === "left" && !o || a === "right" && o);
    s = be(be({}, s), {}, {
      x1: t + f * n,
      y1: r,
      x2: t + f * n,
      y2: r + i
    });
  }
  return /* @__PURE__ */ g.createElement("line", wr({}, s, {
    className: V("recharts-cartesian-axis-line", mr(u, "className"))
  }));
}
function qM(e, t, r, n, i, a, o, u, c) {
  var s, l, f, d, v, p, h = u ? -1 : 1, m = e.tickSize || o, y = R(e.tickCoord) ? e.tickCoord : e.coordinate;
  switch (a) {
    case "top":
      s = l = e.coordinate, d = r + +!u * i, f = d - h * m, p = f - h * c, v = y;
      break;
    case "left":
      f = d = e.coordinate, l = t + +!u * n, s = l - h * m, v = s - h * c, p = y;
      break;
    case "right":
      f = d = e.coordinate, l = t + +u * n, s = l + h * m, v = s + h * c, p = y;
      break;
    default:
      s = l = e.coordinate, d = r + +u * i, f = d + h * m, p = f + h * c, v = y;
      break;
  }
  return {
    line: {
      x1: s,
      y1: f,
      x2: l,
      y2: d
    },
    tick: {
      x: v,
      y: p
    }
  };
}
function WM(e, t) {
  switch (e) {
    case "left":
      return t ? "start" : "end";
    case "right":
      return t ? "end" : "start";
    default:
      return "middle";
  }
}
function UM(e, t) {
  switch (e) {
    case "left":
    case "right":
      return "middle";
    case "top":
      return t ? "start" : "end";
    default:
      return t ? "end" : "start";
  }
}
function VM(e) {
  var {
    option: t,
    tickProps: r,
    value: n
  } = e, i, a = V(r.className, "recharts-cartesian-axis-tick-value");
  if (/* @__PURE__ */ g.isValidElement(t))
    i = /* @__PURE__ */ g.cloneElement(t, be(be({}, r), {}, {
      className: a
    }));
  else if (typeof t == "function")
    i = t(be(be({}, r), {}, {
      className: a
    }));
  else {
    var o = "recharts-cartesian-axis-tick-value";
    typeof t != "boolean" && (o = V(o, t?.className)), i = /* @__PURE__ */ g.createElement(Ca, wr({}, r, {
      className: o
    }), n);
  }
  return i;
}
function YM(e) {
  var {
    ticks: t = [],
    tick: r,
    tickLine: n,
    stroke: i,
    tickFormatter: a,
    unit: o,
    padding: u,
    tickTextProps: c,
    orientation: s,
    mirror: l,
    x: f,
    y: d,
    width: v,
    height: p,
    tickSize: h,
    tickMargin: m,
    fontSize: y,
    letterSpacing: w,
    getTicksConfig: b,
    events: P
  } = e, O = Jl(be(be({}, b), {}, {
    ticks: t
  }), y, w), x = WM(s, l), A = UM(s, l), S = xt(b), C = fe(r, !1), D = be(be({}, S), {}, {
    fill: "none"
  }, fe(n, !1)), T = O.map((j, N) => {
    var {
      line: $,
      tick: B
    } = qM(j, f, d, v, p, s, h, l, m), W = be(be(be(be({
      // @ts-expect-error textAnchor from axisProps is typed as `string` but Text wants type `TextAnchor`
      textAnchor: x,
      verticalAnchor: A
    }, S), {}, {
      stroke: "none",
      fill: i
    }, C), B), {}, {
      index: N,
      payload: j,
      visibleTicksCount: O.length,
      tickFormatter: a,
      padding: u
    }, c);
    return /* @__PURE__ */ g.createElement(je, wr({
      className: "recharts-cartesian-axis-tick",
      key: "tick-".concat(j.value, "-").concat(j.coordinate, "-").concat(j.tickCoord)
    }, En(P, j, N)), n && // @ts-expect-error recharts scale is not compatible with SVG scale
    /* @__PURE__ */ g.createElement("line", wr({}, D, $, {
      className: V("recharts-cartesian-axis-tick-line", mr(n, "className"))
    })), r && /* @__PURE__ */ g.createElement(VM, {
      option: r,
      tickProps: W,
      value: "".concat(typeof a == "function" ? a(j.value, N) : j.value).concat(o || "")
    }));
  });
  return T.length > 0 ? /* @__PURE__ */ g.createElement("g", {
    className: "recharts-cartesian-axis-ticks"
  }, T) : null;
}
var HM = /* @__PURE__ */ Qe((e, t) => {
  var {
    axisLine: r,
    width: n,
    height: i,
    className: a,
    hide: o,
    ticks: u
  } = e, c = Ju(e, NM), [s, l] = Ke(""), [f, d] = Ke(""), v = re([]);
  hh(t, () => ({
    getCalculatedWidth: () => {
      var h;
      return IM({
        ticks: v.current,
        label: (h = e.labelRef) === null || h === void 0 ? void 0 : h.current,
        labelGapWithTick: 5,
        tickSize: e.tickSize,
        tickMargin: e.tickMargin
      });
    }
  }));
  var p = se((h) => {
    if (h) {
      var m = h.getElementsByClassName("recharts-cartesian-axis-tick-value");
      v.current = Array.from(m);
      var y = m[0];
      if (y) {
        var w = window.getComputedStyle(y), b = w.fontSize, P = w.letterSpacing;
        (b !== s || P !== f) && (l(b), d(P));
      }
    }
  }, [s, f]);
  return o || n != null && n <= 0 || i != null && i <= 0 ? null : /* @__PURE__ */ g.createElement(je, {
    className: V("recharts-cartesian-axis", a),
    ref: p
  }, /* @__PURE__ */ g.createElement(FM, {
    x: e.x,
    y: e.y,
    width: n,
    height: i,
    orientation: e.orientation,
    mirror: e.mirror,
    axisLine: r,
    otherSvgProps: xt(e)
  }), /* @__PURE__ */ g.createElement(YM, {
    ticks: u,
    tick: e.tick,
    tickLine: e.tickLine,
    stroke: e.stroke,
    tickFormatter: e.tickFormatter,
    unit: e.unit,
    padding: e.padding,
    tickTextProps: e.tickTextProps,
    orientation: e.orientation,
    mirror: e.mirror,
    x: e.x,
    y: e.y,
    width: e.width,
    height: e.height,
    tickSize: e.tickSize,
    tickMargin: e.tickMargin,
    fontSize: s,
    letterSpacing: f,
    getTicksConfig: e,
    events: c
  }), /* @__PURE__ */ g.createElement(ej, {
    x: e.x,
    y: e.y,
    width: e.width,
    height: e.height
  }, /* @__PURE__ */ g.createElement(sj, {
    label: e.label
  }), e.children));
}), GM = /* @__PURE__ */ g.memo(HM, (e, t) => {
  var {
    viewBox: r
  } = e, n = Ju(e, $M), {
    viewBox: i
  } = t, a = Ju(t, RM);
  return Fr(r, i) && Fr(n, a);
}), ts = /* @__PURE__ */ g.forwardRef((e, t) => {
  var r = Ce(e, es);
  return /* @__PURE__ */ g.createElement(GM, wr({}, r, {
    ref: t
  }));
});
ts.displayName = "CartesianAxis";
var XM = ["x1", "y1", "x2", "y2", "key"], ZM = ["offset"], QM = ["xAxisId", "yAxisId"], JM = ["xAxisId", "yAxisId"];
function th(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Me(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? th(Object(r), !0).forEach(function(n) {
      ek(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : th(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function ek(e, t, r) {
  return (t = tk(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function tk(e) {
  var t = rk(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function rk(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function sr() {
  return sr = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, sr.apply(null, arguments);
}
function Hi(e, t) {
  if (e == null) return {};
  var r, n, i = nk(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function nk(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var ik = (e) => {
  var {
    fill: t
  } = e;
  if (!t || t === "none")
    return null;
  var {
    fillOpacity: r,
    x: n,
    y: i,
    width: a,
    height: o,
    ry: u
  } = e;
  return /* @__PURE__ */ g.createElement("rect", {
    x: n,
    y: i,
    ry: u,
    width: a,
    height: o,
    stroke: "none",
    fill: t,
    fillOpacity: r,
    className: "recharts-cartesian-grid-bg"
  });
};
function Ig(e, t) {
  var r;
  if (/* @__PURE__ */ g.isValidElement(e))
    r = /* @__PURE__ */ g.cloneElement(e, t);
  else if (typeof e == "function")
    r = e(t);
  else {
    var {
      x1: n,
      y1: i,
      x2: a,
      y2: o,
      key: u
    } = t, c = Hi(t, XM), s = xt(c), {
      offset: l
    } = s, f = Hi(s, ZM);
    r = /* @__PURE__ */ g.createElement("line", sr({}, f, {
      x1: n,
      y1: i,
      x2: a,
      y2: o,
      fill: "none",
      key: u
    }));
  }
  return r;
}
function ak(e) {
  var {
    x: t,
    width: r,
    horizontal: n = !0,
    horizontalPoints: i
  } = e;
  if (!n || !i || !i.length)
    return null;
  var {
    xAxisId: a,
    yAxisId: o
  } = e, u = Hi(e, QM), c = i.map((s, l) => {
    var f = Me(Me({}, u), {}, {
      x1: t,
      y1: s,
      x2: t + r,
      y2: s,
      key: "line-".concat(l),
      index: l
    });
    return Ig(n, f);
  });
  return /* @__PURE__ */ g.createElement("g", {
    className: "recharts-cartesian-grid-horizontal"
  }, c);
}
function ok(e) {
  var {
    y: t,
    height: r,
    vertical: n = !0,
    verticalPoints: i
  } = e;
  if (!n || !i || !i.length)
    return null;
  var {
    xAxisId: a,
    yAxisId: o
  } = e, u = Hi(e, JM), c = i.map((s, l) => {
    var f = Me(Me({}, u), {}, {
      x1: s,
      y1: t,
      x2: s,
      y2: t + r,
      key: "line-".concat(l),
      index: l
    });
    return Ig(n, f);
  });
  return /* @__PURE__ */ g.createElement("g", {
    className: "recharts-cartesian-grid-vertical"
  }, c);
}
function uk(e) {
  var {
    horizontalFill: t,
    fillOpacity: r,
    x: n,
    y: i,
    width: a,
    height: o,
    horizontalPoints: u,
    horizontal: c = !0
  } = e;
  if (!c || !t || !t.length)
    return null;
  var s = u.map((f) => Math.round(f + i - i)).sort((f, d) => f - d);
  i !== s[0] && s.unshift(0);
  var l = s.map((f, d) => {
    var v = !s[d + 1], p = v ? i + o - f : s[d + 1] - f;
    if (p <= 0)
      return null;
    var h = d % t.length;
    return /* @__PURE__ */ g.createElement("rect", {
      key: "react-".concat(d),
      y: f,
      x: n,
      height: p,
      width: a,
      stroke: "none",
      fill: t[h],
      fillOpacity: r,
      className: "recharts-cartesian-grid-bg"
    });
  });
  return /* @__PURE__ */ g.createElement("g", {
    className: "recharts-cartesian-gridstripes-horizontal"
  }, l);
}
function ck(e) {
  var {
    vertical: t = !0,
    verticalFill: r,
    fillOpacity: n,
    x: i,
    y: a,
    width: o,
    height: u,
    verticalPoints: c
  } = e;
  if (!t || !r || !r.length)
    return null;
  var s = c.map((f) => Math.round(f + i - i)).sort((f, d) => f - d);
  i !== s[0] && s.unshift(0);
  var l = s.map((f, d) => {
    var v = !s[d + 1], p = v ? i + o - f : s[d + 1] - f;
    if (p <= 0)
      return null;
    var h = d % r.length;
    return /* @__PURE__ */ g.createElement("rect", {
      key: "react-".concat(d),
      x: f,
      y: a,
      width: p,
      height: u,
      stroke: "none",
      fill: r[h],
      fillOpacity: n,
      className: "recharts-cartesian-grid-bg"
    });
  });
  return /* @__PURE__ */ g.createElement("g", {
    className: "recharts-cartesian-gridstripes-vertical"
  }, l);
}
var lk = (e, t) => {
  var {
    xAxis: r,
    width: n,
    height: i,
    offset: a
  } = e;
  return Mp(Jl(Me(Me(Me({}, es), r), {}, {
    ticks: kp(r),
    viewBox: {
      x: 0,
      y: 0,
      width: n,
      height: i
    }
  })), a.left, a.left + a.width, t);
}, sk = (e, t) => {
  var {
    yAxis: r,
    width: n,
    height: i,
    offset: a
  } = e;
  return Mp(Jl(Me(Me(Me({}, es), r), {}, {
    ticks: kp(r),
    viewBox: {
      x: 0,
      y: 0,
      width: n,
      height: i
    }
  })), a.top, a.top + a.height, t);
}, fk = {
  horizontal: !0,
  vertical: !0,
  // The ordinates of horizontal grid lines
  horizontalPoints: [],
  // The abscissas of vertical grid lines
  verticalPoints: [],
  stroke: "#ccc",
  fill: "none",
  // The fill of colors of grid lines
  verticalFill: [],
  horizontalFill: [],
  xAxisId: 0,
  yAxisId: 0
};
function _r(e) {
  var t = _c(), r = Tc(), n = Rp(), i = Me(Me({}, Ce(e, fk)), {}, {
    x: R(e.x) ? e.x : n.left,
    y: R(e.y) ? e.y : n.top,
    width: R(e.width) ? e.width : n.width,
    height: R(e.height) ? e.height : n.height
  }), {
    xAxisId: a,
    yAxisId: o,
    x: u,
    y: c,
    width: s,
    height: l,
    syncWithTicks: f,
    horizontalValues: d,
    verticalValues: v
  } = i, p = ze(), h = I((C) => Zd(C, "xAxis", a, p)), m = I((C) => Zd(C, "yAxis", o, p));
  if (!R(s) || s <= 0 || !R(l) || l <= 0 || !R(u) || u !== +u || !R(c) || c !== +c)
    return null;
  var y = i.verticalCoordinatesGenerator || lk, w = i.horizontalCoordinatesGenerator || sk, {
    horizontalPoints: b,
    verticalPoints: P
  } = i;
  if ((!b || !b.length) && typeof w == "function") {
    var O = d && d.length, x = w({
      yAxis: m ? Me(Me({}, m), {}, {
        ticks: O ? d : m.ticks
      }) : void 0,
      width: t,
      height: r,
      offset: n
    }, O ? !0 : f);
    fn(Array.isArray(x), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(typeof x, "]")), Array.isArray(x) && (b = x);
  }
  if ((!P || !P.length) && typeof y == "function") {
    var A = v && v.length, S = y({
      xAxis: h ? Me(Me({}, h), {}, {
        ticks: A ? v : h.ticks
      }) : void 0,
      width: t,
      height: r,
      offset: n
    }, A ? !0 : f);
    fn(Array.isArray(S), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(typeof S, "]")), Array.isArray(S) && (P = S);
  }
  return /* @__PURE__ */ g.createElement("g", {
    className: "recharts-cartesian-grid"
  }, /* @__PURE__ */ g.createElement(ik, {
    fill: i.fill,
    fillOpacity: i.fillOpacity,
    x: i.x,
    y: i.y,
    width: i.width,
    height: i.height,
    ry: i.ry
  }), /* @__PURE__ */ g.createElement(uk, sr({}, i, {
    horizontalPoints: b
  })), /* @__PURE__ */ g.createElement(ck, sr({}, i, {
    verticalPoints: P
  })), /* @__PURE__ */ g.createElement(ak, sr({}, i, {
    offset: n,
    horizontalPoints: b,
    xAxis: h,
    yAxis: m
  })), /* @__PURE__ */ g.createElement(ok, sr({}, i, {
    offset: n,
    verticalPoints: P,
    xAxis: h,
    yAxis: m
  })));
}
_r.displayName = "CartesianGrid";
var Ng = (e, t, r, n) => Ut(e, "xAxis", t, n), $g = (e, t, r, n) => Wt(e, "xAxis", t, n), Rg = (e, t, r, n) => Ut(e, "yAxis", r, n), Lg = (e, t, r, n) => Wt(e, "yAxis", r, n), dk = E([q, Ng, Rg, $g, Lg], (e, t, r, n, i) => Xt(e, "xAxis") ? mn(t, n, !1) : mn(r, i, !1)), vk = (e, t, r, n, i) => i;
function hk(e) {
  return e.type === "line";
}
var pk = E([Aa, vk], (e, t) => e.filter(hk).find((r) => r.id === t)), mk = E([q, Ng, Rg, $g, Lg, pk, dk, ba], (e, t, r, n, i, a, o, u) => {
  var {
    chartData: c,
    dataStartIndex: s,
    dataEndIndex: l
  } = u;
  if (!(a == null || t == null || r == null || n == null || i == null || n.length === 0 || i.length === 0 || o == null)) {
    var {
      dataKey: f,
      data: d
    } = a, v;
    if (d != null && d.length > 0 ? v = d : v = c?.slice(s, l + 1), v != null)
      return Lk({
        layout: e,
        xAxis: t,
        yAxis: r,
        xAxisTicks: n,
        yAxisTicks: i,
        dataKey: f,
        bandSize: o,
        displayedData: v
      });
  }
}), yk = ["id"], gk = ["type", "layout", "connectNulls", "needClip"], bk = ["activeDot", "animateNewValues", "animationBegin", "animationDuration", "animationEasing", "connectNulls", "dot", "hide", "isAnimationActive", "label", "legendType", "xAxisId", "yAxisId", "id"];
function rh(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ye(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? rh(Object(r), !0).forEach(function(n) {
      wk(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : rh(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function wk(e, t, r) {
  return (t = xk(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function xk(e) {
  var t = Ok(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Ok(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function rs(e, t) {
  if (e == null) return {};
  var r, n, i = Pk(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function Pk(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function xr() {
  return xr = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, xr.apply(null, arguments);
}
var Ak = (e) => {
  var {
    dataKey: t,
    name: r,
    stroke: n,
    legendType: i,
    hide: a
  } = e;
  return [{
    inactive: a,
    dataKey: t,
    type: i,
    color: n,
    value: Wr(r, t),
    payload: e
  }];
};
function Ek(e) {
  var {
    dataKey: t,
    data: r,
    stroke: n,
    strokeWidth: i,
    fill: a,
    name: o,
    hide: u,
    unit: c
  } = e;
  return {
    dataDefinedOnItem: r,
    positions: void 0,
    settings: {
      stroke: n,
      strokeWidth: i,
      fill: a,
      dataKey: t,
      nameKey: void 0,
      name: Wr(o, t),
      hide: u,
      type: e.tooltipType,
      color: e.stroke,
      unit: c
    }
  };
}
var Bg = (e, t) => "".concat(t, "px ").concat(e - t, "px");
function Sk(e, t) {
  for (var r = e.length % 2 !== 0 ? [...e, 0] : e, n = [], i = 0; i < t; ++i)
    n = [...n, ...r];
  return n;
}
var _k = (e, t, r) => {
  var n = r.reduce((f, d) => f + d);
  if (!n)
    return Bg(t, e);
  for (var i = Math.floor(e / n), a = e % n, o = t - e, u = [], c = 0, s = 0; c < r.length; s += r[c], ++c)
    if (s + r[c] > a) {
      u = [...r.slice(0, c), a - s];
      break;
    }
  var l = u.length % 2 === 0 ? [0, o] : [o];
  return [...Sk(r, i), ...u, ...l].map((f) => "".concat(f, "px")).join(", ");
};
function Tk(e, t) {
  var r;
  if (/* @__PURE__ */ g.isValidElement(e))
    r = /* @__PURE__ */ g.cloneElement(e, t);
  else if (typeof e == "function")
    r = e(t);
  else {
    var n = V("recharts-line-dot", typeof e != "boolean" ? e.className : "");
    r = /* @__PURE__ */ g.createElement(hg, xr({}, t, {
      className: n
    }));
  }
  return r;
}
function jk(e, t) {
  return e == null ? !1 : t ? !0 : e.length === 1;
}
function Ck(e) {
  var {
    clipPathId: t,
    points: r,
    props: n
  } = e, {
    dot: i,
    dataKey: a,
    needClip: o
  } = n;
  if (!jk(r, i))
    return null;
  var {
    id: u
  } = n, c = rs(n, yk), s = Ph(i), l = xt(c), f = fe(i, !0), d = r.map((p, h) => {
    var m = Ye(Ye(Ye({
      key: "dot-".concat(h),
      r: 3
    }, l), f), {}, {
      index: h,
      cx: p.x,
      cy: p.y,
      dataKey: a,
      value: p.value,
      payload: p.payload,
      points: r
    });
    return Tk(i, m);
  }), v = {
    clipPath: o ? "url(#clipPath-".concat(s ? "" : "dots-").concat(t, ")") : void 0
  };
  return /* @__PURE__ */ g.createElement(je, xr({
    className: "recharts-line-dots",
    key: "dots"
  }, v), d);
}
function Dk(e) {
  var {
    showLabels: t,
    children: r,
    points: n
  } = e, i = Mt(() => n?.map((a) => {
    var o = {
      x: a.x,
      y: a.y,
      width: 0,
      height: 0
    };
    return Ye(Ye({}, o), {}, {
      value: a.value,
      payload: a.payload,
      viewBox: o,
      /*
       * Line is not passing parentViewBox to the LabelList so the labels can escape - looks like a bug, should we pass parentViewBox?
       * Or should this just be the root chart viewBox?
       */
      parentViewBox: void 0,
      fill: void 0
    });
  }), [n]);
  return /* @__PURE__ */ g.createElement(dg, {
    value: t ? i : null
  }, r);
}
function nh(e) {
  var {
    clipPathId: t,
    pathRef: r,
    points: n,
    strokeDasharray: i,
    props: a
  } = e, {
    type: o,
    layout: u,
    connectNulls: c,
    needClip: s
  } = a, l = rs(a, gk), f = Ye(Ye({}, fe(l, !0)), {}, {
    fill: "none",
    className: "recharts-line-curve",
    clipPath: s ? "url(#clipPath-".concat(t, ")") : void 0,
    points: n,
    type: o,
    layout: u,
    connectNulls: c,
    strokeDasharray: i ?? a.strokeDasharray
  });
  return /* @__PURE__ */ g.createElement(g.Fragment, null, n?.length > 1 && /* @__PURE__ */ g.createElement(Cc, xr({}, f, {
    pathRef: r
  })), /* @__PURE__ */ g.createElement(Ck, {
    points: n,
    clipPathId: t,
    props: a
  }));
}
function Mk(e) {
  try {
    return e && e.getTotalLength && e.getTotalLength() || 0;
  } catch {
    return 0;
  }
}
function kk(e) {
  var {
    clipPathId: t,
    props: r,
    pathRef: n,
    previousPointsRef: i,
    longestAnimatedLengthRef: a
  } = e, {
    points: o,
    strokeDasharray: u,
    isAnimationActive: c,
    animationBegin: s,
    animationDuration: l,
    animationEasing: f,
    animateNewValues: d,
    width: v,
    height: p,
    onAnimationEnd: h,
    onAnimationStart: m
  } = r, y = i.current, w = Mn(r, "recharts-line-"), [b, P] = Ke(!1), O = !b, x = se(() => {
    typeof h == "function" && h(), P(!1);
  }, [h]), A = se(() => {
    typeof m == "function" && m(), P(!0);
  }, [m]), S = Mk(n.current), C = a.current;
  return /* @__PURE__ */ g.createElement(Dk, {
    points: o,
    showLabels: O
  }, r.children, /* @__PURE__ */ g.createElement(Dn, {
    animationId: w,
    begin: s,
    duration: l,
    isActive: c,
    easing: f,
    onAnimationEnd: x,
    onAnimationStart: A,
    key: w
  }, (D) => {
    var T = he(C, S + C, D), j = Math.min(T, S), N;
    if (c)
      if (u) {
        var $ = "".concat(u).split(/[,\s]+/gim).map((z) => parseFloat(z));
        N = _k(j, S, $);
      } else
        N = Bg(S, j);
    else
      N = u == null ? void 0 : String(u);
    if (y) {
      var B = y.length / o.length, W = D === 1 ? o : o.map((z, ve) => {
        var X = Math.floor(ve * B);
        if (y[X]) {
          var ft = y[X];
          return Ye(Ye({}, z), {}, {
            x: he(ft.x, z.x, D),
            y: he(ft.y, z.y, D)
          });
        }
        return d ? Ye(Ye({}, z), {}, {
          x: he(v * 2, z.x, D),
          y: he(p / 2, z.y, D)
        }) : Ye(Ye({}, z), {}, {
          x: z.x,
          y: z.y
        });
      });
      return i.current = W, /* @__PURE__ */ g.createElement(nh, {
        props: r,
        points: W,
        clipPathId: t,
        pathRef: n,
        strokeDasharray: N
      });
    }
    return D > 0 && S > 0 && (i.current = o, a.current = j), /* @__PURE__ */ g.createElement(nh, {
      props: r,
      points: o,
      clipPathId: t,
      pathRef: n,
      strokeDasharray: N
    });
  }), /* @__PURE__ */ g.createElement(Ll, {
    label: r.label
  }));
}
function Ik(e) {
  var {
    clipPathId: t,
    props: r
  } = e, n = re(null), i = re(0), a = re(null);
  return /* @__PURE__ */ g.createElement(kk, {
    props: r,
    clipPathId: t,
    previousPointsRef: n,
    longestAnimatedLengthRef: i,
    pathRef: a
  });
}
var Nk = (e, t) => ({
  x: e.x,
  y: e.y,
  value: e.value,
  // @ts-expect-error getValueByDataKey does not validate the output type
  errorVal: ne(e.payload, t)
});
class $k extends fb {
  render() {
    var t, {
      hide: r,
      dot: n,
      points: i,
      className: a,
      xAxisId: o,
      yAxisId: u,
      top: c,
      left: s,
      width: l,
      height: f,
      id: d,
      needClip: v
    } = this.props;
    if (r)
      return null;
    var p = V("recharts-line", a), h = d, {
      r: m = 3,
      strokeWidth: y = 2
    } = (t = fe(n, !1)) !== null && t !== void 0 ? t : {
      r: 3,
      strokeWidth: 2
    }, w = Ph(n), b = m * 2 + y;
    return /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement(je, {
      className: p
    }, v && /* @__PURE__ */ g.createElement("defs", null, /* @__PURE__ */ g.createElement(_g, {
      clipPathId: h,
      xAxisId: o,
      yAxisId: u
    }), !w && /* @__PURE__ */ g.createElement("clipPath", {
      id: "clipPath-dots-".concat(h)
    }, /* @__PURE__ */ g.createElement("rect", {
      x: s - b / 2,
      y: c - b / 2,
      width: l + b,
      height: f + b
    }))), /* @__PURE__ */ g.createElement(Sg, {
      xAxisId: o,
      yAxisId: u,
      data: i,
      dataPointFormatter: Nk,
      errorBarOffset: 0
    }, /* @__PURE__ */ g.createElement(Ik, {
      props: this.props,
      clipPathId: h
    }))), /* @__PURE__ */ g.createElement(nD, {
      activeDot: this.props.activeDot,
      points: i,
      mainColor: this.props.stroke,
      itemDataKey: this.props.dataKey
    }));
  }
}
var Kg = {
  activeDot: !0,
  animateNewValues: !0,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease",
  connectNulls: !1,
  dot: !0,
  fill: "#fff",
  hide: !1,
  isAnimationActive: !Zt.isSsr,
  label: !1,
  legendType: "line",
  stroke: "#3182bd",
  strokeWidth: 1,
  xAxisId: 0,
  yAxisId: 0
};
function Rk(e) {
  var t = Ce(e, Kg), {
    activeDot: r,
    animateNewValues: n,
    animationBegin: i,
    animationDuration: a,
    animationEasing: o,
    connectNulls: u,
    dot: c,
    hide: s,
    isAnimationActive: l,
    label: f,
    legendType: d,
    xAxisId: v,
    yAxisId: p,
    id: h
  } = t, m = rs(t, bk), {
    needClip: y
  } = Zl(v, p), w = Gl(), b = da(), P = ze(), O = I((D) => mk(D, v, p, P, h));
  if (b !== "horizontal" && b !== "vertical" || O == null || w == null)
    return null;
  var {
    height: x,
    width: A,
    x: S,
    y: C
  } = w;
  return /* @__PURE__ */ g.createElement($k, xr({}, m, {
    id: h,
    connectNulls: u,
    dot: c,
    activeDot: r,
    animateNewValues: n,
    animationBegin: i,
    animationDuration: a,
    animationEasing: o,
    isAnimationActive: l,
    hide: s,
    label: f,
    legendType: d,
    xAxisId: v,
    yAxisId: p,
    points: O,
    layout: b,
    height: x,
    width: A,
    left: S,
    top: C,
    needClip: y
  }));
}
function Lk(e) {
  var {
    layout: t,
    xAxis: r,
    yAxis: n,
    xAxisTicks: i,
    yAxisTicks: a,
    dataKey: o,
    bandSize: u,
    displayedData: c
  } = e;
  return c.map((s, l) => {
    var f = ne(s, o);
    if (t === "horizontal") {
      var d = Mf({
        axis: r,
        ticks: i,
        bandSize: u,
        entry: s,
        index: l
      }), v = ce(f) ? null : n.scale(f);
      return {
        x: d,
        y: v,
        value: f,
        payload: s
      };
    }
    var p = ce(f) ? null : r.scale(f), h = Mf({
      axis: n,
      ticks: a,
      bandSize: u,
      entry: s,
      index: l
    });
    return p == null || h == null ? null : {
      x: p,
      y: h,
      value: f,
      payload: s
    };
  }).filter(Boolean);
}
function Bk(e) {
  var t = Ce(e, Kg), r = ze();
  return /* @__PURE__ */ g.createElement(Yl, {
    id: t.id,
    type: "line"
  }, (n) => /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement(xg, {
    legendPayload: Ak(t)
  }), /* @__PURE__ */ g.createElement(Vl, {
    fn: Ek,
    args: t
  }), /* @__PURE__ */ g.createElement(Pg, {
    type: "line",
    id: n,
    data: t.data,
    xAxisId: t.xAxisId,
    yAxisId: t.yAxisId,
    zAxisId: 0,
    dataKey: t.dataKey,
    hide: t.hide,
    isPanorama: r
  }), /* @__PURE__ */ g.createElement(Rk, xr({}, t, {
    id: n
  }))));
}
var hi = /* @__PURE__ */ g.memo(Bk);
hi.displayName = "Line";
var Kk = ["dangerouslySetInnerHTML", "ticks"], zk = ["id"], Fk = ["domain"], qk = ["domain"];
function ec() {
  return ec = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, ec.apply(null, arguments);
}
function Gi(e, t) {
  if (e == null) return {};
  var r, n, i = Wk(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function Wk(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function Uk(e) {
  var t = de();
  return ae(() => (t(WC(e)), () => {
    t(UC(e));
  }), [e, t]), null;
}
var Vk = (e) => {
  var {
    xAxisId: t,
    className: r
  } = e, n = I(Ec), i = ze(), a = "xAxis", o = I((m) => Zr(m, a, t, i)), u = I((m) => Ty(m, a, t, i)), c = I((m) => Ay(m, t)), s = I((m) => PS(m, t)), l = I((m) => ty(m, t));
  if (c == null || s == null || l == null)
    return null;
  var {
    dangerouslySetInnerHTML: f,
    ticks: d
  } = e, v = Gi(e, Kk), {
    id: p
  } = l, h = Gi(l, zk);
  return /* @__PURE__ */ g.createElement(ts, ec({}, v, h, {
    scale: o,
    x: s.x,
    y: s.y,
    width: c.width,
    height: c.height,
    className: V("recharts-".concat(a, " ").concat(a), r),
    viewBox: n,
    ticks: u
  }));
}, Yk = {
  allowDataOverflow: We.allowDataOverflow,
  allowDecimals: We.allowDecimals,
  allowDuplicatedCategory: We.allowDuplicatedCategory,
  height: We.height,
  hide: !1,
  mirror: We.mirror,
  orientation: We.orientation,
  padding: We.padding,
  reversed: We.reversed,
  scale: We.scale,
  tickCount: We.tickCount,
  type: We.type,
  xAxisId: 0
}, Hk = (e) => {
  var t, r, n, i, a, o = Ce(e, Yk);
  return /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement(Uk, {
    interval: (t = o.interval) !== null && t !== void 0 ? t : "preserveEnd",
    id: o.xAxisId,
    scale: o.scale,
    type: o.type,
    padding: o.padding,
    allowDataOverflow: o.allowDataOverflow,
    domain: o.domain,
    dataKey: o.dataKey,
    allowDuplicatedCategory: o.allowDuplicatedCategory,
    allowDecimals: o.allowDecimals,
    tickCount: o.tickCount,
    includeHidden: (r = o.includeHidden) !== null && r !== void 0 ? r : !1,
    reversed: o.reversed,
    ticks: o.ticks,
    height: o.height,
    orientation: o.orientation,
    mirror: o.mirror,
    hide: o.hide,
    unit: o.unit,
    name: o.name,
    angle: (n = o.angle) !== null && n !== void 0 ? n : 0,
    minTickGap: (i = o.minTickGap) !== null && i !== void 0 ? i : 5,
    tick: (a = o.tick) !== null && a !== void 0 ? a : !0,
    tickFormatter: o.tickFormatter
  }), /* @__PURE__ */ g.createElement(Vk, o));
}, Gk = (e, t) => {
  var {
    domain: r
  } = e, n = Gi(e, Fk), {
    domain: i
  } = t, a = Gi(t, qk);
  return Fr(n, a) ? Array.isArray(r) && r.length === 2 && Array.isArray(i) && i.length === 2 ? r[0] === i[0] && r[1] === i[1] : Fr({
    domain: r
  }, {
    domain: i
  }) : !1;
}, Tr = /* @__PURE__ */ g.memo(Hk, Gk);
Tr.displayName = "XAxis";
var Xk = ["dangerouslySetInnerHTML", "ticks"], Zk = ["id"], Qk = ["domain"], Jk = ["domain"];
function tc() {
  return tc = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, tc.apply(null, arguments);
}
function Xi(e, t) {
  if (e == null) return {};
  var r, n, i = eI(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function eI(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function tI(e) {
  var t = de();
  return ae(() => (t(VC(e)), () => {
    t(YC(e));
  }), [e, t]), null;
}
var rI = (e) => {
  var {
    yAxisId: t,
    className: r,
    width: n,
    label: i
  } = e, a = re(null), o = re(null), u = I(Ec), c = ze(), s = de(), l = "yAxis", f = I((O) => Zr(O, l, t, c)), d = I((O) => Ey(O, t)), v = I((O) => ES(O, t)), p = I((O) => Ty(O, l, t, c)), h = I((O) => ry(O, t));
  if (db(() => {
    if (!(n !== "auto" || !d || Rl(i) || /* @__PURE__ */ vt(i) || h == null)) {
      var O = a.current;
      if (O) {
        var x = O.getCalculatedWidth();
        Math.round(d.width) !== Math.round(x) && s(HC({
          id: t,
          width: x
        }));
      }
    }
  }, [
    // The dependency on cartesianAxisRef.current is not needed because useLayoutEffect will run after every render.
    // The ref will be populated by then.
    // To re-run this effect when ticks change, we can depend on the ticks array from the store.
    p,
    d,
    s,
    i,
    t,
    n,
    h
  ]), d == null || v == null || h == null)
    return null;
  var {
    dangerouslySetInnerHTML: m,
    ticks: y
  } = e, w = Xi(e, Xk), {
    id: b
  } = h, P = Xi(h, Zk);
  return /* @__PURE__ */ g.createElement(ts, tc({}, w, P, {
    ref: a,
    labelRef: o,
    scale: f,
    x: v.x,
    y: v.y,
    tickTextProps: n === "auto" ? {
      width: void 0
    } : {
      width: n
    },
    width: d.width,
    height: d.height,
    className: V("recharts-".concat(l, " ").concat(l), r),
    viewBox: u,
    ticks: p
  }));
}, nI = {
  allowDataOverflow: Ue.allowDataOverflow,
  allowDecimals: Ue.allowDecimals,
  allowDuplicatedCategory: Ue.allowDuplicatedCategory,
  hide: !1,
  mirror: Ue.mirror,
  orientation: Ue.orientation,
  padding: Ue.padding,
  reversed: Ue.reversed,
  scale: Ue.scale,
  tickCount: Ue.tickCount,
  type: Ue.type,
  width: Ue.width,
  yAxisId: 0
}, iI = (e) => {
  var t, r, n, i, a, o = Ce(e, nI);
  return /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement(tI, {
    interval: (t = o.interval) !== null && t !== void 0 ? t : "preserveEnd",
    id: o.yAxisId,
    scale: o.scale,
    type: o.type,
    domain: o.domain,
    allowDataOverflow: o.allowDataOverflow,
    dataKey: o.dataKey,
    allowDuplicatedCategory: o.allowDuplicatedCategory,
    allowDecimals: o.allowDecimals,
    tickCount: o.tickCount,
    padding: o.padding,
    includeHidden: (r = o.includeHidden) !== null && r !== void 0 ? r : !1,
    reversed: o.reversed,
    ticks: o.ticks,
    width: o.width,
    orientation: o.orientation,
    mirror: o.mirror,
    hide: o.hide,
    unit: o.unit,
    name: o.name,
    angle: (n = o.angle) !== null && n !== void 0 ? n : 0,
    minTickGap: (i = o.minTickGap) !== null && i !== void 0 ? i : 5,
    tick: (a = o.tick) !== null && a !== void 0 ? a : !0,
    tickFormatter: o.tickFormatter
  }), /* @__PURE__ */ g.createElement(rI, o));
}, aI = (e, t) => {
  var {
    domain: r
  } = e, n = Xi(e, Qk), {
    domain: i
  } = t, a = Xi(t, Jk);
  return Fr(n, a) ? Array.isArray(r) && r.length === 2 && Array.isArray(i) && i.length === 2 ? r[0] === i[0] && r[1] === i[1] : Fr({
    domain: r
  }, {
    domain: i
  }) : !1;
}, jr = /* @__PURE__ */ g.memo(iI, aI);
jr.displayName = "YAxis";
var si = { exports: {} }, ou = {};
/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ih;
function oI() {
  if (ih) return ou;
  ih = 1;
  var e = Qi;
  function t(c, s) {
    return c === s && (c !== 0 || 1 / c === 1 / s) || c !== c && s !== s;
  }
  var r = typeof Object.is == "function" ? Object.is : t, n = e.useSyncExternalStore, i = e.useRef, a = e.useEffect, o = e.useMemo, u = e.useDebugValue;
  return ou.useSyncExternalStoreWithSelector = function(c, s, l, f, d) {
    var v = i(null);
    if (v.current === null) {
      var p = { hasValue: !1, value: null };
      v.current = p;
    } else p = v.current;
    v = o(
      function() {
        function m(O) {
          if (!y) {
            if (y = !0, w = O, O = f(O), d !== void 0 && p.hasValue) {
              var x = p.value;
              if (d(x, O))
                return b = x;
            }
            return b = O;
          }
          if (x = b, r(w, O)) return x;
          var A = f(O);
          return d !== void 0 && d(x, A) ? (w = O, x) : (w = O, b = A);
        }
        var y = !1, w, b, P = l === void 0 ? null : l;
        return [
          function() {
            return m(s());
          },
          P === null ? void 0 : function() {
            return m(P());
          }
        ];
      },
      [s, l, f, d]
    );
    var h = n(c, v[0], v[1]);
    return a(
      function() {
        p.hasValue = !0, p.value = h;
      },
      [h]
    ), u(h), h;
  }, ou;
}
var uu = {};
/**
 * @license React
 * use-sync-external-store-with-selector.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ah;
function uI() {
  return ah || (ah = 1, process.env.NODE_ENV !== "production" && (function() {
    function e(c, s) {
      return c === s && (c !== 0 || 1 / c === 1 / s) || c !== c && s !== s;
    }
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    var t = Qi, r = typeof Object.is == "function" ? Object.is : e, n = t.useSyncExternalStore, i = t.useRef, a = t.useEffect, o = t.useMemo, u = t.useDebugValue;
    uu.useSyncExternalStoreWithSelector = function(c, s, l, f, d) {
      var v = i(null);
      if (v.current === null) {
        var p = { hasValue: !1, value: null };
        v.current = p;
      } else p = v.current;
      v = o(
        function() {
          function m(O) {
            if (!y) {
              if (y = !0, w = O, O = f(O), d !== void 0 && p.hasValue) {
                var x = p.value;
                if (d(x, O))
                  return b = x;
              }
              return b = O;
            }
            if (x = b, r(w, O))
              return x;
            var A = f(O);
            return d !== void 0 && d(x, A) ? (w = O, x) : (w = O, b = A);
          }
          var y = !1, w, b, P = l === void 0 ? null : l;
          return [
            function() {
              return m(s());
            },
            P === null ? void 0 : function() {
              return m(P());
            }
          ];
        },
        [s, l, f, d]
      );
      var h = n(c, v[0], v[1]);
      return a(
        function() {
          p.hasValue = !0, p.value = h;
        },
        [h]
      ), u(h), h;
    }, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
  })()), uu;
}
var oh;
function cI() {
  return oh || (oh = 1, process.env.NODE_ENV === "production" ? si.exports = oI() : si.exports = uI()), si.exports;
}
cI();
function lI(e) {
  e();
}
function sI() {
  let e = null, t = null;
  return {
    clear() {
      e = null, t = null;
    },
    notify() {
      lI(() => {
        let r = e;
        for (; r; )
          r.callback(), r = r.next;
      });
    },
    get() {
      const r = [];
      let n = e;
      for (; n; )
        r.push(n), n = n.next;
      return r;
    },
    subscribe(r) {
      let n = !0;
      const i = t = {
        callback: r,
        next: null,
        prev: t
      };
      return i.prev ? i.prev.next = i : e = i, function() {
        !n || e === null || (n = !1, i.next ? i.next.prev = i.prev : t = i.prev, i.prev ? i.prev.next = i.next : e = i.next);
      };
    }
  };
}
var uh = {
  notify() {
  },
  get: () => []
};
function fI(e, t) {
  let r, n = uh, i = 0, a = !1;
  function o(h) {
    l();
    const m = n.subscribe(h);
    let y = !1;
    return () => {
      y || (y = !0, m(), f());
    };
  }
  function u() {
    n.notify();
  }
  function c() {
    p.onStateChange && p.onStateChange();
  }
  function s() {
    return a;
  }
  function l() {
    i++, r || (r = e.subscribe(c), n = sI());
  }
  function f() {
    i--, r && i === 0 && (r(), r = void 0, n.clear(), n = uh);
  }
  function d() {
    a || (a = !0, l());
  }
  function v() {
    a && (a = !1, f());
  }
  const p = {
    addNestedSub: o,
    notifyNestedSubs: u,
    handleChangeWrapper: c,
    isSubscribed: s,
    trySubscribe: d,
    tryUnsubscribe: v,
    getListeners: () => n
  };
  return p;
}
var dI = () => typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u", vI = /* @__PURE__ */ dI(), hI = () => typeof navigator < "u" && navigator.product === "ReactNative", pI = /* @__PURE__ */ hI(), mI = () => vI || pI ? g.useLayoutEffect : g.useEffect, yI = /* @__PURE__ */ mI(), gI = /* @__PURE__ */ Symbol.for("react-redux-context"), bI = typeof globalThis < "u" ? globalThis : (
  /* fall back to a per-module scope (pre-8.1 behaviour) if `globalThis` is not available */
  {}
);
function wI() {
  if (!g.createContext) return {};
  const e = bI[gI] ??= /* @__PURE__ */ new Map();
  let t = e.get(g.createContext);
  return t || (t = g.createContext(
    null
  ), process.env.NODE_ENV !== "production" && (t.displayName = "ReactRedux"), e.set(g.createContext, t)), t;
}
var xI = /* @__PURE__ */ wI();
function OI(e) {
  const { children: t, context: r, serverState: n, store: i } = e, a = g.useMemo(() => {
    const c = fI(i), s = {
      store: i,
      subscription: c,
      getServerState: n ? () => n : void 0
    };
    if (process.env.NODE_ENV === "production")
      return s;
    {
      const { identityFunctionCheck: l = "once", stabilityCheck: f = "once" } = e;
      return /* @__PURE__ */ Object.assign(s, {
        stabilityCheck: f,
        identityFunctionCheck: l
      });
    }
  }, [i, n]), o = g.useMemo(() => i.getState(), [i]);
  yI(() => {
    const { subscription: c } = a;
    return c.onStateChange = c.notifyNestedSubs, c.trySubscribe(), o !== i.getState() && c.notifyNestedSubs(), () => {
      c.tryUnsubscribe(), c.onStateChange = void 0;
    };
  }, [a, o]);
  const u = r || xI;
  return /* @__PURE__ */ g.createElement(u.Provider, { value: a }, t);
}
var PI = OI, AI = (e, t) => t, ns = E([AI, q, Qm, Oe, qy, Lt, C_, we], N_), is = (e) => {
  var t = e.currentTarget.getBoundingClientRect(), r = t.width / e.currentTarget.offsetWidth, n = t.height / e.currentTarget.offsetHeight;
  return {
    /*
     * Here it's important to use:
     * - event.clientX and event.clientY to get the mouse position relative to the viewport, including scroll.
     * - pageX and pageY are not used because they are relative to the whole document, and ignore scroll.
     * - rect.left and rect.top are used to get the position of the chart relative to the viewport.
     * - offsetX and offsetY are not used because they are relative to the offset parent
     *  which may or may not be the same as the clientX and clientY, depending on the position of the chart in the DOM
     *  and surrounding element styles. CSS position: relative, absolute, fixed, will change the offset parent.
     * - scaleX and scaleY are necessary for when the chart element is scaled using CSS `transform: scale(N)`.
     */
    chartX: Math.round((e.clientX - t.left) / r),
    chartY: Math.round((e.clientY - t.top) / n)
  };
}, zg = ut("mouseClick"), Fg = jn();
Fg.startListening({
  actionCreator: zg,
  effect: (e, t) => {
    var r = e.payload, n = ns(t.getState(), is(r));
    n?.activeIndex != null && t.dispatch(LS({
      activeIndex: n.activeIndex,
      activeDataKey: void 0,
      activeCoordinate: n.activeCoordinate
    }));
  }
});
var rc = ut("mouseMove"), qg = jn();
qg.startListening({
  actionCreator: rc,
  effect: (e, t) => {
    var r = e.payload, n = t.getState(), i = _l(n, n.tooltip.settings.shared), a = ns(n, is(r));
    i === "axis" && (a?.activeIndex != null ? t.dispatch($y({
      activeIndex: a.activeIndex,
      activeDataKey: void 0,
      activeCoordinate: a.activeCoordinate
    })) : t.dispatch(Ny()));
  }
});
var ch = {
  accessibilityLayer: !0,
  barCategoryGap: "10%",
  barGap: 4,
  barSize: void 0,
  className: void 0,
  maxBarSize: void 0,
  stackOffset: "none",
  syncId: void 0,
  syncMethod: "index"
}, Wg = Je({
  name: "rootProps",
  initialState: ch,
  reducers: {
    updateOptions: (e, t) => {
      var r;
      e.accessibilityLayer = t.payload.accessibilityLayer, e.barCategoryGap = t.payload.barCategoryGap, e.barGap = (r = t.payload.barGap) !== null && r !== void 0 ? r : ch.barGap, e.barSize = t.payload.barSize, e.maxBarSize = t.payload.maxBarSize, e.stackOffset = t.payload.stackOffset, e.syncId = t.payload.syncId, e.syncMethod = t.payload.syncMethod, e.className = t.payload.className;
    }
  }
}), EI = Wg.reducer, {
  updateOptions: SI
} = Wg.actions, Ug = Je({
  name: "polarOptions",
  initialState: null,
  reducers: {
    updatePolarOptions: (e, t) => t.payload
  }
}), {
  updatePolarOptions: _I
} = Ug.actions, TI = Ug.reducer, Vg = ut("keyDown"), Yg = ut("focus"), as = jn();
as.startListening({
  actionCreator: Vg,
  effect: (e, t) => {
    var r = t.getState(), n = r.rootProps.accessibilityLayer !== !1;
    if (n) {
      var {
        keyboardInteraction: i
      } = r.tooltip, a = e.payload;
      if (!(a !== "ArrowRight" && a !== "ArrowLeft" && a !== "Enter")) {
        var o = Number(Tl(i, Jr(r))), u = Lt(r);
        if (a === "Enter") {
          var c = Fi(r, "axis", "hover", String(i.index));
          t.dispatch(Uu({
            active: !i.active,
            activeIndex: i.index,
            activeDataKey: i.dataKey,
            activeCoordinate: c
          }));
          return;
        }
        var s = jS(r), l = s === "left-to-right" ? 1 : -1, f = a === "ArrowRight" ? 1 : -1, d = o + f * l;
        if (!(u == null || d >= u.length || d < 0)) {
          var v = Fi(r, "axis", "hover", String(d));
          t.dispatch(Uu({
            active: !0,
            activeIndex: d.toString(),
            activeDataKey: void 0,
            activeCoordinate: v
          }));
        }
      }
    }
  }
});
as.startListening({
  actionCreator: Yg,
  effect: (e, t) => {
    var r = t.getState(), n = r.rootProps.accessibilityLayer !== !1;
    if (n) {
      var {
        keyboardInteraction: i
      } = r.tooltip;
      if (!i.active && i.index == null) {
        var a = "0", o = Fi(r, "axis", "hover", String(a));
        t.dispatch(Uu({
          activeDataKey: void 0,
          active: !0,
          activeIndex: a,
          activeCoordinate: o
        }));
      }
    }
  }
});
var it = ut("externalEvent"), Hg = jn();
Hg.startListening({
  actionCreator: it,
  effect: (e, t) => {
    if (e.payload.handler != null) {
      var r = t.getState(), n = {
        activeCoordinate: w_(r),
        activeDataKey: Yy(r),
        activeIndex: Vt(r),
        activeLabel: Vy(r),
        activeTooltipIndex: Vt(r),
        isTooltipActive: x_(r)
      };
      e.payload.handler(n, e.payload.reactEvent);
    }
  }
});
var jI = E([Qr], (e) => e.tooltipItemPayloads), CI = E([jI, Fn, (e, t, r) => t, (e, t, r) => r], (e, t, r, n) => {
  var i = e.find((u) => u.settings.dataKey === n);
  if (i != null) {
    var {
      positions: a
    } = i;
    if (a != null) {
      var o = t(a, r);
      return o;
    }
  }
}), Gg = ut("touchMove"), Xg = jn();
Xg.startListening({
  actionCreator: Gg,
  effect: (e, t) => {
    var r = e.payload, n = t.getState(), i = _l(n, n.tooltip.settings.shared);
    if (i === "axis") {
      var a = ns(n, is({
        clientX: r.touches[0].clientX,
        clientY: r.touches[0].clientY,
        currentTarget: r.currentTarget
      }));
      a?.activeIndex != null && t.dispatch($y({
        activeIndex: a.activeIndex,
        activeDataKey: void 0,
        activeCoordinate: a.activeCoordinate
      }));
    } else if (i === "item") {
      var o, u = r.touches[0], c = document.elementFromPoint(u.clientX, u.clientY);
      if (!c || !c.getAttribute)
        return;
      var s = c.getAttribute(Np), l = (o = c.getAttribute($p)) !== null && o !== void 0 ? o : void 0, f = CI(t.getState(), s, l);
      t.dispatch(Iy({
        activeDataKey: l,
        activeIndex: s,
        activeCoordinate: f
      }));
    }
  }
});
var DI = np({
  brush: pM,
  cartesianAxis: GC,
  chartData: Z_,
  errorBars: hD,
  graphicalItems: hC,
  layout: Cx,
  legend: wO,
  options: V_,
  polarAxis: Dj,
  polarOptions: TI,
  referenceElements: OM,
  rootProps: EI,
  tooltip: BS
}), MI = function(t) {
  return tx({
    reducer: DI,
    // redux-toolkit v1 types are unhappy with the preloadedState type. Remove the `as any` when bumping to v2
    preloadedState: t,
    // @ts-expect-error redux-toolkit v1 types are unhappy with the middleware array. Remove this comment when bumping to v2
    middleware: (r) => r({
      serializableCheck: !1
    }).concat([Fg.middleware, qg.middleware, as.middleware, Hg.middleware, Xg.middleware]),
    devTools: Zt.devToolsEnabled
  });
};
function Zg(e) {
  var {
    preloadedState: t,
    children: r,
    reduxStoreName: n
  } = e, i = ze(), a = re(null);
  if (i)
    return r;
  a.current == null && (a.current = MI(t));
  var o = bc;
  return /* @__PURE__ */ g.createElement(PI, {
    context: o,
    store: a.current
  }, r);
}
function Qg(e) {
  var {
    layout: t,
    width: r,
    height: n,
    margin: i
  } = e, a = de(), o = ze();
  return ae(() => {
    o || (a(_x(t)), a(Tx({
      width: r,
      height: n
    })), a(Sx(i)));
  }, [a, o, t, r, n, i]), null;
}
function Jg(e) {
  var t = de();
  return ae(() => {
    t(SI(e));
  }, [t, e]), null;
}
var kI = ["children"];
function II(e, t) {
  if (e == null) return {};
  var r, n, i = NI(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function NI(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function Zi() {
  return Zi = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Zi.apply(null, arguments);
}
var $I = {
  width: "100%",
  height: "100%"
}, RI = /* @__PURE__ */ Qe((e, t) => {
  var r = _c(), n = Tc(), i = zp();
  if (!$r(r) || !$r(n))
    return null;
  var {
    children: a,
    otherAttributes: o,
    title: u,
    desc: c
  } = e, s, l;
  return typeof o.tabIndex == "number" ? s = o.tabIndex : s = i ? 0 : void 0, typeof o.role == "string" ? l = o.role : l = i ? "application" : void 0, /* @__PURE__ */ g.createElement(sc, Zi({}, o, {
    title: u,
    desc: c,
    role: l,
    tabIndex: s,
    width: r,
    height: n,
    style: $I,
    ref: t
  }), a);
}), LI = (e) => {
  var {
    children: t
  } = e, r = I(fa);
  if (!r)
    return null;
  var {
    width: n,
    height: i,
    y: a,
    x: o
  } = r;
  return /* @__PURE__ */ g.createElement(sc, {
    width: n,
    height: i,
    x: o,
    y: a
  }, t);
}, lh = /* @__PURE__ */ Qe((e, t) => {
  var {
    children: r
  } = e, n = II(e, kI), i = ze();
  return i ? /* @__PURE__ */ g.createElement(LI, null, r) : /* @__PURE__ */ g.createElement(RI, Zi({
    ref: t
  }, n), r);
});
function BI() {
  var e = de(), [t, r] = Ke(null), n = I(aO);
  return ae(() => {
    if (t != null) {
      var i = t.getBoundingClientRect(), a = i.width / t.offsetWidth;
      Ze(a) && a !== n && e(jx(a));
    }
  }, [t, e, n]), r;
}
function sh(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function KI(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? sh(Object(r), !0).forEach(function(n) {
      zI(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : sh(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function zI(e, t, r) {
  return (t = FI(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function FI(e) {
  var t = qI(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function qI(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var WI = /* @__PURE__ */ Qe((e, t) => {
  var {
    children: r,
    className: n,
    height: i,
    onClick: a,
    onContextMenu: o,
    onDoubleClick: u,
    onMouseDown: c,
    onMouseEnter: s,
    onMouseLeave: l,
    onMouseMove: f,
    onMouseUp: d,
    onTouchEnd: v,
    onTouchMove: p,
    onTouchStart: h,
    style: m,
    width: y
  } = e, w = de(), [b, P] = Ke(null), [O, x] = Ke(null);
  oT();
  var A = BI(), S = se((K) => {
    A(K), typeof t == "function" && t(K), P(K), x(K);
  }, [A, t, P, x]), C = se((K) => {
    w(zg(K)), w(it({
      handler: a,
      reactEvent: K
    }));
  }, [w, a]), D = se((K) => {
    w(rc(K)), w(it({
      handler: s,
      reactEvent: K
    }));
  }, [w, s]), T = se((K) => {
    w(Ny()), w(it({
      handler: l,
      reactEvent: K
    }));
  }, [w, l]), j = se((K) => {
    w(rc(K)), w(it({
      handler: f,
      reactEvent: K
    }));
  }, [w, f]), N = se(() => {
    w(Yg());
  }, [w]), $ = se((K) => {
    w(Vg(K.key));
  }, [w]), B = se((K) => {
    w(it({
      handler: o,
      reactEvent: K
    }));
  }, [w, o]), W = se((K) => {
    w(it({
      handler: u,
      reactEvent: K
    }));
  }, [w, u]), z = se((K) => {
    w(it({
      handler: c,
      reactEvent: K
    }));
  }, [w, c]), ve = se((K) => {
    w(it({
      handler: d,
      reactEvent: K
    }));
  }, [w, d]), X = se((K) => {
    w(it({
      handler: h,
      reactEvent: K
    }));
  }, [w, h]), ft = se((K) => {
    w(Gg(K)), w(it({
      handler: p,
      reactEvent: K
    }));
  }, [w, p]), Er = se((K) => {
    w(it({
      handler: v,
      reactEvent: K
    }));
  }, [w, v]);
  return /* @__PURE__ */ g.createElement(Jy.Provider, {
    value: b
  }, /* @__PURE__ */ g.createElement(Ah.Provider, {
    value: O
  }, /* @__PURE__ */ g.createElement("div", {
    className: V("recharts-wrapper", n),
    style: KI({
      position: "relative",
      cursor: "default",
      width: y,
      height: i
    }, m),
    onClick: C,
    onContextMenu: B,
    onDoubleClick: W,
    onFocus: N,
    onKeyDown: $,
    onMouseDown: z,
    onMouseEnter: D,
    onMouseLeave: T,
    onMouseMove: j,
    onMouseUp: ve,
    onTouchEnd: Er,
    onTouchMove: ft,
    onTouchStart: X,
    ref: S
  }, r)));
}), UI = ["children", "className", "width", "height", "style", "compact", "title", "desc"];
function VI(e, t) {
  if (e == null) return {};
  var r, n, i = YI(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function YI(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var eb = /* @__PURE__ */ Qe((e, t) => {
  var {
    children: r,
    className: n,
    width: i,
    height: a,
    style: o,
    compact: u,
    title: c,
    desc: s
  } = e, l = VI(e, UI), f = xt(l);
  return u ? /* @__PURE__ */ g.createElement(lh, {
    otherAttributes: f,
    title: c,
    desc: s
  }, r) : /* @__PURE__ */ g.createElement(WI, {
    className: n,
    style: o,
    width: i,
    height: a,
    onClick: e.onClick,
    onMouseLeave: e.onMouseLeave,
    onMouseEnter: e.onMouseEnter,
    onMouseMove: e.onMouseMove,
    onMouseDown: e.onMouseDown,
    onMouseUp: e.onMouseUp,
    onContextMenu: e.onContextMenu,
    onDoubleClick: e.onDoubleClick,
    onTouchStart: e.onTouchStart,
    onTouchMove: e.onTouchMove,
    onTouchEnd: e.onTouchEnd
  }, /* @__PURE__ */ g.createElement(lh, {
    otherAttributes: f,
    title: c,
    desc: s,
    ref: t
  }, /* @__PURE__ */ g.createElement(AM, null, r)));
}), HI = ["width", "height"];
function nc() {
  return nc = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, nc.apply(null, arguments);
}
function GI(e, t) {
  if (e == null) return {};
  var r, n, i = XI(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function XI(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var ZI = {
  top: 5,
  right: 5,
  bottom: 5,
  left: 5
}, QI = {
  accessibilityLayer: !0,
  layout: "horizontal",
  stackOffset: "none",
  barCategoryGap: "10%",
  barGap: 4,
  margin: ZI,
  reverseStackOrder: !1,
  syncMethod: "index"
}, tb = /* @__PURE__ */ Qe(function(t, r) {
  var n, i = Ce(t.categoricalChartProps, QI), {
    width: a,
    height: o
  } = i, u = GI(i, HI);
  if (!$r(a) || !$r(o))
    return null;
  var {
    chartName: c,
    defaultTooltipEventType: s,
    validateTooltipEventTypes: l,
    tooltipPayloadSearcher: f,
    categoricalChartProps: d
  } = t, v = {
    chartName: c,
    defaultTooltipEventType: s,
    validateTooltipEventTypes: l,
    tooltipPayloadSearcher: f,
    eventEmitter: void 0
  };
  return /* @__PURE__ */ g.createElement(Zg, {
    preloadedState: {
      options: v
    },
    reduxStoreName: (n = d.id) !== null && n !== void 0 ? n : c
  }, /* @__PURE__ */ g.createElement(Cg, {
    chartData: d.data
  }), /* @__PURE__ */ g.createElement(Qg, {
    width: a,
    height: o,
    layout: i.layout,
    margin: i.margin
  }), /* @__PURE__ */ g.createElement(Jg, {
    accessibilityLayer: i.accessibilityLayer,
    barCategoryGap: i.barCategoryGap,
    maxBarSize: i.maxBarSize,
    stackOffset: i.stackOffset,
    barGap: i.barGap,
    barSize: i.barSize,
    syncId: i.syncId,
    syncMethod: i.syncMethod,
    className: i.className
  }), /* @__PURE__ */ g.createElement(eb, nc({}, u, {
    width: a,
    height: o,
    ref: r
  })));
}), JI = ["axis"], cu = /* @__PURE__ */ Qe((e, t) => /* @__PURE__ */ g.createElement(tb, {
  chartName: "LineChart",
  defaultTooltipEventType: "axis",
  validateTooltipEventTypes: JI,
  tooltipPayloadSearcher: $l,
  categoricalChartProps: e,
  ref: t
})), eN = ["axis", "item"], fh = /* @__PURE__ */ Qe((e, t) => /* @__PURE__ */ g.createElement(tb, {
  chartName: "BarChart",
  defaultTooltipEventType: "axis",
  validateTooltipEventTypes: eN,
  tooltipPayloadSearcher: $l,
  categoricalChartProps: e,
  ref: t
}));
function tN(e) {
  var t = de();
  return ae(() => {
    t(_I(e));
  }, [t, e]), null;
}
var rN = ["width", "height", "layout"];
function ic() {
  return ic = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, ic.apply(null, arguments);
}
function nN(e, t) {
  if (e == null) return {};
  var r, n, i = iN(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function iN(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var aN = {
  top: 5,
  right: 5,
  bottom: 5,
  left: 5
}, oN = {
  accessibilityLayer: !0,
  stackOffset: "none",
  barCategoryGap: "10%",
  barGap: 4,
  margin: aN,
  reverseStackOrder: !1,
  syncMethod: "index",
  layout: "radial"
}, uN = /* @__PURE__ */ Qe(function(t, r) {
  var n, i = Ce(t.categoricalChartProps, oN), {
    width: a,
    height: o,
    layout: u
  } = i, c = nN(i, rN);
  if (!$r(a) || !$r(o))
    return null;
  var {
    chartName: s,
    defaultTooltipEventType: l,
    validateTooltipEventTypes: f,
    tooltipPayloadSearcher: d
  } = t, v = {
    chartName: s,
    defaultTooltipEventType: l,
    validateTooltipEventTypes: f,
    tooltipPayloadSearcher: d,
    eventEmitter: void 0
  };
  return /* @__PURE__ */ g.createElement(Zg, {
    preloadedState: {
      options: v
    },
    reduxStoreName: (n = i.id) !== null && n !== void 0 ? n : s
  }, /* @__PURE__ */ g.createElement(Cg, {
    chartData: i.data
  }), /* @__PURE__ */ g.createElement(Qg, {
    width: a,
    height: o,
    layout: u,
    margin: i.margin
  }), /* @__PURE__ */ g.createElement(Jg, {
    accessibilityLayer: i.accessibilityLayer,
    barCategoryGap: i.barCategoryGap,
    maxBarSize: i.maxBarSize,
    stackOffset: i.stackOffset,
    barGap: i.barGap,
    barSize: i.barSize,
    syncId: i.syncId,
    syncMethod: i.syncMethod,
    className: i.className
  }), /* @__PURE__ */ g.createElement(tN, {
    cx: i.cx,
    cy: i.cy,
    startAngle: i.startAngle,
    endAngle: i.endAngle,
    innerRadius: i.innerRadius,
    outerRadius: i.outerRadius
  }), /* @__PURE__ */ g.createElement(eb, ic({
    width: a,
    height: o
  }, c, {
    ref: r
  })));
}), cN = ["item"], lN = {
  layout: "centric",
  startAngle: 0,
  endAngle: 360,
  cx: "50%",
  cy: "50%",
  innerRadius: 0,
  outerRadius: "80%"
}, dh = /* @__PURE__ */ Qe((e, t) => {
  var r = Ce(e, lN);
  return /* @__PURE__ */ g.createElement(uN, {
    chartName: "PieChart",
    defaultTooltipEventType: "item",
    validateTooltipEventTypes: cN,
    tooltipPayloadSearcher: $l,
    categoricalChartProps: r,
    ref: t
  });
});
const fi = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8", "#82CA9D"], kN = ({
  title: e,
  description: t,
  chartType: r = "bar",
  data: n,
  options: i,
  className: a,
  sparkline: o,
  frameless: u = !1,
  ...c
}) => {
  const s = () => {
    if (!n || !n.labels || !n.datasets || n.datasets.length === 0)
      return [];
    const f = n.labels, d = n.datasets[0];
    return r === "pie" || r === "doughnut" ? f.map((v, p) => ({ name: v, value: d.data[p] || 0 })) : f.map((v, p) => ({ name: v, value: d.data[p] || 0 }));
  }, l = () => {
    const f = s();
    if (f.length === 0)
      return /* @__PURE__ */ L.jsx("div", { className: "flex items-center justify-center h-64 text-gray-500", children: /* @__PURE__ */ L.jsx("p", { children: "No data available" }) });
    const d = o ? 60 : 300, v = {
      line: /* @__PURE__ */ L.jsxs(cu, { data: f, children: [
        !o && /* @__PURE__ */ L.jsx(_r, { strokeDasharray: "3 3" }),
        !o && /* @__PURE__ */ L.jsx(Tr, { dataKey: "name" }),
        !o && /* @__PURE__ */ L.jsx(jr, {}),
        !o && /* @__PURE__ */ L.jsx(nr, {}),
        !o && /* @__PURE__ */ L.jsx(pt, {}),
        /* @__PURE__ */ L.jsx(hi, { type: "monotone", dataKey: "value", stroke: "#8884d8", strokeWidth: 2, dot: !1 })
      ] }),
      pie: /* @__PURE__ */ L.jsxs(dh, { children: [
        /* @__PURE__ */ L.jsx(Xu, { data: f, cx: "50%", cy: "50%", labelLine: !1, label: o ? !1 : (p) => `${p.name} ${((p.percent || 0) * 100).toFixed(0)}%`, outerRadius: o ? 25 : 80, fill: "#8884d8", dataKey: "value", children: f.map((p, h) => /* @__PURE__ */ L.jsx(zr, { fill: fi[h % fi.length] }, `cell-${h}`)) }),
        !o && /* @__PURE__ */ L.jsx(nr, {}),
        !o && /* @__PURE__ */ L.jsx(pt, {})
      ] }),
      bar: /* @__PURE__ */ L.jsxs(fh, { data: f, children: [
        !o && /* @__PURE__ */ L.jsx(_r, { strokeDasharray: "3 3" }),
        !o && /* @__PURE__ */ L.jsx(Tr, { dataKey: "name" }),
        !o && /* @__PURE__ */ L.jsx(jr, {}),
        !o && /* @__PURE__ */ L.jsx(nr, {}),
        !o && /* @__PURE__ */ L.jsx(pt, {}),
        /* @__PURE__ */ L.jsx(Qu, { dataKey: "value", fill: "#8884d8" })
      ] }),
      area: /* @__PURE__ */ L.jsxs(cu, { data: f, children: [
        !o && /* @__PURE__ */ L.jsx(_r, { strokeDasharray: "3 3" }),
        !o && /* @__PURE__ */ L.jsx(Tr, { dataKey: "name" }),
        !o && /* @__PURE__ */ L.jsx(jr, {}),
        !o && /* @__PURE__ */ L.jsx(nr, {}),
        !o && /* @__PURE__ */ L.jsx(pt, {}),
        /* @__PURE__ */ L.jsx(hi, { type: "monotone", dataKey: "value", stroke: "#8884d8", strokeWidth: 2, dot: !1 })
      ] }),
      doughnut: /* @__PURE__ */ L.jsxs(dh, { children: [
        /* @__PURE__ */ L.jsx(Xu, { data: f, cx: "50%", cy: "50%", labelLine: !1, label: o ? !1 : (p) => `${p.name} ${((p.percent || 0) * 100).toFixed(0)}%`, outerRadius: o ? 25 : 80, innerRadius: o ? 15 : 40, fill: "#8884d8", dataKey: "value", children: f.map((p, h) => /* @__PURE__ */ L.jsx(zr, { fill: fi[h % fi.length] }, `cell-${h}`)) }),
        !o && /* @__PURE__ */ L.jsx(nr, {}),
        !o && /* @__PURE__ */ L.jsx(pt, {})
      ] }),
      radar: /* @__PURE__ */ L.jsxs(fh, { data: f, children: [
        !o && /* @__PURE__ */ L.jsx(_r, { strokeDasharray: "3 3" }),
        !o && /* @__PURE__ */ L.jsx(Tr, { dataKey: "name" }),
        !o && /* @__PURE__ */ L.jsx(jr, {}),
        !o && /* @__PURE__ */ L.jsx(nr, {}),
        !o && /* @__PURE__ */ L.jsx(pt, {}),
        /* @__PURE__ */ L.jsx(Qu, { dataKey: "value", fill: "#8884d8" })
      ] }),
      scatter: /* @__PURE__ */ L.jsxs(cu, { data: f, children: [
        !o && /* @__PURE__ */ L.jsx(_r, { strokeDasharray: "3 3" }),
        !o && /* @__PURE__ */ L.jsx(Tr, { dataKey: "name" }),
        !o && /* @__PURE__ */ L.jsx(jr, {}),
        !o && /* @__PURE__ */ L.jsx(nr, {}),
        !o && /* @__PURE__ */ L.jsx(pt, {}),
        /* @__PURE__ */ L.jsx(hi, { type: "monotone", dataKey: "value", stroke: "#8884d8", strokeWidth: 2, dot: !0 })
      ] })
    };
    return /* @__PURE__ */ L.jsx(AT, { width: "100%", height: d, children: v[r] || v.bar });
  };
  return u || o ? l() : /* @__PURE__ */ L.jsxs(ab, { className: a, ...c, children: [
    (e || t) && /* @__PURE__ */ L.jsxs(ob, { children: [
      e && /* @__PURE__ */ L.jsx(ub, { children: e }),
      t && /* @__PURE__ */ L.jsx(cb, { children: t })
    ] }),
    /* @__PURE__ */ L.jsx(lb, { children: l() })
  ] });
};
export {
  kN as ChartRenderer
};
