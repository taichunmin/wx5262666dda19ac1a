var e = require("../../common/vendor.js"),
  n = {
    name: "device-status",
    props: ["connected"],
    data: function data() {
      return {};
    }
  };
var c = e._export_sfc(n, [
  ["render", function(n, c, t, o, r, s) {
    return e.e({
      a: t.connected ? "#82B70E" : "#FF9D00",
      b: t.connected
    }, (t.connected, {}));
  }]
]);
wx.createComponent(c);