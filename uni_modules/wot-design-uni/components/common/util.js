var _typeof2 = require("../../../../@babel/runtime/helpers/typeof");
var t = require("../../../../common/vendor.js"),
  e = require("./AbortablePromise.js");

function r() {
  return Math.floor(65536 * (1 + Math.random())).toString(16).substring(1);
}

function n(t) {
  return "[object Object]" === Object.prototype.toString.call(t) || "object" == _typeof2(t);
}

function o(t) {
  var e = Object.prototype.toString.call(t).match(/\[object (\w+)\]/);
  return e && e.length ? e[1].toLowerCase() : "";
}
var i = function i(t) {
  return null != t;
};

function s(t, e, r) {
  var n = (t << 16 | e << 8 | r).toString(16);
  return "#" + "0".repeat(Math.max(0, 6 - n.length)) + n;
}

function u(t) {
  var e = [];
  for (var _r = 1; _r < 7; _r += 2) e.push(parseInt("0x" + t.slice(_r, _r + 2), 16));
  return e;
}

function c(t) {
  return "function" == typeof Array.isArray ? Array.isArray(t) : "[object Array]" === Object.prototype.toString.call(t);
}

function a(t) {
  return "function" === o(t) || "asyncfunction" === o(t);
}

function p(t) {
  return "string" === o(t);
}

function l(t) {
  var e = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : new Map();
  if (null === t || "object" != _typeof2(t)) return t;
  if (f(t)) return new Date(t.getTime());
  if (t instanceof RegExp) return new RegExp(t.source, t.flags);
  if (t instanceof Error) {
    var _e = new Error(t.message);
    return _e.stack = t.stack, _e;
  }
  if (e.has(t)) return e.get(t);
  var r = Array.isArray(t) ? [] : {};
  e.set(t, r);
  for (var _n in t) Object.prototype.hasOwnProperty.call(t, _n) && (r[_n] = l(t[_n], e));
  return r;
}
var f = function f(t) {
  return "[object Date]" === Object.prototype.toString.call(t) && !Number.isNaN(t.getTime());
};
var g = function() {
  return !1;
}();
exports.addUnit = function(t) {
  return Number.isNaN(Number(t)) ? "".concat(t) : "".concat(t, "px");
}, exports.camelCase = function(t) {
  return t.replace(/-(\w)/g, function(t, e) {
    return e.toUpperCase();
  });
}, exports.checkNumRange = function(t) {
  var e = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "value";
  if (t < 0) throw new Error("".concat(e, " shouldn't be less than zero"));
}, exports.context = {
  id: 1e3
}, exports.debounce = function(t, e) {
  var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  var n,
    o,
    s,
    u = null;
  var c = !!i(r.leading) && r.leading,
    a = !i(r.trailing) || r.trailing;

  function p() {
    void 0 !== n && (s = t.apply(o, n), n = void 0);
  }

  function l() {
    u = setTimeout(function() {
      u = null, a && p();
    }, e);
  }
  return function() {
    for (var _len = arguments.length, t = new Array(_len), _key = 0; _key < _len; _key++) {
      t[_key] = arguments[_key];
    }
    return n = t, o = this, null === u ? (c && p(), l()) : a && (null !== u && (clearTimeout(u), u = null), l()), s;
  };
}, exports.deepAssign = function t(e, r) {
  return Object.keys(r).forEach(function(o) {
    var i = e[o],
      s = r[o];
    n(i) && n(s) ? t(i, s) : e[o] = s;
  }), e;
}, exports.deepClone = l, exports.deepMerge = function(t, e) {
  if ("object" != _typeof2(t = l(t)) || "object" != _typeof2(e)) throw new Error("Both target and source must be objects.");
  for (var _r2 in e) e.hasOwnProperty(_r2) && (t[_r2] = e[_r2]);
  return t;
}, exports.defaultDisplayFormat = function(t, e) {
  var r = (null == e ? void 0 : e.labelKey) || "value";
  return Array.isArray(t) ? t.map(function(t) {
    return t[r];
  }).join(", ") : t[r];
}, exports.getPropByPath = function(t, e) {
  var r = e.split(".");
  try {
    return r.reduce(function(t, e) {
      return null != t ? t[e] : void 0;
    }, t);
  } catch (n) {
    return;
  }
}, exports.getRect = function(e, r, n, o) {
  return new Promise(function(i, s) {
    var u = null;
    u = n ? t.index.createSelectorQuery().in(n) : t.index.createSelectorQuery();
    var a = r ? "selectAll" : "select",
      p = function p(t) {
        r && c(t) && t.length > 0 || !r && t ? i(t) : s(new Error("No nodes found"));
      };
    o ? u[a](e).fields({
      size: !0,
      node: !0
    }, p).exec() : u[a](e).boundingClientRect(p).exec();
  });
}, exports.getType = o, exports.gradient = function(t, e) {
  var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 2;
  var n = u(t),
    o = u(e),
    i = (o[0] - n[0]) / r,
    c = (o[1] - n[1]) / r,
    a = (o[2] - n[2]) / r,
    p = [];
  for (var _u = 0; _u < r; _u++) p.push(s(parseInt(String(i * _u + n[0])), parseInt(String(c * _u + n[1])), parseInt(String(a * _u + n[2]))));
  return p;
}, exports.isArray = c, exports.isDef = i, exports.isEqual = function(t, e) {
  if (t === e) return !0;
  if (!Array.isArray(t) || !Array.isArray(e)) return !1;
  if (t.length !== e.length) return !1;
  for (var _r3 = 0; _r3 < t.length; ++_r3)
    if (t[_r3] !== e[_r3]) return !1;
  return !0;
}, exports.isFunction = a, exports.isH5 = g, exports.isImageUrl = function(t) {
  return /\.(xbm|tif|pjp|apng|svgz|jpeg|jpg|heif|ico|tiff|heic|pjpeg|avif|gif|png|svg|webp|jfif|bmp|dpg|image)(?=$|[?#])/i.test(t);
}, exports.isNumber = function(t) {
  return "number" === o(t);
}, exports.isObj = n, exports.isPromise = function(t) {
  return !(!n(t) || !i(t)) && a(t.then) && a(t.catch);
}, exports.isString = p, exports.isUndefined = function(t) {
  return void 0 === t;
}, exports.isVideoUrl = function(t) {
  return /\.(ogm|webm|ogv|asx|m4v|mp4|mpg|mpeg|dat|asf|avi|rm|rmvb|mov|wmv|flv|mkv|video)(?=$|[?#])/i.test(t);
}, exports.objToStyle = function t(e) {
  if (c(e)) {
    var _r4 = e.filter(function(t) {
      return null != t && "" !== t;
    }).map(function(e) {
      return t(e);
    }).join(";");
    return _r4 ? _r4.endsWith(";") ? _r4 : _r4 + ";" : "";
  }
  if (p(e)) return e ? e.endsWith(";") ? e : e + ";" : "";
  if (n(e)) {
    var _t = Object.keys(e).filter(function(t) {
      return null != e[t] && "" !== e[t];
    }).map(function(t) {
      return [(r = t, r.replace(/[A-Z]/g, function(t) {
        return "-" + t;
      }).toLowerCase()), e[t]].join(":");
      var r;
    }).join(";");
    return _t ? _t.endsWith(";") ? _t : _t + ";" : "";
  }
  return "";
}, exports.omitBy = function(t, e) {
  var r = l(t);
  return Object.keys(r).forEach(function(t) {
    return e(r[t], t) && delete r[t];
  }), r;
}, exports.pause = function() {
  var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1e3 / 30;
  return new e.AbortablePromise(function(e) {
    var r = setTimeout(function() {
      clearTimeout(r), e(!0);
    }, t);
  });
}, exports.range = function(t, e, r) {
  return Math.min(Math.max(t, e), r);
}, exports.uuid = function() {
  return r() + r() + r() + r() + r() + r() + r() + r();
};