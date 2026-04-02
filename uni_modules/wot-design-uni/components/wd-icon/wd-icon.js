var e = require("../../../../common/vendor.js"),
  o = require("../common/util.js"),
  s = require("./types.js"),
  t = e.defineComponent({
    name: "wd-icon",
    options: {
      virtualHost: !0,
      addGlobalClass: !0,
      styleIsolation: "shared"
    },
    props: s.iconProps,
    emits: ["click", "touch"],
    setup: function setup(s, _ref) {
      var t = _ref.emit;
      var c = s,
        n = t,
        a = e.computed(function() {
          return o.isDef(c.name) && c.name.includes("/");
        }),
        i = e.computed(function() {
          var e = c.classPrefix;
          return "".concat(e, " ").concat(c.customClass, " ").concat(a.value ? "wd-icon--image" : e + "-" + c.name);
        }),
        r = e.computed(function() {
          var e = {};
          return c.color && (e.color = c.color), c.size && (e["font-size"] = o.addUnit(c.size)), "".concat(o.objToStyle(e), " ").concat(c.customStyle);
        });

      function u(e) {
        n("click", e);
      }
      return function(o, s) {
        return e.e({
          a: a.value
        }, a.value ? {
          b: o.name
        } : {}, {
          c: e.o(u),
          d: e.n$1(i.value),
          e: e.s(r.value)
        });
      };
    }
  }),
  c = e._export_sfc(t, [
    ["__scopeId", "data-v-8d8eac46"]
  ]);
wx.createComponent(c);