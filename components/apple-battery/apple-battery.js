var t = require("../../common/vendor.js"),
  e = {
    name: "AppleBattery",
    props: {
      batteryLevel: {
        type: Number,
        default: 100,
        validator: function validator(t) {
          return t >= 0 && t <= 100;
        }
      }
    },
    computed: {
      batteryColor: function batteryColor() {
        return this.batteryLevel <= 20 ? "#FF3B30" : this.batteryLevel <= 50 ? "#FF9500" : "#34C759";
      },
      batteryFillStyle: function batteryFillStyle() {
        return {
          width: "".concat(this.batteryLevel, "%"),
          backgroundColor: this.batteryColor,
          transition: "width 0.3s ease, background-color 0.3s ease"
        };
      }
    }
  };
var r = t._export_sfc(e, [
  ["render", function(e, r, o, a, n, l) {
    return {
      a: t.s(l.batteryFillStyle),
      b: t.t$1(o.batteryLevel),
      c: l.batteryColor
    };
  }],
  ["__scopeId", "data-v-419a4571"]
]);
wx.createComponent(r);