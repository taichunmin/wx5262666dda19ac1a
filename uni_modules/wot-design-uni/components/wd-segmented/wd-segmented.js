var _regeneratorRuntime2 = require("../../../../@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("../../../../@babel/runtime/helpers/asyncToGenerator");
var e = require("../../../../common/vendor.js"),
  t = require("../common/util.js"),
  i = require("./types.js"),
  s = e.defineComponent({
    name: "wd-segmented",
    options: {
      addGlobalClass: !0,
      virtualHost: !0,
      styleIsolation: "shared"
    },
    props: i.segmentedProps,
    emits: ["update:value", "change", "click"],
    setup: function setup(i, _ref) {
      var s = _ref.expose,
        n = _ref.emit;
      var a = i,
        o = n,
        d = e.reactive({
          activeIndex: 0,
          activeStyle: ""
        }),
        l = e.computed(function() {
          return a.disabled || !(!a.options[0] || !t.isObj(a.options[0])) && a.options[0].disabled;
        });
      e.watch(function() {
        return a.value;
      }, function() {
        b(), u(), a.vibrateShort && e.index.vibrateShort({});
      }, {
        immediate: !1
      });
      var _e$getCurrentInstance = e.getCurrentInstance(),
        c = _e$getCurrentInstance.proxy;

      function u() {
        var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !0;
        t.getRect(".wd-segmented__item", !0, c).then(function(i) {
          var s = i[d.activeIndex],
            n = {
              position: "absolute",
              width: t.addUnit(s.width),
              "z-index": 0
            },
            a = i.slice(0, d.activeIndex).reduce(function(e, t) {
              return e + Number(t.width);
            }, 0);
          a && (n.transform = "translateX(".concat(a, "px)")), e && (n.transition = "all 0.2s cubic-bezier(0.645, 0.045, 0.355, 1)"), d.activeStyle = t.objToStyle(n);
        });
      }

      function r(e, i) {
        t.isEqual(e, a.value) || (o("update:value", e), o("change", t.isObj(i) ? i : {
          value: e
        }));
      }

      function b() {
        var e = a.options.findIndex(function(e) {
          var i = t.isObj(e) ? e.value : e;
          return t.isEqual(i, a.value);
        });
        if (e >= 0) d.activeIndex = e;
        else {
          r(t.isObj(a.options[0]) ? a.options[0].value : a.options[0], a.options[0]);
        }
      }
      return e.onMounted( /*#__PURE__*/ _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee() {
          return _regeneratorRuntime2().wrap(function _callee$(_context) {
            while (1) switch (_context.prev = _context.next) {
              case 0:
                b();
                _context.next = 3;
                return t.pause();
              case 3:
                u(!1);
              case 4:
              case "end":
                return _context.stop();
            }
          }, _callee);
        }))), s({
          updateActiveStyle: u
        }),
        function(i, s) {
          return {
            a: e.f(i.options, function(s, n, l) {
              return e.e(i.$slots.label ? {
                a: "label-" + l,
                b: e.r("label", {
                  option: e.unref(t.isObj)(s) ? s : {
                    value: s
                  }
                }, l)
              } : {
                c: e.t$1(e.unref(t.isObj)(s) ? s.value : s)
              }, {
                d: e.n$1("wd-segmented__item is-".concat(i.size, " ").concat(d.activeIndex === n ? "is-active" : "", " ").concat(i.disabled || e.unref(t.isObj)(s) && s.disabled ? "is-disabled" : "")),
                e: e.o(function(e) {
                  return function(e, i) {
                    if (a.disabled || t.isObj(e) && e.disabled) return;
                    var s = t.isObj(e) ? e.value : e;
                    d.activeIndex = i, u(), r(s, e), o("click", t.isObj(e) ? e : {
                      value: s
                    });
                  }(s, n);
                }, n),
                f: n
              });
            }),
            b: i.$slots.label,
            c: e.n$1("wd-segmented__item--active " + (l.value ? "is-disabled" : "")),
            d: e.s(d.activeStyle),
            e: e.n$1("wd-segmented ".concat(i.customClass)),
            f: e.s(i.customStyle)
          };
        };
    }
  }),
  n = e._export_sfc(s, [
    ["__scopeId", "data-v-b5ba050b"]
  ]);
wx.createComponent(n);