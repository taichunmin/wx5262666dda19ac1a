var e = require("../../common/vendor.js"),
  o = {
    data: function data() {
      return {};
    },
    methods: {}
  };
if (!Array) {
  (e.resolveComponent("uni-collapse-item") + e.resolveComponent("uni-collapse"))();
}
Math || (function() {
  return "../../uni_modules/uni-collapse/components/uni-collapse-item/uni-collapse-item.js";
} + function() {
  return "../../uni_modules/uni-collapse/components/uni-collapse/uni-collapse.js";
})();
var n = e._export_sfc(o, [
  ["render", function(o, n, t, l, s, i) {
    return {
      a: e.p({
        title: "连接问题",
        open: !0
      }),
      b: e.p({
        title: "复制卡问题"
      }),
      c: e.p({
        title: "电梯卡&滚动码"
      }),
      d: e.p({
        accordion: !0
      })
    };
  }]
]);
wx.createPage(n);