var _regeneratorRuntime2 = require("../../../../@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("../../../../@babel/runtime/helpers/asyncToGenerator");
var e = require("../../../../common/vendor.js"),
  t = require("../common/util.js"),
  a = require("../composables/useQueue.js"),
  o = require("../common/clickoutside.js"),
  i = require("./types.js"),
  n = require("../composables/useRaf.js");
Math || (c + s + u)();
var s = function s() {
    return "../wd-button/wd-button.js";
  },
  c = function c() {
    return "../wd-icon/wd-icon.js";
  },
  u = function u() {
    return "../wd-transition/wd-transition.js";
  },
  l = e.defineComponent({
    name: "wd-fab",
    options: {
      virtualHost: !0,
      addGlobalClass: !0,
      styleIsolation: "shared"
    },
    props: i.fabProps,
    emits: ["update:active", "click"],
    setup: function setup(i, _ref) {
      var s = _ref.expose,
        c = _ref.emit;
      var u = i,
        l = c,
        r = e.ref(!1),
        v = e.ref(!1),
        d = e.inject(a.queueKey, null),
        _e$getCurrentInstance = e.getCurrentInstance(),
        m = _e$getCurrentInstance.proxy;
      e.watch(function() {
        return u.active;
      }, function(e) {
        v.value = e;
      }, {
        immediate: !0,
        deep: !0
      }), e.watch(function() {
        return v.value;
      }, function(e) {
        e && (d && d.closeOther ? d.closeOther(m) : o.closeOther(m));
      });
      var f = e.ref(u.direction);
      e.watch(function() {
        return u.direction;
      }, function(e) {
        return f.value = e;
      }), e.watch(function() {
        return u.position;
      }, function() {
        return x();
      });
      var p = e.ref(0),
        h = e.ref(0),
        w = e.reactive({
          width: 0,
          height: 0
        }),
        b = e.reactive({
          width: 56,
          height: 56
        }),
        g = e.reactive({
          minTop: 0,
          minLeft: 0,
          maxTop: 0,
          maxLeft: 0
        });

      function x() {
        var e = u.position,
          t = g.minLeft,
          a = g.minTop,
          o = g.maxLeft,
          i = g.maxTop,
          n = (i + a) / 2,
          s = (o + t) / 2;
        switch (e) {
          case "left-top":
            p.value = a, h.value = t;
            break;
          case "right-top":
            p.value = a, h.value = o;
            break;
          case "left-bottom":
            p.value = i, h.value = t;
            break;
          case "right-bottom":
            p.value = i, h.value = o;
            break;
          case "left-center":
            p.value = n, h.value = t;
            break;
          case "right-center":
            p.value = n, h.value = o;
            break;
          case "top-center":
            p.value = a, h.value = s;
            break;
          case "bottom-center":
            p.value = i, h.value = s;
        }
      }
      var _ = e.reactive({
          x: 0,
          y: 0
        }),
        y = e.ref(!1);

      function T(e) {
        if (!1 === u.draggable) return;
        var t = e.touches[0];
        _.x = t.clientX - h.value, _.y = t.clientY - p.value, y.value = !1;
      }

      function j(e) {
        if (!1 === u.draggable) return;
        var t = e.touches[0],
          a = g.minLeft,
          o = g.minTop,
          i = g.maxLeft,
          n = g.maxTop;
        var s = t.clientX - _.x,
          c = t.clientY - _.y;
        s < a ? s = a : s > i && (s = i), c < o ? c = o : c > n && (c = n), p.value = c, h.value = s;
      }

      function k() {
        if (!1 === u.draggable) return;
        var e = w.width / 2,
          t = h.value + b.width / 2;
        y.value = !0, t < e ? (h.value = g.minLeft, f.value = "right") : (h.value = g.maxLeft, f.value = "left");
      }
      var L = e.computed(function() {
        var e = {
          top: p.value + "px",
          left: h.value + "px",
          transition: y.value ? "all ease 0.3s" : "none"
        };
        return t.isDef(u.zIndex) && (e["z-index"] = u.zIndex), "".concat(t.objToStyle(e)).concat(u.customStyle);
      });

      function $() {
        u.disabled || (u.expandable ? (v.value = !v.value, l("update:active", v.value)) : l("click"));
      }
      return e.onMounted(function() {
          d && d.pushToQueue ? d.pushToQueue(m) : o.pushToQueue(m);
          var _n$useRaf = n.useRaf( /*#__PURE__*/ _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee2() {
              return _regeneratorRuntime2().wrap(function _callee2$(_context2) {
                while (1) switch (_context2.prev = _context2.next) {
                  case 0:
                    _context2.next = 2;
                    return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee() {
                      var a, _e, _u$gap, _u$gap$top, o, _u$gap$left, i, _u$gap$right, n, _u$gap$bottom, s;
                      return _regeneratorRuntime2().wrap(function _callee$(_context) {
                        while (1) switch (_context.prev = _context.next) {
                          case 0:
                            a = e.index.getSystemInfoSync();
                            _context.prev = 1;
                            _context.next = 4;
                            return t.getRect("#trigger", !1, m);
                          case 4:
                            _e = _context.sent;
                            b.width = _e.width || 56, b.height = _e.height || 56;
                            _context.next = 11;
                            break;
                          case 8:
                            _context.prev = 8;
                            _context.t0 = _context["catch"](1);
                            console.log(_context.t0);
                          case 11:
                            _u$gap = u.gap, _u$gap$top = _u$gap.top, o = _u$gap$top === void 0 ? 16 : _u$gap$top, _u$gap$left = _u$gap.left, i = _u$gap$left === void 0 ? 16 : _u$gap$left, _u$gap$right = _u$gap.right, n = _u$gap$right === void 0 ? 16 : _u$gap$right, _u$gap$bottom = _u$gap.bottom, s = _u$gap$bottom === void 0 ? 16 : _u$gap$bottom;
                            w.width = a.windowWidth, w.height = t.isH5 ? a.windowTop + a.windowHeight : a.windowHeight, g.minTop = t.isH5 ? a.windowTop + o : o, g.minLeft = i, g.maxLeft = w.width - b.width - n, g.maxTop = w.height - b.height - s;
                          case 13:
                          case "end":
                            return _context.stop();
                        }
                      }, _callee, null, [
                        [1, 8]
                      ]);
                    }))();
                  case 2:
                    x();
                    r.value = !0;
                  case 4:
                  case "end":
                    return _context2.stop();
                }
              }, _callee2);
            }))),
            a = _n$useRaf.start;
          a();
        }), e.onBeforeUnmount(function() {
          d && d.removeFromQueue ? d.removeFromQueue(m) : o.removeFromQueue(m);
        }), s({
          open: function open() {
            v.value = !0, l("update:active", !0);
          },
          close: function close() {
            v.value = !1, l("update:active", !1);
          }
        }),
        function(t, a) {
          return e.e({
            a: t.$slots.trigger
          }, t.$slots.trigger ? {} : {
            b: e.p({
              "custom-class": "wd-fab__icon",
              name: v.value ? t.activeIcon : t.inactiveIcon
            }),
            c: e.o($),
            d: e.p({
              "custom-class": "wd-fab__trigger",
              round: !0,
              type: t.type,
              disabled: t.disabled
            })
          }, {
            e: e.o(function() {}),
            f: r.value ? "visible" : "hidden",
            g: t.expandable
          }, t.expandable ? {
            h: e.p({
              "enter-class": "wd-fab__transition-enter--".concat(f.value),
              "enter-active-class": "wd-fab__transition-enter-active",
              "leave-to-class": "wd-fab__transition-leave-to--".concat(f.value),
              "leave-active-class": "wd-fab__transition-leave-active",
              "custom-class": "wd-fab__actions wd-fab__actions--".concat(f.value),
              show: v.value,
              duration: 300
            })
          } : {}, {
            i: e.o(j),
            j: e.o(T),
            k: e.o(k),
            l: e.n$1("wd-fab ".concat(t.customClass)),
            m: e.s(L.value),
            n: e.o(function() {})
          });
        };
    }
  }),
  r = e._export_sfc(l, [
    ["__scopeId", "data-v-8b908c3b"]
  ]);
wx.createComponent(r);