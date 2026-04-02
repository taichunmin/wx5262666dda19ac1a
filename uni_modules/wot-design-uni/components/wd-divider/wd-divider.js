var _defineProperty2 = require("../../../../@babel/runtime/helpers/defineProperty");
var e = require("../../../../common/vendor.js"),
  t = require("./types.js"),
  i = require("../common/util.js"),
  o = e.defineComponent({
    name: "wd-divider",
    options: {
      virtualHost: !0,
      addGlobalClass: !0,
      styleIsolation: "shared"
    },
    props: t.dividerProps,
    setup: function setup(t) {
      var o = t,
        r = e.useSlots(),
        s = e.computed(function() {
          var e = o.color,
            t = o.customStyle,
            r = {};
          return e && (r.color = e), "".concat(i.objToStyle(r)).concat(t);
        }),
        d = e.computed(function() {
          var _ref;
          var e = "wd-divider";
          return _ref = {}, _defineProperty2(_ref, e, !0), _defineProperty2(_ref, "is-dashed", o.dashed), _defineProperty2(_ref, "is-hairline", o.hairline), _defineProperty2(_ref, "wd-divider--vertical", o.vertical), _defineProperty2(_ref, "wd-divider--center", !o.vertical && "center" === o.contentPosition && !!r.default), _defineProperty2(_ref, "wd-divider--left", !o.vertical && "left" === o.contentPosition), _defineProperty2(_ref, "wd-divider--right", !o.vertical && "right" === o.contentPosition), _defineProperty2(_ref, o.customClass, !!o.customClass), _ref;
        });
      return function(t, i) {
        return e.e({
          a: !t.vertical
        }, (t.vertical, {}), {
          b: e.n$1(d.value),
          c: e.s(s.value)
        });
      };
    }
  }),
  r = e._export_sfc(o, [
    ["__scopeId", "data-v-261f4227"]
  ]);
wx.createComponent(r);