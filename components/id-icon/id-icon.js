var o = require("../../common/vendor.js"),
  e = require("../../common/assets.js"),
  r = {
    name: "id-icon",
    props: ["lfColor"],
    data: function data() {
      return {};
    }
  };
var n = o._export_sfc(r, [
  ["render", function(r, n, s, t, c, i) {
    return o.e({
      a: "blue" == s.lfColor
    }, "blue" == s.lfColor ? {
      b: e._imports_0$4
    } : {
      c: e._imports_1$4
    });
  }]
]);
wx.createComponent(n);