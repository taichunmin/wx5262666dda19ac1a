var e = require("../common/util.js"),
  s = require("../../locale/index.js");
exports.useTranslate = function(t) {
  var r = t ? e.camelCase(t) + "." : "";
  return {
    translate: function translate(t) {
      var a = s.Locale.messages(),
        o = e.getPropByPath(a, r + t);
      for (var _len = arguments.length, n = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
        n[_key - 1] = arguments[_key];
      }
      return e.isFunction(o) ? o.apply(void 0, n) : e.isDef(o) ? o : "".concat(r).concat(t);
    }
  };
};