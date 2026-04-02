var o = require("../../common/vendor.js"),
  e = require("../../common/assets.js"),
  t = {
    name: "cu-slot",
    props: ["slotData", "index", "name"],
    emits: ["slot-setting"],
    data: function data() {
      return {};
    },
    computed: {
      slotColor: function slotColor() {
        var o = this.slotData;
        return o.hf && o.lf ? "red" : o.hf ? "green" : o.lf ? "blue" : "grey";
      },
      hfColor: function hfColor() {
        return this.slotData.hf ? "green" : "grey";
      },
      lfColor: function lfColor() {
        return this.slotData.lf ? "blue" : "grey";
      }
    },
    mounted: function mounted() {
      console.log("mountName: ", this.name);
    },
    methods: {
      open: function open() {
        this.$emit("slot-setting", this.index);
      }
    }
  };
if (!Array) {
  (o.resolveComponent("uni-icons") + o.resolveComponent("ic-icon") + o.resolveComponent("id-icon"))();
}
Math || (function() {
  return "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
} + function() {
  return "../ic-icon/ic-icon.js";
} + function() {
  return "../id-icon/id-icon.js";
})();
var n = o._export_sfc(t, [
  ["render", function(t, n, s, r, i, l) {
    var _s$name$, _s$name$2;
    return {
      a: "red" == l.slotColor,
      b: e._imports_0$2,
      c: "green" == l.slotColor,
      d: e._imports_1$2,
      e: "blue" == l.slotColor,
      f: e._imports_2$1,
      g: "grey" == l.slotColor,
      h: e._imports_3$1,
      i: o.t$1(s.index + 1),
      j: o.p({
        type: "more-filled",
        size: "18"
      }),
      k: o.o(function() {
        return l.open && l.open.apply(l, arguments);
      }),
      l: o.p({
        hfColor: l.hfColor
      }),
      m: o.t$1((_s$name$ = s.name[2]) !== null && _s$name$ !== void 0 ? _s$name$ : "未命名"),
      n: o.p({
        lfColor: l.lfColor
      }),
      o: o.t$1((_s$name$2 = s.name[1]) !== null && _s$name$2 !== void 0 ? _s$name$2 : "未命名")
    };
  }]
]);
wx.createComponent(n);