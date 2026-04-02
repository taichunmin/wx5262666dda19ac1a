var _toConsumableArray2 = require("../../../../@babel/runtime/helpers/toConsumableArray");
var e = _toConsumableArray2("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"),
  t = function t(e) {
    return e.replace(/[+/]/g, function(e) {
      return "+" === e ? "-" : "_";
    }).replace(/=+\$/m, "");
  },
  n = "function" == typeof btoa ? function(e) {
    return btoa(e);
  } : function(n) {
    if (n.charCodeAt(0) > 255) throw new RangeError("The string contains invalid characters.");
    return function(n) {
      var r = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
      var o = "";
      for (var _t = 0, c = n.length; _t < c; _t += 3) {
        var _ref = [n[_t], n[_t + 1], n[_t + 2]],
          _r = _ref[0],
          _c = _ref[1],
          a = _ref[2],
          i = _r << 16 | _c << 8 | a;
        o += e[i >>> 18], o += e[i >>> 12 & 63], o += void 0 !== _c ? e[i >>> 6 & 63] : "=", o += void 0 !== a ? e[63 & i] : "=";
      }
      return r ? t(o) : o;
    }(Uint8Array.from(n, function(e) {
      return e.charCodeAt(0);
    }));
  };
exports.encode = function(e) {
  var r = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
  var o = n(function(e) {
    return unescape(encodeURIComponent(e));
  }(e));
  return r ? t(o) : o;
};