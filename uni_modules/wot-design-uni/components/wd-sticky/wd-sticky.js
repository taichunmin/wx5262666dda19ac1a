var _regeneratorRuntime2 = require("../../../../@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("../../../../@babel/runtime/helpers/asyncToGenerator");
var e = require("../../../../common/vendor.js"),
  t = require("../common/util.js"),
  o = require("./types.js"),
  i = require("../composables/useParent.js"),
  s = require("../wd-sticky-box/types.js");
Math || n();
var n = function n() {
    return "../wd-resize/wd-resize.js";
  },
  r = e.defineComponent({
    name: "wd-sticky",
    options: {
      addGlobalClass: !0,
      virtualHost: !0,
      styleIsolation: "shared"
    },
    props: o.stickyProps,
    setup: function setup(o, _ref) {
      var n = _ref.expose;
      var r = o,
        a = e.ref("wd-sticky".concat(t.uuid())),
        d = e.ref([]),
        u = e.reactive({
          position: "absolute",
          boxLeaved: !1,
          top: 0,
          height: 0,
          width: 0,
          state: ""
        }),
        _i$useParent = i.useParent(s.STICKY_BOX_KEY),
        c = _i$useParent.parent,
        _e$getCurrentInstance = e.getCurrentInstance(),
        p = _e$getCurrentInstance.proxy,
        l = e.computed(function() {
          var e = {
            "z-index": r.zIndex,
            height: t.addUnit(u.height),
            width: t.addUnit(u.width)
          };
          return u.boxLeaved || (e.position = "relative"), "".concat(t.objToStyle(e)).concat(r.customStyle);
        }),
        h = e.computed(function() {
          var e = {
            "z-index": r.zIndex,
            height: t.addUnit(u.height),
            width: t.addUnit(u.width)
          };
          return u.boxLeaved || (e.position = "relative"), "".concat(t.objToStyle(e));
        }),
        v = e.computed(function() {
          var e = {
            position: u.position,
            top: t.addUnit(u.top)
          };
          return t.objToStyle(e);
        }),
        b = e.computed(function() {
          return 0 + r.offsetTop;
        });

      function f(_x) {
        return _f.apply(this, arguments);
      }

      function _f() {
        _f = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee(o) {
          return _regeneratorRuntime2().wrap(function _callee$(_context) {
            while (1) switch (_context.prev = _context.next) {
              case 0:
                u.width = o.width;
                u.height = o.height;
                _context.next = 4;
                return t.pause();
              case 4:
                (function() {
                  if (0 === u.height && 0 === u.width) return;
                  var o = b.value + u.height;
                  (function() {
                    for (; 0 !== d.value.length;) d.value.pop().disconnect();
                  })(),
                  function() {
                    var t = e.index.createIntersectionObserver(p, {
                      thresholds: [0, .5]
                    });
                    return d.value.push(t), t;
                  }().relativeToViewport({
                    top: -o
                  }).observe("#".concat(a.value), function(e) {
                    y(e);
                  }), t.getRect("#".concat(a.value), !1, p).then(function(e) {
                    Number(e.bottom) <= o && y({
                      boundingClientRect: e
                    });
                  });
                })();
                c && c.observerForChild && c.observerForChild(p);
              case 6:
              case "end":
                return _context.stop();
            }
          }, _callee);
        }));
        return _f.apply(this, arguments);
      }

      function y(_ref2) {
        var e = _ref2.boundingClientRect;
        if (c && c.boxStyle && u.height >= c.boxStyle.height) return u.position = "absolute", void(u.top = 0);
        e.top <= b.value ? (u.state = "sticky", u.boxLeaved = !1, u.position = "fixed", u.top = b.value) : (u.state = "normal", u.boxLeaved = !1, u.position = "absolute", u.top = 0);
      }
      return n({
          setPosition: function setPosition(e, t, o) {
            u.boxLeaved = e, u.position = t, u.top = o;
          },
          stickyState: u,
          offsetTop: r.offsetTop
        }),
        function(t, o) {
          return {
            a: e.o(f),
            b: e.p({
              "custom-style": "display: inline-block;"
            }),
            c: e.s(v.value),
            d: e.n$1("wd-sticky ".concat(t.customClass)),
            e: e.s(h.value),
            f: a.value,
            g: e.s("".concat(l.value, ";display: inline-block;"))
          };
        };
    }
  }),
  a = e._export_sfc(r, [
    ["__scopeId", "data-v-2019d068"]
  ]);
wx.createComponent(a);