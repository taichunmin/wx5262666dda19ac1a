var o = require("../../common/vendor.js"),
  e = require("../../common/assets.js"),
  r = {
    name: "ic-icon",
    props: ["hfColor"],
    data: function data() {
      return {};
    }
  };
var n = o._export_sfc(r, [
  ["render", function(r, n, s, t, c, i) {
    return o.e({
      a: "green" == s.hfColor
    }, "green" == s.hfColor ? {
      b: e._imports_0$3
    } : {
      c: e._imports_1$3
    });
  }]
]);
wx.createComponent(n);