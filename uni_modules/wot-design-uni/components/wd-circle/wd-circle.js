var e = require("../../../../common/vendor.js"),
  t = require("../common/util.js"),
  l = require("./types.js"),
  a = require("../common/canvasHelper.js"),
  o = e.defineComponent({
    name: "wd-circle",
    options: {
      addGlobalClass: !0,
      virtualHost: !0,
      styleIsolation: "shared"
    },
    props: l.circleProps,
    setup: function setup(l) {
      var o = 2 * Math.PI,
        s = -Math.PI / 2,
        u = l,
        _e$getCurrentInstance = e.getCurrentInstance(),
        n = _e$getCurrentInstance.proxy,
        r = e.ref(""),
        c = e.ref(0),
        i = e.ref(null),
        d = e.ref(1),
        v = e.ref("wd-circle".concat(t.uuid()));
      var m = null;
      var p = e.computed(function() {
          return u.size;
        }),
        f = e.computed(function() {
          return u.strokeWidth;
        }),
        h = e.computed(function() {
          var e = {
            width: t.addUnit(u.size),
            height: t.addUnit(u.size)
          };
          return "".concat(t.objToStyle(e));
        });

      function y(e, t, l, a, o) {
        var s = f.value;
        var n = p.value / 2;
        o || (s /= 2);
        var r = n - s / 2;
        e.strokeStyle = t, e.setStrokeStyle(t), e.setLineWidth(s), e.setLineCap(u.strokeLinecap), e.beginPath(), e.arc(n, n, r, l, a, !u.clockwise), e.stroke(), o && (e.setLineWidth(s), e.setFillStyle(o), e.fill());
      }

      function w(l) {
        new Promise(function(t) {
          if (m) return t(m);
          e.index.createSelectorQuery().in(n).select("#".concat(v.value)).node(function(e) {
            if (e && e.node) {
              var _l = e.node;
              m = a.canvas2dAdapter(_l.getContext("2d")), _l.width = u.size * d.value, _l.height = u.size * d.value, m.scale(d.value, d.value), t(m);
            }
          }).exec();
        }).then(function(e) {
          e.clearRect(0, 0, p.value, p.value),
            function(e) {
              y(e, u.layerColor, 0, o, u.fill);
            }(e);
          var a = (n = l, Math.min(Math.max(n, 0), 100));
          var n;
          0 !== a ? function(e, l) {
            var a = o * (l / 100),
              n = u.clockwise ? s + a : 3 * Math.PI - (s + a);
            if (t.isObj(u.color)) {
              var _t = e.createLinearGradient(p.value, 0, 0, 0);
              Object.keys(u.color).sort(function(e, t) {
                return parseFloat(e) - parseFloat(t);
              }).map(function(e) {
                return _t.addColorStop(parseFloat(e) / 100, u.color[e]);
              }), r.value = _t;
            } else r.value = u.color;
            y(e, r.value, s, n);
          }(e, a) : function(e) {
            var l = f.value,
              a = p.value / 2;
            if (t.isObj(u.color)) {
              var _t2 = e.createLinearGradient(p.value, 0, 0, 0);
              Object.keys(u.color).sort(function(e, t) {
                return parseFloat(e) - parseFloat(t);
              }).map(function(e) {
                return _t2.addColorStop(parseFloat(e) / 100, u.color[e]);
              }), r.value = _t2;
            } else r.value = u.color;
            e.beginPath(), e.arc(a, l / 4, l / 4, 0, o), e.setFillStyle(r.value), e.fill();
          }(e), e.draw();
        });
      }

      function x() {
        i.value && clearTimeout(i.value);
      }
      return e.watch(function() {
          return u.modelValue;
        }, function() {
          ! function() {
            if (u.speed <= 0 || u.speed > 1e3) return void w(u.modelValue);
            x(), c.value = c.value || 0;
            var e = function e() {
              i.value = setTimeout(function() {
                c.value !== u.modelValue ? (Math.abs(c.value - u.modelValue) < 1 ? c.value = u.modelValue : c.value < u.modelValue ? c.value += 1 : c.value -= 1, w(c.value), e()) : x();
              }, 1e3 / u.speed);
            };
            e();
          }();
        }, {
          immediate: !0
        }), e.watch(function() {
          return u.size;
        }, function() {
          var e = setTimeout(function() {
            w(c.value), clearTimeout(e);
          }, 50);
        }, {
          immediate: !1
        }), e.watch(function() {
          return u.color;
        }, function() {
          w(c.value);
        }, {
          immediate: !1,
          deep: !0
        }), e.onBeforeMount(function() {
          d.value = e.index.getSystemInfoSync().pixelRatio;
        }), e.onMounted(function() {
          c.value = u.modelValue, w(c.value);
        }), e.onUnmounted(function() {
          x();
        }),
        function(t, l) {
          return e.e({
            a: e.s(h.value),
            b: v.value,
            c: v.value,
            d: !t.text
          }, t.text ? {
            e: e.t$1(t.text)
          } : {}, {
            f: e.n$1("wd-circle ".concat(t.customClass)),
            g: e.s(t.customStyle)
          });
        };
    }
  }),
  s = e._export_sfc(o, [
    ["__scopeId", "data-v-b1dc3dfc"]
  ]);
wx.createComponent(s);