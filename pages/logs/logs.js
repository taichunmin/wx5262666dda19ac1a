var e = require("../../common/vendor.js"),
  t = {
    data: function data() {
      return {
        logs: [{
          version: "0.0.14",
          content: "内测版本"
        }]
      };
    },
    methods: {}
  };
var n = e._export_sfc(t, [
  ["render", function(t, n, o, r, s, c) {
    return {
      a: e.f(s.logs, function(t, n, o) {
        return {
          a: e.t$1(t.version),
          b: e.t$1(t.content),
          c: t.version
        };
      })
    };
  }]
]);
wx.createPage(n);