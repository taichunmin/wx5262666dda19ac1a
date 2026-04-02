var _defineProperty2 = require("../../../@babel/runtime/helpers/defineProperty");
var e = require("../../../common/vendor.js"),
  s = require("./lang/zh-CN.js"),
  r = require("../components/common/util.js"),
  o = e.ref("zh-CN"),
  a = e.reactive({
    "zh-CN": s.zhCN
  }),
  i = {
    messages: function messages() {
      return a[o.value];
    },
    use: function use(e, s) {
      o.value = e, s && this.add(_defineProperty2({}, e, s));
    },
    add: function add() {
      var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      r.deepAssign(a, e);
    }
  };
exports.Locale = i;