var e = require("../../../../common/vendor.js"),
  a = require("../common/util.js"),
  o = require("./types.js"),
  l = e.defineComponent({
    name: "wd-switch",
    options: {
      addGlobalClass: !0,
      virtualHost: !0,
      styleIsolation: "shared"
    },
    props: o.switchProps,
    emits: ["change", "update:modelValue"],
    setup: function setup(o, _ref) {
      var l = _ref.emit;
      var t = o,
        i = l,
        u = e.computed(function() {
          return "wd-switch ".concat(t.customClass, " ").concat(t.disabled ? "is-disabled" : "", " ").concat(t.modelValue === t.activeValue ? "is-checked" : "");
        }),
        c = e.computed(function() {
          var e = {
            background: t.modelValue === t.activeValue ? t.activeColor : t.inactiveColor,
            "border-color": t.modelValue === t.activeValue ? t.activeColor : t.inactiveColor
          };
          return t.size && (e["font-size"] = a.addUnit(t.size)), "".concat(a.objToStyle(e)).concat(t.customStyle);
        }),
        n = e.computed(function() {
          return t.modelValue === t.activeValue && t.activeColor || t.modelValue !== t.activeValue && t.inactiveColor ? "box-shadow: none;" : "";
        });

      function s() {
        if (t.disabled) return;
        var e = t.modelValue === t.activeValue ? t.inactiveValue : t.activeValue;
        t.beforeChange && a.isFunction(t.beforeChange) ? t.beforeChange({
          value: e,
          resolve: function resolve(a) {
            a && (i("update:modelValue", e), i("change", {
              value: e
            }));
          }
        }) : (i("update:modelValue", e), i("change", {
          value: e
        }));
      }
      return e.onBeforeMount(function() {
          -1 === [t.activeValue, t.inactiveValue].indexOf(t.modelValue) && (i("update:modelValue", t.inactiveValue), i("change", {
            value: t.inactiveValue
          }));
        }),
        function(a, o) {
          return {
            a: e.s(n.value),
            b: e.n$1(u.value),
            c: e.s(c.value),
            d: e.o(s)
          };
        };
    }
  }),
  t = e._export_sfc(l, [
    ["__scopeId", "data-v-55242008"]
  ]);
wx.createComponent(t);