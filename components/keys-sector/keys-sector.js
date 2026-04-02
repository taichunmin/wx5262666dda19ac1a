var e = require("../../common/vendor.js"),
  o = {
    name: "keys-sector",
    props: ["sectors_key"],
    data: function data() {
      return {};
    },
    mounted: function mounted() {}
  };
if (!Array) {
  e.resolveComponent("uni-icons")();
}
Math;
var s = e._export_sfc(o, [
  ["render", function(o, s, r, a, c, t) {
    return {
      a: e.f(r.sectors_key, function(o, s, r) {
        return {
          a: e.t$1(o.sector),
          b: o.sector
        };
      }),
      b: e.f(r.sectors_key, function(e, o, s) {
        return {
          a: !e.loadingA && e.haskeyA,
          b: "506aa5e6-0-" + s,
          c: !e.loadingA && !e.haskeyA,
          d: "506aa5e6-1-" + s,
          e: e.loadingA,
          f: "506aa5e6-2-" + s,
          g: e.sector
        };
      }),
      c: e.p({
        type: "checkmarkempty",
        size: "16",
        color: "green"
      }),
      d: e.p({
        type: "closeempty",
        size: "16",
        color: "red"
      }),
      e: e.p({
        type: "spinner-cycle",
        size: "16"
      }),
      f: e.f(r.sectors_key, function(e, o, s) {
        return {
          a: !e.loadingB && e.haskeyB,
          b: "506aa5e6-3-" + s,
          c: !e.loadingB && !e.haskeyB,
          d: "506aa5e6-4-" + s,
          e: e.loadingB,
          f: "506aa5e6-5-" + s,
          g: e.sector
        };
      }),
      g: e.p({
        type: "checkmarkempty",
        size: "16",
        color: "green"
      }),
      h: e.p({
        type: "closeempty",
        size: "16",
        color: "red"
      }),
      i: e.p({
        type: "spinner-cycle",
        size: "16"
      })
    };
  }]
]);
wx.createComponent(s);