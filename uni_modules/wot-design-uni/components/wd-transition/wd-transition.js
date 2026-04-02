var _regeneratorRuntime2 = require("../../../../@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("../../../../@babel/runtime/helpers/asyncToGenerator");
var e = require("../../../../common/vendor.js"),
  a = require("../common/util.js"),
  l = require("./types.js"),
  t = require("../common/AbortablePromise.js"),
  u = e.defineComponent({
    name: "wd-transition",
    options: {
      addGlobalClass: !0,
      virtualHost: !0,
      styleIsolation: "shared"
    },
    props: l.transitionProps,
    emits: ["click", "before-enter", "enter", "before-leave", "leave", "after-leave", "after-enter"],
    setup: function setup(l, _ref) {
      var u = _ref.emit;
      var v = function v(e) {
          var a = "".concat(r.enterClass, " ").concat(r.enterActiveClass),
            l = "".concat(r.enterToClass, " ").concat(r.enterActiveClass),
            t = "".concat(r.leaveClass, " ").concat(r.leaveActiveClass),
            u = "".concat(r.leaveToClass, " ").concat(r.leaveActiveClass);
          if (Array.isArray(e))
            for (var _v = 0; _v < e.length; _v++) a = "wd-".concat(e[_v], "-enter wd-").concat(e[_v], "-enter-active ").concat(a), l = "wd-".concat(e[_v], "-enter-to wd-").concat(e[_v], "-enter-active ").concat(l), t = "wd-".concat(e[_v], "-leave wd-").concat(e[_v], "-leave-active ").concat(t), u = "wd-".concat(e[_v], "-leave-to wd-").concat(e[_v], "-leave-active ").concat(u);
          else e && (a = "wd-".concat(e, "-enter wd-").concat(e, "-enter-active ").concat(a), l = "wd-".concat(e, "-enter-to wd-").concat(e, "-enter-active ").concat(l), t = "wd-".concat(e, "-leave wd-").concat(e, "-leave-active ").concat(t), u = "wd-".concat(e, "-leave-to wd-").concat(e, "-leave-active ").concat(u));
          return {
            enter: a,
            "enter-to": l,
            leave: t,
            "leave-to": u
          };
        },
        r = l,
        n = u,
        o = e.ref(!1),
        s = e.ref(!1),
        i = e.ref(""),
        c = e.ref(!1),
        d = e.ref(300),
        $ = e.ref(""),
        w = e.ref(null),
        f = e.ref(null),
        m = e.ref(null),
        b = e.computed(function() {
          return "-webkit-transition-duration:".concat(d.value, "ms;transition-duration:").concat(d.value, "ms;").concat(s.value || !r.destroy ? "" : "display: none;").concat(r.customStyle);
        }),
        p = e.computed(function() {
          return "wd-transition ".concat(r.customClass, "  ").concat($.value);
        }),
        h = e.computed(function() {
          return !r.lazyRender || o.value;
        });

      function y() {
        n("click");
      }

      function C() {
        w.value = new t.AbortablePromise( /*#__PURE__*/ function() {
          var _ref2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee(e) {
            var _l, _t;
            return _regeneratorRuntime2().wrap(function _callee$(_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  _context.prev = 0;
                  _l = v(r.name), _t = a.isObj(r.duration) ? r.duration.enter : r.duration;
                  i.value = "enter";
                  n("before-enter");
                  f.value = a.pause();
                  _context.next = 7;
                  return f.value;
                case 7:
                  n("enter");
                  $.value = _l.enter;
                  d.value = _t;
                  f.value = a.pause();
                  _context.next = 13;
                  return f.value;
                case 13:
                  o.value = !0;
                  s.value = !0;
                  f.value = a.pause();
                  _context.next = 18;
                  return f.value;
                case 18:
                  f.value = null;
                  c.value = !1;
                  $.value = _l["enter-to"];
                  e();
                  _context.next = 26;
                  break;
                case 24:
                  _context.prev = 24;
                  _context.t0 = _context["catch"](0);
                case 26:
                case "end":
                  return _context.stop();
              }
            }, _callee, null, [
              [0, 24]
            ]);
          }));
          return function(_x) {
            return _ref2.apply(this, arguments);
          };
        }());
      }

      function A() {
        c.value || (c.value = !0, "leave" === i.value ? n("after-leave") : "enter" === i.value && n("after-enter"), !r.show && s.value && (s.value = !1));
      }

      function T() {}
      return e.onBeforeMount(function() {
          r.show && C();
        }), e.watch(function() {
          return r.show;
        }, function(e) {
          e ? (a.isPromise(w.value) && w.value.abort(), a.isPromise(f.value) && f.value.abort(), a.isPromise(m.value) && m.value.abort(), w.value = null, f.value = null, m.value = null, C()) : _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee2() {
            var _e, _l2;
            return _regeneratorRuntime2().wrap(function _callee2$(_context2) {
              while (1) switch (_context2.prev = _context2.next) {
                case 0:
                  if (w.value) {
                    _context2.next = 2;
                    break;
                  }
                  return _context2.abrupt("return", (c.value = !1, A()));
                case 2:
                  _context2.prev = 2;
                  _context2.next = 5;
                  return w.value;
                case 5:
                  if (s.value) {
                    _context2.next = 7;
                    break;
                  }
                  return _context2.abrupt("return");
                case 7:
                  _e = v(r.name), _l2 = a.isObj(r.duration) ? r.duration.leave : r.duration;
                  i.value = "leave";
                  n("before-leave");
                  d.value = _l2;
                  m.value = a.pause();
                  _context2.next = 14;
                  return m.value;
                case 14:
                  n("leave");
                  $.value = _e.leave;
                  m.value = a.pause();
                  _context2.next = 19;
                  return m.value;
                case 19:
                  c.value = !1;
                  $.value = _e["leave-to"];
                  m.value = function(e) {
                    return new t.AbortablePromise(function(a) {
                      var l = setTimeout(function() {
                        clearTimeout(l), a();
                      }, e);
                    });
                  }(d.value);
                  _context2.next = 24;
                  return m.value;
                case 24:
                  m.value = null;
                  A();
                  w.value = null;
                  _context2.next = 31;
                  break;
                case 29:
                  _context2.prev = 29;
                  _context2.t0 = _context2["catch"](2);
                case 31:
                case "end":
                  return _context2.stop();
              }
            }, _callee2, null, [
              [2, 29]
            ]);
          }))();
        }, {
          deep: !0
        }),
        function(a, l) {
          return e.e({
            a: h.value && a.disableTouchMove
          }, h.value && a.disableTouchMove ? {
            b: e.n$1(p.value),
            c: e.s(b.value),
            d: e.o(A),
            e: e.o(y),
            f: e.o(T)
          } : h.value && !a.disableTouchMove ? {
            h: e.n$1(p.value),
            i: e.s(b.value),
            j: e.o(A),
            k: e.o(y)
          } : {}, {
            g: h.value && !a.disableTouchMove
          });
        };
    }
  }),
  v = e._export_sfc(u, [
    ["__scopeId", "data-v-bf5ba1ab"]
  ]);
wx.createComponent(v);