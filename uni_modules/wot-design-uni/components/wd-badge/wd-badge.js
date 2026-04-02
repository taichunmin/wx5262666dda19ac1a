var e = require("../../../../common/vendor.js"),
  o = require("./types.js"),
  t = require("../common/util.js"),
  s = e.defineComponent({
    name: "wd-badge",
    options: {
      addGlobalClass: !0,
      virtualHost: !0,
      styleIsolation: "shared"
    },
    props: o.badgeProps,
    setup: function setup(o) {
      var s = o,
        r = e.computed(function() {
          var e = s.modelValue,
            o = s.max,
            r = s.isDot;
          if (r) return "";
          var a = e;
          return a && o && t.isNumber(a) && !Number.isNaN(a) && !Number.isNaN(o) && (a = o < a ? "".concat(o, "+") : a), a;
        }),
        a = e.computed(function() {
          var e = {};
          return t.isDef(s.bgColor) && (e.backgroundColor = s.bgColor), t.isDef(s.top) && (e.top = t.addUnit(s.top)), t.isDef(s.right) && (e.right = t.addUnit(s.right)), t.objToStyle(e);
        }),
        n = e.computed(function() {
          return !s.hidden && (r.value || 0 === r.value && s.showZero || s.isDot);
        });
      return function(o, t) {
        return e.e({
          a: n.value
        }, n.value ? {
          b: e.t$1(r.value),
          c: e.n$1(o.type ? "wd-badge__content--" + o.type : ""),
          d: e.n$1(o.isDot ? "is-dot" : ""),
          e: e.s(a.value)
        } : {}, {
          f: e.n$1(o.customClass),
          g: e.s(o.customStyle)
        });
      };
    }
  }),
  r = e._export_sfc(s, [
    ["__scopeId", "data-v-8ac8e3a7"]
  ]);
wx.createComponent(r);