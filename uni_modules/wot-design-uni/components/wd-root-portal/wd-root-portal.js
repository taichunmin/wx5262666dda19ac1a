var o = {
  name: "wd-root-portal",
  options: {
    virtualHost: !0,
    addGlobalClass: !0,
    styleIsolation: "shared"
  }
};
var t = require("../../../../common/vendor.js")._export_sfc(o, [
  ["render", function(o, t, e, r, n, s) {
    return {};
  }]
]);
wx.createComponent(t);