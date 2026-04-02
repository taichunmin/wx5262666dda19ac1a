var t = require("../../common/vendor.js"),
  e = {
    data: function data() {
      return {};
    },
    methods: {}
  };
if (!Array) {
  (t.resolveComponent("uni-icons") + t.resolveComponent("uni-section"))();
}
Math || (function() {
  return "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
} + function() {
  return "../../uni_modules/uni-section/components/uni-section/uni-section.js";
})();
var i = t._export_sfc(e, [
  ["render", function(e, i, n, s, o, c) {
    return {
      a: t.p({
        type: "right",
        size: "16"
      }),
      b: t.p({
        title: "卡包保存位置"
      }),
      c: t.p({
        type: "right",
        size: "16"
      }),
      d: t.p({
        title: "密钥库保存位置"
      }),
      e: t.o(function() {
        return e.switch1Change && e.switch1Change.apply(e, arguments);
      }),
      f: t.p({
        title: "自动锁UFUID",
        "sub-title": "写入UFUID卡片时, 自动执行锁卡操作"
      }),
      g: t.o(function() {
        return e.switch1Change && e.switch1Change.apply(e, arguments);
      }),
      h: t.p({
        title: "GDM支持",
        "sub-title": "开启后, 可写入GDM卡片"
      }),
      i: t.o(function() {
        return e.switch1Change && e.switch1Change.apply(e, arguments);
      }),
      j: t.p({
        title: "88卡写入",
        "sub-title": "开启后, 自动识别并写入亲邻88卡"
      }),
      k: t.o(function() {
        return e.switch1Change && e.switch1Change.apply(e, arguments);
      }),
      l: t.p({
        title: "忽略蓝牙与定位权限",
        "sub-title": "开启后忽略蓝牙与定位权限检查, 增加对部分平板的兼容性"
      })
    };
  }]
]);
wx.createPage(i);