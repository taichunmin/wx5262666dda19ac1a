var _regeneratorRuntime2 = require("../../../../@babel/runtime/helpers/regeneratorRuntime");
var _objectSpread2 = require("../../../../@babel/runtime/helpers/objectSpread2");
var _slicedToArray2 = require("../../../../@babel/runtime/helpers/slicedToArray");
var _asyncToGenerator2 = require("../../../../@babel/runtime/helpers/asyncToGenerator");
var e = require("../../../../common/vendor.js"),
  t = require("../common/util.js"),
  a = require("../composables/useTouch.js"),
  n = require("./types.js"),
  i = require("../composables/useChildren.js"),
  o = require("../composables/useTranslate.js");
if (!Array) {
  e.resolveComponent("wd-badge")();
}
Math || (function() {
  return "../wd-badge/wd-badge.js";
} + s + d + l)();
var s = function s() {
    return "../wd-icon/wd-icon.js";
  },
  d = function d() {
    return "../wd-sticky/wd-sticky.js";
  },
  l = function l() {
    return "../wd-sticky-box/wd-sticky-box.js";
  },
  r = e.defineComponent({
    name: "wd-tabs",
    options: {
      addGlobalClass: !0,
      virtualHost: !0,
      styleIsolation: "shared"
    },
    props: n.tabsProps,
    emits: ["change", "disabled", "click", "update:modelValue"],
    setup: function setup(s, _ref) {
      var d = _ref.expose,
        l = _ref.emit;
      var r = ".wd-tabs__nav-item",
        c = s,
        u = l,
        _o$useTranslate = o.useTranslate("tabs"),
        m = _o$useTranslate.translate,
        b = e.reactive({
          activeIndex: 0,
          lineStyle: "display:none;",
          useInnerLine: !1,
          inited: !1,
          animating: !1,
          mapShow: !1,
          scrollLeft: 0
        }),
        _i$useChildren = i.useChildren(n.TABS_KEY),
        p = _i$useChildren.children,
        w = _i$useChildren.linkChildren;
      w({
        state: b,
        props: c
      });
      var _e$getCurrentInstance = e.getCurrentInstance(),
        h = _e$getCurrentInstance.proxy,
        v = a.useTouch(),
        f = e.computed(function() {
          return "always" === c.slidable || p.length > c.slidableNum;
        }),
        g = e.computed(function() {
          return c.animated ? t.objToStyle({
            left: -100 * b.activeIndex + "%",
            "transition-duration": c.duration + "ms",
            "-webkit-transition-duration": c.duration + "ms"
          }) : "";
        }),
        $ = function $(e, a) {
          return t.isDef(e.name) ? e.name : a;
        },
        x = function x() {
          var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
          var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
          var a = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !0;
          0 !== p.length && (e = k(e), p[e].disabled || (b.activeIndex = e, a && (_(!1 === t), N()), function() {
            if (!b.inited) return;
            var e = $(p[b.activeIndex], b.activeIndex);
            e !== c.modelValue && (u("change", {
              index: b.activeIndex,
              name: e
            }), u("update:modelValue", e));
          }()));
        },
        I = t.debounce(x, 100, {
          leading: !0
        });

      function y() {
        b.mapShow ? (b.animating = !1, setTimeout(function() {
          b.mapShow = !1;
        }, 300)) : (b.mapShow = !0, setTimeout(function() {
          b.animating = !0;
        }, 100));
      }

      function _() {
        return _2.apply(this, arguments);
      }

      function _2() {
        _2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee() {
          var e,
            a,
            n,
            i,
            _o,
            _e,
            _a,
            _s,
            _d,
            _l,
            _args = arguments;
          return _regeneratorRuntime2().wrap(function _callee$(_context) {
            while (1) switch (_context.prev = _context.next) {
              case 0:
                e = _args.length > 0 && _args[0] !== undefined ? _args[0] : !0;
                if (b.inited) {
                  _context.next = 3;
                  break;
                }
                return _context.abrupt("return");
              case 3:
                a = c.autoLineWidth, n = c.lineWidth, i = c.lineHeight;
                _context.prev = 4;
                _o = {};
                if (!t.isDef(n)) {
                  _context.next = 10;
                  break;
                }
                _o.width = t.addUnit(n);
                _context.next = 16;
                break;
              case 10:
                if (!a) {
                  _context.next = 16;
                  break;
                }
                _context.next = 13;
                return t.getRect(".wd-tabs__nav-item-text", !0, h);
              case 13:
                _e = _context.sent;
                _a = Number(_e[b.activeIndex].width);
                _o.width = t.addUnit(_a);
              case 16:
                t.isDef(i) && (_o.height = t.addUnit(i), _o.borderRadius = "calc(".concat(t.addUnit(i), " / 2)"));
                _context.next = 19;
                return t.getRect(r, !0, h);
              case 19:
                _s = _context.sent;
                _d = _s[b.activeIndex];
                _l = _s.slice(0, b.activeIndex).reduce(function(e, t) {
                  return e + Number(t.width);
                }, 0) + Number(_d.width) / 2;
                _l && (_o.transform = "translateX(".concat(_l, "px) translateX(-50%)"), e && (_o.transition = "width 0.3s cubic-bezier(0.4, 0, 0.2, 1), transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);"), b.useInnerLine = !1, b.lineStyle = t.objToStyle(_o));
                _context.next = 28;
                break;
              case 25:
                _context.prev = 25;
                _context.t0 = _context["catch"](4);
                console.error("[wot ui] error(wd-tabs): update line style failed", _context.t0);
              case 28:
              case "end":
                return _context.stop();
            }
          }, _callee, null, [
            [4, 25]
          ]);
        }));
        return _2.apply(this, arguments);
      }

      function N() {
        b.inited && Promise.all([t.getRect(r, !0, h), t.getRect(".wd-tabs__nav-container", !1, h)]).then(function(_ref2) {
          var _ref3 = _slicedToArray2(_ref2, 2),
            e = _ref3[0],
            t = _ref3[1];
          var a = e[b.activeIndex],
            n = e.slice(0, b.activeIndex).reduce(function(e, t) {
              return e + t.width;
            }, 0) - (t.width - Number(a.width)) / 2;
          n === b.scrollLeft ? b.scrollLeft = n + Math.random() / 1e4 : b.scrollLeft = n;
        });
      }

      function S(e) {
        if (void 0 === e) return;
        var t = p[e].disabled,
          a = $(p[e], e);
        t ? u("disabled", {
          index: e,
          name: a
        }) : (b.mapShow && y(), I(e), u("click", {
          index: e,
          name: a
        }));
      }

      function C(e) {
        c.swipeable && v.touchStart(e);
      }

      function L(e) {
        c.swipeable && v.touchMove(e);
      }

      function j() {
        if (!c.swipeable) return;
        var e = v.direction,
          t = v.deltaX,
          a = v.offsetX;
        "horizontal" === e.value && a.value >= 50 && (t.value > 0 && 0 !== b.activeIndex ? I(b.activeIndex - 1) : t.value < 0 && b.activeIndex !== p.length - 1 && I(b.activeIndex + 1));
      }

      function k(e) {
        if (t.isNumber(e) && e >= p.length && (console.error("[wot ui] warning(wd-tabs): the type of tabs' value is Number shouldn't be less than its children"), e = 0), t.isString(e)) {
          var _t = p.findIndex(function(t) {
            return t.name === e;
          });
          e = -1 === _t ? 0 : _t;
        }
        return e;
      }
      return e.watch(function() {
          return c.modelValue;
        }, function(e) {
          t.isNumber(e) || t.isString(e) || console.error("[wot ui] error(wd-tabs): the type of value should be number or string"), "" !== e && t.isDef(e) || console.error("[wot ui] error(wd-tabs): tabs's value cannot be '' null or undefined"), "number" == typeof e && e < 0 && console.error("[wot ui] error(wd-tabs): tabs's value cannot be less than zero");
        }, {
          immediate: !0,
          deep: !0
        }), e.watch(function() {
          return c.modelValue;
        }, function(e) {
          var t = k(e);
          I(e, !1, t !== b.activeIndex);
        }, {
          immediate: !1,
          deep: !0
        }), e.watch(function() {
          return p.length;
        }, function() {
          b.inited && e.nextTick$1(function() {
            I(c.modelValue);
          });
        }), e.watch(function() {
          return c.slidableNum;
        }, function(e) {
          t.checkNumRange(e, "slidableNum");
        }), e.watch(function() {
          return c.mapNum;
        }, function(e) {
          t.checkNumRange(e, "mapNum");
        }), e.onMounted(function() {
          b.inited = !0, e.nextTick$1(function() {
            x(c.modelValue, !0), b.useInnerLine = !0;
          });
        }), d({
          setActive: I,
          scrollIntoView: N,
          updateLineStyle: _
        }),
        function(t, a) {
          return e.e({
            a: t.sticky
          }, t.sticky ? e.e({
            b: e.f(e.unref(p), function(a, n, i) {
              return e.e({
                a: a.badgeProps
              }, a.badgeProps ? {
                b: e.t$1(a.title),
                c: "95fcb0b7-2-" + i + ",95fcb0b7-1",
                d: e.p(_objectSpread2({}, a.badgeProps))
              } : {
                e: e.t$1(a.title)
              }, {
                f: b.activeIndex === n && b.useInnerLine
              }, (b.activeIndex === n && b.useInnerLine, {}), {
                g: e.o(function(e) {
                  return S(n);
                }, n),
                h: n,
                i: e.n$1("wd-tabs__nav-item  ".concat(b.activeIndex === n ? "is-active" : "", " ").concat(a.disabled ? "is-disabled" : "")),
                j: e.s(b.activeIndex === n ? t.color ? "color:" + t.color : "" : t.inactiveColor ? "color:" + t.inactiveColor : "")
              });
            }),
            c: e.s(b.lineStyle),
            d: f.value,
            e: b.scrollLeft,
            f: t.mapNum < e.unref(p).length && 0 !== t.mapNum
          }, t.mapNum < e.unref(p).length && 0 !== t.mapNum ? {
            g: e.p({
              name: "arrow-down"
            }),
            h: e.n$1("wd-tabs__map-arrow  " + (b.animating ? "is-open" : "")),
            i: e.n$1("wd-tabs__map-btn  " + (b.animating ? "is-open" : "")),
            j: e.o(y),
            k: e.t$1(t.mapTitle || e.unref(m)("all")),
            l: e.s("".concat(b.mapShow ? "" : "display:none;", "  ").concat(b.animating ? "opacity:1;" : "")),
            m: e.f(e.unref(p), function(a, n, i) {
              return {
                a: e.t$1(a.title),
                b: e.n$1("wd-tabs__map-nav-btn ".concat(b.activeIndex === n ? "is-active" : "", "  ").concat(a.disabled ? "is-disabled" : "")),
                c: e.s(b.activeIndex === n ? t.color ? "color:" + t.color + ";border-color:" + t.color : "" : t.inactiveColor ? "color:" + t.inactiveColor : ""),
                d: n,
                e: e.o(function(e) {
                  return S(n);
                }, n)
              };
            }),
            n: e.n$1("wd-tabs__map-body  " + (b.animating ? "is-open" : "")),
            o: e.s(b.mapShow ? "" : "display:none")
          } : {}, {
            p: e.p({
              "offset-top": t.offsetTop
            }),
            q: e.n$1(t.animated ? "is-animated" : ""),
            r: e.s(g.value),
            s: e.o(C),
            t: e.o(L),
            v: e.o(j),
            w: e.o(j),
            x: e.s("".concat(b.mapShow ? "" : "display:none;", " ").concat(b.animating ? "opacity:1;" : "")),
            y: e.o(y),
            z: e.n$1("wd-tabs ".concat(t.customClass, " ").concat(f.value ? "is-slide" : "", " ").concat(t.mapNum < e.unref(p).length && 0 !== t.mapNum ? "is-map" : "")),
            A: e.s(t.customStyle)
          }) : e.e({
            B: e.f(e.unref(p), function(a, n, i) {
              return e.e({
                a: a.badgeProps
              }, a.badgeProps ? {
                b: e.t$1(a.title),
                c: "95fcb0b7-4-" + i,
                d: e.p(_objectSpread2({
                  "custom-class": "wd-tabs__nav-item-badge"
                }, a.badgeProps))
              } : {
                e: e.t$1(a.title)
              }, {
                f: b.activeIndex === n && b.useInnerLine
              }, (b.activeIndex === n && b.useInnerLine, {}), {
                g: e.o(function(e) {
                  return S(n);
                }, n),
                h: n,
                i: e.n$1("wd-tabs__nav-item ".concat(b.activeIndex === n ? "is-active" : "", " ").concat(a.disabled ? "is-disabled" : "")),
                j: e.s(b.activeIndex === n ? t.color ? "color:" + t.color : "" : t.inactiveColor ? "color:" + t.inactiveColor : "")
              });
            }),
            C: e.s(b.lineStyle),
            D: f.value,
            E: b.scrollLeft,
            F: t.mapNum < e.unref(p).length && 0 !== t.mapNum
          }, t.mapNum < e.unref(p).length && 0 !== t.mapNum ? {
            G: e.p({
              name: "arrow-down"
            }),
            H: e.n$1("wd-tabs__map-arrow " + (b.animating ? "is-open" : "")),
            I: e.o(y),
            J: e.t$1(t.mapTitle || e.unref(m)("all")),
            K: e.s("".concat(b.mapShow ? "" : "display:none;", "  ").concat(b.animating ? "opacity:1;" : "")),
            L: e.f(e.unref(p), function(t, a, n) {
              return {
                a: e.t$1(t.title),
                b: e.n$1("wd-tabs__map-nav-btn ".concat(b.activeIndex === a ? "is-active" : "", "  ").concat(t.disabled ? "is-disabled" : "")),
                c: a,
                d: e.o(function(e) {
                  return S(a);
                }, a)
              };
            }),
            M: e.n$1("wd-tabs__map-body " + (b.animating ? "is-open" : "")),
            N: e.s(b.mapShow ? "" : "display:none")
          } : {}, {
            O: e.n$1(t.animated ? "is-animated" : ""),
            P: e.s(g.value),
            Q: e.o(C),
            R: e.o(L),
            S: e.o(j),
            T: e.o(j),
            U: e.s("".concat(b.mapShow ? "" : "display:none;", "  ").concat(b.animating ? "opacity:1" : "")),
            V: e.o(y),
            W: e.n$1("wd-tabs ".concat(t.customClass, " ").concat(f.value ? "is-slide" : "", " ").concat(t.mapNum < e.unref(p).length && 0 !== t.mapNum ? "is-map" : ""))
          }));
        };
    }
  }),
  c = e._export_sfc(r, [
    ["__scopeId", "data-v-95fcb0b7"]
  ]);
wx.createComponent(c);