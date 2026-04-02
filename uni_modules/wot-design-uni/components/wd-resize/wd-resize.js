var _slicedToArray2 = require("../../../../@babel/runtime/helpers/slicedToArray");
var e = require("../../../../common/vendor.js"),
  t = require("../common/util.js"),
  i = require("./types.js"),
  r = e.defineComponent({
    name: "wd-resize",
    options: {
      virtualHost: !0,
      addGlobalClass: !0,
      styleIsolation: "shared"
    },
    props: i.resizeProps,
    emits: ["resize"],
    setup: function setup(i, _ref) {
      var r = _ref.emit;
      var s = i,
        o = r,
        n = e.ref(0),
        u = e.ref(0),
        a = e.ref(0),
        l = e.ref(0),
        c = e.ref(0),
        d = e.ref(0),
        h = e.ref(0),
        v = e.computed(function() {
          var e = {
            width: t.addUnit(d.value),
            height: t.addUnit(c.value)
          };
          return "".concat(t.objToStyle(e)).concat(s.customStyle);
        });
      var f = function f() {};
      var _e$getCurrentInstance = e.getCurrentInstance(),
        p = _e$getCurrentInstance.proxy,
        g = e.ref("resize".concat(t.uuid()));

      function m(_ref2) {
        var e = _ref2.lastWidth,
          t = _ref2.lastHeight;
        n.value = 1e5 + t, u.value = 3 * c.value + t, a.value = 1e5 + e, l.value = 3 * d.value + e;
      }
      return e.onMounted(function() {
          e.index.createSelectorQuery().in(p).select("#".concat(g.value)).boundingClientRect().exec(function(_ref3) {
            var _ref4 = _slicedToArray2(_ref3, 1),
              t = _ref4[0];
            var i = t.height,
              r = t.width;
            c.value = i, d.value = r, f = function f() {
              e.index.createSelectorQuery().in(p).select("#".concat(g.value)).boundingClientRect().exec(function(_ref5) {
                var _ref6 = _slicedToArray2(_ref5, 1),
                  e = _ref6[0];
                if (0 == h.value++) {
                  var _t = {};
                  ["bottom", "top", "left", "right", "height", "width"].forEach(function(i) {
                    _t[i] = e[i];
                  }), o("resize", _t);
                }
                if (h.value < 3) return;
                var t = e.height,
                  s = e.width;
                c.value = t, d.value = s;
                var n = [];
                if (t !== i && (i = t, n.push(1)), s !== r && (r = s, n.push(1)), 0 !== n.length) {
                  var _t2 = {};
                  ["bottom", "top", "left", "right", "height", "width"].forEach(function(i) {
                    _t2[i] = e[i];
                  }), o("resize", _t2);
                }
                m({
                  lastWidth: r,
                  lastHeight: i
                });
              });
            }, m({
              lastWidth: r,
              lastHeight: i
            });
          });
        }),
        function(t, i) {
          return {
            a: n.value,
            b: a.value,
            c: e.o(function() {
              return e.unref(f) && e.unref(f).apply(void 0, arguments);
            }),
            d: u.value,
            e: l.value,
            f: e.o(function() {
              return e.unref(f) && e.unref(f).apply(void 0, arguments);
            }),
            g: g.value,
            h: e.n$1("wd-resize__container ".concat(t.customContainerClass)),
            i: e.n$1("wd-resize ".concat(t.customClass)),
            j: e.s(v.value)
          };
        };
    }
  }),
  s = e._export_sfc(r, [
    ["__scopeId", "data-v-520f1338"]
  ]);
wx.createComponent(s);