require("../@babel/runtime/helpers/Arrayincludes");
var _asyncToGenerator2 = require("../@babel/runtime/helpers/asyncToGenerator");
var _objectSpread2 = require("../@babel/runtime/helpers/objectSpread2");
var _regeneratorRuntime2 = require("../@babel/runtime/helpers/regeneratorRuntime");
var _assertThisInitialized2 = require("../@babel/runtime/helpers/assertThisInitialized");
var _wrapNativeSuper2 = require("../@babel/runtime/helpers/wrapNativeSuper");
var _inherits2 = require("../@babel/runtime/helpers/inherits");
var _createSuper2 = require("../@babel/runtime/helpers/createSuper");
var _createForOfIteratorHelper2 = require("../@babel/runtime/helpers/createForOfIteratorHelper");
var _classCallCheck2 = require("../@babel/runtime/helpers/classCallCheck");
var _createClass2 = require("../@babel/runtime/helpers/createClass");
var _defineProperty2 = require("../@babel/runtime/helpers/defineProperty");
var _slicedToArray2 = require("../@babel/runtime/helpers/slicedToArray");
var _toConsumableArray2 = require("../@babel/runtime/helpers/toConsumableArray");
var _typeof2 = require("../@babel/runtime/helpers/typeof");
var e,
  t,
  _r36,
  n = Object.defineProperty,
  o = function o(e, t, r) {
    return function(e, t, r) {
      t in e ? n(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: r
      }) : e[t] = r;
    }(e, "symbol" != _typeof2(t) ? t + "" : t, r), r;
  },
  i = function i(e, t, r) {
    if (!t.has(e)) throw TypeError("Cannot " + r);
  },
  s = function s(e, t, r) {
    return i(e, t, "read from private field"), r ? r.call(e) : t.get(e);
  };
/**
 * @vue/shared v3.4.21
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 **/
function a(e, t) {
  var r = new Set(e.split(","));
  return t ? function(e) {
    return r.has(e.toLowerCase());
  } : function(e) {
    return r.has(e);
  };
}
var u = {},
  c = [],
  l = function l() {},
  f = function f() {
    return !1;
  },
  h = function h(e) {
    return 111 === e.charCodeAt(0) && 110 === e.charCodeAt(1) && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97);
  },
  d = function d(e) {
    return e.startsWith("onUpdate:");
  },
  p = Object.assign,
  g = function g(e, t) {
    var r = e.indexOf(t);
    r > -1 && e.splice(r, 1);
  },
  m = Object.prototype.hasOwnProperty,
  _ = function _(e, t) {
    return m.call(e, t);
  },
  v = Array.isArray,
  y = function y(e) {
    return "[object Map]" === A(e);
  },
  b = function b(e) {
    return "[object Set]" === A(e);
  },
  w = function w(e) {
    return "function" == typeof e;
  },
  S = function S(e) {
    return "string" == typeof e;
  },
  k = function k(e) {
    return "symbol" == _typeof2(e);
  },
  x = function x(e) {
    return null !== e && "object" == _typeof2(e);
  },
  E = function E(e) {
    return (x(e) || w(e)) && w(e.then) && w(e.catch);
  },
  I = Object.prototype.toString,
  A = function A(e) {
    return I.call(e);
  },
  T = function T(e) {
    return "[object Object]" === A(e);
  },
  O = function O(e) {
    return S(e) && "NaN" !== e && "-" !== e[0] && "" + parseInt(e, 10) === e;
  },
  C = a(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),
  P = function P(e) {
    var t = Object.create(null);
    return function(r) {
      return t[r] || (t[r] = e(r));
    };
  },
  R = /-(\w)/g,
  j = P(function(e) {
    return e.replace(R, function(e, t) {
      return t ? t.toUpperCase() : "";
    });
  }),
  L = /\B([A-Z])/g,
  B = P(function(e) {
    return e.replace(L, "-$1").toLowerCase();
  }),
  U = P(function(e) {
    return e.charAt(0).toUpperCase() + e.slice(1);
  }),
  z = P(function(e) {
    return e ? "on".concat(U(e)) : "";
  }),
  $ = function $(e, t) {
    return !Object.is(e, t);
  },
  D = function D(e, t) {
    for (var _r2 = 0; _r2 < e.length; _r2++) e[_r2](t);
  },
  F = function F(e) {
    var t = parseFloat(e);
    return isNaN(t) ? e : t;
  };

function N(e) {
  if (v(e)) {
    var _t2 = {};
    for (var _r3 = 0; _r3 < e.length; _r3++) {
      var _n2 = e[_r3],
        _o2 = S(_n2) ? H(_n2) : N(_n2);
      if (_o2)
        for (var _e2 in _o2) _t2[_e2] = _o2[_e2];
    }
    return _t2;
  }
  if (S(e) || x(e)) return e;
}
var M = /;(?![^(]*\))/g,
  q = /:([^]+)/,
  W = /\/\*[^]*?\*\//g;

function H(e) {
  var t = {};
  return e.replace(W, "").split(M).forEach(function(e) {
    if (e) {
      var _r4 = e.split(q);
      _r4.length > 1 && (t[_r4[0].trim()] = _r4[1].trim());
    }
  }), t;
}

function V(e) {
  var t = "";
  if (S(e)) t = e;
  else if (v(e))
    for (var _r5 = 0; _r5 < e.length; _r5++) {
      var _n3 = V(e[_r5]);
      _n3 && (t += _n3 + " ");
    } else if (x(e))
      for (var _r6 in e) e[_r6] && (t += _r6 + " ");
  return t.trim();
}
var K = function K(e, t) {
    return t && t.__v_isRef ? K(e, t.value) : y(t) ? _defineProperty2({}, "Map(".concat(t.size, ")"), _toConsumableArray2(t.entries()).reduce(function(e, _ref, n) {
      var _ref2 = _slicedToArray2(_ref, 2),
        t = _ref2[0],
        r = _ref2[1];
      return e[Z(t, n) + " =>"] = r, e;
    }, {})) : b(t) ? _defineProperty2({}, "Set(".concat(t.size, ")"), _toConsumableArray2(t.values()).map(function(e) {
      return Z(e);
    })) : k(t) ? Z(t) : !x(t) || v(t) || T(t) ? t : String(t);
  },
  Z = function Z(e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "";
    var r;
    return k(e) ? "Symbol(".concat(null != (r = e.description) ? r : t, ")") : e;
  };

function J(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
  var r;
  return function() {
    for (var _len = arguments.length, n = new Array(_len), _key = 0; _key < _len; _key++) {
      n[_key] = arguments[_key];
    }
    return e && (r = e.apply(t, n), e = null), r;
  };
}

function G(e, t) {
  if (!S(t)) return;
  var r = (t = t.replace(/\[(\d+)\]/g, ".$1")).split(".");
  var n = r[0];
  return e || (e = {}), 1 === r.length ? e[n] : G(e[n], r.slice(1).join("."));
}

function Y(e) {
  var t = {};
  return T(e) && Object.keys(e).sort().forEach(function(r) {
    var n = r;
    t[n] = e[n];
  }), Object.keys(t) ? t : e;
}
var Q = /:/g;
var X = encodeURIComponent;

function ee(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : X;
  var r = e ? Object.keys(e).map(function(r) {
    var n = e[r];
    return void 0 === _typeof2(n) || null === n ? n = "" : T(n) && (n = JSON.stringify(n)), t(r) + "=" + t(n);
  }).filter(function(e) {
    return e.length > 0;
  }).join("&") : null;
  return r ? "?".concat(r) : "";
}
var te = ["onInit", "onLoad", "onShow", "onHide", "onUnload", "onBackPress", "onPageScroll", "onTabItemTap", "onReachBottom", "onPullDownRefresh", "onShareTimeline", "onShareAppMessage", "onShareChat", "onAddToFavorites", "onSaveExitState", "onNavigationBarButtonTap", "onNavigationBarSearchInputClicked", "onNavigationBarSearchInputChanged", "onNavigationBarSearchInputConfirmed", "onNavigationBarSearchInputFocusChanged"];
var re = ["onShow", "onHide", "onLaunch", "onError", "onThemeChange", "onPageNotFound", "onUnhandledRejection", "onExit", "onInit", "onLoad", "onReady", "onUnload", "onResize", "onBackPress", "onPageScroll", "onTabItemTap", "onReachBottom", "onPullDownRefresh", "onShareTimeline", "onAddToFavorites", "onShareAppMessage", "onShareChat", "onSaveExitState", "onNavigationBarButtonTap", "onNavigationBarSearchInputClicked", "onNavigationBarSearchInputChanged", "onNavigationBarSearchInputConfirmed", "onNavigationBarSearchInputFocusChanged"],
  ne = function() {
    return {
      onPageScroll: 1,
      onShareAppMessage: 2,
      onShareTimeline: 4,
      onShareChat: 8
    };
  }();

function oe(e, t) {
  var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !0;
  return !(r && !w(t)) && (re.indexOf(e) > -1 || 0 === e.indexOf("on"));
}
var ie;
var se = [];
var ae = J(function(e, t) {
    return t(e);
  }),
  ue = function ue() {};
ue.prototype = {
  _id: 1,
  on: function on(e, t, r) {
    var n = this.e || (this.e = {});
    return (n[e] || (n[e] = [])).push({
      fn: t,
      ctx: r,
      _id: this._id
    }), this._id++;
  },
  once: function once(e, t, r) {
    var n = this;

    function o() {
      n.off(e, o), t.apply(r, arguments);
    }
    return o._ = t, this.on(e, o, r);
  },
  emit: function emit(e) {
    for (var t = [].slice.call(arguments, 1), r = ((this.e || (this.e = {}))[e] || []).slice(), n = 0, o = r.length; n < o; n++) r[n].fn.apply(r[n].ctx, t);
    return this;
  },
  off: function off(e, t) {
    var r = this.e || (this.e = {}),
      n = r[e],
      o = [];
    if (n && t) {
      for (var i = n.length - 1; i >= 0; i--)
        if (n[i].fn === t || n[i].fn._ === t || n[i]._id === t) {
          n.splice(i, 1);
          break;
        }
      o = n;
    }
    return o.length ? r[e] = o : delete r[e], this;
  }
};
var ce = ue;
var le = ["{", "}"];
var fe = /^(?:\d)+/,
  he = /^(?:\w)+/;
var de = Object.prototype.hasOwnProperty,
  pe = function pe(e, t) {
    return de.call(e, t);
  },
  ge = new( /*#__PURE__*/ function() {
    function _class() {
      _classCallCheck2(this, _class);
      this._caches = Object.create(null);
    }
    _createClass2(_class, [{
      key: "interpolate",
      value: function interpolate(e, t) {
        var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : le;
        if (!t) return [e];
        var n = this._caches[e];
        return n || (n = function(e, _ref5) {
            var _ref6 = _slicedToArray2(_ref5, 2),
              t = _ref6[0],
              r = _ref6[1];
            var n = [];
            var o = 0,
              i = "";
            for (; o < e.length;) {
              var _s2 = e[o++];
              if (_s2 === t) {
                i && n.push({
                  type: "text",
                  value: i
                }), i = "";
                var _t3 = "";
                for (_s2 = e[o++]; void 0 !== _s2 && _s2 !== r;) _t3 += _s2, _s2 = e[o++];
                var _a2 = _s2 === r,
                  _u2 = fe.test(_t3) ? "list" : _a2 && he.test(_t3) ? "named" : "unknown";
                n.push({
                  value: _t3,
                  type: _u2
                });
              } else i += _s2;
            }
            return i && n.push({
              type: "text",
              value: i
            }), n;
          }(e, r), this._caches[e] = n),
          function(e, t) {
            var r = [];
            var n = 0;
            var o = Array.isArray(t) ? "list" : (i = t, null !== i && "object" == _typeof2(i) ? "named" : "unknown");
            var i;
            if ("unknown" === o) return r;
            for (; n < e.length;) {
              var _i2 = e[n];
              switch (_i2.type) {
                case "text":
                  r.push(_i2.value);
                  break;
                case "list":
                  r.push(t[parseInt(_i2.value, 10)]);
                  break;
                case "named":
                  "named" === o && r.push(t[_i2.value]);
              }
              n++;
            }
            return r;
          }(n, t);
      }
    }]);
    return _class;
  }())();

function me(e, t) {
  if (!e) return;
  if (e = e.trim().replace(/_/g, "-"), t && t[e]) return e;
  if ("chinese" === (e = e.toLowerCase())) return "zh-Hans";
  if (0 === e.indexOf("zh")) return e.indexOf("-hans") > -1 ? "zh-Hans" : e.indexOf("-hant") > -1 ? "zh-Hant" : (r = e, ["-tw", "-hk", "-mo", "-cht"].find(function(e) {
    return -1 !== r.indexOf(e);
  }) ? "zh-Hant" : "zh-Hans");
  var r;
  var n = ["en", "fr", "es"];
  t && Object.keys(t).length > 0 && (n = Object.keys(t));
  var o = function(e, t) {
    return t.find(function(t) {
      return 0 === e.indexOf(t);
    });
  }(e, n);
  return o || void 0;
}
var _e = /*#__PURE__*/ function() {
  function _e(_ref7) {
    var e = _ref7.locale,
      t = _ref7.fallbackLocale,
      r = _ref7.messages,
      n = _ref7.watcher,
      o = _ref7.formater;
    _classCallCheck2(this, _e);
    this.locale = "en", this.fallbackLocale = "en", this.message = {}, this.messages = {}, this.watchers = [], t && (this.fallbackLocale = t), this.formater = o || ge, this.messages = r || {}, this.setLocale(e || "en"), n && this.watchLocale(n);
  }
  _createClass2(_e, [{
    key: "setLocale",
    value: function setLocale(e) {
      var _this = this;
      var t = this.locale;
      this.locale = me(e, this.messages) || this.fallbackLocale, this.messages[this.locale] || (this.messages[this.locale] = {}), this.message = this.messages[this.locale], t !== this.locale && this.watchers.forEach(function(e) {
        e(_this.locale, t);
      });
    }
  }, {
    key: "getLocale",
    value: function getLocale() {
      return this.locale;
    }
  }, {
    key: "watchLocale",
    value: function watchLocale(e) {
      var _this2 = this;
      var t = this.watchers.push(e) - 1;
      return function() {
        _this2.watchers.splice(t, 1);
      };
    }
  }, {
    key: "add",
    value: function add(e, t) {
      var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !0;
      var n = this.messages[e];
      n ? r ? Object.assign(n, t) : Object.keys(t).forEach(function(e) {
        pe(n, e) || (n[e] = t[e]);
      }) : this.messages[e] = t;
    }
  }, {
    key: "f",
    value: function f(e, t, r) {
      return this.formater.interpolate(e, t, r).join("");
    }
  }, {
    key: "t",
    value: function t(e, _t4, r) {
      var n = this.message;
      return "string" == typeof _t4 ? (_t4 = me(_t4, this.messages)) && (n = this.messages[_t4]) : r = _t4, pe(n, e) ? this.formater.interpolate(n[e], r).join("") : (console.warn("Cannot translate the value of keypath ".concat(e, ". Use the value of keypath as default.")), e);
    }
  }]);
  return _e;
}();

function ve(e) {
  return function() {
    try {
      return e.apply(e, arguments);
    } catch (Kd) {
      Kd = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(Kd);
      console.error(Kd);
    }
  };
}
var ye = 1;
var be = {};

function we(e, t, r) {
  if ("number" == typeof e) {
    var _n4 = be[e];
    if (_n4) return _n4.keepAlive || delete be[e], _n4.callback(t, r);
  }
  return t;
}
var Se = "success",
  ke = "fail",
  xe = "complete";

function Ee(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var _ref8 = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {},
    r = _ref8.beforeAll,
    n = _ref8.beforeSuccess;
  T(t) || (t = {});
  var _ref9 = function(e) {
      var t = {};
      for (var _r7 in e) {
        var _n5 = e[_r7];
        w(_n5) && (t[_r7] = ve(_n5), delete e[_r7]);
      }
      return t;
    }(t),
    o = _ref9.success,
    i = _ref9.fail,
    s = _ref9.complete,
    a = w(o),
    u = w(i),
    c = w(s),
    l = ye++;
  return function(e, t, r) {
    var n = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !1;
    be[e] = {
      name: t,
      keepAlive: n,
      callback: r
    };
  }(l, e, function(l) {
    (l = l || {}).errMsg = function(e, t) {
      return e && -1 !== e.indexOf(":fail") ? t + e.substring(e.indexOf(":fail")) : t + ":ok";
    }(l.errMsg, e), w(r) && r(l), l.errMsg === e + ":ok" ? (w(n) && n(l, t), a && o(l)) : u && i(l), c && s(l);
  }), l;
}
var Ie = "success",
  Ae = "fail",
  Te = "complete",
  Oe = {},
  Ce = {};

function Pe(e, t) {
  return function(r) {
    return e(r, t) || r;
  };
}

function Re(e, t, r) {
  var n = !1;
  for (var _o3 = 0; _o3 < e.length; _o3++) {
    var _i3 = e[_o3];
    if (n) n = Promise.resolve(Pe(_i3, r));
    else {
      var _e3 = _i3(t, r);
      if (E(_e3) && (n = Promise.resolve(_e3)), !1 === _e3) return {
        then: function then() {},
        catch: function _catch() {}
      };
    }
  }
  return n || {
    then: function then(e) {
      return e(t);
    },
    catch: function _catch() {}
  };
}

function je(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return [Ie, Ae, Te].forEach(function(r) {
    var n = e[r];
    if (!v(n)) return;
    var o = t[r];
    t[r] = function(e) {
      Re(n, e, t).then(function(e) {
        return w(o) && o(e) || e;
      });
    };
  }), t;
}

function Le(e, t) {
  var r = [];
  v(Oe.returnValue) && r.push.apply(r, _toConsumableArray2(Oe.returnValue));
  var n = Ce[e];
  return n && v(n.returnValue) && r.push.apply(r, _toConsumableArray2(n.returnValue)), r.forEach(function(e) {
    t = e(t) || t;
  }), t;
}

function Be(e) {
  var t = Object.create(null);
  Object.keys(Oe).forEach(function(e) {
    "returnValue" !== e && (t[e] = Oe[e].slice());
  });
  var r = Ce[e];
  return r && Object.keys(r).forEach(function(e) {
    "returnValue" !== e && (t[e] = (t[e] || []).concat(r[e]));
  }), t;
}

function Ue(e, t, r, n) {
  var o = Be(e);
  if (o && Object.keys(o).length) {
    if (v(o.invoke)) {
      return Re(o.invoke, r).then(function(r) {
        return t.apply(void 0, [je(Be(e), r)].concat(_toConsumableArray2(n)));
      });
    }
    return t.apply(void 0, [je(o, r)].concat(_toConsumableArray2(n)));
  }
  return t.apply(void 0, [r].concat(_toConsumableArray2(n)));
}

function ze(e, t) {
  return function() {
    var r = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    for (var _len2 = arguments.length, n = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
      n[_key2 - 1] = arguments[_key2];
    }
    return function(e) {
      return !(!T(e) || ![Se, ke, xe].find(function(t) {
        return w(e[t]);
      }));
    }(r) ? Le(e, Ue(e, t, p({}, r), n)) : Le(e, new Promise(function(o, i) {
      Ue(e, t, p({}, r, {
        success: o,
        fail: i
      }), n);
    }));
  };
}

function $e(e, t, r) {
  var n = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
  var o = t + ":fail";
  var i = "";
  return i = r ? 0 === r.indexOf(o) ? r : o + " " + r : o, delete n.errCode, we(e, p({
    errMsg: i
  }, n));
}

function De(e, t, r, n) {
  var o = function(e, t) {
    e[0];
  }(t);
  if (o) return o;
}

function Fe(e, t, r, n) {
  return function(r) {
    var o = Ee(e, r, n),
      i = De(0, [r]);
    return i ? $e(o, e, i) : t(r, {
      resolve: function resolve(t) {
        return function(e, t, r) {
          return we(e, p(r || {}, {
            errMsg: t + ":ok"
          }));
        }(o, e, t);
      },
      reject: function reject(t, r) {
        return $e(o, e, function(e) {
          return !e || S(e) ? e : e.stack ? ("undefined" != typeof globalThis && globalThis.harmonyChannel || console.error(e.message + "\n" + e.stack), e.message) : e;
        }(t), r);
      }
    });
  };
}

function Ne(e, t, r, n) {
  return function(e, t, r, n) {
    return function() {
      for (var _len3 = arguments.length, e = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
        e[_key3] = arguments[_key3];
      }
      var r = De(0, e);
      if (r) throw new Error(r);
      return t.apply(null, e);
    };
  }(0, t);
}
var Me = !1,
  qe = 0,
  We = 0;
var He = Ne(0, function(e, t) {
  if (0 === qe && function() {
      var e, t;
      var r, n, o;
      {
        var _i4 = (null === (e = wx.getWindowInfo) || void 0 === e ? void 0 : e.call(wx)) || wx.getSystemInfoSync(),
          _s3 = (null === (t = wx.getDeviceInfo) || void 0 === t ? void 0 : t.call(wx)) || wx.getSystemInfoSync();
        r = _i4.windowWidth, n = _i4.pixelRatio, o = _s3.platform;
      }
      qe = r, We = n, Me = "ios" === o;
    }(), 0 === (e = Number(e))) return 0;
  var r = e / 750 * (t || qe);
  return r < 0 && (r = -r), r = Math.floor(r + 1e-4), 0 === r && (r = 1 !== We && Me ? .5 : 1), e < 0 ? -r : r;
});

function Ve(e, t) {
  Object.keys(t).forEach(function(r) {
    w(t[r]) && (e[r] = function(e, t) {
      var r = t ? e ? e.concat(t) : v(t) ? t : [t] : e;
      return r ? function(e) {
        var t = [];
        for (var _r8 = 0; _r8 < e.length; _r8++) - 1 === t.indexOf(e[_r8]) && t.push(e[_r8]);
        return t;
      }(r) : r;
    }(e[r], t[r]));
  });
}

function Ke(e, t) {
  e && t && Object.keys(t).forEach(function(r) {
    var n = e[r],
      o = t[r];
    v(n) && w(o) && g(n, o);
  });
}
var Ze = Ne(0, function(e, t) {
    S(e) && T(t) ? Ve(Ce[e] || (Ce[e] = {}), t) : T(e) && Ve(Oe, e);
  }),
  Je = Ne(0, function(e, t) {
    S(e) ? T(t) ? Ke(Ce[e], t) : delete Ce[e] : T(e) && Ke(Oe, e);
  });
var Ge = new( /*#__PURE__*/ function() {
    function _class2() {
      _classCallCheck2(this, _class2);
      this.$emitter = new ce();
    }
    _createClass2(_class2, [{
      key: "on",
      value: function on(e, t) {
        return this.$emitter.on(e, t);
      }
    }, {
      key: "once",
      value: function once(e, t) {
        return this.$emitter.once(e, t);
      }
    }, {
      key: "off",
      value: function off(e, t) {
        e ? this.$emitter.off(e, t) : this.$emitter.e = {};
      }
    }, {
      key: "emit",
      value: function emit(e) {
        var _this$$emitter;
        for (var _len4 = arguments.length, t = new Array(_len4 > 1 ? _len4 - 1 : 0), _key4 = 1; _key4 < _len4; _key4++) {
          t[_key4 - 1] = arguments[_key4];
        }
        (_this$$emitter = this.$emitter).emit.apply(_this$$emitter, [e].concat(t));
      }
    }]);
    return _class2;
  }())(),
  Ye = Ne(0, function(e, t) {
    return Ge.on(e, t),
      function() {
        return Ge.off(e, t);
      };
  }),
  Qe = Ne(0, function(e, t) {
    return Ge.once(e, t),
      function() {
        return Ge.off(e, t);
      };
  }),
  Xe = Ne(0, function(e, t) {
    v(e) || (e = e ? [e] : []), e.forEach(function(e) {
      Ge.off(e, t);
    });
  }),
  et = Ne(0, function(e) {
    for (var _len5 = arguments.length, t = new Array(_len5 > 1 ? _len5 - 1 : 0), _key5 = 1; _key5 < _len5; _key5++) {
      t[_key5 - 1] = arguments[_key5];
    }
    Ge.emit.apply(Ge, [e].concat(t));
  });
var tt, rt, nt;

function ot(e) {
  try {
    return JSON.parse(e);
  } catch (Kd) {}
  return e;
}
var it = [];

function st(e, t) {
  it.forEach(function(r) {
    r(e, t);
  }), it.length = 0;
}
var at = ze(ut = "getPushClientId", function(e, t, r, n) {
  return Fe(e, t, 0, n);
}(ut, function(e, _ref10) {
  var t = _ref10.resolve,
    r = _ref10.reject;
  Promise.resolve().then(function() {
    void 0 === nt && (nt = !1, tt = "", rt = "uniPush is not enabled"), it.push(function(e, n) {
      e ? t({
        cid: e
      }) : r(n);
    }), void 0 !== tt && st(tt, rt);
  });
}, 0, ct));
var ut, ct;
var lt = [],
  ft = /^\$|__f__|getLocale|setLocale|sendNativeEvent|restoreGlobal|requireGlobal|getCurrentSubNVue|getMenuButtonBoundingClientRect|^report|interceptors|Interceptor$|getSubNVueById|requireNativePlugin|upx2px|rpx2px|hideKeyboard|canIUse|^create|Sync$|Manager$|base64ToArrayBuffer|arrayBufferToBase64|getDeviceInfo|getAppBaseInfo|getWindowInfo|getSystemSetting|getAppAuthorizeSetting/,
  ht = /^create|Manager$/,
  dt = ["createBLEConnection"],
  pt = ["request", "downloadFile", "uploadFile", "connectSocket"],
  gt = ["createBLEConnection"],
  mt = /^on|^off/;

function _t(e) {
  return ht.test(e) && -1 === dt.indexOf(e);
}

function vt(e) {
  return ft.test(e) && -1 === gt.indexOf(e);
}

function yt(e) {
  return -1 !== pt.indexOf(e);
}

function bt(e) {
  return !(_t(e) || vt(e) || function(e) {
    return mt.test(e) && "onPush" !== e;
  }(e));
}

function wt(e, t) {
  return bt(e) && w(t) ? function() {
    var r = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    for (var _len6 = arguments.length, n = new Array(_len6 > 1 ? _len6 - 1 : 0), _key6 = 1; _key6 < _len6; _key6++) {
      n[_key6 - 1] = arguments[_key6];
    }
    return w(r.success) || w(r.fail) || w(r.complete) ? Le(e, Ue(e, t, p({}, r), n)) : Le(e, new Promise(function(o, i) {
      Ue(e, t, p({}, r, {
        success: o,
        fail: i
      }), n);
    }));
  } : t;
}
Promise.prototype.finally || (Promise.prototype.finally = function(e) {
  var t = this.constructor;
  return this.then(function(r) {
    return t.resolve(e && e()).then(function() {
      return r;
    });
  }, function(r) {
    return t.resolve(e && e()).then(function() {
      throw r;
    });
  });
});
var St = ["success", "fail", "cancel", "complete"];
var kt = function kt() {
    var e = w(getApp) && getApp({
      allowDefault: !0
    });
    return e && e.$vm ? e.$vm.$locale : function() {
      var e;
      var t = "";
      {
        var _r9 = (null === (e = wx.getAppBaseInfo) || void 0 === e ? void 0 : e.call(wx)) || wx.getSystemInfoSync();
        t = me(_r9 && _r9.language ? _r9.language : "en") || "en";
      }
      return t;
    }();
  },
  xt = [];
"undefined" != typeof global && (global.getLocale = kt);
var Et;

function It() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : wx;
  return function(t, r) {
    Et = Et || e.getStorageSync("__DC_STAT_UUID"), Et || (Et = Date.now() + "" + Math.floor(1e7 * Math.random()), wx.setStorage({
      key: "__DC_STAT_UUID",
      data: Et
    })), r.deviceId = Et;
  };
}

function At(e, t) {
  if (e.safeArea) {
    var _r10 = e.safeArea;
    t.safeAreaInsets = {
      top: _r10.top,
      left: _r10.left,
      right: e.windowWidth - _r10.right,
      bottom: e.screenHeight - _r10.bottom
    };
  }
}

function Tt(e, t) {
  var r = "",
    n = "";
  switch (r = e.split(" ")[0] || t, n = e.split(" ")[1] || "", r = r.toLowerCase(), r) {
    case "harmony":
    case "ohos":
    case "openharmony":
      r = "harmonyos";
      break;
    case "iphone os":
      r = "ios";
      break;
    case "mac":
    case "darwin":
      r = "macos";
      break;
    case "windows_nt":
      r = "windows";
  }
  return {
    osName: r,
    osVersion: n
  };
}

function Ot(e, t) {
  var r = e.deviceType || "phone";
  {
    var _e4 = {
        ipad: "pad",
        windows: "pc",
        mac: "pc"
      },
      _n6 = Object.keys(_e4),
      _o4 = t.toLowerCase();
    for (var _t5 = 0; _t5 < _n6.length; _t5++) {
      var _i5 = _n6[_t5];
      if (-1 !== _o4.indexOf(_i5)) {
        r = _e4[_i5];
        break;
      }
    }
  }
  return r;
}

function Ct(e) {
  var t = e;
  return t && (t = t.toLowerCase()), t;
}

function Pt(e) {
  return kt ? kt() : e;
}

function Rt(e) {
  var t = e.hostName || "WeChat";
  return e.environment ? t = e.environment : e.host && e.host.env && (t = e.host.env), t;
}
var jt = {
    returnValue: function returnValue(e, t) {
      At(e, t), It()(e, t),
        function(e, t) {
          var _e$brand = e.brand,
            r = _e$brand === void 0 ? "" : _e$brand,
            _e$model = e.model,
            n = _e$model === void 0 ? "" : _e$model,
            _e$system = e.system,
            o = _e$system === void 0 ? "" : _e$system,
            _e$language = e.language,
            i = _e$language === void 0 ? "" : _e$language,
            s = e.theme,
            a = e.version,
            u = e.platform,
            c = e.fontSizeSetting,
            l = e.SDKVersion,
            f = e.pixelRatio,
            h = e.deviceOrientation,
            _Tt = Tt(o, u),
            d = _Tt.osName,
            g = _Tt.osVersion;
          var m = a,
            _ = Ot(e, n),
            v = Ct(r),
            y = Rt(e),
            b = h,
            w = f,
            S = l;
          var k = (i || "").replace(/_/g, "-"),
            x = {
              appId: "__UNI__9679241",
              appName: "uni-app变色龙ultra",
              appVersion: "1.0.0",
              appVersionCode: "100",
              appLanguage: Pt(k),
              uniCompileVersion: "4.87",
              uniCompilerVersion: "4.87",
              uniRuntimeVersion: "4.87",
              uniPlatform: "mp-weixin",
              deviceBrand: v,
              deviceModel: n,
              deviceType: _,
              devicePixelRatio: w,
              deviceOrientation: b,
              osName: d,
              osVersion: g,
              hostTheme: s,
              hostVersion: m,
              hostLanguage: k,
              hostName: y,
              hostSDKVersion: S,
              hostFontSizeSetting: c,
              windowTop: 0,
              windowBottom: 0,
              osLanguage: void 0,
              osTheme: void 0,
              ua: void 0,
              hostPackageName: void 0,
              browserName: void 0,
              browserVersion: void 0,
              isUniAppX: !1
            };
          p(t, x);
        }(e, t);
    }
  },
  Lt = jt,
  Bt = {
    args: function args(e, t) {
      var r = parseInt(e.current);
      if (isNaN(r)) return;
      var n = e.urls;
      if (!v(n)) return;
      var o = n.length;
      return o ? (r < 0 ? r = 0 : r >= o && (r = o - 1), r > 0 ? (t.current = n[r], t.urls = n.filter(function(e, t) {
        return !(t < r) || e !== n[r];
      })) : t.current = n[0], {
        indicator: !1,
        loop: !1
      }) : void 0;
    }
  },
  Ut = {
    args: function args(e, t) {
      t.alertText = e.title;
    }
  },
  zt = {
    returnValue: function returnValue(e, t) {
      var r = e.brand,
        n = e.model,
        _e$system2 = e.system,
        o = _e$system2 === void 0 ? "" : _e$system2,
        _e$platform = e.platform,
        i = _e$platform === void 0 ? "" : _e$platform;
      var s = Ot(e, n),
        a = Ct(r);
      It()(e, t);
      var _Tt2 = Tt(o, i),
        u = _Tt2.osName,
        c = _Tt2.osVersion;
      t = Y(p(t, {
        deviceType: s,
        deviceBrand: a,
        deviceModel: n,
        osName: u,
        osVersion: c
      }));
    }
  },
  $t = {
    returnValue: function returnValue(e, t) {
      var r = e.version,
        n = e.language,
        o = e.SDKVersion,
        i = e.theme;
      var s = Rt(e),
        a = (n || "").replace(/_/g, "-");
      var u = {
        hostVersion: r,
        hostLanguage: a,
        hostName: s,
        hostSDKVersion: o,
        hostTheme: i,
        appId: "__UNI__9679241",
        appName: "uni-app变色龙ultra",
        appVersion: "1.0.0",
        appVersionCode: "100",
        appLanguage: Pt(a),
        isUniAppX: !1,
        uniPlatform: "mp-weixin",
        uniCompileVersion: "4.87",
        uniCompilerVersion: "4.87",
        uniRuntimeVersion: "4.87"
      };
      p(t, u);
    }
  },
  Dt = {
    returnValue: function returnValue(e, t) {
      At(e, t), t = Y(p(t, {
        windowTop: 0,
        windowBottom: 0
      }));
    }
  },
  Ft = {
    args: function args(e) {
      var t = getApp({
        allowDefault: !0
      }) || {};
      t.$vm ? xo("onError", e, t.$vm.$) : (wx.$onErrorHandlers || (wx.$onErrorHandlers = []), wx.$onErrorHandlers.push(e));
    }
  },
  Nt = {
    args: function args(e) {
      var t = getApp({
        allowDefault: !0
      }) || {};
      if (t.$vm) {
        if (e.__weh) {
          var _r11 = t.$vm.$.onError;
          if (_r11) {
            var _t6 = _r11.indexOf(e.__weh);
            _t6 > -1 && _r11.splice(_t6, 1);
          }
        }
      } else {
        if (!wx.$onErrorHandlers) return;
        var _t7 = wx.$onErrorHandlers.findIndex(function(t) {
          return t === e;
        }); -
        1 !== _t7 && wx.$onErrorHandlers.splice(_t7, 1);
      }
    }
  },
  Mt = {
    args: function args() {
      if (wx.__uni_console__) {
        if (wx.__uni_console_warned__) return;
        wx.__uni_console_warned__ = !0, console.warn("开发模式下小程序日志回显会使用 socket 连接，为了避免冲突，建议使用 SocketTask 的方式去管理 WebSocket 或手动关闭日志回显功能。[详情](https://uniapp.dcloud.net.cn/tutorial/run/mp-log.html)");
      }
    }
  },
  qt = Mt,
  Wt = {
    $on: Ye,
    $off: Xe,
    $once: Qe,
    $emit: et,
    upx2px: He,
    rpx2px: He,
    interceptors: {},
    addInterceptor: Ze,
    removeInterceptor: Je,
    onCreateVueApp: function onCreateVueApp(e) {
      if (ie) return e(ie);
      se.push(e);
    },
    invokeCreateVueAppHook: function invokeCreateVueAppHook(e) {
      ie = e, se.forEach(function(t) {
        return t(e);
      });
    },
    getLocale: kt,
    setLocale: function setLocale(e) {
      var t = w(getApp) && getApp();
      if (!t) return !1;
      return t.$vm.$locale !== e && (t.$vm.$locale = e, xt.forEach(function(t) {
        return t({
          locale: e
        });
      }), !0);
    },
    onLocaleChange: function onLocaleChange(e) {
      -1 === xt.indexOf(e) && xt.push(e);
    },
    getPushClientId: at,
    onPushMessage: function onPushMessage(e) {
      -1 === lt.indexOf(e) && lt.push(e);
    },
    offPushMessage: function offPushMessage(e) {
      if (e) {
        var _t8 = lt.indexOf(e);
        _t8 > -1 && lt.splice(_t8, 1);
      } else lt.length = 0;
    },
    invokePushCallback: function invokePushCallback(e) {
      if ("enabled" === e.type) nt = !0;
      else if ("clientId" === e.type) tt = e.cid, rt = e.errMsg, st(tt, e.errMsg);
      else if ("pushMsg" === e.type) {
        var _t9 = {
          type: "receive",
          data: ot(e.message)
        };
        for (var _e5 = 0; _e5 < lt.length; _e5++) {
          if ((0, lt[_e5])(_t9), _t9.stopped) break;
        }
      } else "click" === e.type && lt.forEach(function(t) {
        t({
          type: "click",
          data: ot(e.message)
        });
      });
    },
    __f__: function __f__(e, t) {
      for (var _len7 = arguments.length, r = new Array(_len7 > 2 ? _len7 - 2 : 0), _key7 = 2; _key7 < _len7; _key7++) {
        r[_key7 - 2] = arguments[_key7];
      }
      t && r.push(t), console[e].apply(console, r);
    }
  };
var Ht = ["qy", "env", "error", "version", "lanDebug", "cloud", "serviceMarket", "router", "worklet", "__webpack_require_UNI_MP_PLUGIN__"],
  Vt = ["lanDebug", "router", "worklet"],
  Kt = wx.getLaunchOptionsSync ? wx.getLaunchOptionsSync() : null;

function Zt(e) {
  return (!Kt || 1154 !== Kt.scene || !Vt.includes(e)) && (Ht.indexOf(e) > -1 || "function" == typeof wx[e]);
}

function Jt() {
  var e = {};
  for (var _t10 in wx) Zt(_t10) && (e[_t10] = wx[_t10]);
  return "undefined" != typeof globalThis && "undefined" == typeof requireMiniProgram && (globalThis.wx = e), e;
}
var Gt = ["__route__", "__wxExparserNodeId__", "__wxWebviewId__"],
  Yt = (Qt = {
    oauth: ["weixin"],
    share: ["weixin"],
    payment: ["wxpay"],
    push: ["weixin"]
  }, function(_ref11) {
    var e = _ref11.service,
      t = _ref11.success,
      r = _ref11.fail,
      n = _ref11.complete;
    var o;
    Qt[e] ? (o = {
      errMsg: "getProvider:ok",
      service: e,
      provider: Qt[e]
    }, w(t) && t(o)) : (o = {
      errMsg: "getProvider:fail:服务[" + e + "]不存在"
    }, w(r) && r(o)), w(n) && n(o);
  });
var Qt;
var Xt = Jt();
Xt.canIUse("getAppBaseInfo") || (Xt.getAppBaseInfo = Xt.getSystemInfoSync), Xt.canIUse("getWindowInfo") || (Xt.getWindowInfo = Xt.getSystemInfoSync), Xt.canIUse("getDeviceInfo") || (Xt.getDeviceInfo = Xt.getSystemInfoSync);
var er = Xt.getAppBaseInfo && Xt.getAppBaseInfo();
er || (er = Xt.getSystemInfoSync());
var tr = er ? er.host : null,
  rr = tr && "SAAASDK" === tr.env ? Xt.miniapp.shareVideoMessage : Xt.shareVideoMessage;
var nr = Object.freeze({
  __proto__: null,
  createSelectorQuery: function createSelectorQuery() {
    var e = Xt.createSelectorQuery(),
      t = e.in;
    return e.in = function(e) {
      return e.$scope ? t.call(this, e.$scope) : t.call(this, function(e) {
        var t = Object.create(null);
        return Gt.forEach(function(r) {
          t[r] = e[r];
        }), t;
      }(e));
    }, e;
  },
  getProvider: Yt,
  shareVideoMessage: rr
});
var or = {
  args: function args(e, t) {
    e.compressedHeight && !t.compressHeight && (t.compressHeight = e.compressedHeight), e.compressedWidth && !t.compressWidth && (t.compressWidth = e.compressedWidth);
  }
};
var ir = Object.freeze({
  __proto__: null,
  compressImage: or,
  getAppAuthorizeSetting: {
    returnValue: function returnValue(e, t) {
      var r = e.locationReducedAccuracy;
      t.locationAccuracy = "unsupported", !0 === r ? t.locationAccuracy = "reduced" : !1 === r && (t.locationAccuracy = "full");
    }
  },
  getAppBaseInfo: $t,
  getDeviceInfo: zt,
  getSystemInfo: jt,
  getSystemInfoSync: Lt,
  getWindowInfo: Dt,
  offError: Nt,
  onError: Ft,
  onSocketMessage: qt,
  onSocketOpen: Mt,
  previewImage: Bt,
  redirectTo: {},
  showActionSheet: Ut
});
var sr = Jt();
var ar = function(e, t) {
  var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : wx;
  var n = function(e) {
    function t(e, t, r) {
      return function(o) {
        return t(n(e, o, r));
      };
    }

    function r(e, r) {
      var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
      var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
      var i = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : !1;
      if (T(r)) {
        var _s4 = !0 === i ? r : {};
        w(n) && (n = n(r, _s4) || {});
        for (var _a3 in r)
          if (_(n, _a3)) {
            var _t11 = n[_a3];
            w(_t11) && (_t11 = _t11(r[_a3], r, _s4)), _t11 ? S(_t11) ? _s4[_t11] = r[_a3] : T(_t11) && (_s4[_t11.name ? _t11.name : _a3] = _t11.value) : console.warn("\u5FAE\u4FE1\u5C0F\u7A0B\u5E8F ".concat(e, " \u6682\u4E0D\u652F\u6301 ").concat(_a3));
          } else if (-1 !== St.indexOf(_a3)) {
          var _n7 = r[_a3];
          w(_n7) && (_s4[_a3] = t(e, _n7, o));
        } else i || _(_s4, _a3) || (_s4[_a3] = r[_a3]);
        return _s4;
      }
      return w(r) && (w(n) && n(r, {}), r = t(e, r, o)), r;
    }

    function n(t, n, o) {
      var i = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !1;
      return w(e.returnValue) && (n = e.returnValue(t, n)), r(t, n, o, {}, i || !1);
    }
    return function(t, o) {
      var i = _(e, t);
      if (!i && "function" != typeof wx[t]) return o;
      var s = i || w(e.returnValue) || _t(t) || yt(t),
        a = i || w(o);
      if (!i && !o) return function() {
        console.error("\u5FAE\u4FE1\u5C0F\u7A0B\u5E8F \u6682\u4E0D\u652F\u6301".concat(t));
      };
      if (!s || !a) return o;
      var u = e[t];
      return function(e, o) {
        var i = u || {};
        w(u) && (i = u(e));
        var s = [e = r(t, e, i.args, i.returnValue)];
        void 0 !== o && s.push(o);
        var a = wx[i.name || t].apply(wx, s);
        return (_t(t) || yt(t)) && a && !a.__v_skip && (a.__v_skip = !0), vt(t) ? n(t, a, i.returnValue, _t(t)) : a;
      };
    };
  }(t);
  return new Proxy({}, {
    get: function get(t, o) {
      return _(t, o) ? t[o] : _(e, o) ? wt(o, e[o]) : _(Wt, o) ? wt(o, Wt[o]) : wt(o, n(o, r[o]));
    }
  });
}(nr, ir, sr);
var ur, cr;
var lr = /*#__PURE__*/ function() {
  function lr() {
    var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !1;
    _classCallCheck2(this, lr);
    this.detached = e, this._active = !0, this.effects = [], this.cleanups = [], this.parent = ur, !e && ur && (this.index = (ur.scopes || (ur.scopes = [])).push(this) - 1);
  }
  _createClass2(lr, [{
    key: "active",
    get: function get() {
      return this._active;
    }
  }, {
    key: "run",
    value: function run(e) {
      if (this._active) {
        var _t12 = ur;
        try {
          return ur = this, e();
        } finally {
          ur = _t12;
        }
      }
    }
  }, {
    key: "on",
    value: function on() {
      ur = this;
    }
  }, {
    key: "off",
    value: function off() {
      ur = this.parent;
    }
  }, {
    key: "stop",
    value: function stop(e) {
      if (this._active) {
        var _t13, _r12;
        for (_t13 = 0, _r12 = this.effects.length; _t13 < _r12; _t13++) this.effects[_t13].stop();
        for (_t13 = 0, _r12 = this.cleanups.length; _t13 < _r12; _t13++) this.cleanups[_t13]();
        if (this.scopes)
          for (_t13 = 0, _r12 = this.scopes.length; _t13 < _r12; _t13++) this.scopes[_t13].stop(!0);
        if (!this.detached && this.parent && !e) {
          var _e6 = this.parent.scopes.pop();
          _e6 && _e6 !== this && (this.parent.scopes[this.index] = _e6, _e6.index = this.index);
        }
        this.parent = void 0, this._active = !1;
      }
    }
  }]);
  return lr;
}();
var fr = /*#__PURE__*/ function() {
  function fr(e, t, r, n) {
    _classCallCheck2(this, fr);
    this.fn = e, this.trigger = t, this.scheduler = r, this.active = !0, this.deps = [], this._dirtyLevel = 4, this._trackId = 0, this._runnings = 0, this._shouldSchedule = !1, this._depsLength = 0,
      function(e) {
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : ur;
        t && t.active && t.effects.push(e);
      }(this, n);
  }
  _createClass2(fr, [{
    key: "dirty",
    get: function get() {
      if (2 === this._dirtyLevel || 3 === this._dirtyLevel) {
        this._dirtyLevel = 1, vr();
        for (var _e7 = 0; _e7 < this._depsLength; _e7++) {
          var _t14 = this.deps[_e7];
          if (_t14.computed && (_t14.computed.value, this._dirtyLevel >= 4)) break;
        }
        1 === this._dirtyLevel && (this._dirtyLevel = 0), yr();
      }
      return this._dirtyLevel >= 4;
    },
    set: function set(e) {
      this._dirtyLevel = e ? 4 : 0;
    }
  }, {
    key: "run",
    value: function run() {
      if (this._dirtyLevel = 0, !this.active) return this.fn();
      var e = gr,
        t = cr;
      try {
        return gr = !0, cr = this, this._runnings++, hr(this), this.fn();
      } finally {
        dr(this), this._runnings--, cr = t, gr = e;
      }
    }
  }, {
    key: "stop",
    value: function stop() {
      var e;
      this.active && (hr(this), dr(this), null == (e = this.onStop) || e.call(this), this.active = !1);
    }
  }]);
  return fr;
}();

function hr(e) {
  e._trackId++, e._depsLength = 0;
}

function dr(e) {
  if (e.deps.length > e._depsLength) {
    for (var _t15 = e._depsLength; _t15 < e.deps.length; _t15++) pr(e.deps[_t15], e);
    e.deps.length = e._depsLength;
  }
}

function pr(e, t) {
  var r = e.get(t);
  void 0 !== r && t._trackId !== r && (e.delete(t), 0 === e.size && e.cleanup());
}
var gr = !0,
  mr = 0;
var _r = [];

function vr() {
  _r.push(gr), gr = !1;
}

function yr() {
  var e = _r.pop();
  gr = void 0 === e || e;
}

function br() {
  mr++;
}

function wr() {
  for (mr--; !mr && kr.length;) kr.shift()();
}

function Sr(e, t, r) {
  if (t.get(e) !== e._trackId) {
    t.set(e, e._trackId);
    var _r13 = e.deps[e._depsLength];
    _r13 !== t ? (_r13 && pr(_r13, e), e.deps[e._depsLength++] = t) : e._depsLength++;
  }
}
var kr = [];

function xr(e, t, r) {
  br();
  var _iterator = _createForOfIteratorHelper2(e.keys()),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _n8 = _step.value;
      var _r14 = void 0;
      _n8._dirtyLevel < t && (null != _r14 ? _r14 : _r14 = e.get(_n8) === _n8._trackId) && (_n8._shouldSchedule || (_n8._shouldSchedule = 0 === _n8._dirtyLevel), _n8._dirtyLevel = t), _n8._shouldSchedule && (null != _r14 ? _r14 : _r14 = e.get(_n8) === _n8._trackId) && (_n8.trigger(), _n8._runnings && !_n8.allowRecurse || 2 === _n8._dirtyLevel || (_n8._shouldSchedule = !1, _n8.scheduler && kr.push(_n8.scheduler)));
    }
  } catch (err) {
    err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  wr();
}
var Er = function Er(e, t) {
    var r = new Map();
    return r.cleanup = e, r.computed = t, r;
  },
  Ir = new WeakMap(),
  Ar = Symbol(""),
  Tr = Symbol("");

function Or(e, t, r) {
  if (gr && cr) {
    var _t16 = Ir.get(e);
    _t16 || Ir.set(e, _t16 = new Map());
    var _n9 = _t16.get(r);
    _n9 || _t16.set(r, _n9 = Er(function() {
      return _t16.delete(r);
    })), Sr(cr, _n9);
  }
}

function Cr(e, t, r, n, o, i) {
  var s = Ir.get(e);
  if (!s) return;
  var a = [];
  if ("clear" === t) a = _toConsumableArray2(s.values());
  else if ("length" === r && v(e)) {
    var _e8 = Number(n);
    s.forEach(function(t, r) {
      ("length" === r || !k(r) && r >= _e8) && a.push(t);
    });
  } else switch (void 0 !== r && a.push(s.get(r)), t) {
    case "add":
      v(e) ? O(r) && a.push(s.get("length")) : (a.push(s.get(Ar)), y(e) && a.push(s.get(Tr)));
      break;
    case "delete":
      v(e) || (a.push(s.get(Ar)), y(e) && a.push(s.get(Tr)));
      break;
    case "set":
      y(e) && a.push(s.get(Ar));
  }
  br();
  var _iterator2 = _createForOfIteratorHelper2(a),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var _u3 = _step2.value;
      _u3 && xr(_u3, 4);
    }
  } catch (err) {
    err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  wr();
}
var Pr = a("__proto__,__v_isRef,__isVue"),
  Rr = new Set(Object.getOwnPropertyNames(Symbol).filter(function(e) {
    return "arguments" !== e && "caller" !== e;
  }).map(function(e) {
    return Symbol[e];
  }).filter(k)),
  jr = Lr();

function Lr() {
  var e = {};
  return ["includes", "indexOf", "lastIndexOf"].forEach(function(t) {
    e[t] = function() {
      var r = wn(this);
      for (var _t17 = 0, _o5 = this.length; _t17 < _o5; _t17++) Or(r, 0, _t17 + "");
      for (var _len8 = arguments.length, e = new Array(_len8), _key8 = 0; _key8 < _len8; _key8++) {
        e[_key8] = arguments[_key8];
      }
      var n = r[t].apply(r, e);
      return -1 === n || !1 === n ? r[t].apply(r, _toConsumableArray2(e.map(wn))) : n;
    };
  }), ["push", "pop", "shift", "unshift", "splice"].forEach(function(t) {
    e[t] = function() {
      vr(), br();
      for (var _len9 = arguments.length, e = new Array(_len9), _key9 = 0; _key9 < _len9; _key9++) {
        e[_key9] = arguments[_key9];
      }
      var r = wn(this)[t].apply(this, e);
      return wr(), yr(), r;
    };
  }), e;
}

function Br(e) {
  var t = wn(this);
  return Or(t, 0, e), t.hasOwnProperty(e);
}
var Ur = /*#__PURE__*/ function() {
  function Ur() {
    var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !1;
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
    _classCallCheck2(this, Ur);
    this._isReadonly = e, this._isShallow = t;
  }
  _createClass2(Ur, [{
    key: "get",
    value: function get(e, t, r) {
      var n = this._isReadonly,
        o = this._isShallow;
      if ("__v_isReactive" === t) return !n;
      if ("__v_isReadonly" === t) return n;
      if ("__v_isShallow" === t) return o;
      if ("__v_raw" === t) return r === (n ? o ? dn : hn : o ? fn : ln).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(r) ? e : void 0;
      var i = v(e);
      if (!n) {
        if (i && _(jr, t)) return Reflect.get(jr, t, r);
        if ("hasOwnProperty" === t) return Br;
      }
      var s = Reflect.get(e, t, r);
      return (k(t) ? Rr.has(t) : Pr(t)) ? s : (n || Or(e, 0, t), o ? s : Tn(s) ? i && O(t) ? s : s.value : x(s) ? n ? mn(s) : gn(s) : s);
    }
  }]);
  return Ur;
}();
var zr = /*#__PURE__*/ function(_Ur) {
  _inherits2(zr, _Ur);
  var _super = _createSuper2(zr);

  function zr() {
    var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !1;
    _classCallCheck2(this, zr);
    return _super.call(this, !1, e);
  }
  _createClass2(zr, [{
    key: "set",
    value: function set(e, t, r, n) {
      var o = e[t];
      if (!this._isShallow) {
        var _t18 = yn(o);
        if (bn(r) || yn(r) || (o = wn(o), r = wn(r)), !v(e) && Tn(o) && !Tn(r)) return !_t18 && (o.value = r, !0);
      }
      var i = v(e) && O(t) ? Number(t) < e.length : _(e, t),
        s = Reflect.set(e, t, r, n);
      return e === wn(n) && (i ? $(r, o) && Cr(e, "set", t, r) : Cr(e, "add", t, r)), s;
    }
  }, {
    key: "deleteProperty",
    value: function deleteProperty(e, t) {
      var r = _(e, t);
      e[t];
      var n = Reflect.deleteProperty(e, t);
      return n && r && Cr(e, "delete", t, void 0), n;
    }
  }, {
    key: "has",
    value: function has(e, t) {
      var r = Reflect.has(e, t);
      return k(t) && Rr.has(t) || Or(e, 0, t), r;
    }
  }, {
    key: "ownKeys",
    value: function ownKeys(e) {
      return Or(e, 0, v(e) ? "length" : Ar), Reflect.ownKeys(e);
    }
  }]);
  return zr;
}(Ur);
var $r = /*#__PURE__*/ function(_Ur2) {
  _inherits2($r, _Ur2);
  var _super2 = _createSuper2($r);

  function $r() {
    var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !1;
    _classCallCheck2(this, $r);
    return _super2.call(this, !0, e);
  }
  _createClass2($r, [{
    key: "set",
    value: function set(e, t) {
      return !0;
    }
  }, {
    key: "deleteProperty",
    value: function deleteProperty(e, t) {
      return !0;
    }
  }]);
  return $r;
}(Ur);
var Dr = new zr(),
  Fr = new $r(),
  Nr = new zr(!0),
  Mr = function Mr(e) {
    return e;
  },
  qr = function qr(e) {
    return Reflect.getPrototypeOf(e);
  };

function Wr(e, t) {
  var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !1;
  var n = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !1;
  var o = wn(e = e.__v_raw),
    i = wn(t);
  r || ($(t, i) && Or(o, 0, t), Or(o, 0, i));
  var _qr = qr(o),
    s = _qr.has,
    a = n ? Mr : r ? xn : kn;
  return s.call(o, t) ? a(e.get(t)) : s.call(o, i) ? a(e.get(i)) : void(e !== o && e.get(t));
}

function Hr(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
  var r = this.__v_raw,
    n = wn(r),
    o = wn(e);
  return t || ($(e, o) && Or(n, 0, e), Or(n, 0, o)), e === o ? r.has(e) : r.has(e) || r.has(o);
}

function Vr(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
  return e = e.__v_raw, !t && Or(wn(e), 0, Ar), Reflect.get(e, "size", e);
}

function Kr(e) {
  e = wn(e);
  var t = wn(this);
  return qr(t).has.call(t, e) || (t.add(e), Cr(t, "add", e, e)), this;
}

function Zr(e, t) {
  t = wn(t);
  var r = wn(this),
    _qr2 = qr(r),
    n = _qr2.has,
    o = _qr2.get;
  var i = n.call(r, e);
  i || (e = wn(e), i = n.call(r, e));
  var s = o.call(r, e);
  return r.set(e, t), i ? $(t, s) && Cr(r, "set", e, t) : Cr(r, "add", e, t), this;
}

function Jr(e) {
  var t = wn(this),
    _qr3 = qr(t),
    r = _qr3.has,
    n = _qr3.get;
  var o = r.call(t, e);
  o || (e = wn(e), o = r.call(t, e)), n && n.call(t, e);
  var i = t.delete(e);
  return o && Cr(t, "delete", e, void 0), i;
}

function Gr() {
  var e = wn(this),
    t = 0 !== e.size,
    r = e.clear();
  return t && Cr(e, "clear", void 0, void 0), r;
}

function Yr(e, t) {
  return function(r, n) {
    var o = this,
      i = o.__v_raw,
      s = wn(i),
      a = t ? Mr : e ? xn : kn;
    return !e && Or(s, 0, Ar), i.forEach(function(e, t) {
      return r.call(n, a(e), a(t), o);
    });
  };
}

function Qr(e, t, r) {
  return function() {
    var o = this.__v_raw,
      i = wn(o),
      s = y(i),
      a = "entries" === e || e === Symbol.iterator && s,
      u = "keys" === e && s,
      c = o[e].apply(o, arguments),
      l = r ? Mr : t ? xn : kn;
    return !t && Or(i, 0, u ? Tr : Ar), _defineProperty2({
      next: function next() {
        var _c$next = c.next(),
          e = _c$next.value,
          t = _c$next.done;
        return t ? {
          value: e,
          done: t
        } : {
          value: a ? [l(e[0]), l(e[1])] : l(e),
          done: t
        };
      }
    }, Symbol.iterator, function() {
      return this;
    });
  };
}

function Xr(e) {
  return function() {
    return "delete" !== e && ("clear" === e ? void 0 : this);
  };
}

function en() {
  var e = {
      get: function get(e) {
        return Wr(this, e);
      },
      get size() {
        return Vr(this);
      },
      has: Hr,
      add: Kr,
      set: Zr,
      delete: Jr,
      clear: Gr,
      forEach: Yr(!1, !1)
    },
    t = {
      get: function get(e) {
        return Wr(this, e, !1, !0);
      },
      get size() {
        return Vr(this);
      },
      has: Hr,
      add: Kr,
      set: Zr,
      delete: Jr,
      clear: Gr,
      forEach: Yr(!1, !0)
    },
    r = {
      get: function get(e) {
        return Wr(this, e, !0);
      },
      get size() {
        return Vr(this, !0);
      },
      has: function has(e) {
        return Hr.call(this, e, !0);
      },
      add: Xr("add"),
      set: Xr("set"),
      delete: Xr("delete"),
      clear: Xr("clear"),
      forEach: Yr(!0, !1)
    },
    n = {
      get: function get(e) {
        return Wr(this, e, !0, !0);
      },
      get size() {
        return Vr(this, !0);
      },
      has: function has(e) {
        return Hr.call(this, e, !0);
      },
      add: Xr("add"),
      set: Xr("set"),
      delete: Xr("delete"),
      clear: Xr("clear"),
      forEach: Yr(!0, !0)
    };
  return ["keys", "values", "entries", Symbol.iterator].forEach(function(o) {
    e[o] = Qr(o, !1, !1), r[o] = Qr(o, !0, !1), t[o] = Qr(o, !1, !0), n[o] = Qr(o, !0, !0);
  }), [e, r, t, n];
}
var _en = en(),
  _en2 = _slicedToArray2(_en, 4),
  tn = _en2[0],
  rn = _en2[1],
  nn = _en2[2],
  on = _en2[3];

function sn(e, t) {
  var r = t ? e ? on : nn : e ? rn : tn;
  return function(t, n, o) {
    return "__v_isReactive" === n ? !e : "__v_isReadonly" === n ? e : "__v_raw" === n ? t : Reflect.get(_(r, n) && n in t ? r : t, n, o);
  };
}
var an = {
    get: sn(!1, !1)
  },
  un = {
    get: sn(!1, !0)
  },
  cn = {
    get: sn(!0, !1)
  },
  ln = new WeakMap(),
  fn = new WeakMap(),
  hn = new WeakMap(),
  dn = new WeakMap();

function pn(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : function(e) {
    switch (e) {
      case "Object":
      case "Array":
        return 1;
      case "Map":
      case "Set":
      case "WeakMap":
      case "WeakSet":
        return 2;
      default:
        return 0;
    }
  }(function(e) {
    return A(e).slice(8, -1);
  }(e));
}

function gn(e) {
  return yn(e) ? e : _n(e, !1, Dr, an, ln);
}

function mn(e) {
  return _n(e, !0, Fr, cn, hn);
}

function _n(e, t, r, n, o) {
  if (!x(e)) return e;
  if (e.__v_raw && (!t || !e.__v_isReactive)) return e;
  var i = o.get(e);
  if (i) return i;
  var s = pn(e);
  if (0 === s) return e;
  var a = new Proxy(e, 2 === s ? n : r);
  return o.set(e, a), a;
}

function vn(e) {
  return yn(e) ? vn(e.__v_raw) : !(!e || !e.__v_isReactive);
}

function yn(e) {
  return !(!e || !e.__v_isReadonly);
}

function bn(e) {
  return !(!e || !e.__v_isShallow);
}

function wn(e) {
  var t = e && e.__v_raw;
  return t ? wn(t) : e;
}

function Sn(e) {
  return Object.isExtensible(e) && function(e, t, r) {
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !1,
      value: r
    });
  }(e, "__v_skip", !0), e;
}
var kn = function kn(e) {
    return x(e) ? gn(e) : e;
  },
  xn = function xn(e) {
    return x(e) ? mn(e) : e;
  };
var En = /*#__PURE__*/ function() {
  function En(e, t, r, n) {
    var _this3 = this;
    _classCallCheck2(this, En);
    this.getter = e, this._setter = t, this.dep = void 0, this.__v_isRef = !0, this.__v_isReadonly = !1, this.effect = new fr(function() {
      return e(_this3._value);
    }, function() {
      return An(_this3, 2 === _this3.effect._dirtyLevel ? 2 : 3);
    }), this.effect.computed = this, this.effect.active = this._cacheable = !n, this.__v_isReadonly = r;
  }
  _createClass2(En, [{
    key: "value",
    get: function get() {
      var e = wn(this);
      return e._cacheable && !e.effect.dirty || !$(e._value, e._value = e.effect.run()) || An(e, 4), In(e), e.effect._dirtyLevel >= 2 && An(e, 2), e._value;
    },
    set: function set(e) {
      this._setter(e);
    }
  }, {
    key: "_dirty",
    get: function get() {
      return this.effect.dirty;
    },
    set: function set(e) {
      this.effect.dirty = e;
    }
  }]);
  return En;
}();

function In(e) {
  var t;
  gr && cr && (e = wn(e), Sr(cr, null != (t = e.dep) ? t : e.dep = Er(function() {
    return e.dep = void 0;
  }, e instanceof En ? e : void 0)));
}

function An(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 4;
  var r = arguments.length > 2 ? arguments[2] : undefined;
  var n = (e = wn(e)).dep;
  n && xr(n, t);
}

function Tn(e) {
  return !(!e || !0 !== e.__v_isRef);
}

function On(e) {
  return Cn(e, !1);
}

function Cn(e, t) {
  return Tn(e) ? e : new Pn(e, t);
}
var Pn = /*#__PURE__*/ function() {
  function Pn(e, t) {
    _classCallCheck2(this, Pn);
    this.__v_isShallow = t, this.dep = void 0, this.__v_isRef = !0, this._rawValue = t ? e : wn(e), this._value = t ? e : kn(e);
  }
  _createClass2(Pn, [{
    key: "value",
    get: function get() {
      return In(this), this._value;
    },
    set: function set(e) {
      var t = this.__v_isShallow || bn(e) || yn(e);
      e = t ? e : wn(e), $(e, this._rawValue) && (this._rawValue = e, this._value = t ? e : kn(e), An(this, 4));
    }
  }]);
  return Pn;
}();

function Rn(e) {
  return Tn(e) ? e.value : e;
}
var jn = {
  get: function get(e, t, r) {
    return Rn(Reflect.get(e, t, r));
  },
  set: function set(e, t, r, n) {
    var o = e[t];
    return Tn(o) && !Tn(r) ? (o.value = r, !0) : Reflect.set(e, t, r, n);
  }
};

function Ln(e) {
  return vn(e) ? e : new Proxy(e, jn);
}

function Bn(e, t, r, n) {
  try {
    return n ? e.apply(void 0, _toConsumableArray2(n)) : e();
  } catch (o) {
    zn(o, t, r);
  }
}

function Un(e, t, r, n) {
  if (w(e)) {
    var _o6 = Bn(e, t, r, n);
    return _o6 && E(_o6) && _o6.catch(function(e) {
      zn(e, t, r);
    }), _o6;
  }
  var o = [];
  for (var _i6 = 0; _i6 < e.length; _i6++) o.push(Un(e[_i6], t, r, n));
  return o;
}

function zn(e, t, r) {
  var n = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !0;
  var o = t ? t.vnode : null;
  if (t) {
    var _n10 = t.parent;
    var _o7 = t.proxy,
      _i7 = "https://vuejs.org/error-reference/#runtime-".concat(r);
    for (; _n10;) {
      var _t19 = _n10.ec;
      if (_t19)
        for (var _r15 = 0; _r15 < _t19.length; _r15++)
          if (!1 === _t19[_r15](e, _o7, _i7)) return;
      _n10 = _n10.parent;
    }
    var _s5 = t.appContext.config.errorHandler;
    if (_s5) return void Bn(_s5, null, 10, [e, _o7, _i7]);
  }
  $n(e, r, o, n);
}

function $n(e, t, r) {
  var n = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !0;
  console.error(e);
}
var Dn = !1,
  Fn = !1;
var Nn = [];
var Mn = 0;
var qn = [];
var Wn = null,
  Hn = 0;
var Vn = Promise.resolve();
var Kn = null;

function Zn(e) {
  var t = Kn || Vn;
  return e ? t.then(this ? e.bind(this) : e) : t;
}

function Jn(e) {
  Nn.length && Nn.includes(e, Dn && e.allowRecurse ? Mn + 1 : Mn) || (null == e.id ? Nn.push(e) : Nn.splice(function(e) {
    var t = Mn + 1,
      r = Nn.length;
    for (; t < r;) {
      var _n11 = t + r >>> 1,
        _o8 = Nn[_n11],
        _i8 = Xn(_o8);
      _i8 < e || _i8 === e && _o8.pre ? t = _n11 + 1 : r = _n11;
    }
    return t;
  }(e.id), 0, e), Gn());
}

function Gn() {
  Dn || Fn || (Fn = !0, Kn = Vn.then(to));
}

function Yn(e) {
  v(e) ? qn.push.apply(qn, _toConsumableArray2(e)) : Wn && Wn.includes(e, e.allowRecurse ? Hn + 1 : Hn) || qn.push(e), Gn();
}

function Qn(e, t) {
  var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : Dn ? Mn + 1 : 0;
  for (; r < Nn.length; r++) {
    var _e9 = Nn[r];
    _e9 && _e9.pre && (Nn.splice(r, 1), r--, _e9());
  }
}
var Xn = function Xn(e) {
    return null == e.id ? 1 / 0 : e.id;
  },
  eo = function eo(e, t) {
    var r = Xn(e) - Xn(t);
    if (0 === r) {
      if (e.pre && !t.pre) return -1;
      if (t.pre && !e.pre) return 1;
    }
    return r;
  };

function to(e) {
  Fn = !1, Dn = !0, Nn.sort(eo);
  try {
    for (Mn = 0; Mn < Nn.length; Mn++) {
      var _e10 = Nn[Mn];
      _e10 && !1 !== _e10.active && Bn(_e10, null, 14);
    }
  } finally {
    Mn = 0, Nn.length = 0,
      function(e) {
        if (qn.length) {
          var _Wn;
          var _e11 = _toConsumableArray2(new Set(qn)).sort(function(e, t) {
            return Xn(e) - Xn(t);
          });
          if (qn.length = 0, Wn) return void(_Wn = Wn).push.apply(_Wn, _toConsumableArray2(_e11));
          for (Wn = _e11, Hn = 0; Hn < Wn.length; Hn++) Wn[Hn]();
          Wn = null, Hn = 0;
        }
      }(), Dn = !1, Kn = null, (Nn.length || qn.length) && to();
  }
}

function ro(e, t) {
  if (e.isUnmounted) return;
  var n = e.vnode.props || u;
  for (var _len10 = arguments.length, r = new Array(_len10 > 2 ? _len10 - 2 : 0), _key10 = 2; _key10 < _len10; _key10++) {
    r[_key10 - 2] = arguments[_key10];
  }
  var o = r;
  var i = t.startsWith("update:"),
    s = i && t.slice(7);
  if (s && s in n) {
    var _e12 = "".concat("modelValue" === s ? "model" : s, "Modifiers"),
      _ref3 = n[_e12] || u,
      _t20 = _ref3.number,
      _i9 = _ref3.trim;
    _i9 && (o = r.map(function(e) {
      return S(e) ? e.trim() : e;
    })), _t20 && (o = r.map(F));
  }
  var a,
    c = n[a = z(t)] || n[a = z(j(t))];
  !c && i && (c = n[a = z(B(t))]), c && Un(c, e, 6, o);
  var l = n[a + "Once"];
  if (l) {
    if (e.emitted) {
      if (e.emitted[a]) return;
    } else e.emitted = {};
    e.emitted[a] = !0, Un(l, e, 6, o);
  }
}

function no(e, t) {
  var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !1;
  var n = t.emitsCache,
    o = n.get(e);
  if (void 0 !== o) return o;
  var i = e.emits;
  var s = {},
    a = !1;
  if (!w(e)) {
    var _n12 = function _n12(e) {
      var r = no(e, t, !0);
      r && (a = !0, p(s, r));
    };
    !r && t.mixins.length && t.mixins.forEach(_n12), e.extends && _n12(e.extends), e.mixins && e.mixins.forEach(_n12);
  }
  return i || a ? (v(i) ? i.forEach(function(e) {
    return s[e] = null;
  }) : p(s, i), x(e) && n.set(e, s), s) : (x(e) && n.set(e, null), null);
}

function oo(e, t) {
  return !(!e || !h(t)) && (t = t.slice(2).replace(/Once$/, ""), _(e, t[0].toLowerCase() + t.slice(1)) || _(e, B(t)) || _(e, t));
}
var io = null;

function so(e) {
  var t = io;
  return io = e, e && e.type.__scopeId, t;
}

function ao(e, t) {
  return e && (e[t] || e[j(t)] || e[U(j(t))]);
}
var uo = {};

function co(e, t, r) {
  return lo(e, t, r);
}

function lo(e, t) {
  var _ref4 = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : u,
    r = _ref4.immediate,
    n = _ref4.deep,
    o = _ref4.flush,
    i = _ref4.once,
    s = _ref4.onTrack,
    a = _ref4.onTrigger;
  if (t && i) {
    var _e13 = t;
    t = function t() {
      _e13.apply(void 0, arguments), E();
    };
  }
  var c = hi,
    f = function f(e) {
      return !0 === n ? e : po(e, !1 === n ? 1 : void 0);
    };
  var h,
    d,
    p = !1,
    m = !1;
  if (Tn(e) ? (h = function h() {
      return e.value;
    }, p = bn(e)) : vn(e) ? (h = function h() {
      return f(e);
    }, p = !0) : v(e) ? (m = !0, p = e.some(function(e) {
      return vn(e) || bn(e);
    }), h = function h() {
      return e.map(function(e) {
        return Tn(e) ? e.value : vn(e) ? f(e) : w(e) ? Bn(e, c, 2) : void 0;
      });
    }) : h = w(e) ? t ? function() {
      return Bn(e, c, 2);
    } : function() {
      return d && d(), Un(e, c, 3, [_]);
    } : l, t && n) {
    var _e14 = h;
    h = function h() {
      return po(_e14());
    };
  }
  var _ = function _(e) {
      d = k.onStop = function() {
        Bn(e, c, 4), d = k.onStop = void 0;
      };
    },
    y = m ? new Array(e.length).fill(uo) : uo;
  var b = function b() {
    if (k.active && k.dirty)
      if (t) {
        var _e15 = k.run();
        (n || p || (m ? _e15.some(function(e, t) {
          return $(e, y[t]);
        }) : $(_e15, y))) && (d && d(), Un(t, c, 3, [_e15, y === uo ? void 0 : m && y[0] === uo ? [] : y, _]), y = _e15);
      } else k.run();
  };
  var S;
  b.allowRecurse = !!t, "sync" === o ? S = b : "post" === o ? S = function S() {
    return ai(b, c && c.suspense);
  } : (b.pre = !0, c && (b.id = c.uid), S = function S() {
    return Jn(b);
  });
  var k = new fr(h, l, S),
    x = ur,
    E = function E() {
      k.stop(), x && g(x.effects, k);
    };
  return t ? r ? b() : y = k.run() : "post" === o ? ai(k.run.bind(k), c && c.suspense) : k.run(), E;
}

function fo(e, t, r) {
  var n = this.proxy,
    o = S(e) ? e.includes(".") ? ho(n, e) : function() {
      return n[e];
    } : e.bind(n, n);
  var i;
  w(t) ? i = t : (i = t.handler, r = t);
  var s = mi(this),
    a = lo(o, i.bind(n), r);
  return s(), a;
}

function ho(e, t) {
  var r = t.split(".");
  return function() {
    var t = e;
    for (var _e16 = 0; _e16 < r.length && t; _e16++) t = t[r[_e16]];
    return t;
  };
}

function po(e, t) {
  var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
  var n = arguments.length > 3 ? arguments[3] : undefined;
  if (!x(e) || e.__v_skip) return e;
  if (t && t > 0) {
    if (r >= t) return e;
    r++;
  }
  if ((n = n || new Set()).has(e)) return e;
  if (n.add(e), Tn(e)) po(e.value, t, r, n);
  else if (v(e))
    for (var _o9 = 0; _o9 < e.length; _o9++) po(e[_o9], t, r, n);
  else if (b(e) || y(e)) e.forEach(function(e) {
    po(e, t, r, n);
  });
  else if (T(e))
    for (var _o10 in e) po(e[_o10], t, r, n);
  return e;
}

function go() {
  return {
    app: null,
    config: {
      isNativeTag: f,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: Object.create(null),
    optionsCache: new WeakMap(),
    propsCache: new WeakMap(),
    emitsCache: new WeakMap()
  };
}
var mo = 0;
var _o = null;

function vo(e, t) {
  if (hi) {
    var _r16 = hi.provides;
    var _n13 = hi.parent && hi.parent.provides;
    _n13 === _r16 && (_r16 = hi.provides = Object.create(_n13)), _r16[e] = t, "app" === hi.type.mpType && hi.appContext.app.provide(e, t);
  } else;
}

function yo(e, t) {
  var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !1;
  var n = hi || io;
  if (n || _o) {
    var _o11 = n ? null == n.parent ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : _o._context.provides;
    if (_o11 && e in _o11) return _o11[e];
    if (arguments.length > 1) return r && w(t) ? t.call(n && n.proxy) : t;
  }
}
/*! #__NO_SIDE_EFFECTS__ */
function bo(e, t) {
  So(e, "a", t);
}

function wo(e, t) {
  So(e, "da", t);
}

function So(e, t) {
  var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : hi;
  var n = e.__wdc || (e.__wdc = function() {
    var t = r;
    for (; t;) {
      if (t.isDeactivated) return;
      t = t.parent;
    }
    return e();
  });
  if (xo(t, n, r), r) {
    var _e17 = r.parent;
    for (; _e17 && _e17.parent;) _e17.parent.vnode.type.__isKeepAlive && ko(n, t, r, _e17), _e17 = _e17.parent;
  }
}

function ko(e, t, r, n) {
  var o = xo(t, e, n, !0);
  Po(function() {
    g(n[t], o);
  }, r);
}

function xo(e, t) {
  var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : hi;
  var n = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !1;
  if (r) {
    (function(e) {
      return te.indexOf(e) > -1;
    })(e) && (r = r.root);
    var _o12 = r[e] || (r[e] = []),
      _i10 = t.__weh || (t.__weh = function() {
        if (r.isUnmounted) return;
        vr();
        for (var _len11 = arguments.length, n = new Array(_len11), _key11 = 0; _key11 < _len11; _key11++) {
          n[_key11] = arguments[_key11];
        }
        var o = mi(r),
          i = Un(t, r, e, n);
        return o(), yr(), i;
      });
    return n ? _o12.unshift(_i10) : _o12.push(_i10), _i10;
  }
}
var Eo = function Eo(e) {
    return function(t) {
      var r = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : hi;
      return (!yi || "sp" === e) && xo(e, function() {
        return t.apply(void 0, arguments);
      }, r);
    };
  },
  Io = Eo("bm"),
  Ao = Eo("m"),
  To = Eo("bu"),
  Oo = Eo("u"),
  Co = Eo("bum"),
  Po = Eo("um"),
  Ro = Eo("sp"),
  jo = Eo("rtg"),
  Lo = Eo("rtc");

function Bo(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : hi;
  xo("ec", e, t);
}
var Uo = function Uo(e) {
  return e ? vi(e) ? ki(e) || e.proxy : Uo(e.parent) : null;
};
var zo = p(Object.create(null), {
    $: function $(e) {
      return e;
    },
    $el: function $el(e) {
      return e.__$el || (e.__$el = {});
    },
    $data: function $data(e) {
      return e.data;
    },
    $props: function $props(e) {
      return e.props;
    },
    $attrs: function $attrs(e) {
      return e.attrs;
    },
    $slots: function $slots(e) {
      return e.slots;
    },
    $refs: function $refs(e) {
      return e.refs;
    },
    $parent: function $parent(e) {
      return Uo(e.parent);
    },
    $root: function $root(e) {
      return Uo(e.root);
    },
    $emit: function $emit(e) {
      return e.emit;
    },
    $options: function $options(e) {
      return Ho(e);
    },
    $forceUpdate: function $forceUpdate(e) {
      return e.f || (e.f = function() {
        e.effect.dirty = !0, Jn(e.update);
      });
    },
    $watch: function $watch(e) {
      return fo.bind(e);
    }
  }),
  $o = function $o(e, t) {
    return e !== u && !e.__isScriptSetup && _(e, t);
  },
  Do = {
    get: function get(_ref12, t) {
      var e = _ref12._;
      var r = e.ctx,
        n = e.setupState,
        o = e.data,
        i = e.props,
        s = e.accessCache,
        a = e.type,
        c = e.appContext;
      var l;
      if ("$" !== t[0]) {
        var _a4 = s[t];
        if (void 0 !== _a4) switch (_a4) {
          case 1:
            return n[t];
          case 2:
            return o[t];
          case 4:
            return r[t];
          case 3:
            return i[t];
        } else {
          if ($o(n, t)) return s[t] = 1, n[t];
          if (o !== u && _(o, t)) return s[t] = 2, o[t];
          if ((l = e.propsOptions[0]) && _(l, t)) return s[t] = 3, i[t];
          if (r !== u && _(r, t)) return s[t] = 4, r[t];
          No && (s[t] = 0);
        }
      }
      var f = zo[t];
      var h, d;
      return f ? ("$attrs" === t && Or(e, 0, t), f(e)) : (h = a.__cssModules) && (h = h[t]) ? h : r !== u && _(r, t) ? (s[t] = 4, r[t]) : (d = c.config.globalProperties, _(d, t) ? d[t] : void 0);
    },
    set: function set(_ref13, t, r) {
      var e = _ref13._;
      var n = e.data,
        o = e.setupState,
        i = e.ctx;
      return $o(o, t) ? (o[t] = r, !0) : n !== u && _(n, t) ? (n[t] = r, !0) : !_(e.props, t) && ("$" !== t[0] || !(t.slice(1) in e)) && (i[t] = r, !0);
    },
    has: function has(_ref14, s) {
      var _ref14$_ = _ref14._,
        e = _ref14$_.data,
        t = _ref14$_.setupState,
        r = _ref14$_.accessCache,
        n = _ref14$_.ctx,
        o = _ref14$_.appContext,
        i = _ref14$_.propsOptions;
      var a;
      return !!r[s] || e !== u && _(e, s) || $o(t, s) || (a = i[0]) && _(a, s) || _(n, s) || _(zo, s) || _(o.config.globalProperties, s);
    },
    defineProperty: function defineProperty(e, t, r) {
      return null != r.get ? e._.accessCache[t] = 0 : _(r, "value") && this.set(e, t, r.value, null), Reflect.defineProperty(e, t, r);
    }
  };

function Fo(e) {
  return v(e) ? e.reduce(function(e, t) {
    return e[t] = null, e;
  }, {}) : e;
}
var No = !0;

function Mo(e) {
  var t = Ho(e),
    r = e.proxy,
    n = e.ctx;
  No = !1, t.beforeCreate && qo(t.beforeCreate, e, "bc");
  var o = t.data,
    i = t.computed,
    s = t.methods,
    a = t.watch,
    u = t.provide,
    c = t.inject,
    f = t.created,
    h = t.beforeMount,
    d = t.mounted,
    p = t.beforeUpdate,
    g = t.updated,
    m = t.activated,
    _ = t.deactivated,
    y = t.beforeDestroy,
    b = t.beforeUnmount,
    S = t.destroyed,
    k = t.unmounted,
    E = t.render,
    I = t.renderTracked,
    A = t.renderTriggered,
    T = t.errorCaptured,
    O = t.serverPrefetch,
    C = t.expose,
    P = t.inheritAttrs,
    R = t.components,
    j = t.directives,
    L = t.filters;
  if (c && function(e, t) {
      var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : l;
      v(e) && (e = Jo(e));
      var _loop = function _loop() {
        var r = e[_n14];
        var o;
        o = x(r) ? "default" in r ? yo(r.from || _n14, r.default, !0) : yo(r.from || _n14) : yo(r), Tn(o) ? Object.defineProperty(t, _n14, {
          enumerable: !0,
          configurable: !0,
          get: function get() {
            return o.value;
          },
          set: function set(e) {
            return o.value = e;
          }
        }) : t[_n14] = o;
      };
      for (var _n14 in e) {
        _loop();
      }
    }(c, n, null), s)
    for (var _l2 in s) {
      var _e18 = s[_l2];
      w(_e18) && (n[_l2] = _e18.bind(r));
    }
  if (o) {
    var _t21 = o.call(r, r);
    x(_t21) && (e.data = gn(_t21));
  }
  if (No = !0, i) {
    var _loop2 = function _loop2() {
      var e = i[_v2],
        t = w(e) ? e.bind(r, r) : w(e.get) ? e.get.bind(r, r) : l,
        o = !w(e) && w(e.set) ? e.set.bind(r) : l,
        s = xi({
          get: t,
          set: o
        });
      Object.defineProperty(n, _v2, {
        enumerable: !0,
        configurable: !0,
        get: function get() {
          return s.value;
        },
        set: function set(e) {
          return s.value = e;
        }
      });
    };
    for (var _v2 in i) {
      _loop2();
    }
  }
  if (a)
    for (var _l3 in a) Wo(a[_l3], n, r, _l3);

  function B(e, t) {
    v(t) ? t.forEach(function(t) {
      return e(t.bind(r));
    }) : t && e(t.bind(r));
  }
  if (function() {
      if (u) {
        var _e19 = w(u) ? u.call(r) : u;
        Reflect.ownKeys(_e19).forEach(function(t) {
          vo(t, _e19[t]);
        });
      }
    }(), f && qo(f, e, "c"), B(Io, h), B(Ao, d), B(To, p), B(Oo, g), B(bo, m), B(wo, _), B(Bo, T), B(Lo, I), B(jo, A), B(Co, b), B(Po, k), B(Ro, O), v(C))
    if (C.length) {
      var _t22 = e.exposed || (e.exposed = {});
      C.forEach(function(e) {
        Object.defineProperty(_t22, e, {
          get: function get() {
            return r[e];
          },
          set: function set(t) {
            return r[e] = t;
          }
        });
      });
    } else e.exposed || (e.exposed = {});
  E && e.render === l && (e.render = E), null != P && (e.inheritAttrs = P), R && (e.components = R), j && (e.directives = j), e.ctx.$onApplyOptions && e.ctx.$onApplyOptions(t, e, r);
}

function qo(e, t, r) {
  Un(v(e) ? e.map(function(e) {
    return e.bind(t.proxy);
  }) : e.bind(t.proxy), t, r);
}

function Wo(e, t, r, n) {
  var o = n.includes(".") ? ho(r, n) : function() {
    return r[n];
  };
  if (S(e)) {
    var _r17 = t[e];
    w(_r17) && co(o, _r17);
  } else if (w(e)) co(o, e.bind(r));
  else if (x(e))
    if (v(e)) e.forEach(function(e) {
      return Wo(e, t, r, n);
    });
    else {
      var _n15 = w(e.handler) ? e.handler.bind(r) : t[e.handler];
      w(_n15) && co(o, _n15, e);
    }
}

function Ho(e) {
  var t = e.type,
    r = t.mixins,
    n = t.extends,
    _e$appContext = e.appContext,
    o = _e$appContext.mixins,
    i = _e$appContext.optionsCache,
    s = _e$appContext.config.optionMergeStrategies,
    a = i.get(t);
  var u;
  return a ? u = a : o.length || r || n ? (u = {}, o.length && o.forEach(function(e) {
    return Vo(u, e, s, !0);
  }), Vo(u, t, s)) : u = t, x(t) && i.set(t, u), u;
}

function Vo(e, t, r) {
  var n = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !1;
  var o = t.mixins,
    i = t.extends;
  i && Vo(e, i, r, !0), o && o.forEach(function(t) {
    return Vo(e, t, r, !0);
  });
  for (var _s6 in t)
    if (n && "expose" === _s6);
    else {
      var _n16 = Ko[_s6] || r && r[_s6];
      e[_s6] = _n16 ? _n16(e[_s6], t[_s6]) : t[_s6];
    }
  return e;
}
var Ko = {
  data: Zo,
  props: Qo,
  emits: Qo,
  methods: Yo,
  computed: Yo,
  beforeCreate: Go,
  created: Go,
  beforeMount: Go,
  mounted: Go,
  beforeUpdate: Go,
  updated: Go,
  beforeDestroy: Go,
  beforeUnmount: Go,
  destroyed: Go,
  unmounted: Go,
  activated: Go,
  deactivated: Go,
  errorCaptured: Go,
  serverPrefetch: Go,
  components: Yo,
  directives: Yo,
  watch: function watch(e, t) {
    if (!e) return t;
    if (!t) return e;
    var r = p(Object.create(null), e);
    for (var _n17 in t) r[_n17] = Go(e[_n17], t[_n17]);
    return r;
  },
  provide: Zo,
  inject: function inject(e, t) {
    return Yo(Jo(e), Jo(t));
  }
};

function Zo(e, t) {
  return t ? e ? function() {
    return p(w(e) ? e.call(this, this) : e, w(t) ? t.call(this, this) : t);
  } : t : e;
}

function Jo(e) {
  if (v(e)) {
    var _t23 = {};
    for (var _r18 = 0; _r18 < e.length; _r18++) _t23[e[_r18]] = e[_r18];
    return _t23;
  }
  return e;
}

function Go(e, t) {
  return e ? _toConsumableArray2(new Set([].concat(e, t))) : t;
}

function Yo(e, t) {
  return e ? p(Object.create(null), e, t) : t;
}

function Qo(e, t) {
  return e ? v(e) && v(t) ? _toConsumableArray2(new Set([].concat(_toConsumableArray2(e), _toConsumableArray2(t)))) : p(Object.create(null), Fo(e), Fo(null != t ? t : {})) : t;
}

function Xo(e, t, r) {
  var n = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !1;
  var o = {},
    i = {};
  e.propsDefaults = Object.create(null), ei(e, t, o, i);
  for (var _s7 in e.propsOptions[0]) _s7 in o || (o[_s7] = void 0);
  r ? e.props = n ? o : _n(o, !1, Nr, un, fn) : e.type.props ? e.props = o : e.props = i, e.attrs = i;
}

function ei(e, t, r, n) {
  var _e$propsOptions = _slicedToArray2(e.propsOptions, 2),
    o = _e$propsOptions[0],
    i = _e$propsOptions[1];
  var s,
    a = !1;
  if (t)
    for (var _u4 in t) {
      if (C(_u4)) continue;
      var _c2 = t[_u4];
      var _l4 = void 0;
      o && _(o, _l4 = j(_u4)) ? i && i.includes(_l4) ? (s || (s = {}))[_l4] = _c2 : r[_l4] = _c2 : oo(e.emitsOptions, _u4) || _u4 in n && _c2 === n[_u4] || (n[_u4] = _c2, a = !0);
    }
  if (i) {
    var _t24 = wn(r),
      _n18 = s || u;
    for (var _s8 = 0; _s8 < i.length; _s8++) {
      var _a5 = i[_s8];
      r[_a5] = ti(o, _t24, _a5, _n18[_a5], e, !_(_n18, _a5));
    }
  }
  return a;
}

function ti(e, t, r, n, o, i) {
  var s = e[r];
  if (null != s) {
    var _e20 = _(s, "default");
    if (_e20 && void 0 === n) {
      var _e21 = s.default;
      if (s.type !== Function && !s.skipFactory && w(_e21)) {
        var _i11 = o.propsDefaults;
        if (r in _i11) n = _i11[r];
        else {
          var _s9 = mi(o);
          n = _i11[r] = _e21.call(null, t), _s9();
        }
      } else n = _e21;
    }
    s[0] && (i && !_e20 ? n = !1 : !s[1] || "" !== n && n !== B(r) || (n = !0));
  }
  return n;
}

function ri(e, t) {
  var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !1;
  var n = t.propsCache,
    o = n.get(e);
  if (o) return o;
  var i = e.props,
    s = {},
    a = [];
  var l = !1;
  if (!w(e)) {
    var _n19 = function _n19(e) {
      l = !0;
      var _ri = ri(e, t, !0),
        _ri2 = _slicedToArray2(_ri, 2),
        r = _ri2[0],
        n = _ri2[1];
      p(s, r), n && a.push.apply(a, _toConsumableArray2(n));
    };
    !r && t.mixins.length && t.mixins.forEach(_n19), e.extends && _n19(e.extends), e.mixins && e.mixins.forEach(_n19);
  }
  if (!i && !l) return x(e) && n.set(e, c), c;
  if (v(i))
    for (var _c3 = 0; _c3 < i.length; _c3++) {
      var _e22 = j(i[_c3]);
      ni(_e22) && (s[_e22] = u);
    } else if (i)
      for (var _u5 in i) {
        var _e23 = j(_u5);
        if (ni(_e23)) {
          var _t25 = i[_u5],
            _r19 = s[_e23] = v(_t25) || w(_t25) ? {
              type: _t25
            } : p({}, _t25);
          if (_r19) {
            var _t26 = si(Boolean, _r19.type),
              _n20 = si(String, _r19.type);
            _r19[0] = _t26 > -1, _r19[1] = _n20 < 0 || _t26 < _n20, (_t26 > -1 || _(_r19, "default")) && a.push(_e23);
          }
        }
      }
  var f = [s, a];
  return x(e) && n.set(e, f), f;
}

function ni(e) {
  return "$" !== e[0] && !C(e);
}

function oi(e) {
  if (null === e) return "null";
  if ("function" == typeof e) return e.name || "";
  if ("object" == _typeof2(e)) {
    return e.constructor && e.constructor.name || "";
  }
  return "";
}

function ii(e, t) {
  return oi(e) === oi(t);
}

function si(e, t) {
  return v(t) ? t.findIndex(function(t) {
    return ii(t, e);
  }) : w(t) && ii(t, e) ? 0 : -1;
}
var ai = Yn;

function ui(e) {
  return e ? vn(t = e) || yn(t) || "__vInternal" in e ? p({}, e) : e : null;
  var t;
}
var ci = go();
var li = 0;

function fi(e, t, r) {
  var n = e.type,
    o = (t ? t.appContext : e.appContext) || ci,
    i = {
      uid: li++,
      vnode: e,
      type: n,
      parent: t,
      appContext: o,
      root: null,
      next: null,
      subTree: null,
      effect: null,
      update: null,
      scope: new lr(!0),
      render: null,
      proxy: null,
      exposed: null,
      exposeProxy: null,
      withProxy: null,
      provides: t ? t.provides : Object.create(o.provides),
      accessCache: null,
      renderCache: [],
      components: null,
      directives: null,
      propsOptions: ri(n, o),
      emitsOptions: no(n, o),
      emit: null,
      emitted: null,
      propsDefaults: u,
      inheritAttrs: n.inheritAttrs,
      ctx: u,
      data: u,
      props: u,
      attrs: u,
      slots: u,
      refs: u,
      setupState: u,
      setupContext: null,
      attrsProxy: null,
      slotsProxy: null,
      suspense: r,
      suspenseId: r ? r.pendingId : 0,
      asyncDep: null,
      asyncResolved: !1,
      isMounted: !1,
      isUnmounted: !1,
      isDeactivated: !1,
      bc: null,
      c: null,
      bm: null,
      m: null,
      bu: null,
      u: null,
      um: null,
      bum: null,
      da: null,
      a: null,
      rtg: null,
      rtc: null,
      ec: null,
      sp: null,
      $uniElements: new Map(),
      $templateUniElementRefs: [],
      $templateUniElementStyles: {},
      $eS: {},
      $eA: {}
    };
  return i.ctx = {
    _: i
  }, i.root = t ? t.root : i, i.emit = ro.bind(null, i), e.ce && e.ce(i), i;
}
var hi = null;
var di = function di() {
  return hi || io;
};
var pi, gi;
pi = function pi(e) {
  hi = e;
}, gi = function gi(e) {
  yi = e;
};
var mi = function mi(e) {
    var t = hi;
    return pi(e), e.scope.on(),
      function() {
        e.scope.off(), pi(t);
      };
  },
  _i = function _i() {
    hi && hi.scope.off(), pi(null);
  };

function vi(e) {
  return 4 & e.vnode.shapeFlag;
}
var yi = !1;

function bi(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
  t && gi(t);
  var r = e.vnode.props,
    n = vi(e);
  Xo(e, r, n, t);
  var o = n ? function(e, t) {
    var r = e.type;
    e.accessCache = Object.create(null), e.proxy = Sn(new Proxy(e.ctx, Do));
    var n = r.setup;
    if (n) {
      var _t27 = e.setupContext = n.length > 1 ? Si(e) : null,
        _r20 = mi(e);
      vr();
      var _o13 = Bn(n, e, 0, [e.props, _t27]);
      yr(), _r20(), E(_o13) ? _o13.then(_i, _i) : function(e, t, r) {
        w(t) ? e.render = t : x(t) && (e.setupState = Ln(t));
        wi(e);
      }(e, _o13);
    } else wi(e);
  }(e) : void 0;
  return t && gi(!1), o;
}

function wi(e, t, r) {
  var n = e.type;
  e.render || (e.render = n.render || l);
  {
    var _t28 = mi(e);
    vr();
    try {
      Mo(e);
    } finally {
      yr(), _t28();
    }
  }
}

function Si(e) {
  var t = function t(_t29) {
    e.exposed = _t29 || {};
  };
  return {
    get attrs() {
      return function(e) {
        return e.attrsProxy || (e.attrsProxy = new Proxy(e.attrs, {
          get: function get(t, r) {
            return Or(e, 0, "$attrs"), t[r];
          }
        }));
      }(e);
    },
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}

function ki(e) {
  if (e.exposed) return e.exposeProxy || (e.exposeProxy = new Proxy(Ln(Sn(e.exposed)), {
    get: function get(t, r) {
      return r in t ? t[r] : e.proxy[r];
    },
    has: function has(e, t) {
      return t in e || t in zo;
    }
  }));
}
var xi = function xi(e, t) {
    var r = function(e, t) {
      var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !1;
      var n, o;
      var i = w(e);
      return i ? (n = e, o = l) : (n = e.get, o = e.set), new En(n, o, i || !o, r);
    }(e, 0, yi);
    return r;
  },
  Ei = "3.4.21";

function Ii(e) {
  return Rn(e);
}
var Ai = "[object Array]",
  Ti = "[object Object]";

function Oi(e, t) {
  var r = {};
  return Ci(e, t), Pi(e, t, "", r), r;
}

function Ci(e, t) {
  if ((e = Ii(e)) === t) return;
  var r = A(e),
    n = A(t);
  if (r == Ti && n == Ti)
    for (var _o14 in t) {
      var _r21 = e[_o14];
      void 0 === _r21 ? e[_o14] = null : Ci(_r21, t[_o14]);
    } else r == Ai && n == Ai && e.length >= t.length && t.forEach(function(t, r) {
      Ci(e[r], t);
    });
}

function Pi(e, t, r, n) {
  if ((e = Ii(e)) === t) return;
  var o = A(e),
    i = A(t);
  if (o == Ti) {
    if (i != Ti || Object.keys(e).length < Object.keys(t).length) Ri(n, r, e);
    else {
      var _loop3 = function _loop3(_s10) {
        var o = Ii(e[_s10]),
          i = t[_s10],
          a = A(o),
          u = A(i);
        if (a != Ai && a != Ti) o != i && Ri(n, ("" == r ? "" : r + ".") + _s10, o);
        else if (a == Ai) u != Ai || o.length < i.length ? Ri(n, ("" == r ? "" : r + ".") + _s10, o) : o.forEach(function(e, t) {
          Pi(e, i[t], ("" == r ? "" : r + ".") + _s10 + "[" + t + "]", n);
        });
        else if (a == Ti)
          if (u != Ti || Object.keys(o).length < Object.keys(i).length) Ri(n, ("" == r ? "" : r + ".") + _s10, o);
          else
            for (var _e24 in o) Pi(o[_e24], i[_e24], ("" == r ? "" : r + ".") + _s10 + "." + _e24, n);
      };
      for (var _s10 in e) {
        _loop3(_s10);
      }
    }
  } else o == Ai ? i != Ai || e.length < t.length ? Ri(n, r, e) : e.forEach(function(e, o) {
    Pi(e, t[o], r + "[" + o + "]", n);
  }) : Ri(n, r, e);
}

function Ri(e, t, r) {
  e[t] = r;
}

function ji(e) {
  var t = e.ctx.__next_tick_callbacks;
  if (t && t.length) {
    var _e25 = t.slice(0);
    t.length = 0;
    for (var _t30 = 0; _t30 < _e25.length; _t30++) _e25[_t30]();
  }
}

function Li(e, t) {
  var r = e.ctx;
  if (!r.__next_tick_pending && ! function(e) {
      return Nn.includes(e.update);
    }(e)) return Zn(t && t.bind(e.proxy));
  var n;
  return r.__next_tick_callbacks || (r.__next_tick_callbacks = []), r.__next_tick_callbacks.push(function() {
    t ? Bn(t.bind(e.proxy), e, 14) : n && n(e.proxy);
  }), new Promise(function(e) {
    n = e;
  });
}

function Bi(e, t) {
  var r = _typeof2(e = Ii(e));
  if ("object" === r && null !== e) {
    var _r22 = t.get(e);
    if (void 0 !== _r22) return _r22;
    if (v(e)) {
      var _n21 = e.length;
      _r22 = new Array(_n21), t.set(e, _r22);
      for (var _o15 = 0; _o15 < _n21; _o15++) _r22[_o15] = Bi(e[_o15], t);
    } else {
      _r22 = {}, t.set(e, _r22);
      for (var _n22 in e) _(e, _n22) && (_r22[_n22] = Bi(e[_n22], t));
    }
    return _r22;
  }
  if ("symbol" !== r) return e;
}

function Ui(e) {
  return Bi(e, "undefined" != typeof WeakMap ? new WeakMap() : new Map());
}

function zi(e, t, r) {
  if (!t) return;
  (t = Ui(t)).$eS = e.$eS || {}, t.$eA = e.$eA || {};
  var n = e.ctx,
    o = n.mpType;
  if ("page" === o || "component" === o) {
    t.r0 = 1;
    var _o16 = n.$scope,
      _i12 = Object.keys(t),
      _s11 = Oi(t, r || function(e, t) {
        var r = e.data,
          n = Object.create(null);
        return t.forEach(function(e) {
          n[e] = r[e];
        }), n;
      }(_o16, _i12));
    Object.keys(_s11).length ? (n.__next_tick_pending = !0, _o16.setData(_s11, function() {
      n.__next_tick_pending = !1, ji(e);
    }), Qn()) : ji(e);
  }
}

function $i(e, t, r) {
  t.appContext.config.globalProperties.$applyOptions(e, t, r);
  var n = e.computed;
  if (n) {
    var _e26 = Object.keys(n);
    if (_e26.length) {
      var _r23$$computedKeys;
      var _r23 = t.ctx;
      _r23.$computedKeys || (_r23.$computedKeys = []), (_r23$$computedKeys = _r23.$computedKeys).push.apply(_r23$$computedKeys, _e26);
    }
  }
  delete t.ctx.$onApplyOptions;
}

function Di(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
  var r = e.setupState,
    n = e.$templateRefs,
    o = e.$templateUniElementRefs,
    _e$ctx = e.ctx,
    i = _e$ctx.$scope,
    s = _e$ctx.$mpPlatform;
  if ("mp-alipay" === s) return;
  if (!i || !n && !o) return;
  if (t) return n && n.forEach(function(e) {
    return Fi(e, null, r);
  }), void(o && o.forEach(function(e) {
    return Fi(e, null, r);
  }));
  var a = "mp-baidu" === s || "mp-toutiao" === s,
    u = function u(e) {
      if (0 === e.length) return [];
      var t = (i.selectAllComponents(".r") || []).concat(i.selectAllComponents(".r-i-f") || []);
      return e.filter(function(e) {
        var n = function(e, t) {
          var r = e.find(function(e) {
            return e && (e.properties || e.props).uI === t;
          });
          if (r) {
            var _e27 = r.$vm;
            return _e27 ? ki(_e27.$) || _e27 : function(e) {
              x(e) && Sn(e);
              return e;
            }(r);
          }
          return null;
        }(t, e.i);
        return !(!a || null !== n) || (Fi(e, n, r), !1);
      });
    },
    c = function c() {
      if (n) {
        var _t31 = u(n);
        _t31.length && e.proxy && e.proxy.$scope && e.proxy.$scope.setData({
          r1: 1
        }, function() {
          u(_t31);
        });
      }
    };
  o && o.length && Li(e, function() {
    o.forEach(function(e) {
      v(e.v) ? e.v.forEach(function(t) {
        Fi(e, t, r);
      }) : Fi(e, e.v, r);
    });
  }), i._$setRef ? i._$setRef(c) : Li(e, c);
}

function Fi(_ref15, r, n) {
  var e = _ref15.r,
    t = _ref15.f;
  if (w(e)) e(r, {});
  else {
    var _o17 = S(e),
      _i13 = Tn(e);
    if (_o17 || _i13)
      if (t) {
        if (!_i13) return;
        v(e.value) || (e.value = []);
        var _t32 = e.value;
        if (-1 === _t32.indexOf(r)) {
          if (_t32.push(r), !r) return;
          r.$ && Co(function() {
            return g(_t32, r);
          }, r.$);
        }
      } else _o17 ? _(n, e) && (n[e] = r) : Tn(e) && (e.value = r);
  }
}
var Ni = Yn;

function Mi(e, t) {
  var r = e.component = fi(e, t.parentComponent, null);
  return r.renderer = t.mpType ? t.mpType : "component", r.ctx.$onApplyOptions = $i, r.ctx.$children = [], "app" === t.mpType && (r.render = l), t.onBeforeSetup && t.onBeforeSetup(r, t), bi(r), t.parentComponent && r.proxy && t.parentComponent.ctx.$children.push(ki(r) || r.proxy),
    function(e) {
      var t = Hi.bind(e);
      e.$updateScopedSlots = function() {
        return Zn(function() {
          return Jn(t);
        });
      };
      var r = function r() {
          if (e.isMounted) {
            var _t33 = e.next,
              _r24 = e.bu,
              _n23 = e.u;
            Vi(e, !1), vr(), Qn(), yr(), _r24 && D(_r24), Vi(e, !0), zi(e, qi(e)), _n23 && Ni(_n23);
          } else Co(function() {
            Di(e, !0);
          }, e), zi(e, qi(e));
        },
        n = e.effect = new fr(r, l, function() {
          return Jn(o);
        }, e.scope),
        o = e.update = function() {
          n.dirty && n.run();
        };
      o.id = e.uid, Vi(e, !0), o();
    }(r), r.proxy;
}

function qi(e) {
  var t = e.type,
    r = e.vnode,
    n = e.proxy,
    o = e.withProxy,
    i = e.props,
    _e$propsOptions2 = _slicedToArray2(e.propsOptions, 1),
    s = _e$propsOptions2[0],
    a = e.slots,
    u = e.attrs,
    c = e.emit,
    l = e.render,
    f = e.renderCache,
    d = e.data,
    p = e.setupState,
    g = e.ctx,
    m = e.uid,
    _ = e.appContext.app.config.globalProperties.pruneComponentPropsCache,
    v = e.inheritAttrs;
  var y;
  e.$uniElementIds = new Map(), e.$templateRefs = [], e.$templateUniElementRefs = [], e.$templateUniElementStyles = {}, e.$ei = 0, _(m), e.__counter = 0 === e.__counter ? 1 : 0;
  var b = so(e);
  try {
    if (4 & r.shapeFlag) {
      Wi(v, i, s, u);
      var _e28 = o || n;
      y = l.call(_e28, _e28, f, i, p, d, g);
    } else {
      Wi(v, i, s, t.props ? u : function(e) {
        var t;
        for (var _r25 in e)("class" === _r25 || "style" === _r25 || h(_r25)) && ((t || (t = {}))[_r25] = e[_r25]);
        return t;
      }(u));
      var _e29 = t;
      y = _e29.length > 1 ? _e29(i, {
        attrs: u,
        slots: a,
        emit: c
      }) : _e29(i, null);
    }
  } catch (w) {
    zn(w, e, 1), y = !1;
  }
  return Di(e), so(b), y;
}

function Wi(e, t, r, n) {
  if (t && n && !1 !== e) {
    var _e30 = Object.keys(n).filter(function(e) {
      return "class" !== e && "style" !== e;
    });
    if (!_e30.length) return;
    r && _e30.some(d) ? _e30.forEach(function(e) {
      d(e) && e.slice(9) in r || (t[e] = n[e]);
    }) : _e30.forEach(function(e) {
      return t[e] = n[e];
    });
  }
}

function Hi() {
  var e = this.$scopedSlotsData;
  if (!e || 0 === e.length) return;
  var t = this.ctx.$scope,
    r = t.data,
    n = Object.create(null);
  e.forEach(function(_ref16) {
    var e = _ref16.path,
      t = _ref16.index,
      o = _ref16.data;
    var i = G(r, e),
      s = S(t) ? "".concat(e, ".").concat(t) : "".concat(e, "[").concat(t, "]");
    if (void 0 === i || void 0 === i[t]) n[s] = o;
    else {
      var _e31 = Oi(o, i[t]);
      Object.keys(_e31).forEach(function(t) {
        n[s + "." + t] = _e31[t];
      });
    }
  }), e.length = 0, Object.keys(n).length && t.setData(n);
}

function Vi(_ref17, r) {
  var e = _ref17.effect,
    t = _ref17.update;
  e.allowRecurse = t.allowRecurse = r;
}
var Ki = function Ki(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
  w(e) || (e = p({}, e)), null == t || x(t) || (t = null);
  var r = go(),
    n = new WeakSet(),
    o = r.app = {
      _uid: mo++,
      _component: e,
      _props: t,
      _container: null,
      _context: r,
      _instance: null,
      version: Ei,
      get config() {
        return r.config;
      },
      set config(e) {},
      use: function use(e) {
        for (var _len12 = arguments.length, t = new Array(_len12 > 1 ? _len12 - 1 : 0), _key12 = 1; _key12 < _len12; _key12++) {
          t[_key12 - 1] = arguments[_key12];
        }
        return n.has(e) || (e && w(e.install) ? (n.add(e), e.install.apply(e, [o].concat(t))) : w(e) && (n.add(e), e.apply(void 0, [o].concat(t)))), o;
      },
      mixin: function mixin(e) {
        return r.mixins.includes(e) || r.mixins.push(e), o;
      },
      component: function component(e, t) {
        return t ? (r.components[e] = t, o) : r.components[e];
      },
      directive: function directive(e, t) {
        return t ? (r.directives[e] = t, o) : r.directives[e];
      },
      mount: function mount() {},
      unmount: function unmount() {},
      provide: function provide(e, t) {
        return r.provides[e] = t, o;
      },
      runWithContext: function runWithContext(e) {
        var t = _o;
        _o = o;
        try {
          return e();
        } finally {
          _o = t;
        }
      }
    };
  return o;
};

function Zi(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
  ("undefined" != typeof window ? window : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof my ? my : void 0).__VUE__ = !0;
  var r = Ki(e, t),
    n = r._context;
  n.config.globalProperties.$nextTick = function(e) {
    return Li(this.$, e);
  };
  var o = function o(e) {
      return e.appContext = n, e.shapeFlag = 6, e;
    },
    i = function i(e, t) {
      return Mi(o(e), t);
    },
    s = function s(e) {
      return e && function(e) {
        var t = e.bum,
          r = e.scope,
          n = e.update,
          o = e.um;
        t && D(t);
        {
          var _t34 = e.parent;
          if (_t34) {
            var _r26 = _t34.ctx.$children,
              _n24 = ki(e) || e.proxy,
              _o18 = _r26.indexOf(_n24);
            _o18 > -1 && _r26.splice(_o18, 1);
          }
        }
        r.stop(), n && (n.active = !1), o && Ni(o), Ni(function() {
          e.isUnmounted = !0;
        });
      }(e.$);
    };
  return r.mount = function() {
    e.render = l;
    var t = Mi(o({
      type: e
    }), {
      mpType: "app",
      mpInstance: null,
      parentComponent: null,
      slots: [],
      props: null
    });
    return r._instance = t.$, t.$app = r, t.$createComponent = i, t.$destroyComponent = s, n.$appInstance = t, t;
  }, r.unmount = function() {}, r;
}

function Ji(e, t, r, n) {
  w(t) && xo(e, t.bind(r), n);
}

function Gi(e, t, r) {
  ! function(e, t, r) {
    var n = e.mpType || r.$mpType;
    !n || "component" === n || "page" === n && "component" === t.renderer || Object.keys(e).forEach(function(n) {
      if (oe(n, e[n], !1)) {
        var _o19 = e[n];
        v(_o19) ? _o19.forEach(function(e) {
          return Ji(n, e, r, t);
        }) : Ji(n, _o19, r, t);
      }
    });
  }(e, t, r);
}

function Yi(e, t, r) {
  return e[t] = r;
}

function Qi(e) {
  var r = this[e];
  for (var _len13 = arguments.length, t = new Array(_len13 > 1 ? _len13 - 1 : 0), _key13 = 1; _key13 < _len13; _key13++) {
    t[_key13 - 1] = arguments[_key13];
  }
  return r ? r.apply(void 0, t) : (console.error("method ".concat(e, " not found")), null);
}

function Xi(e) {
  var t = e.config.errorHandler;
  return function(r, n, o) {
    t && t(r, n, o);
    var i = e._instance;
    if (!i || !i.proxy) throw r;
    i.onError ? i.proxy.$callHook("onError", r) : $n(r, 0, n && n.$.vnode, !1);
  };
}

function es(e, t) {
  return e ? _toConsumableArray2(new Set([].concat(e, t))) : t;
}
var ts;
var rs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
  ns = /^(?:[A-Za-z\d+/]{4})*?(?:[A-Za-z\d+/]{2}(?:==)?|[A-Za-z\d+/]{3}=?)?$/;

function os() {
  var e = ar.getStorageSync("uni_id_token") || "",
    t = e.split(".");
  if (!e || 3 !== t.length) return {
    uid: null,
    role: [],
    permission: [],
    tokenExpired: 0
  };
  var r;
  try {
    r = JSON.parse((n = t[1], decodeURIComponent(ts(n).split("").map(function(e) {
      return "%" + ("00" + e.charCodeAt(0).toString(16)).slice(-2);
    }).join(""))));
  } catch (o) {
    throw new Error("获取当前用户信息出错，详细错误信息为：" + o.message);
  }
  var n;
  return r.tokenExpired = 1e3 * r.exp, delete r.exp, delete r.iat, r;
}

function is(e) {
  var t = e.config;
  var r;
  t.errorHandler = ae(e, Xi), r = t.optionMergeStrategies, re.forEach(function(e) {
    r[e] = es;
  });
  var n = t.globalProperties;
  ! function(e) {
    e.uniIDHasRole = function(e) {
      var _os = os(),
        t = _os.role;
      return t.indexOf(e) > -1;
    }, e.uniIDHasPermission = function(e) {
      var _os2 = os(),
        t = _os2.permission;
      return this.uniIDHasRole("admin") || t.indexOf(e) > -1;
    }, e.uniIDTokenValid = function() {
      var _os3 = os(),
        e = _os3.tokenExpired;
      return e > Date.now();
    };
  }(n), n.$set = Yi, n.$applyOptions = Gi, n.$callMethod = Qi, ar.invokeCreateVueAppHook(e);
}
ts = "function" != typeof atob ? function(e) {
  if (e = String(e).replace(/[\t\n\f\r ]+/g, ""), !ns.test(e)) throw new Error("Failed to execute 'atob' on 'Window': The string to be decoded is not correctly encoded.");
  var t;
  e += "==".slice(2 - (3 & e.length));
  for (var r, n, o = "", i = 0; i < e.length;) t = rs.indexOf(e.charAt(i++)) << 18 | rs.indexOf(e.charAt(i++)) << 12 | (r = rs.indexOf(e.charAt(i++))) << 6 | (n = rs.indexOf(e.charAt(i++))), o += 64 === r ? String.fromCharCode(t >> 16 & 255) : 64 === n ? String.fromCharCode(t >> 16 & 255, t >> 8 & 255) : String.fromCharCode(t >> 16 & 255, t >> 8 & 255, 255 & t);
  return o;
} : atob;
var ss = Object.create(null);

function as(e) {
  delete ss[e];
}

function us(e) {
  if (!e) return;
  var _e$split = e.split(","),
    _e$split2 = _slicedToArray2(_e$split, 2),
    t = _e$split2[0],
    r = _e$split2[1];
  return ss[t] ? ss[t][parseInt(r)] : void 0;
}
var cs = {
  install: function install(e) {
    is(e), e.config.globalProperties.pruneComponentPropsCache = as;
    var t = e.mount;
    e.mount = function(r) {
      var n = t.call(e, r),
        o = function() {
          var e = "createApp";
          if ("undefined" != typeof global && void 0 !== global[e]) return global[e];
          if ("undefined" != typeof my) return my[e];
        }();
      return o ? o(n) : "undefined" != typeof createMiniProgramApp && createMiniProgramApp(n), n;
    };
  }
};

function ls(e) {
  return S(e) ? e : function(e) {
    var t = "";
    if (!e || S(e)) return t;
    for (var _r27 in e) t += "".concat(_r27.startsWith("--") ? _r27 : B(_r27), ":").concat(e[_r27], ";");
    return t;
  }(N(e));
}

function fs(e, t) {
  var r = di(),
    n = r.ctx,
    o = void 0 === t || "mp-weixin" !== n.$mpPlatform && "mp-qq" !== n.$mpPlatform && "mp-xhs" !== n.$mpPlatform || !S(t) && "number" != typeof t ? "" : "_" + t,
    i = "e" + r.$ei++ + o,
    s = n.$scope;
  if (!e) return delete s[i], i;
  var a = s[i];
  return a ? a.value = e : s[i] = function(e, t) {
    var r = function r(e) {
      var n;
      (n = e).type && n.target && (n.preventDefault = l, n.stopPropagation = l, n.stopImmediatePropagation = l, _(n, "detail") || (n.detail = {}), _(n, "markerId") && (n.detail = "object" == _typeof2(n.detail) ? n.detail : {}, n.detail.markerId = n.markerId), T(n.detail) && _(n.detail, "checked") && !_(n.detail, "value") && (n.detail.value = n.detail.checked), T(n.detail) && (n.target = p({}, n.target, n.detail)));
      var o = [e];
      t && t.ctx.$getTriggerEventDetail && "number" == typeof e.detail && (e.detail = t.ctx.$getTriggerEventDetail(e.detail)), e.detail && e.detail.__args__ && (o = e.detail.__args__);
      var i = r.value,
        s = function s() {
          return Un(function(e, t) {
            if (v(t)) {
              var _r28 = e.stopImmediatePropagation;
              return e.stopImmediatePropagation = function() {
                _r28 && _r28.call(e), e._stopped = !0;
              }, t.map(function(e) {
                return function(t) {
                  return !t._stopped && e(t);
                };
              });
            }
            return t;
          }(e, i), t, 5, o);
        },
        a = e.target,
        u = !!a && !!a.dataset && "true" === String(a.dataset.eventsync);
      if (!hs.includes(e.type) || u) {
        var _t35 = s();
        if ("input" === e.type && (v(_t35) || E(_t35))) return;
        return _t35;
      }
      setTimeout(s);
    };
    return r.value = e, r;
  }(e, r), i;
}
var hs = ["tap", "longpress", "longtap", "transitionend", "animationstart", "animationiteration", "animationend", "touchforcechange"];

function ds(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var r = arguments.length > 2 ? arguments[2] : undefined;
  var n = di(),
    o = n.parent,
    i = n.isMounted,
    s = n.ctx.$scope,
    a = (s.properties || s.props).uI;
  if (!a) return;
  if (!o && !i) return void Ao(function() {
    ds(e, t, r);
  }, n);
  var u = function(e, t) {
    var r = t.parent;
    for (; r;) {
      var _t36 = r.$ssi;
      if (_t36 && _t36[e]) return _t36[e];
      r = r.parent;
    }
  }(a, n);
  u && u(e, t, r);
}
var ps = function ps(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
  return e && (e.mpType = "app"), Zi(e, t).use(cs);
};
var gs = ["externalClasses"];
var ms = /_(.*)_worklet_factory_/;

function _s(e, t) {
  var r = e.$children;
  for (var _o20 = r.length - 1; _o20 >= 0; _o20--) {
    var _e32 = r[_o20];
    if (_e32.$scope._$vueId === t) return _e32;
  }
  var n;
  for (var _o21 = r.length - 1; _o21 >= 0; _o21--)
    if (n = _s(r[_o21], t), n) return n;
}
var vs = ["createSelectorQuery", "createIntersectionObserver", "selectAllComponents", "selectComponent"];

function ys(e, t) {
  var r = e.ctx;
  r.mpType = t.mpType, r.$mpType = t.mpType, r.$mpPlatform = "mp-weixin", r.$scope = t.mpInstance, Object.defineProperties(r, {
    virtualHostId: {
      get: function get() {
        var e = this.$scope.data.virtualHostId;
        return void 0 === e ? "" : e;
      }
    }
  }), r.$mp = {}, r._self = {}, e.slots = {}, v(t.slots) && t.slots.length && (t.slots.forEach(function(t) {
    e.slots[t] = !0;
  }), e.slots.d && (e.slots.default = !0)), r.getOpenerEventChannel = function() {
    return t.mpInstance.getOpenerEventChannel();
  }, r.$hasHook = bs, r.$callHook = ws, e.emit = function(e, t) {
    return function(r) {
      var o = t.$scope;
      for (var _len14 = arguments.length, n = new Array(_len14 > 1 ? _len14 - 1 : 0), _key14 = 1; _key14 < _len14; _key14++) {
        n[_key14 - 1] = arguments[_key14];
      }
      if (o && r) {
        var _e33 = {
          __args__: n
        };
        o.triggerEvent(r, _e33);
      }
      return e.apply(this, [r].concat(n));
    };
  }(e.emit, r);
}

function bs(e) {
  var t = this.$[e];
  return !(!t || !t.length);
}

function ws(e, t) {
  "mounted" === e && (ws.call(this, "bm"), this.$.isMounted = !0, e = "m");
  var r = this.$[e];
  return r && function(e, t) {
    var r;
    for (var _n25 = 0; _n25 < e.length; _n25++) r = e[_n25](t);
    return r;
  }(r, t);
}
var Ss = ["onLoad", "onShow", "onHide", "onUnload", "onResize", "onTabItemTap", "onReachBottom", "onPullDownRefresh", "onAddToFavorites"];

function ks(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : new Set();
  if (e) {
    Object.keys(e).forEach(function(r) {
      oe(r, e[r]) && t.add(r);
    });
    {
      var _r29 = e.extends,
        _n26 = e.mixins;
      _n26 && _n26.forEach(function(e) {
        return ks(e, t);
      }), _r29 && ks(_r29, t);
    }
  }
  return t;
}

function xs(e, t, r) {
  -1 !== r.indexOf(t) || _(e, t) || (e[t] = function(e) {
    return this.$vm && this.$vm.$callHook(t, e);
  });
}
var Es = ["onReady"];

function Is(e, t) {
  var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : Es;
  t.forEach(function(t) {
    return xs(e, t, r);
  });
}

function As(e, t) {
  var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : Es;
  ks(t).forEach(function(t) {
    return xs(e, t, r);
  });
}
var Ts = J(function() {
  var e = [],
    t = w(getApp) && getApp({
      allowDefault: !0
    });
  if (t && t.$vm && t.$vm.$) {
    var _r30 = t.$vm.$.appContext.mixins;
    if (v(_r30)) {
      var _t37 = Object.keys(ne);
      _r30.forEach(function(r) {
        _t37.forEach(function(t) {
          _(r, t) && !e.includes(t) && e.push(t);
        });
      });
    }
  }
  return e;
});
var Os = ["onShow", "onHide", "onError", "onThemeChange", "onPageNotFound", "onUnhandledRejection"];

function Cs(e, t) {
  var r = e.$,
    n = {
      globalData: e.$options && e.$options.globalData || {},
      $vm: e,
      onLaunch: function onLaunch(t) {
        this.$vm = e;
        var n = r.ctx;
        this.$vm && n.$scope && n.$callHook || (ys(r, {
          mpType: "app",
          mpInstance: this,
          slots: []
        }), n.globalData = this.globalData, e.$callHook("onLaunch", t));
      }
    },
    o = wx.$onErrorHandlers;
  o && (o.forEach(function(e) {
      xo("onError", e, r);
    }), o.length = 0),
    function(e) {
      var t = On(function() {
        var e;
        var t = "";
        {
          var _r31 = (null === (e = wx.getAppBaseInfo) || void 0 === e ? void 0 : e.call(wx)) || wx.getSystemInfoSync();
          t = me(_r31 && _r31.language ? _r31.language : "en") || "en";
        }
        return t;
      }());
      Object.defineProperty(e, "$locale", {
        get: function get() {
          return t.value;
        },
        set: function set(e) {
          t.value = e;
        }
      });
    }(e);
  var i = e.$.type;
  Is(n, Os), As(n, i);
  {
    var _e34 = i.methods;
    _e34 && p(n, _e34);
  }
  return n;
}

function Ps(e, t) {
  if (w(e.onLaunch)) {
    var _t38 = wx.getLaunchOptionsSync && wx.getLaunchOptionsSync();
    e.onLaunch(_t38);
  }
  w(e.onShow) && wx.onAppShow && wx.onAppShow(function(e) {
    t.$callHook("onShow", e);
  }), w(e.onHide) && wx.onAppHide && wx.onAppHide(function(e) {
    t.$callHook("onHide", e);
  });
}
var Rs = ["eO", "uR", "uRIF", "uI", "uT", "uP", "uS"];

function js(e) {
  e.properties || (e.properties = {}), p(e.properties, function(e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
    var r = {};
    if (!t) {
      var _e35 = function _e35(e) {
        var t = Object.create(null);
        e && e.forEach(function(e) {
          t[e] = !0;
        }), this.setData({
          $slots: t
        });
      };
      Rs.forEach(function(e) {
        r[e] = {
          type: null,
          value: ""
        };
      }), r.uS = {
        type: null,
        value: []
      }, r.uS.observer = _e35;
    }
    return e.behaviors && e.behaviors.includes("wx://form-field") && (e.properties && e.properties.name || (r.name = {
      type: null,
      value: ""
    }), e.properties && e.properties.value || (r.value = {
      type: null,
      value: ""
    })), r;
  }(e), function(e) {
    var t = {};
    return e && e.virtualHost && (t.virtualHostStyle = {
      type: null,
      value: ""
    }, t.virtualHostClass = {
      type: null,
      value: ""
    }, t.virtualHostHidden = {
      type: null,
      value: ""
    }, t.virtualHostId = {
      type: null,
      value: ""
    }), t;
  }(e.options));
}
var Ls = [String, Number, Boolean, Object, Array, null];

function Bs(e, t) {
  var r = function(e, t) {
    return v(e) && 1 === e.length ? e[0] : e;
  }(e);
  return -1 !== Ls.indexOf(r) ? r : null;
}

function Us(e, t) {
  return (t ? function(e) {
    var t = {};
    T(e) && Object.keys(e).forEach(function(r) {
      -1 === Rs.indexOf(r) && (t[r] = e[r]);
    });
    return t;
  }(e) : us(e.uP)) || {};
}

function zs(e) {
  var t = function t() {
    var e = this.properties.uP;
    e && (this.$vm ? function(e, t) {
      var r = wn(t.props),
        n = us(e) || {};
      $s(r, n) && (! function(e, t, r, n) {
        var o = e.props,
          i = e.attrs,
          s = e.vnode.patchFlag,
          a = wn(o),
          _e$propsOptions3 = _slicedToArray2(e.propsOptions, 1),
          u = _e$propsOptions3[0];
        var c = !1;
        if (!(n || s > 0) || 16 & s) {
          var _n27;
          ei(e, t, o, i) && (c = !0);
          for (var _i14 in a) t && (_(t, _i14) || (_n27 = B(_i14)) !== _i14 && _(t, _n27)) || (u ? !r || void 0 === r[_i14] && void 0 === r[_n27] || (o[_i14] = ti(u, a, _i14, void 0, e, !0)) : delete o[_i14]);
          if (i !== a)
            for (var _e36 in i) t && _(t, _e36) || (delete i[_e36], c = !0);
        } else if (8 & s) {
          var _r32 = e.vnode.dynamicProps;
          for (var _n28 = 0; _n28 < _r32.length; _n28++) {
            var _s12 = _r32[_n28];
            if (oo(e.emitsOptions, _s12)) continue;
            var _l5 = t[_s12];
            if (u) {
              if (_(i, _s12)) _l5 !== i[_s12] && (i[_s12] = _l5, c = !0);
              else {
                var _t39 = j(_s12);
                o[_t39] = ti(u, a, _t39, _l5, e, !1);
              }
            } else _l5 !== i[_s12] && (i[_s12] = _l5, c = !0);
          }
        }
        c && Cr(e, "set", "$attrs");
      }(t, n, r, !1), o = t.update, Nn.indexOf(o) > -1 && function(e) {
        var t = Nn.indexOf(e);
        t > Mn && Nn.splice(t, 1);
      }(t.update), t.update());
      var o;
    }(e, this.$vm.$) : "m" === this.properties.uT && function(e, t) {
      var r = t.properties,
        n = us(e) || {};
      $s(r, n, !1) && t.setData(n);
    }(e, this));
  };
  e.observers || (e.observers = {}), e.observers.uP = t;
}

function $s(e, t) {
  var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !0;
  var n = Object.keys(t);
  if (r && n.length !== Object.keys(e).length) return !0;
  for (var _o22 = 0; _o22 < n.length; _o22++) {
    var _r33 = n[_o22];
    if (t[_r33] !== e[_r33]) return !0;
  }
  return !1;
}

function Ds(e, t) {
  e.data = {}, e.behaviors = function(e) {
    var t = e.behaviors;
    var r = e.props;
    r || (e.props = r = []);
    var n = [];
    return v(t) && t.forEach(function(e) {
      n.push(e.replace("uni://", "wx://")), "uni://form-field" === e && (v(r) ? (r.push("name"), r.push("modelValue")) : (r.name = {
        type: String,
        default: ""
      }, r.modelValue = {
        type: [String, Number, Boolean, Array, Object, Date],
        default: ""
      }));
    }), n;
  }(t);
}

function Fs(e, _ref18) {
  var t = _ref18.parse,
    r = _ref18.mocks,
    n = _ref18.isPage,
    o = _ref18.isPageInProject,
    i = _ref18.initRelation,
    s = _ref18.handleLink,
    a = _ref18.initLifetimes;
  e = e.default || e;
  var u = {
    multipleSlots: !0,
    addGlobalClass: !0,
    pureDataPattern: /^uP$/
  };
  v(e.mixins) && e.mixins.forEach(function(e) {
    x(e.options) && p(u, e.options);
  }), e.options && p(u, e.options);
  var c = {
    options: u,
    lifetimes: a({
      mocks: r,
      isPage: n,
      initRelation: i,
      vueOptions: e
    }),
    pageLifetimes: {
      show: function show() {
        this.$vm && this.$vm.$callHook("onPageShow");
      },
      hide: function hide() {
        this.$vm && this.$vm.$callHook("onPageHide");
      },
      resize: function resize(e) {
        this.$vm && this.$vm.$callHook("onPageResize", e);
      }
    },
    methods: {
      __l: s
    }
  };
  var l, f, h, d;
  return Ds(c, e), js(c), zs(c),
    function(e, t) {
      gs.forEach(function(r) {
        _(t, r) && (e[r] = t[r]);
      });
    }(c, e), l = c.methods, f = e.wxsCallMethods, v(f) && f.forEach(function(e) {
      l[e] = function(t) {
        return this.$vm[e](t);
      };
    }), h = c.methods, (d = e.methods) && Object.keys(d).forEach(function(e) {
      var t = e.match(ms);
      if (t) {
        var _r34 = t[1];
        h[e] = d[e], h[_r34] = d[_r34];
      }
    }), t && t(c, {
      handleLink: s
    }), c;
}
var Ns, Ms;

function qs() {
  return getApp().$vm;
}

function Ws(e, t) {
  var r = t.parse,
    n = t.mocks,
    o = t.isPage,
    i = t.initRelation,
    s = t.handleLink,
    a = t.initLifetimes,
    u = Fs(e, {
      mocks: n,
      isPage: o,
      isPageInProject: !0,
      initRelation: i,
      handleLink: s,
      initLifetimes: a
    });
  ! function(_ref19, t) {
    var e = _ref19.properties;
    v(t) ? t.forEach(function(t) {
      e[t] = {
        type: String,
        value: ""
      };
    }) : T(t) && Object.keys(t).forEach(function(r) {
      var n = t[r];
      if (T(n)) {
        var _t40 = n.default;
        w(_t40) && (_t40 = _t40());
        var _o23 = n.type;
        n.type = Bs(_o23), e[r] = {
          type: n.type,
          value: _t40
        };
      } else e[r] = {
        type: Bs(n)
      };
    });
  }(u, (e.default || e).props);
  var c = u.methods;
  return c.onLoad = function(e) {
      var t;
      return this.options = e, this.$page = {
        fullPath: (t = this.route + ee(e), function(e) {
          return 0 === e.indexOf("/");
        }(t) ? t : "/" + t)
      }, this.$vm && this.$vm.$callHook("onLoad", e);
    }, Is(c, Ss), As(c, e),
    function(e, t) {
      if (!t) return;
      Object.keys(ne).forEach(function(r) {
        t & ne[r] && xs(e, r, []);
      });
    }(c, e.__runtimeHooks), Is(c, Ts()), r && r(u, {
      handleLink: s
    }), u;
}
var Hs = Page,
  Vs = Component;

function Ks(e) {
  var t = e.triggerEvent,
    r = function r(_r35) {
      for (var _len15 = arguments.length, n = new Array(_len15 > 1 ? _len15 - 1 : 0), _key15 = 1; _key15 < _len15; _key15++) {
        n[_key15 - 1] = arguments[_key15];
      }
      return t.apply(e, [(o = _r35, j(o.replace(Q, "-")))].concat(n));
      var o;
    };
  try {
    e.triggerEvent = r;
  } catch (n) {
    e._triggerEvent = r;
  }
}

function Zs(e, t, r) {
  var n = t[e];
  t[e] = n ? function() {
    for (var _len16 = arguments.length, e = new Array(_len16), _key16 = 0; _key16 < _len16; _key16++) {
      e[_key16] = arguments[_key16];
    }
    return Ks(this), n.apply(this, e);
  } : function() {
    Ks(this);
  };
}
Page = function Page(e) {
  return Zs("onLoad", e), Hs(e);
}, Component = function Component(e) {
  Zs("created", e);
  return e.properties && e.properties.uP || (js(e), zs(e)), Vs(e);
};
var Js = Object.freeze({
  __proto__: null,
  handleLink: function handleLink(e) {
    var t = e.detail || e.value,
      r = t.vuePid;
    var n;
    r && (n = _s(this.$vm, r)), n || (n = this.$vm), t.parent = n;
  },
  initLifetimes: function initLifetimes(_ref20) {
    var e = _ref20.mocks,
      t = _ref20.isPage,
      r = _ref20.initRelation,
      n = _ref20.vueOptions;
    return {
      attached: function attached() {
        var o = this.properties;
        ! function(e, t) {
          if (!e) return;
          var r = e.split(","),
            n = r.length;
          1 === n ? t._$vueId = r[0] : 2 === n && (t._$vueId = r[0], t._$vuePid = r[1]);
        }(o.uI, this);
        var i = {
          vuePid: this._$vuePid
        };
        r(this, i);
        var s = this,
          a = t(s);
        var u = o;
        this.$vm = function(e, t) {
          Ns || (Ns = qs().$createComponent);
          var r = Ns(e, t);
          return ki(r.$) || r;
        }({
          type: n,
          props: Us(u, a)
        }, {
          mpType: a ? "page" : "component",
          mpInstance: s,
          slots: o.uS || {},
          parentComponent: i.parent && i.parent.$,
          onBeforeSetup: function onBeforeSetup(t, r) {
            ! function(e, t) {
              Object.defineProperty(e, "refs", {
                get: function get() {
                  var e = {};
                  return function(e, t, r) {
                    e.selectAllComponents(t).forEach(function(e) {
                      var t = e.properties.uR;
                      r[t] = e.$vm || e;
                    });
                  }(t, ".r", e), t.selectAllComponents(".r-i-f").forEach(function(t) {
                    var r = t.properties.uR;
                    r && (e[r] || (e[r] = []), e[r].push(t.$vm || t));
                  }), e;
                }
              });
            }(t, s),
            function(e, t, r) {
              var n = e.ctx;
              r.forEach(function(r) {
                _(t, r) && (e[r] = n[r] = t[r]);
              });
            }(t, s, e),
            function(e, t) {
              ys(e, t);
              var r = e.ctx;
              vs.forEach(function(e) {
                r[e] = function() {
                  var n = r.$scope;
                  for (var _len17 = arguments.length, t = new Array(_len17), _key17 = 0; _key17 < _len17; _key17++) {
                    t[_key17] = arguments[_key17];
                  }
                  if (n && n[e]) return n[e].apply(n, t);
                };
              });
            }(t, r);
          }
        }), a || function(e) {
          var t = e.$options;
          v(t.behaviors) && t.behaviors.includes("uni://form-field") && e.$watch("modelValue", function() {
            e.$scope && e.$scope.setData({
              name: e.name,
              value: e.modelValue
            });
          }, {
            immediate: !0
          });
        }(this.$vm);
      },
      ready: function ready() {
        this.$vm && (this.$vm.$callHook("mounted"), this.$vm.$callHook("onReady"));
      },
      detached: function detached() {
        var e;
        this.$vm && (as(this.$vm.$.uid), e = this.$vm, Ms || (Ms = qs().$destroyComponent), Ms(e));
      }
    };
  },
  initRelation: function initRelation(e, t) {
    e.triggerEvent("__l", t);
  },
  isPage: function isPage(e) {
    return !!e.route;
  },
  mocks: ["__route__", "__wxExparserNodeId__", "__wxWebviewId__"]
});
var Gs = function Gs(e) {
    return App(Cs(e));
  },
  Ys = (Qs = Js, function(e) {
    return Component(Ws(e, Qs));
  });
var Qs;
var Xs = function(e) {
    return function(t) {
      return Component(Fs(t, e));
    };
  }(Js),
  ea = function ea(e) {
    Ps(Cs(e), e);
  },
  ta = function ta(e) {
    var t = Cs(e),
      r = w(getApp) && getApp({
        allowDefault: !0
      });
    if (!r) return;
    e.$.ctx.$scope = r;
    var n = r.globalData;
    n && Object.keys(t.globalData).forEach(function(e) {
      _(n, e) || (n[e] = t.globalData[e]);
    }), Object.keys(t).forEach(function(e) {
      _(r, e) || (r[e] = t[e]);
    }), Ps(t, e);
  };
! function() {
  if (w(wx.preloadAssets)) {
    var _e37 = String.fromCharCode(99, 100, 110, 49, 46, 100, 99, 108, 111, 117, 100, 46, 110, 101, 116, 46, 99, 110);
    setTimeout(function() {
      wx.preloadAssets({
        data: [{
          type: "image",
          src: "https://" + _e37 + "/4f5459334f5449304d53556c643367314d6a59794e6a59325a4752684d546c68597a4668/img/shadow-grey.png"
        }]
      });
    }, 3e3);
  }
}(), wx.createApp = global.createApp = Gs, wx.createPage = Ys, wx.createComponent = Xs, wx.createPluginApp = global.createPluginApp = ea, wx.createSubpackageApp = global.createSubpackageApp = ta;
var ra = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};

function na(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var oa,
  ia,
  sa = {
    exports: {}
  };
/**
 * @license
 * Lodash <https://lodash.com/>
 * Copyright OpenJS Foundation and other contributors <https://openjsf.org/>
 * Released under MIT license <https://lodash.com/license>
 * Based on Underscore.js 1.8.3 <http://underscorejs.org/LICENSE>
 * Copyright Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
 */
oa = sa, ia = sa.exports,
  function() {
    var e,
      t = "Expected a function",
      r = "__lodash_hash_undefined__",
      n = "__lodash_placeholder__",
      o = 16,
      i = 32,
      s = 64,
      a = 128,
      u = 256,
      c = 1 / 0,
      l = 9007199254740991,
      f = NaN,
      h = 4294967295,
      d = [
        ["ary", a],
        ["bind", 1],
        ["bindKey", 2],
        ["curry", 8],
        ["curryRight", o],
        ["flip", 512],
        ["partial", i],
        ["partialRight", s],
        ["rearg", u]
      ],
      p = "[object Arguments]",
      g = "[object Array]",
      m = "[object Boolean]",
      _ = "[object Date]",
      v = "[object Error]",
      y = "[object Function]",
      b = "[object GeneratorFunction]",
      w = "[object Map]",
      S = "[object Number]",
      k = "[object Object]",
      x = "[object Promise]",
      E = "[object RegExp]",
      I = "[object Set]",
      A = "[object String]",
      T = "[object Symbol]",
      O = "[object WeakMap]",
      C = "[object ArrayBuffer]",
      P = "[object DataView]",
      R = "[object Float32Array]",
      j = "[object Float64Array]",
      L = "[object Int8Array]",
      B = "[object Int16Array]",
      U = "[object Int32Array]",
      z = "[object Uint8Array]",
      $ = "[object Uint8ClampedArray]",
      D = "[object Uint16Array]",
      F = "[object Uint32Array]",
      N = /\b__p \+= '';/g,
      M = /\b(__p \+=) '' \+/g,
      q = /(__e\(.*?\)|\b__t\)) \+\n'';/g,
      W = /&(?:amp|lt|gt|quot|#39);/g,
      H = /[&<>"']/g,
      V = RegExp(W.source),
      K = RegExp(H.source),
      Z = /<%-([\s\S]+?)%>/g,
      J = /<%([\s\S]+?)%>/g,
      G = /<%=([\s\S]+?)%>/g,
      Y = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      Q = /^\w*$/,
      X = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      ee = /[\\^$.*+?()[\]{}|]/g,
      te = RegExp(ee.source),
      re = /^\s+/,
      ne = /\s/,
      oe = /\{(?:\n\/\* \[wrapped with .+\] \*\/)?\n?/,
      ie = /\{\n\/\* \[wrapped with (.+)\] \*/,
      se = /,? & /,
      ae = /[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g,
      ue = /[()=,{}\[\]\/\s]/,
      ce = /\\(\\)?/g,
      le = /\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g,
      fe = /\w*$/,
      he = /^[-+]0x[0-9a-f]+$/i,
      de = /^0b[01]+$/i,
      pe = /^\[object .+?Constructor\]$/,
      ge = /^0o[0-7]+$/i,
      me = /^(?:0|[1-9]\d*)$/,
      _e = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,
      ve = /($^)/,
      ye = /['\n\r\u2028\u2029\\]/g,
      be = "\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff",
      we = "\\u2700-\\u27bf",
      Se = "a-z\\xdf-\\xf6\\xf8-\\xff",
      ke = "A-Z\\xc0-\\xd6\\xd8-\\xde",
      xe = "\\xac\\xb1\\xd7\\xf7\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf\\u2000-\\u206f \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000",
      Ee = "['’]",
      Ie = "[\\ud800-\\udfff]",
      Ae = "[" + xe + "]",
      Te = "[" + be + "]",
      Oe = "\\d+",
      Ce = "[\\u2700-\\u27bf]",
      Pe = "[" + Se + "]",
      Re = "[^\\ud800-\\udfff" + xe + Oe + we + Se + ke + "]",
      je = "\\ud83c[\\udffb-\\udfff]",
      Le = "[^\\ud800-\\udfff]",
      Be = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      Ue = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      ze = "[" + ke + "]",
      $e = "(?:" + Pe + "|" + Re + ")",
      De = "(?:" + ze + "|" + Re + ")",
      Fe = "(?:['’](?:d|ll|m|re|s|t|ve))?",
      Ne = "(?:['’](?:D|LL|M|RE|S|T|VE))?",
      Me = "(?:" + Te + "|" + je + ")?",
      qe = "[\\ufe0e\\ufe0f]?",
      We = qe + Me + "(?:\\u200d(?:" + [Le, Be, Ue].join("|") + ")" + qe + Me + ")*",
      He = "(?:" + [Ce, Be, Ue].join("|") + ")" + We,
      Ve = "(?:" + [Le + Te + "?", Te, Be, Ue, Ie].join("|") + ")",
      Ke = RegExp(Ee, "g"),
      Ze = RegExp(Te, "g"),
      Je = RegExp(je + "(?=" + je + ")|" + Ve + We, "g"),
      Ge = RegExp([ze + "?" + Pe + "+" + Fe + "(?=" + [Ae, ze, "$"].join("|") + ")", De + "+" + Ne + "(?=" + [Ae, ze + $e, "$"].join("|") + ")", ze + "?" + $e + "+" + Fe, ze + "+" + Ne, "\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])", "\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])", Oe, He].join("|"), "g"),
      Ye = RegExp("[\\u200d\\ud800-\\udfff" + be + "\\ufe0e\\ufe0f]"),
      Qe = /[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/,
      Xe = ["Array", "Buffer", "DataView", "Date", "Error", "Float32Array", "Float64Array", "Function", "Int8Array", "Int16Array", "Int32Array", "Map", "Math", "Object", "Promise", "RegExp", "Set", "String", "Symbol", "TypeError", "Uint8Array", "Uint8ClampedArray", "Uint16Array", "Uint32Array", "WeakMap", "_", "clearTimeout", "isFinite", "parseInt", "setTimeout"],
      et = -1,
      tt = {};
    tt[R] = tt[j] = tt[L] = tt[B] = tt[U] = tt[z] = tt[$] = tt[D] = tt[F] = !0, tt[p] = tt[g] = tt[C] = tt[m] = tt[P] = tt[_] = tt[v] = tt[y] = tt[w] = tt[S] = tt[k] = tt[E] = tt[I] = tt[A] = tt[O] = !1;
    var rt = {};
    rt[p] = rt[g] = rt[C] = rt[P] = rt[m] = rt[_] = rt[R] = rt[j] = rt[L] = rt[B] = rt[U] = rt[w] = rt[S] = rt[k] = rt[E] = rt[I] = rt[A] = rt[T] = rt[z] = rt[$] = rt[D] = rt[F] = !0, rt[v] = rt[y] = rt[O] = !1;
    var nt = {
        "\\": "\\",
        "'": "'",
        "\n": "n",
        "\r": "r",
        "\u2028": "u2028",
        "\u2029": "u2029"
      },
      ot = parseFloat,
      it = parseInt,
      st = "object" == _typeof2(ra) && ra && ra.Object === Object && ra,
      at = "object" == (typeof self === "undefined" ? "undefined" : _typeof2(self)) && self && self.Object === Object && self,
      ut = st || at || Function("return this")(),
      ct = ia && !ia.nodeType && ia,
      lt = ct && oa && !oa.nodeType && oa,
      ft = lt && lt.exports === ct,
      ht = ft && st.process,
      dt = function() {
        try {
          var e = lt && lt.require && lt.require("util").types;
          return e || ht && ht.binding && ht.binding("util");
        } catch (Kd) {}
      }(),
      pt = dt && dt.isArrayBuffer,
      gt = dt && dt.isDate,
      mt = dt && dt.isMap,
      _t = dt && dt.isRegExp,
      vt = dt && dt.isSet,
      yt = dt && dt.isTypedArray;

    function bt(e, t, r) {
      switch (r.length) {
        case 0:
          return e.call(t);
        case 1:
          return e.call(t, r[0]);
        case 2:
          return e.call(t, r[0], r[1]);
        case 3:
          return e.call(t, r[0], r[1], r[2]);
      }
      return e.apply(t, r);
    }

    function wt(e, t, r, n) {
      for (var o = -1, i = null == e ? 0 : e.length; ++o < i;) {
        var s = e[o];
        t(n, s, r(s), e);
      }
      return n;
    }

    function St(e, t) {
      for (var r = -1, n = null == e ? 0 : e.length; ++r < n && !1 !== t(e[r], r, e););
      return e;
    }

    function kt(e, t) {
      for (var r = null == e ? 0 : e.length; r-- && !1 !== t(e[r], r, e););
      return e;
    }

    function xt(e, t) {
      for (var r = -1, n = null == e ? 0 : e.length; ++r < n;)
        if (!t(e[r], r, e)) return !1;
      return !0;
    }

    function Et(e, t) {
      for (var r = -1, n = null == e ? 0 : e.length, o = 0, i = []; ++r < n;) {
        var s = e[r];
        t(s, r, e) && (i[o++] = s);
      }
      return i;
    }

    function It(e, t) {
      return !(null == e || !e.length) && Ut(e, t, 0) > -1;
    }

    function At(e, t, r) {
      for (var n = -1, o = null == e ? 0 : e.length; ++n < o;)
        if (r(t, e[n])) return !0;
      return !1;
    }

    function Tt(e, t) {
      for (var r = -1, n = null == e ? 0 : e.length, o = Array(n); ++r < n;) o[r] = t(e[r], r, e);
      return o;
    }

    function Ot(e, t) {
      for (var r = -1, n = t.length, o = e.length; ++r < n;) e[o + r] = t[r];
      return e;
    }

    function Ct(e, t, r, n) {
      var o = -1,
        i = null == e ? 0 : e.length;
      for (n && i && (r = e[++o]); ++o < i;) r = t(r, e[o], o, e);
      return r;
    }

    function Pt(e, t, r, n) {
      var o = null == e ? 0 : e.length;
      for (n && o && (r = e[--o]); o--;) r = t(r, e[o], o, e);
      return r;
    }

    function Rt(e, t) {
      for (var r = -1, n = null == e ? 0 : e.length; ++r < n;)
        if (t(e[r], r, e)) return !0;
      return !1;
    }
    var jt = Ft("length");

    function Lt(e, t, r) {
      var n;
      return r(e, function(e, r, o) {
        if (t(e, r, o)) return n = r, !1;
      }), n;
    }

    function Bt(e, t, r, n) {
      for (var o = e.length, i = r + (n ? 1 : -1); n ? i-- : ++i < o;)
        if (t(e[i], i, e)) return i;
      return -1;
    }

    function Ut(e, t, r) {
      return t == t ? function(e, t, r) {
        for (var n = r - 1, o = e.length; ++n < o;)
          if (e[n] === t) return n;
        return -1;
      }(e, t, r) : Bt(e, $t, r);
    }

    function zt(e, t, r, n) {
      for (var o = r - 1, i = e.length; ++o < i;)
        if (n(e[o], t)) return o;
      return -1;
    }

    function $t(e) {
      return e != e;
    }

    function Dt(e, t) {
      var r = null == e ? 0 : e.length;
      return r ? qt(e, t) / r : f;
    }

    function Ft(t) {
      return function(r) {
        return null == r ? e : r[t];
      };
    }

    function Nt(t) {
      return function(r) {
        return null == t ? e : t[r];
      };
    }

    function Mt(e, t, r, n, o) {
      return o(e, function(e, o, i) {
        r = n ? (n = !1, e) : t(r, e, o, i);
      }), r;
    }

    function qt(t, r) {
      for (var n, o = -1, i = t.length; ++o < i;) {
        var s = r(t[o]);
        s !== e && (n = n === e ? s : n + s);
      }
      return n;
    }

    function Wt(e, t) {
      for (var r = -1, n = Array(e); ++r < e;) n[r] = t(r);
      return n;
    }

    function Ht(e) {
      return e ? e.slice(0, ur(e) + 1).replace(re, "") : e;
    }

    function Vt(e) {
      return function(t) {
        return e(t);
      };
    }

    function Kt(e, t) {
      return Tt(t, function(t) {
        return e[t];
      });
    }

    function Zt(e, t) {
      return e.has(t);
    }

    function Jt(e, t) {
      for (var r = -1, n = e.length; ++r < n && Ut(t, e[r], 0) > -1;);
      return r;
    }

    function Gt(e, t) {
      for (var r = e.length; r-- && Ut(t, e[r], 0) > -1;);
      return r;
    }

    function Yt(e, t) {
      for (var r = e.length, n = 0; r--;) e[r] === t && ++n;
      return n;
    }
    var Qt = Nt({
        "À": "A",
        "Á": "A",
        "Â": "A",
        "Ã": "A",
        "Ä": "A",
        "Å": "A",
        "à": "a",
        "á": "a",
        "â": "a",
        "ã": "a",
        "ä": "a",
        "å": "a",
        "Ç": "C",
        "ç": "c",
        "Ð": "D",
        "ð": "d",
        "È": "E",
        "É": "E",
        "Ê": "E",
        "Ë": "E",
        "è": "e",
        "é": "e",
        "ê": "e",
        "ë": "e",
        "Ì": "I",
        "Í": "I",
        "Î": "I",
        "Ï": "I",
        "ì": "i",
        "í": "i",
        "î": "i",
        "ï": "i",
        "Ñ": "N",
        "ñ": "n",
        "Ò": "O",
        "Ó": "O",
        "Ô": "O",
        "Õ": "O",
        "Ö": "O",
        "Ø": "O",
        "ò": "o",
        "ó": "o",
        "ô": "o",
        "õ": "o",
        "ö": "o",
        "ø": "o",
        "Ù": "U",
        "Ú": "U",
        "Û": "U",
        "Ü": "U",
        "ù": "u",
        "ú": "u",
        "û": "u",
        "ü": "u",
        "Ý": "Y",
        "ý": "y",
        "ÿ": "y",
        "Æ": "Ae",
        "æ": "ae",
        "Þ": "Th",
        "þ": "th",
        "ß": "ss",
        "Ā": "A",
        "Ă": "A",
        "Ą": "A",
        "ā": "a",
        "ă": "a",
        "ą": "a",
        "Ć": "C",
        "Ĉ": "C",
        "Ċ": "C",
        "Č": "C",
        "ć": "c",
        "ĉ": "c",
        "ċ": "c",
        "č": "c",
        "Ď": "D",
        "Đ": "D",
        "ď": "d",
        "đ": "d",
        "Ē": "E",
        "Ĕ": "E",
        "Ė": "E",
        "Ę": "E",
        "Ě": "E",
        "ē": "e",
        "ĕ": "e",
        "ė": "e",
        "ę": "e",
        "ě": "e",
        "Ĝ": "G",
        "Ğ": "G",
        "Ġ": "G",
        "Ģ": "G",
        "ĝ": "g",
        "ğ": "g",
        "ġ": "g",
        "ģ": "g",
        "Ĥ": "H",
        "Ħ": "H",
        "ĥ": "h",
        "ħ": "h",
        "Ĩ": "I",
        "Ī": "I",
        "Ĭ": "I",
        "Į": "I",
        "İ": "I",
        "ĩ": "i",
        "ī": "i",
        "ĭ": "i",
        "į": "i",
        "ı": "i",
        "Ĵ": "J",
        "ĵ": "j",
        "Ķ": "K",
        "ķ": "k",
        "ĸ": "k",
        "Ĺ": "L",
        "Ļ": "L",
        "Ľ": "L",
        "Ŀ": "L",
        "Ł": "L",
        "ĺ": "l",
        "ļ": "l",
        "ľ": "l",
        "ŀ": "l",
        "ł": "l",
        "Ń": "N",
        "Ņ": "N",
        "Ň": "N",
        "Ŋ": "N",
        "ń": "n",
        "ņ": "n",
        "ň": "n",
        "ŋ": "n",
        "Ō": "O",
        "Ŏ": "O",
        "Ő": "O",
        "ō": "o",
        "ŏ": "o",
        "ő": "o",
        "Ŕ": "R",
        "Ŗ": "R",
        "Ř": "R",
        "ŕ": "r",
        "ŗ": "r",
        "ř": "r",
        "Ś": "S",
        "Ŝ": "S",
        "Ş": "S",
        "Š": "S",
        "ś": "s",
        "ŝ": "s",
        "ş": "s",
        "š": "s",
        "Ţ": "T",
        "Ť": "T",
        "Ŧ": "T",
        "ţ": "t",
        "ť": "t",
        "ŧ": "t",
        "Ũ": "U",
        "Ū": "U",
        "Ŭ": "U",
        "Ů": "U",
        "Ű": "U",
        "Ų": "U",
        "ũ": "u",
        "ū": "u",
        "ŭ": "u",
        "ů": "u",
        "ű": "u",
        "ų": "u",
        "Ŵ": "W",
        "ŵ": "w",
        "Ŷ": "Y",
        "ŷ": "y",
        "Ÿ": "Y",
        "Ź": "Z",
        "Ż": "Z",
        "Ž": "Z",
        "ź": "z",
        "ż": "z",
        "ž": "z",
        "Ĳ": "IJ",
        "ĳ": "ij",
        "Œ": "Oe",
        "œ": "oe",
        "ŉ": "'n",
        "ſ": "s"
      }),
      Xt = Nt({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      });

    function er(e) {
      return "\\" + nt[e];
    }

    function tr(e) {
      return Ye.test(e);
    }

    function rr(e) {
      var t = -1,
        r = Array(e.size);
      return e.forEach(function(e, n) {
        r[++t] = [n, e];
      }), r;
    }

    function nr(e, t) {
      return function(r) {
        return e(t(r));
      };
    }

    function or(e, t) {
      for (var r = -1, o = e.length, i = 0, s = []; ++r < o;) {
        var a = e[r];
        a !== t && a !== n || (e[r] = n, s[i++] = r);
      }
      return s;
    }

    function ir(e) {
      var t = -1,
        r = Array(e.size);
      return e.forEach(function(e) {
        r[++t] = e;
      }), r;
    }

    function sr(e) {
      return tr(e) ? function(e) {
        for (var t = Je.lastIndex = 0; Je.test(e);) ++t;
        return t;
      }(e) : jt(e);
    }

    function ar(e) {
      return tr(e) ? function(e) {
        return e.match(Je) || [];
      }(e) : function(e) {
        return e.split("");
      }(e);
    }

    function ur(e) {
      for (var t = e.length; t-- && ne.test(e.charAt(t)););
      return t;
    }
    var cr = Nt({
        "&amp;": "&",
        "&lt;": "<",
        "&gt;": ">",
        "&quot;": '"',
        "&#39;": "'"
      }),
      lr = function ne(be) {
        var we,
          Se = (be = null == be ? ut : lr.defaults(ut.Object(), be, lr.pick(ut, Xe))).Array,
          ke = be.Date,
          xe = be.Error,
          Ee = be.Function,
          Ie = be.Math,
          Ae = be.Object,
          Te = be.RegExp,
          Oe = be.String,
          Ce = be.TypeError,
          Pe = Se.prototype,
          Re = Ee.prototype,
          je = Ae.prototype,
          Le = be["__core-js_shared__"],
          Be = Re.toString,
          Ue = je.hasOwnProperty,
          ze = 0,
          $e = (we = /[^.]+$/.exec(Le && Le.keys && Le.keys.IE_PROTO || "")) ? "Symbol(src)_1." + we : "",
          De = je.toString,
          Fe = Be.call(Ae),
          Ne = ut._,
          Me = Te("^" + Be.call(Ue).replace(ee, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
          qe = ft ? be.Buffer : e,
          We = be.Symbol,
          He = be.Uint8Array,
          Ve = qe ? qe.allocUnsafe : e,
          Je = nr(Ae.getPrototypeOf, Ae),
          Ye = Ae.create,
          nt = je.propertyIsEnumerable,
          st = Pe.splice,
          at = We ? We.isConcatSpreadable : e,
          ct = We ? We.iterator : e,
          lt = We ? We.toStringTag : e,
          ht = function() {
            try {
              var e = di(Ae, "defineProperty");
              return e({}, "", {}), e;
            } catch (Kd) {}
          }(),
          dt = be.clearTimeout !== ut.clearTimeout && be.clearTimeout,
          jt = ke && ke.now !== ut.Date.now && ke.now,
          Nt = be.setTimeout !== ut.setTimeout && be.setTimeout,
          fr = Ie.ceil,
          hr = Ie.floor,
          dr = Ae.getOwnPropertySymbols,
          pr = qe ? qe.isBuffer : e,
          gr = be.isFinite,
          mr = Pe.join,
          _r = nr(Ae.keys, Ae),
          vr = Ie.max,
          yr = Ie.min,
          br = ke.now,
          wr = be.parseInt,
          Sr = Ie.random,
          kr = Pe.reverse,
          xr = di(be, "DataView"),
          Er = di(be, "Map"),
          Ir = di(be, "Promise"),
          Ar = di(be, "Set"),
          Tr = di(be, "WeakMap"),
          Or = di(Ae, "create"),
          Cr = Tr && new Tr(),
          Pr = {},
          Rr = qi(xr),
          jr = qi(Er),
          Lr = qi(Ir),
          Br = qi(Ar),
          Ur = qi(Tr),
          zr = We ? We.prototype : e,
          $r = zr ? zr.valueOf : e,
          Dr = zr ? zr.toString : e;

        function Fr(e) {
          if (sa(e) && !Js(e) && !(e instanceof Wr)) {
            if (e instanceof qr) return e;
            if (Ue.call(e, "__wrapped__")) return Wi(e);
          }
          return new qr(e);
        }
        var Nr = function() {
          function t() {}
          return function(r) {
            if (!ia(r)) return {};
            if (Ye) return Ye(r);
            t.prototype = r;
            var n = new t();
            return t.prototype = e, n;
          };
        }();

        function Mr() {}

        function qr(t, r) {
          this.__wrapped__ = t, this.__actions__ = [], this.__chain__ = !!r, this.__index__ = 0, this.__values__ = e;
        }

        function Wr(e) {
          this.__wrapped__ = e, this.__actions__ = [], this.__dir__ = 1, this.__filtered__ = !1, this.__iteratees__ = [], this.__takeCount__ = h, this.__views__ = [];
        }

        function Hr(e) {
          var t = -1,
            r = null == e ? 0 : e.length;
          for (this.clear(); ++t < r;) {
            var n = e[t];
            this.set(n[0], n[1]);
          }
        }

        function Vr(e) {
          var t = -1,
            r = null == e ? 0 : e.length;
          for (this.clear(); ++t < r;) {
            var n = e[t];
            this.set(n[0], n[1]);
          }
        }

        function Kr(e) {
          var t = -1,
            r = null == e ? 0 : e.length;
          for (this.clear(); ++t < r;) {
            var n = e[t];
            this.set(n[0], n[1]);
          }
        }

        function Zr(e) {
          var t = -1,
            r = null == e ? 0 : e.length;
          for (this.__data__ = new Kr(); ++t < r;) this.add(e[t]);
        }

        function Jr(e) {
          var t = this.__data__ = new Vr(e);
          this.size = t.size;
        }

        function Gr(e, t) {
          var r = Js(e),
            n = !r && Zs(e),
            o = !r && !n && Xs(e),
            i = !r && !n && !o && pa(e),
            s = r || n || o || i,
            a = s ? Wt(e.length, Oe) : [],
            u = a.length;
          for (var c in e) !t && !Ue.call(e, c) || s && ("length" == c || o && ("offset" == c || "parent" == c) || i && ("buffer" == c || "byteLength" == c || "byteOffset" == c) || bi(c, u)) || a.push(c);
          return a;
        }

        function Yr(t) {
          var r = t.length;
          return r ? t[Jn(0, r - 1)] : e;
        }

        function Qr(e, t) {
          return zi(Po(e), un(t, 0, e.length));
        }

        function Xr(e) {
          return zi(Po(e));
        }

        function en(t, r, n) {
          (n !== e && !Hs(t[r], n) || n === e && !(r in t)) && sn(t, r, n);
        }

        function tn(t, r, n) {
          var o = t[r];
          Ue.call(t, r) && Hs(o, n) && (n !== e || r in t) || sn(t, r, n);
        }

        function rn(e, t) {
          for (var r = e.length; r--;)
            if (Hs(e[r][0], t)) return r;
          return -1;
        }

        function nn(e, t, r, n) {
          return dn(e, function(e, o, i) {
            t(n, e, r(e), i);
          }), n;
        }

        function on(e, t) {
          return e && Ro(t, Ua(t), e);
        }

        function sn(e, t, r) {
          "__proto__" == t && ht ? ht(e, t, {
            configurable: !0,
            enumerable: !0,
            value: r,
            writable: !0
          }) : e[t] = r;
        }

        function an(t, r) {
          for (var n = -1, o = r.length, i = Se(o), s = null == t; ++n < o;) i[n] = s ? e : Pa(t, r[n]);
          return i;
        }

        function un(t, r, n) {
          return t == t && (n !== e && (t = t <= n ? t : n), r !== e && (t = t >= r ? t : r)), t;
        }

        function cn(t, r, n, o, i, s) {
          var a,
            u = 1 & r,
            c = 2 & r,
            l = 4 & r;
          if (n && (a = i ? n(t, o, i, s) : n(t)), a !== e) return a;
          if (!ia(t)) return t;
          var f = Js(t);
          if (f) {
            if (a = function(e) {
                var t = e.length,
                  r = new e.constructor(t);
                return t && "string" == typeof e[0] && Ue.call(e, "index") && (r.index = e.index, r.input = e.input), r;
              }(t), !u) return Po(t, a);
          } else {
            var h = mi(t),
              d = h == y || h == b;
            if (Xs(t)) return Eo(t, u);
            if (h == k || h == p || d && !i) {
              if (a = c || d ? {} : vi(t), !u) return c ? function(e, t) {
                return Ro(e, gi(e), t);
              }(t, function(e, t) {
                return e && Ro(t, za(t), e);
              }(a, t)) : function(e, t) {
                return Ro(e, pi(e), t);
              }(t, on(a, t));
            } else {
              if (!rt[h]) return i ? t : {};
              a = function(e, t, r) {
                var n,
                  o = e.constructor;
                switch (t) {
                  case C:
                    return Io(e);
                  case m:
                  case _:
                    return new o(+e);
                  case P:
                    return function(e, t) {
                      var r = t ? Io(e.buffer) : e.buffer;
                      return new e.constructor(r, e.byteOffset, e.byteLength);
                    }(e, r);
                  case R:
                  case j:
                  case L:
                  case B:
                  case U:
                  case z:
                  case $:
                  case D:
                  case F:
                    return Ao(e, r);
                  case w:
                    return new o();
                  case S:
                  case A:
                    return new o(e);
                  case E:
                    return function(e) {
                      var t = new e.constructor(e.source, fe.exec(e));
                      return t.lastIndex = e.lastIndex, t;
                    }(e);
                  case I:
                    return new o();
                  case T:
                    return n = e, $r ? Ae($r.call(n)) : {};
                }
              }(t, h, u);
            }
          }
          s || (s = new Jr());
          var g = s.get(t);
          if (g) return g;
          s.set(t, a), fa(t) ? t.forEach(function(e) {
            a.add(cn(e, r, n, e, t, s));
          }) : aa(t) && t.forEach(function(e, o) {
            a.set(o, cn(e, r, n, o, t, s));
          });
          var v = f ? e : (l ? c ? si : ii : c ? za : Ua)(t);
          return St(v || t, function(e, o) {
            v && (e = t[o = e]), tn(a, o, cn(e, r, n, o, t, s));
          }), a;
        }

        function ln(t, r, n) {
          var o = n.length;
          if (null == t) return !o;
          for (t = Ae(t); o--;) {
            var i = n[o],
              s = r[i],
              a = t[i];
            if (a === e && !(i in t) || !s(a)) return !1;
          }
          return !0;
        }

        function fn(r, n, o) {
          if ("function" != typeof r) throw new Ce(t);
          return ji(function() {
            r.apply(e, o);
          }, n);
        }

        function hn(e, t, r, n) {
          var o = -1,
            i = It,
            s = !0,
            a = e.length,
            u = [],
            c = t.length;
          if (!a) return u;
          r && (t = Tt(t, Vt(r))), n ? (i = At, s = !1) : t.length >= 200 && (i = Zt, s = !1, t = new Zr(t));
          e: for (; ++o < a;) {
            var l = e[o],
              f = null == r ? l : r(l);
            if (l = n || 0 !== l ? l : 0, s && f == f) {
              for (var h = c; h--;)
                if (t[h] === f) continue e;
              u.push(l);
            } else i(t, f, n) || u.push(l);
          }
          return u;
        }
        Fr.templateSettings = {
          escape: Z,
          evaluate: J,
          interpolate: G,
          variable: "",
          imports: {
            _: Fr
          }
        }, Fr.prototype = Mr.prototype, Fr.prototype.constructor = Fr, qr.prototype = Nr(Mr.prototype), qr.prototype.constructor = qr, Wr.prototype = Nr(Mr.prototype), Wr.prototype.constructor = Wr, Hr.prototype.clear = function() {
          this.__data__ = Or ? Or(null) : {}, this.size = 0;
        }, Hr.prototype.delete = function(e) {
          var t = this.has(e) && delete this.__data__[e];
          return this.size -= t ? 1 : 0, t;
        }, Hr.prototype.get = function(t) {
          var n = this.__data__;
          if (Or) {
            var o = n[t];
            return o === r ? e : o;
          }
          return Ue.call(n, t) ? n[t] : e;
        }, Hr.prototype.has = function(t) {
          var r = this.__data__;
          return Or ? r[t] !== e : Ue.call(r, t);
        }, Hr.prototype.set = function(t, n) {
          var o = this.__data__;
          return this.size += this.has(t) ? 0 : 1, o[t] = Or && n === e ? r : n, this;
        }, Vr.prototype.clear = function() {
          this.__data__ = [], this.size = 0;
        }, Vr.prototype.delete = function(e) {
          var t = this.__data__,
            r = rn(t, e);
          return !(r < 0 || (r == t.length - 1 ? t.pop() : st.call(t, r, 1), --this.size, 0));
        }, Vr.prototype.get = function(t) {
          var r = this.__data__,
            n = rn(r, t);
          return n < 0 ? e : r[n][1];
        }, Vr.prototype.has = function(e) {
          return rn(this.__data__, e) > -1;
        }, Vr.prototype.set = function(e, t) {
          var r = this.__data__,
            n = rn(r, e);
          return n < 0 ? (++this.size, r.push([e, t])) : r[n][1] = t, this;
        }, Kr.prototype.clear = function() {
          this.size = 0, this.__data__ = {
            hash: new Hr(),
            map: new(Er || Vr)(),
            string: new Hr()
          };
        }, Kr.prototype.delete = function(e) {
          var t = fi(this, e).delete(e);
          return this.size -= t ? 1 : 0, t;
        }, Kr.prototype.get = function(e) {
          return fi(this, e).get(e);
        }, Kr.prototype.has = function(e) {
          return fi(this, e).has(e);
        }, Kr.prototype.set = function(e, t) {
          var r = fi(this, e),
            n = r.size;
          return r.set(e, t), this.size += r.size == n ? 0 : 1, this;
        }, Zr.prototype.add = Zr.prototype.push = function(e) {
          return this.__data__.set(e, r), this;
        }, Zr.prototype.has = function(e) {
          return this.__data__.has(e);
        }, Jr.prototype.clear = function() {
          this.__data__ = new Vr(), this.size = 0;
        }, Jr.prototype.delete = function(e) {
          var t = this.__data__,
            r = t.delete(e);
          return this.size = t.size, r;
        }, Jr.prototype.get = function(e) {
          return this.__data__.get(e);
        }, Jr.prototype.has = function(e) {
          return this.__data__.has(e);
        }, Jr.prototype.set = function(e, t) {
          var r = this.__data__;
          if (r instanceof Vr) {
            var n = r.__data__;
            if (!Er || n.length < 199) return n.push([e, t]), this.size = ++r.size, this;
            r = this.__data__ = new Kr(n);
          }
          return r.set(e, t), this.size = r.size, this;
        };
        var dn = Bo(wn),
          pn = Bo(Sn, !0);

        function gn(e, t) {
          var r = !0;
          return dn(e, function(e, n, o) {
            return r = !!t(e, n, o);
          }), r;
        }

        function mn(t, r, n) {
          for (var o = -1, i = t.length; ++o < i;) {
            var s = t[o],
              a = r(s);
            if (null != a && (u === e ? a == a && !da(a) : n(a, u))) var u = a,
              c = s;
          }
          return c;
        }

        function _n(e, t) {
          var r = [];
          return dn(e, function(e, n, o) {
            t(e, n, o) && r.push(e);
          }), r;
        }

        function vn(e, t, r, n, o) {
          var i = -1,
            s = e.length;
          for (r || (r = yi), o || (o = []); ++i < s;) {
            var a = e[i];
            t > 0 && r(a) ? t > 1 ? vn(a, t - 1, r, n, o) : Ot(o, a) : n || (o[o.length] = a);
          }
          return o;
        }
        var yn = Uo(),
          bn = Uo(!0);

        function wn(e, t) {
          return e && yn(e, t, Ua);
        }

        function Sn(e, t) {
          return e && bn(e, t, Ua);
        }

        function kn(e, t) {
          return Et(t, function(t) {
            return ra(e[t]);
          });
        }

        function xn(t, r) {
          for (var n = 0, o = (r = wo(r, t)).length; null != t && n < o;) t = t[Mi(r[n++])];
          return n && n == o ? t : e;
        }

        function En(e, t, r) {
          var n = t(e);
          return Js(e) ? n : Ot(n, r(e));
        }

        function In(t) {
          return null == t ? t === e ? "[object Undefined]" : "[object Null]" : lt && lt in Ae(t) ? function(t) {
            var r = Ue.call(t, lt),
              n = t[lt];
            try {
              t[lt] = e;
              var o = !0;
            } catch (Kd) {}
            var i = De.call(t);
            return o && (r ? t[lt] = n : delete t[lt]), i;
          }(t) : function(e) {
            return De.call(e);
          }(t);
        }

        function An(e, t) {
          return e > t;
        }

        function Tn(e, t) {
          return null != e && Ue.call(e, t);
        }

        function On(e, t) {
          return null != e && t in Ae(e);
        }

        function Cn(t, r, n) {
          for (var o = n ? At : It, i = t[0].length, s = t.length, a = s, u = Se(s), c = 1 / 0, l = []; a--;) {
            var f = t[a];
            a && r && (f = Tt(f, Vt(r))), c = yr(f.length, c), u[a] = !n && (r || i >= 120 && f.length >= 120) ? new Zr(a && f) : e;
          }
          f = t[0];
          var h = -1,
            d = u[0];
          e: for (; ++h < i && l.length < c;) {
            var p = f[h],
              g = r ? r(p) : p;
            if (p = n || 0 !== p ? p : 0, !(d ? Zt(d, g) : o(l, g, n))) {
              for (a = s; --a;) {
                var m = u[a];
                if (!(m ? Zt(m, g) : o(t[a], g, n))) continue e;
              }
              d && d.push(g), l.push(p);
            }
          }
          return l;
        }

        function Pn(t, r, n) {
          var o = null == (t = Oi(t, r = wo(r, t))) ? t : t[Mi(ts(r))];
          return null == o ? e : bt(o, t, n);
        }

        function Rn(e) {
          return sa(e) && In(e) == p;
        }

        function jn(t, r, n, o, i) {
          return t === r || (null == t || null == r || !sa(t) && !sa(r) ? t != t && r != r : function(t, r, n, o, i, s) {
            var a = Js(t),
              u = Js(r),
              c = a ? g : mi(t),
              l = u ? g : mi(r),
              f = (c = c == p ? k : c) == k,
              h = (l = l == p ? k : l) == k,
              d = c == l;
            if (d && Xs(t)) {
              if (!Xs(r)) return !1;
              a = !0, f = !1;
            }
            if (d && !f) return s || (s = new Jr()), a || pa(t) ? ni(t, r, n, o, i, s) : function(e, t, r, n, o, i, s) {
              switch (r) {
                case P:
                  if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return !1;
                  e = e.buffer, t = t.buffer;
                case C:
                  return !(e.byteLength != t.byteLength || !i(new He(e), new He(t)));
                case m:
                case _:
                case S:
                  return Hs(+e, +t);
                case v:
                  return e.name == t.name && e.message == t.message;
                case E:
                case A:
                  return e == t + "";
                case w:
                  var a = rr;
                case I:
                  var u = 1 & n;
                  if (a || (a = ir), e.size != t.size && !u) return !1;
                  var c = s.get(e);
                  if (c) return c == t;
                  n |= 2, s.set(e, t);
                  var l = ni(a(e), a(t), n, o, i, s);
                  return s.delete(e), l;
                case T:
                  if ($r) return $r.call(e) == $r.call(t);
              }
              return !1;
            }(t, r, c, n, o, i, s);
            if (!(1 & n)) {
              var y = f && Ue.call(t, "__wrapped__"),
                b = h && Ue.call(r, "__wrapped__");
              if (y || b) {
                var x = y ? t.value() : t,
                  O = b ? r.value() : r;
                return s || (s = new Jr()), i(x, O, n, o, s);
              }
            }
            return !!d && (s || (s = new Jr()), function(t, r, n, o, i, s) {
              var a = 1 & n,
                u = ii(t),
                c = u.length,
                l = ii(r).length;
              if (c != l && !a) return !1;
              for (var f = c; f--;) {
                var h = u[f];
                if (!(a ? h in r : Ue.call(r, h))) return !1;
              }
              var d = s.get(t),
                p = s.get(r);
              if (d && p) return d == r && p == t;
              var g = !0;
              s.set(t, r), s.set(r, t);
              for (var m = a; ++f < c;) {
                var _ = t[h = u[f]],
                  v = r[h];
                if (o) var y = a ? o(v, _, h, r, t, s) : o(_, v, h, t, r, s);
                if (!(y === e ? _ === v || i(_, v, n, o, s) : y)) {
                  g = !1;
                  break;
                }
                m || (m = "constructor" == h);
              }
              if (g && !m) {
                var b = t.constructor,
                  w = r.constructor;
                b == w || !("constructor" in t) || !("constructor" in r) || "function" == typeof b && b instanceof b && "function" == typeof w && w instanceof w || (g = !1);
              }
              return s.delete(t), s.delete(r), g;
            }(t, r, n, o, i, s));
          }(t, r, n, o, jn, i));
        }

        function Ln(t, r, n, o) {
          var i = n.length,
            s = i,
            a = !o;
          if (null == t) return !s;
          for (t = Ae(t); i--;) {
            var u = n[i];
            if (a && u[2] ? u[1] !== t[u[0]] : !(u[0] in t)) return !1;
          }
          for (; ++i < s;) {
            var c = (u = n[i])[0],
              l = t[c],
              f = u[1];
            if (a && u[2]) {
              if (l === e && !(c in t)) return !1;
            } else {
              var h = new Jr();
              if (o) var d = o(l, f, c, t, r, h);
              if (!(d === e ? jn(f, l, 3, o, h) : d)) return !1;
            }
          }
          return !0;
        }

        function Bn(e) {
          return !(!ia(e) || (t = e, $e && $e in t)) && (ra(e) ? Me : pe).test(qi(e));
          var t;
        }

        function Un(e) {
          return "function" == typeof e ? e : null == e ? uu : "object" == _typeof2(e) ? Js(e) ? Mn(e[0], e[1]) : Nn(e) : _u(e);
        }

        function zn(e) {
          if (!Ei(e)) return _r(e);
          var t = [];
          for (var r in Ae(e)) Ue.call(e, r) && "constructor" != r && t.push(r);
          return t;
        }

        function $n(e) {
          if (!ia(e)) return function(e) {
            var t = [];
            if (null != e)
              for (var r in Ae(e)) t.push(r);
            return t;
          }(e);
          var t = Ei(e),
            r = [];
          for (var n in e)("constructor" != n || !t && Ue.call(e, n)) && r.push(n);
          return r;
        }

        function Dn(e, t) {
          return e < t;
        }

        function Fn(e, t) {
          var r = -1,
            n = Ys(e) ? Se(e.length) : [];
          return dn(e, function(e, o, i) {
            n[++r] = t(e, o, i);
          }), n;
        }

        function Nn(e) {
          var t = hi(e);
          return 1 == t.length && t[0][2] ? Ai(t[0][0], t[0][1]) : function(r) {
            return r === e || Ln(r, e, t);
          };
        }

        function Mn(t, r) {
          return Si(t) && Ii(r) ? Ai(Mi(t), r) : function(n) {
            var o = Pa(n, t);
            return o === e && o === r ? Ra(n, t) : jn(r, o, 3);
          };
        }

        function qn(t, r, n, o, i) {
          t !== r && yn(r, function(s, a) {
            if (i || (i = new Jr()), ia(s)) ! function(t, r, n, o, i, s, a) {
              var u = Pi(t, n),
                c = Pi(r, n),
                l = a.get(c);
              if (l) en(t, n, l);
              else {
                var f = s ? s(u, c, n + "", t, r, a) : e,
                  h = f === e;
                if (h) {
                  var d = Js(c),
                    p = !d && Xs(c),
                    g = !d && !p && pa(c);
                  f = c, d || p || g ? Js(u) ? f = u : Qs(u) ? f = Po(u) : p ? (h = !1, f = Eo(c, !0)) : g ? (h = !1, f = Ao(c, !0)) : f = [] : ca(c) || Zs(c) ? (f = u, Zs(u) ? f = Sa(u) : ia(u) && !ra(u) || (f = vi(c))) : h = !1;
                }
                h && (a.set(c, f), i(f, c, o, s, a), a.delete(c)), en(t, n, f);
              }
            }(t, r, a, n, qn, o, i);
            else {
              var u = o ? o(Pi(t, a), s, a + "", t, r, i) : e;
              u === e && (u = s), en(t, a, u);
            }
          }, za);
        }

        function Wn(t, r) {
          var n = t.length;
          if (n) return bi(r += r < 0 ? n : 0, n) ? t[r] : e;
        }

        function Hn(e, t, r) {
          t = t.length ? Tt(t, function(e) {
            return Js(e) ? function(t) {
              return xn(t, 1 === e.length ? e[0] : e);
            } : e;
          }) : [uu];
          var n = -1;
          return t = Tt(t, Vt(li())),
            function(e, t) {
              var r = e.length;
              for (e.sort(t); r--;) e[r] = e[r].value;
              return e;
            }(Fn(e, function(e, r, o) {
              return {
                criteria: Tt(t, function(t) {
                  return t(e);
                }),
                index: ++n,
                value: e
              };
            }), function(e, t) {
              return function(e, t, r) {
                for (var n = -1, o = e.criteria, i = t.criteria, s = o.length, a = r.length; ++n < s;) {
                  var u = To(o[n], i[n]);
                  if (u) return n >= a ? u : u * ("desc" == r[n] ? -1 : 1);
                }
                return e.index - t.index;
              }(e, t, r);
            });
        }

        function Vn(e, t, r) {
          for (var n = -1, o = t.length, i = {}; ++n < o;) {
            var s = t[n],
              a = xn(e, s);
            r(a, s) && eo(i, wo(s, e), a);
          }
          return i;
        }

        function Kn(e, t, r, n) {
          var o = n ? zt : Ut,
            i = -1,
            s = t.length,
            a = e;
          for (e === t && (t = Po(t)), r && (a = Tt(e, Vt(r))); ++i < s;)
            for (var u = 0, c = t[i], l = r ? r(c) : c;
              (u = o(a, l, u, n)) > -1;) a !== e && st.call(a, u, 1), st.call(e, u, 1);
          return e;
        }

        function Zn(e, t) {
          for (var r = e ? t.length : 0, n = r - 1; r--;) {
            var o = t[r];
            if (r == n || o !== i) {
              var i = o;
              bi(o) ? st.call(e, o, 1) : ho(e, o);
            }
          }
          return e;
        }

        function Jn(e, t) {
          return e + hr(Sr() * (t - e + 1));
        }

        function Gn(e, t) {
          var r = "";
          if (!e || t < 1 || t > l) return r;
          do {
            t % 2 && (r += e), (t = hr(t / 2)) && (e += e);
          } while (t);
          return r;
        }

        function Yn(e, t) {
          return Li(Ti(e, t, uu), e + "");
        }

        function Qn(e) {
          return Yr(Ha(e));
        }

        function Xn(e, t) {
          var r = Ha(e);
          return zi(r, un(t, 0, r.length));
        }

        function eo(t, r, n, o) {
          if (!ia(t)) return t;
          for (var i = -1, s = (r = wo(r, t)).length, a = s - 1, u = t; null != u && ++i < s;) {
            var c = Mi(r[i]),
              l = n;
            if ("__proto__" === c || "constructor" === c || "prototype" === c) return t;
            if (i != a) {
              var f = u[c];
              (l = o ? o(f, c, u) : e) === e && (l = ia(f) ? f : bi(r[i + 1]) ? [] : {});
            }
            tn(u, c, l), u = u[c];
          }
          return t;
        }
        var to = Cr ? function(e, t) {
            return Cr.set(e, t), e;
          } : uu,
          ro = ht ? function(e, t) {
            return ht(e, "toString", {
              configurable: !0,
              enumerable: !1,
              value: iu(t),
              writable: !0
            });
          } : uu;

        function no(e) {
          return zi(Ha(e));
        }

        function oo(e, t, r) {
          var n = -1,
            o = e.length;
          t < 0 && (t = -t > o ? 0 : o + t), (r = r > o ? o : r) < 0 && (r += o), o = t > r ? 0 : r - t >>> 0, t >>>= 0;
          for (var i = Se(o); ++n < o;) i[n] = e[n + t];
          return i;
        }

        function io(e, t) {
          var r;
          return dn(e, function(e, n, o) {
            return !(r = t(e, n, o));
          }), !!r;
        }

        function so(e, t, r) {
          var n = 0,
            o = null == e ? n : e.length;
          if ("number" == typeof t && t == t && o <= 2147483647) {
            for (; n < o;) {
              var i = n + o >>> 1,
                s = e[i];
              null !== s && !da(s) && (r ? s <= t : s < t) ? n = i + 1 : o = i;
            }
            return o;
          }
          return ao(e, t, uu, r);
        }

        function ao(t, r, n, o) {
          var i = 0,
            s = null == t ? 0 : t.length;
          if (0 === s) return 0;
          for (var a = (r = n(r)) != r, u = null === r, c = da(r), l = r === e; i < s;) {
            var f = hr((i + s) / 2),
              h = n(t[f]),
              d = h !== e,
              p = null === h,
              g = h == h,
              m = da(h);
            if (a) var _ = o || g;
            else _ = l ? g && (o || d) : u ? g && d && (o || !p) : c ? g && d && !p && (o || !m) : !p && !m && (o ? h <= r : h < r);
            _ ? i = f + 1 : s = f;
          }
          return yr(s, 4294967294);
        }

        function uo(e, t) {
          for (var r = -1, n = e.length, o = 0, i = []; ++r < n;) {
            var s = e[r],
              a = t ? t(s) : s;
            if (!r || !Hs(a, u)) {
              var u = a;
              i[o++] = 0 === s ? 0 : s;
            }
          }
          return i;
        }

        function co(e) {
          return "number" == typeof e ? e : da(e) ? f : +e;
        }

        function lo(e) {
          if ("string" == typeof e) return e;
          if (Js(e)) return Tt(e, lo) + "";
          if (da(e)) return Dr ? Dr.call(e) : "";
          var t = e + "";
          return "0" == t && 1 / e == -1 / 0 ? "-0" : t;
        }

        function fo(e, t, r) {
          var n = -1,
            o = It,
            i = e.length,
            s = !0,
            a = [],
            u = a;
          if (r) s = !1, o = At;
          else if (i >= 200) {
            var c = t ? null : Yo(e);
            if (c) return ir(c);
            s = !1, o = Zt, u = new Zr();
          } else u = t ? [] : a;
          e: for (; ++n < i;) {
            var l = e[n],
              f = t ? t(l) : l;
            if (l = r || 0 !== l ? l : 0, s && f == f) {
              for (var h = u.length; h--;)
                if (u[h] === f) continue e;
              t && u.push(f), a.push(l);
            } else o(u, f, r) || (u !== a && u.push(f), a.push(l));
          }
          return a;
        }

        function ho(e, t) {
          return null == (e = Oi(e, t = wo(t, e))) || delete e[Mi(ts(t))];
        }

        function po(e, t, r, n) {
          return eo(e, t, r(xn(e, t)), n);
        }

        function go(e, t, r, n) {
          for (var o = e.length, i = n ? o : -1;
            (n ? i-- : ++i < o) && t(e[i], i, e););
          return r ? oo(e, n ? 0 : i, n ? i + 1 : o) : oo(e, n ? i + 1 : 0, n ? o : i);
        }

        function mo(e, t) {
          var r = e;
          return r instanceof Wr && (r = r.value()), Ct(t, function(e, t) {
            return t.func.apply(t.thisArg, Ot([e], t.args));
          }, r);
        }

        function _o(e, t, r) {
          var n = e.length;
          if (n < 2) return n ? fo(e[0]) : [];
          for (var o = -1, i = Se(n); ++o < n;)
            for (var s = e[o], a = -1; ++a < n;) a != o && (i[o] = hn(i[o] || s, e[a], t, r));
          return fo(vn(i, 1), t, r);
        }

        function vo(t, r, n) {
          for (var o = -1, i = t.length, s = r.length, a = {}; ++o < i;) {
            var u = o < s ? r[o] : e;
            n(a, t[o], u);
          }
          return a;
        }

        function yo(e) {
          return Qs(e) ? e : [];
        }

        function bo(e) {
          return "function" == typeof e ? e : uu;
        }

        function wo(e, t) {
          return Js(e) ? e : Si(e, t) ? [e] : Ni(ka(e));
        }
        var So = Yn;

        function ko(t, r, n) {
          var o = t.length;
          return n = n === e ? o : n, !r && n >= o ? t : oo(t, r, n);
        }
        var xo = dt || function(e) {
          return ut.clearTimeout(e);
        };

        function Eo(e, t) {
          if (t) return e.slice();
          var r = e.length,
            n = Ve ? Ve(r) : new e.constructor(r);
          return e.copy(n), n;
        }

        function Io(e) {
          var t = new e.constructor(e.byteLength);
          return new He(t).set(new He(e)), t;
        }

        function Ao(e, t) {
          var r = t ? Io(e.buffer) : e.buffer;
          return new e.constructor(r, e.byteOffset, e.length);
        }

        function To(t, r) {
          if (t !== r) {
            var n = t !== e,
              o = null === t,
              i = t == t,
              s = da(t),
              a = r !== e,
              u = null === r,
              c = r == r,
              l = da(r);
            if (!u && !l && !s && t > r || s && a && c && !u && !l || o && a && c || !n && c || !i) return 1;
            if (!o && !s && !l && t < r || l && n && i && !o && !s || u && n && i || !a && i || !c) return -1;
          }
          return 0;
        }

        function Oo(e, t, r, n) {
          for (var o = -1, i = e.length, s = r.length, a = -1, u = t.length, c = vr(i - s, 0), l = Se(u + c), f = !n; ++a < u;) l[a] = t[a];
          for (; ++o < s;)(f || o < i) && (l[r[o]] = e[o]);
          for (; c--;) l[a++] = e[o++];
          return l;
        }

        function Co(e, t, r, n) {
          for (var o = -1, i = e.length, s = -1, a = r.length, u = -1, c = t.length, l = vr(i - a, 0), f = Se(l + c), h = !n; ++o < l;) f[o] = e[o];
          for (var d = o; ++u < c;) f[d + u] = t[u];
          for (; ++s < a;)(h || o < i) && (f[d + r[s]] = e[o++]);
          return f;
        }

        function Po(e, t) {
          var r = -1,
            n = e.length;
          for (t || (t = Se(n)); ++r < n;) t[r] = e[r];
          return t;
        }

        function Ro(t, r, n, o) {
          var i = !n;
          n || (n = {});
          for (var s = -1, a = r.length; ++s < a;) {
            var u = r[s],
              c = o ? o(n[u], t[u], u, n, t) : e;
            c === e && (c = t[u]), i ? sn(n, u, c) : tn(n, u, c);
          }
          return n;
        }

        function jo(e, t) {
          return function(r, n) {
            var o = Js(r) ? wt : nn,
              i = t ? t() : {};
            return o(r, e, li(n, 2), i);
          };
        }

        function Lo(t) {
          return Yn(function(r, n) {
            var o = -1,
              i = n.length,
              s = i > 1 ? n[i - 1] : e,
              a = i > 2 ? n[2] : e;
            for (s = t.length > 3 && "function" == typeof s ? (i--, s) : e, a && wi(n[0], n[1], a) && (s = i < 3 ? e : s, i = 1), r = Ae(r); ++o < i;) {
              var u = n[o];
              u && t(r, u, o, s);
            }
            return r;
          });
        }

        function Bo(e, t) {
          return function(r, n) {
            if (null == r) return r;
            if (!Ys(r)) return e(r, n);
            for (var o = r.length, i = t ? o : -1, s = Ae(r);
              (t ? i-- : ++i < o) && !1 !== n(s[i], i, s););
            return r;
          };
        }

        function Uo(e) {
          return function(t, r, n) {
            for (var o = -1, i = Ae(t), s = n(t), a = s.length; a--;) {
              var u = s[e ? a : ++o];
              if (!1 === r(i[u], u, i)) break;
            }
            return t;
          };
        }

        function zo(t) {
          return function(r) {
            var n = tr(r = ka(r)) ? ar(r) : e,
              o = n ? n[0] : r.charAt(0),
              i = n ? ko(n, 1).join("") : r.slice(1);
            return o[t]() + i;
          };
        }

        function $o(e) {
          return function(t) {
            return Ct(ru(Za(t).replace(Ke, "")), e, "");
          };
        }

        function Do(e) {
          return function() {
            var t = arguments;
            switch (t.length) {
              case 0:
                return new e();
              case 1:
                return new e(t[0]);
              case 2:
                return new e(t[0], t[1]);
              case 3:
                return new e(t[0], t[1], t[2]);
              case 4:
                return new e(t[0], t[1], t[2], t[3]);
              case 5:
                return new e(t[0], t[1], t[2], t[3], t[4]);
              case 6:
                return new e(t[0], t[1], t[2], t[3], t[4], t[5]);
              case 7:
                return new e(t[0], t[1], t[2], t[3], t[4], t[5], t[6]);
            }
            var r = Nr(e.prototype),
              n = e.apply(r, t);
            return ia(n) ? n : r;
          };
        }

        function Fo(t) {
          return function(r, n, o) {
            var i = Ae(r);
            if (!Ys(r)) {
              var s = li(n, 3);
              r = Ua(r), n = function n(e) {
                return s(i[e], e, i);
              };
            }
            var a = t(r, n, o);
            return a > -1 ? i[s ? r[a] : a] : e;
          };
        }

        function No(r) {
          return oi(function(n) {
            var o = n.length,
              i = o,
              s = qr.prototype.thru;
            for (r && n.reverse(); i--;) {
              var a = n[i];
              if ("function" != typeof a) throw new Ce(t);
              if (s && !u && "wrapper" == ui(a)) var u = new qr([], !0);
            }
            for (i = u ? i : o; ++i < o;) {
              var c = ui(a = n[i]),
                l = "wrapper" == c ? ai(a) : e;
              u = l && ki(l[0]) && 424 == l[1] && !l[4].length && 1 == l[9] ? u[ui(l[0])].apply(u, l[3]) : 1 == a.length && ki(a) ? u[c]() : u.thru(a);
            }
            return function() {
              var e = arguments,
                t = e[0];
              if (u && 1 == e.length && Js(t)) return u.plant(t).value();
              for (var r = 0, i = o ? n[r].apply(this, e) : t; ++r < o;) i = n[r].call(this, i);
              return i;
            };
          });
        }

        function Mo(t, r, n, o, i, s, u, c, l, f) {
          var h = r & a,
            d = 1 & r,
            p = 2 & r,
            g = 24 & r,
            m = 512 & r,
            _ = p ? e : Do(t);
          return function e() {
            for (var a = arguments.length, v = Se(a), y = a; y--;) v[y] = arguments[y];
            if (g) var b = ci(e),
              w = Yt(v, b);
            if (o && (v = Oo(v, o, i, g)), s && (v = Co(v, s, u, g)), a -= w, g && a < f) {
              var S = or(v, b);
              return Jo(t, r, Mo, e.placeholder, n, v, S, c, l, f - a);
            }
            var k = d ? n : this,
              x = p ? k[t] : t;
            return a = v.length, c ? v = Ci(v, c) : m && a > 1 && v.reverse(), h && l < a && (v.length = l), this && this !== ut && this instanceof e && (x = _ || Do(x)), x.apply(k, v);
          };
        }

        function qo(e, t) {
          return function(r, n) {
            return function(e, t, r, n) {
              return wn(e, function(e, o, i) {
                t(n, r(e), o, i);
              }), n;
            }(r, e, t(n), {});
          };
        }

        function Wo(t, r) {
          return function(n, o) {
            var i;
            if (n === e && o === e) return r;
            if (n !== e && (i = n), o !== e) {
              if (i === e) return o;
              "string" == typeof n || "string" == typeof o ? (n = lo(n), o = lo(o)) : (n = co(n), o = co(o)), i = t(n, o);
            }
            return i;
          };
        }

        function Ho(e) {
          return oi(function(t) {
            return t = Tt(t, Vt(li())), Yn(function(r) {
              var n = this;
              return e(t, function(e) {
                return bt(e, n, r);
              });
            });
          });
        }

        function Vo(t, r) {
          var n = (r = r === e ? " " : lo(r)).length;
          if (n < 2) return n ? Gn(r, t) : r;
          var o = Gn(r, fr(t / sr(r)));
          return tr(r) ? ko(ar(o), 0, t).join("") : o.slice(0, t);
        }

        function Ko(t) {
          return function(r, n, o) {
            return o && "number" != typeof o && wi(r, n, o) && (n = o = e), r = va(r), n === e ? (n = r, r = 0) : n = va(n),
              function(e, t, r, n) {
                for (var o = -1, i = vr(fr((t - e) / (r || 1)), 0), s = Se(i); i--;) s[n ? i : ++o] = e, e += r;
                return s;
              }(r, n, o = o === e ? r < n ? 1 : -1 : va(o), t);
          };
        }

        function Zo(e) {
          return function(t, r) {
            return "string" == typeof t && "string" == typeof r || (t = wa(t), r = wa(r)), e(t, r);
          };
        }

        function Jo(t, r, n, o, a, u, c, l, f, h) {
          var d = 8 & r;
          r |= d ? i : s, 4 & (r &= ~(d ? s : i)) || (r &= -4);
          var p = [t, r, a, d ? u : e, d ? c : e, d ? e : u, d ? e : c, l, f, h],
            g = n.apply(e, p);
          return ki(t) && Ri(g, p), g.placeholder = o, Bi(g, t, r);
        }

        function Go(e) {
          var t = Ie[e];
          return function(e, r) {
            if (e = wa(e), (r = null == r ? 0 : yr(ya(r), 292)) && gr(e)) {
              var n = (ka(e) + "e").split("e");
              return +((n = (ka(t(n[0] + "e" + (+n[1] + r))) + "e").split("e"))[0] + "e" + (+n[1] - r));
            }
            return t(e);
          };
        }
        var Yo = Ar && 1 / ir(new Ar([, -0]))[1] == c ? function(e) {
          return new Ar(e);
        } : du;

        function Qo(e) {
          return function(t) {
            var r = mi(t);
            return r == w ? rr(t) : r == I ? function(e) {
              var t = -1,
                r = Array(e.size);
              return e.forEach(function(e) {
                r[++t] = [e, e];
              }), r;
            }(t) : function(e, t) {
              return Tt(t, function(t) {
                return [t, e[t]];
              });
            }(t, e(t));
          };
        }

        function Xo(r, c, l, f, h, d, p, g) {
          var m = 2 & c;
          if (!m && "function" != typeof r) throw new Ce(t);
          var _ = f ? f.length : 0;
          if (_ || (c &= -97, f = h = e), p = p === e ? p : vr(ya(p), 0), g = g === e ? g : ya(g), _ -= h ? h.length : 0, c & s) {
            var v = f,
              y = h;
            f = h = e;
          }
          var b = m ? e : ai(r),
            w = [r, c, l, f, h, v, y, d, p, g];
          if (b && function(e, t) {
              var r = e[1],
                o = t[1],
                i = r | o,
                s = i < 131,
                c = o == a && 8 == r || o == a && r == u && e[7].length <= t[8] || 384 == o && t[7].length <= t[8] && 8 == r;
              if (!s && !c) return e;
              1 & o && (e[2] = t[2], i |= 1 & r ? 0 : 4);
              var l = t[3];
              if (l) {
                var f = e[3];
                e[3] = f ? Oo(f, l, t[4]) : l, e[4] = f ? or(e[3], n) : t[4];
              }
              (l = t[5]) && (f = e[5], e[5] = f ? Co(f, l, t[6]) : l, e[6] = f ? or(e[5], n) : t[6]), (l = t[7]) && (e[7] = l), o & a && (e[8] = null == e[8] ? t[8] : yr(e[8], t[8])), null == e[9] && (e[9] = t[9]), e[0] = t[0], e[1] = i;
            }(w, b), r = w[0], c = w[1], l = w[2], f = w[3], h = w[4], !(g = w[9] = w[9] === e ? m ? 0 : r.length : vr(w[9] - _, 0)) && 24 & c && (c &= -25), c && 1 != c) S = 8 == c || c == o ? function(t, r, n) {
            var o = Do(t);
            return function i() {
              for (var s = arguments.length, a = Se(s), u = s, c = ci(i); u--;) a[u] = arguments[u];
              var l = s < 3 && a[0] !== c && a[s - 1] !== c ? [] : or(a, c);
              return (s -= l.length) < n ? Jo(t, r, Mo, i.placeholder, e, a, l, e, e, n - s) : bt(this && this !== ut && this instanceof i ? o : t, this, a);
            };
          }(r, c, g) : c != i && 33 != c || h.length ? Mo.apply(e, w) : function(e, t, r, n) {
            var o = 1 & t,
              i = Do(e);
            return function t() {
              for (var s = -1, a = arguments.length, u = -1, c = n.length, l = Se(c + a), f = this && this !== ut && this instanceof t ? i : e; ++u < c;) l[u] = n[u];
              for (; a--;) l[u++] = arguments[++s];
              return bt(f, o ? r : this, l);
            };
          }(r, c, l, f);
          else var S = function(e, t, r) {
            var n = 1 & t,
              o = Do(e);
            return function t() {
              return (this && this !== ut && this instanceof t ? o : e).apply(n ? r : this, arguments);
            };
          }(r, c, l);
          return Bi((b ? to : Ri)(S, w), r, c);
        }

        function ei(t, r, n, o) {
          return t === e || Hs(t, je[n]) && !Ue.call(o, n) ? r : t;
        }

        function ti(t, r, n, o, i, s) {
          return ia(t) && ia(r) && (s.set(r, t), qn(t, r, e, ti, s), s.delete(r)), t;
        }

        function ri(t) {
          return ca(t) ? e : t;
        }

        function ni(t, r, n, o, i, s) {
          var a = 1 & n,
            u = t.length,
            c = r.length;
          if (u != c && !(a && c > u)) return !1;
          var l = s.get(t),
            f = s.get(r);
          if (l && f) return l == r && f == t;
          var h = -1,
            d = !0,
            p = 2 & n ? new Zr() : e;
          for (s.set(t, r), s.set(r, t); ++h < u;) {
            var g = t[h],
              m = r[h];
            if (o) var _ = a ? o(m, g, h, r, t, s) : o(g, m, h, t, r, s);
            if (_ !== e) {
              if (_) continue;
              d = !1;
              break;
            }
            if (p) {
              if (!Rt(r, function(e, t) {
                  if (!Zt(p, t) && (g === e || i(g, e, n, o, s))) return p.push(t);
                })) {
                d = !1;
                break;
              }
            } else if (g !== m && !i(g, m, n, o, s)) {
              d = !1;
              break;
            }
          }
          return s.delete(t), s.delete(r), d;
        }

        function oi(t) {
          return Li(Ti(t, e, Gi), t + "");
        }

        function ii(e) {
          return En(e, Ua, pi);
        }

        function si(e) {
          return En(e, za, gi);
        }
        var ai = Cr ? function(e) {
          return Cr.get(e);
        } : du;

        function ui(e) {
          for (var t = e.name + "", r = Pr[t], n = Ue.call(Pr, t) ? r.length : 0; n--;) {
            var o = r[n],
              i = o.func;
            if (null == i || i == e) return o.name;
          }
          return t;
        }

        function ci(e) {
          return (Ue.call(Fr, "placeholder") ? Fr : e).placeholder;
        }

        function li() {
          var e = Fr.iteratee || cu;
          return e = e === cu ? Un : e, arguments.length ? e(arguments[0], arguments[1]) : e;
        }

        function fi(e, t) {
          var r,
            n,
            o = e.__data__;
          return ("string" == (n = _typeof2(r = t)) || "number" == n || "symbol" == n || "boolean" == n ? "__proto__" !== r : null === r) ? o["string" == typeof t ? "string" : "hash"] : o.map;
        }

        function hi(e) {
          for (var t = Ua(e), r = t.length; r--;) {
            var n = t[r],
              o = e[n];
            t[r] = [n, o, Ii(o)];
          }
          return t;
        }

        function di(t, r) {
          var n = function(t, r) {
            return null == t ? e : t[r];
          }(t, r);
          return Bn(n) ? n : e;
        }
        var pi = dr ? function(e) {
            return null == e ? [] : (e = Ae(e), Et(dr(e), function(t) {
              return nt.call(e, t);
            }));
          } : bu,
          gi = dr ? function(e) {
            for (var t = []; e;) Ot(t, pi(e)), e = Je(e);
            return t;
          } : bu,
          mi = In;

        function _i(e, t, r) {
          for (var n = -1, o = (t = wo(t, e)).length, i = !1; ++n < o;) {
            var s = Mi(t[n]);
            if (!(i = null != e && r(e, s))) break;
            e = e[s];
          }
          return i || ++n != o ? i : !!(o = null == e ? 0 : e.length) && oa(o) && bi(s, o) && (Js(e) || Zs(e));
        }

        function vi(e) {
          return "function" != typeof e.constructor || Ei(e) ? {} : Nr(Je(e));
        }

        function yi(e) {
          return Js(e) || Zs(e) || !!(at && e && e[at]);
        }

        function bi(e, t) {
          var r = _typeof2(e);
          return !!(t = null == t ? l : t) && ("number" == r || "symbol" != r && me.test(e)) && e > -1 && e % 1 == 0 && e < t;
        }

        function wi(e, t, r) {
          if (!ia(r)) return !1;
          var n = _typeof2(t);
          return !!("number" == n ? Ys(r) && bi(t, r.length) : "string" == n && t in r) && Hs(r[t], e);
        }

        function Si(e, t) {
          if (Js(e)) return !1;
          var r = _typeof2(e);
          return !("number" != r && "symbol" != r && "boolean" != r && null != e && !da(e)) || Q.test(e) || !Y.test(e) || null != t && e in Ae(t);
        }

        function ki(e) {
          var t = ui(e),
            r = Fr[t];
          if ("function" != typeof r || !(t in Wr.prototype)) return !1;
          if (e === r) return !0;
          var n = ai(r);
          return !!n && e === n[0];
        }
        (xr && mi(new xr(new ArrayBuffer(1))) != P || Er && mi(new Er()) != w || Ir && mi(Ir.resolve()) != x || Ar && mi(new Ar()) != I || Tr && mi(new Tr()) != O) && (mi = function mi(t) {
          var r = In(t),
            n = r == k ? t.constructor : e,
            o = n ? qi(n) : "";
          if (o) switch (o) {
            case Rr:
              return P;
            case jr:
              return w;
            case Lr:
              return x;
            case Br:
              return I;
            case Ur:
              return O;
          }
          return r;
        });
        var xi = Le ? ra : wu;

        function Ei(e) {
          var t = e && e.constructor;
          return e === ("function" == typeof t && t.prototype || je);
        }

        function Ii(e) {
          return e == e && !ia(e);
        }

        function Ai(t, r) {
          return function(n) {
            return null != n && n[t] === r && (r !== e || t in Ae(n));
          };
        }

        function Ti(t, r, n) {
          return r = vr(r === e ? t.length - 1 : r, 0),
            function() {
              for (var e = arguments, o = -1, i = vr(e.length - r, 0), s = Se(i); ++o < i;) s[o] = e[r + o];
              o = -1;
              for (var a = Se(r + 1); ++o < r;) a[o] = e[o];
              return a[r] = n(s), bt(t, this, a);
            };
        }

        function Oi(e, t) {
          return t.length < 2 ? e : xn(e, oo(t, 0, -1));
        }

        function Ci(t, r) {
          for (var n = t.length, o = yr(r.length, n), i = Po(t); o--;) {
            var s = r[o];
            t[o] = bi(s, n) ? i[s] : e;
          }
          return t;
        }

        function Pi(e, t) {
          if (("constructor" !== t || "function" != typeof e[t]) && "__proto__" != t) return e[t];
        }
        var Ri = Ui(to),
          ji = Nt || function(e, t) {
            return ut.setTimeout(e, t);
          },
          Li = Ui(ro);

        function Bi(e, t, r) {
          var n = t + "";
          return Li(e, function(e, t) {
            var r = t.length;
            if (!r) return e;
            var n = r - 1;
            return t[n] = (r > 1 ? "& " : "") + t[n], t = t.join(r > 2 ? ", " : " "), e.replace(oe, "{\n/* [wrapped with " + t + "] */\n");
          }(n, function(e, t) {
            return St(d, function(r) {
              var n = "_." + r[0];
              t & r[1] && !It(e, n) && e.push(n);
            }), e.sort();
          }(function(e) {
            var t = e.match(ie);
            return t ? t[1].split(se) : [];
          }(n), r)));
        }

        function Ui(t) {
          var r = 0,
            n = 0;
          return function() {
            var o = br(),
              i = 16 - (o - n);
            if (n = o, i > 0) {
              if (++r >= 800) return arguments[0];
            } else r = 0;
            return t.apply(e, arguments);
          };
        }

        function zi(t, r) {
          var n = -1,
            o = t.length,
            i = o - 1;
          for (r = r === e ? o : r; ++n < r;) {
            var s = Jn(n, i),
              a = t[s];
            t[s] = t[n], t[n] = a;
          }
          return t.length = r, t;
        }
        var $i,
          Di,
          Fi,
          Ni = ($i = function $i(e) {
            var t = [];
            return 46 === e.charCodeAt(0) && t.push(""), e.replace(X, function(e, r, n, o) {
              t.push(n ? o.replace(ce, "$1") : r || e);
            }), t;
          }, Di = Ds($i, function(e) {
            return 500 === Fi.size && Fi.clear(), e;
          }), Fi = Di.cache, Di);

        function Mi(e) {
          if ("string" == typeof e || da(e)) return e;
          var t = e + "";
          return "0" == t && 1 / e == -1 / 0 ? "-0" : t;
        }

        function qi(e) {
          if (null != e) {
            try {
              return Be.call(e);
            } catch (Kd) {}
            try {
              return e + "";
            } catch (Kd) {}
          }
          return "";
        }

        function Wi(e) {
          if (e instanceof Wr) return e.clone();
          var t = new qr(e.__wrapped__, e.__chain__);
          return t.__actions__ = Po(e.__actions__), t.__index__ = e.__index__, t.__values__ = e.__values__, t;
        }
        var Hi = Yn(function(e, t) {
            return Qs(e) ? hn(e, vn(t, 1, Qs, !0)) : [];
          }),
          Vi = Yn(function(t, r) {
            var n = ts(r);
            return Qs(n) && (n = e), Qs(t) ? hn(t, vn(r, 1, Qs, !0), li(n, 2)) : [];
          }),
          Ki = Yn(function(t, r) {
            var n = ts(r);
            return Qs(n) && (n = e), Qs(t) ? hn(t, vn(r, 1, Qs, !0), e, n) : [];
          });

        function Zi(e, t, r) {
          var n = null == e ? 0 : e.length;
          if (!n) return -1;
          var o = null == r ? 0 : ya(r);
          return o < 0 && (o = vr(n + o, 0)), Bt(e, li(t, 3), o);
        }

        function Ji(t, r, n) {
          var o = null == t ? 0 : t.length;
          if (!o) return -1;
          var i = o - 1;
          return n !== e && (i = ya(n), i = n < 0 ? vr(o + i, 0) : yr(i, o - 1)), Bt(t, li(r, 3), i, !0);
        }

        function Gi(e) {
          return null != e && e.length ? vn(e, 1) : [];
        }

        function Yi(t) {
          return t && t.length ? t[0] : e;
        }
        var Qi = Yn(function(e) {
            var t = Tt(e, yo);
            return t.length && t[0] === e[0] ? Cn(t) : [];
          }),
          Xi = Yn(function(t) {
            var r = ts(t),
              n = Tt(t, yo);
            return r === ts(n) ? r = e : n.pop(), n.length && n[0] === t[0] ? Cn(n, li(r, 2)) : [];
          }),
          es = Yn(function(t) {
            var r = ts(t),
              n = Tt(t, yo);
            return (r = "function" == typeof r ? r : e) && n.pop(), n.length && n[0] === t[0] ? Cn(n, e, r) : [];
          });

        function ts(t) {
          var r = null == t ? 0 : t.length;
          return r ? t[r - 1] : e;
        }
        var rs = Yn(ns);

        function ns(e, t) {
          return e && e.length && t && t.length ? Kn(e, t) : e;
        }
        var os = oi(function(e, t) {
          var r = null == e ? 0 : e.length,
            n = an(e, t);
          return Zn(e, Tt(t, function(e) {
            return bi(e, r) ? +e : e;
          }).sort(To)), n;
        });

        function is(e) {
          return null == e ? e : kr.call(e);
        }
        var ss = Yn(function(e) {
            return fo(vn(e, 1, Qs, !0));
          }),
          as = Yn(function(t) {
            var r = ts(t);
            return Qs(r) && (r = e), fo(vn(t, 1, Qs, !0), li(r, 2));
          }),
          us = Yn(function(t) {
            var r = ts(t);
            return r = "function" == typeof r ? r : e, fo(vn(t, 1, Qs, !0), e, r);
          });

        function cs(e) {
          if (!e || !e.length) return [];
          var t = 0;
          return e = Et(e, function(e) {
            if (Qs(e)) return t = vr(e.length, t), !0;
          }), Wt(t, function(t) {
            return Tt(e, Ft(t));
          });
        }

        function ls(t, r) {
          if (!t || !t.length) return [];
          var n = cs(t);
          return null == r ? n : Tt(n, function(t) {
            return bt(r, e, t);
          });
        }
        var fs = Yn(function(e, t) {
            return Qs(e) ? hn(e, t) : [];
          }),
          hs = Yn(function(e) {
            return _o(Et(e, Qs));
          }),
          ds = Yn(function(t) {
            var r = ts(t);
            return Qs(r) && (r = e), _o(Et(t, Qs), li(r, 2));
          }),
          ps = Yn(function(t) {
            var r = ts(t);
            return r = "function" == typeof r ? r : e, _o(Et(t, Qs), e, r);
          }),
          gs = Yn(cs),
          ms = Yn(function(t) {
            var r = t.length,
              n = r > 1 ? t[r - 1] : e;
            return n = "function" == typeof n ? (t.pop(), n) : e, ls(t, n);
          });

        function _s(e) {
          var t = Fr(e);
          return t.__chain__ = !0, t;
        }

        function vs(e, t) {
          return t(e);
        }
        var ys = oi(function(t) {
            var r = t.length,
              n = r ? t[0] : 0,
              o = this.__wrapped__,
              i = function i(e) {
                return an(e, t);
              };
            return !(r > 1 || this.__actions__.length) && o instanceof Wr && bi(n) ? ((o = o.slice(n, +n + (r ? 1 : 0))).__actions__.push({
              func: vs,
              args: [i],
              thisArg: e
            }), new qr(o, this.__chain__).thru(function(t) {
              return r && !t.length && t.push(e), t;
            })) : this.thru(i);
          }),
          bs = jo(function(e, t, r) {
            Ue.call(e, r) ? ++e[r] : sn(e, r, 1);
          }),
          ws = Fo(Zi),
          Ss = Fo(Ji);

        function ks(e, t) {
          return (Js(e) ? St : dn)(e, li(t, 3));
        }

        function xs(e, t) {
          return (Js(e) ? kt : pn)(e, li(t, 3));
        }
        var Es = jo(function(e, t, r) {
            Ue.call(e, r) ? e[r].push(t) : sn(e, r, [t]);
          }),
          Is = Yn(function(e, t, r) {
            var n = -1,
              o = "function" == typeof t,
              i = Ys(e) ? Se(e.length) : [];
            return dn(e, function(e) {
              i[++n] = o ? bt(t, e, r) : Pn(e, t, r);
            }), i;
          }),
          As = jo(function(e, t, r) {
            sn(e, r, t);
          });

        function Ts(e, t) {
          return (Js(e) ? Tt : Fn)(e, li(t, 3));
        }
        var Os = jo(function(e, t, r) {
            e[r ? 0 : 1].push(t);
          }, function() {
            return [
              [],
              []
            ];
          }),
          Cs = Yn(function(e, t) {
            if (null == e) return [];
            var r = t.length;
            return r > 1 && wi(e, t[0], t[1]) ? t = [] : r > 2 && wi(t[0], t[1], t[2]) && (t = [t[0]]), Hn(e, vn(t, 1), []);
          }),
          Ps = jt || function() {
            return ut.Date.now();
          };

        function Rs(t, r, n) {
          return r = n ? e : r, r = t && null == r ? t.length : r, Xo(t, a, e, e, e, e, r);
        }

        function js(r, n) {
          var o;
          if ("function" != typeof n) throw new Ce(t);
          return r = ya(r),
            function() {
              return --r > 0 && (o = n.apply(this, arguments)), r <= 1 && (n = e), o;
            };
        }
        var Ls = Yn(function(e, t, r) {
            var n = 1;
            if (r.length) {
              var o = or(r, ci(Ls));
              n |= i;
            }
            return Xo(e, n, t, r, o);
          }),
          Bs = Yn(function(e, t, r) {
            var n = 3;
            if (r.length) {
              var o = or(r, ci(Bs));
              n |= i;
            }
            return Xo(t, n, e, r, o);
          });

        function Us(r, n, o) {
          var i,
            s,
            a,
            u,
            c,
            l,
            f = 0,
            h = !1,
            d = !1,
            p = !0;
          if ("function" != typeof r) throw new Ce(t);

          function g(t) {
            var n = i,
              o = s;
            return i = s = e, f = t, u = r.apply(o, n);
          }

          function m(e) {
            return f = e, c = ji(v, n), h ? g(e) : u;
          }

          function _(t) {
            var r = t - l;
            return l === e || r >= n || r < 0 || d && t - f >= a;
          }

          function v() {
            var e = Ps();
            if (_(e)) return y(e);
            c = ji(v, function(e) {
              var t = n - (e - l);
              return d ? yr(t, a - (e - f)) : t;
            }(e));
          }

          function y(t) {
            return c = e, p && i ? g(t) : (i = s = e, u);
          }

          function b() {
            var t = Ps(),
              r = _(t);
            if (i = arguments, s = this, l = t, r) {
              if (c === e) return m(l);
              if (d) return xo(c), c = ji(v, n), g(l);
            }
            return c === e && (c = ji(v, n)), u;
          }
          return n = wa(n) || 0, ia(o) && (h = !!o.leading, a = (d = "maxWait" in o) ? vr(wa(o.maxWait) || 0, n) : a, p = "trailing" in o ? !!o.trailing : p), b.cancel = function() {
            c !== e && xo(c), f = 0, i = l = s = c = e;
          }, b.flush = function() {
            return c === e ? u : y(Ps());
          }, b;
        }
        var zs = Yn(function(e, t) {
            return fn(e, 1, t);
          }),
          $s = Yn(function(e, t, r) {
            return fn(e, wa(t) || 0, r);
          });

        function Ds(e, r) {
          if ("function" != typeof e || null != r && "function" != typeof r) throw new Ce(t);
          var n = function n() {
            var t = arguments,
              o = r ? r.apply(this, t) : t[0],
              i = n.cache;
            if (i.has(o)) return i.get(o);
            var s = e.apply(this, t);
            return n.cache = i.set(o, s) || i, s;
          };
          return n.cache = new(Ds.Cache || Kr)(), n;
        }

        function Fs(e) {
          if ("function" != typeof e) throw new Ce(t);
          return function() {
            var t = arguments;
            switch (t.length) {
              case 0:
                return !e.call(this);
              case 1:
                return !e.call(this, t[0]);
              case 2:
                return !e.call(this, t[0], t[1]);
              case 3:
                return !e.call(this, t[0], t[1], t[2]);
            }
            return !e.apply(this, t);
          };
        }
        Ds.Cache = Kr;
        var Ns = So(function(e, t) {
            var r = (t = 1 == t.length && Js(t[0]) ? Tt(t[0], Vt(li())) : Tt(vn(t, 1), Vt(li()))).length;
            return Yn(function(n) {
              for (var o = -1, i = yr(n.length, r); ++o < i;) n[o] = t[o].call(this, n[o]);
              return bt(e, this, n);
            });
          }),
          Ms = Yn(function(t, r) {
            var n = or(r, ci(Ms));
            return Xo(t, i, e, r, n);
          }),
          qs = Yn(function(t, r) {
            var n = or(r, ci(qs));
            return Xo(t, s, e, r, n);
          }),
          Ws = oi(function(t, r) {
            return Xo(t, u, e, e, e, r);
          });

        function Hs(e, t) {
          return e === t || e != e && t != t;
        }
        var Vs = Zo(An),
          Ks = Zo(function(e, t) {
            return e >= t;
          }),
          Zs = Rn(function() {
            return arguments;
          }()) ? Rn : function(e) {
            return sa(e) && Ue.call(e, "callee") && !nt.call(e, "callee");
          },
          Js = Se.isArray,
          Gs = pt ? Vt(pt) : function(e) {
            return sa(e) && In(e) == C;
          };

        function Ys(e) {
          return null != e && oa(e.length) && !ra(e);
        }

        function Qs(e) {
          return sa(e) && Ys(e);
        }
        var Xs = pr || wu,
          ea = gt ? Vt(gt) : function(e) {
            return sa(e) && In(e) == _;
          };

        function ta(e) {
          if (!sa(e)) return !1;
          var t = In(e);
          return t == v || "[object DOMException]" == t || "string" == typeof e.message && "string" == typeof e.name && !ca(e);
        }

        function ra(e) {
          if (!ia(e)) return !1;
          var t = In(e);
          return t == y || t == b || "[object AsyncFunction]" == t || "[object Proxy]" == t;
        }

        function na(e) {
          return "number" == typeof e && e == ya(e);
        }

        function oa(e) {
          return "number" == typeof e && e > -1 && e % 1 == 0 && e <= l;
        }

        function ia(e) {
          var t = _typeof2(e);
          return null != e && ("object" == t || "function" == t);
        }

        function sa(e) {
          return null != e && "object" == _typeof2(e);
        }
        var aa = mt ? Vt(mt) : function(e) {
          return sa(e) && mi(e) == w;
        };

        function ua(e) {
          return "number" == typeof e || sa(e) && In(e) == S;
        }

        function ca(e) {
          if (!sa(e) || In(e) != k) return !1;
          var t = Je(e);
          if (null === t) return !0;
          var r = Ue.call(t, "constructor") && t.constructor;
          return "function" == typeof r && r instanceof r && Be.call(r) == Fe;
        }
        var la = _t ? Vt(_t) : function(e) {
            return sa(e) && In(e) == E;
          },
          fa = vt ? Vt(vt) : function(e) {
            return sa(e) && mi(e) == I;
          };

        function ha(e) {
          return "string" == typeof e || !Js(e) && sa(e) && In(e) == A;
        }

        function da(e) {
          return "symbol" == _typeof2(e) || sa(e) && In(e) == T;
        }
        var pa = yt ? Vt(yt) : function(e) {
            return sa(e) && oa(e.length) && !!tt[In(e)];
          },
          ga = Zo(Dn),
          ma = Zo(function(e, t) {
            return e <= t;
          });

        function _a(e) {
          if (!e) return [];
          if (Ys(e)) return ha(e) ? ar(e) : Po(e);
          if (ct && e[ct]) return function(e) {
            for (var t, r = []; !(t = e.next()).done;) r.push(t.value);
            return r;
          }(e[ct]());
          var t = mi(e);
          return (t == w ? rr : t == I ? ir : Ha)(e);
        }

        function va(e) {
          return e ? (e = wa(e)) === c || e === -1 / 0 ? 17976931348623157e292 * (e < 0 ? -1 : 1) : e == e ? e : 0 : 0 === e ? e : 0;
        }

        function ya(e) {
          var t = va(e),
            r = t % 1;
          return t == t ? r ? t - r : t : 0;
        }

        function ba(e) {
          return e ? un(ya(e), 0, h) : 0;
        }

        function wa(e) {
          if ("number" == typeof e) return e;
          if (da(e)) return f;
          if (ia(e)) {
            var t = "function" == typeof e.valueOf ? e.valueOf() : e;
            e = ia(t) ? t + "" : t;
          }
          if ("string" != typeof e) return 0 === e ? e : +e;
          e = Ht(e);
          var r = de.test(e);
          return r || ge.test(e) ? it(e.slice(2), r ? 2 : 8) : he.test(e) ? f : +e;
        }

        function Sa(e) {
          return Ro(e, za(e));
        }

        function ka(e) {
          return null == e ? "" : lo(e);
        }
        var xa = Lo(function(e, t) {
            if (Ei(t) || Ys(t)) Ro(t, Ua(t), e);
            else
              for (var r in t) Ue.call(t, r) && tn(e, r, t[r]);
          }),
          Ea = Lo(function(e, t) {
            Ro(t, za(t), e);
          }),
          Ia = Lo(function(e, t, r, n) {
            Ro(t, za(t), e, n);
          }),
          Aa = Lo(function(e, t, r, n) {
            Ro(t, Ua(t), e, n);
          }),
          Ta = oi(an),
          Oa = Yn(function(t, r) {
            t = Ae(t);
            var n = -1,
              o = r.length,
              i = o > 2 ? r[2] : e;
            for (i && wi(r[0], r[1], i) && (o = 1); ++n < o;)
              for (var s = r[n], a = za(s), u = -1, c = a.length; ++u < c;) {
                var l = a[u],
                  f = t[l];
                (f === e || Hs(f, je[l]) && !Ue.call(t, l)) && (t[l] = s[l]);
              }
            return t;
          }),
          Ca = Yn(function(t) {
            return t.push(e, ti), bt(Da, e, t);
          });

        function Pa(t, r, n) {
          var o = null == t ? e : xn(t, r);
          return o === e ? n : o;
        }

        function Ra(e, t) {
          return null != e && _i(e, t, On);
        }
        var ja = qo(function(e, t, r) {
            null != t && "function" != typeof t.toString && (t = De.call(t)), e[t] = r;
          }, iu(uu)),
          La = qo(function(e, t, r) {
            null != t && "function" != typeof t.toString && (t = De.call(t)), Ue.call(e, t) ? e[t].push(r) : e[t] = [r];
          }, li),
          Ba = Yn(Pn);

        function Ua(e) {
          return Ys(e) ? Gr(e) : zn(e);
        }

        function za(e) {
          return Ys(e) ? Gr(e, !0) : $n(e);
        }
        var $a = Lo(function(e, t, r) {
            qn(e, t, r);
          }),
          Da = Lo(function(e, t, r, n) {
            qn(e, t, r, n);
          }),
          Fa = oi(function(e, t) {
            var r = {};
            if (null == e) return r;
            var n = !1;
            t = Tt(t, function(t) {
              return t = wo(t, e), n || (n = t.length > 1), t;
            }), Ro(e, si(e), r), n && (r = cn(r, 7, ri));
            for (var o = t.length; o--;) ho(r, t[o]);
            return r;
          }),
          Na = oi(function(e, t) {
            return null == e ? {} : function(e, t) {
              return Vn(e, t, function(t, r) {
                return Ra(e, r);
              });
            }(e, t);
          });

        function Ma(e, t) {
          if (null == e) return {};
          var r = Tt(si(e), function(e) {
            return [e];
          });
          return t = li(t), Vn(e, r, function(e, r) {
            return t(e, r[0]);
          });
        }
        var qa = Qo(Ua),
          Wa = Qo(za);

        function Ha(e) {
          return null == e ? [] : Kt(e, Ua(e));
        }
        var Va = $o(function(e, t, r) {
          return t = t.toLowerCase(), e + (r ? Ka(t) : t);
        });

        function Ka(e) {
          return tu(ka(e).toLowerCase());
        }

        function Za(e) {
          return (e = ka(e)) && e.replace(_e, Qt).replace(Ze, "");
        }
        var Ja = $o(function(e, t, r) {
            return e + (r ? "-" : "") + t.toLowerCase();
          }),
          Ga = $o(function(e, t, r) {
            return e + (r ? " " : "") + t.toLowerCase();
          }),
          Ya = zo("toLowerCase"),
          Qa = $o(function(e, t, r) {
            return e + (r ? "_" : "") + t.toLowerCase();
          }),
          Xa = $o(function(e, t, r) {
            return e + (r ? " " : "") + tu(t);
          }),
          eu = $o(function(e, t, r) {
            return e + (r ? " " : "") + t.toUpperCase();
          }),
          tu = zo("toUpperCase");

        function ru(t, r, n) {
          return t = ka(t), (r = n ? e : r) === e ? function(e) {
            return Qe.test(e);
          }(t) ? function(e) {
            return e.match(Ge) || [];
          }(t) : function(e) {
            return e.match(ae) || [];
          }(t) : t.match(r) || [];
        }
        var nu = Yn(function(t, r) {
            try {
              return bt(t, e, r);
            } catch (Kd) {
              Kd = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(Kd);
              return ta(Kd) ? Kd : new xe(Kd);
            }
          }),
          ou = oi(function(e, t) {
            return St(t, function(t) {
              t = Mi(t), sn(e, t, Ls(e[t], e));
            }), e;
          });

        function iu(e) {
          return function() {
            return e;
          };
        }
        var su = No(),
          au = No(!0);

        function uu(e) {
          return e;
        }

        function cu(e) {
          return Un("function" == typeof e ? e : cn(e, 1));
        }
        var lu = Yn(function(e, t) {
            return function(r) {
              return Pn(r, e, t);
            };
          }),
          fu = Yn(function(e, t) {
            return function(r) {
              return Pn(e, r, t);
            };
          });

        function hu(e, t, r) {
          var n = Ua(t),
            o = kn(t, n);
          null != r || ia(t) && (o.length || !n.length) || (r = t, t = e, e = this, o = kn(t, Ua(t)));
          var i = !(ia(r) && "chain" in r && !r.chain),
            s = ra(e);
          return St(o, function(r) {
            var n = t[r];
            e[r] = n, s && (e.prototype[r] = function() {
              var t = this.__chain__;
              if (i || t) {
                var r = e(this.__wrapped__),
                  o = r.__actions__ = Po(this.__actions__);
                return o.push({
                  func: n,
                  args: arguments,
                  thisArg: e
                }), r.__chain__ = t, r;
              }
              return n.apply(e, Ot([this.value()], arguments));
            });
          }), e;
        }

        function du() {}
        var pu = Ho(Tt),
          gu = Ho(xt),
          mu = Ho(Rt);

        function _u(e) {
          return Si(e) ? Ft(Mi(e)) : function(e) {
            return function(t) {
              return xn(t, e);
            };
          }(e);
        }
        var vu = Ko(),
          yu = Ko(!0);

        function bu() {
          return [];
        }

        function wu() {
          return !1;
        }
        var Su,
          ku = Wo(function(e, t) {
            return e + t;
          }, 0),
          xu = Go("ceil"),
          Eu = Wo(function(e, t) {
            return e / t;
          }, 1),
          Iu = Go("floor"),
          Au = Wo(function(e, t) {
            return e * t;
          }, 1),
          Tu = Go("round"),
          Ou = Wo(function(e, t) {
            return e - t;
          }, 0);
        return Fr.after = function(e, r) {
          if ("function" != typeof r) throw new Ce(t);
          return e = ya(e),
            function() {
              if (--e < 1) return r.apply(this, arguments);
            };
        }, Fr.ary = Rs, Fr.assign = xa, Fr.assignIn = Ea, Fr.assignInWith = Ia, Fr.assignWith = Aa, Fr.at = Ta, Fr.before = js, Fr.bind = Ls, Fr.bindAll = ou, Fr.bindKey = Bs, Fr.castArray = function() {
          if (!arguments.length) return [];
          var e = arguments[0];
          return Js(e) ? e : [e];
        }, Fr.chain = _s, Fr.chunk = function(t, r, n) {
          r = (n ? wi(t, r, n) : r === e) ? 1 : vr(ya(r), 0);
          var o = null == t ? 0 : t.length;
          if (!o || r < 1) return [];
          for (var i = 0, s = 0, a = Se(fr(o / r)); i < o;) a[s++] = oo(t, i, i += r);
          return a;
        }, Fr.compact = function(e) {
          for (var t = -1, r = null == e ? 0 : e.length, n = 0, o = []; ++t < r;) {
            var i = e[t];
            i && (o[n++] = i);
          }
          return o;
        }, Fr.concat = function() {
          var e = arguments.length;
          if (!e) return [];
          for (var t = Se(e - 1), r = arguments[0], n = e; n--;) t[n - 1] = arguments[n];
          return Ot(Js(r) ? Po(r) : [r], vn(t, 1));
        }, Fr.cond = function(e) {
          var r = null == e ? 0 : e.length,
            n = li();
          return e = r ? Tt(e, function(e) {
            if ("function" != typeof e[1]) throw new Ce(t);
            return [n(e[0]), e[1]];
          }) : [], Yn(function(t) {
            for (var n = -1; ++n < r;) {
              var o = e[n];
              if (bt(o[0], this, t)) return bt(o[1], this, t);
            }
          });
        }, Fr.conforms = function(e) {
          return function(e) {
            var t = Ua(e);
            return function(r) {
              return ln(r, e, t);
            };
          }(cn(e, 1));
        }, Fr.constant = iu, Fr.countBy = bs, Fr.create = function(e, t) {
          var r = Nr(e);
          return null == t ? r : on(r, t);
        }, Fr.curry = function t(r, n, o) {
          var i = Xo(r, 8, e, e, e, e, e, n = o ? e : n);
          return i.placeholder = t.placeholder, i;
        }, Fr.curryRight = function t(r, n, i) {
          var s = Xo(r, o, e, e, e, e, e, n = i ? e : n);
          return s.placeholder = t.placeholder, s;
        }, Fr.debounce = Us, Fr.defaults = Oa, Fr.defaultsDeep = Ca, Fr.defer = zs, Fr.delay = $s, Fr.difference = Hi, Fr.differenceBy = Vi, Fr.differenceWith = Ki, Fr.drop = function(t, r, n) {
          var o = null == t ? 0 : t.length;
          return o ? oo(t, (r = n || r === e ? 1 : ya(r)) < 0 ? 0 : r, o) : [];
        }, Fr.dropRight = function(t, r, n) {
          var o = null == t ? 0 : t.length;
          return o ? oo(t, 0, (r = o - (r = n || r === e ? 1 : ya(r))) < 0 ? 0 : r) : [];
        }, Fr.dropRightWhile = function(e, t) {
          return e && e.length ? go(e, li(t, 3), !0, !0) : [];
        }, Fr.dropWhile = function(e, t) {
          return e && e.length ? go(e, li(t, 3), !0) : [];
        }, Fr.fill = function(t, r, n, o) {
          var i = null == t ? 0 : t.length;
          return i ? (n && "number" != typeof n && wi(t, r, n) && (n = 0, o = i), function(t, r, n, o) {
            var i = t.length;
            for ((n = ya(n)) < 0 && (n = -n > i ? 0 : i + n), (o = o === e || o > i ? i : ya(o)) < 0 && (o += i), o = n > o ? 0 : ba(o); n < o;) t[n++] = r;
            return t;
          }(t, r, n, o)) : [];
        }, Fr.filter = function(e, t) {
          return (Js(e) ? Et : _n)(e, li(t, 3));
        }, Fr.flatMap = function(e, t) {
          return vn(Ts(e, t), 1);
        }, Fr.flatMapDeep = function(e, t) {
          return vn(Ts(e, t), c);
        }, Fr.flatMapDepth = function(t, r, n) {
          return n = n === e ? 1 : ya(n), vn(Ts(t, r), n);
        }, Fr.flatten = Gi, Fr.flattenDeep = function(e) {
          return null != e && e.length ? vn(e, c) : [];
        }, Fr.flattenDepth = function(t, r) {
          return null != t && t.length ? vn(t, r = r === e ? 1 : ya(r)) : [];
        }, Fr.flip = function(e) {
          return Xo(e, 512);
        }, Fr.flow = su, Fr.flowRight = au, Fr.fromPairs = function(e) {
          for (var t = -1, r = null == e ? 0 : e.length, n = {}; ++t < r;) {
            var o = e[t];
            n[o[0]] = o[1];
          }
          return n;
        }, Fr.functions = function(e) {
          return null == e ? [] : kn(e, Ua(e));
        }, Fr.functionsIn = function(e) {
          return null == e ? [] : kn(e, za(e));
        }, Fr.groupBy = Es, Fr.initial = function(e) {
          return null != e && e.length ? oo(e, 0, -1) : [];
        }, Fr.intersection = Qi, Fr.intersectionBy = Xi, Fr.intersectionWith = es, Fr.invert = ja, Fr.invertBy = La, Fr.invokeMap = Is, Fr.iteratee = cu, Fr.keyBy = As, Fr.keys = Ua, Fr.keysIn = za, Fr.map = Ts, Fr.mapKeys = function(e, t) {
          var r = {};
          return t = li(t, 3), wn(e, function(e, n, o) {
            sn(r, t(e, n, o), e);
          }), r;
        }, Fr.mapValues = function(e, t) {
          var r = {};
          return t = li(t, 3), wn(e, function(e, n, o) {
            sn(r, n, t(e, n, o));
          }), r;
        }, Fr.matches = function(e) {
          return Nn(cn(e, 1));
        }, Fr.matchesProperty = function(e, t) {
          return Mn(e, cn(t, 1));
        }, Fr.memoize = Ds, Fr.merge = $a, Fr.mergeWith = Da, Fr.method = lu, Fr.methodOf = fu, Fr.mixin = hu, Fr.negate = Fs, Fr.nthArg = function(e) {
          return e = ya(e), Yn(function(t) {
            return Wn(t, e);
          });
        }, Fr.omit = Fa, Fr.omitBy = function(e, t) {
          return Ma(e, Fs(li(t)));
        }, Fr.once = function(e) {
          return js(2, e);
        }, Fr.orderBy = function(t, r, n, o) {
          return null == t ? [] : (Js(r) || (r = null == r ? [] : [r]), Js(n = o ? e : n) || (n = null == n ? [] : [n]), Hn(t, r, n));
        }, Fr.over = pu, Fr.overArgs = Ns, Fr.overEvery = gu, Fr.overSome = mu, Fr.partial = Ms, Fr.partialRight = qs, Fr.partition = Os, Fr.pick = Na, Fr.pickBy = Ma, Fr.property = _u, Fr.propertyOf = function(t) {
          return function(r) {
            return null == t ? e : xn(t, r);
          };
        }, Fr.pull = rs, Fr.pullAll = ns, Fr.pullAllBy = function(e, t, r) {
          return e && e.length && t && t.length ? Kn(e, t, li(r, 2)) : e;
        }, Fr.pullAllWith = function(t, r, n) {
          return t && t.length && r && r.length ? Kn(t, r, e, n) : t;
        }, Fr.pullAt = os, Fr.range = vu, Fr.rangeRight = yu, Fr.rearg = Ws, Fr.reject = function(e, t) {
          return (Js(e) ? Et : _n)(e, Fs(li(t, 3)));
        }, Fr.remove = function(e, t) {
          var r = [];
          if (!e || !e.length) return r;
          var n = -1,
            o = [],
            i = e.length;
          for (t = li(t, 3); ++n < i;) {
            var s = e[n];
            t(s, n, e) && (r.push(s), o.push(n));
          }
          return Zn(e, o), r;
        }, Fr.rest = function(r, n) {
          if ("function" != typeof r) throw new Ce(t);
          return Yn(r, n = n === e ? n : ya(n));
        }, Fr.reverse = is, Fr.sampleSize = function(t, r, n) {
          return r = (n ? wi(t, r, n) : r === e) ? 1 : ya(r), (Js(t) ? Qr : Xn)(t, r);
        }, Fr.set = function(e, t, r) {
          return null == e ? e : eo(e, t, r);
        }, Fr.setWith = function(t, r, n, o) {
          return o = "function" == typeof o ? o : e, null == t ? t : eo(t, r, n, o);
        }, Fr.shuffle = function(e) {
          return (Js(e) ? Xr : no)(e);
        }, Fr.slice = function(t, r, n) {
          var o = null == t ? 0 : t.length;
          return o ? (n && "number" != typeof n && wi(t, r, n) ? (r = 0, n = o) : (r = null == r ? 0 : ya(r), n = n === e ? o : ya(n)), oo(t, r, n)) : [];
        }, Fr.sortBy = Cs, Fr.sortedUniq = function(e) {
          return e && e.length ? uo(e) : [];
        }, Fr.sortedUniqBy = function(e, t) {
          return e && e.length ? uo(e, li(t, 2)) : [];
        }, Fr.split = function(t, r, n) {
          return n && "number" != typeof n && wi(t, r, n) && (r = n = e), (n = n === e ? h : n >>> 0) ? (t = ka(t)) && ("string" == typeof r || null != r && !la(r)) && !(r = lo(r)) && tr(t) ? ko(ar(t), 0, n) : t.split(r, n) : [];
        }, Fr.spread = function(e, r) {
          if ("function" != typeof e) throw new Ce(t);
          return r = null == r ? 0 : vr(ya(r), 0), Yn(function(t) {
            var n = t[r],
              o = ko(t, 0, r);
            return n && Ot(o, n), bt(e, this, o);
          });
        }, Fr.tail = function(e) {
          var t = null == e ? 0 : e.length;
          return t ? oo(e, 1, t) : [];
        }, Fr.take = function(t, r, n) {
          return t && t.length ? oo(t, 0, (r = n || r === e ? 1 : ya(r)) < 0 ? 0 : r) : [];
        }, Fr.takeRight = function(t, r, n) {
          var o = null == t ? 0 : t.length;
          return o ? oo(t, (r = o - (r = n || r === e ? 1 : ya(r))) < 0 ? 0 : r, o) : [];
        }, Fr.takeRightWhile = function(e, t) {
          return e && e.length ? go(e, li(t, 3), !1, !0) : [];
        }, Fr.takeWhile = function(e, t) {
          return e && e.length ? go(e, li(t, 3)) : [];
        }, Fr.tap = function(e, t) {
          return t(e), e;
        }, Fr.throttle = function(e, r, n) {
          var o = !0,
            i = !0;
          if ("function" != typeof e) throw new Ce(t);
          return ia(n) && (o = "leading" in n ? !!n.leading : o, i = "trailing" in n ? !!n.trailing : i), Us(e, r, {
            leading: o,
            maxWait: r,
            trailing: i
          });
        }, Fr.thru = vs, Fr.toArray = _a, Fr.toPairs = qa, Fr.toPairsIn = Wa, Fr.toPath = function(e) {
          return Js(e) ? Tt(e, Mi) : da(e) ? [e] : Po(Ni(ka(e)));
        }, Fr.toPlainObject = Sa, Fr.transform = function(e, t, r) {
          var n = Js(e),
            o = n || Xs(e) || pa(e);
          if (t = li(t, 4), null == r) {
            var i = e && e.constructor;
            r = o ? n ? new i() : [] : ia(e) && ra(i) ? Nr(Je(e)) : {};
          }
          return (o ? St : wn)(e, function(e, n, o) {
            return t(r, e, n, o);
          }), r;
        }, Fr.unary = function(e) {
          return Rs(e, 1);
        }, Fr.union = ss, Fr.unionBy = as, Fr.unionWith = us, Fr.uniq = function(e) {
          return e && e.length ? fo(e) : [];
        }, Fr.uniqBy = function(e, t) {
          return e && e.length ? fo(e, li(t, 2)) : [];
        }, Fr.uniqWith = function(t, r) {
          return r = "function" == typeof r ? r : e, t && t.length ? fo(t, e, r) : [];
        }, Fr.unset = function(e, t) {
          return null == e || ho(e, t);
        }, Fr.unzip = cs, Fr.unzipWith = ls, Fr.update = function(e, t, r) {
          return null == e ? e : po(e, t, bo(r));
        }, Fr.updateWith = function(t, r, n, o) {
          return o = "function" == typeof o ? o : e, null == t ? t : po(t, r, bo(n), o);
        }, Fr.values = Ha, Fr.valuesIn = function(e) {
          return null == e ? [] : Kt(e, za(e));
        }, Fr.without = fs, Fr.words = ru, Fr.wrap = function(e, t) {
          return Ms(bo(t), e);
        }, Fr.xor = hs, Fr.xorBy = ds, Fr.xorWith = ps, Fr.zip = gs, Fr.zipObject = function(e, t) {
          return vo(e || [], t || [], tn);
        }, Fr.zipObjectDeep = function(e, t) {
          return vo(e || [], t || [], eo);
        }, Fr.zipWith = ms, Fr.entries = qa, Fr.entriesIn = Wa, Fr.extend = Ea, Fr.extendWith = Ia, hu(Fr, Fr), Fr.add = ku, Fr.attempt = nu, Fr.camelCase = Va, Fr.capitalize = Ka, Fr.ceil = xu, Fr.clamp = function(t, r, n) {
          return n === e && (n = r, r = e), n !== e && (n = (n = wa(n)) == n ? n : 0), r !== e && (r = (r = wa(r)) == r ? r : 0), un(wa(t), r, n);
        }, Fr.clone = function(e) {
          return cn(e, 4);
        }, Fr.cloneDeep = function(e) {
          return cn(e, 5);
        }, Fr.cloneDeepWith = function(t, r) {
          return cn(t, 5, r = "function" == typeof r ? r : e);
        }, Fr.cloneWith = function(t, r) {
          return cn(t, 4, r = "function" == typeof r ? r : e);
        }, Fr.conformsTo = function(e, t) {
          return null == t || ln(e, t, Ua(t));
        }, Fr.deburr = Za, Fr.defaultTo = function(e, t) {
          return null == e || e != e ? t : e;
        }, Fr.divide = Eu, Fr.endsWith = function(t, r, n) {
          t = ka(t), r = lo(r);
          var o = t.length,
            i = n = n === e ? o : un(ya(n), 0, o);
          return (n -= r.length) >= 0 && t.slice(n, i) == r;
        }, Fr.eq = Hs, Fr.escape = function(e) {
          return (e = ka(e)) && K.test(e) ? e.replace(H, Xt) : e;
        }, Fr.escapeRegExp = function(e) {
          return (e = ka(e)) && te.test(e) ? e.replace(ee, "\\$&") : e;
        }, Fr.every = function(t, r, n) {
          var o = Js(t) ? xt : gn;
          return n && wi(t, r, n) && (r = e), o(t, li(r, 3));
        }, Fr.find = ws, Fr.findIndex = Zi, Fr.findKey = function(e, t) {
          return Lt(e, li(t, 3), wn);
        }, Fr.findLast = Ss, Fr.findLastIndex = Ji, Fr.findLastKey = function(e, t) {
          return Lt(e, li(t, 3), Sn);
        }, Fr.floor = Iu, Fr.forEach = ks, Fr.forEachRight = xs, Fr.forIn = function(e, t) {
          return null == e ? e : yn(e, li(t, 3), za);
        }, Fr.forInRight = function(e, t) {
          return null == e ? e : bn(e, li(t, 3), za);
        }, Fr.forOwn = function(e, t) {
          return e && wn(e, li(t, 3));
        }, Fr.forOwnRight = function(e, t) {
          return e && Sn(e, li(t, 3));
        }, Fr.get = Pa, Fr.gt = Vs, Fr.gte = Ks, Fr.has = function(e, t) {
          return null != e && _i(e, t, Tn);
        }, Fr.hasIn = Ra, Fr.head = Yi, Fr.identity = uu, Fr.includes = function(e, t, r, n) {
          e = Ys(e) ? e : Ha(e), r = r && !n ? ya(r) : 0;
          var o = e.length;
          return r < 0 && (r = vr(o + r, 0)), ha(e) ? r <= o && e.indexOf(t, r) > -1 : !!o && Ut(e, t, r) > -1;
        }, Fr.indexOf = function(e, t, r) {
          var n = null == e ? 0 : e.length;
          if (!n) return -1;
          var o = null == r ? 0 : ya(r);
          return o < 0 && (o = vr(n + o, 0)), Ut(e, t, o);
        }, Fr.inRange = function(t, r, n) {
          return r = va(r), n === e ? (n = r, r = 0) : n = va(n),
            function(e, t, r) {
              return e >= yr(t, r) && e < vr(t, r);
            }(t = wa(t), r, n);
        }, Fr.invoke = Ba, Fr.isArguments = Zs, Fr.isArray = Js, Fr.isArrayBuffer = Gs, Fr.isArrayLike = Ys, Fr.isArrayLikeObject = Qs, Fr.isBoolean = function(e) {
          return !0 === e || !1 === e || sa(e) && In(e) == m;
        }, Fr.isBuffer = Xs, Fr.isDate = ea, Fr.isElement = function(e) {
          return sa(e) && 1 === e.nodeType && !ca(e);
        }, Fr.isEmpty = function(e) {
          if (null == e) return !0;
          if (Ys(e) && (Js(e) || "string" == typeof e || "function" == typeof e.splice || Xs(e) || pa(e) || Zs(e))) return !e.length;
          var t = mi(e);
          if (t == w || t == I) return !e.size;
          if (Ei(e)) return !zn(e).length;
          for (var r in e)
            if (Ue.call(e, r)) return !1;
          return !0;
        }, Fr.isEqual = function(e, t) {
          return jn(e, t);
        }, Fr.isEqualWith = function(t, r, n) {
          var o = (n = "function" == typeof n ? n : e) ? n(t, r) : e;
          return o === e ? jn(t, r, e, n) : !!o;
        }, Fr.isError = ta, Fr.isFinite = function(e) {
          return "number" == typeof e && gr(e);
        }, Fr.isFunction = ra, Fr.isInteger = na, Fr.isLength = oa, Fr.isMap = aa, Fr.isMatch = function(e, t) {
          return e === t || Ln(e, t, hi(t));
        }, Fr.isMatchWith = function(t, r, n) {
          return n = "function" == typeof n ? n : e, Ln(t, r, hi(r), n);
        }, Fr.isNaN = function(e) {
          return ua(e) && e != +e;
        }, Fr.isNative = function(e) {
          if (xi(e)) throw new xe("Unsupported core-js use. Try https://npms.io/search?q=ponyfill.");
          return Bn(e);
        }, Fr.isNil = function(e) {
          return null == e;
        }, Fr.isNull = function(e) {
          return null === e;
        }, Fr.isNumber = ua, Fr.isObject = ia, Fr.isObjectLike = sa, Fr.isPlainObject = ca, Fr.isRegExp = la, Fr.isSafeInteger = function(e) {
          return na(e) && e >= -9007199254740991 && e <= l;
        }, Fr.isSet = fa, Fr.isString = ha, Fr.isSymbol = da, Fr.isTypedArray = pa, Fr.isUndefined = function(t) {
          return t === e;
        }, Fr.isWeakMap = function(e) {
          return sa(e) && mi(e) == O;
        }, Fr.isWeakSet = function(e) {
          return sa(e) && "[object WeakSet]" == In(e);
        }, Fr.join = function(e, t) {
          return null == e ? "" : mr.call(e, t);
        }, Fr.kebabCase = Ja, Fr.last = ts, Fr.lastIndexOf = function(t, r, n) {
          var o = null == t ? 0 : t.length;
          if (!o) return -1;
          var i = o;
          return n !== e && (i = (i = ya(n)) < 0 ? vr(o + i, 0) : yr(i, o - 1)), r == r ? function(e, t, r) {
            for (var n = r + 1; n--;)
              if (e[n] === t) return n;
            return n;
          }(t, r, i) : Bt(t, $t, i, !0);
        }, Fr.lowerCase = Ga, Fr.lowerFirst = Ya, Fr.lt = ga, Fr.lte = ma, Fr.max = function(t) {
          return t && t.length ? mn(t, uu, An) : e;
        }, Fr.maxBy = function(t, r) {
          return t && t.length ? mn(t, li(r, 2), An) : e;
        }, Fr.mean = function(e) {
          return Dt(e, uu);
        }, Fr.meanBy = function(e, t) {
          return Dt(e, li(t, 2));
        }, Fr.min = function(t) {
          return t && t.length ? mn(t, uu, Dn) : e;
        }, Fr.minBy = function(t, r) {
          return t && t.length ? mn(t, li(r, 2), Dn) : e;
        }, Fr.stubArray = bu, Fr.stubFalse = wu, Fr.stubObject = function() {
          return {};
        }, Fr.stubString = function() {
          return "";
        }, Fr.stubTrue = function() {
          return !0;
        }, Fr.multiply = Au, Fr.nth = function(t, r) {
          return t && t.length ? Wn(t, ya(r)) : e;
        }, Fr.noConflict = function() {
          return ut._ === this && (ut._ = Ne), this;
        }, Fr.noop = du, Fr.now = Ps, Fr.pad = function(e, t, r) {
          e = ka(e);
          var n = (t = ya(t)) ? sr(e) : 0;
          if (!t || n >= t) return e;
          var o = (t - n) / 2;
          return Vo(hr(o), r) + e + Vo(fr(o), r);
        }, Fr.padEnd = function(e, t, r) {
          e = ka(e);
          var n = (t = ya(t)) ? sr(e) : 0;
          return t && n < t ? e + Vo(t - n, r) : e;
        }, Fr.padStart = function(e, t, r) {
          e = ka(e);
          var n = (t = ya(t)) ? sr(e) : 0;
          return t && n < t ? Vo(t - n, r) + e : e;
        }, Fr.parseInt = function(e, t, r) {
          return r || null == t ? t = 0 : t && (t = +t), wr(ka(e).replace(re, ""), t || 0);
        }, Fr.random = function(t, r, n) {
          if (n && "boolean" != typeof n && wi(t, r, n) && (r = n = e), n === e && ("boolean" == typeof r ? (n = r, r = e) : "boolean" == typeof t && (n = t, t = e)), t === e && r === e ? (t = 0, r = 1) : (t = va(t), r === e ? (r = t, t = 0) : r = va(r)), t > r) {
            var o = t;
            t = r, r = o;
          }
          if (n || t % 1 || r % 1) {
            var i = Sr();
            return yr(t + i * (r - t + ot("1e-" + ((i + "").length - 1))), r);
          }
          return Jn(t, r);
        }, Fr.reduce = function(e, t, r) {
          var n = Js(e) ? Ct : Mt,
            o = arguments.length < 3;
          return n(e, li(t, 4), r, o, dn);
        }, Fr.reduceRight = function(e, t, r) {
          var n = Js(e) ? Pt : Mt,
            o = arguments.length < 3;
          return n(e, li(t, 4), r, o, pn);
        }, Fr.repeat = function(t, r, n) {
          return r = (n ? wi(t, r, n) : r === e) ? 1 : ya(r), Gn(ka(t), r);
        }, Fr.replace = function() {
          var e = arguments,
            t = ka(e[0]);
          return e.length < 3 ? t : t.replace(e[1], e[2]);
        }, Fr.result = function(t, r, n) {
          var o = -1,
            i = (r = wo(r, t)).length;
          for (i || (i = 1, t = e); ++o < i;) {
            var s = null == t ? e : t[Mi(r[o])];
            s === e && (o = i, s = n), t = ra(s) ? s.call(t) : s;
          }
          return t;
        }, Fr.round = Tu, Fr.runInContext = ne, Fr.sample = function(e) {
          return (Js(e) ? Yr : Qn)(e);
        }, Fr.size = function(e) {
          if (null == e) return 0;
          if (Ys(e)) return ha(e) ? sr(e) : e.length;
          var t = mi(e);
          return t == w || t == I ? e.size : zn(e).length;
        }, Fr.snakeCase = Qa, Fr.some = function(t, r, n) {
          var o = Js(t) ? Rt : io;
          return n && wi(t, r, n) && (r = e), o(t, li(r, 3));
        }, Fr.sortedIndex = function(e, t) {
          return so(e, t);
        }, Fr.sortedIndexBy = function(e, t, r) {
          return ao(e, t, li(r, 2));
        }, Fr.sortedIndexOf = function(e, t) {
          var r = null == e ? 0 : e.length;
          if (r) {
            var n = so(e, t);
            if (n < r && Hs(e[n], t)) return n;
          }
          return -1;
        }, Fr.sortedLastIndex = function(e, t) {
          return so(e, t, !0);
        }, Fr.sortedLastIndexBy = function(e, t, r) {
          return ao(e, t, li(r, 2), !0);
        }, Fr.sortedLastIndexOf = function(e, t) {
          if (null != e && e.length) {
            var r = so(e, t, !0) - 1;
            if (Hs(e[r], t)) return r;
          }
          return -1;
        }, Fr.startCase = Xa, Fr.startsWith = function(e, t, r) {
          return e = ka(e), r = null == r ? 0 : un(ya(r), 0, e.length), t = lo(t), e.slice(r, r + t.length) == t;
        }, Fr.subtract = Ou, Fr.sum = function(e) {
          return e && e.length ? qt(e, uu) : 0;
        }, Fr.sumBy = function(e, t) {
          return e && e.length ? qt(e, li(t, 2)) : 0;
        }, Fr.template = function(t, r, n) {
          var o = Fr.templateSettings;
          n && wi(t, r, n) && (r = e), t = ka(t), r = Ia({}, r, o, ei);
          var i,
            s,
            a = Ia({}, r.imports, o.imports, ei),
            u = Ua(a),
            c = Kt(a, u),
            l = 0,
            f = r.interpolate || ve,
            h = "__p += '",
            d = Te((r.escape || ve).source + "|" + f.source + "|" + (f === G ? le : ve).source + "|" + (r.evaluate || ve).source + "|$", "g"),
            p = "//# sourceURL=" + (Ue.call(r, "sourceURL") ? (r.sourceURL + "").replace(/\s/g, " ") : "lodash.templateSources[" + ++et + "]") + "\n";
          t.replace(d, function(e, r, n, o, a, u) {
            return n || (n = o), h += t.slice(l, u).replace(ye, er), r && (i = !0, h += "' +\n__e(" + r + ") +\n'"), a && (s = !0, h += "';\n" + a + ";\n__p += '"), n && (h += "' +\n((__t = (" + n + ")) == null ? '' : __t) +\n'"), l = u + e.length, e;
          }), h += "';\n";
          var g = Ue.call(r, "variable") && r.variable;
          if (g) {
            if (ue.test(g)) throw new xe("Invalid `variable` option passed into `_.template`");
          } else h = "with (obj) {\n" + h + "\n}\n";
          h = (s ? h.replace(N, "") : h).replace(M, "$1").replace(q, "$1;"), h = "function(" + (g || "obj") + ") {\n" + (g ? "" : "obj || (obj = {});\n") + "var __t, __p = ''" + (i ? ", __e = _.escape" : "") + (s ? ", __j = Array.prototype.join;\nfunction print() { __p += __j.call(arguments, '') }\n" : ";\n") + h + "return __p\n}";
          var m = nu(function() {
            return Ee(u, p + "return " + h).apply(e, c);
          });
          if (m.source = h, ta(m)) throw m;
          return m;
        }, Fr.times = function(e, t) {
          if ((e = ya(e)) < 1 || e > l) return [];
          var r = h,
            n = yr(e, h);
          t = li(t), e -= h;
          for (var o = Wt(n, t); ++r < e;) t(r);
          return o;
        }, Fr.toFinite = va, Fr.toInteger = ya, Fr.toLength = ba, Fr.toLower = function(e) {
          return ka(e).toLowerCase();
        }, Fr.toNumber = wa, Fr.toSafeInteger = function(e) {
          return e ? un(ya(e), -9007199254740991, l) : 0 === e ? e : 0;
        }, Fr.toString = ka, Fr.toUpper = function(e) {
          return ka(e).toUpperCase();
        }, Fr.trim = function(t, r, n) {
          if ((t = ka(t)) && (n || r === e)) return Ht(t);
          if (!t || !(r = lo(r))) return t;
          var o = ar(t),
            i = ar(r);
          return ko(o, Jt(o, i), Gt(o, i) + 1).join("");
        }, Fr.trimEnd = function(t, r, n) {
          if ((t = ka(t)) && (n || r === e)) return t.slice(0, ur(t) + 1);
          if (!t || !(r = lo(r))) return t;
          var o = ar(t);
          return ko(o, 0, Gt(o, ar(r)) + 1).join("");
        }, Fr.trimStart = function(t, r, n) {
          if ((t = ka(t)) && (n || r === e)) return t.replace(re, "");
          if (!t || !(r = lo(r))) return t;
          var o = ar(t);
          return ko(o, Jt(o, ar(r))).join("");
        }, Fr.truncate = function(t, r) {
          var n = 30,
            o = "...";
          if (ia(r)) {
            var i = "separator" in r ? r.separator : i;
            n = "length" in r ? ya(r.length) : n, o = "omission" in r ? lo(r.omission) : o;
          }
          var s = (t = ka(t)).length;
          if (tr(t)) {
            var a = ar(t);
            s = a.length;
          }
          if (n >= s) return t;
          var u = n - sr(o);
          if (u < 1) return o;
          var c = a ? ko(a, 0, u).join("") : t.slice(0, u);
          if (i === e) return c + o;
          if (a && (u += c.length - u), la(i)) {
            if (t.slice(u).search(i)) {
              var l,
                f = c;
              for (i.global || (i = Te(i.source, ka(fe.exec(i)) + "g")), i.lastIndex = 0; l = i.exec(f);) var h = l.index;
              c = c.slice(0, h === e ? u : h);
            }
          } else if (t.indexOf(lo(i), u) != u) {
            var d = c.lastIndexOf(i);
            d > -1 && (c = c.slice(0, d));
          }
          return c + o;
        }, Fr.unescape = function(e) {
          return (e = ka(e)) && V.test(e) ? e.replace(W, cr) : e;
        }, Fr.uniqueId = function(e) {
          var t = ++ze;
          return ka(e) + t;
        }, Fr.upperCase = eu, Fr.upperFirst = tu, Fr.each = ks, Fr.eachRight = xs, Fr.first = Yi, hu(Fr, (Su = {}, wn(Fr, function(e, t) {
          Ue.call(Fr.prototype, t) || (Su[t] = e);
        }), Su), {
          chain: !1
        }), Fr.VERSION = "4.17.21", St(["bind", "bindKey", "curry", "curryRight", "partial", "partialRight"], function(e) {
          Fr[e].placeholder = Fr;
        }), St(["drop", "take"], function(t, r) {
          Wr.prototype[t] = function(n) {
            n = n === e ? 1 : vr(ya(n), 0);
            var o = this.__filtered__ && !r ? new Wr(this) : this.clone();
            return o.__filtered__ ? o.__takeCount__ = yr(n, o.__takeCount__) : o.__views__.push({
              size: yr(n, h),
              type: t + (o.__dir__ < 0 ? "Right" : "")
            }), o;
          }, Wr.prototype[t + "Right"] = function(e) {
            return this.reverse()[t](e).reverse();
          };
        }), St(["filter", "map", "takeWhile"], function(e, t) {
          var r = t + 1,
            n = 1 == r || 3 == r;
          Wr.prototype[e] = function(e) {
            var t = this.clone();
            return t.__iteratees__.push({
              iteratee: li(e, 3),
              type: r
            }), t.__filtered__ = t.__filtered__ || n, t;
          };
        }), St(["head", "last"], function(e, t) {
          var r = "take" + (t ? "Right" : "");
          Wr.prototype[e] = function() {
            return this[r](1).value()[0];
          };
        }), St(["initial", "tail"], function(e, t) {
          var r = "drop" + (t ? "" : "Right");
          Wr.prototype[e] = function() {
            return this.__filtered__ ? new Wr(this) : this[r](1);
          };
        }), Wr.prototype.compact = function() {
          return this.filter(uu);
        }, Wr.prototype.find = function(e) {
          return this.filter(e).head();
        }, Wr.prototype.findLast = function(e) {
          return this.reverse().find(e);
        }, Wr.prototype.invokeMap = Yn(function(e, t) {
          return "function" == typeof e ? new Wr(this) : this.map(function(r) {
            return Pn(r, e, t);
          });
        }), Wr.prototype.reject = function(e) {
          return this.filter(Fs(li(e)));
        }, Wr.prototype.slice = function(t, r) {
          t = ya(t);
          var n = this;
          return n.__filtered__ && (t > 0 || r < 0) ? new Wr(n) : (t < 0 ? n = n.takeRight(-t) : t && (n = n.drop(t)), r !== e && (n = (r = ya(r)) < 0 ? n.dropRight(-r) : n.take(r - t)), n);
        }, Wr.prototype.takeRightWhile = function(e) {
          return this.reverse().takeWhile(e).reverse();
        }, Wr.prototype.toArray = function() {
          return this.take(h);
        }, wn(Wr.prototype, function(t, r) {
          var n = /^(?:filter|find|map|reject)|While$/.test(r),
            o = /^(?:head|last)$/.test(r),
            i = Fr[o ? "take" + ("last" == r ? "Right" : "") : r],
            s = o || /^find/.test(r);
          i && (Fr.prototype[r] = function() {
            var r = this.__wrapped__,
              a = o ? [1] : arguments,
              u = r instanceof Wr,
              c = a[0],
              l = u || Js(r),
              f = function f(e) {
                var t = i.apply(Fr, Ot([e], a));
                return o && h ? t[0] : t;
              };
            l && n && "function" == typeof c && 1 != c.length && (u = l = !1);
            var h = this.__chain__,
              d = !!this.__actions__.length,
              p = s && !h,
              g = u && !d;
            if (!s && l) {
              r = g ? r : new Wr(this);
              var m = t.apply(r, a);
              return m.__actions__.push({
                func: vs,
                args: [f],
                thisArg: e
              }), new qr(m, h);
            }
            return p && g ? t.apply(this, a) : (m = this.thru(f), p ? o ? m.value()[0] : m.value() : m);
          });
        }), St(["pop", "push", "shift", "sort", "splice", "unshift"], function(e) {
          var t = Pe[e],
            r = /^(?:push|sort|unshift)$/.test(e) ? "tap" : "thru",
            n = /^(?:pop|shift)$/.test(e);
          Fr.prototype[e] = function() {
            var e = arguments;
            if (n && !this.__chain__) {
              var o = this.value();
              return t.apply(Js(o) ? o : [], e);
            }
            return this[r](function(r) {
              return t.apply(Js(r) ? r : [], e);
            });
          };
        }), wn(Wr.prototype, function(e, t) {
          var r = Fr[t];
          if (r) {
            var n = r.name + "";
            Ue.call(Pr, n) || (Pr[n] = []), Pr[n].push({
              name: t,
              func: r
            });
          }
        }), Pr[Mo(e, 2).name] = [{
          name: "wrapper",
          func: e
        }], Wr.prototype.clone = function() {
          var e = new Wr(this.__wrapped__);
          return e.__actions__ = Po(this.__actions__), e.__dir__ = this.__dir__, e.__filtered__ = this.__filtered__, e.__iteratees__ = Po(this.__iteratees__), e.__takeCount__ = this.__takeCount__, e.__views__ = Po(this.__views__), e;
        }, Wr.prototype.reverse = function() {
          if (this.__filtered__) {
            var e = new Wr(this);
            e.__dir__ = -1, e.__filtered__ = !0;
          } else(e = this.clone()).__dir__ *= -1;
          return e;
        }, Wr.prototype.value = function() {
          var e = this.__wrapped__.value(),
            t = this.__dir__,
            r = Js(e),
            n = t < 0,
            o = r ? e.length : 0,
            i = function(e, t, r) {
              for (var n = -1, o = r.length; ++n < o;) {
                var i = r[n],
                  s = i.size;
                switch (i.type) {
                  case "drop":
                    e += s;
                    break;
                  case "dropRight":
                    t -= s;
                    break;
                  case "take":
                    t = yr(t, e + s);
                    break;
                  case "takeRight":
                    e = vr(e, t - s);
                }
              }
              return {
                start: e,
                end: t
              };
            }(0, o, this.__views__),
            s = i.start,
            a = i.end,
            u = a - s,
            c = n ? a : s - 1,
            l = this.__iteratees__,
            f = l.length,
            h = 0,
            d = yr(u, this.__takeCount__);
          if (!r || !n && o == u && d == u) return mo(e, this.__actions__);
          var p = [];
          e: for (; u-- && h < d;) {
            for (var g = -1, m = e[c += t]; ++g < f;) {
              var _ = l[g],
                v = _.iteratee,
                y = _.type,
                b = v(m);
              if (2 == y) m = b;
              else if (!b) {
                if (1 == y) continue e;
                break e;
              }
            }
            p[h++] = m;
          }
          return p;
        }, Fr.prototype.at = ys, Fr.prototype.chain = function() {
          return _s(this);
        }, Fr.prototype.commit = function() {
          return new qr(this.value(), this.__chain__);
        }, Fr.prototype.next = function() {
          this.__values__ === e && (this.__values__ = _a(this.value()));
          var t = this.__index__ >= this.__values__.length;
          return {
            done: t,
            value: t ? e : this.__values__[this.__index__++]
          };
        }, Fr.prototype.plant = function(t) {
          for (var r, n = this; n instanceof Mr;) {
            var o = Wi(n);
            o.__index__ = 0, o.__values__ = e, r ? i.__wrapped__ = o : r = o;
            var i = o;
            n = n.__wrapped__;
          }
          return i.__wrapped__ = t, r;
        }, Fr.prototype.reverse = function() {
          var t = this.__wrapped__;
          if (t instanceof Wr) {
            var r = t;
            return this.__actions__.length && (r = new Wr(this)), (r = r.reverse()).__actions__.push({
              func: vs,
              args: [is],
              thisArg: e
            }), new qr(r, this.__chain__);
          }
          return this.thru(is);
        }, Fr.prototype.toJSON = Fr.prototype.valueOf = Fr.prototype.value = function() {
          return mo(this.__wrapped__, this.__actions__);
        }, Fr.prototype.first = Fr.prototype.head, ct && (Fr.prototype[ct] = function() {
          return this;
        }), Fr;
      }();
    lt ? ((lt.exports = lr)._ = lr, ct._ = lr) : ut._ = lr;
  }.call(ra);
var aa = na(sa.exports);
var ua = "object" == (typeof global === "undefined" ? "undefined" : _typeof2(global)) && global && global.Object === Object && global,
  ca = "object" == (typeof self === "undefined" ? "undefined" : _typeof2(self)) && self && self.Object === Object && self,
  la = ua || ca || Function("return this")(),
  fa = la.Symbol,
  ha = Object.prototype,
  da = ha.hasOwnProperty,
  pa = ha.toString,
  ga = fa ? fa.toStringTag : void 0;
var ma = Object.prototype.toString;
var _a = fa ? fa.toStringTag : void 0;

function va(e) {
  return null == e ? void 0 === e ? "[object Undefined]" : "[object Null]" : _a && _a in Object(e) ? function(e) {
    var t = da.call(e, ga),
      r = e[ga];
    try {
      e[ga] = void 0;
      var n = !0;
    } catch (Kd) {}
    var o = pa.call(e);
    return n && (t ? e[ga] = r : delete e[ga]), o;
  }(e) : function(e) {
    return ma.call(e);
  }(e);
}

function ya(e) {
  return null != e && "object" == _typeof2(e);
}

function ba(e) {
  return "symbol" == _typeof2(e) || ya(e) && "[object Symbol]" == va(e);
}

function wa(e, t) {
  for (var r = -1, n = null == e ? 0 : e.length, o = Array(n); ++r < n;) o[r] = t(e[r], r, e);
  return o;
}
var Sa = Array.isArray,
  ka = fa ? fa.prototype : void 0,
  xa = ka ? ka.toString : void 0;

function Ea(e) {
  if ("string" == typeof e) return e;
  if (Sa(e)) return wa(e, Ea) + "";
  if (ba(e)) return xa ? xa.call(e) : "";
  var t = e + "";
  return "0" == t && 1 / e == -Infinity ? "-0" : t;
}
var Ia = /\s/;
var Aa = /^\s+/;

function Ta(e) {
  return e ? e.slice(0, function(e) {
    for (var t = e.length; t-- && Ia.test(e.charAt(t)););
    return t;
  }(e) + 1).replace(Aa, "") : e;
}

function Oa(e) {
  var t = _typeof2(e);
  return null != e && ("object" == t || "function" == t);
}
var Ca = /^[-+]0x[0-9a-f]+$/i,
  Pa = /^0b[01]+$/i,
  Ra = /^0o[0-7]+$/i,
  ja = parseInt;

function La(e) {
  if ("number" == typeof e) return e;
  if (ba(e)) return NaN;
  if (Oa(e)) {
    var t = "function" == typeof e.valueOf ? e.valueOf() : e;
    e = Oa(t) ? t + "" : t;
  }
  if ("string" != typeof e) return 0 === e ? e : +e;
  e = Ta(e);
  var r = Pa.test(e);
  return r || Ra.test(e) ? ja(e.slice(2), r ? 2 : 8) : Ca.test(e) ? NaN : +e;
}

function Ba(e) {
  return e ? Infinity === (e = La(e)) || -Infinity === e ? 17976931348623157e292 * (e < 0 ? -1 : 1) : e == e ? e : 0 : 0 === e ? e : 0;
}

function Ua(e) {
  var t = Ba(e),
    r = t % 1;
  return t == t ? r ? t - r : t : 0;
}

function za(e) {
  return e;
}

function $a(e) {
  if (!Oa(e)) return !1;
  var t = va(e);
  return "[object Function]" == t || "[object GeneratorFunction]" == t || "[object AsyncFunction]" == t || "[object Proxy]" == t;
}
var Da,
  Fa = la["__core-js_shared__"],
  Na = (Da = /[^.]+$/.exec(Fa && Fa.keys && Fa.keys.IE_PROTO || "")) ? "Symbol(src)_1." + Da : "";
var Ma = Function.prototype.toString;

function qa(e) {
  if (null != e) {
    try {
      return Ma.call(e);
    } catch (Kd) {}
    try {
      return e + "";
    } catch (Kd) {}
  }
  return "";
}
var Wa = /^\[object .+?Constructor\]$/,
  Ha = Function.prototype,
  Va = Object.prototype,
  Ka = Ha.toString,
  Za = Va.hasOwnProperty,
  Ja = RegExp("^" + Ka.call(Za).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");

function Ga(e) {
  return !(!Oa(e) || (t = e, Na && Na in t)) && ($a(e) ? Ja : Wa).test(qa(e));
  var t;
}

function Ya(e, t) {
  var r = function(e, t) {
    return null == e ? void 0 : e[t];
  }(e, t);
  return Ga(r) ? r : void 0;
}
var Qa = Ya(la, "WeakMap"),
  Xa = Object.create,
  eu = function() {
    function e() {}
    return function(t) {
      if (!Oa(t)) return {};
      if (Xa) return Xa(t);
      e.prototype = t;
      var r = new e();
      return e.prototype = void 0, r;
    };
  }();

function tu(e, t, r) {
  switch (r.length) {
    case 0:
      return e.call(t);
    case 1:
      return e.call(t, r[0]);
    case 2:
      return e.call(t, r[0], r[1]);
    case 3:
      return e.call(t, r[0], r[1], r[2]);
  }
  return e.apply(t, r);
}
var ru = Date.now;
var nu = function() {
    try {
      var e = Ya(Object, "defineProperty");
      return e({}, "", {}), e;
    } catch (Kd) {}
  }(),
  ou = nu ? function(e, t) {
    return nu(e, "toString", {
      configurable: !0,
      enumerable: !1,
      value: (r = t, function() {
        return r;
      }),
      writable: !0
    });
    var r;
  } : za;
var iu,
  su,
  au,
  uu = (iu = ou, su = 0, au = 0, function() {
    var e = ru(),
      t = 16 - (e - au);
    if (au = e, t > 0) {
      if (++su >= 800) return arguments[0];
    } else su = 0;
    return iu.apply(void 0, arguments);
  });

function cu(e, t, r, n) {
  for (var o = e.length, i = r + (n ? 1 : -1); n ? i-- : ++i < o;)
    if (t(e[i], i, e)) return i;
  return -1;
}

function lu(e) {
  return e != e;
}

function fu(e, t, r) {
  return t == t ? function(e, t, r) {
    for (var n = r - 1, o = e.length; ++n < o;)
      if (e[n] === t) return n;
    return -1;
  }(e, t, r) : cu(e, lu, r);
}

function hu(e, t) {
  return !!(null == e ? 0 : e.length) && fu(e, t, 0) > -1;
}
var du = /^(?:0|[1-9]\d*)$/;

function pu(e, t) {
  var r = _typeof2(e);
  return !!(t = null == t ? 9007199254740991 : t) && ("number" == r || "symbol" != r && du.test(e)) && e > -1 && e % 1 == 0 && e < t;
}

function gu(e, t, r) {
  "__proto__" == t && nu ? nu(e, t, {
    configurable: !0,
    enumerable: !0,
    value: r,
    writable: !0
  }) : e[t] = r;
}

function mu(e, t) {
  return e === t || e != e && t != t;
}
var _u = Object.prototype.hasOwnProperty;

function vu(e, t, r) {
  var n = e[t];
  _u.call(e, t) && mu(n, r) && (void 0 !== r || t in e) || gu(e, t, r);
}
var yu = Math.max;

function bu(e, t) {
  return uu(function(e, t, r) {
    return t = yu(void 0 === t ? e.length - 1 : t, 0),
      function() {
        for (var n = arguments, o = -1, i = yu(n.length - t, 0), s = Array(i); ++o < i;) s[o] = n[t + o];
        o = -1;
        for (var a = Array(t + 1); ++o < t;) a[o] = n[o];
        return a[t] = r(s), tu(e, this, a);
      };
  }(e, t, za), e + "");
}

function wu(e) {
  return "number" == typeof e && e > -1 && e % 1 == 0 && e <= 9007199254740991;
}

function Su(e) {
  return null != e && wu(e.length) && !$a(e);
}

function ku(e, t, r) {
  if (!Oa(r)) return !1;
  var n = _typeof2(t);
  return !!("number" == n ? Su(r) && pu(t, r.length) : "string" == n && t in r) && mu(r[t], e);
}
var xu = Object.prototype;

function Eu(e) {
  var t = e && e.constructor;
  return e === ("function" == typeof t && t.prototype || xu);
}

function Iu(e, t) {
  for (var r = -1, n = Array(e); ++r < e;) n[r] = t(r);
  return n;
}

function Au(e) {
  return ya(e) && "[object Arguments]" == va(e);
}
var Tu = Object.prototype,
  Ou = Tu.hasOwnProperty,
  Cu = Tu.propertyIsEnumerable;
var Pu = Au(function() {
  return arguments;
}()) ? Au : function(e) {
  return ya(e) && Ou.call(e, "callee") && !Cu.call(e, "callee");
};
var Ru = "object" == (typeof exports === "undefined" ? "undefined" : _typeof2(exports)) && exports && !exports.nodeType && exports,
  ju = Ru && "object" == (typeof module === "undefined" ? "undefined" : _typeof2(module)) && module && !module.nodeType && module,
  Lu = ju && ju.exports === Ru ? la.Buffer : void 0;
var Bu = (Lu ? Lu.isBuffer : void 0) || function() {
  return !1;
};
var Uu = {};

function zu(e) {
  return function(t) {
    return e(t);
  };
}
Uu["[object Float32Array]"] = Uu["[object Float64Array]"] = Uu["[object Int8Array]"] = Uu["[object Int16Array]"] = Uu["[object Int32Array]"] = Uu["[object Uint8Array]"] = Uu["[object Uint8ClampedArray]"] = Uu["[object Uint16Array]"] = Uu["[object Uint32Array]"] = !0, Uu["[object Arguments]"] = Uu["[object Array]"] = Uu["[object ArrayBuffer]"] = Uu["[object Boolean]"] = Uu["[object DataView]"] = Uu["[object Date]"] = Uu["[object Error]"] = Uu["[object Function]"] = Uu["[object Map]"] = Uu["[object Number]"] = Uu["[object Object]"] = Uu["[object RegExp]"] = Uu["[object Set]"] = Uu["[object String]"] = Uu["[object WeakMap]"] = !1;
var $u = "object" == (typeof exports === "undefined" ? "undefined" : _typeof2(exports)) && exports && !exports.nodeType && exports,
  Du = $u && "object" == (typeof module === "undefined" ? "undefined" : _typeof2(module)) && module && !module.nodeType && module,
  Fu = Du && Du.exports === $u && ua.process,
  Nu = function() {
    try {
      var e = Du && Du.require && Du.require("util").types;
      return e || Fu && Fu.binding && Fu.binding("util");
    } catch (Kd) {}
  }(),
  Mu = Nu && Nu.isTypedArray;
var qu = Mu ? zu(Mu) : function(e) {
  return ya(e) && wu(e.length) && !!Uu[va(e)];
};
var Wu = Object.prototype.hasOwnProperty;

function Hu(e, t) {
  var r = Sa(e),
    n = !r && Pu(e),
    o = !r && !n && Bu(e),
    i = !r && !n && !o && qu(e),
    s = r || n || o || i,
    a = s ? Iu(e.length, String) : [],
    u = a.length;
  for (var c in e) !t && !Wu.call(e, c) || s && ("length" == c || o && ("offset" == c || "parent" == c) || i && ("buffer" == c || "byteLength" == c || "byteOffset" == c) || pu(c, u)) || a.push(c);
  return a;
}

function Vu(e, t) {
  return function(r) {
    return e(t(r));
  };
}
var Ku = Vu(Object.keys, Object),
  Zu = Object.prototype.hasOwnProperty;

function Ju(e) {
  if (!Eu(e)) return Ku(e);
  var t = [];
  for (var r in Object(e)) Zu.call(e, r) && "constructor" != r && t.push(r);
  return t;
}

function Gu(e) {
  return Su(e) ? Hu(e) : Ju(e);
}
var Yu = Object.prototype.hasOwnProperty;

function Qu(e) {
  if (!Oa(e)) return function(e) {
    var t = [];
    if (null != e)
      for (var r in Object(e)) t.push(r);
    return t;
  }(e);
  var t = Eu(e),
    r = [];
  for (var n in e)("constructor" != n || !t && Yu.call(e, n)) && r.push(n);
  return r;
}

function Xu(e) {
  return Su(e) ? Hu(e, !0) : Qu(e);
}
var ec = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
  tc = /^\w*$/;

function rc(e, t) {
  if (Sa(e)) return !1;
  var r = _typeof2(e);
  return !("number" != r && "symbol" != r && "boolean" != r && null != e && !ba(e)) || tc.test(e) || !ec.test(e) || null != t && e in Object(t);
}
var nc = Ya(Object, "create");
var oc = Object.prototype.hasOwnProperty;
var ic = Object.prototype.hasOwnProperty;

function sc(e) {
  var t = -1,
    r = null == e ? 0 : e.length;
  for (this.clear(); ++t < r;) {
    var n = e[t];
    this.set(n[0], n[1]);
  }
}

function ac(e, t) {
  for (var r = e.length; r--;)
    if (mu(e[r][0], t)) return r;
  return -1;
}
sc.prototype.clear = function() {
  this.__data__ = nc ? nc(null) : {}, this.size = 0;
}, sc.prototype.delete = function(e) {
  var t = this.has(e) && delete this.__data__[e];
  return this.size -= t ? 1 : 0, t;
}, sc.prototype.get = function(e) {
  var t = this.__data__;
  if (nc) {
    var r = t[e];
    return "__lodash_hash_undefined__" === r ? void 0 : r;
  }
  return oc.call(t, e) ? t[e] : void 0;
}, sc.prototype.has = function(e) {
  var t = this.__data__;
  return nc ? void 0 !== t[e] : ic.call(t, e);
}, sc.prototype.set = function(e, t) {
  var r = this.__data__;
  return this.size += this.has(e) ? 0 : 1, r[e] = nc && void 0 === t ? "__lodash_hash_undefined__" : t, this;
};
var uc = Array.prototype.splice;

function cc(e) {
  var t = -1,
    r = null == e ? 0 : e.length;
  for (this.clear(); ++t < r;) {
    var n = e[t];
    this.set(n[0], n[1]);
  }
}
cc.prototype.clear = function() {
  this.__data__ = [], this.size = 0;
}, cc.prototype.delete = function(e) {
  var t = this.__data__,
    r = ac(t, e);
  return !(r < 0) && (r == t.length - 1 ? t.pop() : uc.call(t, r, 1), --this.size, !0);
}, cc.prototype.get = function(e) {
  var t = this.__data__,
    r = ac(t, e);
  return r < 0 ? void 0 : t[r][1];
}, cc.prototype.has = function(e) {
  return ac(this.__data__, e) > -1;
}, cc.prototype.set = function(e, t) {
  var r = this.__data__,
    n = ac(r, e);
  return n < 0 ? (++this.size, r.push([e, t])) : r[n][1] = t, this;
};
var lc = Ya(la, "Map");

function fc(e, t) {
  var r,
    n,
    o = e.__data__;
  return ("string" == (n = _typeof2(r = t)) || "number" == n || "symbol" == n || "boolean" == n ? "__proto__" !== r : null === r) ? o["string" == typeof t ? "string" : "hash"] : o.map;
}

function hc(e) {
  var t = -1,
    r = null == e ? 0 : e.length;
  for (this.clear(); ++t < r;) {
    var n = e[t];
    this.set(n[0], n[1]);
  }
}
hc.prototype.clear = function() {
  this.size = 0, this.__data__ = {
    hash: new sc(),
    map: new(lc || cc)(),
    string: new sc()
  };
}, hc.prototype.delete = function(e) {
  var t = fc(this, e).delete(e);
  return this.size -= t ? 1 : 0, t;
}, hc.prototype.get = function(e) {
  return fc(this, e).get(e);
}, hc.prototype.has = function(e) {
  return fc(this, e).has(e);
}, hc.prototype.set = function(e, t) {
  var r = fc(this, e),
    n = r.size;
  return r.set(e, t), this.size += r.size == n ? 0 : 1, this;
};

function dc(e, t) {
  if ("function" != typeof e || null != t && "function" != typeof t) throw new TypeError("Expected a function");
  var r = function r() {
    var n = arguments,
      o = t ? t.apply(this, n) : n[0],
      i = r.cache;
    if (i.has(o)) return i.get(o);
    var s = e.apply(this, n);
    return r.cache = i.set(o, s) || i, s;
  };
  return r.cache = new(dc.Cache || hc)(), r;
}
dc.Cache = hc;
var pc = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
  gc = /\\(\\)?/g,
  mc = function(e) {
    var t = dc(e, function(e) {
        return 500 === r.size && r.clear(), e;
      }),
      r = t.cache;
    return t;
  }(function(e) {
    var t = [];
    return 46 === e.charCodeAt(0) && t.push(""), e.replace(pc, function(e, r, n, o) {
      t.push(n ? o.replace(gc, "$1") : r || e);
    }), t;
  });

function _c(e) {
  return null == e ? "" : Ea(e);
}

function vc(e, t) {
  return Sa(e) ? e : rc(e, t) ? [e] : mc(_c(e));
}

function yc(e) {
  if ("string" == typeof e || ba(e)) return e;
  var t = e + "";
  return "0" == t && 1 / e == -Infinity ? "-0" : t;
}

function bc(e, t) {
  for (var r = 0, n = (t = vc(t, e)).length; null != e && r < n;) e = e[yc(t[r++])];
  return r && r == n ? e : void 0;
}

function wc(e, t) {
  for (var r = -1, n = t.length, o = e.length; ++r < n;) e[o + r] = t[r];
  return e;
}
var Sc = fa ? fa.isConcatSpreadable : void 0;

function kc(e) {
  return Sa(e) || Pu(e) || !!(Sc && e && e[Sc]);
}

function xc(e, t, r, n, o) {
  var i = -1,
    s = e.length;
  for (r || (r = kc), o || (o = []); ++i < s;) {
    var a = e[i];
    t > 0 && r(a) ? t > 1 ? xc(a, t - 1, r, n, o) : wc(o, a) : n || (o[o.length] = a);
  }
  return o;
}
var Ec = Vu(Object.getPrototypeOf, Object),
  Ic = Function.prototype,
  Ac = Object.prototype,
  Tc = Ic.toString,
  Oc = Ac.hasOwnProperty,
  Cc = Tc.call(Object);

function Pc(e, t, r) {
  var n = -1,
    o = e.length;
  t < 0 && (t = -t > o ? 0 : o + t), (r = r > o ? o : r) < 0 && (r += o), o = t > r ? 0 : r - t >>> 0, t >>>= 0;
  for (var i = Array(o); ++n < o;) i[n] = e[n + t];
  return i;
}
var Rc = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
var jc = "[\\ud800-\\udfff]",
  Lc = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
  Bc = "\\ud83c[\\udffb-\\udfff]",
  Uc = "[^\\ud800-\\udfff]",
  zc = "(?:\\ud83c[\\udde6-\\uddff]){2}",
  $c = "[\\ud800-\\udbff][\\udc00-\\udfff]",
  Dc = "(?:" + Lc + "|" + Bc + ")" + "?",
  Fc = "[\\ufe0e\\ufe0f]?" + Dc + ("(?:\\u200d(?:" + [Uc, zc, $c].join("|") + ")[\\ufe0e\\ufe0f]?" + Dc + ")*"),
  Nc = "(?:" + [Uc + Lc + "?", Lc, zc, $c, jc].join("|") + ")",
  Mc = RegExp(Bc + "(?=" + Bc + ")|" + Nc + Fc, "g");

function qc(e) {
  return function(e) {
    return Rc.test(e);
  }(e) ? function(e) {
    return e.match(Mc) || [];
  }(e) : function(e) {
    return e.split("");
  }(e);
}
var Wc = Math.ceil,
  Hc = Math.max;

function Vc(e) {
  var t = this.__data__ = new cc(e);
  this.size = t.size;
}
Vc.prototype.clear = function() {
  this.__data__ = new cc(), this.size = 0;
}, Vc.prototype.delete = function(e) {
  var t = this.__data__,
    r = t.delete(e);
  return this.size = t.size, r;
}, Vc.prototype.get = function(e) {
  return this.__data__.get(e);
}, Vc.prototype.has = function(e) {
  return this.__data__.has(e);
}, Vc.prototype.set = function(e, t) {
  var r = this.__data__;
  if (r instanceof cc) {
    var n = r.__data__;
    if (!lc || n.length < 199) return n.push([e, t]), this.size = ++r.size, this;
    r = this.__data__ = new hc(n);
  }
  return r.set(e, t), this.size = r.size, this;
};
var Kc = "object" == (typeof exports === "undefined" ? "undefined" : _typeof2(exports)) && exports && !exports.nodeType && exports,
  Zc = Kc && "object" == (typeof module === "undefined" ? "undefined" : _typeof2(module)) && module && !module.nodeType && module,
  Jc = Zc && Zc.exports === Kc ? la.Buffer : void 0,
  Gc = Jc ? Jc.allocUnsafe : void 0;

function Yc(e, t) {
  for (var r = -1, n = null == e ? 0 : e.length, o = 0, i = []; ++r < n;) {
    var s = e[r];
    t(s, r, e) && (i[o++] = s);
  }
  return i;
}

function Qc() {
  return [];
}
var Xc = Object.prototype.propertyIsEnumerable,
  el = Object.getOwnPropertySymbols,
  tl = el ? function(e) {
    return null == e ? [] : (e = Object(e), Yc(el(e), function(t) {
      return Xc.call(e, t);
    }));
  } : Qc;
var rl = Object.getOwnPropertySymbols ? function(e) {
  for (var t = []; e;) wc(t, tl(e)), e = Ec(e);
  return t;
} : Qc;

function nl(e, t, r) {
  var n = t(e);
  return Sa(e) ? n : wc(n, r(e));
}

function ol(e) {
  return nl(e, Gu, tl);
}
var il = Ya(la, "DataView"),
  sl = Ya(la, "Promise"),
  al = Ya(la, "Set"),
  ul = qa(il),
  cl = qa(lc),
  ll = qa(sl),
  fl = qa(al),
  hl = qa(Qa),
  dl = va;
(il && "[object DataView]" != dl(new il(new ArrayBuffer(1))) || lc && "[object Map]" != dl(new lc()) || sl && "[object Promise]" != dl(sl.resolve()) || al && "[object Set]" != dl(new al()) || Qa && "[object WeakMap]" != dl(new Qa())) && (dl = function dl(e) {
  var t = va(e),
    r = "[object Object]" == t ? e.constructor : void 0,
    n = r ? qa(r) : "";
  if (n) switch (n) {
    case ul:
      return "[object DataView]";
    case cl:
      return "[object Map]";
    case ll:
      return "[object Promise]";
    case fl:
      return "[object Set]";
    case hl:
      return "[object WeakMap]";
  }
  return t;
});
var pl = dl;
var gl = la.Uint8Array;

function ml(e, t) {
  var r,
    n,
    o = t ? (r = e.buffer, n = new r.constructor(r.byteLength), new gl(n).set(new gl(r)), n) : e.buffer;
  return new e.constructor(o, e.byteOffset, e.length);
}

function _l(e) {
  var t = -1,
    r = null == e ? 0 : e.length;
  for (this.__data__ = new hc(); ++t < r;) this.add(e[t]);
}

function vl(e, t) {
  for (var r = -1, n = null == e ? 0 : e.length; ++r < n;)
    if (t(e[r], r, e)) return !0;
  return !1;
}

function yl(e, t) {
  return e.has(t);
}
_l.prototype.add = _l.prototype.push = function(e) {
  return this.__data__.set(e, "__lodash_hash_undefined__"), this;
}, _l.prototype.has = function(e) {
  return this.__data__.has(e);
};

function bl(e, t, r, n, o, i) {
  var s = 1 & r,
    a = e.length,
    u = t.length;
  if (a != u && !(s && u > a)) return !1;
  var c = i.get(e),
    l = i.get(t);
  if (c && l) return c == t && l == e;
  var f = -1,
    h = !0,
    d = 2 & r ? new _l() : void 0;
  for (i.set(e, t), i.set(t, e); ++f < a;) {
    var p = e[f],
      g = t[f];
    if (n) var m = s ? n(g, p, f, t, e, i) : n(p, g, f, e, t, i);
    if (void 0 !== m) {
      if (m) continue;
      h = !1;
      break;
    }
    if (d) {
      if (!vl(t, function(e, t) {
          if (!yl(d, t) && (p === e || o(p, e, r, n, i))) return d.push(t);
        })) {
        h = !1;
        break;
      }
    } else if (p !== g && !o(p, g, r, n, i)) {
      h = !1;
      break;
    }
  }
  return i.delete(e), i.delete(t), h;
}

function wl(e) {
  var t = -1,
    r = Array(e.size);
  return e.forEach(function(e, n) {
    r[++t] = [n, e];
  }), r;
}

function Sl(e) {
  var t = -1,
    r = Array(e.size);
  return e.forEach(function(e) {
    r[++t] = e;
  }), r;
}
var kl = fa ? fa.prototype : void 0,
  xl = kl ? kl.valueOf : void 0;
var El = Object.prototype.hasOwnProperty;
var Il = "[object Object]",
  Al = Object.prototype.hasOwnProperty;

function Tl(e, t, r, n, o, i) {
  var s = Sa(e),
    a = Sa(t),
    u = s ? "[object Array]" : pl(e),
    c = a ? "[object Array]" : pl(t),
    l = (u = "[object Arguments]" == u ? Il : u) == Il,
    f = (c = "[object Arguments]" == c ? Il : c) == Il,
    h = u == c;
  if (h && Bu(e)) {
    if (!Bu(t)) return !1;
    s = !0, l = !1;
  }
  if (h && !l) return i || (i = new Vc()), s || qu(e) ? bl(e, t, r, n, o, i) : function(e, t, r, n, o, i, s) {
    switch (r) {
      case "[object DataView]":
        if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return !1;
        e = e.buffer, t = t.buffer;
      case "[object ArrayBuffer]":
        return !(e.byteLength != t.byteLength || !i(new gl(e), new gl(t)));
      case "[object Boolean]":
      case "[object Date]":
      case "[object Number]":
        return mu(+e, +t);
      case "[object Error]":
        return e.name == t.name && e.message == t.message;
      case "[object RegExp]":
      case "[object String]":
        return e == t + "";
      case "[object Map]":
        var a = wl;
      case "[object Set]":
        var u = 1 & n;
        if (a || (a = Sl), e.size != t.size && !u) return !1;
        var c = s.get(e);
        if (c) return c == t;
        n |= 2, s.set(e, t);
        var l = bl(a(e), a(t), n, o, i, s);
        return s.delete(e), l;
      case "[object Symbol]":
        if (xl) return xl.call(e) == xl.call(t);
    }
    return !1;
  }(e, t, u, r, n, o, i);
  if (!(1 & r)) {
    var d = l && Al.call(e, "__wrapped__"),
      p = f && Al.call(t, "__wrapped__");
    if (d || p) {
      var g = d ? e.value() : e,
        m = p ? t.value() : t;
      return i || (i = new Vc()), o(g, m, r, n, i);
    }
  }
  return !!h && (i || (i = new Vc()), function(e, t, r, n, o, i) {
    var s = 1 & r,
      a = ol(e),
      u = a.length;
    if (u != ol(t).length && !s) return !1;
    for (var c = u; c--;) {
      var l = a[c];
      if (!(s ? l in t : El.call(t, l))) return !1;
    }
    var f = i.get(e),
      h = i.get(t);
    if (f && h) return f == t && h == e;
    var d = !0;
    i.set(e, t), i.set(t, e);
    for (var p = s; ++c < u;) {
      var g = e[l = a[c]],
        m = t[l];
      if (n) var _ = s ? n(m, g, l, t, e, i) : n(g, m, l, e, t, i);
      if (!(void 0 === _ ? g === m || o(g, m, r, n, i) : _)) {
        d = !1;
        break;
      }
      p || (p = "constructor" == l);
    }
    if (d && !p) {
      var v = e.constructor,
        y = t.constructor;
      v == y || !("constructor" in e) || !("constructor" in t) || "function" == typeof v && v instanceof v && "function" == typeof y && y instanceof y || (d = !1);
    }
    return i.delete(e), i.delete(t), d;
  }(e, t, r, n, o, i));
}

function Ol(e, t, r, n, o) {
  return e === t || (null == e || null == t || !ya(e) && !ya(t) ? e != e && t != t : Tl(e, t, r, n, Ol, o));
}

function Cl(e, t, r, n) {
  var o = r.length,
    i = o,
    s = !n;
  if (null == e) return !i;
  for (e = Object(e); o--;) {
    var a = r[o];
    if (s && a[2] ? a[1] !== e[a[0]] : !(a[0] in e)) return !1;
  }
  for (; ++o < i;) {
    var u = (a = r[o])[0],
      c = e[u],
      l = a[1];
    if (s && a[2]) {
      if (void 0 === c && !(u in e)) return !1;
    } else {
      var f = new Vc();
      if (n) var h = n(c, l, u, e, t, f);
      if (!(void 0 === h ? Ol(l, c, 3, n, f) : h)) return !1;
    }
  }
  return !0;
}

function Pl(e) {
  return e == e && !Oa(e);
}

function Rl(e) {
  for (var t = Gu(e), r = t.length; r--;) {
    var n = t[r],
      o = e[n];
    t[r] = [n, o, Pl(o)];
  }
  return t;
}

function jl(e, t) {
  return function(r) {
    return null != r && r[e] === t && (void 0 !== t || e in Object(r));
  };
}

function Ll(e, t) {
  return null != e && t in Object(e);
}

function Bl(e, t) {
  return null != e && function(e, t, r) {
    for (var n = -1, o = (t = vc(t, e)).length, i = !1; ++n < o;) {
      var s = yc(t[n]);
      if (!(i = null != e && r(e, s))) break;
      e = e[s];
    }
    return i || ++n != o ? i : !!(o = null == e ? 0 : e.length) && wu(o) && pu(s, o) && (Sa(e) || Pu(e));
  }(e, t, Ll);
}

function Ul(e, t) {
  return rc(e) && Pl(t) ? jl(yc(e), t) : function(r) {
    var n = function(e, t, r) {
      var n = null == e ? void 0 : bc(e, t);
      return void 0 === n ? r : n;
    }(r, e);
    return void 0 === n && n === t ? Bl(r, e) : Ol(t, n, 3);
  };
}

function zl(e) {
  return rc(e) ? (t = yc(e), function(e) {
    return null == e ? void 0 : e[t];
  }) : function(e) {
    return function(t) {
      return bc(t, e);
    };
  }(e);
  var t;
}

function $l(e) {
  return "function" == typeof e ? e : null == e ? za : "object" == _typeof2(e) ? Sa(e) ? Ul(e[0], e[1]) : 1 == (r = Rl(t = e)).length && r[0][2] ? jl(r[0][0], r[0][1]) : function(e) {
    return e === t || Cl(e, t, r);
  } : zl(e);
  var t, r;
}
var Dl,
  Fl = function Fl(e, t, r) {
    for (var n = -1, o = Object(e), i = r(e), s = i.length; s--;) {
      var a = i[Dl ? s : ++n];
      if (!1 === t(o[a], a, o)) break;
    }
    return e;
  };
var Nl = function(e, t) {
  return function(r, n) {
    if (null == r) return r;
    if (!Su(r)) return e(r, n);
    for (var o = r.length, i = t ? o : -1, s = Object(r);
      (t ? i-- : ++i < o) && !1 !== n(s[i], i, s););
    return r;
  };
}(function(e, t) {
  return e && Fl(e, t, Gu);
});

function Ml(e, t, r) {
  (void 0 !== r && !mu(e[t], r) || void 0 === r && !(t in e)) && gu(e, t, r);
}

function ql(e, t) {
  if (("constructor" !== t || "function" != typeof e[t]) && "__proto__" != t) return e[t];
}

function Wl(e) {
  return function(e, t, r, n) {
    var o = !r;
    r || (r = {});
    for (var i = -1, s = t.length; ++i < s;) {
      var a = t[i],
        u = n ? n(r[a], e[a], a, r, e) : void 0;
      void 0 === u && (u = e[a]), o ? gu(r, a, u) : vu(r, a, u);
    }
    return r;
  }(e, Xu(e));
}

function Hl(e, t, r, n, o, i, s) {
  var a = ql(e, r),
    u = ql(t, r),
    c = s.get(u);
  if (c) Ml(e, r, c);
  else {
    var l,
      f = i ? i(a, u, r + "", e, t, s) : void 0,
      h = void 0 === f;
    if (h) {
      var d = Sa(u),
        p = !d && Bu(u),
        g = !d && !p && qu(u);
      f = u, d || p || g ? Sa(a) ? f = a : ya(l = a) && Su(l) ? f = function(e, t) {
        var r = -1,
          n = e.length;
        for (t || (t = Array(n)); ++r < n;) t[r] = e[r];
        return t;
      }(a) : p ? (h = !1, f = function(e, t) {
        if (t) return e.slice();
        var r = e.length,
          n = Gc ? Gc(r) : new e.constructor(r);
        return e.copy(n), n;
      }(u, !0)) : g ? (h = !1, f = ml(u, !0)) : f = [] : function(e) {
        if (!ya(e) || "[object Object]" != va(e)) return !1;
        var t = Ec(e);
        if (null === t) return !0;
        var r = Oc.call(t, "constructor") && t.constructor;
        return "function" == typeof r && r instanceof r && Tc.call(r) == Cc;
      }(u) || Pu(u) ? (f = a, Pu(a) ? f = Wl(a) : Oa(a) && !$a(a) || (f = function(e) {
        return "function" != typeof e.constructor || Eu(e) ? {} : eu(Ec(e));
      }(u))) : h = !1;
    }
    h && (s.set(u, f), o(f, u, n, i, s), s.delete(u)), Ml(e, r, f);
  }
}

function Vl(e, t, r, n, o) {
  e !== t && Fl(t, function(i, s) {
    if (o || (o = new Vc()), Oa(i)) Hl(e, t, s, r, Vl, n, o);
    else {
      var a = n ? n(ql(e, s), i, s + "", e, t, o) : void 0;
      void 0 === a && (a = i), Ml(e, s, a);
    }
  }, Xu);
}

function Kl(e, t, r) {
  for (var n = -1, o = null == e ? 0 : e.length; ++n < o;)
    if (r(t, e[n])) return !0;
  return !1;
}
var Zl,
  Jl = (Zl = Gu, function(e) {
    var t,
      r,
      n,
      o = pl(e);
    return "[object Map]" == o ? wl(e) : "[object Set]" == o ? (t = e, r = -1, n = Array(t.size), t.forEach(function(e) {
      n[++r] = [e, e];
    }), n) : function(e, t) {
      return wa(t, function(t) {
        return [t, e[t]];
      });
    }(e, Zl(e));
  });

function Gl(e, t) {
  for (var r = -1, n = null == e ? 0 : e.length; ++r < n;)
    if (!t(e[r], r, e)) return !1;
  return !0;
}

function Yl(e, t) {
  var r = !0;
  return Nl(e, function(e, n, o) {
    return r = !!t(e, n, o);
  }), r;
}

function Ql(e, t, r) {
  var n = Sa(e) ? Gl : Yl;
  return r && ku(e, t, r) && (t = void 0), n(e, $l(t));
}

function Xl(e, t) {
  var r = [];
  return Nl(e, function(e, n, o) {
    t(e, n, o) && r.push(e);
  }), r;
}
var ef = Math.max,
  tf = Math.min;

function rf(e, t) {
  var r = -1,
    n = Su(e) ? Array(e.length) : [];
  return Nl(e, function(e, o, i) {
    n[++r] = t(e, o, i);
  }), n;
}

function nf(e, t) {
  return (Sa(e) ? wa : rf)(e, $l(t));
}

function of(e, t) {
  return e > t;
}
var sf = Math.max,
  af = Math.min;

function uf(e) {
  return "string" == typeof e || !Sa(e) && ya(e) && "[object String]" == va(e);
}

function cf(e) {
  return null == e ? [] : function(e, t) {
    return wa(t, function(t) {
      return e[t];
    });
  }(e, Gu(e));
}
var lf = Math.max;

function ff(e, t, r, n) {
  e = Su(e) ? e : cf(e), r = r && !n ? Ua(r) : 0;
  var o = e.length;
  return r < 0 && (r = lf(o + r, 0)), uf(e) ? r <= o && e.indexOf(t, r) > -1 : !!o && fu(e, t, r) > -1;
}
var hf = Object.prototype.hasOwnProperty;

function df(e) {
  return "number" == typeof e && e == Ua(e);
}

function pf(e) {
  return "number" == typeof e || ya(e) && "[object Number]" == va(e);
}

function gf(e) {
  return pf(e) && e != +e;
}

function mf(e) {
  return null == e;
}

function _f(e) {
  return df(e) && e >= -9007199254740991 && e <= 9007199254740991;
}
var vf,
  yf = (vf = function vf(e, t, r) {
    Vl(e, t, r);
  }, bu(function(e, t) {
    var r = -1,
      n = t.length,
      o = n > 1 ? t[n - 1] : void 0,
      i = n > 2 ? t[2] : void 0;
    for (o = vf.length > 3 && "function" == typeof o ? (n--, o) : void 0, i && ku(t[0], t[1], i) && (o = n < 3 ? void 0 : o, n = 1), e = Object(e); ++r < n;) {
      var s = t[r];
      s && vf(e, s, r, o);
    }
    return e;
  }));

function bf(e, t, r, n) {
  if (!Oa(e)) return e;
  for (var o = -1, i = (t = vc(t, e)).length, s = i - 1, a = e; null != a && ++o < i;) {
    var u = yc(t[o]),
      c = r;
    if ("__proto__" === u || "constructor" === u || "prototype" === u) return e;
    if (o != s) {
      var l = a[u];
      void 0 === (c = n ? n(l, u, a) : void 0) && (c = Oa(l) ? l : pu(t[o + 1]) ? [] : {});
    }
    vu(a, u, c), a = a[u];
  }
  return e;
}

function wf(e, t) {
  if (null == e) return {};
  var r = wa(function(e) {
    return nl(e, Xu, rl);
  }(e), function(e) {
    return [e];
  });
  return t = $l(t),
    function(e, t, r) {
      for (var n = -1, o = t.length, i = {}; ++n < o;) {
        var s = t[n],
          a = bc(e, s);
        r(a, s) && bf(i, vc(s, e), a);
      }
      return i;
    }(e, r, function(e, r) {
      return t(e, r[0]);
    });
}

function Sf(e, t) {
  if (e !== t) {
    var r = void 0 !== e,
      n = null === e,
      o = e == e,
      i = ba(e),
      s = void 0 !== t,
      a = null === t,
      u = t == t,
      c = ba(t);
    if (!a && !c && !i && e > t || i && s && u && !a && !c || n && s && u || !r && u || !o) return 1;
    if (!n && !i && !c && e < t || c && r && o && !n && !i || a && r && o || !s && o || !u) return -1;
  }
  return 0;
}

function kf(e, t, r) {
  t = t.length ? wa(t, function(e) {
    return Sa(e) ? function(t) {
      return bc(t, 1 === e.length ? e[0] : e);
    } : e;
  }) : [za];
  var n = -1;
  return t = wa(t, zu($l)),
    function(e, t) {
      var r = e.length;
      for (e.sort(t); r--;) e[r] = e[r].value;
      return e;
    }(rf(e, function(e, r, o) {
      return {
        criteria: wa(t, function(t) {
          return t(e);
        }),
        index: ++n,
        value: e
      };
    }), function(e, t) {
      return function(e, t, r) {
        for (var n = -1, o = e.criteria, i = t.criteria, s = o.length, a = r.length; ++n < s;) {
          var u = Sf(o[n], i[n]);
          if (u) return n >= a ? u : u * ("desc" == r[n] ? -1 : 1);
        }
        return e.index - t.index;
      }(e, t, r);
    });
}
var xf = /^\s+/,
  Ef = la.parseInt;

function If(e, t, r) {
  return r || null == t ? t = 0 : t && (t = +t), Ef(_c(e).replace(xf, ""), t || 0);
}

function Af(e, t) {
  var r;
  return Nl(e, function(e, n, o) {
    return !(r = t(e, n, o));
  }), !!r;
}
var Tf = Math.floor,
  Of = Math.min;

function Cf(e, t, r) {
  var n = 0,
    o = null == e ? n : e.length;
  if ("number" == typeof t && t == t && o <= 2147483647) {
    for (; n < o;) {
      var i = n + o >>> 1,
        s = e[i];
      null !== s && !ba(s) && (r ? s <= t : s < t) ? n = i + 1 : o = i;
    }
    return o;
  }
  return function(e, t, r, n) {
    var o = 0,
      i = null == e ? 0 : e.length;
    if (0 === i) return 0;
    for (var s = (t = r(t)) != t, a = null === t, u = ba(t), c = void 0 === t; o < i;) {
      var l = Tf((o + i) / 2),
        f = r(e[l]),
        h = void 0 !== f,
        d = null === f,
        p = f == f,
        g = ba(f);
      if (s) var m = n || p;
      else m = c ? p && (n || h) : a ? p && h && (n || !d) : u ? p && h && !d && (n || !g) : !d && !g && (n ? f <= t : f < t);
      m ? o = l + 1 : i = l;
    }
    return Of(i, 4294967294);
  }(e, t, za, r);
}

function Pf(e, t) {
  return e && e.length ? function(e, t) {
    for (var r, n = -1, o = e.length; ++n < o;) {
      var i = t(e[n]);
      void 0 !== i && (r = void 0 === r ? i : r + i);
    }
    return r;
  }(e, $l(t)) : 0;
}
var Rf = Math.min;

function jf(e) {
  return e ? (t = Ua(e), r = -9007199254740991, n = 9007199254740991, t == t && (void 0 !== n && (t = t <= n ? t : n), void 0 !== r && (t = t >= r ? t : r)), t) : 0 === e ? e : 0;
  var t, r, n;
}
var Lf = al && 1 / Sl(new al([, -0]))[1] == 1 / 0 ? function(e) {
  return new al(e);
} : function() {};
var Bf = Object.defineProperty,
  Uf = function Uf(e, t) {
    return Bf(e, "name", {
      value: t,
      configurable: !0
    });
  },
  zf = {},
  $f = {},
  Df = Symbol.for("taichunmin.buffer"),
  Ff = Symbol.for("nodejs.util.inspect.custom"),
  Nf = new DataView(new ArrayBuffer(4)),
  Mf = 18 === new Uint8Array(new Uint16Array([4660]).buffer)[0],
  qf = [0, 127, 32767, 8388607, 2147483647, 549755813887, 0x7fffffffffff],
  Wf = [0, 256, 65536, 16777216, 4294967296, 1099511627776, 281474976710656],
  Hf = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
  Vf = new Map();
Eh(Vf, "-_", 62), Eh(Vf, "".concat(Hf, "+/"));
var Kf = new Map();
Eh(Kf, "+/", 62), Eh(Kf, "".concat(Hf, "-_"));
var Zf = new Map();
Eh(Zf, "ABCDEF", 10), Eh(Zf, "0123456789abcdef");
var Jf = {
    "ucs-2": "fromUcs2String",
    "utf-16le": "fromUcs2String",
    "utf-8": "fromUtf8String",
    ascii: "fromLatin1String",
    base64: "fromBase64String",
    base64url: "fromBase64urlString",
    binary: "fromLatin1String",
    hex: "fromHexString",
    latin1: "fromLatin1String",
    ucs2: "fromUcs2String",
    utf16le: "fromUcs2String",
    utf8: "fromUtf8String"
  },
  Gf = {
    "ucs-2": "toUcs2String",
    "utf-16le": "toUcs2String",
    "utf-8": "toUtf8String",
    ascii: "toLatin1String",
    base64: "toBase64String",
    base64url: "toBase64urlString",
    binary: "toLatin1String",
    hex: "toHexString",
    latin1: "toLatin1String",
    ucs2: "toUcs2String",
    utf16le: "toUcs2String",
    utf8: "toUtf8String"
  },
  Yf = new Map([
    ["x", eh],
    ["c", rh],
    ["b", oh],
    ["B", oh],
    ["?", sh],
    ["h", uh],
    ["H", uh],
    ["i", lh],
    ["I", lh],
    ["l", lh],
    ["L", lh],
    ["q", hh],
    ["Q", hh],
    ["e", ph],
    ["f", mh],
    ["d", vh],
    ["s", bh],
    ["p", Sh]
  ]),
  Qf = new Map([
    ["x", th],
    ["c", nh],
    ["b", ih],
    ["B", ih],
    ["?", ah],
    ["h", ch],
    ["H", ch],
    ["i", fh],
    ["I", fh],
    ["l", fh],
    ["L", fh],
    ["q", dh],
    ["Q", dh],
    ["e", gh],
    ["f", _h],
    ["d", yh],
    ["s", wh],
    ["p", kh]
  ]),
  Xf = (_r36 = /*#__PURE__*/ function(_Uint8Array, _ref21) {
    _inherits2(r, _Uint8Array);
    var _super3 = _createSuper2(r);

    function r() {
      var _this4;
      _classCallCheck2(this, r);
      var n, s, a, u;
      for (var _len18 = arguments.length, _r37 = new Array(_len18), _key18 = 0; _key18 < _len18; _key18++) {
        _r37[_key18] = arguments[_key18];
      }
      _this4 = _super3.call.apply(_super3, [this].concat(_r37)),
        function(e, t, _r38) {
          if (t.has(e)) throw TypeError("Cannot add the same private member more than once");
          t instanceof WeakSet ? t.add(e) : t.set(e, _r38);
        }(_assertThisInitialized2(_this4), e, void 0), o(_assertThisInitialized2(_this4), t, "Buffer"), n = _assertThisInitialized2(_this4), s = e, a = new DataView(_this4.buffer, _this4.byteOffset, _this4.byteLength), i(n, s, "write to private field"), u ? u.call(n, a) : s.set(n, a);
      return _this4;
    }
    _createClass2(r, [{
      key: _ref21,
      value: function value() {
        return !0;
      }
    }, {
      key: "compare",
      value: function compare(e) {
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : e.length;
        var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0;
        var i = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : this.length;
        if (!_r36.isBuffer(e)) {
          if (!ArrayBuffer.isView(e)) throw new TypeError("Invalid type");
          e = _r36.fromView(e);
        }
        var s = this.subarray(o, i);
        e = e.subarray(t, n);
        var a = Math.min(s.length, e.length);
        for (var _r113 = 0; _r113 < a; _r113++) {
          var _t41 = s[_r113] - e[_r113];
          if (0 !== _t41) return Math.sign(_t41);
        }
        return Math.sign(s.length - e.length);
      }
    }, {
      key: "copy",
      value: function copy(e) {
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
        var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : this.length;
        var i = (_r36.isBuffer(e) ? e : _r36.fromView(e)).subarray(t),
          s = this.subarray(n, o);
        return s.length > i.length && (s = s.subarray(0, i.length)), i.set(s), s.length;
      }
    }, {
      key: "equals",
      value: function equals(e) {
        if (!_r36.isBuffer(e)) {
          if (!ArrayBuffer.isView(e)) return !1;
          e = _r36.fromView(e);
        }
        if (this.length !== e.length) return !1;
        for (var _t42 = 0; _t42 < this.length; _t42++)
          if (this[_t42] !== e[_t42]) return !1;
        return !0;
      }
    }, {
      key: "fill",
      value: function fill(e) {
        var _ref22, _ref23;
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : this.length;
        var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "utf8";
        if (_r36.isEncoding(t) && (_ref22 = [0, t], t = _ref22[0], o = _ref22[1], _ref22), _r36.isEncoding(n) && (_ref23 = [this.length, n], n = _ref23[0], o = _ref23[1], _ref23), !_f(t) || !_f(n)) throw new RangeError("Invalid type of offset or end");
        if (uf(e)) {
          var _t43 = _r36.fromString(e, o);
          if (0 === _t43.length && e.length > 0) throw new ReferenceError("Failed to encode string");
          e = _t43;
        } else Ih(e, Uint8Array) && (e = _r36.fromView(e));
        if (_r36.isBuffer(e) && e.length < 2 && (e = e.length > 0 ? e[0] : 0), pf(e)) {
          e = 255 & jf(e);
          for (var _r114 = t; _r114 < n; _r114++) this[_r114] = e;
          return this;
        }
        var i = 0;
        for (var _r115 = t; _r115 < n; _r115++) this[_r115] = e[i++], i >= e.length && (i = 0);
        return this;
      }
    }, {
      key: "includes",
      value: function includes(e) {
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        var _r52 = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "utf8";
        return -1 !== this.indexOf(e, t, _r52);
      }
    }, {
      key: "indexOf",
      value: function indexOf(e) {
        var _ref24;
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "utf8";
        if (_r36.isEncoding(t) && (_ref24 = [0, t], t = _ref24[0], n = _ref24[1], _ref24), (t = gf(t = La(t)) ? 0 : jf(t)) < 0 && (t = this.length + t), uf(e) ? e = _r36.fromString(e, n) : Ih(e, Uint8Array) && (e = _r36.fromView(e)), _r36.isBuffer(e)) {
          if (0 === e.length) return -1;
          1 === e.length && (e = e[0]);
        }
        if (pf(e)) {
          e = 255 & jf(e);
          for (var _r116 = t; _r116 < this.length; _r116++)
            if (this[_r116] === e) return _r116;
          return -1;
        }
        var o = Ph(this.subarray(t), e);
        return -1 === o ? -1 : o + t;
      }
    }, {
      key: "lastIndexOf",
      value: function lastIndexOf(e) {
        var _ref25;
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : this.length - 1;
        var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "utf8";
        if (_r36.isEncoding(t) && (_ref25 = [this.length - 1, t], t = _ref25[0], n = _ref25[1], _ref25), (t = gf(t = La(t)) ? this.length - 1 : jf(t)) < 0 && (t = this.length + t), uf(e) ? e = _r36.fromString(e, n) : Ih(e, Uint8Array) && (e = _r36.fromView(e)), _r36.isBuffer(e)) {
          if (0 === e.length) return -1;
          1 === e.length && (e = e[0]);
        }
        if (pf(e)) {
          e = 255 & jf(e);
          for (var _r117 = Math.min(t, this.length - 1); _r117 >= 0; _r117--)
            if (this[_r117] === e) return _r117;
          return -1;
        }
        var o = this.subarray(0, t + e.length).toReversed(),
          i = Ph(o, e.toReversed());
        return -1 === i ? -1 : o.length - e.length - i;
      }
    }, {
      key: "readBigInt64BE",
      value: function readBigInt64BE() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        return s(this, e).getBigInt64(t);
      }
    }, {
      key: "readBigInt64LE",
      value: function readBigInt64LE() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        return s(this, e).getBigInt64(t, !0);
      }
    }, {
      key: "readBigUInt64BE",
      value: function readBigUInt64BE() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        return s(this, e).getBigUint64(t);
      }
    }, {
      key: "readBigUint64BE",
      get: function get() {
        return this.readBigUInt64BE;
      }
    }, {
      key: "readBigUInt64LE",
      value: function readBigUInt64LE() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        return s(this, e).getBigUint64(t, !0);
      }
    }, {
      key: "readBigUint64LE",
      get: function get() {
        return this.readBigUInt64LE;
      }
    }, {
      key: "readDoubleBE",
      value: function readDoubleBE() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        return s(this, e).getFloat64(t);
      }
    }, {
      key: "readDoubleLE",
      value: function readDoubleLE() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        return s(this, e).getFloat64(t, !0);
      }
    }, {
      key: "readFloatBE",
      value: function readFloatBE() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        return s(this, e).getFloat32(t);
      }
    }, {
      key: "readFloatLE",
      value: function readFloatLE() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        return s(this, e).getFloat32(t, !0);
      }
    }, {
      key: "readInt8",
      value: function readInt8() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        return s(this, e).getInt8(t);
      }
    }, {
      key: "readInt16BE",
      value: function readInt16BE() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        return s(this, e).getInt16(t);
      }
    }, {
      key: "readInt16LE",
      value: function readInt16LE() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        return s(this, e).getInt16(t, !0);
      }
    }, {
      key: "readInt32BE",
      value: function readInt32BE() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        return s(this, e).getInt32(t);
      }
    }, {
      key: "readInt32LE",
      value: function readInt32LE() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        return s(this, e).getInt32(t, !0);
      }
    }, {
      key: "readIntBE",
      value: function readIntBE() {
        var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 6;
        var _r55 = this.readUIntBE(e, t);
        return _r55 > qf[t] ? _r55 - Wf[t] : _r55;
      }
    }, {
      key: "readIntLE",
      value: function readIntLE() {
        var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 6;
        var _r56 = this.readUIntLE(e, t);
        return _r56 > qf[t] ? _r56 - Wf[t] : _r56;
      }
    }, {
      key: "readUInt8",
      value: function readUInt8() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        return s(this, e).getUint8(t);
      }
    }, {
      key: "readUint8",
      get: function get() {
        return this.readUInt8;
      }
    }, {
      key: "readUInt16BE",
      value: function readUInt16BE() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        return s(this, e).getUint16(t);
      }
    }, {
      key: "readUint16BE",
      get: function get() {
        return this.readUInt16BE;
      }
    }, {
      key: "readUInt16LE",
      value: function readUInt16LE() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        return s(this, e).getUint16(t, !0);
      }
    }, {
      key: "readUint16LE",
      get: function get() {
        return this.readUInt16LE;
      }
    }, {
      key: "readUInt32BE",
      value: function readUInt32BE() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        return s(this, e).getUint32(t);
      }
    }, {
      key: "readUint32BE",
      get: function get() {
        return this.readUInt32BE;
      }
    }, {
      key: "readUInt32LE",
      value: function readUInt32LE() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        return s(this, e).getUint32(t, !0);
      }
    }, {
      key: "readUint32LE",
      get: function get() {
        return this.readUInt32LE;
      }
    }, {
      key: "readUIntBE",
      value: function readUIntBE() {
        var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 6;
        if (e + t > this.length) throw new RangeError("Invalid offset: ".concat(e));
        switch (t) {
          case 1:
            return this[e];
          case 2:
            return this.readUInt16BE(e);
          case 3:
            return 256 * this.readUInt16BE(e) + this[e + 2];
          case 4:
            return this.readUInt32BE(e);
          case 5:
            return 256 * this.readUInt32BE(e) + this[e + 4];
          case 6:
            return 65536 * this.readUInt32BE(e) + this.readUInt16BE(e + 4);
          default:
            throw new Error("Invalid byteLength: ".concat(t));
        }
      }
    }, {
      key: "readUintBE",
      get: function get() {
        return this.readUIntBE;
      }
    }, {
      key: "readUIntLE",
      value: function readUIntLE() {
        var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 6;
        if (e + t > this.length) throw new RangeError("Invalid offset: ".concat(e));
        switch (t) {
          case 1:
            return this[e];
          case 2:
            return this.readUInt16LE(e);
          case 3:
            return this[e] + 256 * this.readUInt16LE(e + 1);
          case 4:
            return this.readUInt32LE(e);
          case 5:
            return this[e] + 256 * this.readUInt32LE(e + 1);
          case 6:
            return this.readUInt16LE(e) + 65536 * this.readUInt32LE(e + 2);
          default:
            throw new Error("Invalid byteLength: ".concat(t));
        }
      }
    }, {
      key: "readUintLE",
      get: function get() {
        return this.readUIntLE;
      }
    }, {
      key: "readFloat16BE",
      value: function readFloat16BE() {
        var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        var t = Ch(this.readUInt16BE(e));
        return Nf.setUint32(0, t), Nf.getFloat32(0);
      }
    }, {
      key: "readFloat16LE",
      value: function readFloat16LE() {
        var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        var t = Ch(this.readUInt16LE(e));
        return Nf.setUint32(0, t), Nf.getFloat32(0);
      }
    }, {
      key: "readBitMSB",
      value: function readBitMSB(e) {
        var t = [e >>> 3, 7 & e ^ 7];
        return this[t[0]] >>> t[1] & 1;
      }
    }, {
      key: "readBitLSB",
      value: function readBitLSB(e) {
        var t = [this.length - (e >>> 3) - 1, 7 & e];
        return this[t[0]] >>> t[1] & 1;
      }
    }, {
      key: "swap16",
      value: function swap16() {
        if ((1 & this.length) > 0) throw new RangeError("Buffer size must be a multiple of 16-bits");
        for (var _e38 = 0; _e38 < this.length; _e38 += 2) this.writeUInt16LE(this.readUInt16BE(_e38), _e38);
        return this;
      }
    }, {
      key: "swap32",
      value: function swap32() {
        if ((3 & this.length) > 0) throw new RangeError("Buffer size must be a multiple of 32-bits");
        for (var _e39 = 0; _e39 < this.length; _e39 += 4) this.writeUInt32LE(this.readUInt32BE(_e39), _e39);
        return this;
      }
    }, {
      key: "swap64",
      value: function swap64() {
        if ((7 & this.length) > 0) throw new RangeError("Buffer size must be a multiple of 64-bits");
        for (var _e40 = 0; _e40 < this.length; _e40 += 8) this.writeBigUInt64LE(this.readBigUInt64BE(_e40), _e40);
        return this;
      }
    }, {
      key: "toJSON",
      value: function toJSON() {
        return {
          type: "Buffer",
          data: _toConsumableArray2(this)
        };
      }
    }, {
      key: "toString",
      value: function toString() {
        var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "utf8";
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : this.length;
        return e = xh(e), _r36[Gf[e]](this.subarray(t, n));
      }
    }, {
      key: Ff,
      value: function value() {
        var _this$subarray$toStri;
        var e = (_this$subarray$toStri = this.subarray(0, 50).toString("hex").match(/.{2}/g)) !== null && _this$subarray$toStri !== void 0 ? _this$subarray$toStri : [],
          t = this.length > 50 ? " ... ".concat(this.length - 50, " more bytes") : "";
        return "<Buffer ".concat(e.join(" ")).concat(t, ">");
      }
    }, {
      key: "toReversed",
      value: function toReversed() {
        return this.slice().reverse();
      }
    }, {
      key: "write",
      value: function write(e) {
        var _ref26, _ref27;
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : this.length - t;
        var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "utf8";
        if (uf(t) ? (_ref26 = [0, this.length, t], t = _ref26[0], n = _ref26[1], o = _ref26[2], _ref26) : uf(n) && (_ref27 = [this.length - t, n], n = _ref27[0], o = _ref27[1], _ref27), !uf(e)) throw new TypeError("Invalid type of val");
        if (!_f(t)) throw new TypeError("Invalid type of offset");
        if (!_f(n)) throw new TypeError("Invalid type of length");
        var i = _r36.fromString(e, o);
        return n = Math.min(i.length, n, this.length - t), this.set(i.subarray(0, n), t), n;
      }
    }, {
      key: "writeBigInt64BE",
      value: function writeBigInt64BE(t) {
        var _r63 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        return s(this, e).setBigInt64(_r63, t), this;
      }
    }, {
      key: "writeBigInt64LE",
      value: function writeBigInt64LE(t) {
        var _r64 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        return s(this, e).setBigInt64(_r64, t, !0), this;
      }
    }, {
      key: "writeBigUInt64BE",
      value: function writeBigUInt64BE(t) {
        var _r65 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        return s(this, e).setBigUint64(_r65, t), this;
      }
    }, {
      key: "writeBigUint64BE",
      get: function get() {
        return this.writeBigUInt64BE;
      }
    }, {
      key: "writeBigUInt64LE",
      value: function writeBigUInt64LE(t) {
        var _r66 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        return s(this, e).setBigUint64(_r66, t, !0), this;
      }
    }, {
      key: "writeBigUint64LE",
      get: function get() {
        return this.writeBigUInt64LE;
      }
    }, {
      key: "writeDoubleBE",
      value: function writeDoubleBE(t) {
        var _r67 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        return s(this, e).setFloat64(_r67, t), this;
      }
    }, {
      key: "writeDoubleLE",
      value: function writeDoubleLE(t) {
        var _r68 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        return s(this, e).setFloat64(_r68, t, !0), this;
      }
    }, {
      key: "writeFloatBE",
      value: function writeFloatBE(t) {
        var _r69 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        return s(this, e).setFloat32(_r69, t), this;
      }
    }, {
      key: "writeFloatLE",
      value: function writeFloatLE(t) {
        var _r70 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        return s(this, e).setFloat32(_r70, t, !0), this;
      }
    }, {
      key: "writeFloat16BE",
      value: function writeFloat16BE(e) {
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        Nf.setFloat32(0, e);
        var _r71 = Nf.getUint32(0);
        return this.writeUInt16BE(Oh(_r71), t);
      }
    }, {
      key: "writeFloat16LE",
      value: function writeFloat16LE(e) {
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        Nf.setFloat32(0, e);
        var _r72 = Nf.getUint32(0);
        return this.writeUInt16LE(Oh(_r72), t);
      }
    }, {
      key: "writeInt8",
      value: function writeInt8(t) {
        var _r73 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        return s(this, e).setInt8(_r73, t), this;
      }
    }, {
      key: "writeInt16BE",
      value: function writeInt16BE(t) {
        var _r74 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        return s(this, e).setInt16(_r74, t), this;
      }
    }, {
      key: "writeInt16LE",
      value: function writeInt16LE(t) {
        var _r75 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        return s(this, e).setInt16(_r75, t, !0), this;
      }
    }, {
      key: "writeInt32BE",
      value: function writeInt32BE(t) {
        var _r76 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        return s(this, e).setInt32(_r76, t), this;
      }
    }, {
      key: "writeInt32LE",
      value: function writeInt32LE(t) {
        var _r77 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        return s(this, e).setInt32(_r77, t, !0), this;
      }
    }, {
      key: "writeIntBE",
      value: function writeIntBE(e) {
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        var _r78 = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 6;
        if (_r78 < 1 || _r78 > 6) throw new RangeError("Invalid byteLength: ".concat(_r78));
        return e < 0 && (e += Wf[_r78]), this.writeUIntBE(e, t, _r78), this;
      }
    }, {
      key: "writeIntLE",
      value: function writeIntLE(e) {
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        var _r79 = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 6;
        if (_r79 < 1 || _r79 > 6) throw new RangeError("Invalid byteLength: ".concat(_r79));
        return e < 0 && (e += Wf[_r79]), this.writeUIntLE(e, t, _r79), this;
      }
    }, {
      key: "writeUInt8",
      value: function writeUInt8(t) {
        var _r80 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        return s(this, e).setUint8(_r80, t), this;
      }
    }, {
      key: "writeUint8",
      get: function get() {
        return this.writeUInt8;
      }
    }, {
      key: "writeUInt16BE",
      value: function writeUInt16BE(t) {
        var _r81 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        return s(this, e).setUint16(_r81, t), this;
      }
    }, {
      key: "writeUint16BE",
      get: function get() {
        return this.writeUInt16BE;
      }
    }, {
      key: "writeUInt16LE",
      value: function writeUInt16LE(t) {
        var _r82 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        return s(this, e).setUint16(_r82, t, !0), this;
      }
    }, {
      key: "writeUint16LE",
      get: function get() {
        return this.writeUInt16LE;
      }
    }, {
      key: "writeUInt32BE",
      value: function writeUInt32BE(t) {
        var _r83 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        return s(this, e).setUint32(_r83, t), this;
      }
    }, {
      key: "writeUint32BE",
      get: function get() {
        return this.writeUInt32BE;
      }
    }, {
      key: "writeUInt32LE",
      value: function writeUInt32LE(t) {
        var _r84 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        return s(this, e).setUint32(_r84, t, !0), this;
      }
    }, {
      key: "writeUint32LE",
      get: function get() {
        return this.writeUInt32LE;
      }
    }, {
      key: "writeUIntBE",
      value: function writeUIntBE(e) {
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        var _r85 = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 6;
        if (t + _r85 > this.length) throw new RangeError("Invalid offset: ".concat(t));
        switch (_r85) {
          case 1:
            this[t] = e;
            break;
          case 2:
            this.writeUInt16BE(e, t);
            break;
          case 3:
            this.writeUInt16BE(e / 256, t), this[t + 2] = e;
            break;
          case 4:
            this.writeUInt32BE(e, t);
            break;
          case 5:
            this.writeUInt32BE(e / 256, t), this[t + 4] = e;
            break;
          case 6:
            this.writeUInt32BE(e / 65536, t), this.writeUInt16BE(e, t + 4);
            break;
          default:
            throw new RangeError("Invalid byteLength: ".concat(_r85));
        }
        return this;
      }
    }, {
      key: "writeUintBE",
      get: function get() {
        return this.writeUIntBE;
      }
    }, {
      key: "writeUIntLE",
      value: function writeUIntLE(e) {
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        var _r86 = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 6;
        if (t + _r86 > this.length) throw new RangeError("Invalid offset: ".concat(t));
        switch (_r86) {
          case 1:
            this[t] = e;
            break;
          case 2:
            this.writeUInt16LE(e, t);
            break;
          case 3:
            this[t] = e, this.writeUInt16LE(e / 256, t + 1);
            break;
          case 4:
            this.writeUInt32LE(e, t);
            break;
          case 5:
            this[t] = e, this.writeUInt32LE(e / 256, t + 1);
            break;
          case 6:
            this.writeUInt16LE(e, t), this.writeUInt32LE(e / 65536, t + 2);
            break;
          default:
            throw new RangeError("Invalid byteLength: ".concat(_r86));
        }
        return this;
      }
    }, {
      key: "writeUintLE",
      get: function get() {
        return this.writeUIntLE;
      }
    }, {
      key: "writeBitMSB",
      value: function writeBitMSB(e, t) {
        var _r87 = [t >>> 3, 7 & t ^ 7];
        return e ? this[_r87[0]] |= 1 << _r87[1] : this[_r87[0]] &= ~(1 << _r87[1]), this;
      }
    }, {
      key: "writeBitLSB",
      value: function writeBitLSB(e, t) {
        var _r88 = [this.length - (t >>> 3) - 1, 7 & t];
        return e ? this[_r88[0]] |= 1 << _r88[1] : this[_r88[0]] &= ~(1 << _r88[1]), this;
      }
    }, {
      key: "chunk",
      value: function chunk(e) {
        if (e < 1) throw new TypeError("invalid bytesPerChunk");
        var t = [];
        for (var _r118 = 0; _r118 < this.length; _r118 += e) t.push(this.subarray(_r118, _r118 + e));
        return t;
      }
    }, {
      key: "not",
      value: function not() {
        for (var _e41 = 0; _e41 < this.length; _e41++) this[_e41] = ~this[_e41];
        return this;
      }
    }, {
      key: "toNoted",
      value: function toNoted() {
        return this.slice().not();
      }
    }, {
      key: "or",
      value: function or(e) {
        if (_r36.isBuffer(e)) {
          var _t44 = Math.min(this.length, e.length);
          for (var _r119 = 0; _r119 < _t44; _r119++) this[_r119] |= e[_r119];
          return this;
        } {
          var _e42 = 0;
          var _iterator3 = _createForOfIteratorHelper2(this),
            _step3;
          try {
            for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
              var _t45 = _step3.value;
              _e42 |= _t45;
            }
          } catch (err) {
            err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
            _iterator3.e(err);
          } finally {
            _iterator3.f();
          }
          return _e42;
        }
      }
    }, {
      key: "toOred",
      value: function toOred(e) {
        return this.slice().or(e);
      }
    }, {
      key: "and",
      value: function and(e) {
        if (_r36.isBuffer(e)) {
          var _t46 = Math.min(this.length, e.length);
          for (var _r120 = 0; _r120 < _t46; _r120++) this[_r120] &= e[_r120];
          return this;
        } {
          var _e43 = 255;
          var _iterator4 = _createForOfIteratorHelper2(this),
            _step4;
          try {
            for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
              var _t47 = _step4.value;
              _e43 &= _t47;
            }
          } catch (err) {
            err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
            _iterator4.e(err);
          } finally {
            _iterator4.f();
          }
          return _e43;
        }
      }
    }, {
      key: "toAnded",
      value: function toAnded(e) {
        return this.slice().and(e);
      }
    }, {
      key: "xor",
      value: function xor(e) {
        if (_r36.isBuffer(e)) {
          var _t48 = Math.min(this.length, e.length);
          for (var _r121 = 0; _r121 < _t48; _r121++) this[_r121] ^= e[_r121];
          return this;
        } {
          var _e44 = 0;
          var _iterator5 = _createForOfIteratorHelper2(this),
            _step5;
          try {
            for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
              var _t49 = _step5.value;
              _e44 ^= _t49;
            }
          } catch (err) {
            err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
            _iterator5.e(err);
          } finally {
            _iterator5.f();
          }
          return _e44;
        }
      }
    }, {
      key: "toXored",
      value: function toXored(e) {
        return this.slice().xor(e);
      }
    }, {
      key: "pack",
      value: function pack(e) {
        var _r122;
        for (var _len19 = arguments.length, t = new Array(_len19 > 1 ? _len19 - 1 : 0), _key19 = 1; _key19 < _len19; _key19++) {
          t[_key19 - 1] = arguments[_key19];
        }
        return (_r122 = _r36).pack.apply(_r122, [this, e].concat(t)), this;
      }
    }, {
      key: "unpack",
      value: function unpack(e) {
        return _r36.unpack(this, e);
      }
    }, {
      key: "iterUnpack",
      value: /*#__PURE__*/ _regeneratorRuntime2().mark(function iterUnpack(e) {
        return _regeneratorRuntime2().wrap(function iterUnpack$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              return _context.delegateYield(_r36.iterUnpack(this, e), "t0", 1);
            case 1:
            case "end":
              return _context.stop();
          }
        }, iterUnpack, this);
      })
    }, {
      key: "toSorted",
      value: function toSorted(e) {
        return this.slice().sort(e);
      }
    }, {
      key: "with",
      value: function _with(e, t) {
        var _r93 = this.slice();
        return _r93[e] = t, _r93;
      }
    }, {
      key: "getBigInt64",
      value: function getBigInt64(t, _r94) {
        return s(this, e).getBigInt64(t, _r94);
      }
    }, {
      key: "getBigUint64",
      value: function getBigUint64(t, _r95) {
        return s(this, e).getBigUint64(t, _r95);
      }
    }, {
      key: "getFloat16",
      value: function getFloat16(e) {
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
        return t ? this.readFloat16LE(e) : this.readFloat16BE(e);
      }
    }, {
      key: "getFloat32",
      value: function getFloat32(t, _r96) {
        return s(this, e).getFloat32(t, _r96);
      }
    }, {
      key: "getFloat64",
      value: function getFloat64(t, _r97) {
        return s(this, e).getFloat64(t, _r97);
      }
    }, {
      key: "getInt16",
      value: function getInt16(t, _r98) {
        return s(this, e).getInt16(t, _r98);
      }
    }, {
      key: "getInt32",
      value: function getInt32(t, _r99) {
        return s(this, e).getInt32(t, _r99);
      }
    }, {
      key: "getInt8",
      value: function getInt8(t) {
        return s(this, e).getInt8(t);
      }
    }, {
      key: "getUint16",
      value: function getUint16(t, _r100) {
        return s(this, e).getUint16(t, _r100);
      }
    }, {
      key: "getUint32",
      value: function getUint32(t, _r101) {
        return s(this, e).getUint32(t, _r101);
      }
    }, {
      key: "getUint8",
      value: function getUint8(t) {
        return s(this, e).getUint8(t);
      }
    }, {
      key: "setBigInt64",
      value: function setBigInt64(t, _r102, n) {
        return s(this, e).setBigInt64(t, _r102, n), this;
      }
    }, {
      key: "setBigUint64",
      value: function setBigUint64(t, _r103, n) {
        return s(this, e).setBigUint64(t, _r103, n), this;
      }
    }, {
      key: "setFloat16",
      value: function setFloat16(e, t) {
        var _r104 = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !1;
        return _r104 ? this.writeFloat16LE(t, e) : this.writeFloat16BE(t, e), this;
      }
    }, {
      key: "setFloat32",
      value: function setFloat32(t, _r105, n) {
        return s(this, e).setFloat32(t, _r105, n), this;
      }
    }, {
      key: "setFloat64",
      value: function setFloat64(t, _r106, n) {
        return s(this, e).setFloat64(t, _r106, n), this;
      }
    }, {
      key: "setInt16",
      value: function setInt16(t, _r107, n) {
        return s(this, e).setInt16(t, _r107, n), this;
      }
    }, {
      key: "setInt32",
      value: function setInt32(t, _r108, n) {
        return s(this, e).setInt32(t, _r108, n), this;
      }
    }, {
      key: "setInt8",
      value: function setInt8(t, _r109) {
        return s(this, e).setInt8(t, _r109), this;
      }
    }, {
      key: "setUint16",
      value: function setUint16(t, _r110, n) {
        return s(this, e).setUint16(t, _r110, n), this;
      }
    }, {
      key: "setUint32",
      value: function setUint32(t, _r111, n) {
        return s(this, e).setUint32(t, _r111, n), this;
      }
    }, {
      key: "setUint8",
      value: function setUint8(t, _r112) {
        return s(this, e).setUint8(t, _r112), this;
      }
    }], [{
      key: "alloc",
      value: function alloc(e, t) {
        var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "utf8";
        if (!_f(e) || e >= 2147483647) throw new RangeError("Invalid size: ".concat(e));
        var o = new _r36(e);
        return mf(t) ? o : mf(n) ? o.fill(t) : o.fill(t, n);
      }
    }, {
      key: "allocUnsafe",
      value: function allocUnsafe(e) {
        if (!_f(e) || e < 0) throw new TypeError("Invalid size: ".concat(e));
        return new _r36(e);
      }
    }, {
      key: "allocUnsafeSlow",
      value: function allocUnsafeSlow(e) {
        if (!_f(e) || e < 0) throw new TypeError("Invalid size: ".concat(e));
        return new _r36(e);
      }
    }, {
      key: "byteLength",
      value: function byteLength(e) {
        var _$f$utf;
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "utf8";
        if (_r36.isBuffer(e) || Ih(e, ArrayBuffer) || Ah(e) || ArrayBuffer.isView(e)) return e.byteLength;
        if (!uf(e)) throw new TypeError("Invalid type of string: " + _typeof2(e));
        return ff(["ascii", "latin1", "binary"], t = xh(t)) ? e.length : ff(["ucs2", "ucs-2", "utf16le", "utf-16le"], t) ? 2 * e.length : "hex" === t ? e.length >>> 1 : ff(["base64", "base64url"], t) ? 3 * e.replace(/[^A-Za-z0-9/_+-]/g, "").length >>> 2 : ((_$f$utf = $f.utf8) !== null && _$f$utf !== void 0 ? _$f$utf : $f.utf8 = new TextEncoder(), $f.utf8.encode(e).length);
      }
    }, {
      key: "compare",
      value: function compare(e, t) {
        if (!_r36.isBuffer(e)) {
          if (!ArrayBuffer.isView(e)) throw new TypeError("Invalid type");
          e = _r36.fromView(e);
        }
        return e.compare(t);
      }
    }, {
      key: "concat",
      value: function concat(e, t) {
        var _t50;
        if (!Sa(e) || !Ql(e, this.isBuffer)) throw new TypeError('"list" argument must be an array of Buffers');
        (_t50 = t) !== null && _t50 !== void 0 ? _t50 : t = Pf(e, "length"), t < 0 && (t = 0);
        var n = new _r36(t),
          o = 0;
        var _iterator6 = _createForOfIteratorHelper2(e),
          _step6;
        try {
          for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
            var _r39 = _step6.value;
            o + _r39.length > t && (_r39 = _r39.subarray(0, t - o)), n.set(_r39, o), o += _r39.length;
          }
        } catch (err) {
          err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
          _iterator6.e(err);
        } finally {
          _iterator6.f();
        }
        return n;
      }
    }, {
      key: "copyBytesFrom",
      value: function copyBytesFrom(e) {
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        var n = arguments.length > 2 ? arguments[2] : undefined;
        return _r36.fromView(e, t, n).slice();
      }
    }, {
      key: "equals",
      value: function equals(e, t) {
        return _r36.isBuffer(e) && e.equals(t);
      }
    }, {
      key: "from",
      value: function from(e, t, n) {
        var _ref28;
        var o, i;
        var s = (_ref28 = null == (o = null == e ? void 0 : e[Symbol.toPrimitive]) ? void 0 : o.call(e, "string")) !== null && _ref28 !== void 0 ? _ref28 : null == (i = null == e ? void 0 : e.valueOf) ? void 0 : i.call(e);
        if (!mf(s) && s !== e && (e = s), uf(e)) return _r36.fromString(e, t);
        if (ArrayBuffer.isView(e) || Sa(e) || Th(e)) return new _r36(e);
        if ("Buffer" === (null == e ? void 0 : e.type) && Sa(e.data)) return new _r36(e.data);
        if (Ih(e, ArrayBuffer) || Ah(e)) return new _r36(e, t, n);
        throw new TypeError("Invalid type of value: " + _typeof2(e));
      }
    }, {
      key: "fromLatin1String",
      value: function fromLatin1String(e) {
        var t = new _r36(e.length);
        for (var _r123 = 0; _r123 < e.length; _r123++) t[_r123] = 255 & e.charCodeAt(_r123);
        return t;
      }
    }, {
      key: "fromBase64String",
      value: function fromBase64String(e) {
        var t = (e = e.replace(/[^A-Za-z0-9/_+-]/g, "")).length,
          n = e.length + 3;
        e = "".concat(e, "AAA").slice(0, n - n % 4);
        var o = new _r36(3 * e.length >>> 2),
          i = 0;
        for (var _r124 = 0; _r124 < e.length; _r124 += 4) {
          var _t51 = (Vf.get(e[_r124]) << 18) + (Vf.get(e[_r124 + 1]) << 12) + (Vf.get(e[_r124 + 2]) << 6) + Vf.get(e[_r124 + 3]);
          o[i++] = _t51 >>> 16 & 255, o[i++] = _t51 >>> 8 & 255, o[i++] = _t51 >>> 0 & 255;
        }
        return t < e.length ? o.subarray(0, t - e.length) : o;
      }
    }, {
      key: "fromBase64urlString",
      value: function fromBase64urlString(e) {
        return _r36.fromBase64String(e);
      }
    }, {
      key: "fromHexString",
      value: function fromHexString(e) {
        e = e.replace(/[^0-9A-Fa-f]/g, "");
        var t = new _r36(e.length >>> 1);
        for (var _r125 = 0; _r125 < t.length; _r125++) t[_r125] = Zf.get(e[2 * _r125]) << 4 | Zf.get(e[2 * _r125 + 1]);
        return t;
      }
    }, {
      key: "fromString",
      value: function fromString(e) {
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "utf8";
        return t = xh(t), _r36[Jf[t]](e);
      }
    }, {
      key: "fromUcs2String",
      value: function fromUcs2String(e) {
        var t = new _r36(2 * e.length);
        for (var _r126 = 0; _r126 < e.length; _r126++) t.writeUInt16LE(e.charCodeAt(_r126), 2 * _r126);
        return t;
      }
    }, {
      key: "fromUtf8String",
      value: function fromUtf8String(e) {
        var _$f$utf2;
        return (_$f$utf2 = $f.utf8) !== null && _$f$utf2 !== void 0 ? _$f$utf2 : $f.utf8 = new TextEncoder(), _r36.fromView($f.utf8.encode(e));
      }
    }, {
      key: "fromView",
      value: function fromView(e) {
        var _ref29, _n29;
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        var n = arguments.length > 2 ? arguments[2] : undefined;
        if (!ArrayBuffer.isView(e)) throw new TypeError("invalid view");
        var o = (_ref29 = null == e ? void 0 : e.BYTES_PER_ELEMENT) !== null && _ref29 !== void 0 ? _ref29 : 1,
          i = e.byteLength / o;
        return t < 0 && (t = t % i + i), (_n29 = n) !== null && _n29 !== void 0 ? _n29 : n = i - t, new _r36(e.buffer, e.byteOffset + t * o, n * o);
      }
    }, {
      key: "isBuffer",
      value: function isBuffer(e) {
        var _ref30;
        var t;
        return (_ref30 = null == (t = null == e ? void 0 : e[Df]) ? void 0 : t.call(e)) !== null && _ref30 !== void 0 ? _ref30 : !1;
      }
    }, {
      key: "isEncoding",
      value: function isEncoding(e) {
        var t;
        return Rh.includes(null == (t = null == e ? void 0 : e.toLowerCase) ? void 0 : t.call(e));
      }
    }, {
      key: "packParseFormat",
      value: function packParseFormat(e) {
        if (!uf(e)) throw new TypeError("Invalid type of format");
        var t = /^([@=<>!]?)((?:\d*[xcbB?hHiIlLqQefdsp])+)$/.exec(e);
        if (mf(t)) throw new TypeError("Invalid format: ".concat(e));
        return {
          littleEndian: ff(["", "@", "="], t[1]) ? Mf : "<" === t[1],
          items: nf(_toConsumableArray2(t[2].matchAll(/\d*[xcbB?hHiIlLqQefdsp]/g)), function(_ref31) {
            var _ref32 = _slicedToArray2(_ref31, 1),
              e = _ref32[0];
            var t = e[e.length - 1],
              _r44 = e.length > 1 ? If(e.slice(0, -1)) : 1;
            return ["p" === t && _r44 > 255 ? 255 : _r44, t];
          })
        };
      }
    }, {
      key: "packCalcSize",
      value: function packCalcSize(e) {
        var t;
        return uf(e) && (e = null == (t = _r36.packParseFormat(e)) ? void 0 : t.items), Pf(e, function(e) {
          var _e45 = _slicedToArray2(e, 2),
            t = _e45[0],
            _r45 = _e45[1];
          return "hHe".includes(_r45) ? 2 * t : "iIlLf".includes(_r45) ? 4 * t : "qQd".includes(_r45) ? 8 * t : t;
        });
      }
    }, {
      key: "pack",
      value: function pack(e, t) {
        var _ref33, _e46;
        for (var _len20 = arguments.length, n = new Array(_len20 > 2 ? _len20 - 2 : 0), _key20 = 2; _key20 < _len20; _key20++) {
          n[_key20 - 2] = arguments[_key20];
        }
        uf(e) && (n.unshift(t), (_ref33 = [void 0, e], e = _ref33[0], t = _ref33[1]));
        var _r36$packParseFormat = _r36.packParseFormat(t),
          o = _r36$packParseFormat.littleEndian,
          i = _r36$packParseFormat.items,
          s = _r36.packCalcSize(i);
        if ((_e46 = e) !== null && _e46 !== void 0 ? _e46 : e = new _r36(s), !_r36.isBuffer(e)) throw new TypeError("Invalid type of buf");
        if (e.length < s) throw new RangeError("buf.length = ".concat(e.length, ", lenRequired = ").concat(s));
        var a = {
          buf: e,
          littleEndian: o,
          offset: 0,
          vals: n
        };
        var _iterator7 = _createForOfIteratorHelper2(i),
          _step7;
        try {
          for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
            var _step7$value = _slicedToArray2(_step7.value, 2),
              _r46 = _step7$value[0],
              _u6 = _step7$value[1];
            var _e47 = Yf.get(_u6);
            if (mf(_e47)) throw new Error("Unknown format: ".concat(_r46).concat(_u6));
            _e47(yf(a, {
              repeat: _r46,
              type: _u6
            }));
          }
        } catch (err) {
          err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
          _iterator7.e(err);
        } finally {
          _iterator7.f();
        }
        return e;
      }
    }, {
      key: "unpack",
      value: function unpack(e, t) {
        var _r36$packParseFormat2 = _r36.packParseFormat(t),
          n = _r36$packParseFormat2.littleEndian,
          o = _r36$packParseFormat2.items,
          i = _r36.packCalcSize(o);
        if (!_r36.isBuffer(e)) throw new TypeError("Invalid type of buf");
        if (e.length < i) throw new RangeError("buf.length = ".concat(e.length, ", lenRequired = ").concat(i));
        var s = {
          buf: e,
          littleEndian: n,
          offset: 0,
          vals: []
        };
        var _iterator8 = _createForOfIteratorHelper2(o),
          _step8;
        try {
          for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
            var _step8$value = _slicedToArray2(_step8.value, 2),
              _r47 = _step8$value[0],
              _a6 = _step8$value[1];
            var _e48 = Qf.get(_a6);
            if (mf(_e48)) throw new Error("Unknown format: ".concat(_r47).concat(_a6));
            _e48(yf(s, {
              repeat: _r47,
              type: _a6
            }));
          }
        } catch (err) {
          err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
          _iterator8.e(err);
        } finally {
          _iterator8.f();
        }
        return s.vals;
      }
    }, {
      key: "iterUnpack",
      value: /*#__PURE__*/ _regeneratorRuntime2().mark(function iterUnpack(e, t) {
        var _r36$packParseFormat3, n, o, i, _t52, _iterator9, _step9, _step9$value, _e49, _r48, _n30;
        return _regeneratorRuntime2().wrap(function iterUnpack$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              _r36$packParseFormat3 = _r36.packParseFormat(t), n = _r36$packParseFormat3.littleEndian, o = _r36$packParseFormat3.items, i = _r36.packCalcSize(o);
              if (_r36.isBuffer(e)) {
                _context2.next = 3;
                break;
              }
              throw new TypeError("Invalid type of buf");
            case 3:
              if (!(e.length < i)) {
                _context2.next = 5;
                break;
              }
              throw new RangeError("buf.length = ".concat(e.length, ", lenRequired = ").concat(i));
            case 5:
              if (!(i <= e.length)) {
                _context2.next = 31;
                break;
              }
              _t52 = {
                buf: e,
                littleEndian: n,
                offset: 0,
                vals: []
              };
              _iterator9 = _createForOfIteratorHelper2(o);
              _context2.prev = 8;
              _iterator9.s();
            case 10:
              if ((_step9 = _iterator9.n()).done) {
                _context2.next = 18;
                break;
              }
              _step9$value = _slicedToArray2(_step9.value, 2), _e49 = _step9$value[0], _r48 = _step9$value[1];
              _n30 = Qf.get(_r48);
              if (!mf(_n30)) {
                _context2.next = 15;
                break;
              }
              throw new Error("Unknown format: ".concat(_e49).concat(_r48));
            case 15:
              _n30(yf(_t52, {
                repeat: _e49,
                type: _r48
              }));
            case 16:
              _context2.next = 10;
              break;
            case 18:
              _context2.next = 23;
              break;
            case 20:
              _context2.prev = 20;
              _context2.t0 = _context2["catch"](8);
              _iterator9.e(_context2.t0);
            case 23:
              _context2.prev = 23;
              _iterator9.f();
              return _context2.finish(23);
            case 26:
              _context2.next = 28;
              return _t52.vals;
            case 28:
              e = e.subarray(i);
            case 29:
              _context2.next = 5;
              break;
            case 31:
            case "end":
              return _context2.stop();
          }
        }, iterUnpack, null, [
          [8, 20, 23, 26]
        ]);
      })
    }, {
      key: "toUcs2String",
      value: function toUcs2String(e) {
        var _zf$utf16le;
        return (_zf$utf16le = zf["utf-16le"]) !== null && _zf$utf16le !== void 0 ? _zf$utf16le : zf["utf-16le"] = new TextDecoder("utf-16le"), zf["utf-16le"].decode(e);
      }
    }, {
      key: "toUtf8String",
      value: function toUtf8String(e) {
        var _zf$utf;
        return (_zf$utf = zf.utf8) !== null && _zf$utf !== void 0 ? _zf$utf : zf.utf8 = new TextDecoder(), zf.utf8.decode(e);
      }
    }, {
      key: "toLatin1String",
      value: function toLatin1String(e) {
        var t = [];
        for (var _r127 = 0; _r127 < e.length; _r127++) t.push(String.fromCharCode(e[_r127]));
        return t.join("");
      }
    }, {
      key: "toBase64String",
      value: function toBase64String(e) {
        var t = [];
        for (var _r128 = 0; _r128 < e.length; _r128 += 3) {
          var _n31 = (e[_r128] << 16) + ((_r128 + 1 < e.length ? e[_r128 + 1] : 0) << 8) + (_r128 + 2 < e.length ? e[_r128 + 2] : 0);
          t.push(Vf.get(_n31 >>> 18 & 63), Vf.get(_n31 >>> 12 & 63), Vf.get(_n31 >>> 6 & 63), Vf.get(_n31 >>> 0 & 63));
        }
        for (var _r129 = t.length + (e.length + 2) % 3 - 2; _r129 < t.length; _r129++) t[_r129] = "=";
        return t.join("");
      }
    }, {
      key: "toBase64urlString",
      value: function toBase64urlString(e) {
        var t = [];
        for (var _n32 = 0; _n32 < e.length; _n32 += 3) {
          var _e50, _e51;
          var _r61 = (e[_n32] << 16) + (((_e50 = e[_n32 + 1]) !== null && _e50 !== void 0 ? _e50 : 0) << 8) + ((_e51 = e[_n32 + 2]) !== null && _e51 !== void 0 ? _e51 : 0);
          t.push(Kf.get(_r61 >>> 18 & 63), Kf.get(_r61 >>> 12 & 63), Kf.get(_r61 >>> 6 & 63), Kf.get(_r61 >>> 0 & 63));
        }
        var _r60 = (e.length + 2) % 3 - 2;
        return (0 !== _r60 ? t.slice(0, _r60) : t).join("");
      }
    }, {
      key: "toHexString",
      value: function toHexString(e) {
        var t = [];
        for (var _r130 = 0; _r130 < e.length; _r130++) t.push(Zf.get(e[_r130] >>> 4), Zf.get(15 & e[_r130]));
        return t.join("");
      }
    }]);
    return r;
  }( /*#__PURE__*/ _wrapNativeSuper2(Uint8Array), (t = Symbol.toStringTag, Df)), e = new WeakMap(), Uf(_r36, "Buffer"), _r36);

function eh(e) {
  var t = e.buf,
    r = e.repeat;
  for (var _n33 = 0; _n33 < r; _n33++) t[e.offset] = 0;
  e.offset += r;
}

function th(e) {
  var t = e.repeat;
  e.offset += t;
}

function rh(e) {
  var t;
  var r = e.buf,
    n = e.repeat,
    o = e.vals;
  for (var _i15 = 0; _i15 < n; _i15++) {
    var _ref34;
    if (0 === o.length) throw new TypeError("Not enough vals");
    r[e.offset] = (_ref34 = null == (t = Xf.from(o.shift())) ? void 0 : t[0]) !== null && _ref34 !== void 0 ? _ref34 : 0, e.offset += 1;
  }
}

function nh(e) {
  var t = e.buf,
    r = e.repeat,
    n = e.vals;
  for (var _o24 = 0; _o24 < r; _o24++) n.push(t.subarray(e.offset, e.offset + 1)), e.offset += 1;
}

function oh(e) {
  var t = e.buf,
    r = e.repeat,
    n = e.type,
    o = e.vals,
    i = "b" === n ? "writeInt8" : "writeUInt8";
  for (var _s13 = 0; _s13 < r; _s13++) {
    if (0 === o.length) throw new TypeError("Not enough vals");
    t[i](jf(o.shift()), e.offset), e.offset += 1;
  }
}

function ih(e) {
  var t = e.buf,
    r = e.repeat,
    n = e.type,
    o = e.vals,
    i = "b" === n ? "readInt8" : "readUInt8";
  for (var _s14 = 0; _s14 < r; _s14++) o.push(t[i](e.offset)), e.offset += 1;
}

function sh(e) {
  var t = e.buf,
    r = e.repeat,
    n = e.vals;
  for (var _o25 = 0; _o25 < r; _o25++) {
    if (0 === n.length) throw new TypeError("Not enough vals");
    t.writeUInt8(n.shift() ? 1 : 0, e.offset), e.offset += 1;
  }
}

function ah(e) {
  var t = e.buf,
    r = e.repeat,
    n = e.vals;
  for (var _o26 = 0; _o26 < r; _o26++) n.push(0 !== t.readUInt8(e.offset)), e.offset += 1;
}

function uh(e) {
  var t = e.buf,
    r = e.littleEndian,
    n = e.repeat,
    o = e.type,
    i = e.vals,
    s = ["writeUInt16BE", "writeUInt16LE", "writeInt16BE", "writeInt16LE"][("h" === o ? 2 : 0) + (r ? 1 : 0)];
  for (var _a7 = 0; _a7 < n; _a7++) {
    if (0 === i.length) throw new TypeError("Not enough vals");
    t[s](jf(i.shift()), e.offset), e.offset += 2;
  }
}

function ch(e) {
  var t = e.buf,
    r = e.littleEndian,
    n = e.repeat,
    o = e.type,
    i = e.vals,
    s = ["readUInt16BE", "readUInt16LE", "readInt16BE", "readInt16LE"][("h" === o ? 2 : 0) + (r ? 1 : 0)];
  for (var _a8 = 0; _a8 < n; _a8++) i.push(t[s](e.offset)), e.offset += 2;
}

function lh(e) {
  var t = e.buf,
    r = e.littleEndian,
    n = e.repeat,
    o = e.type,
    i = e.vals,
    s = ["writeUInt32BE", "writeUInt32LE", "writeInt32BE", "writeInt32LE"][("il".includes(o) ? 2 : 0) + (r ? 1 : 0)];
  for (var _a9 = 0; _a9 < n; _a9++) {
    if (0 === i.length) throw new TypeError("Not enough vals");
    t[s](jf(i.shift()), e.offset), e.offset += 4;
  }
}

function fh(e) {
  var t = e.buf,
    r = e.littleEndian,
    n = e.repeat,
    o = e.type,
    i = e.vals,
    s = ["readUInt32BE", "readUInt32LE", "readInt32BE", "readInt32LE"][("il".includes(o) ? 2 : 0) + (r ? 1 : 0)];
  for (var _a10 = 0; _a10 < n; _a10++) i.push(t[s](e.offset)), e.offset += 4;
}

function hh(e) {
  var t = e.buf,
    r = e.littleEndian,
    n = e.repeat,
    o = e.type,
    i = e.vals,
    s = ["writeBigUInt64BE", "writeBigUInt64LE", "writeBigInt64BE", "writeBigInt64LE"][("q" === o ? 2 : 0) + (r ? 1 : 0)];
  for (var _a11 = 0; _a11 < n; _a11++) {
    if (0 === i.length) throw new TypeError("Not enough vals");
    t[s](BigInt(i.shift()), e.offset), e.offset += 8;
  }
}

function dh(e) {
  var t = e.buf,
    r = e.littleEndian,
    n = e.repeat,
    o = e.type,
    i = e.vals,
    s = ["readBigUInt64BE", "readBigUInt64LE", "readBigInt64BE", "readBigInt64LE"][("q" === o ? 2 : 0) + (r ? 1 : 0)];
  for (var _a12 = 0; _a12 < n; _a12++) i.push(t[s](e.offset)), e.offset += 8;
}

function ph(e) {
  var t = e.buf,
    r = e.littleEndian,
    n = e.repeat,
    o = e.vals,
    i = r ? "writeFloat16LE" : "writeFloat16BE";
  for (var _s15 = 0; _s15 < n; _s15++) {
    if (0 === o.length) throw new TypeError("Not enough vals");
    t[i](o.shift(), e.offset), e.offset += 2;
  }
}

function gh(e) {
  var t = e.buf,
    r = e.littleEndian,
    n = e.repeat,
    o = e.vals,
    i = r ? "readFloat16LE" : "readFloat16BE";
  for (var _s16 = 0; _s16 < n; _s16++) o.push(t[i](e.offset)), e.offset += 2;
}

function mh(e) {
  var t = e.buf,
    r = e.littleEndian,
    n = e.repeat,
    o = e.vals,
    i = r ? "writeFloatLE" : "writeFloatBE";
  for (var _s17 = 0; _s17 < n; _s17++) {
    if (0 === o.length) throw new TypeError("Not enough vals");
    t[i](o.shift(), e.offset), e.offset += 4;
  }
}

function _h(e) {
  var t = e.buf,
    r = e.littleEndian,
    n = e.repeat,
    o = e.vals,
    i = r ? "readFloatLE" : "readFloatBE";
  for (var _s18 = 0; _s18 < n; _s18++) o.push(t[i](e.offset)), e.offset += 4;
}

function vh(e) {
  var t = e.buf,
    r = e.littleEndian,
    n = e.repeat,
    o = e.vals,
    i = r ? "writeDoubleLE" : "writeDoubleBE";
  for (var _s19 = 0; _s19 < n; _s19++) {
    if (0 === o.length) throw new TypeError("Not enough vals");
    t[i](o.shift(), e.offset), e.offset += 8;
  }
}

function yh(e) {
  var t = e.buf,
    r = e.littleEndian,
    n = e.repeat,
    o = e.vals,
    i = r ? "readDoubleLE" : "readDoubleBE";
  for (var _s20 = 0; _s20 < n; _s20++) o.push(t[i](e.offset)), e.offset += 8;
}

function bh(e) {
  var t = e.buf,
    r = e.repeat,
    n = e.vals;
  if (0 === n.length) throw new TypeError("Not enough vals");
  var o = n.shift(),
    i = new Xf(r);
  Xf.from(o).copy(i, 0, 0, r), i.copy(t, e.offset), e.offset += i.length;
}

function wh(e) {
  var t = e.buf,
    r = e.repeat,
    n = e.vals;
  n.push(t.subarray(e.offset, e.offset + r)), e.offset += r;
}

function Sh(e) {
  var t = e.buf,
    r = e.repeat,
    n = e.vals;
  if (0 === n.length) throw new TypeError("Not enough vals");
  var o = n.shift(),
    i = new Xf(r);
  i[0] = Xf.from(o).copy(i, 1, 0, r - 1), i.copy(t, e.offset), e.offset += i.length;
}

function kh(e) {
  var t = e.buf,
    r = e.repeat,
    n = e.vals,
    o = Math.min(t[e.offset], r - 1);
  n.push(t.subarray(e.offset + 1, e.offset + 1 + o)), e.offset += r;
}

function xh(e) {
  var t;
  var r = null == (t = null == e ? void 0 : e.toLowerCase) ? void 0 : t.call(e);
  if (!Rh.includes(r)) throw new TypeError("Unknown encoding: ".concat(e));
  return r;
}

function Eh(e, t) {
  var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
  for (var _n34 = 0; _n34 < t.length; _n34++) e.set(_n34 + r, t[_n34]).set(t[_n34], _n34 + r);
}

function Ih(e, t) {
  var r;
  return e instanceof t || (null == (r = null == e ? void 0 : e.constructor) ? void 0 : r.name) === (null == t ? void 0 : t.name);
}

function Ah(e) {
  return (typeof SharedArrayBuffer === "undefined" ? "undefined" : _typeof2(SharedArrayBuffer)) < "u" && (Ih(e, SharedArrayBuffer) || Ih(null == e ? void 0 : e.buffer, SharedArrayBuffer));
}

function Th(e) {
  return "function" == typeof(null == e ? void 0 : e[Symbol.iterator]);
}

function Oh(e) {
  var t = e >>> 23 & 255;
  return 255 === t ? 31744 + (e >>> 16 & 32768) + (0 != (8388607 & e) ? 512 : 0) : 0 === t ? (e >>> 16 & 32768) + (e >>> 13 & 1023) : (e >>> 16 & 32768) + (t - 112 << 10 & 31744) + (e >>> 13 & 1023);
}

function Ch(e) {
  var t = e >>> 10 & 31;
  return 31 === t ? 2139095040 + (e << 16 & 2147483648) + (0 != (1023 & e) ? 4194304 : 0) : 0 === t ? (e << 16 & 2147483648) + (e << 13 & 8380416) : (e << 16 & 2147483648) + (t + 112 << 23 & 2139095040) + (e << 13 & 8380416);
}

function Ph(e, t) {
  var r = t.length - 1,
    n = e.length - t.length,
    o = new Map();
  for (var _s21 = 0; _s21 < r; _s21++) o.set(t[_s21], r - _s21);
  var i = 0;
  for (; i <= n;) {
    var _o$get;
    var _n35 = r;
    for (; _n35 >= 0 && e[i + _n35] === t[_n35];) _n35--;
    if (_n35 < 0) return i;
    var _s22 = e[i + r];
    i += (_o$get = o.get(_s22)) !== null && _o$get !== void 0 ? _o$get : t.length;
  }
  return -1;
}
Uf(eh, "packFromPad"), Uf(th, "unpackToPad"), Uf(rh, "packFromChar"), Uf(nh, "unpackToChar"), Uf(oh, "packFromInt8"), Uf(ih, "unpackToInt8"), Uf(sh, "packFromBool"), Uf(ah, "unpackToBool"), Uf(uh, "packFromInt16"), Uf(ch, "unpackToInt16"), Uf(lh, "packFromInt32"), Uf(fh, "unpackToInt32"), Uf(hh, "packFromBigInt64"), Uf(dh, "unpackToBigInt64"), Uf(ph, "packFromFloat16"), Uf(gh, "unpackToFloat16"), Uf(mh, "packFromFloat"), Uf(_h, "unpackToFloat"), Uf(vh, "packFromDouble"), Uf(yh, "unpackToDouble"), Uf(bh, "packFromString"), Uf(wh, "unpackToString"), Uf(Sh, "packFromPascal"), Uf(kh, "unpackToPascal"), Uf(xh, "toEncodingOrFail"), Uf(Eh, "initCharCodeMap"), Uf(Ih, "isInstance"), Uf(Ah, "isSharedArrayBuffer"), Uf(Th, "isIterable"), Uf(Oh, "floatU32ToU16"), Uf(Ch, "floatU16ToU32"), Uf(Ph, "bufIndexOfBoyerMoore");
var Rh = ["ucs-2", "utf-16le", "utf-8", "ascii", "base64", "base64url", "binary", "hex", "latin1", "ucs2", "utf16le", "utf8"],
  jh = new Uint16Array(1),
  Lh = new Uint16Array([0, 4489, 8978, 12955, 17956, 22445, 25910, 29887, 35912, 40385, 44890, 48851, 51820, 56293, 59774, 63735, 4225, 264, 13203, 8730, 22181, 18220, 30135, 25662, 40137, 36160, 49115, 44626, 56045, 52068, 63999, 59510, 8450, 12427, 528, 5017, 26406, 30383, 17460, 21949, 44362, 48323, 36440, 40913, 60270, 64231, 51324, 55797, 12675, 8202, 4753, 792, 30631, 26158, 21685, 17724, 48587, 44098, 40665, 36688, 64495, 60006, 55549, 51572, 16900, 21389, 24854, 28831, 1056, 5545, 10034, 14011, 52812, 57285, 60766, 64727, 34920, 39393, 43898, 47859, 21125, 17164, 29079, 24606, 5281, 1320, 14259, 9786, 57037, 53060, 64991, 60502, 39145, 35168, 48123, 43634, 25350, 29327, 16404, 20893, 9506, 13483, 1584, 6073, 61262, 65223, 52316, 56789, 43370, 47331, 35448, 39921, 29575, 25102, 20629, 16668, 13731, 9258, 5809, 1848, 65487, 60998, 56541, 52564, 47595, 43106, 39673, 35696, 33800, 38273, 42778, 46739, 49708, 54181, 57662, 61623, 2112, 6601, 11090, 15067, 20068, 24557, 28022, 31999, 38025, 34048, 47003, 42514, 53933, 49956, 61887, 57398, 6337, 2376, 15315, 10842, 24293, 20332, 32247, 27774, 42250, 46211, 34328, 38801, 58158, 62119, 49212, 53685, 10562, 14539, 2640, 7129, 28518, 32495, 19572, 24061, 46475, 41986, 38553, 34576, 62383, 57894, 53437, 49460, 14787, 10314, 6865, 2904, 32743, 28270, 23797, 19836, 50700, 55173, 58654, 62615, 32808, 37281, 41786, 45747, 19012, 23501, 26966, 30943, 3168, 7657, 12146, 16123, 54925, 50948, 62879, 58390, 37033, 33056, 46011, 41522, 23237, 19276, 31191, 26718, 7393, 3432, 16371, 11898, 59150, 63111, 50204, 54677, 41258, 45219, 33336, 37809, 27462, 31439, 18516, 23005, 11618, 15595, 3696, 8185, 63375, 58886, 54429, 50452, 45483, 40994, 37561, 33584, 31687, 27214, 22741, 18780, 15843, 11370, 7921, 3960]);
var Bh = new Uint32Array(1),
  Uh = new Uint32Array([0, 1996959894, 3993919788, 2567524794, 124634137, 1886057615, 3915621685, 2657392035, 249268274, 2044508324, 3772115230, 2547177864, 162941995, 2125561021, 3887607047, 2428444049, 498536548, 1789927666, 4089016648, 2227061214, 450548861, 1843258603, 4107580753, 2211677639, 325883990, 1684777152, 4251122042, 2321926636, 335633487, 1661365465, 4195302755, 2366115317, 997073096, 1281953886, 3579855332, 2724688242, 1006888145, 1258607687, 3524101629, 2768942443, 901097722, 1119000684, 3686517206, 2898065728, 853044451, 1172266101, 3705015759, 2882616665, 651767980, 1373503546, 3369554304, 3218104598, 565507253, 1454621731, 3485111705, 3099436303, 671266974, 1594198024, 3322730930, 2970347812, 795835527, 1483230225, 3244367275, 3060149565, 1994146192, 31158534, 2563907772, 4023717930, 1907459465, 112637215, 2680153253, 3904427059, 2013776290, 251722036, 2517215374, 3775830040, 2137656763, 141376813, 2439277719, 3865271297, 1802195444, 476864866, 2238001368, 4066508878, 1812370925, 453092731, 2181625025, 4111451223, 1706088902, 314042704, 2344532202, 4240017532, 1658658271, 366619977, 2362670323, 4224994405, 1303535960, 984961486, 2747007092, 3569037538, 1256170817, 1037604311, 2765210733, 3554079995, 1131014506, 879679996, 2909243462, 3663771856, 1141124467, 855842277, 2852801631, 3708648649, 1342533948, 654459306, 3188396048, 3373015174, 1466479909, 544179635, 3110523913, 3462522015, 1591671054, 702138776, 2966460450, 3352799412, 1504918807, 783551873, 3082640443, 3233442989, 3988292384, 2596254646, 62317068, 1957810842, 3939845945, 2647816111, 81470997, 1943803523, 3814918930, 2489596804, 225274430, 2053790376, 3826175755, 2466906013, 167816743, 2097651377, 4027552580, 2265490386, 503444072, 1762050814, 4150417245, 2154129355, 426522225, 1852507879, 4275313526, 2312317920, 282753626, 1742555852, 4189708143, 2394877945, 397917763, 1622183637, 3604390888, 2714866558, 953729732, 1340076626, 3518719985, 2797360999, 1068828381, 1219638859, 3624741850, 2936675148, 906185462, 1090812512, 3747672003, 2825379669, 829329135, 1181335161, 3412177804, 3160834842, 628085408, 1382605366, 3423369109, 3138078467, 570562233, 1426400815, 3317316542, 2998733608, 733239954, 1555261956, 3268935591, 3050360625, 752459403, 1541320221, 2607071920, 3965973030, 1969922972, 40735498, 2617837225, 3943577151, 1913087877, 83908371, 2512341634, 3803740692, 2075208622, 213261112, 2463272603, 3855990285, 2094854071, 198958881, 2262029012, 4057260610, 1759359992, 534414190, 2176718541, 4139329115, 1873836001, 414664567, 2282248934, 4279200368, 1711684554, 285281116, 2405801727, 4167216745, 1634467795, 376229701, 2685067896, 3608007406, 1308918612, 956543938, 2808555105, 3495958263, 1231636301, 1047427035, 2932959818, 3654703836, 1088359270, 936918e3, 2847714899, 3736837829, 1202900863, 817233897, 3183342108, 3401237130, 1404277552, 615818150, 3134207493, 3453421203, 1423857449, 601450431, 3009837614, 3294710456, 1567103746, 711928724, 3020668471, 3272380065, 1510334235, 755167117]);
! function(e) {
  function t(e) {
    for (var t = 0, r = Math.min(65536, e.length + 1), n = new Uint16Array(r), o = [], i = 0;;) {
      var s = t < e.length;
      if (!s || i >= r - 1) {
        var a = n.subarray(0, i);
        if (o.push(String.fromCharCode.apply(null, a)), !s) return o.join("");
        e = e.subarray(t), t = 0, i = 0;
      }
      var u = e[t++];
      if (0 == (128 & u)) n[i++] = u;
      else if (192 == (224 & u)) {
        var c = 63 & e[t++];
        n[i++] = (31 & u) << 6 | c;
      } else if (224 == (240 & u)) {
        c = 63 & e[t++];
        var l = 63 & e[t++];
        n[i++] = (31 & u) << 12 | c << 6 | l;
      } else if (240 == (248 & u)) {
        var f = (7 & u) << 18 | (c = 63 & e[t++]) << 12 | (l = 63 & e[t++]) << 6 | 63 & e[t++];
        f > 65535 && (f -= 65536, n[i++] = f >>> 10 & 1023 | 55296, f = 56320 | 1023 & f), n[i++] = f;
      }
    }
  }
  var r = "Failed to ",
    n = function n(e, t, _n36) {
      if (e) throw new Error("".concat(r).concat(t, ": the '").concat(_n36, "' option is unsupported."));
    },
    o = "function" == typeof Buffer && Buffer.from,
    i = o ? function(e) {
      return Buffer.from(e);
    } : function(e) {
      for (var t = 0, r = e.length, n = 0, o = Math.max(32, r + (r >>> 1) + 7), i = new Uint8Array(o >>> 3 << 3); t < r;) {
        var s = e.charCodeAt(t++);
        if (s >= 55296 && s <= 56319) {
          if (t < r) {
            var a = e.charCodeAt(t);
            56320 == (64512 & a) && (++t, s = ((1023 & s) << 10) + (1023 & a) + 65536);
          }
          if (s >= 55296 && s <= 56319) continue;
        }
        if (n + 4 > i.length) {
          o += 8, o = (o *= 1 + t / e.length * 2) >>> 3 << 3;
          var u = new Uint8Array(o);
          u.set(i), i = u;
        }
        if (0 != (4294967168 & s)) {
          if (0 == (4294965248 & s)) i[n++] = s >>> 6 & 31 | 192;
          else if (0 == (4294901760 & s)) i[n++] = s >>> 12 & 15 | 224, i[n++] = s >>> 6 & 63 | 128;
          else {
            if (0 != (4292870144 & s)) continue;
            i[n++] = s >>> 18 & 7 | 240, i[n++] = s >>> 12 & 63 | 128, i[n++] = s >>> 6 & 63 | 128;
          }
          i[n++] = 63 & s | 128;
        } else i[n++] = s;
      }
      return i.slice ? i.slice(0, n) : i.subarray(0, n);
    };

  function s() {
    this.encoding = "utf-8";
  }
  s.prototype.encode = function(e, t) {
    return n(t && t.stream, "encode", "stream"), i(e);
  };
  var a = !o && "function" == typeof Blob && "function" == typeof URL && "function" == typeof URL.createObjectURL,
    u = ["utf-8", "utf8", "unicode-1-1-utf-8"],
    c = t;
  o ? c = function c(e, t) {
    return (e instanceof Buffer ? e : Buffer.from(e.buffer, e.byteOffset, e.byteLength)).toString(t);
  } : a && (c = function c(e) {
    try {
      return function(e) {
        var t;
        try {
          var r = new Blob([e], {
            type: "text/plain;charset=UTF-8"
          });
          t = URL.createObjectURL(r);
          var n = new XMLHttpRequest();
          return n.open("GET", t, !1), n.send(), n.responseText;
        } finally {
          t && URL.revokeObjectURL(t);
        }
      }(e);
    } catch (Kd) {
      Kd = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(Kd);
      return t(e);
    }
  });
  var l = "construct 'TextDecoder'",
    f = "".concat(r, " ").concat(l, ": the ");

  function h(e, t) {
    if (n(t && t.fatal, l, "fatal"), e = e || "utf-8", !(o ? Buffer.isEncoding(e) : -1 !== u.indexOf(e.toLowerCase()))) throw new RangeError("".concat(f, " encoding label provided ('").concat(e, "') is invalid."));
    this.encoding = e, this.fatal = !1, this.ignoreBOM = !1;
  }
  h.prototype.decode = function(e, t) {
    var r;
    return n(t && t.stream, "decode", "stream"), r = e instanceof Uint8Array ? e : e.buffer instanceof ArrayBuffer ? new Uint8Array(e.buffer) : new Uint8Array(e), c(r, this.encoding);
  }, e.TextEncoder = e.TextEncoder || s, e.TextDecoder = e.TextDecoder || h;
}("undefined" != typeof window ? window : ra);
var zh = {
  lazyCodeLoading: "requiredComponents",
  pages: [{
    path: "pages/index/index",
    style: {
      navigationBarTitleText: "首页",
      enablePullDownRefresh: !0
    }
  }, {
    path: "pages/cards/cards",
    style: {
      navigationBarTitleText: "卡包",
      enablePullDownRefresh: !0
    }
  }, {
    path: "pages/device/device",
    style: {
      navigationBarTitleText: "设备",
      enablePullDownRefresh: !0
    }
  }, {
    path: "pages/user/user",
    style: {
      navigationBarTitleText: "我的"
    }
  }, {
    path: "pages/keys-manager/keys-manager",
    style: {
      navigationBarTitleText: "密码管理"
    }
  }, {
    path: "pages/settings/settings",
    style: {
      navigationBarTitleText: ""
    }
  }, {
    path: "pages/help/help",
    style: {
      navigationBarTitleText: ""
    }
  }, {
    path: "pages/logs/logs",
    style: {
      navigationBarTitleText: ""
    }
  }, {
    path: "pages/support/support",
    style: {
      navigationBarTitleText: ""
    }
  }, {
    path: "pages/card-detail/card-detail",
    style: {
      navigationBarTitleText: ""
    }
  }, {
    path: "pages/write-phone/write-phone",
    style: {
      navigationBarTitleText: ""
    }
  }],
  globalStyle: {
    navigationBarTextStyle: "black",
    navigationBarTitleText: "uni-app",
    navigationBarBackgroundColor: "#F8F8F8",
    backgroundColor: "#F8F8F8",
    "app-plus": {
      background: "#efeff4"
    }
  },
  tabBar: {
    color: "#2c2c2c",
    selectedColor: "#3366FF",
    backgroundColor: "#ffffff",
    borderStyle: "white",
    list: [{
      pagePath: "pages/index/index",
      text: "首页",
      iconPath: "/static/tabbar/home.png",
      selectedIconPath: "/static/tabbar/home-selected.png"
    }, {
      pagePath: "pages/device/device",
      text: "设备",
      iconPath: "/static/tabbar/device.png",
      selectedIconPath: "/static/tabbar/device-selected.png"
    }, {
      pagePath: "pages/cards/cards",
      text: "卡包",
      iconPath: "/static/tabbar/cards.png",
      selectedIconPath: "/static/tabbar/cards-selected.png"
    }, {
      pagePath: "pages/user/user",
      text: "我的",
      iconPath: "/static/tabbar/user.png",
      selectedIconPath: "/static/tabbar/user-selected.png"
    }]
  },
  subPackages: [{
    root: "subPackage",
    name: "expert",
    pages: [{
      path: "reading/index",
      style: {
        navigationBarTitleText: "读卡片"
      }
    }]
  }],
  preloadRule: {
    "pages/index/index": {
      network: "all",
      packages: ["expert"]
    }
  }
};

function $h(e, t, r) {
  return e(r = {
    path: t,
    exports: {},
    require: function require(e, t) {
      return function() {
        throw new Error("Dynamic requires are not currently supported by @rollup/plugin-commonjs");
      }(null == t && r.path);
    }
  }, r.exports), r.exports;
}
var Dh = $h(function(e, t) {
    var r;
    e.exports = (r = r || function(e, t) {
      var r = Object.create || function() {
          function e() {}
          return function(t) {
            var r;
            return e.prototype = t, r = new e(), e.prototype = null, r;
          };
        }(),
        n = {},
        o = n.lib = {},
        i = o.Base = {
          extend: function extend(e) {
            var t = r(this);
            return e && t.mixIn(e), t.hasOwnProperty("init") && this.init !== t.init || (t.init = function() {
              t.$super.init.apply(this, arguments);
            }), t.init.prototype = t, t.$super = this, t;
          },
          create: function create() {
            var e = this.extend();
            return e.init.apply(e, arguments), e;
          },
          init: function init() {},
          mixIn: function mixIn(e) {
            for (var t in e) e.hasOwnProperty(t) && (this[t] = e[t]);
            e.hasOwnProperty("toString") && (this.toString = e.toString);
          },
          clone: function clone() {
            return this.init.prototype.extend(this);
          }
        },
        s = o.WordArray = i.extend({
          init: function init(e, t) {
            e = this.words = e || [], this.sigBytes = null != t ? t : 4 * e.length;
          },
          toString: function toString(e) {
            return (e || u).stringify(this);
          },
          concat: function concat(e) {
            var t = this.words,
              r = e.words,
              n = this.sigBytes,
              o = e.sigBytes;
            if (this.clamp(), n % 4)
              for (var i = 0; i < o; i++) {
                var s = r[i >>> 2] >>> 24 - i % 4 * 8 & 255;
                t[n + i >>> 2] |= s << 24 - (n + i) % 4 * 8;
              } else
                for (i = 0; i < o; i += 4) t[n + i >>> 2] = r[i >>> 2];
            return this.sigBytes += o, this;
          },
          clamp: function clamp() {
            var t = this.words,
              r = this.sigBytes;
            t[r >>> 2] &= 4294967295 << 32 - r % 4 * 8, t.length = e.ceil(r / 4);
          },
          clone: function clone() {
            var e = i.clone.call(this);
            return e.words = this.words.slice(0), e;
          },
          random: function random(t) {
            for (var r, n = [], o = function o(t) {
                var r = 987654321,
                  n = 4294967295;
                return function() {
                  var o = ((r = 36969 * (65535 & r) + (r >> 16) & n) << 16) + (t = 18e3 * (65535 & t) + (t >> 16) & n) & n;
                  return o /= 4294967296, (o += .5) * (e.random() > .5 ? 1 : -1);
                };
              }, i = 0; i < t; i += 4) {
              var a = o(4294967296 * (r || e.random()));
              r = 987654071 * a(), n.push(4294967296 * a() | 0);
            }
            return new s.init(n, t);
          }
        }),
        a = n.enc = {},
        u = a.Hex = {
          stringify: function stringify(e) {
            for (var t = e.words, r = e.sigBytes, n = [], o = 0; o < r; o++) {
              var i = t[o >>> 2] >>> 24 - o % 4 * 8 & 255;
              n.push((i >>> 4).toString(16)), n.push((15 & i).toString(16));
            }
            return n.join("");
          },
          parse: function parse(e) {
            for (var t = e.length, r = [], n = 0; n < t; n += 2) r[n >>> 3] |= parseInt(e.substr(n, 2), 16) << 24 - n % 8 * 4;
            return new s.init(r, t / 2);
          }
        },
        c = a.Latin1 = {
          stringify: function stringify(e) {
            for (var t = e.words, r = e.sigBytes, n = [], o = 0; o < r; o++) {
              var i = t[o >>> 2] >>> 24 - o % 4 * 8 & 255;
              n.push(String.fromCharCode(i));
            }
            return n.join("");
          },
          parse: function parse(e) {
            for (var t = e.length, r = [], n = 0; n < t; n++) r[n >>> 2] |= (255 & e.charCodeAt(n)) << 24 - n % 4 * 8;
            return new s.init(r, t);
          }
        },
        l = a.Utf8 = {
          stringify: function stringify(e) {
            try {
              return decodeURIComponent(escape(c.stringify(e)));
            } catch (t) {
              throw new Error("Malformed UTF-8 data");
            }
          },
          parse: function parse(e) {
            return c.parse(unescape(encodeURIComponent(e)));
          }
        },
        f = o.BufferedBlockAlgorithm = i.extend({
          reset: function reset() {
            this._data = new s.init(), this._nDataBytes = 0;
          },
          _append: function _append(e) {
            "string" == typeof e && (e = l.parse(e)), this._data.concat(e), this._nDataBytes += e.sigBytes;
          },
          _process: function _process(t) {
            var r = this._data,
              n = r.words,
              o = r.sigBytes,
              i = this.blockSize,
              a = o / (4 * i),
              u = (a = t ? e.ceil(a) : e.max((0 | a) - this._minBufferSize, 0)) * i,
              c = e.min(4 * u, o);
            if (u) {
              for (var l = 0; l < u; l += i) this._doProcessBlock(n, l);
              var f = n.splice(0, u);
              r.sigBytes -= c;
            }
            return new s.init(f, c);
          },
          clone: function clone() {
            var e = i.clone.call(this);
            return e._data = this._data.clone(), e;
          },
          _minBufferSize: 0
        });
      o.Hasher = f.extend({
        cfg: i.extend(),
        init: function init(e) {
          this.cfg = this.cfg.extend(e), this.reset();
        },
        reset: function reset() {
          f.reset.call(this), this._doReset();
        },
        update: function update(e) {
          return this._append(e), this._process(), this;
        },
        finalize: function finalize(e) {
          return e && this._append(e), this._doFinalize();
        },
        blockSize: 16,
        _createHelper: function _createHelper(e) {
          return function(t, r) {
            return new e.init(r).finalize(t);
          };
        },
        _createHmacHelper: function _createHmacHelper(e) {
          return function(t, r) {
            return new h.HMAC.init(e, r).finalize(t);
          };
        }
      });
      var h = n.algo = {};
      return n;
    }(Math), r);
  }),
  Fh = Dh,
  Nh = ($h(function(e, t) {
    var r;
    e.exports = (r = Fh, function(e) {
      var t = r,
        n = t.lib,
        o = n.WordArray,
        i = n.Hasher,
        s = t.algo,
        a = [];
      ! function() {
        for (var t = 0; t < 64; t++) a[t] = 4294967296 * e.abs(e.sin(t + 1)) | 0;
      }();
      var u = s.MD5 = i.extend({
        _doReset: function _doReset() {
          this._hash = new o.init([1732584193, 4023233417, 2562383102, 271733878]);
        },
        _doProcessBlock: function _doProcessBlock(e, t) {
          for (var r = 0; r < 16; r++) {
            var n = t + r,
              o = e[n];
            e[n] = 16711935 & (o << 8 | o >>> 24) | 4278255360 & (o << 24 | o >>> 8);
          }
          var i = this._hash.words,
            s = e[t + 0],
            u = e[t + 1],
            d = e[t + 2],
            p = e[t + 3],
            g = e[t + 4],
            m = e[t + 5],
            _ = e[t + 6],
            v = e[t + 7],
            y = e[t + 8],
            b = e[t + 9],
            w = e[t + 10],
            S = e[t + 11],
            k = e[t + 12],
            x = e[t + 13],
            E = e[t + 14],
            I = e[t + 15],
            A = i[0],
            T = i[1],
            O = i[2],
            C = i[3];
          A = c(A, T, O, C, s, 7, a[0]), C = c(C, A, T, O, u, 12, a[1]), O = c(O, C, A, T, d, 17, a[2]), T = c(T, O, C, A, p, 22, a[3]), A = c(A, T, O, C, g, 7, a[4]), C = c(C, A, T, O, m, 12, a[5]), O = c(O, C, A, T, _, 17, a[6]), T = c(T, O, C, A, v, 22, a[7]), A = c(A, T, O, C, y, 7, a[8]), C = c(C, A, T, O, b, 12, a[9]), O = c(O, C, A, T, w, 17, a[10]), T = c(T, O, C, A, S, 22, a[11]), A = c(A, T, O, C, k, 7, a[12]), C = c(C, A, T, O, x, 12, a[13]), O = c(O, C, A, T, E, 17, a[14]), A = l(A, T = c(T, O, C, A, I, 22, a[15]), O, C, u, 5, a[16]), C = l(C, A, T, O, _, 9, a[17]), O = l(O, C, A, T, S, 14, a[18]), T = l(T, O, C, A, s, 20, a[19]), A = l(A, T, O, C, m, 5, a[20]), C = l(C, A, T, O, w, 9, a[21]), O = l(O, C, A, T, I, 14, a[22]), T = l(T, O, C, A, g, 20, a[23]), A = l(A, T, O, C, b, 5, a[24]), C = l(C, A, T, O, E, 9, a[25]), O = l(O, C, A, T, p, 14, a[26]), T = l(T, O, C, A, y, 20, a[27]), A = l(A, T, O, C, x, 5, a[28]), C = l(C, A, T, O, d, 9, a[29]), O = l(O, C, A, T, v, 14, a[30]), A = f(A, T = l(T, O, C, A, k, 20, a[31]), O, C, m, 4, a[32]), C = f(C, A, T, O, y, 11, a[33]), O = f(O, C, A, T, S, 16, a[34]), T = f(T, O, C, A, E, 23, a[35]), A = f(A, T, O, C, u, 4, a[36]), C = f(C, A, T, O, g, 11, a[37]), O = f(O, C, A, T, v, 16, a[38]), T = f(T, O, C, A, w, 23, a[39]), A = f(A, T, O, C, x, 4, a[40]), C = f(C, A, T, O, s, 11, a[41]), O = f(O, C, A, T, p, 16, a[42]), T = f(T, O, C, A, _, 23, a[43]), A = f(A, T, O, C, b, 4, a[44]), C = f(C, A, T, O, k, 11, a[45]), O = f(O, C, A, T, I, 16, a[46]), A = h(A, T = f(T, O, C, A, d, 23, a[47]), O, C, s, 6, a[48]), C = h(C, A, T, O, v, 10, a[49]), O = h(O, C, A, T, E, 15, a[50]), T = h(T, O, C, A, m, 21, a[51]), A = h(A, T, O, C, k, 6, a[52]), C = h(C, A, T, O, p, 10, a[53]), O = h(O, C, A, T, w, 15, a[54]), T = h(T, O, C, A, u, 21, a[55]), A = h(A, T, O, C, y, 6, a[56]), C = h(C, A, T, O, I, 10, a[57]), O = h(O, C, A, T, _, 15, a[58]), T = h(T, O, C, A, x, 21, a[59]), A = h(A, T, O, C, g, 6, a[60]), C = h(C, A, T, O, S, 10, a[61]), O = h(O, C, A, T, d, 15, a[62]), T = h(T, O, C, A, b, 21, a[63]), i[0] = i[0] + A | 0, i[1] = i[1] + T | 0, i[2] = i[2] + O | 0, i[3] = i[3] + C | 0;
        },
        _doFinalize: function _doFinalize() {
          var t = this._data,
            r = t.words,
            n = 8 * this._nDataBytes,
            o = 8 * t.sigBytes;
          r[o >>> 5] |= 128 << 24 - o % 32;
          var i = e.floor(n / 4294967296),
            s = n;
          r[15 + (o + 64 >>> 9 << 4)] = 16711935 & (i << 8 | i >>> 24) | 4278255360 & (i << 24 | i >>> 8), r[14 + (o + 64 >>> 9 << 4)] = 16711935 & (s << 8 | s >>> 24) | 4278255360 & (s << 24 | s >>> 8), t.sigBytes = 4 * (r.length + 1), this._process();
          for (var a = this._hash, u = a.words, c = 0; c < 4; c++) {
            var l = u[c];
            u[c] = 16711935 & (l << 8 | l >>> 24) | 4278255360 & (l << 24 | l >>> 8);
          }
          return a;
        },
        clone: function clone() {
          var e = i.clone.call(this);
          return e._hash = this._hash.clone(), e;
        }
      });

      function c(e, t, r, n, o, i, s) {
        var a = e + (t & r | ~t & n) + o + s;
        return (a << i | a >>> 32 - i) + t;
      }

      function l(e, t, r, n, o, i, s) {
        var a = e + (t & n | r & ~n) + o + s;
        return (a << i | a >>> 32 - i) + t;
      }

      function f(e, t, r, n, o, i, s) {
        var a = e + (t ^ r ^ n) + o + s;
        return (a << i | a >>> 32 - i) + t;
      }

      function h(e, t, r, n, o, i, s) {
        var a = e + (r ^ (t | ~n)) + o + s;
        return (a << i | a >>> 32 - i) + t;
      }
      t.MD5 = i._createHelper(u), t.HmacMD5 = i._createHmacHelper(u);
    }(Math), r.MD5);
  }), $h(function(e, t) {
    var r, n, o;
    e.exports = (n = (r = Fh).lib.Base, o = r.enc.Utf8, void(r.algo.HMAC = n.extend({
      init: function init(e, t) {
        e = this._hasher = new e.init(), "string" == typeof t && (t = o.parse(t));
        var r = e.blockSize,
          n = 4 * r;
        t.sigBytes > n && (t = e.finalize(t)), t.clamp();
        for (var i = this._oKey = t.clone(), s = this._iKey = t.clone(), a = i.words, u = s.words, c = 0; c < r; c++) a[c] ^= 1549556828, u[c] ^= 909522486;
        i.sigBytes = s.sigBytes = n, this.reset();
      },
      reset: function reset() {
        var e = this._hasher;
        e.reset(), e.update(this._iKey);
      },
      update: function update(e) {
        return this._hasher.update(e), this;
      },
      finalize: function finalize(e) {
        var t = this._hasher,
          r = t.finalize(e);
        return t.reset(), t.finalize(this._oKey.clone().concat(r));
      }
    })));
  }), $h(function(e, t) {
    e.exports = Fh.HmacMD5;
  })),
  Mh = $h(function(e, t) {
    e.exports = Fh.enc.Utf8;
  }),
  qh = $h(function(e, t) {
    var r, n, o;
    e.exports = (o = (n = r = Fh).lib.WordArray, n.enc.Base64 = {
      stringify: function stringify(e) {
        var t = e.words,
          r = e.sigBytes,
          n = this._map;
        e.clamp();
        for (var o = [], i = 0; i < r; i += 3)
          for (var s = (t[i >>> 2] >>> 24 - i % 4 * 8 & 255) << 16 | (t[i + 1 >>> 2] >>> 24 - (i + 1) % 4 * 8 & 255) << 8 | t[i + 2 >>> 2] >>> 24 - (i + 2) % 4 * 8 & 255, a = 0; a < 4 && i + .75 * a < r; a++) o.push(n.charAt(s >>> 6 * (3 - a) & 63));
        var u = n.charAt(64);
        if (u)
          for (; o.length % 4;) o.push(u);
        return o.join("");
      },
      parse: function parse(e) {
        var t = e.length,
          r = this._map,
          n = this._reverseMap;
        if (!n) {
          n = this._reverseMap = [];
          for (var i = 0; i < r.length; i++) n[r.charCodeAt(i)] = i;
        }
        var s = r.charAt(64);
        if (s) {
          var a = e.indexOf(s); -
          1 !== a && (t = a);
        }
        return function(e, t, r) {
          for (var n = [], i = 0, s = 0; s < t; s++)
            if (s % 4) {
              var a = r[e.charCodeAt(s - 1)] << s % 4 * 2,
                u = r[e.charCodeAt(s)] >>> 6 - s % 4 * 2;
              n[i >>> 2] |= (a | u) << 24 - i % 4 * 8, i++;
            }
          return o.create(n, i);
        }(e, t, n);
      },
      _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="
    }, r.enc.Base64);
  });
var Wh = "uni_id_token",
  Hh = "uni_id_token_expired",
  Vh = "FUNCTION",
  Kh = "OBJECT",
  Zh = "CLIENT_DB";

function Jh(e) {
  return Object.prototype.toString.call(e).slice(8, -1).toLowerCase();
}

function Gh(e) {
  return "object" === Jh(e);
}

function Yh(e) {
  return "function" == typeof e;
}

function Qh(e) {
  return function() {
    try {
      return e.apply(e, arguments);
    } catch (t) {
      console.error(t);
    }
  };
}
var Xh = "NOT_PENDING";
var ed = /*#__PURE__*/ function() {
  function ed() {
    var _ref35 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
      e = _ref35.createPromise,
      _ref35$retryRule = _ref35.retryRule,
      t = _ref35$retryRule === void 0 ? "REJECTED" : _ref35$retryRule;
    _classCallCheck2(this, ed);
    this.createPromise = e, this.status = null, this.promise = null, this.retryRule = t;
  }
  _createClass2(ed, [{
    key: "needRetry",
    get: function get() {
      if (!this.status) return !0;
      switch (this.retryRule) {
        case "REJECTED":
          return "rejected" === this.status;
        case Xh:
          return "pending" !== this.status;
      }
    }
  }, {
    key: "exec",
    value: function exec() {
      var _this5 = this;
      return this.needRetry ? (this.status = "pending", this.promise = this.createPromise().then(function(e) {
        return _this5.status = "fulfilled", Promise.resolve(e);
      }, function(e) {
        return _this5.status = "rejected", Promise.reject(e);
      }), this.promise) : this.promise;
    }
  }]);
  return ed;
}();

function td(e) {
  return e && "string" == typeof e ? JSON.parse(e) : e;
}
var rd = td([]),
  nd = "mp-weixin";
td("");
var od = td('[{"provider":"aliyun","spaceName":"cu-cloud","spaceId":"mp-1dafb73f-97e3-46d8-af4a-3700235ab836","clientSecret":"8Z2btV9s8H4Y85Jajs2d/A==","endpoint":"https://api.next.bspapp.com"}]') || [];
var id = "";
try {
  id = "__UNI__9679241";
} catch (Kd) {}
var sd = {};

function ad(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var r, n;
  return r = sd, n = e, Object.prototype.hasOwnProperty.call(r, n) || (sd[e] = t), sd[e];
}
var ud = ["invoke", "success", "fail", "complete"],
  cd = ad("_globalUniCloudInterceptor");

function ld(e, t) {
  cd[e] || (cd[e] = {}), Gh(t) && Object.keys(t).forEach(function(r) {
    ud.indexOf(r) > -1 && function(e, t, r) {
      var n = cd[e][t];
      n || (n = cd[e][t] = []), -1 === n.indexOf(r) && Yh(r) && n.push(r);
    }(e, r, t[r]);
  });
}

function fd(e, t) {
  cd[e] || (cd[e] = {}), Gh(t) ? Object.keys(t).forEach(function(r) {
    ud.indexOf(r) > -1 && function(e, t, r) {
      var n = cd[e][t];
      if (!n) return;
      var o = n.indexOf(r);
      o > -1 && n.splice(o, 1);
    }(e, r, t[r]);
  }) : delete cd[e];
}

function hd(e, t) {
  return e && 0 !== e.length ? e.reduce(function(e, r) {
    return e.then(function() {
      return r(t);
    });
  }, Promise.resolve()) : Promise.resolve();
}

function dd(e, t) {
  return cd[e] && cd[e][t] || [];
}

function pd(e) {
  ld("callObject", e);
}
var gd = ad("_globalUniCloudListener"),
  md = "response",
  _d = "needLogin",
  vd = "refreshToken",
  yd = "clientdb",
  bd = "cloudfunction",
  wd = "cloudobject";

function Sd(e) {
  return gd[e] || (gd[e] = []), gd[e];
}

function kd(e, t) {
  var r = Sd(e);
  r.includes(t) || r.push(t);
}

function xd(e, t) {
  var r = Sd(e),
    n = r.indexOf(t); -
  1 !== n && r.splice(n, 1);
}

function Ed(e, t) {
  var r = Sd(e);
  for (var _n37 = 0; _n37 < r.length; _n37++)(0, r[_n37])(t);
}
var Id,
  Ad = !1;

function Td() {
  return Id || (Id = new Promise(function(e) {
    Ad && e(),
      function t() {
        if ("function" == typeof getCurrentPages) {
          var _t53 = getCurrentPages();
          _t53 && _t53[0] && (Ad = !0, e());
        }
        Ad || setTimeout(function() {
          t();
        }, 30);
      }();
  }), Id);
}

function Od(e) {
  var t = {};
  for (var r in e) {
    var _n38 = e[r];
    Yh(_n38) && (t[r] = Qh(_n38));
  }
  return t;
}
var Cd = /*#__PURE__*/ function(_Error) {
  _inherits2(Cd, _Error);
  var _super4 = _createSuper2(Cd);

  function Cd(e) {
    var _this6;
    _classCallCheck2(this, Cd);
    var t = e.message || e.errMsg || "unknown system error";
    _this6 = _super4.call(this, t), _this6.errMsg = t, _this6.code = _this6.errCode = e.code || e.errCode || "SYSTEM_ERROR", _this6.errSubject = _this6.subject = e.subject || e.errSubject, _this6.cause = e.cause, _this6.requestId = e.requestId;
    return _this6;
  }
  _createClass2(Cd, [{
    key: "toJson",
    value: function toJson() {
      var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      if (!(e >= 10)) return e++, {
        errCode: this.errCode,
        errMsg: this.errMsg,
        errSubject: this.errSubject,
        cause: this.cause && this.cause.toJson ? this.cause.toJson(e) : this.cause
      };
    }
  }]);
  return Cd;
}( /*#__PURE__*/ _wrapNativeSuper2(Error));
var Pd = {
  request: function request(e) {
    return ar.request(e);
  },
  uploadFile: function uploadFile(e) {
    return ar.uploadFile(e);
  },
  setStorageSync: function setStorageSync(e, t) {
    return ar.setStorageSync(e, t);
  },
  getStorageSync: function getStorageSync(e) {
    return ar.getStorageSync(e);
  },
  removeStorageSync: function removeStorageSync(e) {
    return ar.removeStorageSync(e);
  },
  clearStorageSync: function clearStorageSync() {
    return ar.clearStorageSync();
  },
  connectSocket: function connectSocket(e) {
    return ar.connectSocket(e);
  }
};

function Rd(e) {
  return e && Rd(e.__v_raw) || e;
}

function jd() {
  return {
    token: Pd.getStorageSync(Wh) || Pd.getStorageSync("uniIdToken"),
    tokenExpired: Pd.getStorageSync(Hh)
  };
}

function Ld() {
  var _ref36 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
    e = _ref36.token,
    t = _ref36.tokenExpired;
  e && Pd.setStorageSync(Wh, e), t && Pd.setStorageSync(Hh, t);
}
var Bd, Ud;

function zd() {
  return Bd || (Bd = sr.canIUse("getAppBaseInfo") && sr.canIUse("getDeviceInfo") ? _objectSpread2(_objectSpread2({}, ar.getAppBaseInfo()), ar.getDeviceInfo()) : ar.getSystemInfoSync()), Bd;
}

function $d() {
  var e, t;
  try {
    if (ar.getLaunchOptionsSync) {
      if (ar.getLaunchOptionsSync.toString().indexOf("not yet implemented") > -1) return;
      var _ar$getLaunchOptionsS = ar.getLaunchOptionsSync(),
        r = _ar$getLaunchOptionsS.scene,
        _n39 = _ar$getLaunchOptionsS.channel;
      e = _n39, t = r;
    }
  } catch (r) {}
  return {
    channel: e,
    scene: t
  };
}
var Dd = {};

function Fd() {
  var e = ar.getLocale && ar.getLocale() || "en";
  if (Ud) return _objectSpread2(_objectSpread2(_objectSpread2({}, Dd), Ud), {}, {
    locale: e,
    LOCALE: e
  });
  var t = zd(),
    r = t.deviceId,
    n = t.osName,
    o = t.uniPlatform,
    i = t.appId,
    s = ["appId", "appLanguage", "appName", "appVersion", "appVersionCode", "appWgtVersion", "browserName", "browserVersion", "deviceBrand", "deviceId", "deviceModel", "deviceType", "osName", "osVersion", "romName", "romVersion", "ua", "hostName", "hostVersion", "uniPlatform", "uniRuntimeVersion", "uniRuntimeVersionCode", "uniCompilerVersion", "uniCompilerVersionCode"];
  for (var _a13 in t) Object.hasOwnProperty.call(t, _a13) && -1 === s.indexOf(_a13) && delete t[_a13];
  return Ud = _objectSpread2(_objectSpread2({
    PLATFORM: o,
    OS: n,
    APPID: i,
    DEVICEID: r
  }, $d()), t), _objectSpread2(_objectSpread2(_objectSpread2({}, Dd), Ud), {}, {
    locale: e,
    LOCALE: e
  });
}
var Nd = function Nd(e, t) {
    var r = "";
    return Object.keys(e).sort().forEach(function(t) {
      e[t] && (r = r + "&" + t + "=" + e[t]);
    }), r = r.slice(1), Nh(r, t).toString();
  },
  Md = function Md(e, t) {
    return new Promise(function(r, n) {
      t(Object.assign(e, {
        complete: function complete(e) {
          e || (e = {});
          var t = e.data && e.data.header && e.data.header["x-serverless-request-id"] || e.header && e.header["request-id"];
          if (!e.statusCode || e.statusCode >= 400) {
            var _r131 = e.data && e.data.error && e.data.error.code || "SYS_ERR",
              _o27 = e.data && e.data.error && e.data.error.message || e.errMsg || "request:fail";
            return n(new Cd({
              code: _r131,
              message: _o27,
              requestId: t
            }));
          }
          var o = e.data;
          if (o.error) return n(new Cd({
            code: o.error.code,
            message: o.error.message,
            requestId: t
          }));
          o.result = o.data, o.requestId = t, delete o.data, r(o);
        }
      }));
    });
  },
  qd = function qd(e) {
    return qh.stringify(Mh.parse(e));
  },
  Wd = {
    init: function init(e) {
      var t = new( /*#__PURE__*/ function() {
          function _class3(e) {
            var _this7 = this;
            _classCallCheck2(this, _class3);
            ["spaceId", "clientSecret"].forEach(function(t) {
              if (!Object.prototype.hasOwnProperty.call(e, t)) throw new Error("".concat(t, " required"));
            }), this.config = Object.assign({}, {
              endpoint: 0 === e.spaceId.indexOf("mp-") ? "https://api.next.bspapp.com" : "https://api.bspapp.com"
            }, e), this.config.provider = "aliyun", this.config.requestUrl = this.config.endpoint + "/client", this.config.envType = this.config.envType || "public", this.config.accessTokenKey = "access_token_" + this.config.spaceId, this.adapter = Pd, this._getAccessTokenPromiseHub = new ed({
              createPromise: function createPromise() {
                return _this7.requestAuth(_this7.setupRequest({
                  method: "serverless.auth.user.anonymousAuthorize",
                  params: "{}"
                }, "auth")).then(function(e) {
                  if (!e.result || !e.result.accessToken) throw new Cd({
                    code: "AUTH_FAILED",
                    message: "获取accessToken失败"
                  });
                  _this7.setAccessToken(e.result.accessToken);
                });
              },
              retryRule: Xh
            });
          }
          _createClass2(_class3, [{
            key: "hasAccessToken",
            get: function get() {
              return !!this.accessToken;
            }
          }, {
            key: "setAccessToken",
            value: function setAccessToken(e) {
              this.accessToken = e;
            }
          }, {
            key: "requestWrapped",
            value: function requestWrapped(e) {
              return Md(e, this.adapter.request);
            }
          }, {
            key: "requestAuth",
            value: function requestAuth(e) {
              return this.requestWrapped(e);
            }
          }, {
            key: "request",
            value: function request(e, t) {
              var _this8 = this;
              return Promise.resolve().then(function() {
                return _this8.hasAccessToken ? t ? _this8.requestWrapped(e) : _this8.requestWrapped(e).catch(function(t) {
                  return new Promise(function(e, r) {
                    !t || "GATEWAY_INVALID_TOKEN" !== t.code && "InvalidParameter.InvalidToken" !== t.code ? r(t) : e();
                  }).then(function() {
                    return _this8.getAccessToken();
                  }).then(function() {
                    var t = _this8.rebuildRequest(e);
                    return _this8.request(t, !0);
                  });
                }) : _this8.getAccessToken().then(function() {
                  var t = _this8.rebuildRequest(e);
                  return _this8.request(t, !0);
                });
              });
            }
          }, {
            key: "rebuildRequest",
            value: function rebuildRequest(e) {
              var t = Object.assign({}, e);
              return t.data.token = this.accessToken, t.header["x-basement-token"] = this.accessToken, t.header["x-serverless-sign"] = Nd(t.data, this.config.clientSecret), t;
            }
          }, {
            key: "setupRequest",
            value: function setupRequest(e, t) {
              var r = Object.assign({}, e, {
                  spaceId: this.config.spaceId,
                  timestamp: Date.now()
                }),
                n = {
                  "Content-Type": "application/json"
                };
              return "auth" !== t && (r.token = this.accessToken, n["x-basement-token"] = this.accessToken), n["x-serverless-sign"] = Nd(r, this.config.clientSecret), {
                url: this.config.requestUrl,
                method: "POST",
                data: r,
                dataType: "json",
                header: n
              };
            }
          }, {
            key: "getAccessToken",
            value: function getAccessToken() {
              return this._getAccessTokenPromiseHub.exec();
            }
          }, {
            key: "authorize",
            value: function() {
              var _authorize = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee() {
                return _regeneratorRuntime2().wrap(function _callee$(_context3) {
                  while (1) switch (_context3.prev = _context3.next) {
                    case 0:
                      _context3.next = 2;
                      return this.getAccessToken();
                    case 2:
                    case "end":
                      return _context3.stop();
                  }
                }, _callee, this);
              }));

              function authorize() {
                return _authorize.apply(this, arguments);
              }
              return authorize;
            }()
          }, {
            key: "callFunction",
            value: function callFunction(e) {
              var t = {
                method: "serverless.function.runtime.invoke",
                params: JSON.stringify({
                  functionTarget: e.name,
                  functionArgs: e.data || {}
                })
              };
              return this.request(_objectSpread2(_objectSpread2({}, this.setupRequest(t)), {}, {
                timeout: e.timeout
              }));
            }
          }, {
            key: "getOSSUploadOptionsFromPath",
            value: function getOSSUploadOptionsFromPath(e) {
              var t = {
                method: "serverless.file.resource.generateProximalSign",
                params: JSON.stringify(e)
              };
              return this.request(this.setupRequest(t));
            }
          }, {
            key: "uploadFileToOSS",
            value: function uploadFileToOSS(_ref37) {
              var _this9 = this;
              var e = _ref37.url,
                t = _ref37.formData,
                r = _ref37.name,
                n = _ref37.filePath,
                o = _ref37.fileType,
                i = _ref37.onUploadProgress;
              return new Promise(function(s, a) {
                var u = _this9.adapter.uploadFile({
                  url: e,
                  formData: t,
                  name: r,
                  filePath: n,
                  fileType: o,
                  header: {
                    "X-OSS-server-side-encrpytion": "AES256"
                  },
                  success: function success(e) {
                    e && e.statusCode < 400 ? s(e) : a(new Cd({
                      code: "UPLOAD_FAILED",
                      message: "文件上传失败"
                    }));
                  },
                  fail: function fail(e) {
                    a(new Cd({
                      code: e.code || "UPLOAD_FAILED",
                      message: e.message || e.errMsg || "文件上传失败"
                    }));
                  }
                });
                "function" == typeof i && u && "function" == typeof u.onProgressUpdate && u.onProgressUpdate(function(e) {
                  i({
                    loaded: e.totalBytesSent,
                    total: e.totalBytesExpectedToSend
                  });
                });
              });
            }
          }, {
            key: "reportOSSUpload",
            value: function reportOSSUpload(e) {
              var t = {
                method: "serverless.file.resource.report",
                params: JSON.stringify(e)
              };
              return this.request(this.setupRequest(t));
            }
          }, {
            key: "uploadFile",
            value: function() {
              var _uploadFile = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee2(_ref38) {
                var e, t, _ref38$fileType, r, _ref38$cloudPathAsRea, n, o, i, s, a, u, c, l, f, h, d, p, g, m, _, _e52, v;
                return _regeneratorRuntime2().wrap(function _callee2$(_context4) {
                  while (1) switch (_context4.prev = _context4.next) {
                    case 0:
                      e = _ref38.filePath, t = _ref38.cloudPath, _ref38$fileType = _ref38.fileType, r = _ref38$fileType === void 0 ? "image" : _ref38$fileType, _ref38$cloudPathAsRea = _ref38.cloudPathAsRealPath, n = _ref38$cloudPathAsRea === void 0 ? !1 : _ref38$cloudPathAsRea, o = _ref38.onUploadProgress, i = _ref38.config;
                      if (!("string" !== Jh(t))) {
                        _context4.next = 3;
                        break;
                      }
                      throw new Cd({
                        code: "INVALID_PARAM",
                        message: "cloudPath必须为字符串类型"
                      });
                    case 3:
                      if (t = t.trim()) {
                        _context4.next = 5;
                        break;
                      }
                      throw new Cd({
                        code: "INVALID_PARAM",
                        message: "cloudPath不可为空"
                      });
                    case 5:
                      if (!/:\/\//.test(t)) {
                        _context4.next = 7;
                        break;
                      }
                      throw new Cd({
                        code: "INVALID_PARAM",
                        message: "cloudPath不合法"
                      });
                    case 7:
                      s = i && i.envType || this.config.envType;
                      if (!(n && ("/" !== t[0] && (t = "/" + t), t.indexOf("\\") > -1))) {
                        _context4.next = 10;
                        break;
                      }
                      throw new Cd({
                        code: "INVALID_PARAM",
                        message: "使用cloudPath作为路径时，cloudPath不可包含“\\”"
                      });
                    case 10:
                      _context4.next = 12;
                      return this.getOSSUploadOptionsFromPath({
                        env: s,
                        filename: n ? t.split("/").pop() : t,
                        fileId: n ? t : void 0
                      });
                    case 12:
                      a = _context4.sent.result;
                      u = "https://" + a.cdnDomain + "/" + a.ossPath;
                      c = a.securityToken;
                      l = a.accessKeyId;
                      f = a.signature;
                      h = a.host;
                      d = a.ossPath;
                      p = a.id;
                      g = a.policy;
                      m = a.ossCallbackUrl;
                      _ = {
                        "Cache-Control": "max-age=2592000",
                        "Content-Disposition": "attachment",
                        OSSAccessKeyId: l,
                        Signature: f,
                        host: h,
                        id: p,
                        key: d,
                        policy: g,
                        success_action_status: 200
                      };
                      if (c && (_["x-oss-security-token"] = c), m) {
                        _e52 = JSON.stringify({
                          callbackUrl: m,
                          callbackBody: JSON.stringify({
                            fileId: p,
                            spaceId: this.config.spaceId
                          }),
                          callbackBodyType: "application/json"
                        });
                        _.callback = qd(_e52);
                      }
                      v = {
                        url: "https://" + a.host,
                        formData: _,
                        fileName: "file",
                        name: "file",
                        filePath: e,
                        fileType: r
                      };
                      _context4.next = 27;
                      return this.uploadFileToOSS(Object.assign({}, v, {
                        onUploadProgress: o
                      }));
                    case 27:
                      if (!m) {
                        _context4.next = 29;
                        break;
                      }
                      return _context4.abrupt("return", {
                        success: !0,
                        filePath: e,
                        fileID: u
                      });
                    case 29:
                      _context4.next = 31;
                      return this.reportOSSUpload({
                        id: p
                      });
                    case 31:
                      if (!_context4.sent.success) {
                        _context4.next = 33;
                        break;
                      }
                      return _context4.abrupt("return", {
                        success: !0,
                        filePath: e,
                        fileID: u
                      });
                    case 33:
                      throw new Cd({
                        code: "UPLOAD_FAILED",
                        message: "文件上传失败"
                      });
                    case 34:
                    case "end":
                      return _context4.stop();
                  }
                }, _callee2, this);
              }));

              function uploadFile(_x) {
                return _uploadFile.apply(this, arguments);
              }
              return uploadFile;
            }()
          }, {
            key: "getTempFileURL",
            value: function getTempFileURL() {
              var _this10 = this;
              var _ref39 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
                e = _ref39.fileList;
              return new Promise(function(t, r) {
                Array.isArray(e) && 0 !== e.length || r(new Cd({
                  code: "INVALID_PARAM",
                  message: "fileList的元素必须是非空的字符串"
                })), _this10.getFileInfo({
                  fileList: e
                }).then(function(r) {
                  t({
                    fileList: e.map(function(e, t) {
                      var n = r.fileList[t];
                      return {
                        fileID: e,
                        tempFileURL: n && n.url || e
                      };
                    })
                  });
                });
              });
            }
          }, {
            key: "getFileInfo",
            value: function() {
              var _getFileInfo = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee3() {
                var _ref40,
                  e,
                  t,
                  _args5 = arguments;
                return _regeneratorRuntime2().wrap(function _callee3$(_context5) {
                  while (1) switch (_context5.prev = _context5.next) {
                    case 0:
                      _ref40 = _args5.length > 0 && _args5[0] !== undefined ? _args5[0] : {}, e = _ref40.fileList;
                      if (!(!Array.isArray(e) || 0 === e.length)) {
                        _context5.next = 3;
                        break;
                      }
                      throw new Cd({
                        code: "INVALID_PARAM",
                        message: "fileList的元素必须是非空的字符串"
                      });
                    case 3:
                      t = {
                        method: "serverless.file.resource.info",
                        params: JSON.stringify({
                          id: e.map(function(e) {
                            return e.split("?")[0];
                          }).join(",")
                        })
                      };
                      _context5.next = 6;
                      return this.request(this.setupRequest(t));
                    case 6:
                      _context5.t0 = _context5.sent.result;
                      return _context5.abrupt("return", {
                        fileList: _context5.t0
                      });
                    case 8:
                    case "end":
                      return _context5.stop();
                  }
                }, _callee3, this);
              }));

              function getFileInfo() {
                return _getFileInfo.apply(this, arguments);
              }
              return getFileInfo;
            }()
          }]);
          return _class3;
        }())(e),
        r = {
          signInAnonymously: function signInAnonymously() {
            return t.authorize();
          },
          getLoginState: function getLoginState() {
            return Promise.resolve(!1);
          }
        };
      return t.auth = function() {
        return r;
      }, t.customAuth = t.auth, t;
    }
  };
var Hd = "undefined" != typeof location && "http:" === location.protocol ? "http:" : "https:";
var Vd, Kd;
(Kd = Vd || (Vd = {})).local = "local", Kd.none = "none", Kd.session = "session";
var Zd = function Zd() {},
  Jd = $h(function(e, t) {
    var r;
    e.exports = (r = Fh, function(e) {
      var t = r,
        n = t.lib,
        o = n.WordArray,
        i = n.Hasher,
        s = t.algo,
        a = [],
        u = [];
      ! function() {
        function t(t) {
          for (var r = e.sqrt(t), n = 2; n <= r; n++)
            if (!(t % n)) return !1;
          return !0;
        }

        function r(e) {
          return 4294967296 * (e - (0 | e)) | 0;
        }
        for (var n = 2, o = 0; o < 64;) t(n) && (o < 8 && (a[o] = r(e.pow(n, .5))), u[o] = r(e.pow(n, 1 / 3)), o++), n++;
      }();
      var c = [],
        l = s.SHA256 = i.extend({
          _doReset: function _doReset() {
            this._hash = new o.init(a.slice(0));
          },
          _doProcessBlock: function _doProcessBlock(e, t) {
            for (var r = this._hash.words, n = r[0], o = r[1], i = r[2], s = r[3], a = r[4], l = r[5], f = r[6], h = r[7], d = 0; d < 64; d++) {
              if (d < 16) c[d] = 0 | e[t + d];
              else {
                var p = c[d - 15],
                  g = (p << 25 | p >>> 7) ^ (p << 14 | p >>> 18) ^ p >>> 3,
                  m = c[d - 2],
                  _ = (m << 15 | m >>> 17) ^ (m << 13 | m >>> 19) ^ m >>> 10;
                c[d] = g + c[d - 7] + _ + c[d - 16];
              }
              var v = n & o ^ n & i ^ o & i,
                y = (n << 30 | n >>> 2) ^ (n << 19 | n >>> 13) ^ (n << 10 | n >>> 22),
                b = h + ((a << 26 | a >>> 6) ^ (a << 21 | a >>> 11) ^ (a << 7 | a >>> 25)) + (a & l ^ ~a & f) + u[d] + c[d];
              h = f, f = l, l = a, a = s + b | 0, s = i, i = o, o = n, n = b + (y + v) | 0;
            }
            r[0] = r[0] + n | 0, r[1] = r[1] + o | 0, r[2] = r[2] + i | 0, r[3] = r[3] + s | 0, r[4] = r[4] + a | 0, r[5] = r[5] + l | 0, r[6] = r[6] + f | 0, r[7] = r[7] + h | 0;
          },
          _doFinalize: function _doFinalize() {
            var t = this._data,
              r = t.words,
              n = 8 * this._nDataBytes,
              o = 8 * t.sigBytes;
            return r[o >>> 5] |= 128 << 24 - o % 32, r[14 + (o + 64 >>> 9 << 4)] = e.floor(n / 4294967296), r[15 + (o + 64 >>> 9 << 4)] = n, t.sigBytes = 4 * r.length, this._process(), this._hash;
          },
          clone: function clone() {
            var e = i.clone.call(this);
            return e._hash = this._hash.clone(), e;
          }
        });
      t.SHA256 = i._createHelper(l), t.HmacSHA256 = i._createHmacHelper(l);
    }(Math), r.SHA256);
  }),
  Gd = Jd,
  Yd = $h(function(e, t) {
    e.exports = Fh.HmacSHA256;
  });
var Qd = function Qd() {
  var e;
  if (!Promise) {
    e = function e() {}, e.promise = {};
    var _t54 = function _t54() {
      throw new Cd({
        message: 'Your Node runtime does support ES6 Promises. Set "global.Promise" to your preferred implementation of promises.'
      });
    };
    return Object.defineProperty(e.promise, "then", {
      get: _t54
    }), Object.defineProperty(e.promise, "catch", {
      get: _t54
    }), e;
  }
  var t = new Promise(function(t, r) {
    e = function e(_e53, n) {
      return _e53 ? r(_e53) : t(n);
    };
  });
  return e.promise = t, e;
};

function Xd(e) {
  return void 0 === e;
}

function ep(e) {
  return "[object Null]" === Object.prototype.toString.call(e);
}

function tp() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "";
  return e.replace(/([\s\S]+)\s+(请前往云开发AI小助手查看问题：.*)/, "$1");
}

function rp() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 32;
  var t = "";
  for (var r = 0; r < e; r++) t += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".charAt(Math.floor(62 * Math.random()));
  return t;
}
var np;
! function(e) {
  e.WEB = "web", e.WX_MP = "wx_mp";
}(np || (np = {}));
var op = {
    adapter: null,
    runtime: void 0
  },
  ip = ["anonymousUuidKey"];
var sp = /*#__PURE__*/ function(_Zd) {
  _inherits2(sp, _Zd);
  var _super5 = _createSuper2(sp);

  function sp() {
    var _this11;
    _classCallCheck2(this, sp);
    _this11 = _super5.call(this), op.adapter.root.tcbObject || (op.adapter.root.tcbObject = {});
    return _this11;
  }
  _createClass2(sp, [{
    key: "setItem",
    value: function setItem(e, t) {
      op.adapter.root.tcbObject[e] = t;
    }
  }, {
    key: "getItem",
    value: function getItem(e) {
      return op.adapter.root.tcbObject[e];
    }
  }, {
    key: "removeItem",
    value: function removeItem(e) {
      delete op.adapter.root.tcbObject[e];
    }
  }, {
    key: "clear",
    value: function clear() {
      delete op.adapter.root.tcbObject;
    }
  }]);
  return sp;
}(Zd);

function ap(e, t) {
  switch (e) {
    case "local":
      return t.localStorage || new sp();
    case "none":
      return new sp();
    default:
      return t.sessionStorage || new sp();
  }
}
var up = /*#__PURE__*/ function() {
  function up(e) {
    _classCallCheck2(this, up);
    if (!this._storage) {
      this._persistence = op.adapter.primaryStorage || e.persistence, this._storage = ap(this._persistence, op.adapter);
      var _t55 = "access_token_".concat(e.env),
        r = "access_token_expire_".concat(e.env),
        _n40 = "refresh_token_".concat(e.env),
        _o28 = "anonymous_uuid_".concat(e.env),
        _i16 = "login_type_".concat(e.env),
        _s23 = "device_id",
        _a14 = "token_type_".concat(e.env),
        _u7 = "user_info_".concat(e.env);
      this.keys = {
        accessTokenKey: _t55,
        accessTokenExpireKey: r,
        refreshTokenKey: _n40,
        anonymousUuidKey: _o28,
        loginTypeKey: _i16,
        userInfoKey: _u7,
        deviceIdKey: _s23,
        tokenTypeKey: _a14
      };
    }
  }
  _createClass2(up, [{
    key: "updatePersistence",
    value: function updatePersistence(e) {
      if (e === this._persistence) return;
      var t = "local" === this._persistence;
      this._persistence = e;
      var r = ap(e, op.adapter);
      for (var _n41 in this.keys) {
        var _e54 = this.keys[_n41];
        if (t && ip.includes(_n41)) continue;
        var _o29 = this._storage.getItem(_e54);
        Xd(_o29) || ep(_o29) || (r.setItem(_e54, _o29), this._storage.removeItem(_e54));
      }
      this._storage = r;
    }
  }, {
    key: "setStore",
    value: function setStore(e, t, r) {
      if (!this._storage) return;
      var n = {
          version: r || "localCachev1",
          content: t
        },
        o = JSON.stringify(n);
      try {
        this._storage.setItem(e, o);
      } catch (i) {
        throw i;
      }
    }
  }, {
    key: "getStore",
    value: function getStore(e, t) {
      try {
        if (!this._storage) return;
      } catch (n) {
        return "";
      }
      t = t || "localCachev1";
      var r = this._storage.getItem(e);
      return r && r.indexOf(t) >= 0 ? JSON.parse(r).content : "";
    }
  }, {
    key: "removeStore",
    value: function removeStore(e) {
      this._storage.removeItem(e);
    }
  }]);
  return up;
}();
var cp = {},
  lp = {};

function fp(e) {
  return cp[e];
}
var hp = /*#__PURE__*/ _createClass2(function hp(e, t) {
    _classCallCheck2(this, hp);
    this.data = t || null, this.name = e;
  }),
  dp = /*#__PURE__*/ function(_hp) {
    _inherits2(dp, _hp);
    var _super6 = _createSuper2(dp);

    function dp(e, t) {
      var _this12;
      _classCallCheck2(this, dp);
      _this12 = _super6.call(this, "error", {
        error: e,
        data: t
      }), _this12.error = e;
      return _this12;
    }
    return _createClass2(dp);
  }(hp);
var pp = new( /*#__PURE__*/ function() {
  function _class4() {
    _classCallCheck2(this, _class4);
    this._listeners = {};
  }
  _createClass2(_class4, [{
    key: "on",
    value: function on(e, t) {
      return r = e, n = t, (o = this._listeners)[r] = o[r] || [], o[r].push(n), this;
      var r, n, o;
    }
  }, {
    key: "off",
    value: function off(e, t) {
      return function(e, t, r) {
        if (r && r[e]) {
          var _n42 = r[e].indexOf(t); -
          1 !== _n42 && r[e].splice(_n42, 1);
        }
      }(e, t, this._listeners), this;
    }
  }, {
    key: "fire",
    value: function fire(e, t) {
      if (e instanceof dp) return console.error(e.error), this;
      var r = "string" == typeof e ? new hp(e, t || {}) : e,
        n = r.name;
      if (this._listens(n)) {
        r.target = this;
        var _e55 = this._listeners[n] ? _toConsumableArray2(this._listeners[n]) : [];
        var _iterator10 = _createForOfIteratorHelper2(_e55),
          _step10;
        try {
          for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
            var _t56 = _step10.value;
            _t56.call(this, r);
          }
        } catch (err) {
          err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
          _iterator10.e(err);
        } finally {
          _iterator10.f();
        }
      }
      return this;
    }
  }, {
    key: "_listens",
    value: function _listens(e) {
      return this._listeners[e] && this._listeners[e].length > 0;
    }
  }]);
  return _class4;
}())();

function gp(e, t) {
  pp.on(e, t);
}

function mp(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  pp.fire(e, t);
}

function _p(e, t) {
  pp.off(e, t);
}
var vp = "loginStateChanged",
  yp = "loginStateExpire",
  bp = "loginTypeChanged",
  wp = "anonymousConverted",
  Sp = "refreshAccessToken";
var kp;
! function(e) {
  e.ANONYMOUS = "ANONYMOUS", e.WECHAT = "WECHAT", e.WECHAT_PUBLIC = "WECHAT-PUBLIC", e.WECHAT_OPEN = "WECHAT-OPEN", e.CUSTOM = "CUSTOM", e.EMAIL = "EMAIL", e.USERNAME = "USERNAME", e.NULL = "NULL";
}(kp || (kp = {}));
var xp = ["auth.getJwt", "auth.logout", "auth.signInWithTicket", "auth.signInAnonymously", "auth.signIn", "auth.fetchAccessTokenWithRefreshToken", "auth.signUpWithEmailAndPassword", "auth.activateEndUserMail", "auth.sendPasswordResetEmail", "auth.resetPasswordWithToken", "auth.isUsernameRegistered"],
  Ep = {
    "X-SDK-Version": "1.3.5"
  };

function Ip(e, t, r) {
  var n = e[t];
  e[t] = function(t) {
    var o = {},
      i = {};
    r.forEach(function(r) {
      var _r$call = r.call(e, t),
        n = _r$call.data,
        s = _r$call.headers;
      Object.assign(o, n), Object.assign(i, s);
    });
    var s = t.data;
    return s && function() {
      var e;
      if (e = s, "[object FormData]" !== Object.prototype.toString.call(e)) t.data = _objectSpread2(_objectSpread2({}, s), o);
      else
        for (var _t57 in o) s.append(_t57, o[_t57]);
    }(), t.headers = _objectSpread2(_objectSpread2({}, t.headers || {}), i), n.call(e, t);
  };
}

function Ap() {
  var e = Math.random().toString(16).slice(2);
  return {
    data: {
      seqId: e
    },
    headers: _objectSpread2(_objectSpread2({}, Ep), {}, {
      "x-seqid": e
    })
  };
}
var Tp = {};

function Op(e) {
  return Tp[e];
}
var Cp = /*#__PURE__*/ function() {
    function Cp(e) {
      _classCallCheck2(this, Cp);
      this.config = e, this._cache = fp(e.env), this._request = Op(e.env);
    }
    _createClass2(Cp, [{
      key: "setRefreshToken",
      value: function setRefreshToken(e) {
        var _this$_cache$keys = this._cache.keys,
          t = _this$_cache$keys.accessTokenKey,
          r = _this$_cache$keys.accessTokenExpireKey,
          n = _this$_cache$keys.refreshTokenKey;
        this._cache.removeStore(t), this._cache.removeStore(r), this._cache.setStore(n, e);
      }
    }, {
      key: "setAccessToken",
      value: function setAccessToken(e, t) {
        var _this$_cache$keys2 = this._cache.keys,
          r = _this$_cache$keys2.accessTokenKey,
          n = _this$_cache$keys2.accessTokenExpireKey;
        this._cache.setStore(r, e), this._cache.setStore(n, t);
      }
    }, {
      key: "refreshUserInfo",
      value: function() {
        var _refreshUserInfo = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee4() {
          var _yield$this$_request$, e;
          return _regeneratorRuntime2().wrap(function _callee4$(_context6) {
            while (1) switch (_context6.prev = _context6.next) {
              case 0:
                _context6.next = 2;
                return this._request.send("auth.getUserInfo", {});
              case 2:
                _yield$this$_request$ = _context6.sent;
                e = _yield$this$_request$.data;
                return _context6.abrupt("return", (this.setLocalUserInfo(e), e));
              case 5:
              case "end":
                return _context6.stop();
            }
          }, _callee4, this);
        }));

        function refreshUserInfo() {
          return _refreshUserInfo.apply(this, arguments);
        }
        return refreshUserInfo;
      }()
    }, {
      key: "setLocalUserInfo",
      value: function setLocalUserInfo(e) {
        var t = this._cache.keys.userInfoKey;
        this._cache.setStore(t, e);
      }
    }]);
    return Cp;
  }(),
  Pp = /*#__PURE__*/ function() {
    function Pp(e) {
      _classCallCheck2(this, Pp);
      if (!e) throw new Cd({
        code: "PARAM_ERROR",
        message: "envId is not defined"
      });
      this._cache = fp(e);
      var _this$_cache$keys3 = this._cache.keys,
        t = _this$_cache$keys3.refreshTokenKey,
        r = _this$_cache$keys3.accessTokenKey,
        n = _this$_cache$keys3.accessTokenExpireKey,
        o = this._cache.getStore(t),
        i = this._cache.getStore(r),
        s = this._cache.getStore(n);
      this.credential = {
        refreshToken: o,
        accessToken: i,
        accessTokenExpire: s
      }, this.user = new( /*#__PURE__*/ function() {
        function _class5(e) {
          _classCallCheck2(this, _class5);
          if (!e) throw new Cd({
            code: "PARAM_ERROR",
            message: "envId is not defined"
          });
          this._envId = e, this._cache = fp(this._envId), this._request = Op(this._envId), this.setUserInfo();
        }
        _createClass2(_class5, [{
          key: "linkWithTicket",
          value: function linkWithTicket(e) {
            if ("string" != typeof e) throw new Cd({
              code: "PARAM_ERROR",
              message: "ticket must be string"
            });
            return this._request.send("auth.linkWithTicket", {
              ticket: e
            });
          }
        }, {
          key: "linkWithRedirect",
          value: function linkWithRedirect(e) {
            e.signInWithRedirect();
          }
        }, {
          key: "updatePassword",
          value: function updatePassword(e, t) {
            return this._request.send("auth.updatePassword", {
              oldPassword: t,
              newPassword: e
            });
          }
        }, {
          key: "updateEmail",
          value: function updateEmail(e) {
            return this._request.send("auth.updateEmail", {
              newEmail: e
            });
          }
        }, {
          key: "updateUsername",
          value: function updateUsername(e) {
            if ("string" != typeof e) throw new Cd({
              code: "PARAM_ERROR",
              message: "username must be a string"
            });
            return this._request.send("auth.updateUsername", {
              username: e
            });
          }
        }, {
          key: "getLinkedUidList",
          value: function() {
            var _getLinkedUidList = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee5() {
              var _yield$this$_request$2, e, t, r;
              return _regeneratorRuntime2().wrap(function _callee5$(_context7) {
                while (1) switch (_context7.prev = _context7.next) {
                  case 0:
                    _context7.next = 2;
                    return this._request.send("auth.getLinkedUidList", {});
                  case 2:
                    _yield$this$_request$2 = _context7.sent;
                    e = _yield$this$_request$2.data;
                    t = !1;
                    r = e.users;
                    return _context7.abrupt("return", (r.forEach(function(e) {
                      e.wxOpenId && e.wxPublicId && (t = !0);
                    }), {
                      users: r,
                      hasPrimaryUid: t
                    }));
                  case 7:
                  case "end":
                    return _context7.stop();
                }
              }, _callee5, this);
            }));

            function getLinkedUidList() {
              return _getLinkedUidList.apply(this, arguments);
            }
            return getLinkedUidList;
          }()
        }, {
          key: "setPrimaryUid",
          value: function setPrimaryUid(e) {
            return this._request.send("auth.setPrimaryUid", {
              uid: e
            });
          }
        }, {
          key: "unlink",
          value: function unlink(e) {
            return this._request.send("auth.unlink", {
              platform: e
            });
          }
        }, {
          key: "update",
          value: function() {
            var _update = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee6(e) {
              var t, r, n, o, i, s, _yield$this$_request$3, a;
              return _regeneratorRuntime2().wrap(function _callee6$(_context8) {
                while (1) switch (_context8.prev = _context8.next) {
                  case 0:
                    t = e.nickName;
                    r = e.gender;
                    n = e.avatarUrl;
                    o = e.province;
                    i = e.country;
                    s = e.city;
                    _context8.next = 8;
                    return this._request.send("auth.updateUserInfo", {
                      nickName: t,
                      gender: r,
                      avatarUrl: n,
                      province: o,
                      country: i,
                      city: s
                    });
                  case 8:
                    _yield$this$_request$3 = _context8.sent;
                    a = _yield$this$_request$3.data;
                    this.setLocalUserInfo(a);
                  case 11:
                  case "end":
                    return _context8.stop();
                }
              }, _callee6, this);
            }));

            function update(_x2) {
              return _update.apply(this, arguments);
            }
            return update;
          }()
        }, {
          key: "refresh",
          value: function() {
            var _refresh = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee7() {
              var e;
              return _regeneratorRuntime2().wrap(function _callee7$(_context9) {
                while (1) switch (_context9.prev = _context9.next) {
                  case 0:
                    _context9.next = 2;
                    return this._request.oauth.getUserInfo();
                  case 2:
                    e = _context9.sent;
                    return _context9.abrupt("return", (this.setLocalUserInfo(e), e));
                  case 4:
                  case "end":
                    return _context9.stop();
                }
              }, _callee7, this);
            }));

            function refresh() {
              return _refresh.apply(this, arguments);
            }
            return refresh;
          }()
        }, {
          key: "setUserInfo",
          value: function setUserInfo() {
            var _this13 = this;
            var e = this._cache.keys.userInfoKey,
              t = this._cache.getStore(e);
            ["uid", "loginType", "openid", "wxOpenId", "wxPublicId", "unionId", "qqMiniOpenId", "email", "hasPassword", "customUserId", "nickName", "gender", "avatarUrl"].forEach(function(e) {
              _this13[e] = t[e];
            }), this.location = {
              country: t.country,
              province: t.province,
              city: t.city
            };
          }
        }, {
          key: "setLocalUserInfo",
          value: function setLocalUserInfo(e) {
            var t = this._cache.keys.userInfoKey;
            this._cache.setStore(t, e), this.setUserInfo();
          }
        }]);
        return _class5;
      }())(e);
    }
    _createClass2(Pp, [{
      key: "isAnonymousAuth",
      get: function get() {
        return this.loginType === kp.ANONYMOUS;
      }
    }, {
      key: "isCustomAuth",
      get: function get() {
        return this.loginType === kp.CUSTOM;
      }
    }, {
      key: "isWeixinAuth",
      get: function get() {
        return this.loginType === kp.WECHAT || this.loginType === kp.WECHAT_OPEN || this.loginType === kp.WECHAT_PUBLIC;
      }
    }, {
      key: "loginType",
      get: function get() {
        return this._cache.getStore(this._cache.keys.loginTypeKey);
      }
    }]);
    return Pp;
  }(),
  Rp = /*#__PURE__*/ function(_Cp) {
    _inherits2(Rp, _Cp);
    var _super7 = _createSuper2(Rp);

    function Rp() {
      _classCallCheck2(this, Rp);
      return _super7.apply(this, arguments);
    }
    _createClass2(Rp, [{
      key: "signIn",
      value: function() {
        var _signIn = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee8() {
          var e;
          return _regeneratorRuntime2().wrap(function _callee8$(_context10) {
            while (1) switch (_context10.prev = _context10.next) {
              case 0:
                this._cache.updatePersistence("local");
                _context10.next = 3;
                return this._request.oauth.getAccessToken();
              case 3:
                mp(vp);
                mp(bp, {
                  env: this.config.env,
                  loginType: kp.ANONYMOUS,
                  persistence: "local"
                });
                e = new Pp(this.config.env);
                _context10.next = 8;
                return e.user.refresh();
              case 8:
                return _context10.abrupt("return", e);
              case 9:
              case "end":
                return _context10.stop();
            }
          }, _callee8, this);
        }));

        function signIn() {
          return _signIn.apply(this, arguments);
        }
        return signIn;
      }()
    }, {
      key: "linkAndRetrieveDataWithTicket",
      value: function() {
        var _linkAndRetrieveDataWithTicket = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee9(e) {
          var _this$_cache$keys4, t, r, n, o, i;
          return _regeneratorRuntime2().wrap(function _callee9$(_context11) {
            while (1) switch (_context11.prev = _context11.next) {
              case 0:
                _this$_cache$keys4 = this._cache.keys;
                t = _this$_cache$keys4.anonymousUuidKey;
                r = _this$_cache$keys4.refreshTokenKey;
                n = this._cache.getStore(t);
                o = this._cache.getStore(r);
                _context11.next = 7;
                return this._request.send("auth.linkAndRetrieveDataWithTicket", {
                  anonymous_uuid: n,
                  refresh_token: o,
                  ticket: e
                });
              case 7:
                i = _context11.sent;
                if (!i.refresh_token) {
                  _context11.next = 16;
                  break;
                }
                this._clearAnonymousUUID();
                this.setRefreshToken(i.refresh_token);
                _context11.next = 13;
                return this._request.refreshAccessToken();
              case 13:
                mp(wp, {
                  env: this.config.env
                });
                mp(bp, {
                  loginType: kp.CUSTOM,
                  persistence: "local"
                });
                return _context11.abrupt("return", {
                  credential: {
                    refreshToken: i.refresh_token
                  }
                });
              case 16:
                throw new Cd({
                  message: "匿名转化失败"
                });
              case 17:
              case "end":
                return _context11.stop();
            }
          }, _callee9, this);
        }));

        function linkAndRetrieveDataWithTicket(_x3) {
          return _linkAndRetrieveDataWithTicket.apply(this, arguments);
        }
        return linkAndRetrieveDataWithTicket;
      }()
    }, {
      key: "_setAnonymousUUID",
      value: function _setAnonymousUUID(e) {
        var _this$_cache$keys5 = this._cache.keys,
          t = _this$_cache$keys5.anonymousUuidKey,
          r = _this$_cache$keys5.loginTypeKey;
        this._cache.removeStore(t), this._cache.setStore(t, e), this._cache.setStore(r, kp.ANONYMOUS);
      }
    }, {
      key: "_clearAnonymousUUID",
      value: function _clearAnonymousUUID() {
        this._cache.removeStore(this._cache.keys.anonymousUuidKey);
      }
    }]);
    return Rp;
  }(Cp),
  jp = /*#__PURE__*/ function(_Cp2) {
    _inherits2(jp, _Cp2);
    var _super8 = _createSuper2(jp);

    function jp() {
      _classCallCheck2(this, jp);
      return _super8.apply(this, arguments);
    }
    _createClass2(jp, [{
      key: "signIn",
      value: function() {
        var _signIn2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee10(e) {
          var t, r;
          return _regeneratorRuntime2().wrap(function _callee10$(_context12) {
            while (1) switch (_context12.prev = _context12.next) {
              case 0:
                if (!("string" != typeof e)) {
                  _context12.next = 2;
                  break;
                }
                throw new Cd({
                  code: "PARAM_ERROR",
                  message: "ticket must be a string"
                });
              case 2:
                t = this._cache.keys.refreshTokenKey;
                _context12.next = 5;
                return this._request.send("auth.signInWithTicket", {
                  ticket: e,
                  refresh_token: this._cache.getStore(t) || ""
                });
              case 5:
                r = _context12.sent;
                if (!r.refresh_token) {
                  _context12.next = 15;
                  break;
                }
                this.setRefreshToken(r.refresh_token);
                _context12.next = 10;
                return this._request.refreshAccessToken();
              case 10:
                mp(vp);
                mp(bp, {
                  env: this.config.env,
                  loginType: kp.CUSTOM,
                  persistence: this.config.persistence
                });
                _context12.next = 14;
                return this.refreshUserInfo();
              case 14:
                return _context12.abrupt("return", new Pp(this.config.env));
              case 15:
                throw new Cd({
                  message: "自定义登录失败"
                });
              case 16:
              case "end":
                return _context12.stop();
            }
          }, _callee10, this);
        }));

        function signIn(_x4) {
          return _signIn2.apply(this, arguments);
        }
        return signIn;
      }()
    }]);
    return jp;
  }(Cp),
  Lp = /*#__PURE__*/ function(_Cp3) {
    _inherits2(Lp, _Cp3);
    var _super9 = _createSuper2(Lp);

    function Lp() {
      _classCallCheck2(this, Lp);
      return _super9.apply(this, arguments);
    }
    _createClass2(Lp, [{
      key: "signIn",
      value: function() {
        var _signIn3 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee11(e, t) {
          var r, n, o, i, s;
          return _regeneratorRuntime2().wrap(function _callee11$(_context13) {
            while (1) switch (_context13.prev = _context13.next) {
              case 0:
                if (!("string" != typeof e)) {
                  _context13.next = 2;
                  break;
                }
                throw new Cd({
                  code: "PARAM_ERROR",
                  message: "email must be a string"
                });
              case 2:
                r = this._cache.keys.refreshTokenKey;
                _context13.next = 5;
                return this._request.send("auth.signIn", {
                  loginType: "EMAIL",
                  email: e,
                  password: t,
                  refresh_token: this._cache.getStore(r) || ""
                });
              case 5:
                n = _context13.sent;
                o = n.refresh_token;
                i = n.access_token;
                s = n.access_token_expire;
                if (!o) {
                  _context13.next = 22;
                  break;
                }
                this.setRefreshToken(o);
                if (!(i && s)) {
                  _context13.next = 15;
                  break;
                }
                this.setAccessToken(i, s);
                _context13.next = 17;
                break;
              case 15:
                _context13.next = 17;
                return this._request.refreshAccessToken();
              case 17:
                _context13.next = 19;
                return this.refreshUserInfo();
              case 19:
                mp(vp);
                mp(bp, {
                  env: this.config.env,
                  loginType: kp.EMAIL,
                  persistence: this.config.persistence
                });
                return _context13.abrupt("return", new Pp(this.config.env));
              case 22:
                throw n.code ? new Cd({
                  code: n.code,
                  message: "\u90AE\u7BB1\u767B\u5F55\u5931\u8D25: ".concat(n.message)
                }) : new Cd({
                  message: "邮箱登录失败"
                });
              case 23:
              case "end":
                return _context13.stop();
            }
          }, _callee11, this);
        }));

        function signIn(_x5, _x6) {
          return _signIn3.apply(this, arguments);
        }
        return signIn;
      }()
    }, {
      key: "activate",
      value: function() {
        var _activate = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee12(e) {
          return _regeneratorRuntime2().wrap(function _callee12$(_context14) {
            while (1) switch (_context14.prev = _context14.next) {
              case 0:
                return _context14.abrupt("return", this._request.send("auth.activateEndUserMail", {
                  token: e
                }));
              case 1:
              case "end":
                return _context14.stop();
            }
          }, _callee12, this);
        }));

        function activate(_x7) {
          return _activate.apply(this, arguments);
        }
        return activate;
      }()
    }, {
      key: "resetPasswordWithToken",
      value: function() {
        var _resetPasswordWithToken = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee13(e, t) {
          return _regeneratorRuntime2().wrap(function _callee13$(_context15) {
            while (1) switch (_context15.prev = _context15.next) {
              case 0:
                return _context15.abrupt("return", this._request.send("auth.resetPasswordWithToken", {
                  token: e,
                  newPassword: t
                }));
              case 1:
              case "end":
                return _context15.stop();
            }
          }, _callee13, this);
        }));

        function resetPasswordWithToken(_x8, _x9) {
          return _resetPasswordWithToken.apply(this, arguments);
        }
        return resetPasswordWithToken;
      }()
    }]);
    return Lp;
  }(Cp),
  Bp = /*#__PURE__*/ function(_Cp4) {
    _inherits2(Bp, _Cp4);
    var _super10 = _createSuper2(Bp);

    function Bp() {
      _classCallCheck2(this, Bp);
      return _super10.apply(this, arguments);
    }
    _createClass2(Bp, [{
      key: "signIn",
      value: function() {
        var _signIn4 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee14(e, t) {
          var r, n, o, i, s;
          return _regeneratorRuntime2().wrap(function _callee14$(_context16) {
            while (1) switch (_context16.prev = _context16.next) {
              case 0:
                if (!("string" != typeof e)) {
                  _context16.next = 2;
                  break;
                }
                throw new Cd({
                  code: "PARAM_ERROR",
                  message: "username must be a string"
                });
              case 2:
                "string" != typeof t && (t = "", console.warn("password is empty"));
                r = this._cache.keys.refreshTokenKey;
                _context16.next = 6;
                return this._request.send("auth.signIn", {
                  loginType: kp.USERNAME,
                  username: e,
                  password: t,
                  refresh_token: this._cache.getStore(r) || ""
                });
              case 6:
                n = _context16.sent;
                o = n.refresh_token;
                i = n.access_token_expire;
                s = n.access_token;
                if (!o) {
                  _context16.next = 23;
                  break;
                }
                this.setRefreshToken(o);
                if (!(s && i)) {
                  _context16.next = 16;
                  break;
                }
                this.setAccessToken(s, i);
                _context16.next = 18;
                break;
              case 16:
                _context16.next = 18;
                return this._request.refreshAccessToken();
              case 18:
                _context16.next = 20;
                return this.refreshUserInfo();
              case 20:
                mp(vp);
                mp(bp, {
                  env: this.config.env,
                  loginType: kp.USERNAME,
                  persistence: this.config.persistence
                });
                return _context16.abrupt("return", new Pp(this.config.env));
              case 23:
                throw n.code ? new Cd({
                  code: n.code,
                  message: "\u7528\u6237\u540D\u5BC6\u7801\u767B\u5F55\u5931\u8D25: ".concat(n.message)
                }) : new Cd({
                  message: "用户名密码登录失败"
                });
              case 24:
              case "end":
                return _context16.stop();
            }
          }, _callee14, this);
        }));

        function signIn(_x10, _x11) {
          return _signIn4.apply(this, arguments);
        }
        return signIn;
      }()
    }]);
    return Bp;
  }(Cp);
var Up = function Up(e, t) {
    t = t || Qd();
    var r = Op(this.config.env),
      n = e.cloudPath,
      o = e.filePath,
      i = e.onUploadProgress,
      _e$fileType = e.fileType,
      s = _e$fileType === void 0 ? "image" : _e$fileType;
    return r.send("storage.getUploadMetadata", {
      path: n
    }).then(function(e) {
      var _e$data = e.data,
        a = _e$data.url,
        u = _e$data.authorization,
        c = _e$data.token,
        l = _e$data.fileId,
        f = _e$data.cosFileId,
        h = e.requestId,
        d = {
          key: n,
          signature: u,
          "x-cos-meta-fileid": f,
          success_action_status: "201",
          "x-cos-security-token": c
        };
      r.upload({
        url: a,
        data: d,
        file: o,
        name: n,
        fileType: s,
        onUploadProgress: i
      }).then(function(e) {
        201 === e.statusCode ? t(null, {
          fileID: l,
          requestId: h
        }) : t(new Cd({
          code: "STORAGE_REQUEST_FAIL",
          message: "STORAGE_REQUEST_FAIL: ".concat(e.data)
        }));
      }).catch(function(e) {
        t(e);
      });
    }).catch(function(e) {
      t(e);
    }), t.promise;
  },
  zp = function zp(e, t) {
    t = t || Qd();
    var r = Op(this.config.env),
      n = e.cloudPath;
    return r.send("storage.getUploadMetadata", {
      path: n
    }).then(function(e) {
      t(null, e);
    }).catch(function(e) {
      t(e);
    }), t.promise;
  },
  $p = function $p(_ref41, t) {
    var e = _ref41.fileList;
    if (t = t || Qd(), !e || !Array.isArray(e)) return {
      code: "INVALID_PARAM",
      message: "fileList必须是非空的数组"
    };
    var _iterator11 = _createForOfIteratorHelper2(e),
      _step11;
    try {
      for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
        var _n43 = _step11.value;
        if (!_n43 || "string" != typeof _n43) return {
          code: "INVALID_PARAM",
          message: "fileList的元素必须是非空的字符串"
        };
      }
    } catch (err) {
      err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
      _iterator11.e(err);
    } finally {
      _iterator11.f();
    }
    var r = {
      fileid_list: e
    };
    return Op(this.config.env).send("storage.batchDeleteFile", r).then(function(e) {
      e.code ? t(null, e) : t(null, {
        fileList: e.data.delete_list,
        requestId: e.requestId
      });
    }).catch(function(e) {
      t(e);
    }), t.promise;
  },
  Dp = function Dp(_ref42, t) {
    var e = _ref42.fileList;
    t = t || Qd(), e && Array.isArray(e) || t(null, {
      code: "INVALID_PARAM",
      message: "fileList必须是非空的数组"
    });
    var r = [];
    var _iterator12 = _createForOfIteratorHelper2(e),
      _step12;
    try {
      for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
        var _o30 = _step12.value;
        "object" == _typeof2(_o30) ? (_o30.hasOwnProperty("fileID") && _o30.hasOwnProperty("maxAge") || t(null, {
          code: "INVALID_PARAM",
          message: "fileList的元素必须是包含fileID和maxAge的对象"
        }), r.push({
          fileid: _o30.fileID,
          max_age: _o30.maxAge
        })) : "string" == typeof _o30 ? r.push({
          fileid: _o30
        }) : t(null, {
          code: "INVALID_PARAM",
          message: "fileList的元素必须是字符串"
        });
      }
    } catch (err) {
      err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
      _iterator12.e(err);
    } finally {
      _iterator12.f();
    }
    var n = {
      file_list: r
    };
    return Op(this.config.env).send("storage.batchGetDownloadUrl", n).then(function(e) {
      e.code ? t(null, e) : t(null, {
        fileList: e.data.download_list,
        requestId: e.requestId
      });
    }).catch(function(e) {
      t(e);
    }), t.promise;
  },
  Fp = /*#__PURE__*/ function() {
    var _ref44 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee15(_ref43, t) {
      var e, r, n, o;
      return _regeneratorRuntime2().wrap(function _callee15$(_context17) {
        while (1) switch (_context17.prev = _context17.next) {
          case 0:
            e = _ref43.fileID;
            _context17.next = 3;
            return Dp.call(this, {
              fileList: [{
                fileID: e,
                maxAge: 600
              }]
            });
          case 3:
            r = _context17.sent.fileList[0];
            if (!("SUCCESS" !== r.code)) {
              _context17.next = 6;
              break;
            }
            return _context17.abrupt("return", t ? t(r) : new Promise(function(e) {
              e(r);
            }));
          case 6:
            n = Op(this.config.env);
            o = r.download_url;
            if (!(o = encodeURI(o), !t)) {
              _context17.next = 10;
              break;
            }
            return _context17.abrupt("return", n.download({
              url: o
            }));
          case 10:
            _context17.t0 = t;
            _context17.next = 13;
            return n.download({
              url: o
            });
          case 13:
            _context17.t1 = _context17.sent;
            (0, _context17.t0)(_context17.t1);
          case 15:
          case "end":
            return _context17.stop();
        }
      }, _callee15, this);
    }));
    return function Fp(_x12, _x13) {
      return _ref44.apply(this, arguments);
    };
  }(),
  Np = function Np(_ref45, s) {
    var e = _ref45.name,
      t = _ref45.data,
      r = _ref45.query,
      n = _ref45.parse,
      o = _ref45.search,
      i = _ref45.timeout;
    var a = s || Qd();
    var u;
    try {
      u = t ? JSON.stringify(t) : "";
    } catch (l) {
      return Promise.reject(l);
    }
    if (!e) return Promise.reject(new Cd({
      code: "PARAM_ERROR",
      message: "函数名不能为空"
    }));
    var c = {
      inQuery: r,
      parse: n,
      search: o,
      function_name: e,
      request_data: u
    };
    return Op(this.config.env).send("functions.invokeFunction", c, {
      timeout: i
    }).then(function(e) {
      if (e.code) a(null, e);
      else {
        var _r132 = e.data.response_data;
        if (n) a(null, {
          result: _r132,
          requestId: e.requestId
        });
        else try {
          _r132 = JSON.parse(e.data.response_data), a(null, {
            result: _r132,
            requestId: e.requestId
          });
        } catch (t) {
          a(new Cd({
            message: "response data must be json"
          }));
        }
      }
      return a.promise;
    }).catch(function(e) {
      a(e);
    }), a.promise;
  },
  Mp = {
    timeout: 15e3,
    persistence: "session"
  },
  qp = {};
var Wp = new( /*#__PURE__*/ function() {
  function e(_e56) {
    _classCallCheck2(this, e);
    this.config = _e56 || this.config, this.authObj = void 0;
  }
  _createClass2(e, [{
    key: "init",
    value: function init(t) {
      switch (op.adapter || (this.requestClient = new op.adapter.reqClass({
          timeout: t.timeout || 5e3,
          timeoutMsg: "\u8BF7\u6C42\u5728".concat((t.timeout || 5e3) / 1e3, "s\u5185\u672A\u5B8C\u6210\uFF0C\u5DF2\u4E2D\u65AD")
        })), this.config = _objectSpread2(_objectSpread2({}, Mp), t), !0) {
        case this.config.timeout > 6e5:
          console.warn("timeout大于可配置上限[10分钟]，已重置为上限数值"), this.config.timeout = 6e5;
          break;
        case this.config.timeout < 100:
          console.warn("timeout小于可配置下限[100ms]，已重置为下限数值"), this.config.timeout = 100;
      }
      return new e(this.config);
    }
  }, {
    key: "auth",
    value: function auth() {
      var _ref46 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
        _e57 = _ref46.persistence;
      if (this.authObj) return this.authObj;
      var t = _e57 || op.adapter.primaryStorage || Mp.persistence;
      var r;
      return t !== this.config.persistence && (this.config.persistence = t),
        function(e) {
          var t = e.env;
          cp[t] = new up(e), lp[t] = new up(_objectSpread2(_objectSpread2({}, e), {}, {
            persistence: "local"
          }));
        }(this.config), r = this.config, Tp[r.env] = new( /*#__PURE__*/ function() {
          function _class6() {
            var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
            _classCallCheck2(this, _class6);
            var t;
            this.config = e, this._reqClass = new op.adapter.reqClass({
              timeout: this.config.timeout,
              timeoutMsg: "\u8BF7\u6C42\u5728".concat(this.config.timeout / 1e3, "s\u5185\u672A\u5B8C\u6210\uFF0C\u5DF2\u4E2D\u65AD"),
              restrictedMethods: ["post"]
            }), this._cache = fp(this.config.env), this._localCache = (t = this.config.env, lp[t]), this.oauth = new( /*#__PURE__*/ function() {
              function _class7(e) {
                _classCallCheck2(this, _class7);
                this._singlePromise = new( /*#__PURE__*/ function() {
                  function _class8() {
                    _classCallCheck2(this, _class8);
                    this._fnPromiseMap = new Map();
                  }
                  _createClass2(_class8, [{
                    key: "run",
                    value: function() {
                      var _run = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee17(e, t) {
                        var _this14 = this;
                        var r;
                        return _regeneratorRuntime2().wrap(function _callee17$(_context19) {
                          while (1) switch (_context19.prev = _context19.next) {
                            case 0:
                              r = this._fnPromiseMap.get(e);
                              return _context19.abrupt("return", (r || (r = new Promise( /*#__PURE__*/ function() {
                                var _ref47 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee16(r, n) {
                                  var _n44;
                                  return _regeneratorRuntime2().wrap(function _callee16$(_context18) {
                                    while (1) switch (_context18.prev = _context18.next) {
                                      case 0:
                                        _context18.prev = 0;
                                        _context18.next = 3;
                                        return _this14._runIdlePromise();
                                      case 3:
                                        _n44 = t();
                                        _context18.t0 = r;
                                        _context18.next = 7;
                                        return _n44;
                                      case 7:
                                        _context18.t1 = _context18.sent;
                                        (0, _context18.t0)(_context18.t1);
                                        _context18.next = 14;
                                        break;
                                      case 11:
                                        _context18.prev = 11;
                                        _context18.t2 = _context18["catch"](0);
                                        n(_context18.t2);
                                      case 14:
                                        _context18.prev = 14;
                                        _this14._fnPromiseMap.delete(e);
                                        return _context18.finish(14);
                                      case 17:
                                      case "end":
                                        return _context18.stop();
                                    }
                                  }, _callee16, null, [
                                    [0, 11, 14, 17]
                                  ]);
                                }));
                                return function(_x16, _x17) {
                                  return _ref47.apply(this, arguments);
                                };
                              }()), this._fnPromiseMap.set(e, r)), r));
                            case 2:
                            case "end":
                              return _context19.stop();
                          }
                        }, _callee17, this);
                      }));

                      function run(_x14, _x15) {
                        return _run.apply(this, arguments);
                      }
                      return run;
                    }()
                  }, {
                    key: "_runIdlePromise",
                    value: function _runIdlePromise() {
                      return Promise.resolve();
                    }
                  }]);
                  return _class8;
                }())(), this._cache = fp(e.env), this._baseURL = "https://".concat(e.env, ".ap-shanghai.tcb-api.tencentcloudapi.com"), this._reqClass = new op.adapter.reqClass({
                  timeout: e.timeout,
                  timeoutMsg: "\u8BF7\u6C42\u5728".concat(e.timeout / 1e3, "s\u5185\u672A\u5B8C\u6210\uFF0C\u5DF2\u4E2D\u65AD"),
                  restrictedMethods: ["post"]
                });
              }
              _createClass2(_class7, [{
                key: "_getDeviceId",
                value: function _getDeviceId() {
                  if (this._deviceID) return this._deviceID;
                  var e = this._cache.keys.deviceIdKey;
                  var t = this._cache.getStore(e);
                  return "string" == typeof t && t.length >= 16 && t.length <= 48 || (t = rp(), this._cache.setStore(e, t)), this._deviceID = t, t;
                }
              }, {
                key: "_request",
                value: function() {
                  var _request2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee18(e, t) {
                    var r,
                      n,
                      _e69,
                      _t58,
                      _r133,
                      _args20 = arguments;
                    return _regeneratorRuntime2().wrap(function _callee18$(_context20) {
                      while (1) switch (_context20.prev = _context20.next) {
                        case 0:
                          r = _args20.length > 2 && _args20[2] !== undefined ? _args20[2] : {};
                          n = {
                            "x-request-id": rp(),
                            "x-device-id": this._getDeviceId()
                          };
                          if (!r.withAccessToken) {
                            _context20.next = 9;
                            break;
                          }
                          _e69 = this._cache.keys.tokenTypeKey;
                          _context20.next = 6;
                          return this.getAccessToken();
                        case 6:
                          _t58 = _context20.sent;
                          _r133 = this._cache.getStore(_e69);
                          n.authorization = "".concat(_r133, " ").concat(_t58);
                        case 9:
                          return _context20.abrupt("return", this._reqClass["get" === r.method ? "get" : "post"]({
                            url: "".concat(this._baseURL).concat(e),
                            data: t,
                            headers: n
                          }));
                        case 10:
                        case "end":
                          return _context20.stop();
                      }
                    }, _callee18, this);
                  }));

                  function _request(_x18, _x19) {
                    return _request2.apply(this, arguments);
                  }
                  return _request;
                }()
              }, {
                key: "_fetchAccessToken",
                value: function() {
                  var _fetchAccessToken2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee20() {
                    var _this15 = this;
                    var _this$_cache$keys6, e, t, r, n, o, i, s, a, u;
                    return _regeneratorRuntime2().wrap(function _callee20$(_context22) {
                      while (1) switch (_context22.prev = _context22.next) {
                        case 0:
                          _this$_cache$keys6 = this._cache.keys, e = _this$_cache$keys6.loginTypeKey, t = _this$_cache$keys6.accessTokenKey, r = _this$_cache$keys6.accessTokenExpireKey, n = _this$_cache$keys6.tokenTypeKey, o = this._cache.getStore(e);
                          if (!(o && o !== kp.ANONYMOUS)) {
                            _context22.next = 3;
                            break;
                          }
                          throw new Cd({
                            code: "INVALID_OPERATION",
                            message: "非匿名登录不支持刷新 access token"
                          });
                        case 3:
                          _context22.next = 5;
                          return this._singlePromise.run("fetchAccessToken", /*#__PURE__*/ _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee19() {
                            return _regeneratorRuntime2().wrap(function _callee19$(_context21) {
                              while (1) switch (_context21.prev = _context21.next) {
                                case 0:
                                  _context21.next = 2;
                                  return _this15._request("/auth/v1/signin/anonymously", {}, {
                                    method: "post"
                                  });
                                case 2:
                                  return _context21.abrupt("return", _context21.sent.data);
                                case 3:
                                case "end":
                                  return _context21.stop();
                              }
                            }, _callee19);
                          })));
                        case 5:
                          i = _context22.sent;
                          s = i.access_token;
                          a = i.expires_in;
                          u = i.token_type;
                          return _context22.abrupt("return", (this._cache.setStore(n, u), this._cache.setStore(t, s), this._cache.setStore(r, Date.now() + 1e3 * a), s));
                        case 10:
                        case "end":
                          return _context22.stop();
                      }
                    }, _callee20, this);
                  }));

                  function _fetchAccessToken() {
                    return _fetchAccessToken2.apply(this, arguments);
                  }
                  return _fetchAccessToken;
                }()
              }, {
                key: "isAccessTokenExpired",
                value: function isAccessTokenExpired(e, t) {
                  var r = !0;
                  return e && t && (r = t < Date.now()), r;
                }
              }, {
                key: "getAccessToken",
                value: function() {
                  var _getAccessToken = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee21() {
                    var _this$_cache$keys7, e, t, r, n;
                    return _regeneratorRuntime2().wrap(function _callee21$(_context23) {
                      while (1) switch (_context23.prev = _context23.next) {
                        case 0:
                          _this$_cache$keys7 = this._cache.keys, e = _this$_cache$keys7.accessTokenKey, t = _this$_cache$keys7.accessTokenExpireKey, r = this._cache.getStore(e), n = this._cache.getStore(t);
                          return _context23.abrupt("return", this.isAccessTokenExpired(r, n) ? this._fetchAccessToken() : r);
                        case 2:
                        case "end":
                          return _context23.stop();
                      }
                    }, _callee21, this);
                  }));

                  function getAccessToken() {
                    return _getAccessToken.apply(this, arguments);
                  }
                  return getAccessToken;
                }()
              }, {
                key: "refreshAccessToken",
                value: function() {
                  var _refreshAccessToken2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee22() {
                    var _this$_cache$keys8, e, t, r;
                    return _regeneratorRuntime2().wrap(function _callee22$(_context24) {
                      while (1) switch (_context24.prev = _context24.next) {
                        case 0:
                          _this$_cache$keys8 = this._cache.keys, e = _this$_cache$keys8.accessTokenKey, t = _this$_cache$keys8.accessTokenExpireKey, r = _this$_cache$keys8.loginTypeKey;
                          return _context24.abrupt("return", (this._cache.removeStore(e), this._cache.removeStore(t), this._cache.setStore(r, kp.ANONYMOUS), this.getAccessToken()));
                        case 2:
                        case "end":
                          return _context24.stop();
                      }
                    }, _callee22, this);
                  }));

                  function refreshAccessToken() {
                    return _refreshAccessToken2.apply(this, arguments);
                  }
                  return refreshAccessToken;
                }()
              }, {
                key: "getUserInfo",
                value: function() {
                  var _getUserInfo = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee24() {
                    var _this16 = this;
                    return _regeneratorRuntime2().wrap(function _callee24$(_context26) {
                      while (1) switch (_context26.prev = _context26.next) {
                        case 0:
                          return _context26.abrupt("return", this._singlePromise.run("getUserInfo", /*#__PURE__*/ _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee23() {
                            return _regeneratorRuntime2().wrap(function _callee23$(_context25) {
                              while (1) switch (_context25.prev = _context25.next) {
                                case 0:
                                  _context25.next = 2;
                                  return _this16._request("/auth/v1/user/me", {}, {
                                    withAccessToken: !0,
                                    method: "get"
                                  });
                                case 2:
                                  return _context25.abrupt("return", _context25.sent.data);
                                case 3:
                                case "end":
                                  return _context25.stop();
                              }
                            }, _callee23);
                          }))));
                        case 1:
                        case "end":
                          return _context26.stop();
                      }
                    }, _callee24, this);
                  }));

                  function getUserInfo() {
                    return _getUserInfo.apply(this, arguments);
                  }
                  return getUserInfo;
                }()
              }]);
              return _class7;
            }())(this.config), Ip(this._reqClass, "post", [Ap]), Ip(this._reqClass, "upload", [Ap]), Ip(this._reqClass, "download", [Ap]);
          }
          _createClass2(_class6, [{
            key: "post",
            value: function() {
              var _post = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee25(e) {
                return _regeneratorRuntime2().wrap(function _callee25$(_context27) {
                  while (1) switch (_context27.prev = _context27.next) {
                    case 0:
                      _context27.next = 2;
                      return this._reqClass.post(e);
                    case 2:
                      return _context27.abrupt("return", _context27.sent);
                    case 3:
                    case "end":
                      return _context27.stop();
                  }
                }, _callee25, this);
              }));

              function post(_x20) {
                return _post.apply(this, arguments);
              }
              return post;
            }()
          }, {
            key: "upload",
            value: function() {
              var _upload = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee26(e) {
                return _regeneratorRuntime2().wrap(function _callee26$(_context28) {
                  while (1) switch (_context28.prev = _context28.next) {
                    case 0:
                      _context28.next = 2;
                      return this._reqClass.upload(e);
                    case 2:
                      return _context28.abrupt("return", _context28.sent);
                    case 3:
                    case "end":
                      return _context28.stop();
                  }
                }, _callee26, this);
              }));

              function upload(_x21) {
                return _upload.apply(this, arguments);
              }
              return upload;
            }()
          }, {
            key: "download",
            value: function() {
              var _download = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee27(e) {
                return _regeneratorRuntime2().wrap(function _callee27$(_context29) {
                  while (1) switch (_context29.prev = _context29.next) {
                    case 0:
                      _context29.next = 2;
                      return this._reqClass.download(e);
                    case 2:
                      return _context29.abrupt("return", _context29.sent);
                    case 3:
                    case "end":
                      return _context29.stop();
                  }
                }, _callee27, this);
              }));

              function download(_x22) {
                return _download.apply(this, arguments);
              }
              return download;
            }()
          }, {
            key: "refreshAccessToken",
            value: function() {
              var _refreshAccessToken3 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee28() {
                var e, t;
                return _regeneratorRuntime2().wrap(function _callee28$(_context30) {
                  while (1) switch (_context30.prev = _context30.next) {
                    case 0:
                      this._refreshAccessTokenPromise || (this._refreshAccessTokenPromise = this._refreshAccessToken());
                      _context30.prev = 1;
                      _context30.next = 4;
                      return this._refreshAccessTokenPromise;
                    case 4:
                      e = _context30.sent;
                      _context30.next = 10;
                      break;
                    case 7:
                      _context30.prev = 7;
                      _context30.t0 = _context30["catch"](1);
                      t = _context30.t0;
                    case 10:
                      if (!(this._refreshAccessTokenPromise = null, this._shouldRefreshAccessTokenHook = null, t)) {
                        _context30.next = 12;
                        break;
                      }
                      throw t;
                    case 12:
                      return _context30.abrupt("return", e);
                    case 13:
                    case "end":
                      return _context30.stop();
                  }
                }, _callee28, this, [
                  [1, 7]
                ]);
              }));

              function refreshAccessToken() {
                return _refreshAccessToken3.apply(this, arguments);
              }
              return refreshAccessToken;
            }()
          }, {
            key: "_refreshAccessToken",
            value: function() {
              var _refreshAccessToken4 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee29() {
                var _this$_cache$keys9, e, t, r, n, o, i, s, a, _e70, _e71, _t59, _n45;
                return _regeneratorRuntime2().wrap(function _callee29$(_context31) {
                  while (1) switch (_context31.prev = _context31.next) {
                    case 0:
                      _this$_cache$keys9 = this._cache.keys, e = _this$_cache$keys9.accessTokenKey, t = _this$_cache$keys9.accessTokenExpireKey, r = _this$_cache$keys9.refreshTokenKey, n = _this$_cache$keys9.loginTypeKey, o = _this$_cache$keys9.anonymousUuidKey;
                      this._cache.removeStore(e), this._cache.removeStore(t);
                      i = this._cache.getStore(r);
                      if (i) {
                        _context31.next = 5;
                        break;
                      }
                      throw new Cd({
                        message: "未登录CloudBase"
                      });
                    case 5:
                      s = {
                        refresh_token: i
                      };
                      _context31.next = 8;
                      return this.request("auth.fetchAccessTokenWithRefreshToken", s);
                    case 8:
                      a = _context31.sent;
                      if (!a.data.code) {
                        _context31.next = 21;
                        break;
                      }
                      _e70 = a.data.code;
                      if (!("SIGN_PARAM_INVALID" === _e70 || "REFRESH_TOKEN_EXPIRED" === _e70 || "INVALID_REFRESH_TOKEN" === _e70)) {
                        _context31.next = 20;
                        break;
                      }
                      if (!(this._cache.getStore(n) === kp.ANONYMOUS && "INVALID_REFRESH_TOKEN" === _e70)) {
                        _context31.next = 19;
                        break;
                      }
                      _e71 = this._cache.getStore(o);
                      _t59 = this._cache.getStore(r);
                      _context31.next = 17;
                      return this.send("auth.signInAnonymously", {
                        anonymous_uuid: _e71,
                        refresh_token: _t59
                      });
                    case 17:
                      _n45 = _context31.sent;
                      return _context31.abrupt("return", (this.setRefreshToken(_n45.refresh_token), this._refreshAccessToken()));
                    case 19:
                      mp(yp), this._cache.removeStore(r);
                    case 20:
                      throw new Cd({
                        code: a.data.code,
                        message: "\u5237\u65B0access token\u5931\u8D25\uFF1A".concat(a.data.code)
                      });
                    case 21:
                      if (!a.data.access_token) {
                        _context31.next = 23;
                        break;
                      }
                      return _context31.abrupt("return", (mp(Sp), this._cache.setStore(e, a.data.access_token), this._cache.setStore(t, a.data.access_token_expire + Date.now()), {
                        accessToken: a.data.access_token,
                        accessTokenExpire: a.data.access_token_expire
                      }));
                    case 23:
                      a.data.refresh_token && (this._cache.removeStore(r), this._cache.setStore(r, a.data.refresh_token), this._refreshAccessToken());
                    case 24:
                    case "end":
                      return _context31.stop();
                  }
                }, _callee29, this);
              }));

              function _refreshAccessToken() {
                return _refreshAccessToken4.apply(this, arguments);
              }
              return _refreshAccessToken;
            }()
          }, {
            key: "getAccessToken",
            value: function() {
              var _getAccessToken2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee30() {
                var _this$_cache$keys10, e, t, r, n, o, i;
                return _regeneratorRuntime2().wrap(function _callee30$(_context32) {
                  while (1) switch (_context32.prev = _context32.next) {
                    case 0:
                      _this$_cache$keys10 = this._cache.keys, e = _this$_cache$keys10.accessTokenKey, t = _this$_cache$keys10.accessTokenExpireKey, r = _this$_cache$keys10.refreshTokenKey;
                      if (this._cache.getStore(r)) {
                        _context32.next = 3;
                        break;
                      }
                      throw new Cd({
                        message: "refresh token不存在，登录状态异常"
                      });
                    case 3:
                      n = this._cache.getStore(e), o = this._cache.getStore(t), i = !0;
                      _context32.t0 = this._shouldRefreshAccessTokenHook;
                      if (!_context32.t0) {
                        _context32.next = 9;
                        break;
                      }
                      _context32.next = 8;
                      return this._shouldRefreshAccessTokenHook(n, o);
                    case 8:
                      _context32.t0 = !_context32.sent;
                    case 9:
                      _context32.t1 = _context32.t0;
                      if (!_context32.t1) {
                        _context32.next = 12;
                        break;
                      }
                      i = !1;
                    case 12:
                      return _context32.abrupt("return", (!n || !o || o < Date.now()) && i ? this.refreshAccessToken() : {
                        accessToken: n,
                        accessTokenExpire: o
                      });
                    case 13:
                    case "end":
                      return _context32.stop();
                  }
                }, _callee30, this);
              }));

              function getAccessToken() {
                return _getAccessToken2.apply(this, arguments);
              }
              return getAccessToken;
            }()
          }, {
            key: "request",
            value: function() {
              var _request3 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee31(e, t, r) {
                var n, o, i, s, _e72, _e73, a, u, c, l, f, h, d, p, g;
                return _regeneratorRuntime2().wrap(function _callee31$(_context33) {
                  while (1) switch (_context33.prev = _context33.next) {
                    case 0:
                      n = "x-tcb-trace_".concat(this.config.env);
                      o = "application/x-www-form-urlencoded";
                      i = _objectSpread2({
                        action: e,
                        env: this.config.env,
                        dataVersion: "2019-08-16"
                      }, t);
                      _context33.t0 = -1 === xp.indexOf(e);
                      if (!_context33.t0) {
                        _context33.next = 9;
                        break;
                      }
                      this._cache.keys;
                      _context33.next = 8;
                      return this.oauth.getAccessToken();
                    case 8:
                      i.access_token = _context33.sent;
                    case 9:
                      if (!("storage.uploadFile" === e)) {
                        _context33.next = 15;
                        break;
                      }
                      s = new FormData();
                      for (_e72 in s) s.hasOwnProperty(_e72) && void 0 !== s[_e72] && s.append(_e72, i[_e72]);
                      o = "multipart/form-data";
                      _context33.next = 17;
                      break;
                    case 15:
                      o = "application/json", s = {};
                      for (_e73 in i) void 0 !== i[_e73] && (s[_e73] = i[_e73]);
                    case 17:
                      a = {
                        headers: {
                          "content-type": o
                        }
                      };
                      r && r.timeout && (a.timeout = r.timeout), r && r.onUploadProgress && (a.onUploadProgress = r.onUploadProgress);
                      u = this._localCache.getStore(n);
                      u && (a.headers["X-TCB-Trace"] = u);
                      c = t.parse, l = t.inQuery, f = t.search;
                      h = {
                        env: this.config.env
                      };
                      c && (h.parse = !0), l && (h = _objectSpread2(_objectSpread2({}, l), h));
                      d = function(e, t) {
                        var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
                        var n = /\?/.test(t);
                        var o = "";
                        for (var _i17 in r) "" === o ? !n && (t += "?") : o += "&", o += "".concat(_i17, "=").concat(encodeURIComponent(r[_i17]));
                        return /^http(s)?\:\/\//.test(t += o) ? t : "".concat(e).concat(t);
                      }(Hd, "//tcb-api.tencentcloudapi.com/web", h);
                      f && (d += f);
                      _context33.next = 28;
                      return this.post(_objectSpread2({
                        url: d,
                        data: s
                      }, a));
                    case 28:
                      p = _context33.sent;
                      g = p.header && p.header["x-tcb-trace"];
                      if (!(g && this._localCache.setStore(n, g), 200 !== Number(p.status) && 200 !== Number(p.statusCode) || !p.data)) {
                        _context33.next = 32;
                        break;
                      }
                      throw new Cd({
                        code: "NETWORK_ERROR",
                        message: "network request error"
                      });
                    case 32:
                      return _context33.abrupt("return", p);
                    case 33:
                    case "end":
                      return _context33.stop();
                  }
                }, _callee31, this);
              }));

              function request(_x23, _x24, _x25) {
                return _request3.apply(this, arguments);
              }
              return request;
            }()
          }, {
            key: "send",
            value: function() {
              var _send = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee32(e) {
                var t,
                  r,
                  n,
                  _n46,
                  _args34 = arguments;
                return _regeneratorRuntime2().wrap(function _callee32$(_context34) {
                  while (1) switch (_context34.prev = _context34.next) {
                    case 0:
                      t = _args34.length > 1 && _args34[1] !== undefined ? _args34[1] : {};
                      r = _args34.length > 2 && _args34[2] !== undefined ? _args34[2] : {};
                      _context34.next = 4;
                      return this.request(e, t, _objectSpread2(_objectSpread2({}, r), {}, {
                        onUploadProgress: t.onUploadProgress
                      }));
                    case 4:
                      n = _context34.sent;
                      if (!(("ACCESS_TOKEN_DISABLED" === n.data.code || "ACCESS_TOKEN_EXPIRED" === n.data.code) && -1 === xp.indexOf(e))) {
                        _context34.next = 14;
                        break;
                      }
                      _context34.next = 8;
                      return this.oauth.refreshAccessToken();
                    case 8:
                      _context34.next = 10;
                      return this.request(e, t, _objectSpread2(_objectSpread2({}, r), {}, {
                        onUploadProgress: t.onUploadProgress
                      }));
                    case 10:
                      _n46 = _context34.sent;
                      if (!_n46.data.code) {
                        _context34.next = 13;
                        break;
                      }
                      throw new Cd({
                        code: _n46.data.code,
                        message: tp(_n46.data.message)
                      });
                    case 13:
                      return _context34.abrupt("return", _n46.data);
                    case 14:
                      if (!n.data.code) {
                        _context34.next = 16;
                        break;
                      }
                      throw new Cd({
                        code: n.data.code,
                        message: tp(n.data.message)
                      });
                    case 16:
                      return _context34.abrupt("return", n.data);
                    case 17:
                    case "end":
                      return _context34.stop();
                  }
                }, _callee32, this);
              }));

              function send(_x26) {
                return _send.apply(this, arguments);
              }
              return send;
            }()
          }, {
            key: "setRefreshToken",
            value: function setRefreshToken(e) {
              var _this$_cache$keys11 = this._cache.keys,
                t = _this$_cache$keys11.accessTokenKey,
                r = _this$_cache$keys11.accessTokenExpireKey,
                n = _this$_cache$keys11.refreshTokenKey;
              this._cache.removeStore(t), this._cache.removeStore(r), this._cache.setStore(n, e);
            }
          }]);
          return _class6;
        }())(r), this.authObj = new( /*#__PURE__*/ function() {
          function _class9(e) {
            _classCallCheck2(this, _class9);
            this.config = e, this._cache = fp(e.env), this._request = Op(e.env), this._onAnonymousConverted = this._onAnonymousConverted.bind(this), this._onLoginTypeChanged = this._onLoginTypeChanged.bind(this), gp(bp, this._onLoginTypeChanged);
          }
          _createClass2(_class9, [{
            key: "currentUser",
            get: function get() {
              var e = this.hasLoginState();
              return e && e.user || null;
            }
          }, {
            key: "loginType",
            get: function get() {
              return this._cache.getStore(this._cache.keys.loginTypeKey);
            }
          }, {
            key: "anonymousAuthProvider",
            value: function anonymousAuthProvider() {
              return new Rp(this.config);
            }
          }, {
            key: "customAuthProvider",
            value: function customAuthProvider() {
              return new jp(this.config);
            }
          }, {
            key: "emailAuthProvider",
            value: function emailAuthProvider() {
              return new Lp(this.config);
            }
          }, {
            key: "usernameAuthProvider",
            value: function usernameAuthProvider() {
              return new Bp(this.config);
            }
          }, {
            key: "signInAnonymously",
            value: function() {
              var _signInAnonymously = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee33() {
                return _regeneratorRuntime2().wrap(function _callee33$(_context35) {
                  while (1) switch (_context35.prev = _context35.next) {
                    case 0:
                      return _context35.abrupt("return", new Rp(this.config).signIn());
                    case 1:
                    case "end":
                      return _context35.stop();
                  }
                }, _callee33, this);
              }));

              function signInAnonymously() {
                return _signInAnonymously.apply(this, arguments);
              }
              return signInAnonymously;
            }()
          }, {
            key: "signInWithEmailAndPassword",
            value: function() {
              var _signInWithEmailAndPassword = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee34(e, t) {
                return _regeneratorRuntime2().wrap(function _callee34$(_context36) {
                  while (1) switch (_context36.prev = _context36.next) {
                    case 0:
                      return _context36.abrupt("return", new Lp(this.config).signIn(e, t));
                    case 1:
                    case "end":
                      return _context36.stop();
                  }
                }, _callee34, this);
              }));

              function signInWithEmailAndPassword(_x27, _x28) {
                return _signInWithEmailAndPassword.apply(this, arguments);
              }
              return signInWithEmailAndPassword;
            }()
          }, {
            key: "signInWithUsernameAndPassword",
            value: function signInWithUsernameAndPassword(e, t) {
              return new Bp(this.config).signIn(e, t);
            }
          }, {
            key: "linkAndRetrieveDataWithTicket",
            value: function() {
              var _linkAndRetrieveDataWithTicket2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee35(e) {
                return _regeneratorRuntime2().wrap(function _callee35$(_context37) {
                  while (1) switch (_context37.prev = _context37.next) {
                    case 0:
                      this._anonymousAuthProvider || (this._anonymousAuthProvider = new Rp(this.config));
                      gp(wp, this._onAnonymousConverted);
                      _context37.next = 4;
                      return this._anonymousAuthProvider.linkAndRetrieveDataWithTicket(e);
                    case 4:
                      return _context37.abrupt("return", _context37.sent);
                    case 5:
                    case "end":
                      return _context37.stop();
                  }
                }, _callee35, this);
              }));

              function linkAndRetrieveDataWithTicket(_x29) {
                return _linkAndRetrieveDataWithTicket2.apply(this, arguments);
              }
              return linkAndRetrieveDataWithTicket;
            }()
          }, {
            key: "signOut",
            value: function() {
              var _signOut = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee36() {
                var _this$_cache$keys12, e, t, r, n, o;
                return _regeneratorRuntime2().wrap(function _callee36$(_context38) {
                  while (1) switch (_context38.prev = _context38.next) {
                    case 0:
                      if (!(this.loginType === kp.ANONYMOUS)) {
                        _context38.next = 2;
                        break;
                      }
                      throw new Cd({
                        message: "匿名用户不支持登出操作"
                      });
                    case 2:
                      _this$_cache$keys12 = this._cache.keys, e = _this$_cache$keys12.refreshTokenKey, t = _this$_cache$keys12.accessTokenKey, r = _this$_cache$keys12.accessTokenExpireKey, n = this._cache.getStore(e);
                      if (n) {
                        _context38.next = 5;
                        break;
                      }
                      return _context38.abrupt("return");
                    case 5:
                      _context38.next = 7;
                      return this._request.send("auth.logout", {
                        refresh_token: n
                      });
                    case 7:
                      o = _context38.sent;
                      return _context38.abrupt("return", (this._cache.removeStore(e), this._cache.removeStore(t), this._cache.removeStore(r), mp(vp), mp(bp, {
                        env: this.config.env,
                        loginType: kp.NULL,
                        persistence: this.config.persistence
                      }), o));
                    case 9:
                    case "end":
                      return _context38.stop();
                  }
                }, _callee36, this);
              }));

              function signOut() {
                return _signOut.apply(this, arguments);
              }
              return signOut;
            }()
          }, {
            key: "signUpWithEmailAndPassword",
            value: function() {
              var _signUpWithEmailAndPassword = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee37(e, t) {
                return _regeneratorRuntime2().wrap(function _callee37$(_context39) {
                  while (1) switch (_context39.prev = _context39.next) {
                    case 0:
                      return _context39.abrupt("return", this._request.send("auth.signUpWithEmailAndPassword", {
                        email: e,
                        password: t
                      }));
                    case 1:
                    case "end":
                      return _context39.stop();
                  }
                }, _callee37, this);
              }));

              function signUpWithEmailAndPassword(_x30, _x31) {
                return _signUpWithEmailAndPassword.apply(this, arguments);
              }
              return signUpWithEmailAndPassword;
            }()
          }, {
            key: "sendPasswordResetEmail",
            value: function() {
              var _sendPasswordResetEmail = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee38(e) {
                return _regeneratorRuntime2().wrap(function _callee38$(_context40) {
                  while (1) switch (_context40.prev = _context40.next) {
                    case 0:
                      return _context40.abrupt("return", this._request.send("auth.sendPasswordResetEmail", {
                        email: e
                      }));
                    case 1:
                    case "end":
                      return _context40.stop();
                  }
                }, _callee38, this);
              }));

              function sendPasswordResetEmail(_x32) {
                return _sendPasswordResetEmail.apply(this, arguments);
              }
              return sendPasswordResetEmail;
            }()
          }, {
            key: "onLoginStateChanged",
            value: function onLoginStateChanged(e) {
              var _this17 = this;
              gp(vp, function() {
                var t = _this17.hasLoginState();
                e.call(_this17, t);
              });
              var t = this.hasLoginState();
              e.call(this, t);
            }
          }, {
            key: "onLoginStateExpired",
            value: function onLoginStateExpired(e) {
              gp(yp, e.bind(this));
            }
          }, {
            key: "onAccessTokenRefreshed",
            value: function onAccessTokenRefreshed(e) {
              gp(Sp, e.bind(this));
            }
          }, {
            key: "onAnonymousConverted",
            value: function onAnonymousConverted(e) {
              gp(wp, e.bind(this));
            }
          }, {
            key: "onLoginTypeChanged",
            value: function onLoginTypeChanged(e) {
              var _this18 = this;
              gp(bp, function() {
                var t = _this18.hasLoginState();
                e.call(_this18, t);
              });
            }
          }, {
            key: "getAccessToken",
            value: function() {
              var _getAccessToken3 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee39() {
                return _regeneratorRuntime2().wrap(function _callee39$(_context41) {
                  while (1) switch (_context41.prev = _context41.next) {
                    case 0:
                      _context41.next = 2;
                      return this._request.getAccessToken();
                    case 2:
                      _context41.t0 = _context41.sent.accessToken;
                      _context41.t1 = this.config.env;
                      return _context41.abrupt("return", {
                        accessToken: _context41.t0,
                        env: _context41.t1
                      });
                    case 5:
                    case "end":
                      return _context41.stop();
                  }
                }, _callee39, this);
              }));

              function getAccessToken() {
                return _getAccessToken3.apply(this, arguments);
              }
              return getAccessToken;
            }()
          }, {
            key: "hasLoginState",
            value: function hasLoginState() {
              var _this$_cache$keys13 = this._cache.keys,
                e = _this$_cache$keys13.accessTokenKey,
                t = _this$_cache$keys13.accessTokenExpireKey,
                r = this._cache.getStore(e),
                n = this._cache.getStore(t);
              return this._request.oauth.isAccessTokenExpired(r, n) ? null : new Pp(this.config.env);
            }
          }, {
            key: "isUsernameRegistered",
            value: function() {
              var _isUsernameRegistered = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee40(e) {
                var _yield$this$_request$4, t;
                return _regeneratorRuntime2().wrap(function _callee40$(_context42) {
                  while (1) switch (_context42.prev = _context42.next) {
                    case 0:
                      if (!("string" != typeof e)) {
                        _context42.next = 2;
                        break;
                      }
                      throw new Cd({
                        code: "PARAM_ERROR",
                        message: "username must be a string"
                      });
                    case 2:
                      _context42.next = 4;
                      return this._request.send("auth.isUsernameRegistered", {
                        username: e
                      });
                    case 4:
                      _yield$this$_request$4 = _context42.sent;
                      t = _yield$this$_request$4.data;
                      return _context42.abrupt("return", t && t.isRegistered);
                    case 7:
                    case "end":
                      return _context42.stop();
                  }
                }, _callee40, this);
              }));

              function isUsernameRegistered(_x33) {
                return _isUsernameRegistered.apply(this, arguments);
              }
              return isUsernameRegistered;
            }()
          }, {
            key: "getLoginState",
            value: function getLoginState() {
              return Promise.resolve(this.hasLoginState());
            }
          }, {
            key: "signInWithTicket",
            value: function() {
              var _signInWithTicket = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee41(e) {
                return _regeneratorRuntime2().wrap(function _callee41$(_context43) {
                  while (1) switch (_context43.prev = _context43.next) {
                    case 0:
                      return _context43.abrupt("return", new jp(this.config).signIn(e));
                    case 1:
                    case "end":
                      return _context43.stop();
                  }
                }, _callee41, this);
              }));

              function signInWithTicket(_x34) {
                return _signInWithTicket.apply(this, arguments);
              }
              return signInWithTicket;
            }()
          }, {
            key: "shouldRefreshAccessToken",
            value: function shouldRefreshAccessToken(e) {
              this._request._shouldRefreshAccessTokenHook = e.bind(this);
            }
          }, {
            key: "getUserInfo",
            value: function getUserInfo() {
              return this._request.send("auth.getUserInfo", {}).then(function(e) {
                return e.code ? e : _objectSpread2(_objectSpread2({}, e.data), {}, {
                  requestId: e.seqId
                });
              });
            }
          }, {
            key: "getAuthHeader",
            value: function getAuthHeader() {
              var _this$_cache$keys14 = this._cache.keys,
                e = _this$_cache$keys14.refreshTokenKey,
                t = _this$_cache$keys14.accessTokenKey,
                r = this._cache.getStore(e);
              return {
                "x-cloudbase-credentials": this._cache.getStore(t) + "/@@/" + r
              };
            }
          }, {
            key: "_onAnonymousConverted",
            value: function _onAnonymousConverted(e) {
              var t = e.data.env;
              t === this.config.env && this._cache.updatePersistence(this.config.persistence);
            }
          }, {
            key: "_onLoginTypeChanged",
            value: function _onLoginTypeChanged(e) {
              var _e$data2 = e.data,
                t = _e$data2.loginType,
                r = _e$data2.persistence,
                n = _e$data2.env;
              n === this.config.env && (this._cache.updatePersistence(r), this._cache.setStore(this._cache.keys.loginTypeKey, t));
            }
          }]);
          return _class9;
        }())(this.config), this.authObj;
    }
  }, {
    key: "on",
    value: function on(_e58, t) {
      return gp.apply(this, [_e58, t]);
    }
  }, {
    key: "off",
    value: function off(_e59, t) {
      return _p.apply(this, [_e59, t]);
    }
  }, {
    key: "callFunction",
    value: function callFunction(_e60, t) {
      return Np.apply(this, [_e60, t]);
    }
  }, {
    key: "deleteFile",
    value: function deleteFile(_e61, t) {
      return $p.apply(this, [_e61, t]);
    }
  }, {
    key: "getTempFileURL",
    value: function getTempFileURL(_e62, t) {
      return Dp.apply(this, [_e62, t]);
    }
  }, {
    key: "downloadFile",
    value: function downloadFile(_e63, t) {
      return Fp.apply(this, [_e63, t]);
    }
  }, {
    key: "uploadFile",
    value: function uploadFile(_e64, t) {
      return Up.apply(this, [_e64, t]);
    }
  }, {
    key: "getUploadMetadata",
    value: function getUploadMetadata(_e65, t) {
      return zp.apply(this, [_e65, t]);
    }
  }, {
    key: "registerExtension",
    value: function registerExtension(_e66) {
      qp[_e66.name] = _e66;
    }
  }, {
    key: "invokeExtension",
    value: function() {
      var _invokeExtension = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee42(_e67, t) {
        var r;
        return _regeneratorRuntime2().wrap(function _callee42$(_context44) {
          while (1) switch (_context44.prev = _context44.next) {
            case 0:
              r = qp[_e67];
              if (r) {
                _context44.next = 3;
                break;
              }
              throw new Cd({
                message: "\u6269\u5C55".concat(_e67, " \u5FC5\u987B\u5148\u6CE8\u518C")
              });
            case 3:
              _context44.next = 5;
              return r.invoke(t, this);
            case 5:
              return _context44.abrupt("return", _context44.sent);
            case 6:
            case "end":
              return _context44.stop();
          }
        }, _callee42, this);
      }));

      function invokeExtension(_x35, _x36) {
        return _invokeExtension.apply(this, arguments);
      }
      return invokeExtension;
    }()
  }, {
    key: "useAdapters",
    value: function useAdapters(_e68) {
      var _ref50 = function(e) {
          var t = (r = e, "[object Array]" === Object.prototype.toString.call(r) ? e : [e]);
          var r;
          var _iterator13 = _createForOfIteratorHelper2(t),
            _step13;
          try {
            for (_iterator13.s(); !(_step13 = _iterator13.n()).done;) {
              var _n47 = _step13.value;
              var _e74 = _n47.isMatch,
                _t60 = _n47.genAdapter,
                _r134 = _n47.runtime;
              if (_e74()) return {
                adapter: _t60(),
                runtime: _r134
              };
            }
          } catch (err) {
            err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
            _iterator13.e(err);
          } finally {
            _iterator13.f();
          }
        }(_e68) || {},
        t = _ref50.adapter,
        r = _ref50.runtime;
      t && (op.adapter = t), r && (op.runtime = r);
    }
  }]);
  return e;
}())();

function Hp(e, t, r) {
  void 0 === r && (r = {});
  var n = /\?/.test(t),
    o = "";
  for (var i in r) "" === o ? !n && (t += "?") : o += "&", o += i + "=" + encodeURIComponent(r[i]);
  return /^http(s)?:\/\//.test(t += o) ? t : "" + e + t;
}
var Vp = /*#__PURE__*/ function() {
  function Vp() {
    _classCallCheck2(this, Vp);
  }
  _createClass2(Vp, [{
    key: "get",
    value: function get(e) {
      var t = e.url,
        r = e.data,
        n = e.headers,
        o = e.timeout;
      return new Promise(function(e, i) {
        Pd.request({
          url: Hp("https:", t),
          data: r,
          method: "GET",
          header: n,
          timeout: o,
          success: function success(t) {
            e(t);
          },
          fail: function fail(e) {
            i(e);
          }
        });
      });
    }
  }, {
    key: "post",
    value: function post(e) {
      var t = e.url,
        r = e.data,
        n = e.headers,
        o = e.timeout;
      return new Promise(function(e, i) {
        Pd.request({
          url: Hp("https:", t),
          data: r,
          method: "POST",
          header: n,
          timeout: o,
          success: function success(t) {
            e(t);
          },
          fail: function fail(e) {
            i(e);
          }
        });
      });
    }
  }, {
    key: "upload",
    value: function upload(e) {
      return new Promise(function(t, r) {
        var n = e.url,
          o = e.file,
          i = e.data,
          s = e.headers,
          a = e.fileType,
          u = Pd.uploadFile({
            url: Hp("https:", n),
            name: "file",
            formData: Object.assign({}, i),
            filePath: o,
            fileType: a,
            header: s,
            success: function success(e) {
              var r = {
                statusCode: e.statusCode,
                data: e.data || {}
              };
              200 === e.statusCode && i.success_action_status && (r.statusCode = parseInt(i.success_action_status, 10)), t(r);
            },
            fail: function fail(e) {
              r(new Error(e.errMsg || "uploadFile:fail"));
            }
          });
        "function" == typeof e.onUploadProgress && u && "function" == typeof u.onProgressUpdate && u.onProgressUpdate(function(t) {
          e.onUploadProgress({
            loaded: t.totalBytesSent,
            total: t.totalBytesExpectedToSend
          });
        });
      });
    }
  }]);
  return Vp;
}();
var Kp = {
  setItem: function setItem(e, t) {
    Pd.setStorageSync(e, t);
  },
  getItem: function getItem(e) {
    return Pd.getStorageSync(e);
  },
  removeItem: function removeItem(e) {
    Pd.removeStorageSync(e);
  },
  clear: function clear() {
    Pd.clearStorageSync();
  }
};
var Zp = {
  genAdapter: function genAdapter() {
    return {
      root: {},
      reqClass: Vp,
      localStorage: Kp,
      primaryStorage: "local"
    };
  },
  isMatch: function isMatch() {
    return !0;
  },
  runtime: "uni_app"
};
Wp.useAdapters(Zp);
var Jp = Wp,
  Gp = Jp.init;
Jp.init = function(e) {
  e.env = e.spaceId;
  var t = Gp.call(this, e);
  t.config.provider = "tencent", t.config.spaceId = e.spaceId;
  var r = t.auth;
  return t.auth = function(e) {
    var t = r.call(this, e);
    return ["linkAndRetrieveDataWithTicket", "signInAnonymously", "signOut", "getAccessToken", "getLoginState", "signInWithTicket", "getUserInfo"].forEach(function(e) {
      var r;
      t[e] = (r = t[e], function(e) {
        e = e || {};
        var _Od = Od(e),
          t = _Od.success,
          n = _Od.fail,
          o = _Od.complete;
        if (!(t || n || o)) return r.call(this, e);
        r.call(this, e).then(function(e) {
          t && t(e), o && o(e);
        }, function(e) {
          n && n(e), o && o(e);
        });
      }).bind(t);
    }), t;
  }, t.customAuth = t.auth, t;
};
var Yp = Jp;

function Qp(_x37, _x38) {
  return _Qp.apply(this, arguments);
}

function _Qp() {
  _Qp = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee62(e, t) {
    var r, _e98, n;
    return _regeneratorRuntime2().wrap(function _callee62$(_context64) {
      while (1) switch (_context64.prev = _context64.next) {
        case 0:
          r = "http://".concat(e, ":").concat(t, "/system/ping");
          _context64.prev = 1;
          _context64.next = 4;
          return n = {
            url: r,
            timeout: 500
          }, new Promise(function(e, t) {
            Pd.request(_objectSpread2(_objectSpread2({}, n), {}, {
              success: function success(t) {
                e(t);
              },
              fail: function fail(e) {
                t(e);
              }
            }));
          });
        case 4:
          _e98 = _context64.sent;
          return _context64.abrupt("return", !(!_e98.data || 0 !== _e98.data.code));
        case 8:
          _context64.prev = 8;
          _context64.t0 = _context64["catch"](1);
          return _context64.abrupt("return", !1);
        case 11:
        case "end":
          return _context64.stop();
      }
    }, _callee62, null, [
      [1, 8]
    ]);
  }));
  return _Qp.apply(this, arguments);
}
var Xp = {
  "serverless.file.resource.generateProximalSign": "storage/generate-proximal-sign",
  "serverless.file.resource.report": "storage/report",
  "serverless.file.resource.delete": "storage/delete",
  "serverless.file.resource.getTempFileURL": "storage/get-temp-file-url"
};
var eg = {
    init: function init(e) {
      var t = new( /*#__PURE__*/ function() {
          function _class10(e) {
            _classCallCheck2(this, _class10);
            if (["spaceId", "clientSecret"].forEach(function(t) {
                if (!Object.prototype.hasOwnProperty.call(e, t)) throw new Error("".concat(t, " required"));
              }), !e.endpoint) throw new Error("集群空间未配置ApiEndpoint，配置后需要重新关联服务空间后生效");
            this.config = Object.assign({}, e), this.config.provider = "dcloud", this.config.requestUrl = this.config.endpoint + "/client", this.config.envType = this.config.envType || "public", this.adapter = Pd;
          }
          _createClass2(_class10, [{
            key: "request",
            value: function() {
              var _request4 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee43(e) {
                var _this19 = this;
                var t,
                  _args45 = arguments;
                return _regeneratorRuntime2().wrap(function _callee43$(_context45) {
                  while (1) switch (_context45.prev = _context45.next) {
                    case 0:
                      t = _args45.length > 1 && _args45[1] !== undefined ? _args45[1] : !0;
                      return _context45.abrupt("return", (e = this.setupRequest(e), Promise.resolve().then(function() {
                        return Md(e, _this19.adapter.request);
                      })));
                    case 2:
                    case "end":
                      return _context45.stop();
                  }
                }, _callee43, this);
              }));

              function request(_x39) {
                return _request4.apply(this, arguments);
              }
              return request;
            }()
          }, {
            key: "requestLocal",
            value: function requestLocal(e) {
              var _this20 = this;
              return new Promise(function(t, r) {
                _this20.adapter.request(Object.assign(e, {
                  complete: function complete(e) {
                    if (e || (e = {}), !e.statusCode || e.statusCode >= 400) {
                      var _t61 = e.data && e.data.code || "SYS_ERR",
                        _n48 = e.data && e.data.message || "request:fail";
                      return r(new Cd({
                        code: _t61,
                        message: _n48
                      }));
                    }
                    t({
                      success: !0,
                      result: e.data
                    });
                  }
                }));
              });
            }
          }, {
            key: "setupRequest",
            value: function setupRequest(e) {
              var t = Object.assign({}, e, {
                  spaceId: this.config.spaceId,
                  timestamp: Date.now()
                }),
                r = {
                  "Content-Type": "application/json"
                };
              r["x-serverless-sign"] = Nd(t, this.config.clientSecret);
              var n = Fd();
              r["x-client-info"] = encodeURIComponent(JSON.stringify(n));
              var _jd = jd(),
                o = _jd.token;
              return r["x-client-token"] = o, {
                url: this.config.requestUrl,
                method: "POST",
                data: t,
                dataType: "json",
                header: JSON.parse(JSON.stringify(r))
              };
            }
          }, {
            key: "setupLocalRequest",
            value: function() {
              var _setupLocalRequest = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee45(e) {
                var t, _jd2, r, n, _ref51, o, i, _yield, s;
                return _regeneratorRuntime2().wrap(function _callee45$(_context47) {
                  while (1) switch (_context47.prev = _context47.next) {
                    case 0:
                      t = Fd();
                      _jd2 = jd();
                      r = _jd2.token;
                      n = Object.assign({}, e, {
                        spaceId: this.config.spaceId,
                        timestamp: Date.now(),
                        clientInfo: t,
                        token: r
                      });
                      _ref51 = this.__dev__ && this.__dev__.debugInfo || {};
                      o = _ref51.address;
                      i = _ref51.servePort;
                      _context47.next = 9;
                      return function() {
                        var _ref52 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee44(e, t) {
                          var r, _n49, _o31;
                          return _regeneratorRuntime2().wrap(function _callee44$(_context46) {
                            while (1) switch (_context46.prev = _context46.next) {
                              case 0:
                                _n49 = 0;
                              case 1:
                                if (!(_n49 < e.length)) {
                                  _context46.next = 11;
                                  break;
                                }
                                _o31 = e[_n49];
                                _context46.next = 5;
                                return Qp(_o31, t);
                              case 5:
                                if (!_context46.sent) {
                                  _context46.next = 8;
                                  break;
                                }
                                r = _o31;
                                return _context46.abrupt("break", 11);
                              case 8:
                                _n49++;
                                _context46.next = 1;
                                break;
                              case 11:
                                return _context46.abrupt("return", {
                                  address: r,
                                  port: t
                                });
                              case 12:
                              case "end":
                                return _context46.stop();
                            }
                          }, _callee44);
                        }));
                        return function(_x41, _x42) {
                          return _ref52.apply(this, arguments);
                        };
                      }()(o, i);
                    case 9:
                      _yield = _context47.sent;
                      s = _yield.address;
                      return _context47.abrupt("return", {
                        url: "http://".concat(s, ":").concat(i, "/").concat(Xp[e.method]),
                        method: "POST",
                        data: n,
                        dataType: "json",
                        header: JSON.parse(JSON.stringify({
                          "Content-Type": "application/json"
                        }))
                      });
                    case 12:
                    case "end":
                      return _context47.stop();
                  }
                }, _callee45, this);
              }));

              function setupLocalRequest(_x40) {
                return _setupLocalRequest.apply(this, arguments);
              }
              return setupLocalRequest;
            }()
          }, {
            key: "callFunction",
            value: function callFunction(e) {
              var t = {
                method: "serverless.function.runtime.invoke",
                params: JSON.stringify({
                  functionTarget: e.name,
                  functionArgs: e.data || {}
                })
              };
              return this.request(t, !1);
            }
          }, {
            key: "getUploadFileOptions",
            value: function getUploadFileOptions(e) {
              var t = {
                method: "serverless.file.resource.generateProximalSign",
                params: JSON.stringify(e)
              };
              return this.request(t);
            }
          }, {
            key: "reportUploadFile",
            value: function reportUploadFile(e) {
              var t = {
                method: "serverless.file.resource.report",
                params: JSON.stringify(e)
              };
              return this.request(t);
            }
          }, {
            key: "uploadFile",
            value: function uploadFile(_ref53) {
              var _this21 = this;
              var e = _ref53.filePath,
                t = _ref53.cloudPath,
                _ref53$fileType = _ref53.fileType,
                r = _ref53$fileType === void 0 ? "image" : _ref53$fileType,
                n = _ref53.onUploadProgress;
              if (!t) throw new Cd({
                code: "CLOUDPATH_REQUIRED",
                message: "cloudPath不可为空"
              });
              var o;
              return this.getUploadFileOptions({
                cloudPath: t
              }).then(function(t) {
                var _t$result = t.result,
                  i = _t$result.url,
                  s = _t$result.formData,
                  a = _t$result.name;
                return o = t.result.fileUrl, new Promise(function(t, o) {
                  var u = _this21.adapter.uploadFile({
                    url: i,
                    formData: s,
                    name: a,
                    filePath: e,
                    fileType: r,
                    success: function success(e) {
                      e && e.statusCode < 400 ? t(e) : o(new Cd({
                        code: "UPLOAD_FAILED",
                        message: "文件上传失败"
                      }));
                    },
                    fail: function fail(e) {
                      o(new Cd({
                        code: e.code || "UPLOAD_FAILED",
                        message: e.message || e.errMsg || "文件上传失败"
                      }));
                    }
                  });
                  "function" == typeof n && u && "function" == typeof u.onProgressUpdate && u.onProgressUpdate(function(e) {
                    n({
                      loaded: e.totalBytesSent,
                      total: e.totalBytesExpectedToSend
                    });
                  });
                });
              }).then(function() {
                return _this21.reportUploadFile({
                  cloudPath: t
                });
              }).then(function(t) {
                return new Promise(function(r, n) {
                  t.success ? r({
                    success: !0,
                    filePath: e,
                    fileID: o
                  }) : n(new Cd({
                    code: "UPLOAD_FAILED",
                    message: "文件上传失败"
                  }));
                });
              });
            }
          }, {
            key: "deleteFile",
            value: function deleteFile(_ref54) {
              var e = _ref54.fileList;
              var t = {
                method: "serverless.file.resource.delete",
                params: JSON.stringify({
                  fileList: e
                })
              };
              return this.request(t).then(function(e) {
                if (e.success) return e.result;
                throw new Cd({
                  code: "DELETE_FILE_FAILED",
                  message: "删除文件失败"
                });
              });
            }
          }, {
            key: "getTempFileURL",
            value: function getTempFileURL() {
              var _ref55 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
                e = _ref55.fileList,
                t = _ref55.maxAge;
              if (!Array.isArray(e) || 0 === e.length) throw new Cd({
                code: "INVALID_PARAM",
                message: "fileList的元素必须是非空的字符串"
              });
              var r = {
                method: "serverless.file.resource.getTempFileURL",
                params: JSON.stringify({
                  fileList: e,
                  maxAge: t
                })
              };
              return this.request(r).then(function(e) {
                if (e.success) return {
                  fileList: e.result.fileList.map(function(e) {
                    return {
                      fileID: e.fileID,
                      tempFileURL: e.tempFileURL
                    };
                  })
                };
                throw new Cd({
                  code: "GET_TEMP_FILE_URL_FAILED",
                  message: "获取临时文件链接失败"
                });
              });
            }
          }]);
          return _class10;
        }())(e),
        r = {
          signInAnonymously: function signInAnonymously() {
            return Promise.resolve();
          },
          getLoginState: function getLoginState() {
            return Promise.resolve(!1);
          }
        };
      return t.auth = function() {
        return r;
      }, t.customAuth = t.auth, t;
    }
  },
  tg = $h(function(e, t) {
    e.exports = Fh.enc.Hex;
  });

function rg() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e) {
    var t = 16 * Math.random() | 0;
    return ("x" === e ? t : 3 & t | 8).toString(16);
  });
}

function ng() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "";
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var r = t.data,
    n = t.functionName,
    o = t.method,
    i = t.headers,
    _t$signHeaderKeys = t.signHeaderKeys,
    s = _t$signHeaderKeys === void 0 ? [] : _t$signHeaderKeys,
    a = t.config,
    u = String(Date.now()),
    c = rg(),
    l = Object.assign({}, i, {
      "x-from-app-id": a.spaceAppId,
      "x-from-env-id": a.spaceId,
      "x-to-env-id": a.spaceId,
      "x-from-instance-id": u,
      "x-from-function-name": n,
      "x-client-timestamp": u,
      "x-alipay-source": "client",
      "x-request-id": c,
      "x-alipay-callid": c,
      "x-trace-id": c
    }),
    f = ["x-from-app-id", "x-from-env-id", "x-to-env-id", "x-from-instance-id", "x-from-function-name", "x-client-timestamp"].concat(s),
    _ref56 = e.split("?") || [],
    _ref57 = _slicedToArray2(_ref56, 2),
    _ref57$ = _ref57[0],
    h = _ref57$ === void 0 ? "" : _ref57$,
    _ref57$2 = _ref57[1],
    d = _ref57$2 === void 0 ? "" : _ref57$2,
    p = function(e) {
      var t = "HMAC-SHA256",
        r = e.signedHeaders.join(";"),
        n = e.signedHeaders.map(function(t) {
          return "".concat(t.toLowerCase(), ":").concat(e.headers[t], "\n");
        }).join(""),
        o = Gd(e.body).toString(tg),
        i = "".concat(e.method.toUpperCase(), "\n").concat(e.path, "\n").concat(e.query, "\n").concat(n, "\n").concat(r, "\n").concat(o, "\n"),
        s = Gd(i).toString(tg),
        a = "".concat(t, "\n").concat(e.timestamp, "\n").concat(s, "\n"),
        u = Yd(a, e.secretKey).toString(tg);
      return "".concat(t, " Credential=").concat(e.secretId, ", SignedHeaders=").concat(r, ", Signature=").concat(u);
    }({
      path: h,
      query: d,
      method: o,
      headers: l,
      timestamp: u,
      body: JSON.stringify(r),
      secretId: a.accessKey,
      secretKey: a.secretKey,
      signedHeaders: f.sort()
    });
  return {
    url: "".concat(a.endpoint).concat(e),
    headers: Object.assign({}, l, {
      Authorization: p
    })
  };
}

function og(_ref58) {
  var e = _ref58.url,
    t = _ref58.data,
    _ref58$method = _ref58.method,
    r = _ref58$method === void 0 ? "POST" : _ref58$method,
    _ref58$headers = _ref58.headers,
    n = _ref58$headers === void 0 ? {} : _ref58$headers,
    o = _ref58.timeout;
  return new Promise(function(i, s) {
    Pd.request({
      url: e,
      method: r,
      data: "object" == _typeof2(t) ? JSON.stringify(t) : t,
      header: n,
      dataType: "json",
      timeout: o,
      complete: function complete() {
        var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
        var t = n["x-trace-id"] || "";
        if (!e.statusCode || e.statusCode >= 400) {
          var _ref59 = e.data || {},
            _r135 = _ref59.message,
            _n50 = _ref59.errMsg,
            _o32 = _ref59.trace_id;
          return s(new Cd({
            code: "SYS_ERR",
            message: _r135 || _n50 || "request:fail",
            requestId: _o32 || t
          }));
        }
        i({
          status: e.statusCode,
          data: e.data,
          headers: e.header,
          requestId: t
        });
      }
    });
  });
}

function ig(e, t) {
  var r = e.path,
    n = e.data,
    _e$method = e.method,
    o = _e$method === void 0 ? "GET" : _e$method,
    _ng = ng(r, {
      functionName: "",
      data: n,
      method: o,
      headers: {
        "x-alipay-cloud-mode": "oss",
        "x-data-api-type": "oss",
        "x-expire-timestamp": String(Date.now() + 6e4)
      },
      signHeaderKeys: ["x-data-api-type", "x-expire-timestamp"],
      config: t
    }),
    i = _ng.url,
    s = _ng.headers;
  return og({
    url: i,
    data: n,
    method: o,
    headers: s
  }).then(function(e) {
    var t = e.data || {};
    if (!t.success) throw new Cd({
      code: e.errCode,
      message: e.errMsg,
      requestId: e.requestId
    });
    return t.data || {};
  }).catch(function(e) {
    throw new Cd({
      code: e.errCode,
      message: e.errMsg,
      requestId: e.requestId
    });
  });
}

function sg() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "";
  var t = e.trim().replace(/^cloud:\/\//, ""),
    r = t.indexOf("/");
  if (r <= 0) throw new Cd({
    code: "INVALID_PARAM",
    message: "fileID不合法"
  });
  var n = t.substring(0, r),
    o = t.substring(r + 1);
  return n !== this.config.spaceId && console.warn("file ".concat(e, " does not belong to env ").concat(this.config.spaceId)), o;
}

function ag() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "";
  return "cloud://".concat(this.config.spaceId, "/").concat(e.replace(/^\/+/, ""));
}
var ug = {
  init: function init(e) {
    e.provider = "alipay";
    var t = new( /*#__PURE__*/ function() {
      function _class11(e) {
        _classCallCheck2(this, _class11);
        if (["spaceId", "spaceAppId", "accessKey", "secretKey"].forEach(function(t) {
            if (!Object.prototype.hasOwnProperty.call(e, t)) throw new Error("".concat(t, " required"));
          }), e.endpoint) {
          if ("string" != typeof e.endpoint) throw new Error("endpoint must be string");
          if (!/^https:\/\//.test(e.endpoint)) throw new Error("endpoint must start with https://");
          e.endpoint = e.endpoint.replace(/\/$/, "");
        }
        this.config = Object.assign({}, e, {
          endpoint: e.endpoint || "https://".concat(e.spaceId, ".api-hz.cloudbasefunction.cn"),
          wsEndpoint: e.wsEndpoint || "wss://".concat(e.spaceId, ".api-hz.cloudbasefunction.cn")
        }), this._websocket = new( /*#__PURE__*/ function() {
          function _class12(e) {
            _classCallCheck2(this, _class12);
            this.config = e;
          }
          _createClass2(_class12, [{
            key: "signedURL",
            value: function signedURL(e) {
              var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
              var r = "/ws/function/".concat(e),
                n = this.config.wsEndpoint.replace(/^ws(s)?:\/\//, ""),
                o = Object.assign({}, t, {
                  accessKeyId: this.config.accessKey,
                  signatureNonce: rg(),
                  timestamp: "" + Date.now()
                }),
                i = [r, ["accessKeyId", "authorization", "signatureNonce", "timestamp"].sort().map(function(e) {
                  return o[e] ? "".concat(e, "=").concat(o[e]) : null;
                }).filter(Boolean).join("&"), "host:".concat(n)].join("\n"),
                s = ["HMAC-SHA256", Gd(i).toString(tg)].join("\n"),
                a = Yd(s, this.config.secretKey).toString(tg),
                u = Object.keys(o).map(function(e) {
                  return "".concat(e, "=").concat(encodeURIComponent(o[e]));
                }).join("&");
              return "".concat(this.config.wsEndpoint).concat(r, "?").concat(u, "&signature=").concat(a);
            }
          }]);
          return _class12;
        }())(this.config);
      }
      _createClass2(_class11, [{
        key: "callFunction",
        value: function callFunction(e) {
          return function(e, t) {
            var r = e.name,
              n = e.data,
              _e$async = e.async,
              o = _e$async === void 0 ? !1 : _e$async,
              i = e.timeout,
              s = "POST",
              a = {
                "x-to-function-name": r
              };
            o && (a["x-function-invoke-type"] = "async");
            var _ng2 = ng("/functions/invokeFunction", {
                functionName: r,
                data: n,
                method: s,
                headers: a,
                signHeaderKeys: ["x-to-function-name"],
                config: t
              }),
              u = _ng2.url,
              c = _ng2.headers;
            return og({
              url: u,
              data: n,
              method: s,
              headers: c,
              timeout: i
            }).then(function(e) {
              var t = 0;
              if (o) {
                var _r136 = e.data || {};
                t = "200" === _r136.errCode ? 0 : _r136.errCode, e.data = _r136.data || {}, e.errMsg = _r136.errMsg;
              }
              if (0 !== t) throw new Cd({
                code: t,
                message: e.errMsg,
                requestId: e.requestId
              });
              return {
                errCode: t,
                success: 0 === t,
                requestId: e.requestId,
                result: e.data
              };
            }).catch(function(e) {
              throw new Cd({
                code: e.errCode,
                message: e.errMsg,
                requestId: e.requestId
              });
            });
          }(e, this.config);
        }
      }, {
        key: "uploadFileToOSS",
        value: function uploadFileToOSS(_ref60) {
          var e = _ref60.url,
            t = _ref60.filePath,
            r = _ref60.fileType,
            n = _ref60.formData,
            o = _ref60.onUploadProgress;
          return new Promise(function(i, s) {
            var a = Pd.uploadFile({
              url: e,
              filePath: t,
              fileType: r,
              formData: n,
              name: "file",
              success: function success(e) {
                e && e.statusCode < 400 ? i(e) : s(new Cd({
                  code: "UPLOAD_FAILED",
                  message: "文件上传失败"
                }));
              },
              fail: function fail(e) {
                s(new Cd({
                  code: e.code || "UPLOAD_FAILED",
                  message: e.message || e.errMsg || "文件上传失败"
                }));
              }
            });
            "function" == typeof o && a && "function" == typeof a.onProgressUpdate && a.onProgressUpdate(function(e) {
              o({
                loaded: e.totalBytesSent,
                total: e.totalBytesExpectedToSend
              });
            });
          });
        }
      }, {
        key: "uploadFile",
        value: function() {
          var _uploadFile2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee46(_ref61) {
            var e, _ref61$cloudPath, t, _ref61$fileType, r, n, o, i, s, a, u;
            return _regeneratorRuntime2().wrap(function _callee46$(_context48) {
              while (1) switch (_context48.prev = _context48.next) {
                case 0:
                  e = _ref61.filePath, _ref61$cloudPath = _ref61.cloudPath, t = _ref61$cloudPath === void 0 ? "" : _ref61$cloudPath, _ref61$fileType = _ref61.fileType, r = _ref61$fileType === void 0 ? "image" : _ref61$fileType, n = _ref61.onUploadProgress;
                  if (!("string" !== Jh(t))) {
                    _context48.next = 3;
                    break;
                  }
                  throw new Cd({
                    code: "INVALID_PARAM",
                    message: "cloudPath必须为字符串类型"
                  });
                case 3:
                  if (t = t.trim()) {
                    _context48.next = 5;
                    break;
                  }
                  throw new Cd({
                    code: "INVALID_PARAM",
                    message: "cloudPath不可为空"
                  });
                case 5:
                  if (!/:\/\//.test(t)) {
                    _context48.next = 7;
                    break;
                  }
                  throw new Cd({
                    code: "INVALID_PARAM",
                    message: "cloudPath不合法"
                  });
                case 7:
                  _context48.next = 9;
                  return ig({
                    path: "/".concat(t.replace(/^\//, ""), "?post_url")
                  }, this.config);
                case 9:
                  o = _context48.sent;
                  i = o.file_id;
                  s = o.upload_url;
                  a = o.form_data;
                  u = a && a.reduce(function(e, t) {
                    return e[t.key] = t.value, e;
                  }, {});
                  return _context48.abrupt("return", this.uploadFileToOSS({
                    url: s,
                    filePath: e,
                    fileType: r,
                    formData: u,
                    onUploadProgress: n
                  }).then(function() {
                    return {
                      fileID: i
                    };
                  }));
                case 15:
                case "end":
                  return _context48.stop();
              }
            }, _callee46, this);
          }));

          function uploadFile(_x43) {
            return _uploadFile2.apply(this, arguments);
          }
          return uploadFile;
        }()
      }, {
        key: "getTempFileURL",
        value: function() {
          var _getTempFileURL = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee47(_ref62) {
            var _this22 = this;
            var e;
            return _regeneratorRuntime2().wrap(function _callee47$(_context49) {
              while (1) switch (_context49.prev = _context49.next) {
                case 0:
                  e = _ref62.fileList;
                  return _context49.abrupt("return", new Promise(function(t, r) {
                    (!e || e.length < 0) && t({
                      code: "INVALID_PARAM",
                      message: "fileList不能为空数组"
                    }), e.length > 50 && t({
                      code: "INVALID_PARAM",
                      message: "fileList数组长度不能超过50"
                    });
                    var n = [];
                    var _iterator14 = _createForOfIteratorHelper2(e),
                      _step14;
                    try {
                      for (_iterator14.s(); !(_step14 = _iterator14.n()).done;) {
                        var _i18 = _step14.value;
                        var _e75 = void 0;
                        "string" !== Jh(_i18) && t({
                          code: "INVALID_PARAM",
                          message: "fileList的元素必须是非空的字符串"
                        });
                        try {
                          _e75 = sg.call(_this22, _i18);
                        } catch (o) {
                          console.warn(o.errCode, o.errMsg), _e75 = _i18;
                        }
                        n.push({
                          file_id: _e75,
                          expire: 600
                        });
                      }
                    } catch (err) {
                      err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
                      _iterator14.e(err);
                    } finally {
                      _iterator14.f();
                    }
                    ig({
                      path: "/?download_url",
                      data: {
                        file_list: n
                      },
                      method: "POST"
                    }, _this22.config).then(function(e) {
                      var _e$file_list = e.file_list,
                        r = _e$file_list === void 0 ? [] : _e$file_list;
                      t({
                        fileList: r.map(function(e) {
                          return {
                            fileID: ag.call(_this22, e.file_id),
                            tempFileURL: e.download_url
                          };
                        })
                      });
                    }).catch(function(e) {
                      return r(e);
                    });
                  }));
                case 2:
                case "end":
                  return _context49.stop();
              }
            }, _callee47);
          }));

          function getTempFileURL(_x44) {
            return _getTempFileURL.apply(this, arguments);
          }
          return getTempFileURL;
        }()
      }, {
        key: "connectWebSocket",
        value: function() {
          var _connectWebSocket = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee48(e) {
            var t, r;
            return _regeneratorRuntime2().wrap(function _callee48$(_context50) {
              while (1) switch (_context50.prev = _context50.next) {
                case 0:
                  t = e.name, r = e.query;
                  return _context50.abrupt("return", Pd.connectSocket({
                    url: this._websocket.signedURL(t, r),
                    complete: function complete() {}
                  }));
                case 2:
                case "end":
                  return _context50.stop();
              }
            }, _callee48, this);
          }));

          function connectWebSocket(_x45) {
            return _connectWebSocket.apply(this, arguments);
          }
          return connectWebSocket;
        }()
      }]);
      return _class11;
    }())(e);
    return t.auth = function() {
      return {
        signInAnonymously: function signInAnonymously() {
          return Promise.resolve();
        },
        getLoginState: function getLoginState() {
          return Promise.resolve(!0);
        }
      };
    }, t;
  }
};

function cg(_ref63) {
  var e = _ref63.data;
  var t;
  t = Fd();
  var r = JSON.parse(JSON.stringify(e || {}));
  if (Object.assign(r, {
      clientInfo: t
    }), !r.uniIdToken) {
    var _jd3 = jd(),
      _e76 = _jd3.token;
    _e76 && (r.uniIdToken = _e76);
  }
  return r;
}
var lg = [{
  rule: /fc_function_not_found|FUNCTION_NOT_FOUND/,
  content: "，云函数[{functionName}]在云端不存在，请检查此云函数名称是否正确以及该云函数是否已上传到服务空间",
  mode: "append"
}];
var fg = /[\\^$.*+?()[\]{}|]/g,
  hg = RegExp(fg.source);

function dg(e, t, r) {
  return e.replace(new RegExp((n = t) && hg.test(n) ? n.replace(fg, "\\$&") : n, "g"), r);
  var n;
}
var pg = "request",
  gg = "response",
  mg = "both",
  _g = "_globalUniCloudStatus",
  vg = {
    code: 2e4,
    message: "System error"
  },
  yg = {
    code: 20101,
    message: "Invalid client"
  };

function bg(e) {
  var _ref64 = e || {},
    t = _ref64.errSubject,
    r = _ref64.subject,
    n = _ref64.errCode,
    o = _ref64.errMsg,
    i = _ref64.code,
    s = _ref64.message,
    a = _ref64.cause;
  return new Cd({
    subject: t || r || "uni-secure-network",
    code: n || i || vg.code,
    message: o || s,
    cause: a
  });
}
var wg;

function Sg() {
  var _ref65 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
    e = _ref65.secretType;
  return e === pg || e === gg || e === mg;
}

function kg(_ref66) {
  var e = _ref66.functionName,
    t = _ref66.result,
    r = _ref66.logPvd;
}

function xg(e) {
  var t = e.callFunction,
    r = function r(_r137) {
      var _this23 = this;
      var n = _r137.name;
      _r137.data = cg.call(e, {
        data: _r137.data
      });
      var o = {
          aliyun: "aliyun",
          tencent: "tcb",
          tcb: "tcb",
          alipay: "alipay",
          dcloud: "dcloud"
        } [this.config.provider],
        i = Sg(_r137) || false;
      return t.call(this, _r137).then(function(e) {
        return e.errCode = 0, !i && kg.call(_this23, {
          functionName: n,
          result: e,
          logPvd: o
        }), Promise.resolve(e);
      }, function(e) {
        return !i && kg.call(_this23, {
          functionName: n,
          result: e,
          logPvd: o
        }), e && e.message && (e.message = function() {
          var _ref67 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
            _ref67$message = _ref67.message,
            e = _ref67$message === void 0 ? "" : _ref67$message,
            _ref67$extraInfo = _ref67.extraInfo,
            t = _ref67$extraInfo === void 0 ? {} : _ref67$extraInfo,
            _ref67$formatter = _ref67.formatter,
            r = _ref67$formatter === void 0 ? [] : _ref67$formatter;
          for (var _n51 = 0; _n51 < r.length; _n51++) {
            var _r$_n = r[_n51],
              _o33 = _r$_n.rule,
              _i19 = _r$_n.content,
              s = _r$_n.mode,
              _a15 = e.match(_o33);
            if (!_a15) continue;
            var _u8 = _i19;
            for (var _e77 = 1; _e77 < _a15.length; _e77++) _u8 = dg(_u8, "{$".concat(_e77, "}"), _a15[_e77]);
            for (var _e78 in t) _u8 = dg(_u8, "{".concat(_e78, "}"), t[_e78]);
            return "replace" === s ? _u8 : e + _u8;
          }
          return e;
        }({
          message: "[".concat(_r137.name, "]: ").concat(e.message),
          formatter: lg,
          extraInfo: {
            functionName: n
          }
        })), Promise.reject(e);
      });
    };
  e.callFunction = function(t) {
    var _e$config = e.config,
      n = _e$config.provider,
      o = _e$config.spaceId,
      i = t.name;
    var s, a;
    return t.data = t.data || {}, s = r, s = s.bind(e), a = function(_ref68) {
      var e = _ref68.name,
        _ref68$data = _ref68.data,
        t = _ref68$data === void 0 ? {} : _ref68$data;
      return "uni-id-co" === e && "secureNetworkHandshakeByWeixin" === t.method;
    }(t) ? s.call(e, t) : Sg(t) ? new wg({
      secretType: t.secretType,
      uniCloudIns: e
    }).wrapEncryptDataCallFunction(r.bind(e))(t) : function() {
      var _ref69 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
        e = _ref69.provider,
        t = _ref69.spaceId,
        r = _ref69.functionName;
      var _zd = zd(),
        n = _zd.appId,
        o = _zd.uniPlatform,
        i = _zd.osName;
      var s = o;
      "app" === o && (s = i);
      var a = function() {
        var _ref70 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
          e = _ref70.provider,
          t = _ref70.spaceId;
        var r = rd;
        if (!r) return {};
        e = function(e) {
          return "tencent" === e ? "tcb" : e;
        }(e);
        var n = r.find(function(r) {
          return r.provider === e && r.spaceId === t;
        });
        return n && n.config;
      }({
        provider: e,
        spaceId: t
      });
      if (!a || !a.accessControl || !a.accessControl.enable) return !1;
      var u = a.accessControl.function || {},
        c = Object.keys(u);
      if (0 === c.length) return !0;
      var l = function(e, t) {
        var r, n, o;
        for (var _i20 = 0; _i20 < e.length; _i20++) {
          var _s24 = e[_i20];
          _s24 !== t ? "*" !== _s24 ? _s24.split(",").map(function(e) {
            return e.trim();
          }).indexOf(t) > -1 && (n = _s24) : o = _s24 : r = _s24;
        }
        return r || n || o;
      }(c, r);
      if (!l) return !1;
      if ((u[l] || []).find(function() {
          var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
          return e.appId === n && (e.platform || "").toLowerCase() === s.toLowerCase();
        })) return !0;
      throw console.error("\u6B64\u5E94\u7528[appId: ".concat(n, ", platform: ").concat(s, "]\u4E0D\u5728\u4E91\u7AEF\u914D\u7F6E\u7684\u5141\u8BB8\u8BBF\u95EE\u7684\u5E94\u7528\u5217\u8868\u5185\uFF0C\u53C2\u8003\uFF1Ahttps://uniapp.dcloud.net.cn/uniCloud/secure-network.html#verify-client")), bg(yg);
    }({
      provider: n,
      spaceId: o,
      functionName: i
    }) ? new wg({
      secretType: t.secretType,
      uniCloudIns: e
    }).wrapVerifyClientCallFunction(r.bind(e))(t) : s(t), Object.defineProperty(a, "result", {
      get: function get() {
        return console.warn("当前返回结果为Promise类型，不可直接访问其result属性，详情请参考：https://uniapp.dcloud.net.cn/uniCloud/faq?id=promise"), {};
      }
    }), a.then(function(e) {
      return e;
    });
  };
}
wg = /*#__PURE__*/ _createClass2(function wg() {
  _classCallCheck2(this, wg);
  throw bg({
    message: "Platform ".concat(nd, " is not enabled, please check whether secure network module is enabled in your manifest.json")
  });
});
var Eg = Symbol("CLIENT_DB_INTERNAL");

function Ig(e, t) {
  return e.then = "DoNotReturnProxyWithAFunctionNamedThen", e._internalType = Eg, e.inspect = null, e.__v_raw = void 0, new Proxy(e, {
    get: function get(e, r, n) {
      if ("_uniClient" === r) return null;
      if ("symbol" == _typeof2(r)) return e[r];
      if (r in e || "string" != typeof r) {
        var _t62 = e[r];
        return "function" == typeof _t62 ? _t62.bind(e) : _t62;
      }
      return t.get(e, r, n);
    }
  });
}

function Ag(e) {
  return {
    on: function on(t, r) {
      e[t] = e[t] || [], e[t].indexOf(r) > -1 || e[t].push(r);
    },
    off: function off(t, r) {
      e[t] = e[t] || [];
      var n = e[t].indexOf(r); -
      1 !== n && e[t].splice(n, 1);
    }
  };
}
var Tg = ["db.Geo", "db.command", "command.aggregate"];

function Og(e, t) {
  return Tg.indexOf("".concat(e, ".").concat(t)) > -1;
}

function Cg(e) {
  switch (Jh(e = Rd(e))) {
    case "array":
      return e.map(function(e) {
        return Cg(e);
      });
    case "object":
      return e._internalType === Eg || Object.keys(e).forEach(function(t) {
        e[t] = Cg(e[t]);
      }), e;
    case "regexp":
      return {
        $regexp: {
          source: e.source,
          flags: e.flags
        }
      };
    case "date":
      return {
        $date: e.toISOString()
      };
    default:
      return e;
  }
}

function Pg(e) {
  return e && e.content && e.content.$method;
}
var Rg = /*#__PURE__*/ function() {
  function Rg(e, t, r) {
    _classCallCheck2(this, Rg);
    this.content = e, this.prevStage = t || null, this.udb = null, this._database = r;
  }
  _createClass2(Rg, [{
    key: "toJSON",
    value: function toJSON() {
      var e = this;
      var t = [e.content];
      for (; e.prevStage;) e = e.prevStage, t.push(e.content);
      return {
        $db: t.reverse().map(function(e) {
          return {
            $method: e.$method,
            $param: Cg(e.$param)
          };
        })
      };
    }
  }, {
    key: "toString",
    value: function toString() {
      return JSON.stringify(this.toJSON());
    }
  }, {
    key: "getAction",
    value: function getAction() {
      var e = this.toJSON().$db.find(function(e) {
        return "action" === e.$method;
      });
      return e && e.$param && e.$param[0];
    }
  }, {
    key: "getCommand",
    value: function getCommand() {
      return {
        $db: this.toJSON().$db.filter(function(e) {
          return "action" !== e.$method;
        })
      };
    }
  }, {
    key: "isAggregate",
    get: function get() {
      var e = this;
      for (; e;) {
        var _t63 = Pg(e),
          r = Pg(e.prevStage);
        if ("aggregate" === _t63 && "collection" === r || "pipeline" === _t63) return !0;
        e = e.prevStage;
      }
      return !1;
    }
  }, {
    key: "isCommand",
    get: function get() {
      var e = this;
      for (; e;) {
        if ("command" === Pg(e)) return !0;
        e = e.prevStage;
      }
      return !1;
    }
  }, {
    key: "isAggregateCommand",
    get: function get() {
      var e = this;
      for (; e;) {
        var _t64 = Pg(e),
          r = Pg(e.prevStage);
        if ("aggregate" === _t64 && "command" === r) return !0;
        e = e.prevStage;
      }
      return !1;
    }
  }, {
    key: "getNextStageFn",
    value: function getNextStageFn(e) {
      var t = this;
      return function() {
        return jg({
          $method: e,
          $param: Cg(Array.from(arguments))
        }, t, t._database);
      };
    }
  }, {
    key: "count",
    get: function get() {
      return this.isAggregate ? this.getNextStageFn("count") : function() {
        return this._send("count", Array.from(arguments));
      };
    }
  }, {
    key: "remove",
    get: function get() {
      return this.isCommand ? this.getNextStageFn("remove") : function() {
        return this._send("remove", Array.from(arguments));
      };
    }
  }, {
    key: "get",
    value: function get() {
      return this._send("get", Array.from(arguments));
    }
  }, {
    key: "add",
    get: function get() {
      return this.isCommand ? this.getNextStageFn("add") : function() {
        return this._send("add", Array.from(arguments));
      };
    }
  }, {
    key: "update",
    value: function update() {
      return this._send("update", Array.from(arguments));
    }
  }, {
    key: "end",
    value: function end() {
      return this._send("end", Array.from(arguments));
    }
  }, {
    key: "set",
    get: function get() {
      return this.isCommand ? this.getNextStageFn("set") : function() {
        throw new Error("JQL禁止使用set方法");
      };
    }
  }, {
    key: "_send",
    value: function _send(e, t) {
      var r = this.getAction(),
        n = this.getCommand();
      return n.$db.push({
        $method: e,
        $param: Cg(t)
      }), this._database._callCloudFunction({
        action: r,
        command: n
      });
    }
  }]);
  return Rg;
}();

function jg(e, t, r) {
  return Ig(new Rg(e, t, r), {
    get: function get(e, t) {
      var n = "db";
      return e && e.content && (n = e.content.$method), Og(n, t) ? jg({
        $method: t
      }, e, r) : function() {
        return jg({
          $method: t,
          $param: Cg(Array.from(arguments))
        }, e, r);
      };
    }
  });
}

function Lg(_ref71) {
  var e = _ref71.path,
    t = _ref71.method;
  return /*#__PURE__*/ function() {
    function _class13() {
      _classCallCheck2(this, _class13);
      this.param = Array.from(arguments);
    }
    _createClass2(_class13, [{
      key: "toJSON",
      value: function toJSON() {
        return {
          $newDb: [].concat(_toConsumableArray2(e.map(function(e) {
            return {
              $method: e
            };
          })), [{
            $method: t,
            $param: this.param
          }])
        };
      }
    }, {
      key: "toString",
      value: function toString() {
        return JSON.stringify(this.toJSON());
      }
    }]);
    return _class13;
  }();
}

function Bg(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return Ig(new e(t), {
    get: function get(e, t) {
      return Og("db", t) ? jg({
        $method: t
      }, null, e) : function() {
        return jg({
          $method: t,
          $param: Cg(Array.from(arguments))
        }, null, e);
      };
    }
  });
}
var Ug = /*#__PURE__*/ function(_ref72) {
  _inherits2(Ug, _ref72);
  var _super11 = _createSuper2(Ug);

  function Ug() {
    _classCallCheck2(this, Ug);
    return _super11.apply(this, arguments);
  }
  _createClass2(Ug, [{
    key: "_parseResult",
    value: function _parseResult(e) {
      return this._isJQL ? e.result : e;
    }
  }, {
    key: "_callCloudFunction",
    value: function _callCloudFunction(_ref73) {
      var _this24 = this;
      var e = _ref73.action,
        t = _ref73.command,
        r = _ref73.multiCommand,
        n = _ref73.queryList;

      function o(e, t) {
        if (r && n)
          for (var _r138 = 0; _r138 < n.length; _r138++) {
            var _o34 = n[_r138];
            _o34.udb && "function" == typeof _o34.udb.setResult && (t ? _o34.udb.setResult(t) : _o34.udb.setResult(e.result.dataList[_r138]));
          }
      }
      var i = this,
        s = this._isJQL ? "databaseForJQL" : "database";

      function a(e) {
        return i._callback("error", [e]), hd(dd(s, "fail"), e).then(function() {
          return hd(dd(s, "complete"), e);
        }).then(function() {
          return o(null, e), Ed(md, {
            type: yd,
            content: e
          }), Promise.reject(e);
        });
      }
      var u = hd(dd(s, "invoke")),
        c = this._uniClient;
      return u.then(function() {
        return c.callFunction({
          name: "DCloud-clientDB",
          type: Zh,
          data: {
            action: e,
            command: t,
            multiCommand: r
          }
        });
      }).then(function(e) {
        var _e$result = e.result,
          t = _e$result.code,
          r = _e$result.message,
          n = _e$result.token,
          u = _e$result.tokenExpired,
          _e$result$systemInfo = _e$result.systemInfo,
          c = _e$result$systemInfo === void 0 ? [] : _e$result$systemInfo;
        if (c)
          for (var _o35 = 0; _o35 < c.length; _o35++) {
            var _c$_o = c[_o35],
              _e79 = _c$_o.level,
              _t65 = _c$_o.message,
              _r139 = _c$_o.detail;
            var _n52 = "[System Info]" + _t65;
            _r139 && (_n52 = "".concat(_n52, "\n\u8BE6\u7EC6\u4FE1\u606F\uFF1A").concat(_r139)), (console[_e79] || console.log)(_n52);
          }
        if (t) return a(new Cd({
          code: t,
          message: r,
          requestId: e.requestId
        }));
        e.result.errCode = e.result.errCode || e.result.code, e.result.errMsg = e.result.errMsg || e.result.message, n && u && (Ld({
          token: n,
          tokenExpired: u
        }), _this24._callbackAuth("refreshToken", [{
          token: n,
          tokenExpired: u
        }]), _this24._callback("refreshToken", [{
          token: n,
          tokenExpired: u
        }]), Ed(vd, {
          token: n,
          tokenExpired: u
        }));
        var l = [{
          prop: "affectedDocs",
          tips: "affectedDocs不再推荐使用，请使用inserted/deleted/updated/data.length替代"
        }, {
          prop: "code",
          tips: "code不再推荐使用，请使用errCode替代"
        }, {
          prop: "message",
          tips: "message不再推荐使用，请使用errMsg替代"
        }];
        var _loop4 = function _loop4() {
          var _l$_o = l[_o36],
            t = _l$_o.prop,
            r = _l$_o.tips;
          if (t in e.result) {
            var _n53 = e.result[t];
            Object.defineProperty(e.result, t, {
              get: function get() {
                return console.warn(r), _n53;
              }
            });
          }
        };
        for (var _o36 = 0; _o36 < l.length; _o36++) {
          _loop4();
        }
        return f = e, hd(dd(s, "success"), f).then(function() {
          return hd(dd(s, "complete"), f);
        }).then(function() {
          o(f, null);
          var e = i._parseResult(f);
          return Ed(md, {
            type: yd,
            content: e
          }), Promise.resolve(e);
        });
        var f;
      }, function(e) {
        return /fc_function_not_found|FUNCTION_NOT_FOUND/g.test(e.message) && console.warn("clientDB未初始化，请在web控制台保存一次schema以开启clientDB"), a(new Cd({
          code: e.code || "SYSTEM_ERROR",
          message: e.message,
          requestId: e.requestId
        }));
      });
    }
  }]);
  return Ug;
}( /*#__PURE__*/ function() {
  function _class14() {
    var _ref74 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
      _ref74$uniClient = _ref74.uniClient,
      e = _ref74$uniClient === void 0 ? {} : _ref74$uniClient,
      _ref74$isJQL = _ref74.isJQL,
      t = _ref74$isJQL === void 0 ? !1 : _ref74$isJQL;
    _classCallCheck2(this, _class14);
    this._uniClient = e, this._authCallBacks = {}, this._dbCallBacks = {}, e._isDefault && (this._dbCallBacks = ad("_globalUniCloudDatabaseCallback")), t || (this.auth = Ag(this._authCallBacks)), this._isJQL = t, Object.assign(this, Ag(this._dbCallBacks)), this.env = Ig({}, {
      get: function get(e, t) {
        return {
          $env: t
        };
      }
    }), this.Geo = Ig({}, {
      get: function get(e, t) {
        return Lg({
          path: ["Geo"],
          method: t
        });
      }
    }), this.serverDate = Lg({
      path: [],
      method: "serverDate"
    }), this.RegExp = Lg({
      path: [],
      method: "RegExp"
    });
  }
  _createClass2(_class14, [{
    key: "getCloudEnv",
    value: function getCloudEnv(e) {
      if ("string" != typeof e || !e.trim()) throw new Error("getCloudEnv参数错误");
      return {
        $env: e.replace("$cloudEnv_", "")
      };
    }
  }, {
    key: "_callback",
    value: function _callback(e, t) {
      var r = this._dbCallBacks;
      r[e] && r[e].forEach(function(e) {
        e.apply(void 0, _toConsumableArray2(t));
      });
    }
  }, {
    key: "_callbackAuth",
    value: function _callbackAuth(e, t) {
      var r = this._authCallBacks;
      r[e] && r[e].forEach(function(e) {
        e.apply(void 0, _toConsumableArray2(t));
      });
    }
  }, {
    key: "multiSend",
    value: function multiSend() {
      var e = Array.from(arguments),
        t = e.map(function(e) {
          var t = e.getAction(),
            r = e.getCommand();
          if ("getTemp" !== r.$db[r.$db.length - 1].$method) throw new Error("multiSend只支持子命令内使用getTemp");
          return {
            action: t,
            command: r
          };
        });
      return this._callCloudFunction({
        multiCommand: t,
        queryList: e
      });
    }
  }]);
  return _class14;
}());
var zg = "token无效，跳转登录页面",
  $g = "token过期，跳转登录页面",
  Dg = {
    TOKEN_INVALID_TOKEN_EXPIRED: $g,
    TOKEN_INVALID_INVALID_CLIENTID: zg,
    TOKEN_INVALID: zg,
    TOKEN_INVALID_WRONG_TOKEN: zg,
    TOKEN_INVALID_ANONYMOUS_USER: zg
  },
  Fg = {
    "uni-id-token-expired": $g,
    "uni-id-check-token-failed": zg,
    "uni-id-token-not-exist": zg,
    "uni-id-check-device-feature-failed": zg
  },
  Ng = _objectSpread2(_objectSpread2(_objectSpread2({}, Dg), Fg), {}, {
    default: "用户未登录或登录状态过期，自动跳转登录页面"
  });

function Mg(e, t) {
  var r = "";
  return r = e ? "".concat(e, "/").concat(t) : t, r.replace(/^\//, "");
}

function qg() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [];
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "";
  var r = [],
    n = [];
  return e.forEach(function(e) {
    !0 === e.needLogin ? r.push(Mg(t, e.path)) : !1 === e.needLogin && n.push(Mg(t, e.path));
  }), {
    needLoginPage: r,
    notNeedLoginPage: n
  };
}

function Wg(e) {
  return e.split("?")[0].replace(/^\//, "");
}

function Hg() {
  return function(e) {
    var t = e && e.$page && e.$page.fullPath;
    return t ? ("/" !== t.charAt(0) && (t = "/" + t), t) : "";
  }(function() {
    var e = getCurrentPages();
    return e[e.length - 1];
  }());
}

function Vg() {
  return Wg(Hg());
}

function Kg() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "";
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  if (!e) return !1;
  if (!(t && t.list && t.list.length)) return !1;
  var r = t.list,
    n = Wg(e);
  return r.some(function(e) {
    return e.pagePath === n;
  });
}
var Zg = !!zh.uniIdRouter,
  _ref75 = function() {
    var _ref48 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : zh,
      _ref48$pages = _ref48.pages,
      e = _ref48$pages === void 0 ? [] : _ref48$pages,
      _ref48$subPackages = _ref48.subPackages,
      t = _ref48$subPackages === void 0 ? [] : _ref48$subPackages,
      _ref48$uniIdRouter = _ref48.uniIdRouter,
      r = _ref48$uniIdRouter === void 0 ? {} : _ref48$uniIdRouter,
      _ref48$tabBar = _ref48.tabBar,
      n = _ref48$tabBar === void 0 ? {} : _ref48$tabBar;
    var o = r.loginPage,
      _r$needLogin = r.needLogin,
      i = _r$needLogin === void 0 ? [] : _r$needLogin,
      _r$resToLogin = r.resToLogin,
      s = _r$resToLogin === void 0 ? !0 : _r$resToLogin,
      _qg = qg(e),
      a = _qg.needLoginPage,
      u = _qg.notNeedLoginPage,
      _ref49 = function() {
        var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [];
        var t = [],
          r = [];
        return e.forEach(function(e) {
          var n = e.root,
            _e$pages = e.pages,
            o = _e$pages === void 0 ? [] : _e$pages,
            _qg2 = qg(o, n),
            i = _qg2.needLoginPage,
            s = _qg2.notNeedLoginPage;
          t.push.apply(t, _toConsumableArray2(i)), r.push.apply(r, _toConsumableArray2(s));
        }), {
          needLoginPage: t,
          notNeedLoginPage: r
        };
      }(t),
      c = _ref49.needLoginPage,
      l = _ref49.notNeedLoginPage;
    return {
      loginPage: o,
      routerNeedLogin: i,
      resToLogin: s,
      needLoginPage: [].concat(_toConsumableArray2(a), _toConsumableArray2(c)),
      notNeedLoginPage: [].concat(_toConsumableArray2(u), _toConsumableArray2(l)),
      loginPageInTabBar: Kg(o, n)
    };
  }(),
  Jg = _ref75.loginPage,
  Gg = _ref75.routerNeedLogin,
  Yg = _ref75.resToLogin,
  Qg = _ref75.needLoginPage,
  Xg = _ref75.notNeedLoginPage,
  em = _ref75.loginPageInTabBar;
if (Qg.indexOf(Jg) > -1) throw new Error("Login page [".concat(Jg, "] should not be \"needLogin\", please check your pages.json"));

function tm(e) {
  var t = Vg();
  if ("/" === e.charAt(0)) return e;
  var _e$split3 = e.split("?"),
    _e$split4 = _slicedToArray2(_e$split3, 2),
    r = _e$split4[0],
    n = _e$split4[1],
    o = r.replace(/^\//, "").split("/"),
    i = t.split("/");
  i.pop();
  for (var _s25 = 0; _s25 < o.length; _s25++) {
    var _e80 = o[_s25];
    ".." === _e80 ? i.pop() : "." !== _e80 && i.push(_e80);
  }
  return "" === i[0] && i.shift(), "/" + i.join("/") + (n ? "?" + n : "");
}

function rm(_ref76) {
  var e = _ref76.redirect;
  var t = Wg(e),
    r = Wg(Jg);
  return Vg() !== r && t !== r;
}

function nm() {
  var _ref77 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
    e = _ref77.api,
    t = _ref77.redirect;
  if (!t || !rm({
      redirect: t
    })) return;
  var r = (o = t, "/" !== (n = Jg).charAt(0) && (n = "/" + n), o ? n.indexOf("?") > -1 ? n + "&uniIdRedirectUrl=".concat(encodeURIComponent(o)) : n + "?uniIdRedirectUrl=".concat(encodeURIComponent(o)) : n);
  var n, o;
  em ? "navigateTo" !== e && "redirectTo" !== e || (e = "switchTab") : "switchTab" === e && (e = "navigateTo");
  var i = {
    navigateTo: ar.navigateTo,
    redirectTo: ar.redirectTo,
    switchTab: ar.switchTab,
    reLaunch: ar.reLaunch
  };
  setTimeout(function() {
    i[e]({
      url: r
    });
  }, 0);
}

function om() {
  var _ref78 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
    e = _ref78.url;
  var t = {
      abortLoginPageJump: !1,
      autoToLoginPage: !1
    },
    r = function() {
      var _jd4 = jd(),
        e = _jd4.token,
        t = _jd4.tokenExpired;
      var r;
      if (e) {
        if (t < Date.now()) {
          var _e81 = "uni-id-token-expired";
          r = {
            errCode: _e81,
            errMsg: Ng[_e81]
          };
        }
      } else {
        var _e82 = "uni-id-check-token-failed";
        r = {
          errCode: _e82,
          errMsg: Ng[_e82]
        };
      }
      return r;
    }();
  if (function(e) {
      var t = Wg(tm(e));
      return !(Xg.indexOf(t) > -1) && (Qg.indexOf(t) > -1 || Gg.some(function(t) {
        return r = e, new RegExp(t).test(r);
        var r;
      }));
    }(e) && r) {
    if (r.uniIdRedirectUrl = e, Sd(_d).length > 0) return setTimeout(function() {
      Ed(_d, r);
    }, 0), t.abortLoginPageJump = !0, t;
    t.autoToLoginPage = !0;
  }
  return t;
}

function im() {
  ! function() {
    var e = Hg(),
      _om = om({
        url: e
      }),
      t = _om.abortLoginPageJump,
      r = _om.autoToLoginPage;
    t || r && nm({
      api: "redirectTo",
      redirect: e
    });
  }();
  var e = ["navigateTo", "redirectTo", "reLaunch", "switchTab"];
  var _loop5 = function _loop5() {
    var r = e[_t66];
    ar.addInterceptor(r, {
      invoke: function invoke(e) {
        var _om2 = om({
            url: e.url
          }),
          t = _om2.abortLoginPageJump,
          n = _om2.autoToLoginPage;
        return t ? e : n ? (nm({
          api: r,
          redirect: tm(e.url)
        }), !1) : e;
      }
    });
  };
  for (var _t66 = 0; _t66 < e.length; _t66++) {
    _loop5();
  }
}

function sm() {
  this.onResponse(function(e) {
    var t = e.type,
      r = e.content;
    var n = !1;
    switch (t) {
      case "cloudobject":
        n = function(e) {
          if ("object" != _typeof2(e)) return !1;
          var _ref79 = e || {},
            t = _ref79.errCode;
          return t in Ng;
        }(r);
        break;
      case "clientdb":
        n = function(e) {
          if ("object" != _typeof2(e)) return !1;
          var _ref80 = e || {},
            t = _ref80.errCode;
          return t in Dg;
        }(r);
    }
    n && function() {
      var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      var t = Sd(_d);
      Td().then(function() {
        var r = Hg();
        if (r && rm({
            redirect: r
          })) return t.length > 0 ? Ed(_d, Object.assign({
          uniIdRedirectUrl: r
        }, e)) : void(Jg && nm({
          api: "navigateTo",
          redirect: r
        }));
      });
    }(r);
  });
}

function am(e) {
  var t;
  (t = e).onResponse = function(e) {
      kd(md, e);
    }, t.offResponse = function(e) {
      xd(md, e);
    },
    function(e) {
      e.onNeedLogin = function(e) {
        kd(_d, e);
      }, e.offNeedLogin = function(e) {
        xd(_d, e);
      }, Zg && (ad(_g).needLoginInit || (ad(_g).needLoginInit = !0, Td().then(function() {
        im.call(e);
      }), Yg && sm.call(e)));
    }(e),
    function(e) {
      e.onRefreshToken = function(e) {
        kd(vd, e);
      }, e.offRefreshToken = function(e) {
        xd(vd, e);
      };
    }(e);
}
var um;
var cm = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
  lm = /^(?:[A-Za-z\d+/]{4})*?(?:[A-Za-z\d+/]{2}(?:==)?|[A-Za-z\d+/]{3}=?)?$/;

function fm() {
  var e = jd().token || "",
    t = e.split(".");
  if (!e || 3 !== t.length) return {
    uid: null,
    role: [],
    permission: [],
    tokenExpired: 0
  };
  var r;
  try {
    r = JSON.parse((n = t[1], decodeURIComponent(um(n).split("").map(function(e) {
      return "%" + ("00" + e.charCodeAt(0).toString(16)).slice(-2);
    }).join(""))));
  } catch (o) {
    throw new Error("获取当前用户信息出错，详细错误信息为：" + o.message);
  }
  var n;
  return r.tokenExpired = 1e3 * r.exp, delete r.exp, delete r.iat, r;
}
um = "function" != typeof atob ? function(e) {
  if (e = String(e).replace(/[\t\n\f\r ]+/g, ""), !lm.test(e)) throw new Error("Failed to execute 'atob' on 'Window': The string to be decoded is not correctly encoded.");
  var t;
  e += "==".slice(2 - (3 & e.length));
  for (var r, n, o = "", i = 0; i < e.length;) t = cm.indexOf(e.charAt(i++)) << 18 | cm.indexOf(e.charAt(i++)) << 12 | (r = cm.indexOf(e.charAt(i++))) << 6 | (n = cm.indexOf(e.charAt(i++))), o += 64 === r ? String.fromCharCode(t >> 16 & 255) : 64 === n ? String.fromCharCode(t >> 16 & 255, t >> 8 & 255) : String.fromCharCode(t >> 16 & 255, t >> 8 & 255, 255 & t);
  return o;
} : atob;
var hm = function(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}($h(function(e, t) {
  Object.defineProperty(t, "__esModule", {
    value: !0
  });
  var r = "chooseAndUploadFile:ok",
    n = "chooseAndUploadFile:fail";

  function o(e, t) {
    return e.tempFiles.forEach(function(e, r) {
      e.name || (e.name = e.path.substring(e.path.lastIndexOf("/") + 1)), t && (e.fileType = t), e.cloudPath = Date.now() + "_" + r + e.name.substring(e.name.lastIndexOf("."));
    }), e.tempFilePaths || (e.tempFilePaths = e.tempFiles.map(function(e) {
      return e.path;
    })), e;
  }

  function i(e, t, _ref81) {
    var n = _ref81.onChooseFile,
      o = _ref81.onUploadProgress;
    return t.then(function(e) {
      if (n) {
        var _t67 = n(e);
        if (void 0 !== _t67) return Promise.resolve(_t67).then(function(t) {
          return void 0 === t ? e : t;
        });
      }
      return e;
    }).then(function(t) {
      return !1 === t ? {
        errMsg: r,
        tempFilePaths: [],
        tempFiles: []
      } : function(e, t) {
        var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 5;
        var o = arguments.length > 3 ? arguments[3] : undefined;
        (t = Object.assign({}, t)).errMsg = r;
        var i = t.tempFiles,
          s = i.length;
        var a = 0;
        return new Promise(function(r) {
          for (; a < n;) u();

          function u() {
            var n = a++;
            if (n >= s) return void(!i.find(function(e) {
              return !e.url && !e.errMsg;
            }) && r(t));
            var c = i[n];
            e.uploadFile({
              provider: c.provider,
              filePath: c.path,
              cloudPath: c.cloudPath,
              fileType: c.fileType,
              cloudPathAsRealPath: c.cloudPathAsRealPath,
              onUploadProgress: function onUploadProgress(e) {
                e.index = n, e.tempFile = c, e.tempFilePath = c.path, o && o(e);
              }
            }).then(function(e) {
              c.url = e.fileID, n < s && u();
            }).catch(function(e) {
              c.errMsg = e.errMsg || e.message, n < s && u();
            });
          }
        });
      }(e, t, 5, o);
    });
  }
  t.initChooseAndUploadFile = function(e) {
    return function() {
      var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {
        type: "all"
      };
      return "image" === t.type ? i(e, function(e) {
        var t = e.count,
          r = e.sizeType,
          _e$sourceType = e.sourceType,
          i = _e$sourceType === void 0 ? ["album", "camera"] : _e$sourceType,
          s = e.extension;
        return new Promise(function(e, a) {
          ar.chooseImage({
            count: t,
            sizeType: r,
            sourceType: i,
            extension: s,
            success: function success(t) {
              e(o(t, "image"));
            },
            fail: function fail(e) {
              a({
                errMsg: e.errMsg.replace("chooseImage:fail", n)
              });
            }
          });
        });
      }(t), t) : "video" === t.type ? i(e, function(e) {
        var t = e.camera,
          r = e.compressed,
          i = e.maxDuration,
          _e$sourceType2 = e.sourceType,
          s = _e$sourceType2 === void 0 ? ["album", "camera"] : _e$sourceType2,
          a = e.extension;
        return new Promise(function(e, u) {
          ar.chooseVideo({
            camera: t,
            compressed: r,
            maxDuration: i,
            sourceType: s,
            extension: a,
            success: function success(t) {
              var r = t.tempFilePath,
                n = t.duration,
                i = t.size,
                s = t.height,
                a = t.width;
              e(o({
                errMsg: "chooseVideo:ok",
                tempFilePaths: [r],
                tempFiles: [{
                  name: t.tempFile && t.tempFile.name || "",
                  path: r,
                  size: i,
                  type: t.tempFile && t.tempFile.type || "",
                  width: a,
                  height: s,
                  duration: n,
                  fileType: "video",
                  cloudPath: ""
                }]
              }, "video"));
            },
            fail: function fail(e) {
              u({
                errMsg: e.errMsg.replace("chooseVideo:fail", n)
              });
            }
          });
        });
      }(t), t) : i(e, function(e) {
        var t = e.count,
          r = e.extension;
        return new Promise(function(e, i) {
          var s = ar.chooseFile;
          if (void 0 !== sr && "function" == typeof sr.chooseMessageFile && (s = sr.chooseMessageFile), "function" != typeof s) return i({
            errMsg: n + " 请指定 type 类型，该平台仅支持选择 image 或 video。"
          });
          s({
            type: "all",
            count: t,
            extension: r,
            success: function success(t) {
              e(o(t));
            },
            fail: function fail(e) {
              i({
                errMsg: e.errMsg.replace("chooseFile:fail", n)
              });
            }
          });
        });
      }(t), t);
    };
  };
}));
var dm = "manual";

function pm(e) {
  return {
    props: {
      localdata: {
        type: Array,
        default: function _default() {
          return [];
        }
      },
      options: {
        type: [Object, Array],
        default: function _default() {
          return {};
        }
      },
      spaceInfo: {
        type: Object,
        default: function _default() {
          return {};
        }
      },
      collection: {
        type: [String, Array],
        default: ""
      },
      action: {
        type: String,
        default: ""
      },
      field: {
        type: String,
        default: ""
      },
      orderby: {
        type: String,
        default: ""
      },
      where: {
        type: [String, Object],
        default: ""
      },
      pageData: {
        type: String,
        default: "add"
      },
      pageCurrent: {
        type: Number,
        default: 1
      },
      pageSize: {
        type: Number,
        default: 20
      },
      getcount: {
        type: [Boolean, String],
        default: !1
      },
      gettree: {
        type: [Boolean, String],
        default: !1
      },
      gettreepath: {
        type: [Boolean, String],
        default: !1
      },
      startwith: {
        type: String,
        default: ""
      },
      limitlevel: {
        type: Number,
        default: 10
      },
      groupby: {
        type: String,
        default: ""
      },
      groupField: {
        type: String,
        default: ""
      },
      distinct: {
        type: [Boolean, String],
        default: !1
      },
      foreignKey: {
        type: String,
        default: ""
      },
      loadtime: {
        type: String,
        default: "auto"
      },
      manual: {
        type: Boolean,
        default: !1
      }
    },
    data: function data() {
      return {
        mixinDatacomLoading: !1,
        mixinDatacomHasMore: !1,
        mixinDatacomResData: [],
        mixinDatacomErrorMessage: "",
        mixinDatacomPage: {},
        mixinDatacomError: null
      };
    },
    created: function created() {
      var _this25 = this;
      this.mixinDatacomPage = {
        current: this.pageCurrent,
        size: this.pageSize,
        count: 0
      }, this.$watch(function() {
        var e = [];
        return ["pageCurrent", "pageSize", "localdata", "collection", "action", "field", "orderby", "where", "getont", "getcount", "gettree", "groupby", "groupField", "distinct"].forEach(function(t) {
          e.push(_this25[t]);
        }), e;
      }, function(e, t) {
        if (_this25.loadtime === dm) return;
        var r = !1;
        var n = [];
        for (var _o37 = 2; _o37 < e.length; _o37++) e[_o37] !== t[_o37] && (n.push(e[_o37]), r = !0);
        e[0] !== t[0] && (_this25.mixinDatacomPage.current = _this25.pageCurrent), _this25.mixinDatacomPage.size = _this25.pageSize, _this25.onMixinDatacomPropsChange(r, n);
      });
    },
    methods: {
      onMixinDatacomPropsChange: function onMixinDatacomPropsChange(e, t) {},
      mixinDatacomEasyGet: function mixinDatacomEasyGet() {
        var _this26 = this;
        var _ref82 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
          _ref82$getone = _ref82.getone,
          e = _ref82$getone === void 0 ? !1 : _ref82$getone,
          t = _ref82.success,
          r = _ref82.fail;
        this.mixinDatacomLoading || (this.mixinDatacomLoading = !0, this.mixinDatacomErrorMessage = "", this.mixinDatacomError = null, this.mixinDatacomGet().then(function(r) {
          _this26.mixinDatacomLoading = !1;
          var _r$result = r.result,
            n = _r$result.data,
            o = _r$result.count;
          _this26.getcount && (_this26.mixinDatacomPage.count = o), _this26.mixinDatacomHasMore = n.length < _this26.pageSize;
          var i = e ? n.length ? n[0] : void 0 : n;
          _this26.mixinDatacomResData = i, t && t(i);
        }).catch(function(e) {
          _this26.mixinDatacomLoading = !1, _this26.mixinDatacomErrorMessage = e, _this26.mixinDatacomError = e, r && r(e);
        }));
      },
      mixinDatacomGet: function mixinDatacomGet() {
        var _r40;
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
        var r;
        t = t || {}, r = "undefined" != typeof __uniX && __uniX ? e.databaseForJQL(this.spaceInfo) : e.database(this.spaceInfo);
        var n = t.action || this.action;
        n && (r = r.action(n));
        var o = t.collection || this.collection;
        r = Array.isArray(o) ? (_r40 = r).collection.apply(_r40, _toConsumableArray2(o)) : r.collection(o);
        var i = t.where || this.where;
        i && Object.keys(i).length && (r = r.where(i));
        var s = t.field || this.field;
        s && (r = r.field(s));
        var a = t.foreignKey || this.foreignKey;
        a && (r = r.foreignKey(a));
        var u = t.groupby || this.groupby;
        u && (r = r.groupBy(u));
        var c = t.groupField || this.groupField;
        c && (r = r.groupField(c)), !0 === (void 0 !== t.distinct ? t.distinct : this.distinct) && (r = r.distinct());
        var l = t.orderby || this.orderby;
        l && (r = r.orderBy(l));
        var f = void 0 !== t.pageCurrent ? t.pageCurrent : this.mixinDatacomPage.current,
          h = void 0 !== t.pageSize ? t.pageSize : this.mixinDatacomPage.size,
          d = void 0 !== t.getcount ? t.getcount : this.getcount,
          p = void 0 !== t.gettree ? t.gettree : this.gettree,
          g = void 0 !== t.gettreepath ? t.gettreepath : this.gettreepath,
          m = {
            getCount: d
          },
          _ = {
            limitLevel: void 0 !== t.limitlevel ? t.limitlevel : this.limitlevel,
            startWith: void 0 !== t.startwith ? t.startwith : this.startwith
          };
        return p && (m.getTree = _), g && (m.getTreePath = _), r = r.skip(h * (f - 1)).limit(h).get(m), r;
      }
    }
  };
}

function gm(e) {
  return ad("_globalUniCloudSecureNetworkCache__{spaceId}".replace("{spaceId}", e.config.spaceId));
}

function mm() {
  return _mm.apply(this, arguments);
}

function _mm() {
  _mm = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee63() {
    var _ref96,
      e,
      _ref96$callLoginByWei,
      t,
      r,
      n,
      o,
      _args16 = arguments;
    return _regeneratorRuntime2().wrap(function _callee63$(_context65) {
      while (1) switch (_context65.prev = _context65.next) {
        case 0:
          _ref96 = _args16.length > 0 && _args16[0] !== undefined ? _args16[0] : {}, e = _ref96.openid, _ref96$callLoginByWei = _ref96.callLoginByWeixin, t = _ref96$callLoginByWei === void 0 ? !1 : _ref96$callLoginByWei;
          r = gm(this);
          if (!(e && t)) {
            _context65.next = 4;
            break;
          }
          throw new Error("[SecureNetwork] openid and callLoginByWeixin cannot be passed at the same time");
        case 4:
          if (!e) {
            _context65.next = 6;
            break;
          }
          return _context65.abrupt("return", (r.mpWeixinOpenid = e, {}));
        case 6:
          _context65.next = 8;
          return new Promise(function(e, t) {
            ar.login({
              success: function success(t) {
                e(t.code);
              },
              fail: function fail(e) {
                t(new Error(e.errMsg));
              }
            });
          });
        case 8:
          n = _context65.sent;
          o = this.importObject("uni-id-co", {
            customUI: !0
          });
          _context65.next = 12;
          return o.secureNetworkHandshakeByWeixin({
            code: n,
            callLoginByWeixin: t
          });
        case 12:
          r.mpWeixinCode = n;
          return _context65.abrupt("return", {
            code: n
          });
        case 14:
        case "end":
          return _context65.stop();
      }
    }, _callee63, this);
  }));
  return _mm.apply(this, arguments);
}

function _m(_x46) {
  return _m2.apply(this, arguments);
}

function _m2() {
  _m2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee64(e) {
    var t;
    return _regeneratorRuntime2().wrap(function _callee64$(_context66) {
      while (1) switch (_context66.prev = _context66.next) {
        case 0:
          t = gm(this);
          return _context66.abrupt("return", (t.initPromise || (t.initPromise = mm.call(this, e).then(function(e) {
            return e;
          }).catch(function(e) {
            throw delete t.initPromise, e;
          })), t.initPromise));
        case 2:
        case "end":
          return _context66.stop();
      }
    }, _callee64, this);
  }));
  return _m2.apply(this, arguments);
}

function vm(e) {
  Dd = e;
}

function ym(e) {
  var t = sr.canIUse("getAppBaseInfo"),
    r = {
      getAppBaseInfo: t ? ar.getAppBaseInfo : ar.getSystemInfo,
      getPushClientId: ar.getPushClientId
    };
  return function(n) {
    return new Promise(function(o, i) {
      t && "getAppBaseInfo" === e ? o(r[e]()) : r[e](_objectSpread2(_objectSpread2({}, n), {}, {
        success: function success(e) {
          o(e);
        },
        fail: function fail(e) {
          i(e);
        }
      }));
    });
  };
}
var bm = /*#__PURE__*/ function(_ref83) {
  _inherits2(bm, _ref83);
  var _super12 = _createSuper2(bm);

  function bm() {
    var _this27;
    _classCallCheck2(this, bm);
    _this27 = _super12.call(this), _this27._uniPushMessageCallback = _this27._receivePushMessage.bind(_assertThisInitialized2(_this27)), _this27._currentMessageId = -1, _this27._payloadQueue = [];
    return _this27;
  }
  _createClass2(bm, [{
    key: "init",
    value: function init() {
      var _this28 = this;
      return Promise.all([ym("getAppBaseInfo")(), ym("getPushClientId")()]).then(function() {
        var _ref84 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [],
          _ref85 = _slicedToArray2(_ref84, 2),
          _ref85$ = _ref85[0],
          _ref85$2 = _ref85$ === void 0 ? {} : _ref85$,
          e = _ref85$2.appId,
          _ref85$3 = _ref85[1],
          _ref85$4 = _ref85$3 === void 0 ? {} : _ref85$3,
          t = _ref85$4.cid;
        if (!e) throw new Error("Invalid appId, please check the manifest.json file");
        if (!t) throw new Error("Invalid push client id");
        _this28._appId = e, _this28._pushClientId = t, _this28._seqId = Date.now() + "-" + Math.floor(9e5 * Math.random() + 1e5), _this28.emit("open"), _this28._initMessageListener();
      }, function(e) {
        throw _this28.emit("error", e), _this28.close(), e;
      });
    }
  }, {
    key: "open",
    value: function() {
      var _open = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee49() {
        return _regeneratorRuntime2().wrap(function _callee49$(_context51) {
          while (1) switch (_context51.prev = _context51.next) {
            case 0:
              return _context51.abrupt("return", this.init());
            case 1:
            case "end":
              return _context51.stop();
          }
        }, _callee49, this);
      }));

      function open() {
        return _open.apply(this, arguments);
      }
      return open;
    }()
  }, {
    key: "_isUniCloudSSE",
    value: function _isUniCloudSSE(e) {
      if ("receive" !== e.type) return !1;
      var t = e && e.data && e.data.payload;
      return !(!t || "UNI_CLOUD_SSE" !== t.channel || t.seqId !== this._seqId);
    }
  }, {
    key: "_receivePushMessage",
    value: function _receivePushMessage(e) {
      if (!this._isUniCloudSSE(e)) return;
      var t = e && e.data && e.data.payload,
        r = t.action,
        n = t.messageId,
        o = t.message;
      this._payloadQueue.push({
        action: r,
        messageId: n,
        message: o
      }), this._consumMessage();
    }
  }, {
    key: "_consumMessage",
    value: function _consumMessage() {
      var _this29 = this;
      for (;;) {
        var _e83 = this._payloadQueue.find(function(e) {
          return e.messageId === _this29._currentMessageId + 1;
        });
        if (!_e83) break;
        this._currentMessageId++, this._parseMessagePayload(_e83);
      }
    }
  }, {
    key: "_parseMessagePayload",
    value: function _parseMessagePayload(e) {
      var t = e.action,
        r = e.messageId,
        n = e.message;
      "end" === t ? this._end({
        messageId: r,
        message: n
      }) : "message" === t && this._appendMessage({
        messageId: r,
        message: n
      });
    }
  }, {
    key: "_appendMessage",
    value: function _appendMessage() {
      var _ref86 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
        e = _ref86.messageId,
        t = _ref86.message;
      this.emit("message", t);
    }
  }, {
    key: "_end",
    value: function _end() {
      var _ref87 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
        e = _ref87.messageId,
        t = _ref87.message;
      this.emit("end", t), this.close();
    }
  }, {
    key: "_initMessageListener",
    value: function _initMessageListener() {
      ar.onPushMessage(this._uniPushMessageCallback);
    }
  }, {
    key: "_destroy",
    value: function _destroy() {
      ar.offPushMessage(this._uniPushMessageCallback);
    }
  }, {
    key: "toJSON",
    value: function toJSON() {
      return {
        appId: this._appId,
        pushClientId: this._pushClientId,
        seqId: this._seqId
      };
    }
  }, {
    key: "close",
    value: function close() {
      this._destroy(), this.emit("close");
    }
  }]);
  return bm;
}( /*#__PURE__*/ function() {
  function _class15() {
    _classCallCheck2(this, _class15);
    this._callback = {};
  }
  _createClass2(_class15, [{
    key: "addListener",
    value: function addListener(e, t) {
      this._callback[e] || (this._callback[e] = []), this._callback[e].push(t);
    }
  }, {
    key: "on",
    value: function on(e, t) {
      return this.addListener(e, t);
    }
  }, {
    key: "removeListener",
    value: function removeListener(e, t) {
      if (!t) throw new Error('The "listener" argument must be of type function. Received undefined');
      var r = this._callback[e];
      if (!r) return;
      var n = function(e, t) {
        for (var _r41 = e.length - 1; _r41 >= 0; _r41--)
          if (e[_r41] === t) return _r41;
        return -1;
      }(r, t);
      r.splice(n, 1);
    }
  }, {
    key: "off",
    value: function off(e, t) {
      return this.removeListener(e, t);
    }
  }, {
    key: "removeAllListener",
    value: function removeAllListener(e) {
      delete this._callback[e];
    }
  }, {
    key: "emit",
    value: function emit(e) {
      var r = this._callback[e];
      for (var _len21 = arguments.length, t = new Array(_len21 > 1 ? _len21 - 1 : 0), _key21 = 1; _key21 < _len21; _key21++) {
        t[_key21 - 1] = arguments[_key21];
      }
      if (r)
        for (var _n54 = 0; _n54 < r.length; _n54++) r[_n54].apply(r, t);
    }
  }]);
  return _class15;
}());
var wm = {
  tcb: Yp,
  tencent: Yp,
  aliyun: Wd,
  private: eg,
  dcloud: eg,
  alipay: ug
};
var Sm = new( /*#__PURE__*/ function() {
  function _class16() {
    _classCallCheck2(this, _class16);
  }
  _createClass2(_class16, [{
    key: "init",
    value: function init(e) {
      var t = {};
      var r = wm[e.provider];
      if (!r) throw new Error("未提供正确的provider参数");
      var n;
      return t = r.init(e),
        function(e) {
          e._initPromiseHub || (e._initPromiseHub = new ed({
            createPromise: function createPromise() {
              var t = Promise.resolve();
              t = new Promise(function(e) {
                setTimeout(function() {
                  e();
                }, 1);
              });
              var r = e.auth();
              return t.then(function() {
                return r.getLoginState();
              }).then(function(e) {
                return e ? Promise.resolve() : r.signInAnonymously();
              });
            }
          }));
        }(t), xg(t),
        function(e) {
          var t = e.uploadFile;
          e.uploadFile = function(e) {
            return t.call(this, e);
          };
        }(t), (n = t).database = function(e) {
          if (e && Object.keys(e).length > 0) return n.init(e).database();
          if (this._database) return this._database;
          var t = Bg(Ug, {
            uniClient: n
          });
          return this._database = t, t;
        }, n.databaseForJQL = function(e) {
          if (e && Object.keys(e).length > 0) return n.init(e).databaseForJQL();
          if (this._databaseForJQL) return this._databaseForJQL;
          var t = Bg(Ug, {
            uniClient: n,
            isJQL: !0
          });
          return this._databaseForJQL = t, t;
        },
        function(e) {
          e.getCurrentUserInfo = fm, e.chooseAndUploadFile = hm.initChooseAndUploadFile(e), Object.assign(e, {
            get mixinDatacom() {
              return pm(e);
            }
          }), e.SSEChannel = bm, e.initSecureNetworkByWeixin = function(e) {
            return function() {
              var _ref88 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
                t = _ref88.openid,
                _ref88$callLoginByWei = _ref88.callLoginByWeixin,
                r = _ref88$callLoginByWei === void 0 ? !1 : _ref88$callLoginByWei;
              return _m.call(e, {
                openid: t,
                callLoginByWeixin: r
              });
            };
          }(e), e.setCustomClientInfo = vm, e.importObject = function(t) {
            return function(r) {
              var n = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
              n = function(e) {
                var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
                return e.customUI = t.customUI || e.customUI, e.parseSystemError = t.parseSystemError || e.parseSystemError, Object.assign(e.loadingOptions, t.loadingOptions), Object.assign(e.errorOptions, t.errorOptions), "object" == _typeof2(t.secretMethods) && (e.secretMethods = t.secretMethods), e;
              }({
                customUI: !1,
                loadingOptions: {
                  title: "加载中...",
                  mask: !0
                },
                errorOptions: {
                  type: "modal",
                  retry: !1
                }
              }, n);
              var _n55 = n,
                o = _n55.customUI,
                i = _n55.loadingOptions,
                s = _n55.errorOptions,
                a = _n55.parseSystemError,
                u = !o;
              return new Proxy({}, {
                get: function get(o, c) {
                  switch (c) {
                    case "toString":
                      return "[object UniCloudObject]";
                    case "toJSON":
                      return {};
                  }
                  return function() {
                    var _ref89 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
                      e = _ref89.fn,
                      t = _ref89.interceptorName,
                      r = _ref89.getCallbackArgs;
                    return /*#__PURE__*/ _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee50() {
                      var _len22,
                        n,
                        _key22,
                        o,
                        i,
                        s,
                        _args2 = arguments;
                      return _regeneratorRuntime2().wrap(function _callee50$(_context52) {
                        while (1) switch (_context52.prev = _context52.next) {
                          case 0:
                            for (_len22 = _args2.length, n = new Array(_len22), _key22 = 0; _key22 < _len22; _key22++) {
                              n[_key22] = _args2[_key22];
                            }
                            o = r ? r({
                              params: n
                            }) : {};
                            _context52.prev = 2;
                            _context52.next = 5;
                            return hd(dd(t, "invoke"), _objectSpread2({}, o));
                          case 5:
                            _context52.next = 7;
                            return e.apply(void 0, n);
                          case 7:
                            i = _context52.sent;
                            _context52.next = 10;
                            return hd(dd(t, "success"), _objectSpread2(_objectSpread2({}, o), {}, {
                              result: i
                            }));
                          case 10:
                            return _context52.abrupt("return", i);
                          case 13:
                            _context52.prev = 13;
                            _context52.t0 = _context52["catch"](2);
                            s = _context52.t0;
                            _context52.next = 18;
                            return hd(dd(t, "fail"), _objectSpread2(_objectSpread2({}, o), {}, {
                              error: s
                            }));
                          case 18:
                            throw s;
                          case 19:
                            _context52.prev = 19;
                            _context52.next = 22;
                            return hd(dd(t, "complete"), s ? _objectSpread2(_objectSpread2({}, o), {}, {
                              error: s
                            }) : _objectSpread2(_objectSpread2({}, o), {}, {
                              result: i
                            }));
                          case 22:
                            return _context52.finish(19);
                          case 23:
                          case "end":
                            return _context52.stop();
                        }
                      }, _callee50, null, [
                        [2, 13, 19, 23]
                      ]);
                    }));
                  }({
                    fn: function() {
                      var _o38 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee52() {
                        var f,
                          _len23,
                          l,
                          _key23,
                          h,
                          d,
                          _ref91,
                          p,
                          g,
                          m,
                          _,
                          _e84,
                          _yield2,
                          _t68,
                          _t69,
                          _args4 = arguments;
                        return _regeneratorRuntime2().wrap(function _callee52$(_context54) {
                          while (1) switch (_context54.prev = _context54.next) {
                            case 0:
                              u && ar.showLoading({
                                title: i.title,
                                mask: i.mask
                              });
                              for (_len23 = _args4.length, l = new Array(_len23), _key23 = 0; _key23 < _len23; _key23++) {
                                l[_key23] = _args4[_key23];
                              }
                              h = {
                                name: r,
                                type: Kh,
                                data: {
                                  method: c,
                                  params: l
                                }
                              };
                              "object" == _typeof2(n.secretMethods) && function(e, t) {
                                var r = t.data.method,
                                  n = e.secretMethods || {},
                                  o = n[r] || n["*"];
                                o && (t.secretType = o);
                              }(n, h);
                              d = !1;
                              _context54.prev = 5;
                              _context54.next = 8;
                              return t.callFunction(h);
                            case 8:
                              f = _context54.sent;
                              _context54.next = 14;
                              break;
                            case 11:
                              _context54.prev = 11;
                              _context54.t0 = _context54["catch"](5);
                              d = !0, f = {
                                result: new Cd(_context54.t0)
                              };
                            case 14:
                              _ref91 = f.result || {}, p = _ref91.errSubject, g = _ref91.errCode, m = _ref91.errMsg, _ = _ref91.newToken;
                              if (!(u && ar.hideLoading(), _ && _.token && _.tokenExpired && (Ld(_), Ed(vd, _objectSpread2({}, _))), g)) {
                                _context54.next = 40;
                                break;
                              }
                              _e84 = m;
                              _context54.t1 = d && a;
                              if (!_context54.t1) {
                                _context54.next = 25;
                                break;
                              }
                              _context54.next = 21;
                              return a({
                                objectName: r,
                                methodName: c,
                                params: l,
                                errSubject: p,
                                errCode: g,
                                errMsg: m
                              });
                            case 21:
                              _context54.t2 = _context54.sent.errMsg;
                              if (_context54.t2) {
                                _context54.next = 24;
                                break;
                              }
                              _context54.t2 = m;
                            case 24:
                              _e84 = _context54.t2;
                            case 25:
                              if (!u) {
                                _context54.next = 38;
                                break;
                              }
                              if (!("toast" === s.type)) {
                                _context54.next = 30;
                                break;
                              }
                              ar.showToast({
                                title: _e84,
                                icon: "none"
                              });
                              _context54.next = 38;
                              break;
                            case 30:
                              if (!("modal" !== s.type)) {
                                _context54.next = 32;
                                break;
                              }
                              throw new Error("Invalid errorOptions.type: ".concat(s.type));
                            case 32:
                              _context54.next = 34;
                              return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee51() {
                                var _ref93,
                                  e,
                                  t,
                                  r,
                                  n,
                                  o,
                                  _args3 = arguments;
                                return _regeneratorRuntime2().wrap(function _callee51$(_context53) {
                                  while (1) switch (_context53.prev = _context53.next) {
                                    case 0:
                                      _ref93 = _args3.length > 0 && _args3[0] !== undefined ? _args3[0] : {}, e = _ref93.title, t = _ref93.content, r = _ref93.showCancel, n = _ref93.cancelText, o = _ref93.confirmText;
                                      return _context53.abrupt("return", new Promise(function(i, s) {
                                        ar.showModal({
                                          title: e,
                                          content: t,
                                          showCancel: r,
                                          cancelText: n,
                                          confirmText: o,
                                          success: function success(e) {
                                            i(e);
                                          },
                                          fail: function fail() {
                                            i({
                                              confirm: !1,
                                              cancel: !0
                                            });
                                          }
                                        });
                                      }));
                                    case 2:
                                    case "end":
                                      return _context53.stop();
                                  }
                                }, _callee51);
                              }))({
                                title: "提示",
                                content: _e84,
                                showCancel: s.retry,
                                cancelText: "取消",
                                confirmText: s.retry ? "重试" : "确定"
                              });
                            case 34:
                              _yield2 = _context54.sent;
                              _t68 = _yield2.confirm;
                              if (!(s.retry && _t68)) {
                                _context54.next = 38;
                                break;
                              }
                              return _context54.abrupt("return", o.apply(void 0, l));
                            case 38:
                              _t69 = new Cd({
                                subject: p,
                                code: g,
                                message: m,
                                requestId: f.requestId
                              });
                              throw _t69.detail = f.result, Ed(md, {
                                type: wd,
                                content: _t69
                              }), _t69;
                            case 40:
                              return _context54.abrupt("return", (Ed(md, {
                                type: wd,
                                content: f.result
                              }), f.result));
                            case 41:
                            case "end":
                              return _context54.stop();
                          }
                        }, _callee52, null, [
                          [5, 11]
                        ]);
                      }));

                      function o() {
                        return _o38.apply(this, arguments);
                      }
                      return o;
                    }(),
                    interceptorName: "callObject",
                    getCallbackArgs: function getCallbackArgs() {
                      var _ref94 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
                        e = _ref94.params;
                      return {
                        objectName: r,
                        methodName: c,
                        params: e
                      };
                    }
                  });
                }
              });
            };
          }(e);
        }(t), ["callFunction", "uploadFile", "deleteFile", "getTempFileURL", "downloadFile", "chooseAndUploadFile"].forEach(function(e) {
          if (!t[e]) return;
          var r = t[e];
          t[e] = function() {
            return r.apply(t, Array.from(arguments));
          }, t[e] = function(e, t) {
            return function(r) {
              var _this30 = this;
              var n = !1;
              if ("callFunction" === t) {
                var _e85 = r && r.type || Vh;
                n = _e85 !== Vh;
              }
              var o = "callFunction" === t && !n,
                i = this._initPromiseHub.exec();
              r = r || {};
              var _Od2 = Od(r),
                s = _Od2.success,
                a = _Od2.fail,
                u = _Od2.complete,
                c = i.then(function() {
                  return n ? Promise.resolve() : hd(dd(t, "invoke"), r);
                }).then(function() {
                  return e.call(_this30, r);
                }).then(function(e) {
                  return n ? Promise.resolve(e) : hd(dd(t, "success"), e).then(function() {
                    return hd(dd(t, "complete"), e);
                  }).then(function() {
                    return o && Ed(md, {
                      type: bd,
                      content: e
                    }), Promise.resolve(e);
                  });
                }, function(e) {
                  return n ? Promise.reject(e) : hd(dd(t, "fail"), e).then(function() {
                    return hd(dd(t, "complete"), e);
                  }).then(function() {
                    return Ed(md, {
                      type: bd,
                      content: e
                    }), Promise.reject(e);
                  });
                });
              if (!(s || a || u)) return c;
              c.then(function(e) {
                s && s(e), u && u(e), o && Ed(md, {
                  type: bd,
                  content: e
                });
              }, function(e) {
                a && a(e), u && u(e), o && Ed(md, {
                  type: bd,
                  content: e
                });
              });
            };
          }(t[e], e).bind(t);
        }), t.init = this.init, t;
    }
  }]);
  return _class16;
}())();
(function() {
  var e = od;
  var t = {};
  if (e && 1 === e.length) t = e[0], Sm = Sm.init(t), Sm._isDefault = !0;
  else {
    var _t70 = ["auth", "callFunction", "uploadFile", "deleteFile", "getTempFileURL", "downloadFile"],
      r = ["database", "getCurrentUserInfo", "importObject"];
    var _n56;
    _n56 = e && e.length > 0 ? "应用有多个服务空间，请通过uniCloud.init方法指定要使用的服务空间" : "应用未关联服务空间，请在uniCloud目录右键关联服务空间", [].concat(_t70, r).forEach(function(e) {
      Sm[e] = function() {
        if (console.error(_n56), -1 === r.indexOf(e)) return Promise.reject(new Cd({
          code: "SYS_ERR",
          message: _n56
        }));
        console.error(_n56);
      };
    });
  }
  Object.assign(Sm, {
    get mixinDatacom() {
      return pm(Sm);
    }
  }), am(Sm), Sm.addInterceptor = ld, Sm.removeInterceptor = fd, Sm.interceptObject = pd;
})();
var km = Sm;
/**
 * @license
 * web-streams-polyfill v4.2.0
 * Copyright 2025 Mattias Buelens, Diwank Singh Tomer and other contributors.
 * This code is released under the MIT license.
 * SPDX-License-Identifier: MIT
 */
function xm() {}

function Em(e) {
  return "object" == _typeof2(e) && null !== e || "function" == typeof e;
}
var Im = xm;

function Am(e, t) {
  try {
    Object.defineProperty(e, "name", {
      value: t,
      configurable: !0
    });
  } catch (r) {}
}
var Tm = Promise,
  Om = Promise.resolve.bind(Tm),
  Cm = Promise.prototype.then,
  Pm = Promise.reject.bind(Tm),
  Rm = Om;

function jm(e) {
  return new Tm(e);
}

function Lm(e) {
  return jm(function(t) {
    return t(e);
  });
}

function Bm(e) {
  return Pm(e);
}

function Um(e, t, r) {
  return Cm.call(e, t, r);
}

function zm(e, t, r) {
  Um(Um(e, t, r), void 0, Im);
}

function $m(e, t) {
  zm(e, t);
}

function Dm(e, t) {
  zm(e, void 0, t);
}

function Fm(e, t, r) {
  return Um(e, t, r);
}

function Nm(e) {
  Um(e, void 0, Im);
}
var _Mm = function Mm(e) {
  if ("function" == typeof queueMicrotask) _Mm = queueMicrotask;
  else {
    var _e86 = Lm(void 0);
    _Mm = function Mm(t) {
      return Um(_e86, t);
    };
  }
  return _Mm(e);
};

function qm(e, t, r) {
  if ("function" != typeof e) throw new TypeError("Argument is not a function");
  return Function.prototype.apply.call(e, t, r);
}

function Wm(e, t, r) {
  try {
    return Lm(qm(e, t, r));
  } catch (n) {
    return Bm(n);
  }
}
var Hm = /*#__PURE__*/ function() {
  function Hm() {
    _classCallCheck2(this, Hm);
    this._cursor = 0, this._size = 0, this._front = {
      _elements: [],
      _next: void 0
    }, this._back = this._front, this._cursor = 0, this._size = 0;
  }
  _createClass2(Hm, [{
    key: "length",
    get: function get() {
      return this._size;
    }
  }, {
    key: "push",
    value: function push(e) {
      var t = this._back;
      var r = t;
      16383 === t._elements.length && (r = {
        _elements: [],
        _next: void 0
      }), t._elements.push(e), r !== t && (this._back = r, t._next = r), ++this._size;
    }
  }, {
    key: "shift",
    value: function shift() {
      var e = this._front;
      var t = e;
      var r = this._cursor;
      var n = r + 1;
      var o = e._elements,
        i = o[r];
      return 16384 === n && (t = e._next, n = 0), --this._size, this._cursor = n, e !== t && (this._front = t), o[r] = void 0, i;
    }
  }, {
    key: "forEach",
    value: function forEach(e) {
      var t = this._cursor,
        r = this._front,
        n = r._elements;
      for (; !(t === n.length && void 0 === r._next || t === n.length && (r = r._next, n = r._elements, t = 0, 0 === n.length));) e(n[t]), ++t;
    }
  }, {
    key: "peek",
    value: function peek() {
      var e = this._front,
        t = this._cursor;
      return e._elements[t];
    }
  }]);
  return Hm;
}();
var Vm = Symbol("[[AbortSteps]]"),
  Km = Symbol("[[ErrorSteps]]"),
  Zm = Symbol("[[CancelSteps]]"),
  Jm = Symbol("[[PullSteps]]"),
  Gm = Symbol("[[ReleaseSteps]]");

function Ym(e, t) {
  var r;
  e._ownerReadableStream = t, t._reader = e, "readable" === t._state ? t_(e) : "closed" === t._state ? (t_(r = e), o_(r)) : r_(e, t._storedError);
}

function Qm(e, t) {
  return ab(e._ownerReadableStream, t);
}

function Xm(e) {
  var t = e._ownerReadableStream;
  "readable" === t._state ? n_(e, new TypeError("Reader was released and can no longer be used to monitor the stream's closedness")) : r_(e, new TypeError("Reader was released and can no longer be used to monitor the stream's closedness")), t._readableStreamController[Gm](), t._reader = void 0, e._ownerReadableStream = void 0;
}

function e_(e) {
  return new TypeError("Cannot " + e + " a stream using a released reader");
}

function t_(e) {
  e._closedPromise = jm(function(t, r) {
    e._closedPromise_resolve = t, e._closedPromise_reject = r;
  });
}

function r_(e, t) {
  t_(e), n_(e, t);
}

function n_(e, t) {
  void 0 !== e._closedPromise_reject && (Nm(e._closedPromise), e._closedPromise_reject(t), e._closedPromise_resolve = void 0, e._closedPromise_reject = void 0);
}

function o_(e) {
  void 0 !== e._closedPromise_resolve && (e._closedPromise_resolve(void 0), e._closedPromise_resolve = void 0, e._closedPromise_reject = void 0);
}
var i_ = Number.isFinite || function(e) {
    return "number" == typeof e && isFinite(e);
  },
  s_ = Math.trunc || function(e) {
    return e < 0 ? Math.ceil(e) : Math.floor(e);
  };

function a_(e, t) {
  if (void 0 !== e && "object" != _typeof2(r = e) && "function" != typeof r) throw new TypeError("".concat(t, " is not an object."));
  var r;
}

function u_(e, t) {
  if ("function" != typeof e) throw new TypeError("".concat(t, " is not a function."));
}

function c_(e, t) {
  if (! function(e) {
      return "object" == _typeof2(e) && null !== e || "function" == typeof e;
    }(e)) throw new TypeError("".concat(t, " is not an object."));
}

function l_(e, t, r) {
  if (void 0 === e) throw new TypeError("Parameter ".concat(t, " is required in '").concat(r, "'."));
}

function f_(e, t, r) {
  if (void 0 === e) throw new TypeError("".concat(t, " is required in '").concat(r, "'."));
}

function h_(e) {
  return Number(e);
}

function d_(e) {
  return 0 === e ? 0 : e;
}

function p_(e, t) {
  var r = Number.MAX_SAFE_INTEGER;
  var n = Number(e);
  if (n = d_(n), !i_(n)) throw new TypeError("".concat(t, " is not a finite number"));
  if (n = d_(s_(n)), n < 0 || n > r) throw new TypeError("".concat(t, " is outside the accepted range of 0 to ").concat(r, ", inclusive"));
  return i_(n) && 0 !== n ? n : 0;
}

function g_(e, t) {
  if (!ib(e)) throw new TypeError("".concat(t, " is not a ReadableStream."));
}

function m_(e) {
  return new w_(e);
}

function __(e, t) {
  e._reader._readRequests.push(t);
}

function v_(e, t, r) {
  var n = e._reader._readRequests.shift();
  r ? n._closeSteps() : n._chunkSteps(t);
}

function y_(e) {
  return e._reader._readRequests.length;
}

function b_(e) {
  var t = e._reader;
  return void 0 !== t && !!S_(t);
}
var w_ = /*#__PURE__*/ function() {
  function w_(e) {
    _classCallCheck2(this, w_);
    if (l_(e, 1, "ReadableStreamDefaultReader"), g_(e, "First parameter"), sb(e)) throw new TypeError("This stream has already been locked for exclusive reading by another reader");
    Ym(this, e), this._readRequests = new Hm();
  }
  _createClass2(w_, [{
    key: "closed",
    get: function get() {
      return S_(this) ? this._closedPromise : Bm(E_("closed"));
    }
  }, {
    key: "cancel",
    value: function cancel(e) {
      return S_(this) ? void 0 === this._ownerReadableStream ? Bm(e_("cancel")) : Qm(this, e) : Bm(E_("cancel"));
    }
  }, {
    key: "read",
    value: function read() {
      if (!S_(this)) return Bm(E_("read"));
      if (void 0 === this._ownerReadableStream) return Bm(e_("read from"));
      var e, t;
      var r = jm(function(r, n) {
        e = r, t = n;
      });
      return k_(this, {
        _chunkSteps: function _chunkSteps(t) {
          return e({
            value: t,
            done: !1
          });
        },
        _closeSteps: function _closeSteps() {
          return e({
            value: void 0,
            done: !0
          });
        },
        _errorSteps: function _errorSteps(e) {
          return t(e);
        }
      }), r;
    }
  }, {
    key: "releaseLock",
    value: function releaseLock() {
      if (!S_(this)) throw E_("releaseLock");
      void 0 !== this._ownerReadableStream && function(e) {
        Xm(e);
        x_(e, new TypeError("Reader was released"));
      }(this);
    }
  }]);
  return w_;
}();

function S_(e) {
  return !!Em(e) && !!Object.prototype.hasOwnProperty.call(e, "_readRequests") && e instanceof w_;
}

function k_(e, t) {
  var r = e._ownerReadableStream;
  r._disturbed = !0, "closed" === r._state ? t._closeSteps() : "errored" === r._state ? t._errorSteps(r._storedError) : r._readableStreamController[Jm](t);
}

function x_(e, t) {
  var r = e._readRequests;
  e._readRequests = new Hm(), r.forEach(function(e) {
    e._errorSteps(t);
  });
}

function E_(e) {
  return new TypeError("ReadableStreamDefaultReader.prototype.".concat(e, " can only be used on a ReadableStreamDefaultReader"));
}
var I_, A_, T_;

function O_(e) {
  return e.slice();
}

function C_(e, t, r, n, o) {
  new Uint8Array(e).set(new Uint8Array(r, n, o), t);
}
Object.defineProperties(w_.prototype, {
  cancel: {
    enumerable: !0
  },
  read: {
    enumerable: !0
  },
  releaseLock: {
    enumerable: !0
  },
  closed: {
    enumerable: !0
  }
}), Am(w_.prototype.cancel, "cancel"), Am(w_.prototype.read, "read"), Am(w_.prototype.releaseLock, "releaseLock"), "symbol" == _typeof2(Symbol.toStringTag) && Object.defineProperty(w_.prototype, Symbol.toStringTag, {
  value: "ReadableStreamDefaultReader",
  configurable: !0
});
var _P_ = function P_(e) {
    return _P_ = "function" == typeof e.transfer ? function(e) {
      return e.transfer();
    } : "function" == typeof structuredClone ? function(e) {
      return structuredClone(e, {
        transfer: [e]
      });
    } : function(e) {
      return e;
    }, _P_(e);
  },
  _R_ = function R_(e) {
    return _R_ = "boolean" == typeof e.detached ? function(e) {
      return e.detached;
    } : function(e) {
      return 0 === e.byteLength;
    }, _R_(e);
  };

function j_(e, t, r) {
  if (e.slice) return e.slice(t, r);
  var n = r - t,
    o = new ArrayBuffer(n);
  return C_(o, 0, e, t, n), o;
}

function L_(e, t) {
  var r = e[t];
  if (null != r) {
    if ("function" != typeof r) throw new TypeError("".concat(String(t), " is not a function"));
    return r;
  }
}

function B_(e) {
  try {
    var _t71 = e.done,
      r = e.value;
    return Um(Rm(r), function(e) {
      return {
        done: _t71,
        value: e
      };
    });
  } catch (t) {
    return Bm(t);
  }
}
var U_ = null !== (T_ = null !== (I_ = Symbol.asyncIterator) && void 0 !== I_ ? I_ : null === (A_ = Symbol.for) || void 0 === A_ ? void 0 : A_.call(Symbol, "Symbol.asyncIterator")) && void 0 !== T_ ? T_ : "@@asyncIterator";

function z_(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "sync";
  var r = arguments.length > 2 ? arguments[2] : undefined;
  if (void 0 === r)
    if ("async" === t) {
      if (void 0 === (r = L_(e, U_))) return function(e) {
        var t = {
          next: function next() {
            var t;
            try {
              t = $_(e);
            } catch (r) {
              return Bm(r);
            }
            return B_(t);
          },
          return: function _return(t) {
            var r;
            try {
              var _n57 = L_(e.iterator, "return");
              if (void 0 === _n57) return Lm({
                done: !0,
                value: t
              });
              r = qm(_n57, e.iterator, [t]);
            } catch (n) {
              return Bm(n);
            }
            return Em(r) ? B_(r) : Bm(new TypeError("The iterator.return() method must return an object"));
          }
        };
        return {
          iterator: t,
          nextMethod: t.next,
          done: !1
        };
      }(z_(e, "sync", L_(e, Symbol.iterator)));
    } else r = L_(e, Symbol.iterator);
  if (void 0 === r) throw new TypeError("The object is not iterable");
  var n = qm(r, e, []);
  if (!Em(n)) throw new TypeError("The iterator method must return an object");
  return {
    iterator: n,
    nextMethod: n.next,
    done: !1
  };
}

function $_(e) {
  var t = qm(e.nextMethod, e.iterator, []);
  if (!Em(t)) throw new TypeError("The iterator.next() method must return an object");
  return t;
}
var D_ = /*#__PURE__*/ function() {
  function D_(e, t) {
    _classCallCheck2(this, D_);
    this._ongoingPromise = void 0, this._isFinished = !1, this._reader = e, this._preventCancel = t;
  }
  _createClass2(D_, [{
    key: "next",
    value: function next() {
      var _this31 = this;
      var e = function e() {
        return _this31._nextSteps();
      };
      return this._ongoingPromise = this._ongoingPromise ? Fm(this._ongoingPromise, e, e) : e(), this._ongoingPromise;
    }
  }, {
    key: "return",
    value: function _return(e) {
      var _this32 = this;
      var t = function t() {
        return _this32._returnSteps(e);
      };
      return this._ongoingPromise = this._ongoingPromise ? Fm(this._ongoingPromise, t, t) : t(), this._ongoingPromise;
    }
  }, {
    key: "_nextSteps",
    value: function _nextSteps() {
      var _this33 = this;
      if (this._isFinished) return Promise.resolve({
        value: void 0,
        done: !0
      });
      var e = this._reader;
      var t, r;
      var n = jm(function(e, n) {
        t = e, r = n;
      });
      return k_(e, {
        _chunkSteps: function _chunkSteps(e) {
          _this33._ongoingPromise = void 0, _Mm(function() {
            return t({
              value: e,
              done: !1
            });
          });
        },
        _closeSteps: function _closeSteps() {
          _this33._ongoingPromise = void 0, _this33._isFinished = !0, Xm(e), t({
            value: void 0,
            done: !0
          });
        },
        _errorSteps: function _errorSteps(t) {
          _this33._ongoingPromise = void 0, _this33._isFinished = !0, Xm(e), r(t);
        }
      }), n;
    }
  }, {
    key: "_returnSteps",
    value: function _returnSteps(e) {
      if (this._isFinished) return Promise.resolve({
        value: e,
        done: !0
      });
      this._isFinished = !0;
      var t = this._reader;
      if (!this._preventCancel) {
        var r = Qm(t, e);
        return Xm(t), Fm(r, function() {
          return {
            value: e,
            done: !0
          };
        });
      }
      return Xm(t), Lm({
        value: e,
        done: !0
      });
    }
  }]);
  return D_;
}();
var F_ = _defineProperty2({
  next: function next() {
    return N_(this) ? this._asyncIteratorImpl.next() : Bm(M_("next"));
  },
  return: function _return(e) {
    return N_(this) ? this._asyncIteratorImpl.return(e) : Bm(M_("return"));
  }
}, U_, function() {
  return this;
});

function N_(e) {
  if (!Em(e)) return !1;
  if (!Object.prototype.hasOwnProperty.call(e, "_asyncIteratorImpl")) return !1;
  try {
    return e._asyncIteratorImpl instanceof D_;
  } catch (t) {
    return !1;
  }
}

function M_(e) {
  return new TypeError("ReadableStreamAsyncIterator.".concat(e, " can only be used on a ReadableSteamAsyncIterator"));
}
Object.defineProperty(F_, U_, {
  enumerable: !1
});
var q_ = Number.isNaN || function(e) {
  return e != e;
};

function W_(e) {
  var t = j_(e.buffer, e.byteOffset, e.byteOffset + e.byteLength);
  return new Uint8Array(t);
}

function H_(e) {
  var t = e._queue.shift();
  return e._queueTotalSize -= t.size, e._queueTotalSize < 0 && (e._queueTotalSize = 0), t.value;
}

function V_(e, t, r) {
  if ("number" != typeof(n = r) || q_(n) || n < 0 || r === 1 / 0) throw new RangeError("Size must be a finite, non-NaN, non-negative number.");
  var n;
  e._queue.push({
    value: t,
    size: r
  }), e._queueTotalSize += r;
}

function K_(e) {
  e._queue = new Hm(), e._queueTotalSize = 0;
}

function Z_(e) {
  return e === DataView;
}
var J_ = /*#__PURE__*/ function() {
  function J_() {
    _classCallCheck2(this, J_);
    throw new TypeError("Illegal constructor");
  }
  _createClass2(J_, [{
    key: "view",
    get: function get() {
      if (!Q_(this)) throw xv("view");
      return this._view;
    }
  }, {
    key: "respond",
    value: function respond(e) {
      if (!Q_(this)) throw xv("respond");
      if (l_(e, 1, "respond"), e = p_(e, "First parameter"), void 0 === this._associatedReadableByteStreamController) throw new TypeError("This BYOB request has been invalidated");
      if (_R_(this._view.buffer)) throw new TypeError("The BYOB request's buffer has been detached and so cannot be used as a response");
      wv(this._associatedReadableByteStreamController, e);
    }
  }, {
    key: "respondWithNewView",
    value: function respondWithNewView(e) {
      if (!Q_(this)) throw xv("respondWithNewView");
      if (l_(e, 1, "respondWithNewView"), !ArrayBuffer.isView(e)) throw new TypeError("You can only respond with array buffer views");
      if (void 0 === this._associatedReadableByteStreamController) throw new TypeError("This BYOB request has been invalidated");
      if (_R_(e.buffer)) throw new TypeError("The given view's buffer has been detached and so cannot be used as a response");
      Sv(this._associatedReadableByteStreamController, e);
    }
  }]);
  return J_;
}();
Object.defineProperties(J_.prototype, {
  respond: {
    enumerable: !0
  },
  respondWithNewView: {
    enumerable: !0
  },
  view: {
    enumerable: !0
  }
}), Am(J_.prototype.respond, "respond"), Am(J_.prototype.respondWithNewView, "respondWithNewView"), "symbol" == _typeof2(Symbol.toStringTag) && Object.defineProperty(J_.prototype, Symbol.toStringTag, {
  value: "ReadableStreamBYOBRequest",
  configurable: !0
});
var G_ = /*#__PURE__*/ function() {
  function G_() {
    _classCallCheck2(this, G_);
    throw new TypeError("Illegal constructor");
  }
  _createClass2(G_, [{
    key: "byobRequest",
    get: function get() {
      if (!Y_(this)) throw Ev("byobRequest");
      return yv(this);
    }
  }, {
    key: "desiredSize",
    get: function get() {
      if (!Y_(this)) throw Ev("desiredSize");
      return bv(this);
    }
  }, {
    key: "close",
    value: function close() {
      if (!Y_(this)) throw Ev("close");
      if (this._closeRequested) throw new TypeError("The stream has already been closed; do not close it again!");
      var e = this._controlledReadableByteStream._state;
      if ("readable" !== e) throw new TypeError("The stream (in ".concat(e, " state) is not in the readable state and cannot be closed"));
      gv(this);
    }
  }, {
    key: "enqueue",
    value: function enqueue(e) {
      if (!Y_(this)) throw Ev("enqueue");
      if (l_(e, 1, "enqueue"), !ArrayBuffer.isView(e)) throw new TypeError("chunk must be an array buffer view");
      if (0 === e.byteLength) throw new TypeError("chunk must have non-zero byteLength");
      if (0 === e.buffer.byteLength) throw new TypeError("chunk's buffer must have non-zero byteLength");
      if (this._closeRequested) throw new TypeError("stream is closed or draining");
      var t = this._controlledReadableByteStream._state;
      if ("readable" !== t) throw new TypeError("The stream (in ".concat(t, " state) is not in the readable state and cannot be enqueued to"));
      mv(this, e);
    }
  }, {
    key: "error",
    value: function error(e) {
      if (!Y_(this)) throw Ev("error");
      _v(this, e);
    }
  }, {
    key: Zm,
    value: function value(e) {
      ev(this), K_(this);
      var t = this._cancelAlgorithm(e);
      return pv(this), t;
    }
  }, {
    key: Jm,
    value: function value(e) {
      var t = this._controlledReadableByteStream;
      if (this._queueTotalSize > 0) return void vv(this, e);
      var r = this._autoAllocateChunkSize;
      if (void 0 !== r) {
        var _t72;
        try {
          _t72 = new ArrayBuffer(r);
        } catch (n) {
          return void e._errorSteps(n);
        }
        var _o39 = {
          buffer: _t72,
          bufferByteLength: r,
          byteOffset: 0,
          byteLength: r,
          bytesFilled: 0,
          minimumFill: 1,
          elementSize: 1,
          viewConstructor: Uint8Array,
          readerType: "default"
        };
        this._pendingPullIntos.push(_o39);
      }
      __(t, e), X_(this);
    }
  }, {
    key: Gm,
    value: function value() {
      if (this._pendingPullIntos.length > 0) {
        var _e87 = this._pendingPullIntos.peek();
        _e87.readerType = "none", this._pendingPullIntos = new Hm(), this._pendingPullIntos.push(_e87);
      }
    }
  }]);
  return G_;
}();

function Y_(e) {
  return !!Em(e) && !!Object.prototype.hasOwnProperty.call(e, "_controlledReadableByteStream") && e instanceof G_;
}

function Q_(e) {
  return !!Em(e) && !!Object.prototype.hasOwnProperty.call(e, "_associatedReadableByteStreamController") && e instanceof J_;
}

function X_(e) {
  (function(e) {
    var t = e._controlledReadableByteStream;
    if ("readable" !== t._state) return !1;
    if (e._closeRequested) return !1;
    if (!e._started) return !1;
    if (b_(t) && y_(t) > 0) return !0;
    if (Cv(t) && Ov(t) > 0) return !0;
    return bv(e) > 0;
  })(e) && (e._pulling ? e._pullAgain = !0 : (e._pulling = !0, zm(e._pullAlgorithm(), function() {
    return e._pulling = !1, e._pullAgain && (e._pullAgain = !1, X_(e)), null;
  }, function(t) {
    return _v(e, t), null;
  })));
}

function ev(e) {
  lv(e), e._pendingPullIntos = new Hm();
}

function tv(e, t) {
  var r = !1;
  "closed" === e._state && (r = !0);
  var n = nv(t);
  "default" === t.readerType ? v_(e, n, r) : function(e, t, r) {
    var n = e._reader._readIntoRequests.shift();
    r ? n._closeSteps(t) : n._chunkSteps(t);
  }(e, n, r);
}

function rv(e, t) {
  for (var r = 0; r < t.length; ++r) tv(e, t[r]);
}

function nv(e) {
  var t = e.bytesFilled,
    r = e.elementSize;
  return new e.viewConstructor(e.buffer, e.byteOffset, t / r);
}

function ov(e, t, r, n) {
  e._queue.push({
    buffer: t,
    byteOffset: r,
    byteLength: n
  }), e._queueTotalSize += n;
}

function iv(e, t, r, n) {
  var o;
  try {
    o = j_(t, r, r + n);
  } catch (i) {
    throw _v(e, i), i;
  }
  ov(e, o, 0, n);
}

function sv(e, t) {
  t.bytesFilled > 0 && iv(e, t.buffer, t.byteOffset, t.bytesFilled), dv(e);
}

function av(e, t) {
  var r = Math.min(e._queueTotalSize, t.byteLength - t.bytesFilled),
    n = t.bytesFilled + r;
  var o = r,
    i = !1;
  var s = n - n % t.elementSize;
  s >= t.minimumFill && (o = s - t.bytesFilled, i = !0);
  var a = e._queue;
  for (; o > 0;) {
    var _r42 = a.peek(),
      _n58 = Math.min(o, _r42.byteLength),
      _i21 = t.byteOffset + t.bytesFilled;
    C_(t.buffer, _i21, _r42.buffer, _r42.byteOffset, _n58), _r42.byteLength === _n58 ? a.shift() : (_r42.byteOffset += _n58, _r42.byteLength -= _n58), e._queueTotalSize -= _n58, uv(e, _n58, t), o -= _n58;
  }
  return i;
}

function uv(e, t, r) {
  r.bytesFilled += t;
}

function cv(e) {
  0 === e._queueTotalSize && e._closeRequested ? (pv(e), ub(e._controlledReadableByteStream)) : X_(e);
}

function lv(e) {
  null !== e._byobRequest && (e._byobRequest._associatedReadableByteStreamController = void 0, e._byobRequest._view = null, e._byobRequest = null);
}

function fv(e) {
  var t = [];
  for (; e._pendingPullIntos.length > 0 && 0 !== e._queueTotalSize;) {
    var r = e._pendingPullIntos.peek();
    av(e, r) && (dv(e), t.push(r));
  }
  return t;
}

function hv(e, t) {
  var r = e._pendingPullIntos.peek();
  lv(e), "closed" === e._controlledReadableByteStream._state ? function(e, t) {
    "none" === t.readerType && dv(e);
    var r = e._controlledReadableByteStream;
    if (Cv(r)) {
      var _t73 = [];
      for (; _t73.length < Ov(r);) _t73.push(dv(e));
      rv(r, _t73);
    }
  }(e, r) : function(e, t, r) {
    if (uv(0, t, r), "none" === r.readerType) {
      sv(e, r);
      var _t74 = fv(e);
      return void rv(e._controlledReadableByteStream, _t74);
    }
    if (r.bytesFilled < r.minimumFill) return;
    dv(e);
    var n = r.bytesFilled % r.elementSize;
    if (n > 0) {
      var _t75 = r.byteOffset + r.bytesFilled;
      iv(e, r.buffer, _t75 - n, n);
    }
    r.bytesFilled -= n;
    var o = fv(e);
    tv(e._controlledReadableByteStream, r), rv(e._controlledReadableByteStream, o);
  }(e, t, r), X_(e);
}

function dv(e) {
  return e._pendingPullIntos.shift();
}

function pv(e) {
  e._pullAlgorithm = void 0, e._cancelAlgorithm = void 0;
}

function gv(e) {
  var t = e._controlledReadableByteStream;
  if (!e._closeRequested && "readable" === t._state)
    if (e._queueTotalSize > 0) e._closeRequested = !0;
    else {
      if (e._pendingPullIntos.length > 0) {
        var _t76 = e._pendingPullIntos.peek();
        if (_t76.bytesFilled % _t76.elementSize != 0) {
          var _t77 = new TypeError("Insufficient bytes to fill elements in the given buffer");
          throw _v(e, _t77), _t77;
        }
      }
      pv(e), ub(t);
    }
}

function mv(e, t) {
  var r = e._controlledReadableByteStream;
  if (e._closeRequested || "readable" !== r._state) return;
  var n = t.buffer,
    o = t.byteOffset,
    i = t.byteLength;
  if (_R_(n)) throw new TypeError("chunk's buffer is detached and so cannot be enqueued");
  var s = _P_(n);
  if (e._pendingPullIntos.length > 0) {
    var _t78 = e._pendingPullIntos.peek();
    if (_R_(_t78.buffer)) throw new TypeError("The BYOB request's buffer has been detached and so cannot be filled with an enqueued chunk");
    lv(e), _t78.buffer = _P_(_t78.buffer), "none" === _t78.readerType && sv(e, _t78);
  }
  b_(r) ? (function(e) {
    var t = e._controlledReadableByteStream._reader;
    for (; t._readRequests.length > 0;) {
      if (0 === e._queueTotalSize) return;
      vv(e, t._readRequests.shift());
    }
  }(e), 0 === y_(r) ? ov(e, s, o, i) : (e._pendingPullIntos.length > 0 && dv(e), v_(r, new Uint8Array(s, o, i), !1))) : Cv(r) ? (ov(e, s, o, i), rv(r, fv(e))) : ov(e, s, o, i), X_(e);
}

function _v(e, t) {
  var r = e._controlledReadableByteStream;
  "readable" === r._state && (ev(e), K_(e), pv(e), cb(r, t));
}

function vv(e, t) {
  var r = e._queue.shift();
  e._queueTotalSize -= r.byteLength, cv(e);
  var n = new Uint8Array(r.buffer, r.byteOffset, r.byteLength);
  t._chunkSteps(n);
}

function yv(e) {
  if (null === e._byobRequest && e._pendingPullIntos.length > 0) {
    var _o40 = e._pendingPullIntos.peek(),
      _i22 = new Uint8Array(_o40.buffer, _o40.byteOffset + _o40.bytesFilled, _o40.byteLength - _o40.bytesFilled),
      _s26 = Object.create(J_.prototype);
    r = e, n = _i22, (t = _s26)._associatedReadableByteStreamController = r, t._view = n, e._byobRequest = _s26;
  }
  var t, r, n;
  return e._byobRequest;
}

function bv(e) {
  var t = e._controlledReadableByteStream._state;
  return "errored" === t ? null : "closed" === t ? 0 : e._strategyHWM - e._queueTotalSize;
}

function wv(e, t) {
  var r = e._pendingPullIntos.peek();
  if ("closed" === e._controlledReadableByteStream._state) {
    if (0 !== t) throw new TypeError("bytesWritten must be 0 when calling respond() on a closed stream");
  } else {
    if (0 === t) throw new TypeError("bytesWritten must be greater than 0 when calling respond() on a readable stream");
    if (r.bytesFilled + t > r.byteLength) throw new RangeError("bytesWritten out of range");
  }
  r.buffer = _P_(r.buffer), hv(e, t);
}

function Sv(e, t) {
  var r = e._pendingPullIntos.peek();
  if ("closed" === e._controlledReadableByteStream._state) {
    if (0 !== t.byteLength) throw new TypeError("The view's length must be 0 when calling respondWithNewView() on a closed stream");
  } else if (0 === t.byteLength) throw new TypeError("The view's length must be greater than 0 when calling respondWithNewView() on a readable stream");
  if (r.byteOffset + r.bytesFilled !== t.byteOffset) throw new RangeError("The region specified by view does not match byobRequest");
  if (r.bufferByteLength !== t.buffer.byteLength) throw new RangeError("The buffer of view has different capacity than byobRequest");
  if (r.bytesFilled + t.byteLength > r.byteLength) throw new RangeError("The region specified by view is larger than byobRequest");
  var n = t.byteLength;
  r.buffer = _P_(t.buffer), hv(e, n);
}

function kv(e, t, r, n, o, i, s) {
  t._controlledReadableByteStream = e, t._pullAgain = !1, t._pulling = !1, t._byobRequest = null, t._queue = t._queueTotalSize = void 0, K_(t), t._closeRequested = !1, t._started = !1, t._strategyHWM = i, t._pullAlgorithm = n, t._cancelAlgorithm = o, t._autoAllocateChunkSize = s, t._pendingPullIntos = new Hm(), e._readableStreamController = t, zm(Lm(r()), function() {
    return t._started = !0, X_(t), null;
  }, function(e) {
    return _v(t, e), null;
  });
}

function xv(e) {
  return new TypeError("ReadableStreamBYOBRequest.prototype.".concat(e, " can only be used on a ReadableStreamBYOBRequest"));
}

function Ev(e) {
  return new TypeError("ReadableByteStreamController.prototype.".concat(e, " can only be used on a ReadableByteStreamController"));
}

function Iv(e, t) {
  if ("byob" != (e = "".concat(e))) throw new TypeError("".concat(t, " '").concat(e, "' is not a valid enumeration value for ReadableStreamReaderMode"));
  return e;
}

function Av(e) {
  return new Pv(e);
}

function Tv(e, t) {
  e._reader._readIntoRequests.push(t);
}

function Ov(e) {
  return e._reader._readIntoRequests.length;
}

function Cv(e) {
  var t = e._reader;
  return void 0 !== t && !!Rv(t);
}
Object.defineProperties(G_.prototype, {
  close: {
    enumerable: !0
  },
  enqueue: {
    enumerable: !0
  },
  error: {
    enumerable: !0
  },
  byobRequest: {
    enumerable: !0
  },
  desiredSize: {
    enumerable: !0
  }
}), Am(G_.prototype.close, "close"), Am(G_.prototype.enqueue, "enqueue"), Am(G_.prototype.error, "error"), "symbol" == _typeof2(Symbol.toStringTag) && Object.defineProperty(G_.prototype, Symbol.toStringTag, {
  value: "ReadableByteStreamController",
  configurable: !0
});
var Pv = /*#__PURE__*/ function() {
  function Pv(e) {
    _classCallCheck2(this, Pv);
    if (l_(e, 1, "ReadableStreamBYOBReader"), g_(e, "First parameter"), sb(e)) throw new TypeError("This stream has already been locked for exclusive reading by another reader");
    if (!Y_(e._readableStreamController)) throw new TypeError("Cannot construct a ReadableStreamBYOBReader for a stream not constructed with a byte source");
    Ym(this, e), this._readIntoRequests = new Hm();
  }
  _createClass2(Pv, [{
    key: "closed",
    get: function get() {
      return Rv(this) ? this._closedPromise : Bm(Bv("closed"));
    }
  }, {
    key: "cancel",
    value: function cancel(e) {
      return Rv(this) ? void 0 === this._ownerReadableStream ? Bm(e_("cancel")) : Qm(this, e) : Bm(Bv("cancel"));
    }
  }, {
    key: "read",
    value: function read(e) {
      var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      if (!Rv(this)) return Bm(Bv("read"));
      if (!ArrayBuffer.isView(e)) return Bm(new TypeError("view must be an array buffer view"));
      if (0 === e.byteLength) return Bm(new TypeError("view must have non-zero byteLength"));
      if (0 === e.buffer.byteLength) return Bm(new TypeError("view's buffer must have non-zero byteLength"));
      if (_R_(e.buffer)) return Bm(new TypeError("view's buffer has been detached"));
      var r;
      try {
        a_(n = t, o = "options"), r = {
          min: p_(null !== (i = null == n ? void 0 : n.min) && void 0 !== i ? i : 1, "".concat(o, " has member 'min' that"))
        };
      } catch (n) {
        return Bm(n);
      }
      var n, o, i;
      var s = r.min;
      if (0 === s) return Bm(new TypeError("options.min must be greater than 0"));
      if (function(e) {
          return Z_(e.constructor);
        }(e)) {
        if (s > e.byteLength) return Bm(new RangeError("options.min must be less than or equal to view's byteLength"));
      } else if (s > e.length) return Bm(new RangeError("options.min must be less than or equal to view's length"));
      if (void 0 === this._ownerReadableStream) return Bm(e_("read from"));
      var a, u;
      var c = jm(function(e, t) {
        a = e, u = t;
      });
      return jv(this, e, s, {
        _chunkSteps: function _chunkSteps(e) {
          return a({
            value: e,
            done: !1
          });
        },
        _closeSteps: function _closeSteps(e) {
          return a({
            value: e,
            done: !0
          });
        },
        _errorSteps: function _errorSteps(e) {
          return u(e);
        }
      }), c;
    }
  }, {
    key: "releaseLock",
    value: function releaseLock() {
      if (!Rv(this)) throw Bv("releaseLock");
      void 0 !== this._ownerReadableStream && function(e) {
        Xm(e);
        Lv(e, new TypeError("Reader was released"));
      }(this);
    }
  }]);
  return Pv;
}();

function Rv(e) {
  return !!Em(e) && !!Object.prototype.hasOwnProperty.call(e, "_readIntoRequests") && e instanceof Pv;
}

function jv(e, t, r, n) {
  var o = e._ownerReadableStream;
  o._disturbed = !0, "errored" === o._state ? n._errorSteps(o._storedError) : function(e, t, r, n) {
    var o = e._controlledReadableByteStream,
      i = t.constructor,
      s = Z_(l = i) ? 1 : l.BYTES_PER_ELEMENT,
      a = t.byteOffset,
      u = t.byteLength,
      c = r * s;
    var l;
    var f;
    try {
      f = _P_(t.buffer);
    } catch (l) {
      return void n._errorSteps(l);
    }
    var h = {
      buffer: f,
      bufferByteLength: f.byteLength,
      byteOffset: a,
      byteLength: u,
      bytesFilled: 0,
      minimumFill: c,
      elementSize: s,
      viewConstructor: i,
      readerType: "byob"
    };
    if (e._pendingPullIntos.length > 0) return e._pendingPullIntos.push(h), void Tv(o, n);
    if ("closed" !== o._state) {
      if (e._queueTotalSize > 0) {
        if (av(e, h)) {
          var _t79 = nv(h);
          return cv(e), void n._chunkSteps(_t79);
        }
        if (e._closeRequested) {
          var _t80 = new TypeError("Insufficient bytes to fill elements in the given buffer");
          return _v(e, _t80), void n._errorSteps(_t80);
        }
      }
      e._pendingPullIntos.push(h), Tv(o, n), X_(e);
    } else {
      var _e88 = new i(h.buffer, h.byteOffset, 0);
      n._closeSteps(_e88);
    }
  }(o._readableStreamController, t, r, n);
}

function Lv(e, t) {
  var r = e._readIntoRequests;
  e._readIntoRequests = new Hm(), r.forEach(function(e) {
    e._errorSteps(t);
  });
}

function Bv(e) {
  return new TypeError("ReadableStreamBYOBReader.prototype.".concat(e, " can only be used on a ReadableStreamBYOBReader"));
}

function Uv(e, t) {
  var r = e.highWaterMark;
  if (void 0 === r) return t;
  if (q_(r) || r < 0) throw new RangeError("Invalid highWaterMark");
  return r;
}

function zv(e) {
  var t = e.size;
  return t || function() {
    return 1;
  };
}

function $v(e, t) {
  a_(e, t);
  var r = null == e ? void 0 : e.highWaterMark,
    n = null == e ? void 0 : e.size;
  return {
    highWaterMark: void 0 === r ? void 0 : h_(r),
    size: void 0 === n ? void 0 : Dv(n, "".concat(t, " has member 'size' that"))
  };
}

function Dv(e, t) {
  return u_(e, t),
    function(t) {
      return h_(e(t));
    };
}

function Fv(e, t, r) {
  return u_(e, r),
    function(r) {
      return Wm(e, t, [r]);
    };
}

function Nv(e, t, r) {
  return u_(e, r),
    function() {
      return Wm(e, t, []);
    };
}

function Mv(e, t, r) {
  return u_(e, r),
    function(r) {
      return qm(e, t, [r]);
    };
}

function qv(e, t, r) {
  return u_(e, r),
    function(r, n) {
      return Wm(e, t, [r, n]);
    };
}

function Wv(e, t) {
  if (!Zv(e)) throw new TypeError("".concat(t, " is not a WritableStream."));
}
Object.defineProperties(Pv.prototype, {
  cancel: {
    enumerable: !0
  },
  read: {
    enumerable: !0
  },
  releaseLock: {
    enumerable: !0
  },
  closed: {
    enumerable: !0
  }
}), Am(Pv.prototype.cancel, "cancel"), Am(Pv.prototype.read, "read"), Am(Pv.prototype.releaseLock, "releaseLock"), "symbol" == _typeof2(Symbol.toStringTag) && Object.defineProperty(Pv.prototype, Symbol.toStringTag, {
  value: "ReadableStreamBYOBReader",
  configurable: !0
});
var Hv = /*#__PURE__*/ function() {
  function Hv() {
    var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    _classCallCheck2(this, Hv);
    void 0 === e ? e = null : c_(e, "First parameter");
    var r = $v(t, "Second parameter"),
      n = function(e, t) {
        a_(e, t);
        var r = null == e ? void 0 : e.abort,
          n = null == e ? void 0 : e.close,
          o = null == e ? void 0 : e.start,
          i = null == e ? void 0 : e.type,
          s = null == e ? void 0 : e.write;
        return {
          abort: void 0 === r ? void 0 : Fv(r, e, "".concat(t, " has member 'abort' that")),
          close: void 0 === n ? void 0 : Nv(n, e, "".concat(t, " has member 'close' that")),
          start: void 0 === o ? void 0 : Mv(o, e, "".concat(t, " has member 'start' that")),
          write: void 0 === s ? void 0 : qv(s, e, "".concat(t, " has member 'write' that")),
          type: i
        };
      }(e, "First parameter");
    if (Kv(this), void 0 !== n.type) throw new RangeError("Invalid type is specified");
    var o = zv(r);
    ! function(e, t, r, n) {
      var o = Object.create(fy.prototype);
      var i, s, a, u;
      i = void 0 !== t.start ? function() {
        return t.start(o);
      } : function() {}, s = void 0 !== t.write ? function(e) {
        return t.write(e, o);
      } : function() {
        return Lm(void 0);
      }, a = void 0 !== t.close ? function() {
        return t.close();
      } : function() {
        return Lm(void 0);
      }, u = void 0 !== t.abort ? function(e) {
        return t.abort(e);
      } : function() {
        return Lm(void 0);
      }, dy(e, o, i, s, a, u, r, n);
    }(this, n, Uv(r, 1), o);
  }
  _createClass2(Hv, [{
    key: "locked",
    get: function get() {
      if (!Zv(this)) throw wy("locked");
      return Jv(this);
    }
  }, {
    key: "abort",
    value: function abort(e) {
      return Zv(this) ? Jv(this) ? Bm(new TypeError("Cannot abort a stream that already has a writer")) : Gv(this, e) : Bm(wy("abort"));
    }
  }, {
    key: "close",
    value: function close() {
      return Zv(this) ? Jv(this) ? Bm(new TypeError("Cannot close a stream that already has a writer")) : ty(this) ? Bm(new TypeError("Cannot close an already-closing stream")) : Yv(this) : Bm(wy("close"));
    }
  }, {
    key: "getWriter",
    value: function getWriter() {
      if (!Zv(this)) throw wy("getWriter");
      return Vv(this);
    }
  }]);
  return Hv;
}();

function Vv(e) {
  return new oy(e);
}

function Kv(e) {
  e._state = "writable", e._storedError = void 0, e._writer = void 0, e._writableStreamController = void 0, e._writeRequests = new Hm(), e._inFlightWriteRequest = void 0, e._closeRequest = void 0, e._inFlightCloseRequest = void 0, e._pendingAbortRequest = void 0, e._backpressure = !1;
}

function Zv(e) {
  return !!Em(e) && !!Object.prototype.hasOwnProperty.call(e, "_writableStreamController") && e instanceof Hv;
}

function Jv(e) {
  return void 0 !== e._writer;
}

function Gv(e, t) {
  var r;
  if ("closed" === e._state || "errored" === e._state) return Lm(void 0);
  e._writableStreamController._abortReason = t, null === (r = e._writableStreamController._abortController) || void 0 === r || r.abort(t);
  var n = e._state;
  if ("closed" === n || "errored" === n) return Lm(void 0);
  if (void 0 !== e._pendingAbortRequest) return e._pendingAbortRequest._promise;
  var o = !1;
  "erroring" === n && (o = !0, t = void 0);
  var i = jm(function(r, n) {
    e._pendingAbortRequest = {
      _promise: void 0,
      _resolve: r,
      _reject: n,
      _reason: t,
      _wasAlreadyErroring: o
    };
  });
  return e._pendingAbortRequest._promise = i, o || Xv(e, t), i;
}

function Yv(e) {
  var t = e._state;
  if ("closed" === t || "errored" === t) return Bm(new TypeError("The stream (in ".concat(t, " state) is not in the writable state and cannot be closed")));
  var r = jm(function(t, r) {
      var n = {
        _resolve: t,
        _reject: r
      };
      e._closeRequest = n;
    }),
    n = e._writer;
  var o;
  return void 0 !== n && e._backpressure && "writable" === t && jy(n), V_(o = e._writableStreamController, ly, 0), _y(o), r;
}

function Qv(e, t) {
  "writable" !== e._state ? ey(e) : Xv(e, t);
}

function Xv(e, t) {
  var r = e._writableStreamController;
  e._state = "erroring", e._storedError = t;
  var n = e._writer;
  var o;
  void 0 !== n && ay(n, t), void 0 === (o = e)._inFlightWriteRequest && void 0 === o._inFlightCloseRequest && r._started && ey(e);
}

function ey(e) {
  e._state = "errored", e._writableStreamController[Km]();
  var t = e._storedError;
  if (e._writeRequests.forEach(function(e) {
      e._reject(t);
    }), e._writeRequests = new Hm(), void 0 === e._pendingAbortRequest) return void ry(e);
  var r = e._pendingAbortRequest;
  if (e._pendingAbortRequest = void 0, r._wasAlreadyErroring) return r._reject(t), void ry(e);
  zm(e._writableStreamController[Vm](r._reason), function() {
    return r._resolve(), ry(e), null;
  }, function(t) {
    return r._reject(t), ry(e), null;
  });
}

function ty(e) {
  return void 0 !== e._closeRequest || void 0 !== e._inFlightCloseRequest;
}

function ry(e) {
  void 0 !== e._closeRequest && (e._closeRequest._reject(e._storedError), e._closeRequest = void 0);
  var t = e._writer;
  void 0 !== t && Ay(t, e._storedError);
}

function ny(e, t) {
  var r = e._writer;
  void 0 !== r && t !== e._backpressure && (t ? Oy(r) : jy(r)), e._backpressure = t;
}
Object.defineProperties(Hv.prototype, {
  abort: {
    enumerable: !0
  },
  close: {
    enumerable: !0
  },
  getWriter: {
    enumerable: !0
  },
  locked: {
    enumerable: !0
  }
}), Am(Hv.prototype.abort, "abort"), Am(Hv.prototype.close, "close"), Am(Hv.prototype.getWriter, "getWriter"), "symbol" == _typeof2(Symbol.toStringTag) && Object.defineProperty(Hv.prototype, Symbol.toStringTag, {
  value: "WritableStream",
  configurable: !0
});
var oy = /*#__PURE__*/ function() {
  function oy(e) {
    _classCallCheck2(this, oy);
    if (l_(e, 1, "WritableStreamDefaultWriter"), Wv(e, "First parameter"), Jv(e)) throw new TypeError("This stream has already been locked for exclusive writing by another writer");
    this._ownerWritableStream = e, e._writer = this;
    var t = e._state;
    if ("writable" === t) !ty(e) && e._backpressure ? Oy(this) : Py(this), Ey(this);
    else if ("erroring" === t) Cy(this, e._storedError), Ey(this);
    else if ("closed" === t) Py(this), Ey(this), Ty(this);
    else {
      var _t81 = e._storedError;
      Cy(this, _t81), Iy(this, _t81);
    }
  }
  _createClass2(oy, [{
    key: "closed",
    get: function get() {
      return iy(this) ? this._closedPromise : Bm(ky("closed"));
    }
  }, {
    key: "desiredSize",
    get: function get() {
      if (!iy(this)) throw ky("desiredSize");
      if (void 0 === this._ownerWritableStream) throw xy("desiredSize");
      return function(e) {
        var t = e._ownerWritableStream,
          r = t._state;
        return "errored" === r || "erroring" === r ? null : "closed" === r ? 0 : gy(t._writableStreamController);
      }(this);
    }
  }, {
    key: "ready",
    get: function get() {
      return iy(this) ? this._readyPromise : Bm(ky("ready"));
    }
  }, {
    key: "abort",
    value: function abort(e) {
      return iy(this) ? void 0 === this._ownerWritableStream ? Bm(xy("abort")) : (t = e, Gv(this._ownerWritableStream, t)) : Bm(ky("abort"));
      var t;
    }
  }, {
    key: "close",
    value: function close() {
      if (!iy(this)) return Bm(ky("close"));
      var e = this._ownerWritableStream;
      return void 0 === e ? Bm(xy("close")) : ty(e) ? Bm(new TypeError("Cannot close an already-closing stream")) : sy(this);
    }
  }, {
    key: "releaseLock",
    value: function releaseLock() {
      if (!iy(this)) throw ky("releaseLock");
      void 0 !== this._ownerWritableStream && uy(this);
    }
  }, {
    key: "write",
    value: function write(e) {
      return iy(this) ? void 0 === this._ownerWritableStream ? Bm(xy("write to")) : cy(this, e) : Bm(ky("write"));
    }
  }]);
  return oy;
}();

function iy(e) {
  return !!Em(e) && !!Object.prototype.hasOwnProperty.call(e, "_ownerWritableStream") && e instanceof oy;
}

function sy(e) {
  return Yv(e._ownerWritableStream);
}

function ay(e, t) {
  "pending" === e._readyPromiseState ? Ry(e, t) : Cy(e, t);
}

function uy(e) {
  var t = e._ownerWritableStream,
    r = new TypeError("Writer was released and can no longer be used to monitor the stream's closedness");
  ay(e, r),
    function(e, t) {
      "pending" === e._closedPromiseState ? Ay(e, t) : Iy(e, t);
    }(e, r), t._writer = void 0, e._ownerWritableStream = void 0;
}

function cy(e, t) {
  var r = e._ownerWritableStream,
    n = r._writableStreamController,
    o = function(e, t) {
      if (void 0 === e._strategySizeAlgorithm) return 1;
      try {
        return e._strategySizeAlgorithm(t);
      } catch (r) {
        return vy(e, r), 1;
      }
    }(n, t);
  if (r !== e._ownerWritableStream) return Bm(xy("write to"));
  var i = r._state;
  if ("errored" === i) return Bm(r._storedError);
  if (ty(r) || "closed" === i) return Bm(new TypeError("The stream is closing or closed and cannot be written to"));
  if ("erroring" === i) return Bm(r._storedError);
  var s = (a = r, jm(function(e, t) {
    var r = {
      _resolve: e,
      _reject: t
    };
    a._writeRequests.push(r);
  }));
  var a;
  return function(e, t, r) {
    try {
      V_(e, t, r);
    } catch (o) {
      return void vy(e, o);
    }
    var n = e._controlledWritableStream;
    ty(n) || "writable" !== n._state || ny(n, yy(e)), _y(e);
  }(n, t, o), s;
}
Object.defineProperties(oy.prototype, {
  abort: {
    enumerable: !0
  },
  close: {
    enumerable: !0
  },
  releaseLock: {
    enumerable: !0
  },
  write: {
    enumerable: !0
  },
  closed: {
    enumerable: !0
  },
  desiredSize: {
    enumerable: !0
  },
  ready: {
    enumerable: !0
  }
}), Am(oy.prototype.abort, "abort"), Am(oy.prototype.close, "close"), Am(oy.prototype.releaseLock, "releaseLock"), Am(oy.prototype.write, "write"), "symbol" == _typeof2(Symbol.toStringTag) && Object.defineProperty(oy.prototype, Symbol.toStringTag, {
  value: "WritableStreamDefaultWriter",
  configurable: !0
});
var ly = {};
var fy = /*#__PURE__*/ function() {
  function fy() {
    _classCallCheck2(this, fy);
    throw new TypeError("Illegal constructor");
  }
  _createClass2(fy, [{
    key: "abortReason",
    get: function get() {
      if (!hy(this)) throw Sy("abortReason");
      return this._abortReason;
    }
  }, {
    key: "signal",
    get: function get() {
      if (!hy(this)) throw Sy("signal");
      if (void 0 === this._abortController) throw new TypeError("WritableStreamDefaultController.prototype.signal is not supported");
      return this._abortController.signal;
    }
  }, {
    key: "error",
    value: function error(e) {
      if (!hy(this)) throw Sy("error");
      "writable" === this._controlledWritableStream._state && by(this, e);
    }
  }, {
    key: Vm,
    value: function value(e) {
      var t = this._abortAlgorithm(e);
      return py(this), t;
    }
  }, {
    key: Km,
    value: function value() {
      K_(this);
    }
  }]);
  return fy;
}();

function hy(e) {
  return !!Em(e) && !!Object.prototype.hasOwnProperty.call(e, "_controlledWritableStream") && e instanceof fy;
}

function dy(e, t, r, n, o, i, s, a) {
  t._controlledWritableStream = e, e._writableStreamController = t, t._queue = void 0, t._queueTotalSize = void 0, K_(t), t._abortReason = void 0, t._abortController = function() {
    if ("function" == typeof AbortController) return new AbortController();
  }(), t._started = !1, t._strategySizeAlgorithm = a, t._strategyHWM = s, t._writeAlgorithm = n, t._closeAlgorithm = o, t._abortAlgorithm = i;
  var u = yy(t);
  ny(e, u), zm(Lm(r()), function() {
    return t._started = !0, _y(t), null;
  }, function(r) {
    return t._started = !0, Qv(e, r), null;
  });
}

function py(e) {
  e._writeAlgorithm = void 0, e._closeAlgorithm = void 0, e._abortAlgorithm = void 0, e._strategySizeAlgorithm = void 0;
}

function gy(e) {
  return e._strategyHWM - e._queueTotalSize;
}

function _y(e) {
  var t = e._controlledWritableStream;
  if (!e._started) return;
  if (void 0 !== t._inFlightWriteRequest) return;
  if ("erroring" === t._state) return void ey(t);
  if (0 === e._queue.length) return;
  var r = e._queue.peek().value;
  r === ly ? function(e) {
    var t = e._controlledWritableStream;
    var r;
    (r = t)._inFlightCloseRequest = r._closeRequest, r._closeRequest = void 0, H_(e);
    var n = e._closeAlgorithm();
    py(e), zm(n, function() {
      return function(e) {
        e._inFlightCloseRequest._resolve(void 0), e._inFlightCloseRequest = void 0, "erroring" === e._state && (e._storedError = void 0, void 0 !== e._pendingAbortRequest && (e._pendingAbortRequest._resolve(), e._pendingAbortRequest = void 0)), e._state = "closed";
        var t = e._writer;
        void 0 !== t && Ty(t);
      }(t), null;
    }, function(e) {
      return n = e, (r = t)._inFlightCloseRequest._reject(n), r._inFlightCloseRequest = void 0, void 0 !== r._pendingAbortRequest && (r._pendingAbortRequest._reject(n), r._pendingAbortRequest = void 0), Qv(r, n), null;
      var r, n;
    });
  }(e) : function(e, t) {
    var r = e._controlledWritableStream;
    var n;
    (n = r)._inFlightWriteRequest = n._writeRequests.shift();
    zm(e._writeAlgorithm(t), function() {
      ! function(e) {
        e._inFlightWriteRequest._resolve(void 0), e._inFlightWriteRequest = void 0;
      }(r);
      var t = r._state;
      if (H_(e), !ty(r) && "writable" === t) {
        var _t82 = yy(e);
        ny(r, _t82);
      }
      return _y(e), null;
    }, function(t) {
      return "writable" === r._state && py(e),
        function(e, t) {
          e._inFlightWriteRequest._reject(t), e._inFlightWriteRequest = void 0, Qv(e, t);
        }(r, t), null;
    });
  }(e, r);
}

function vy(e, t) {
  "writable" === e._controlledWritableStream._state && by(e, t);
}

function yy(e) {
  return gy(e) <= 0;
}

function by(e, t) {
  var r = e._controlledWritableStream;
  py(e), Xv(r, t);
}

function wy(e) {
  return new TypeError("WritableStream.prototype.".concat(e, " can only be used on a WritableStream"));
}

function Sy(e) {
  return new TypeError("WritableStreamDefaultController.prototype.".concat(e, " can only be used on a WritableStreamDefaultController"));
}

function ky(e) {
  return new TypeError("WritableStreamDefaultWriter.prototype.".concat(e, " can only be used on a WritableStreamDefaultWriter"));
}

function xy(e) {
  return new TypeError("Cannot " + e + " a stream using a released writer");
}

function Ey(e) {
  e._closedPromise = jm(function(t, r) {
    e._closedPromise_resolve = t, e._closedPromise_reject = r, e._closedPromiseState = "pending";
  });
}

function Iy(e, t) {
  Ey(e), Ay(e, t);
}

function Ay(e, t) {
  void 0 !== e._closedPromise_reject && (Nm(e._closedPromise), e._closedPromise_reject(t), e._closedPromise_resolve = void 0, e._closedPromise_reject = void 0, e._closedPromiseState = "rejected");
}

function Ty(e) {
  void 0 !== e._closedPromise_resolve && (e._closedPromise_resolve(void 0), e._closedPromise_resolve = void 0, e._closedPromise_reject = void 0, e._closedPromiseState = "resolved");
}

function Oy(e) {
  e._readyPromise = jm(function(t, r) {
    e._readyPromise_resolve = t, e._readyPromise_reject = r;
  }), e._readyPromiseState = "pending";
}

function Cy(e, t) {
  Oy(e), Ry(e, t);
}

function Py(e) {
  Oy(e), jy(e);
}

function Ry(e, t) {
  void 0 !== e._readyPromise_reject && (Nm(e._readyPromise), e._readyPromise_reject(t), e._readyPromise_resolve = void 0, e._readyPromise_reject = void 0, e._readyPromiseState = "rejected");
}

function jy(e) {
  void 0 !== e._readyPromise_resolve && (e._readyPromise_resolve(void 0), e._readyPromise_resolve = void 0, e._readyPromise_reject = void 0, e._readyPromiseState = "fulfilled");
}
Object.defineProperties(fy.prototype, {
  abortReason: {
    enumerable: !0
  },
  signal: {
    enumerable: !0
  },
  error: {
    enumerable: !0
  }
}), "symbol" == _typeof2(Symbol.toStringTag) && Object.defineProperty(fy.prototype, Symbol.toStringTag, {
  value: "WritableStreamDefaultController",
  configurable: !0
});
var Ly = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : "undefined" != typeof global ? global : void 0,
  By = function() {
    var e = null == Ly ? void 0 : Ly.DOMException;
    return function(e) {
      if ("function" != typeof e && "object" != _typeof2(e)) return !1;
      if ("DOMException" !== e.name) return !1;
      try {
        return new e(), !0;
      } catch (t) {
        return !1;
      }
    }(e) ? e : void 0;
  }() || function() {
    var e = function e(_e89, t) {
      this.message = _e89 || "", this.name = t || "Error", Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
    };
    return Am(e, "DOMException"), e.prototype = Object.create(Error.prototype), Object.defineProperty(e.prototype, "constructor", {
      value: e,
      writable: !0,
      configurable: !0
    }), e;
  }();

function Uy(e, t, r, n, o, i) {
  var s = m_(e),
    a = Vv(t);
  e._disturbed = !0;
  var u = !1,
    c = Lm(void 0);
  return jm(function(l, f) {
    var h;
    if (void 0 !== i) {
      if (h = function h() {
          var r = void 0 !== i.reason ? i.reason : new By("Aborted", "AbortError"),
            s = [];
          n || s.push(function() {
            return "writable" === t._state ? Gv(t, r) : Lm(void 0);
          }), o || s.push(function() {
            return "readable" === e._state ? ab(e, r) : Lm(void 0);
          }), v(function() {
            return Promise.all(s.map(function(e) {
              return e();
            }));
          }, !0, r);
        }, i.aborted) return void h();
      i.addEventListener("abort", h);
    }
    var d, p, g;
    if (_(e, s._closedPromise, function(e) {
        return n ? y(!0, e) : v(function() {
          return Gv(t, e);
        }, !0, e), null;
      }), _(t, a._closedPromise, function(t) {
        return o ? y(!0, t) : v(function() {
          return ab(e, t);
        }, !0, t), null;
      }), d = e, p = s._closedPromise, g = function g() {
        return r ? y() : v(function() {
          return function(e) {
            var t = e._ownerWritableStream,
              r = t._state;
            return ty(t) || "closed" === r ? Lm(void 0) : "errored" === r ? Bm(t._storedError) : sy(e);
          }(a);
        }), null;
      }, "closed" === d._state ? g() : $m(p, g), ty(t) || "closed" === t._state) {
      var _t83 = new TypeError("the destination writable stream closed before all data could be piped to it");
      o ? y(!0, _t83) : v(function() {
        return ab(e, _t83);
      }, !0, _t83);
    }

    function m() {
      var e = c;
      return Um(c, function() {
        return e !== c ? m() : void 0;
      });
    }

    function _(e, t, r) {
      "errored" === e._state ? r(e._storedError) : Dm(t, r);
    }

    function v(e, r, n) {
      function o() {
        return zm(e(), function() {
          return b(r, n);
        }, function(e) {
          return b(!0, e);
        }), null;
      }
      u || (u = !0, "writable" !== t._state || ty(t) ? o() : $m(m(), o));
    }

    function y(e, r) {
      u || (u = !0, "writable" !== t._state || ty(t) ? b(e, r) : $m(m(), function() {
        return b(e, r);
      }));
    }

    function b(e, t) {
      return uy(a), Xm(s), void 0 !== i && i.removeEventListener("abort", h), e ? f(t) : l(void 0), null;
    }
    Nm(jm(function(e, t) {
      ! function r(n) {
        n ? e() : Um(u ? Lm(!0) : Um(a._readyPromise, function() {
          return jm(function(e, t) {
            k_(s, {
              _chunkSteps: function _chunkSteps(t) {
                c = Um(cy(a, t), void 0, xm), e(!1);
              },
              _closeSteps: function _closeSteps() {
                return e(!0);
              },
              _errorSteps: t
            });
          });
        }), r, t);
      }(!1);
    }));
  });
}
var zy = /*#__PURE__*/ function() {
  function zy() {
    _classCallCheck2(this, zy);
    throw new TypeError("Illegal constructor");
  }
  _createClass2(zy, [{
    key: "desiredSize",
    get: function get() {
      if (!$y(this)) throw Zy("desiredSize");
      return Hy(this);
    }
  }, {
    key: "close",
    value: function close() {
      if (!$y(this)) throw Zy("close");
      if (!Vy(this)) throw new TypeError("The stream is not in a state that permits close");
      My(this);
    }
  }, {
    key: "enqueue",
    value: function enqueue(e) {
      if (!$y(this)) throw Zy("enqueue");
      if (!Vy(this)) throw new TypeError("The stream is not in a state that permits enqueue");
      return qy(this, e);
    }
  }, {
    key: "error",
    value: function error(e) {
      if (!$y(this)) throw Zy("error");
      Wy(this, e);
    }
  }, {
    key: Zm,
    value: function value(e) {
      K_(this);
      var t = this._cancelAlgorithm(e);
      return Ny(this), t;
    }
  }, {
    key: Jm,
    value: function value(e) {
      var t = this._controlledReadableStream;
      if (this._queue.length > 0) {
        var r = H_(this);
        this._closeRequested && 0 === this._queue.length ? (Ny(this), ub(t)) : Dy(this), e._chunkSteps(r);
      } else __(t, e), Dy(this);
    }
  }, {
    key: Gm,
    value: function value() {}
  }]);
  return zy;
}();

function $y(e) {
  return !!Em(e) && !!Object.prototype.hasOwnProperty.call(e, "_controlledReadableStream") && e instanceof zy;
}

function Dy(e) {
  Fy(e) && (e._pulling ? e._pullAgain = !0 : (e._pulling = !0, zm(e._pullAlgorithm(), function() {
    return e._pulling = !1, e._pullAgain && (e._pullAgain = !1, Dy(e)), null;
  }, function(t) {
    return Wy(e, t), null;
  })));
}

function Fy(e) {
  var t = e._controlledReadableStream;
  return !!Vy(e) && !!e._started && (!!(sb(t) && y_(t) > 0) || Hy(e) > 0);
}

function Ny(e) {
  e._pullAlgorithm = void 0, e._cancelAlgorithm = void 0, e._strategySizeAlgorithm = void 0;
}

function My(e) {
  if (!Vy(e)) return;
  var t = e._controlledReadableStream;
  e._closeRequested = !0, 0 === e._queue.length && (Ny(e), ub(t));
}

function qy(e, t) {
  if (!Vy(e)) return;
  var r = e._controlledReadableStream;
  if (sb(r) && y_(r) > 0) v_(r, t, !1);
  else {
    var _r43;
    try {
      _r43 = e._strategySizeAlgorithm(t);
    } catch (n) {
      throw Wy(e, n), n;
    }
    try {
      V_(e, t, _r43);
    } catch (n) {
      throw Wy(e, n), n;
    }
  }
  Dy(e);
}

function Wy(e, t) {
  var r = e._controlledReadableStream;
  "readable" === r._state && (K_(e), Ny(e), cb(r, t));
}

function Hy(e) {
  var t = e._controlledReadableStream._state;
  return "errored" === t ? null : "closed" === t ? 0 : e._strategyHWM - e._queueTotalSize;
}

function Vy(e) {
  var t = e._controlledReadableStream._state;
  return !e._closeRequested && "readable" === t;
}

function Ky(e, t, r, n, o, i, s) {
  t._controlledReadableStream = e, t._queue = void 0, t._queueTotalSize = void 0, K_(t), t._started = !1, t._closeRequested = !1, t._pullAgain = !1, t._pulling = !1, t._strategySizeAlgorithm = s, t._strategyHWM = i, t._pullAlgorithm = n, t._cancelAlgorithm = o, e._readableStreamController = t, zm(Lm(r()), function() {
    return t._started = !0, Dy(t), null;
  }, function(e) {
    return Wy(t, e), null;
  });
}

function Zy(e) {
  return new TypeError("ReadableStreamDefaultController.prototype.".concat(e, " can only be used on a ReadableStreamDefaultController"));
}

function Jy(e) {
  return Em(t = e) && void 0 !== t.getReader ? function(e) {
    var t;
    return t = rb(xm, function() {
      var r;
      try {
        r = e.read();
      } catch (n) {
        return Bm(n);
      }
      return Fm(r, function(e) {
        if (!Em(e)) throw new TypeError("The promise returned by the reader.read() method must fulfill with an object");
        if (e.done) My(t._readableStreamController);
        else {
          var _r49 = e.value;
          qy(t._readableStreamController, _r49);
        }
      });
    }, function(t) {
      try {
        return Lm(e.cancel(t));
      } catch (r) {
        return Bm(r);
      }
    }, 0), t;
  }(e.getReader()) : function(e) {
    var t;
    var r = z_(e, "async");
    return t = rb(xm, function() {
      var e;
      try {
        e = $_(r);
      } catch (n) {
        return Bm(n);
      }
      return Fm(Lm(e), function(e) {
        if (!Em(e)) throw new TypeError("The promise returned by the iterator.next() method must fulfill with an object");
        if (e.done) My(t._readableStreamController);
        else {
          var _r50 = e.value;
          qy(t._readableStreamController, _r50);
        }
      });
    }, function(e) {
      var t = r.iterator;
      var n;
      try {
        n = L_(t, "return");
      } catch (o) {
        return Bm(o);
      }
      return void 0 === n ? Lm(void 0) : Fm(Wm(n, t, [e]), function(e) {
        if (!Em(e)) throw new TypeError("The promise returned by the iterator.return() method must fulfill with an object");
      });
    }, 0), t;
  }(e);
  var t;
}

function Gy(e, t, r) {
  return u_(e, r),
    function(r) {
      return Wm(e, t, [r]);
    };
}

function Yy(e, t, r) {
  return u_(e, r),
    function(r) {
      return Wm(e, t, [r]);
    };
}

function Qy(e, t, r) {
  return u_(e, r),
    function(r) {
      return qm(e, t, [r]);
    };
}

function Xy(e, t) {
  if ("bytes" != (e = "".concat(e))) throw new TypeError("".concat(t, " '").concat(e, "' is not a valid enumeration value for ReadableStreamType"));
  return e;
}

function eb(e, t) {
  a_(e, t);
  var r = null == e ? void 0 : e.preventAbort,
    n = null == e ? void 0 : e.preventCancel,
    o = null == e ? void 0 : e.preventClose,
    i = null == e ? void 0 : e.signal;
  return void 0 !== i && function(e, t) {
    if (! function(e) {
        if ("object" != _typeof2(e) || null === e) return !1;
        try {
          return "boolean" == typeof e.aborted;
        } catch (t) {
          return !1;
        }
      }(e)) throw new TypeError("".concat(t, " is not an AbortSignal."));
  }(i, "".concat(t, " has member 'signal' that")), {
    preventAbort: Boolean(r),
    preventCancel: Boolean(n),
    preventClose: Boolean(o),
    signal: i
  };
}
Object.defineProperties(zy.prototype, {
  close: {
    enumerable: !0
  },
  enqueue: {
    enumerable: !0
  },
  error: {
    enumerable: !0
  },
  desiredSize: {
    enumerable: !0
  }
}), Am(zy.prototype.close, "close"), Am(zy.prototype.enqueue, "enqueue"), Am(zy.prototype.error, "error"), "symbol" == _typeof2(Symbol.toStringTag) && Object.defineProperty(zy.prototype, Symbol.toStringTag, {
  value: "ReadableStreamDefaultController",
  configurable: !0
});
var tb = /*#__PURE__*/ function() {
  function tb() {
    var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    _classCallCheck2(this, tb);
    void 0 === e ? e = null : c_(e, "First parameter");
    var r = $v(t, "Second parameter"),
      n = function(e, t) {
        a_(e, t);
        var r = e,
          n = null == r ? void 0 : r.autoAllocateChunkSize,
          o = null == r ? void 0 : r.cancel,
          i = null == r ? void 0 : r.pull,
          s = null == r ? void 0 : r.start,
          a = null == r ? void 0 : r.type;
        return {
          autoAllocateChunkSize: void 0 === n ? void 0 : p_(n, "".concat(t, " has member 'autoAllocateChunkSize' that")),
          cancel: void 0 === o ? void 0 : Gy(o, r, "".concat(t, " has member 'cancel' that")),
          pull: void 0 === i ? void 0 : Yy(i, r, "".concat(t, " has member 'pull' that")),
          start: void 0 === s ? void 0 : Qy(s, r, "".concat(t, " has member 'start' that")),
          type: void 0 === a ? void 0 : Xy(a, "".concat(t, " has member 'type' that"))
        };
      }(e, "First parameter");
    if (ob(this), "bytes" === n.type) {
      if (void 0 !== r.size) throw new RangeError("The strategy for a byte stream cannot have a size function");
      ! function(e, t, r) {
        var n = Object.create(G_.prototype);
        var o, i, s;
        o = void 0 !== t.start ? function() {
          return t.start(n);
        } : function() {}, i = void 0 !== t.pull ? function() {
          return t.pull(n);
        } : function() {
          return Lm(void 0);
        }, s = void 0 !== t.cancel ? function(e) {
          return t.cancel(e);
        } : function() {
          return Lm(void 0);
        };
        var a = t.autoAllocateChunkSize;
        if (0 === a) throw new TypeError("autoAllocateChunkSize must be greater than 0");
        kv(e, n, o, i, s, r, a);
      }(this, n, Uv(r, 0));
    } else {
      var _e90 = zv(r);
      ! function(e, t, r, n) {
        var o = Object.create(zy.prototype);
        var i, s, a;
        i = void 0 !== t.start ? function() {
          return t.start(o);
        } : function() {}, s = void 0 !== t.pull ? function() {
          return t.pull(o);
        } : function() {
          return Lm(void 0);
        }, a = void 0 !== t.cancel ? function(e) {
          return t.cancel(e);
        } : function() {
          return Lm(void 0);
        }, Ky(e, o, i, s, a, r, n);
      }(this, n, Uv(r, 1), _e90);
    }
  }
  _createClass2(tb, [{
    key: "locked",
    get: function get() {
      if (!ib(this)) throw lb("locked");
      return sb(this);
    }
  }, {
    key: "cancel",
    value: function cancel(e) {
      return ib(this) ? sb(this) ? Bm(new TypeError("Cannot cancel a stream that already has a reader")) : ab(this, e) : Bm(lb("cancel"));
    }
  }, {
    key: "getReader",
    value: function getReader(e) {
      if (!ib(this)) throw lb("getReader");
      return void 0 === function(e, t) {
        a_(e, t);
        var r = null == e ? void 0 : e.mode;
        return {
          mode: void 0 === r ? void 0 : Iv(r, "".concat(t, " has member 'mode' that"))
        };
      }(e, "First parameter").mode ? m_(this) : Av(this);
    }
  }, {
    key: "pipeThrough",
    value: function pipeThrough(e) {
      var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      if (!ib(this)) throw lb("pipeThrough");
      l_(e, 1, "pipeThrough");
      var r = function(e, t) {
          a_(e, t);
          var r = null == e ? void 0 : e.readable;
          f_(r, "readable", "ReadableWritablePair"), g_(r, "".concat(t, " has member 'readable' that"));
          var n = null == e ? void 0 : e.writable;
          return f_(n, "writable", "ReadableWritablePair"), Wv(n, "".concat(t, " has member 'writable' that")), {
            readable: r,
            writable: n
          };
        }(e, "First parameter"),
        n = eb(t, "Second parameter");
      if (sb(this)) throw new TypeError("ReadableStream.prototype.pipeThrough cannot be used on a locked ReadableStream");
      if (Jv(r.writable)) throw new TypeError("ReadableStream.prototype.pipeThrough cannot be used on a locked WritableStream");
      return Nm(Uy(this, r.writable, n.preventClose, n.preventAbort, n.preventCancel, n.signal)), r.readable;
    }
  }, {
    key: "pipeTo",
    value: function pipeTo(e) {
      var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      if (!ib(this)) return Bm(lb("pipeTo"));
      if (void 0 === e) return Bm("Parameter 1 is required in 'pipeTo'.");
      if (!Zv(e)) return Bm(new TypeError("ReadableStream.prototype.pipeTo's first argument must be a WritableStream"));
      var r;
      try {
        r = eb(t, "Second parameter");
      } catch (n) {
        return Bm(n);
      }
      return sb(this) ? Bm(new TypeError("ReadableStream.prototype.pipeTo cannot be used on a locked ReadableStream")) : Jv(e) ? Bm(new TypeError("ReadableStream.prototype.pipeTo cannot be used on a locked WritableStream")) : Uy(this, e, r.preventClose, r.preventAbort, r.preventCancel, r.signal);
    }
  }, {
    key: "tee",
    value: function tee() {
      if (!ib(this)) throw lb("tee");
      return O_(function(e, t) {
        return Y_(e._readableStreamController) ? function(e) {
          var t,
            r,
            n,
            o,
            i,
            s = m_(e),
            a = !1,
            u = !1,
            c = !1,
            l = !1,
            f = !1;
          var h = jm(function(e) {
            i = e;
          });

          function d(e) {
            Dm(e._closedPromise, function(t) {
              return e !== s || (_v(n._readableStreamController, t), _v(o._readableStreamController, t), l && f || i(void 0)), null;
            });
          }

          function p() {
            Rv(s) && (Xm(s), s = m_(e), d(s)), k_(s, {
              _chunkSteps: function _chunkSteps(t) {
                _Mm(function() {
                  u = !1, c = !1;
                  var r = t;
                  var s = t;
                  if (!l && !f) try {
                    s = W_(t);
                  } catch (h) {
                    return _v(n._readableStreamController, h), _v(o._readableStreamController, h), void i(ab(e, h));
                  }
                  l || mv(n._readableStreamController, r), f || mv(o._readableStreamController, s), a = !1, u ? m() : c && _();
                });
              },
              _closeSteps: function _closeSteps() {
                a = !1, l || gv(n._readableStreamController), f || gv(o._readableStreamController), n._readableStreamController._pendingPullIntos.length > 0 && wv(n._readableStreamController, 0), o._readableStreamController._pendingPullIntos.length > 0 && wv(o._readableStreamController, 0), l && f || i(void 0);
              },
              _errorSteps: function _errorSteps() {
                a = !1;
              }
            });
          }

          function g(t, r) {
            S_(s) && (Xm(s), s = Av(e), d(s));
            var h = r ? o : n,
              p = r ? n : o;
            jv(s, t, 1, {
              _chunkSteps: function _chunkSteps(t) {
                _Mm(function() {
                  u = !1, c = !1;
                  var n = r ? f : l;
                  if (r ? l : f) n || Sv(h._readableStreamController, t);
                  else {
                    var _r51;
                    try {
                      _r51 = W_(t);
                    } catch (o) {
                      return _v(h._readableStreamController, o), _v(p._readableStreamController, o), void i(ab(e, o));
                    }
                    n || Sv(h._readableStreamController, t), mv(p._readableStreamController, _r51);
                  }
                  a = !1, u ? m() : c && _();
                });
              },
              _closeSteps: function _closeSteps(e) {
                a = !1;
                var t = r ? f : l,
                  n = r ? l : f;
                t || gv(h._readableStreamController), n || gv(p._readableStreamController), void 0 !== e && (t || Sv(h._readableStreamController, e), !n && p._readableStreamController._pendingPullIntos.length > 0 && wv(p._readableStreamController, 0)), t && n || i(void 0);
              },
              _errorSteps: function _errorSteps() {
                a = !1;
              }
            });
          }

          function m() {
            if (a) return u = !0, Lm(void 0);
            a = !0;
            var e = yv(n._readableStreamController);
            return null === e ? p() : g(e._view, !1), Lm(void 0);
          }

          function _() {
            if (a) return c = !0, Lm(void 0);
            a = !0;
            var e = yv(o._readableStreamController);
            return null === e ? p() : g(e._view, !0), Lm(void 0);
          }

          function v() {}
          return n = nb(v, m, function(n) {
            if (l = !0, t = n, f) {
              var _n59 = O_([t, r]),
                _o41 = ab(e, _n59);
              i(_o41);
            }
            return h;
          }), o = nb(v, _, function(n) {
            if (f = !0, r = n, l) {
              var _n60 = O_([t, r]),
                _o42 = ab(e, _n60);
              i(_o42);
            }
            return h;
          }), d(s), [n, o];
        }(e) : function(e) {
          var t = m_(e);
          var r,
            n,
            o,
            i,
            s,
            a = !1,
            u = !1,
            c = !1,
            l = !1;
          var f = jm(function(e) {
            s = e;
          });

          function h() {
            return a ? (u = !0, Lm(void 0)) : (a = !0, k_(t, {
              _chunkSteps: function _chunkSteps(e) {
                _Mm(function() {
                  u = !1;
                  var t = e,
                    r = e;
                  c || qy(o._readableStreamController, t), l || qy(i._readableStreamController, r), a = !1, u && h();
                });
              },
              _closeSteps: function _closeSteps() {
                a = !1, c || My(o._readableStreamController), l || My(i._readableStreamController), c && l || s(void 0);
              },
              _errorSteps: function _errorSteps() {
                a = !1;
              }
            }), Lm(void 0));
          }

          function d() {}
          return o = rb(d, h, function(t) {
            if (c = !0, r = t, l) {
              var _t84 = O_([r, n]),
                _o43 = ab(e, _t84);
              s(_o43);
            }
            return f;
          }), i = rb(d, h, function(t) {
            if (l = !0, n = t, c) {
              var _t85 = O_([r, n]),
                _o44 = ab(e, _t85);
              s(_o44);
            }
            return f;
          }), Dm(t._closedPromise, function(e) {
            return Wy(o._readableStreamController, e), Wy(i._readableStreamController, e), c && l || s(void 0), null;
          }), [o, i];
        }(e);
      }(this));
    }
  }, {
    key: "values",
    value: function values(e) {
      if (!ib(this)) throw lb("values");
      return function(e, t) {
        var r = m_(e),
          n = new D_(r, t),
          o = Object.create(F_);
        return o._asyncIteratorImpl = n, o;
      }(this, function(e, t) {
        a_(e, "First parameter");
        var r = null == e ? void 0 : e.preventCancel;
        return {
          preventCancel: Boolean(r)
        };
      }(e).preventCancel);
    }
  }, {
    key: U_,
    value: function value(e) {
      return this.values(e);
    }
  }], [{
    key: "from",
    value: function from(e) {
      return Jy(e);
    }
  }]);
  return tb;
}();

function rb(e, t, r) {
  var n = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 1;
  var o = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : function() {
    return 1;
  };
  var i = Object.create(tb.prototype);
  return ob(i), Ky(i, Object.create(zy.prototype), e, t, r, n, o), i;
}

function nb(e, t, r) {
  var n = Object.create(tb.prototype);
  return ob(n), kv(n, Object.create(G_.prototype), e, t, r, 0, void 0), n;
}

function ob(e) {
  e._state = "readable", e._reader = void 0, e._storedError = void 0, e._disturbed = !1;
}

function ib(e) {
  return !!Em(e) && !!Object.prototype.hasOwnProperty.call(e, "_readableStreamController") && e instanceof tb;
}

function sb(e) {
  return void 0 !== e._reader;
}

function ab(e, t) {
  if (e._disturbed = !0, "closed" === e._state) return Lm(void 0);
  if ("errored" === e._state) return Bm(e._storedError);
  ub(e);
  var r = e._reader;
  if (void 0 !== r && Rv(r)) {
    var _e91 = r._readIntoRequests;
    r._readIntoRequests = new Hm(), _e91.forEach(function(e) {
      e._closeSteps(void 0);
    });
  }
  return Fm(e._readableStreamController[Zm](t), xm);
}

function ub(e) {
  e._state = "closed";
  var t = e._reader;
  if (void 0 !== t && (o_(t), S_(t))) {
    var _e92 = t._readRequests;
    t._readRequests = new Hm(), _e92.forEach(function(e) {
      e._closeSteps();
    });
  }
}

function cb(e, t) {
  e._state = "errored", e._storedError = t;
  var r = e._reader;
  void 0 !== r && (n_(r, t), S_(r) ? x_(r, t) : Lv(r, t));
}

function lb(e) {
  return new TypeError("ReadableStream.prototype.".concat(e, " can only be used on a ReadableStream"));
}
Object.defineProperties(tb, {
  from: {
    enumerable: !0
  }
}), Object.defineProperties(tb.prototype, {
  cancel: {
    enumerable: !0
  },
  getReader: {
    enumerable: !0
  },
  pipeThrough: {
    enumerable: !0
  },
  pipeTo: {
    enumerable: !0
  },
  tee: {
    enumerable: !0
  },
  values: {
    enumerable: !0
  },
  locked: {
    enumerable: !0
  }
}), Am(tb.from, "from"), Am(tb.prototype.cancel, "cancel"), Am(tb.prototype.getReader, "getReader"), Am(tb.prototype.pipeThrough, "pipeThrough"), Am(tb.prototype.pipeTo, "pipeTo"), Am(tb.prototype.tee, "tee"), Am(tb.prototype.values, "values"), "symbol" == _typeof2(Symbol.toStringTag) && Object.defineProperty(tb.prototype, Symbol.toStringTag, {
  value: "ReadableStream",
  configurable: !0
}), Object.defineProperty(tb.prototype, U_, {
  value: tb.prototype.values,
  writable: !0,
  configurable: !0
});
Am(function(e) {
  return e.byteLength;
}, "size");

function fb(e, t, r) {
  return u_(e, r),
    function(r) {
      return Wm(e, t, [r]);
    };
}

function hb(e, t, r) {
  return u_(e, r),
    function(r) {
      return qm(e, t, [r]);
    };
}

function db(e, t, r) {
  return u_(e, r),
    function(r, n) {
      return Wm(e, t, [r, n]);
    };
}

function pb(e, t, r) {
  return u_(e, r),
    function(r) {
      return Wm(e, t, [r]);
    };
}
Am(function() {
  return 1;
}, "size");
var gb = /*#__PURE__*/ function() {
  function gb() {
    var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    _classCallCheck2(this, gb);
    void 0 === e && (e = null);
    var n = $v(t, "Second parameter"),
      o = $v(r, "Third parameter"),
      i = function(e, t) {
        a_(e, t);
        var r = null == e ? void 0 : e.cancel,
          n = null == e ? void 0 : e.flush,
          o = null == e ? void 0 : e.readableType,
          i = null == e ? void 0 : e.start,
          s = null == e ? void 0 : e.transform,
          a = null == e ? void 0 : e.writableType;
        return {
          cancel: void 0 === r ? void 0 : pb(r, e, "".concat(t, " has member 'cancel' that")),
          flush: void 0 === n ? void 0 : fb(n, e, "".concat(t, " has member 'flush' that")),
          readableType: o,
          start: void 0 === i ? void 0 : hb(i, e, "".concat(t, " has member 'start' that")),
          transform: void 0 === s ? void 0 : db(s, e, "".concat(t, " has member 'transform' that")),
          writableType: a
        };
      }(e, "First parameter");
    if (void 0 !== i.readableType) throw new RangeError("Invalid readableType specified");
    if (void 0 !== i.writableType) throw new RangeError("Invalid writableType specified");
    var s = Uv(o, 0),
      a = zv(o),
      u = Uv(n, 1),
      c = zv(n);
    var l;
    ! function(e, t, r, n, o, i) {
      function s() {
        return t;
      }
      e._writable = function(e, t, r, n) {
        var o = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : 1;
        var i = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : function() {
          return 1;
        };
        var s = Object.create(Hv.prototype);
        return Kv(s), dy(s, Object.create(fy.prototype), e, t, r, n, o, i), s;
      }(s, function(t) {
        return function(e, t) {
          var r = e._transformStreamController;
          return e._backpressure ? Fm(e._backpressureChangePromise, function() {
            var n = e._writable;
            if ("erroring" === n._state) throw n._storedError;
            return Eb(r, t);
          }) : Eb(r, t);
        }(e, t);
      }, function() {
        return function(e) {
          var t = e._transformStreamController;
          if (void 0 !== t._finishPromise) return t._finishPromise;
          var r = e._readable;
          t._finishPromise = jm(function(e, r) {
            t._finishPromise_resolve = e, t._finishPromise_reject = r;
          });
          var n = t._flushAlgorithm();
          return kb(t), zm(n, function() {
            return "errored" === r._state ? Tb(t, r._storedError) : (My(r._readableStreamController), Ab(t)), null;
          }, function(e) {
            return Wy(r._readableStreamController, e), Tb(t, e), null;
          }), t._finishPromise;
        }(e);
      }, function(t) {
        return function(e, t) {
          var r = e._transformStreamController;
          if (void 0 !== r._finishPromise) return r._finishPromise;
          var n = e._readable;
          r._finishPromise = jm(function(e, t) {
            r._finishPromise_resolve = e, r._finishPromise_reject = t;
          });
          var o = r._cancelAlgorithm(t);
          return kb(r), zm(o, function() {
            return "errored" === n._state ? Tb(r, n._storedError) : (Wy(n._readableStreamController, t), Ab(r)), null;
          }, function(e) {
            return Wy(n._readableStreamController, e), Tb(r, e), null;
          }), r._finishPromise;
        }(e, t);
      }, r, n), e._readable = rb(s, function() {
        return bb(t = e, !1), t._backpressureChangePromise;
        var t;
      }, function(t) {
        return function(e, t) {
          var r = e._transformStreamController;
          if (void 0 !== r._finishPromise) return r._finishPromise;
          var n = e._writable;
          r._finishPromise = jm(function(e, t) {
            r._finishPromise_resolve = e, r._finishPromise_reject = t;
          });
          var o = r._cancelAlgorithm(t);
          return kb(r), zm(o, function() {
            return "errored" === n._state ? Tb(r, n._storedError) : (vy(n._writableStreamController, t), yb(e), Ab(r)), null;
          }, function(t) {
            return vy(n._writableStreamController, t), yb(e), Tb(r, t), null;
          }), r._finishPromise;
        }(e, t);
      }, o, i), e._backpressure = void 0, e._backpressureChangePromise = void 0, e._backpressureChangePromise_resolve = void 0, bb(e, !0), e._transformStreamController = void 0;
    }(this, jm(function(e) {
      l = e;
    }), u, c, s, a),
    function(e, t) {
      var r = Object.create(wb.prototype);
      var n, o, i;
      var s, a, u, c, l;
      n = void 0 !== t.transform ? function(e) {
        return t.transform(e, r);
      } : function(e) {
        try {
          return xb(r, e), Lm(void 0);
        } catch (t) {
          return Bm(t);
        }
      }, o = void 0 !== t.flush ? function() {
        return t.flush(r);
      } : function() {
        return Lm(void 0);
      }, i = void 0 !== t.cancel ? function(e) {
        return t.cancel(e);
      } : function() {
        return Lm(void 0);
      }, s = e, u = n, c = o, l = i, (a = r)._controlledTransformStream = s, s._transformStreamController = a, a._transformAlgorithm = u, a._flushAlgorithm = c, a._cancelAlgorithm = l, a._finishPromise = void 0, a._finishPromise_resolve = void 0, a._finishPromise_reject = void 0;
    }(this, i), void 0 !== i.start ? l(i.start(this._transformStreamController)) : l(void 0);
  }
  _createClass2(gb, [{
    key: "readable",
    get: function get() {
      if (!mb(this)) throw Ob("readable");
      return this._readable;
    }
  }, {
    key: "writable",
    get: function get() {
      if (!mb(this)) throw Ob("writable");
      return this._writable;
    }
  }]);
  return gb;
}();

function mb(e) {
  return !!Em(e) && !!Object.prototype.hasOwnProperty.call(e, "_transformStreamController") && e instanceof gb;
}

function _b(e, t) {
  Wy(e._readable._readableStreamController, t), vb(e, t);
}

function vb(e, t) {
  kb(e._transformStreamController), vy(e._writable._writableStreamController, t), yb(e);
}

function yb(e) {
  e._backpressure && bb(e, !1);
}

function bb(e, t) {
  void 0 !== e._backpressureChangePromise && e._backpressureChangePromise_resolve(), e._backpressureChangePromise = jm(function(t) {
    e._backpressureChangePromise_resolve = t;
  }), e._backpressure = t;
}
Object.defineProperties(gb.prototype, {
  readable: {
    enumerable: !0
  },
  writable: {
    enumerable: !0
  }
}), "symbol" == _typeof2(Symbol.toStringTag) && Object.defineProperty(gb.prototype, Symbol.toStringTag, {
  value: "TransformStream",
  configurable: !0
});
var wb = /*#__PURE__*/ function() {
  function wb() {
    _classCallCheck2(this, wb);
    throw new TypeError("Illegal constructor");
  }
  _createClass2(wb, [{
    key: "desiredSize",
    get: function get() {
      if (!Sb(this)) throw Ib("desiredSize");
      return Hy(this._controlledTransformStream._readable._readableStreamController);
    }
  }, {
    key: "enqueue",
    value: function enqueue(e) {
      if (!Sb(this)) throw Ib("enqueue");
      xb(this, e);
    }
  }, {
    key: "error",
    value: function error(e) {
      if (!Sb(this)) throw Ib("error");
      var t;
      t = e, _b(this._controlledTransformStream, t);
    }
  }, {
    key: "terminate",
    value: function terminate() {
      if (!Sb(this)) throw Ib("terminate");
      ! function(e) {
        var t = e._controlledTransformStream;
        My(t._readable._readableStreamController);
        vb(t, new TypeError("TransformStream terminated"));
      }(this);
    }
  }]);
  return wb;
}();

function Sb(e) {
  return !!Em(e) && !!Object.prototype.hasOwnProperty.call(e, "_controlledTransformStream") && e instanceof wb;
}

function kb(e) {
  e._transformAlgorithm = void 0, e._flushAlgorithm = void 0, e._cancelAlgorithm = void 0;
}

function xb(e, t) {
  var r = e._controlledTransformStream,
    n = r._readable._readableStreamController;
  if (!Vy(n)) throw new TypeError("Readable side is not in a state that permits enqueue");
  try {
    qy(n, t);
  } catch (o) {
    throw vb(r, o), r._readable._storedError;
  }
  var o;
  !Fy(o = n) !== r._backpressure && bb(r, !0);
}

function Eb(e, t) {
  return Fm(e._transformAlgorithm(t), void 0, function(t) {
    throw _b(e._controlledTransformStream, t), t;
  });
}

function Ib(e) {
  return new TypeError("TransformStreamDefaultController.prototype.".concat(e, " can only be used on a TransformStreamDefaultController"));
}

function Ab(e) {
  void 0 !== e._finishPromise_resolve && (e._finishPromise_resolve(), e._finishPromise_resolve = void 0, e._finishPromise_reject = void 0);
}

function Tb(e, t) {
  void 0 !== e._finishPromise_reject && (Nm(e._finishPromise), e._finishPromise_reject(t), e._finishPromise_resolve = void 0, e._finishPromise_reject = void 0);
}

function Ob(e) {
  return new TypeError("TransformStream.prototype.".concat(e, " can only be used on a TransformStream"));
}
var Cb, Pb;
Object.defineProperties(wb.prototype, {
  enqueue: {
    enumerable: !0
  },
  error: {
    enumerable: !0
  },
  terminate: {
    enumerable: !0
  },
  desiredSize: {
    enumerable: !0
  }
}), Am(wb.prototype.enqueue, "enqueue"), Am(wb.prototype.error, "error"), Am(wb.prototype.terminate, "terminate"), "symbol" == _typeof2(Symbol.toStringTag) && Object.defineProperty(wb.prototype, Symbol.toStringTag, {
  value: "TransformStreamDefaultController",
  configurable: !0
}), (Pb = Cb || (Cb = {}))[Pb.UsbCdcAcm = 0] = "UsbCdcAcm";
var Rb = [16, 8, 7, 6, 5],
  jb = [1, 2],
  Lb = ["none", "even", "odd"],
  Bb = ["none", "odd", "even"],
  Ub = [1, 1.5, 2],
  zb = {
    protocol: Cb.UsbCdcAcm,
    usbControlInterfaceClass: 2,
    usbTransferInterfaceClass: 10
  };

function $b(e, t) {
  var r = e.configurations[0];
  var _iterator15 = _createForOfIteratorHelper2(r.interfaces),
    _step15;
  try {
    for (_iterator15.s(); !(_step15 = _iterator15.n()).done;) {
      var _n61 = _step15.value;
      if (_n61.alternates[0].interfaceClass === t) return _n61;
    }
  } catch (err) {
    err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
    _iterator15.e(err);
  } finally {
    _iterator15.f();
  }
  throw new TypeError("Unable to find interface with class ".concat(t, "."));
}

function Db(e, t) {
  var r = e.alternates[0];
  var _iterator16 = _createForOfIteratorHelper2(r.endpoints),
    _step16;
  try {
    for (_iterator16.s(); !(_step16 = _iterator16.n()).done;) {
      var _n62 = _step16.value;
      if (_n62.direction == t) return _n62;
    }
  } catch (err) {
    err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
    _iterator16.e(err);
  } finally {
    _iterator16.f();
  }
  throw new TypeError("Interface ".concat(e.interfaceNumber, " does not have an ").concat(t, " endpoint."));
}
var Fb = /*#__PURE__*/ function() {
  function Fb(e, t, r) {
    _classCallCheck2(this, Fb);
    this.type = "bytes", this.device_ = e, this.endpoint_ = t, this.onError_ = r;
  }
  _createClass2(Fb, [{
    key: "pull",
    value: function pull(e) {
      var _this34 = this;
      _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee53() {
        var t, r, _t86, _n63, _t87;
        return _regeneratorRuntime2().wrap(function _callee53$(_context55) {
          while (1) switch (_context55.prev = _context55.next) {
            case 0:
              if (e.desiredSize) {
                _t86 = e.desiredSize / _this34.endpoint_.packetSize;
                r = Math.ceil(_t86) * _this34.endpoint_.packetSize;
              } else r = _this34.endpoint_.packetSize;
              _context55.prev = 1;
              _context55.next = 4;
              return _this34.device_.transferIn(_this34.endpoint_.endpointNumber, r);
            case 4:
              _n63 = _context55.sent;
              if ("ok" != _n63.status && (e.error("USB error: ".concat(_n63.status)), _this34.onError_()), null === (t = _n63.data) || void 0 === t ? void 0 : t.buffer) {
                _t87 = new Uint8Array(_n63.data.buffer, _n63.data.byteOffset, _n63.data.byteLength);
                e.enqueue(_t87);
              }
              _context55.next = 11;
              break;
            case 8:
              _context55.prev = 8;
              _context55.t0 = _context55["catch"](1);
              e.error(_context55.t0.toString()), _this34.onError_();
            case 11:
            case "end":
              return _context55.stop();
          }
        }, _callee53, null, [
          [1, 8]
        ]);
      }))();
    }
  }]);
  return Fb;
}();
var Nb = /*#__PURE__*/ function() {
  function Nb(e, t, r) {
    _classCallCheck2(this, Nb);
    this.device_ = e, this.endpoint_ = t, this.onError_ = r;
  }
  _createClass2(Nb, [{
    key: "write",
    value: function() {
      var _write = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee54(e, t) {
        var r;
        return _regeneratorRuntime2().wrap(function _callee54$(_context56) {
          while (1) switch (_context56.prev = _context56.next) {
            case 0:
              _context56.prev = 0;
              _context56.next = 3;
              return this.device_.transferOut(this.endpoint_.endpointNumber, e);
            case 3:
              r = _context56.sent;
              "ok" != r.status && (t.error(r.status), this.onError_());
              _context56.next = 10;
              break;
            case 7:
              _context56.prev = 7;
              _context56.t0 = _context56["catch"](0);
              t.error(_context56.t0.toString()), this.onError_();
            case 10:
            case "end":
              return _context56.stop();
          }
        }, _callee54, this, [
          [0, 7]
        ]);
      }));

      function write(_x47, _x48) {
        return _write.apply(this, arguments);
      }
      return write;
    }()
  }]);
  return Nb;
}();
var Mb = /*#__PURE__*/ function() {
  function Mb(e, t) {
    _classCallCheck2(this, Mb);
    this.polyfillOptions_ = Object.assign(Object.assign({}, zb), t), this.outputSignals_ = {
      dataTerminalReady: !1,
      requestToSend: !1,
      break: !1
    }, this.device_ = e, this.controlInterface_ = $b(this.device_, this.polyfillOptions_.usbControlInterfaceClass), this.transferInterface_ = $b(this.device_, this.polyfillOptions_.usbTransferInterfaceClass), this.inEndpoint_ = Db(this.transferInterface_, "in"), this.outEndpoint_ = Db(this.transferInterface_, "out");
  }
  _createClass2(Mb, [{
    key: "readable",
    get: function get() {
      var _this35 = this;
      var e;
      return !this.readable_ && this.device_.opened && (this.readable_ = new ReadableStream(new Fb(this.device_, this.inEndpoint_, function() {
        _this35.readable_ = null;
      }), {
        highWaterMark: null !== (e = this.serialOptions_.bufferSize) && void 0 !== e ? e : 255
      })), this.readable_;
    }
  }, {
    key: "writable",
    get: function get() {
      var _this36 = this;
      var e;
      return !this.writable_ && this.device_.opened && (this.writable_ = new WritableStream(new Nb(this.device_, this.outEndpoint_, function() {
        _this36.writable_ = null;
      }), new ByteLengthQueuingStrategy({
        highWaterMark: null !== (e = this.serialOptions_.bufferSize) && void 0 !== e ? e : 255
      }))), this.writable_;
    }
  }, {
    key: "open",
    value: function() {
      var _open2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee55(e) {
        return _regeneratorRuntime2().wrap(function _callee55$(_context57) {
          while (1) switch (_context57.prev = _context57.next) {
            case 0:
              this.serialOptions_ = e, this.validateOptions();
              _context57.prev = 1;
              _context57.next = 4;
              return this.device_.open();
            case 4:
              _context57.t0 = null === this.device_.configuration;
              if (!_context57.t0) {
                _context57.next = 8;
                break;
              }
              _context57.next = 8;
              return this.device_.selectConfiguration(1);
            case 8:
              _context57.next = 10;
              return this.device_.claimInterface(this.controlInterface_.interfaceNumber);
            case 10:
              _context57.t1 = this.controlInterface_ !== this.transferInterface_;
              if (!_context57.t1) {
                _context57.next = 14;
                break;
              }
              _context57.next = 14;
              return this.device_.claimInterface(this.transferInterface_.interfaceNumber);
            case 14:
              _context57.next = 16;
              return this.setLineCoding();
            case 16:
              _context57.next = 18;
              return this.setSignals({
                dataTerminalReady: !0
              });
            case 18:
              _context57.next = 27;
              break;
            case 20:
              _context57.prev = 20;
              _context57.t2 = _context57["catch"](1);
              _context57.t3 = this.device_.opened;
              if (!_context57.t3) {
                _context57.next = 26;
                break;
              }
              _context57.next = 26;
              return this.device_.close();
            case 26:
              throw new Error("Error setting up device: " + _context57.t2.toString());
            case 27:
            case "end":
              return _context57.stop();
          }
        }, _callee55, this, [
          [1, 20]
        ]);
      }));

      function open(_x49) {
        return _open2.apply(this, arguments);
      }
      return open;
    }()
  }, {
    key: "close",
    value: function() {
      var _close = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee56() {
        var e;
        return _regeneratorRuntime2().wrap(function _callee56$(_context58) {
          while (1) switch (_context58.prev = _context58.next) {
            case 0:
              e = [];
              this.readable_ && e.push(this.readable_.cancel());
              this.writable_ && e.push(this.writable_.abort());
              _context58.next = 5;
              return Promise.all(e);
            case 5:
              this.readable_ = null;
              this.writable_ = null;
              _context58.t0 = this.device_.opened;
              if (!_context58.t0) {
                _context58.next = 13;
                break;
              }
              _context58.next = 11;
              return this.setSignals({
                dataTerminalReady: !1,
                requestToSend: !1
              });
            case 11:
              _context58.next = 13;
              return this.device_.close();
            case 13:
            case "end":
              return _context58.stop();
          }
        }, _callee56, this);
      }));

      function close() {
        return _close.apply(this, arguments);
      }
      return close;
    }()
  }, {
    key: "forget",
    value: function() {
      var _forget = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee57() {
        return _regeneratorRuntime2().wrap(function _callee57$(_context59) {
          while (1) switch (_context59.prev = _context59.next) {
            case 0:
              return _context59.abrupt("return", this.device_.forget());
            case 1:
            case "end":
              return _context59.stop();
          }
        }, _callee57, this);
      }));

      function forget() {
        return _forget.apply(this, arguments);
      }
      return forget;
    }()
  }, {
    key: "getInfo",
    value: function getInfo() {
      return {
        usbVendorId: this.device_.vendorId,
        usbProductId: this.device_.productId
      };
    }
  }, {
    key: "reconfigure",
    value: function reconfigure(e) {
      return this.serialOptions_ = Object.assign(Object.assign({}, this.serialOptions_), e), this.validateOptions(), this.setLineCoding();
    }
  }, {
    key: "setSignals",
    value: function() {
      var _setSignals = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee58(e) {
        var _e93, _e94;
        return _regeneratorRuntime2().wrap(function _callee58$(_context60) {
          while (1) switch (_context60.prev = _context60.next) {
            case 0:
              if (!(this.outputSignals_ = Object.assign(Object.assign({}, this.outputSignals_), e), void 0 !== e.dataTerminalReady || void 0 !== e.requestToSend)) {
                _context60.next = 4;
                break;
              }
              _e93 = (this.outputSignals_.dataTerminalReady ? 1 : 0) | (this.outputSignals_.requestToSend ? 2 : 0);
              _context60.next = 4;
              return this.device_.controlTransferOut({
                requestType: "class",
                recipient: "interface",
                request: 34,
                value: _e93,
                index: this.controlInterface_.interfaceNumber
              });
            case 4:
              if (!(void 0 !== e.break)) {
                _context60.next = 8;
                break;
              }
              _e94 = this.outputSignals_.break ? 65535 : 0;
              _context60.next = 8;
              return this.device_.controlTransferOut({
                requestType: "class",
                recipient: "interface",
                request: 35,
                value: _e94,
                index: this.controlInterface_.interfaceNumber
              });
            case 8:
            case "end":
              return _context60.stop();
          }
        }, _callee58, this);
      }));

      function setSignals(_x50) {
        return _setSignals.apply(this, arguments);
      }
      return setSignals;
    }()
  }, {
    key: "validateOptions",
    value: function validateOptions() {
      if (!this.isValidBaudRate(this.serialOptions_.baudRate)) throw new RangeError("invalid Baud Rate " + this.serialOptions_.baudRate);
      if (!this.isValidDataBits(this.serialOptions_.dataBits)) throw new RangeError("invalid dataBits " + this.serialOptions_.dataBits);
      if (!this.isValidStopBits(this.serialOptions_.stopBits)) throw new RangeError("invalid stopBits " + this.serialOptions_.stopBits);
      if (!this.isValidParity(this.serialOptions_.parity)) throw new RangeError("invalid parity " + this.serialOptions_.parity);
    }
  }, {
    key: "isValidBaudRate",
    value: function isValidBaudRate(e) {
      return e % 1 == 0;
    }
  }, {
    key: "isValidDataBits",
    value: function isValidDataBits(e) {
      return void 0 === e || Rb.includes(e);
    }
  }, {
    key: "isValidStopBits",
    value: function isValidStopBits(e) {
      return void 0 === e || jb.includes(e);
    }
  }, {
    key: "isValidParity",
    value: function isValidParity(e) {
      return void 0 === e || Lb.includes(e);
    }
  }, {
    key: "setLineCoding",
    value: function() {
      var _setLineCoding = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee59() {
        var e, t, r, n, o;
        return _regeneratorRuntime2().wrap(function _callee59$(_context61) {
          while (1) switch (_context61.prev = _context61.next) {
            case 0:
              n = new ArrayBuffer(7), o = new DataView(n);
              o.setUint32(0, this.serialOptions_.baudRate, !0), o.setUint8(4, Ub.indexOf(null !== (e = this.serialOptions_.stopBits) && void 0 !== e ? e : 1)), o.setUint8(5, Bb.indexOf(null !== (t = this.serialOptions_.parity) && void 0 !== t ? t : "none")), o.setUint8(6, null !== (r = this.serialOptions_.dataBits) && void 0 !== r ? r : 8);
              _context61.next = 4;
              return this.device_.controlTransferOut({
                requestType: "class",
                recipient: "interface",
                request: 32,
                value: 0,
                index: this.controlInterface_.interfaceNumber
              }, n);
            case 4:
              _context61.t0 = _context61.sent.status;
              if (!("ok" != _context61.t0)) {
                _context61.next = 7;
                break;
              }
              throw new DOMException("NetworkError", "Failed to set line coding.");
            case 7:
            case "end":
              return _context61.stop();
          }
        }, _callee59, this);
      }));

      function setLineCoding() {
        return _setLineCoding.apply(this, arguments);
      }
      return setLineCoding;
    }()
  }]);
  return Mb;
}();
var qb = new( /*#__PURE__*/ function() {
  function _class17() {
    _classCallCheck2(this, _class17);
  }
  _createClass2(_class17, [{
    key: "requestPort",
    value: function() {
      var _requestPort = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee60(e, t) {
        var r, _iterator17, _step17, _o45, _e95, n;
        return _regeneratorRuntime2().wrap(function _callee60$(_context62) {
          while (1) switch (_context62.prev = _context62.next) {
            case 0:
              t = Object.assign(Object.assign({}, zb), t);
              r = [];
              if (e && e.filters) {
                _iterator17 = _createForOfIteratorHelper2(e.filters);
                try {
                  for (_iterator17.s(); !(_step17 = _iterator17.n()).done;) {
                    _o45 = _step17.value;
                    _e95 = {
                      classCode: t.usbControlInterfaceClass
                    };
                    void 0 !== _o45.usbVendorId && (_e95.vendorId = _o45.usbVendorId), void 0 !== _o45.usbProductId && (_e95.productId = _o45.usbProductId), r.push(_e95);
                  }
                } catch (err) {
                  err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
                  _iterator17.e(err);
                } finally {
                  _iterator17.f();
                }
              }
              0 === r.length && r.push({
                classCode: t.usbControlInterfaceClass
              });
              _context62.next = 6;
              return navigator.usb.requestDevice({
                filters: r
              });
            case 6:
              n = _context62.sent;
              return _context62.abrupt("return", new Mb(n, t));
            case 8:
            case "end":
              return _context62.stop();
          }
        }, _callee60);
      }));

      function requestPort(_x51, _x52) {
        return _requestPort.apply(this, arguments);
      }
      return requestPort;
    }()
  }, {
    key: "getPorts",
    value: function() {
      var _getPorts = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee61(e) {
        var t, r;
        return _regeneratorRuntime2().wrap(function _callee61$(_context63) {
          while (1) switch (_context63.prev = _context63.next) {
            case 0:
              e = Object.assign(Object.assign({}, zb), e);
              _context63.next = 3;
              return navigator.usb.getDevices();
            case 3:
              t = _context63.sent;
              r = [];
              return _context63.abrupt("return", (t.forEach(function(t) {
                try {
                  var _n64 = new Mb(t, e);
                  r.push(_n64);
                } catch (Kd) {}
              }), r));
            case 6:
            case "end":
              return _context63.stop();
          }
        }, _callee61);
      }));

      function getPorts(_x53) {
        return _getPorts.apply(this, arguments);
      }
      return getPorts;
    }()
  }]);
  return _class17;
}())();

function Wb(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var Hb = {
  exports: {}
};
/*!

JSZip v3.10.1 - A JavaScript class for generating and reading zip files
<http://stuartk.com/jszip>

(c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.

JSZip uses the library pako released under the MIT license :
https://github.com/nodeca/pako/blob/main/LICENSE
*/
var Vb = na(Hb.exports = function e(t, r, n) {
  function o(s, a) {
    if (!r[s]) {
      if (!t[s]) {
        if (!a && Wb) return Wb(s);
        if (i) return i(s, !0);
        var u = new Error("Cannot find module '" + s + "'");
        throw u.code = "MODULE_NOT_FOUND", u;
      }
      var c = r[s] = {
        exports: {}
      };
      t[s][0].call(c.exports, function(e) {
        return o(t[s][1][e] || e);
      }, c, c.exports, e, t, r, n);
    }
    return r[s].exports;
  }
  for (var i = Wb, s = 0; s < n.length; s++) o(n[s]);
  return o;
}({
  1: [function(e, t, r) {
    var n = e("./utils"),
      o = e("./support"),
      i = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
    r.encode = function(e) {
      for (var t, r, o, s, a, u, c, l = [], f = 0, h = e.length, d = h, p = "string" !== n.getTypeOf(e); f < e.length;) d = h - f, o = p ? (t = e[f++], r = f < h ? e[f++] : 0, f < h ? e[f++] : 0) : (t = e.charCodeAt(f++), r = f < h ? e.charCodeAt(f++) : 0, f < h ? e.charCodeAt(f++) : 0), s = t >> 2, a = (3 & t) << 4 | r >> 4, u = 1 < d ? (15 & r) << 2 | o >> 6 : 64, c = 2 < d ? 63 & o : 64, l.push(i.charAt(s) + i.charAt(a) + i.charAt(u) + i.charAt(c));
      return l.join("");
    }, r.decode = function(e) {
      var t,
        r,
        n,
        s,
        a,
        u,
        c = 0,
        l = 0,
        f = "data:";
      if (e.substr(0, f.length) === f) throw new Error("Invalid base64 input, it looks like a data url.");
      var h,
        d = 3 * (e = e.replace(/[^A-Za-z0-9+/=]/g, "")).length / 4;
      if (e.charAt(e.length - 1) === i.charAt(64) && d--, e.charAt(e.length - 2) === i.charAt(64) && d--, d % 1 != 0) throw new Error("Invalid base64 input, bad content length.");
      for (h = o.uint8array ? new Uint8Array(0 | d) : new Array(0 | d); c < e.length;) t = i.indexOf(e.charAt(c++)) << 2 | (s = i.indexOf(e.charAt(c++))) >> 4, r = (15 & s) << 4 | (a = i.indexOf(e.charAt(c++))) >> 2, n = (3 & a) << 6 | (u = i.indexOf(e.charAt(c++))), h[l++] = t, 64 !== a && (h[l++] = r), 64 !== u && (h[l++] = n);
      return h;
    };
  }, {
    "./support": 30,
    "./utils": 32
  }],
  2: [function(e, t, r) {
    var n = e("./external"),
      o = e("./stream/DataWorker"),
      i = e("./stream/Crc32Probe"),
      s = e("./stream/DataLengthProbe");

    function a(e, t, r, n, o) {
      this.compressedSize = e, this.uncompressedSize = t, this.crc32 = r, this.compression = n, this.compressedContent = o;
    }
    a.prototype = {
      getContentWorker: function getContentWorker() {
        var e = new o(n.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new s("data_length")),
          t = this;
        return e.on("end", function() {
          if (this.streamInfo.data_length !== t.uncompressedSize) throw new Error("Bug : uncompressed data size mismatch");
        }), e;
      },
      getCompressedWorker: function getCompressedWorker() {
        return new o(n.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression);
      }
    }, a.createWorkerFrom = function(e, t, r) {
      return e.pipe(new i()).pipe(new s("uncompressedSize")).pipe(t.compressWorker(r)).pipe(new s("compressedSize")).withStreamInfo("compression", t);
    }, t.exports = a;
  }, {
    "./external": 6,
    "./stream/Crc32Probe": 25,
    "./stream/DataLengthProbe": 26,
    "./stream/DataWorker": 27
  }],
  3: [function(e, t, r) {
    var n = e("./stream/GenericWorker");
    r.STORE = {
      magic: "\0\0",
      compressWorker: function compressWorker() {
        return new n("STORE compression");
      },
      uncompressWorker: function uncompressWorker() {
        return new n("STORE decompression");
      }
    }, r.DEFLATE = e("./flate");
  }, {
    "./flate": 7,
    "./stream/GenericWorker": 28
  }],
  4: [function(e, t, r) {
    var n = e("./utils"),
      o = function() {
        for (var e, t = [], r = 0; r < 256; r++) {
          e = r;
          for (var n = 0; n < 8; n++) e = 1 & e ? 3988292384 ^ e >>> 1 : e >>> 1;
          t[r] = e;
        }
        return t;
      }();
    t.exports = function(e, t) {
      return void 0 !== e && e.length ? "string" !== n.getTypeOf(e) ? function(e, t, r, n) {
        var i = o,
          s = n + r;
        e ^= -1;
        for (var a = n; a < s; a++) e = e >>> 8 ^ i[255 & (e ^ t[a])];
        return -1 ^ e;
      }(0 | t, e, e.length, 0) : function(e, t, r, n) {
        var i = o,
          s = n + r;
        e ^= -1;
        for (var a = n; a < s; a++) e = e >>> 8 ^ i[255 & (e ^ t.charCodeAt(a))];
        return -1 ^ e;
      }(0 | t, e, e.length, 0) : 0;
    };
  }, {
    "./utils": 32
  }],
  5: [function(e, t, r) {
    r.base64 = !1, r.binary = !1, r.dir = !1, r.createFolders = !0, r.date = null, r.compression = null, r.compressionOptions = null, r.comment = null, r.unixPermissions = null, r.dosPermissions = null;
  }, {}],
  6: [function(e, t, r) {
    var n = null;
    n = "undefined" != typeof Promise ? Promise : e("lie"), t.exports = {
      Promise: n
    };
  }, {
    lie: 37
  }],
  7: [function(e, t, r) {
    var n = "undefined" != typeof Uint8Array && "undefined" != typeof Uint16Array && "undefined" != typeof Uint32Array,
      o = e("pako"),
      i = e("./utils"),
      s = e("./stream/GenericWorker"),
      a = n ? "uint8array" : "array";

    function u(e, t) {
      s.call(this, "FlateWorker/" + e), this._pako = null, this._pakoAction = e, this._pakoOptions = t, this.meta = {};
    }
    r.magic = "\b\0", i.inherits(u, s), u.prototype.processChunk = function(e) {
      this.meta = e.meta, null === this._pako && this._createPako(), this._pako.push(i.transformTo(a, e.data), !1);
    }, u.prototype.flush = function() {
      s.prototype.flush.call(this), null === this._pako && this._createPako(), this._pako.push([], !0);
    }, u.prototype.cleanUp = function() {
      s.prototype.cleanUp.call(this), this._pako = null;
    }, u.prototype._createPako = function() {
      this._pako = new o[this._pakoAction]({
        raw: !0,
        level: this._pakoOptions.level || -1
      });
      var e = this;
      this._pako.onData = function(t) {
        e.push({
          data: t,
          meta: e.meta
        });
      };
    }, r.compressWorker = function(e) {
      return new u("Deflate", e);
    }, r.uncompressWorker = function() {
      return new u("Inflate", {});
    };
  }, {
    "./stream/GenericWorker": 28,
    "./utils": 32,
    pako: 38
  }],
  8: [function(e, t, r) {
    function n(e, t) {
      var r,
        n = "";
      for (r = 0; r < t; r++) n += String.fromCharCode(255 & e), e >>>= 8;
      return n;
    }

    function o(e, t, r, o, s, l) {
      var f,
        h,
        d = e.file,
        p = e.compression,
        g = l !== a.utf8encode,
        m = i.transformTo("string", l(d.name)),
        _ = i.transformTo("string", a.utf8encode(d.name)),
        v = d.comment,
        y = i.transformTo("string", l(v)),
        b = i.transformTo("string", a.utf8encode(v)),
        w = _.length !== d.name.length,
        S = b.length !== v.length,
        k = "",
        x = "",
        E = "",
        I = d.dir,
        A = d.date,
        T = {
          crc32: 0,
          compressedSize: 0,
          uncompressedSize: 0
        };
      t && !r || (T.crc32 = e.crc32, T.compressedSize = e.compressedSize, T.uncompressedSize = e.uncompressedSize);
      var O = 0;
      t && (O |= 8), g || !w && !S || (O |= 2048);
      var C,
        P,
        R,
        j = 0,
        L = 0;
      I && (j |= 16), "UNIX" === s ? (L = 798, j |= (C = d.unixPermissions, P = I, R = C, C || (R = P ? 16893 : 33204), (65535 & R) << 16)) : (L = 20, j |= function(e) {
        return 63 & (e || 0);
      }(d.dosPermissions)), f = A.getUTCHours(), f <<= 6, f |= A.getUTCMinutes(), f <<= 5, f |= A.getUTCSeconds() / 2, h = A.getUTCFullYear() - 1980, h <<= 4, h |= A.getUTCMonth() + 1, h <<= 5, h |= A.getUTCDate(), w && (x = n(1, 1) + n(u(m), 4) + _, k += "up" + n(x.length, 2) + x), S && (E = n(1, 1) + n(u(y), 4) + b, k += "uc" + n(E.length, 2) + E);
      var B = "";
      return B += "\n\0", B += n(O, 2), B += p.magic, B += n(f, 2), B += n(h, 2), B += n(T.crc32, 4), B += n(T.compressedSize, 4), B += n(T.uncompressedSize, 4), B += n(m.length, 2), B += n(k.length, 2), {
        fileRecord: c.LOCAL_FILE_HEADER + B + m + k,
        dirRecord: c.CENTRAL_FILE_HEADER + n(L, 2) + B + n(y.length, 2) + "\0\0\0\0" + n(j, 4) + n(o, 4) + m + k + y
      };
    }
    var i = e("../utils"),
      s = e("../stream/GenericWorker"),
      a = e("../utf8"),
      u = e("../crc32"),
      c = e("../signature");

    function l(e, t, r, n) {
      s.call(this, "ZipFileWorker"), this.bytesWritten = 0, this.zipComment = t, this.zipPlatform = r, this.encodeFileName = n, this.streamFiles = e, this.accumulate = !1, this.contentBuffer = [], this.dirRecords = [], this.currentSourceOffset = 0, this.entriesCount = 0, this.currentFile = null, this._sources = [];
    }
    i.inherits(l, s), l.prototype.push = function(e) {
      var t = e.meta.percent || 0,
        r = this.entriesCount,
        n = this._sources.length;
      this.accumulate ? this.contentBuffer.push(e) : (this.bytesWritten += e.data.length, s.prototype.push.call(this, {
        data: e.data,
        meta: {
          currentFile: this.currentFile,
          percent: r ? (t + 100 * (r - n - 1)) / r : 100
        }
      }));
    }, l.prototype.openedSource = function(e) {
      this.currentSourceOffset = this.bytesWritten, this.currentFile = e.file.name;
      var t = this.streamFiles && !e.file.dir;
      if (t) {
        var r = o(e, t, !1, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
        this.push({
          data: r.fileRecord,
          meta: {
            percent: 0
          }
        });
      } else this.accumulate = !0;
    }, l.prototype.closedSource = function(e) {
      this.accumulate = !1;
      var t,
        r = this.streamFiles && !e.file.dir,
        i = o(e, r, !0, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
      if (this.dirRecords.push(i.dirRecord), r) this.push({
        data: (t = e, c.DATA_DESCRIPTOR + n(t.crc32, 4) + n(t.compressedSize, 4) + n(t.uncompressedSize, 4)),
        meta: {
          percent: 100
        }
      });
      else
        for (this.push({
            data: i.fileRecord,
            meta: {
              percent: 0
            }
          }); this.contentBuffer.length;) this.push(this.contentBuffer.shift());
      this.currentFile = null;
    }, l.prototype.flush = function() {
      for (var e = this.bytesWritten, t = 0; t < this.dirRecords.length; t++) this.push({
        data: this.dirRecords[t],
        meta: {
          percent: 100
        }
      });
      var r,
        o,
        s,
        a,
        u,
        l,
        f = this.bytesWritten - e,
        h = (r = this.dirRecords.length, o = f, s = e, a = this.zipComment, u = this.encodeFileName, l = i.transformTo("string", u(a)), c.CENTRAL_DIRECTORY_END + "\0\0\0\0" + n(r, 2) + n(r, 2) + n(o, 4) + n(s, 4) + n(l.length, 2) + l);
      this.push({
        data: h,
        meta: {
          percent: 100
        }
      });
    }, l.prototype.prepareNextSource = function() {
      this.previous = this._sources.shift(), this.openedSource(this.previous.streamInfo), this.isPaused ? this.previous.pause() : this.previous.resume();
    }, l.prototype.registerPrevious = function(e) {
      this._sources.push(e);
      var t = this;
      return e.on("data", function(e) {
        t.processChunk(e);
      }), e.on("end", function() {
        t.closedSource(t.previous.streamInfo), t._sources.length ? t.prepareNextSource() : t.end();
      }), e.on("error", function(e) {
        t.error(e);
      }), this;
    }, l.prototype.resume = function() {
      return !!s.prototype.resume.call(this) && (!this.previous && this._sources.length ? (this.prepareNextSource(), !0) : this.previous || this._sources.length || this.generatedError ? void 0 : (this.end(), !0));
    }, l.prototype.error = function(e) {
      var t = this._sources;
      if (!s.prototype.error.call(this, e)) return !1;
      for (var r = 0; r < t.length; r++) try {
        t[r].error(e);
      } catch (n) {}
      return !0;
    }, l.prototype.lock = function() {
      s.prototype.lock.call(this);
      for (var e = this._sources, t = 0; t < e.length; t++) e[t].lock();
    }, t.exports = l;
  }, {
    "../crc32": 4,
    "../signature": 23,
    "../stream/GenericWorker": 28,
    "../utf8": 31,
    "../utils": 32
  }],
  9: [function(e, t, r) {
    var n = e("../compressions"),
      o = e("./ZipFileWorker");
    r.generateWorker = function(e, t, r) {
      var i = new o(t.streamFiles, r, t.platform, t.encodeFileName),
        s = 0;
      try {
        e.forEach(function(e, r) {
          s++;
          var o = function(e, t) {
              var r = e || t,
                o = n[r];
              if (!o) throw new Error(r + " is not a valid compression method !");
              return o;
            }(r.options.compression, t.compression),
            a = r.options.compressionOptions || t.compressionOptions || {},
            u = r.dir,
            c = r.date;
          r._compressWorker(o, a).withStreamInfo("file", {
            name: e,
            dir: u,
            date: c,
            comment: r.comment || "",
            unixPermissions: r.unixPermissions,
            dosPermissions: r.dosPermissions
          }).pipe(i);
        }), i.entriesCount = s;
      } catch (a) {
        i.error(a);
      }
      return i;
    };
  }, {
    "../compressions": 3,
    "./ZipFileWorker": 8
  }],
  10: [function(e, t, r) {
    function n() {
      if (!(this instanceof n)) return new n();
      if (arguments.length) throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
      this.files = Object.create(null), this.comment = null, this.root = "", this.clone = function() {
        var e = new n();
        for (var t in this) "function" != typeof this[t] && (e[t] = this[t]);
        return e;
      };
    }
    (n.prototype = e("./object")).loadAsync = e("./load"), n.support = e("./support"), n.defaults = e("./defaults"), n.version = "3.10.1", n.loadAsync = function(e, t) {
      return new n().loadAsync(e, t);
    }, n.external = e("./external"), t.exports = n;
  }, {
    "./defaults": 5,
    "./external": 6,
    "./load": 11,
    "./object": 15,
    "./support": 30
  }],
  11: [function(e, t, r) {
    var n = e("./utils"),
      o = e("./external"),
      i = e("./utf8"),
      s = e("./zipEntries"),
      a = e("./stream/Crc32Probe"),
      u = e("./nodejsUtils");

    function c(e) {
      return new o.Promise(function(t, r) {
        var n = e.decompressed.getContentWorker().pipe(new a());
        n.on("error", function(e) {
          r(e);
        }).on("end", function() {
          n.streamInfo.crc32 !== e.decompressed.crc32 ? r(new Error("Corrupted zip : CRC32 mismatch")) : t();
        }).resume();
      });
    }
    t.exports = function(e, t) {
      var r = this;
      return t = n.extend(t || {}, {
        base64: !1,
        checkCRC32: !1,
        optimizedBinaryString: !1,
        createFolders: !1,
        decodeFileName: i.utf8decode
      }), u.isNode && u.isStream(e) ? o.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")) : n.prepareContent("the loaded zip file", e, !0, t.optimizedBinaryString, t.base64).then(function(e) {
        var r = new s(t);
        return r.load(e), r;
      }).then(function(e) {
        var r = [o.Promise.resolve(e)],
          n = e.files;
        if (t.checkCRC32)
          for (var i = 0; i < n.length; i++) r.push(c(n[i]));
        return o.Promise.all(r);
      }).then(function(e) {
        for (var o = e.shift(), i = o.files, s = 0; s < i.length; s++) {
          var a = i[s],
            u = a.fileNameStr,
            c = n.resolve(a.fileNameStr);
          r.file(c, a.decompressed, {
            binary: !0,
            optimizedBinaryString: !0,
            date: a.date,
            dir: a.dir,
            comment: a.fileCommentStr.length ? a.fileCommentStr : null,
            unixPermissions: a.unixPermissions,
            dosPermissions: a.dosPermissions,
            createFolders: t.createFolders
          }), a.dir || (r.file(c).unsafeOriginalName = u);
        }
        return o.zipComment.length && (r.comment = o.zipComment), r;
      });
    };
  }, {
    "./external": 6,
    "./nodejsUtils": 14,
    "./stream/Crc32Probe": 25,
    "./utf8": 31,
    "./utils": 32,
    "./zipEntries": 33
  }],
  12: [function(e, t, r) {
    var n = e("../utils"),
      o = e("../stream/GenericWorker");

    function i(e, t) {
      o.call(this, "Nodejs stream input adapter for " + e), this._upstreamEnded = !1, this._bindStream(t);
    }
    n.inherits(i, o), i.prototype._bindStream = function(e) {
      var t = this;
      (this._stream = e).pause(), e.on("data", function(e) {
        t.push({
          data: e,
          meta: {
            percent: 0
          }
        });
      }).on("error", function(e) {
        t.isPaused ? this.generatedError = e : t.error(e);
      }).on("end", function() {
        t.isPaused ? t._upstreamEnded = !0 : t.end();
      });
    }, i.prototype.pause = function() {
      return !!o.prototype.pause.call(this) && (this._stream.pause(), !0);
    }, i.prototype.resume = function() {
      return !!o.prototype.resume.call(this) && (this._upstreamEnded ? this.end() : this._stream.resume(), !0);
    }, t.exports = i;
  }, {
    "../stream/GenericWorker": 28,
    "../utils": 32
  }],
  13: [function(e, t, r) {
    var n = e("readable-stream").Readable;

    function o(e, t, r) {
      n.call(this, t), this._helper = e;
      var o = this;
      e.on("data", function(e, t) {
        o.push(e) || o._helper.pause(), r && r(t);
      }).on("error", function(e) {
        o.emit("error", e);
      }).on("end", function() {
        o.push(null);
      });
    }
    e("../utils").inherits(o, n), o.prototype._read = function() {
      this._helper.resume();
    }, t.exports = o;
  }, {
    "../utils": 32,
    "readable-stream": 16
  }],
  14: [function(e, t, r) {
    t.exports = {
      isNode: "undefined" != typeof Buffer,
      newBufferFrom: function newBufferFrom(e, t) {
        if (Buffer.from && Buffer.from !== Uint8Array.from) return Buffer.from(e, t);
        if ("number" == typeof e) throw new Error('The "data" argument must not be a number');
        return new Buffer(e, t);
      },
      allocBuffer: function allocBuffer(e) {
        if (Buffer.alloc) return Buffer.alloc(e);
        var t = new Buffer(e);
        return t.fill(0), t;
      },
      isBuffer: function isBuffer(e) {
        return Buffer.isBuffer(e);
      },
      isStream: function isStream(e) {
        return e && "function" == typeof e.on && "function" == typeof e.pause && "function" == typeof e.resume;
      }
    };
  }, {}],
  15: [function(e, t, r) {
    function n(e, t, r) {
      var n,
        o = i.getTypeOf(t),
        a = i.extend(r || {}, u);
      a.date = a.date || new Date(), null !== a.compression && (a.compression = a.compression.toUpperCase()), "string" == typeof a.unixPermissions && (a.unixPermissions = parseInt(a.unixPermissions, 8)), a.unixPermissions && 16384 & a.unixPermissions && (a.dir = !0), a.dosPermissions && 16 & a.dosPermissions && (a.dir = !0), a.dir && (e = g(e)), a.createFolders && (n = p(e)) && m.call(this, n, !0);
      var f = "string" === o && !1 === a.binary && !1 === a.base64;
      r && void 0 !== r.binary || (a.binary = !f), (t instanceof c && 0 === t.uncompressedSize || a.dir || !t || 0 === t.length) && (a.base64 = !1, a.binary = !0, t = "", a.compression = "STORE", o = "string");
      var _ = null;
      _ = t instanceof c || t instanceof s ? t : h.isNode && h.isStream(t) ? new d(e, t) : i.prepareContent(e, t, a.binary, a.optimizedBinaryString, a.base64);
      var v = new l(e, _, a);
      this.files[e] = v;
    }
    var o = e("./utf8"),
      i = e("./utils"),
      s = e("./stream/GenericWorker"),
      a = e("./stream/StreamHelper"),
      u = e("./defaults"),
      c = e("./compressedObject"),
      l = e("./zipObject"),
      f = e("./generate"),
      h = e("./nodejsUtils"),
      d = e("./nodejs/NodejsStreamInputAdapter"),
      p = function p(e) {
        "/" === e.slice(-1) && (e = e.substring(0, e.length - 1));
        var t = e.lastIndexOf("/");
        return 0 < t ? e.substring(0, t) : "";
      },
      g = function g(e) {
        return "/" !== e.slice(-1) && (e += "/"), e;
      },
      m = function m(e, t) {
        return t = void 0 !== t ? t : u.createFolders, e = g(e), this.files[e] || n.call(this, e, null, {
          dir: !0,
          createFolders: t
        }), this.files[e];
      };

    function _(e) {
      return "[object RegExp]" === Object.prototype.toString.call(e);
    }
    var v = {
      load: function load() {
        throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
      },
      forEach: function forEach(e) {
        var t, r, n;
        for (t in this.files) n = this.files[t], (r = t.slice(this.root.length, t.length)) && t.slice(0, this.root.length) === this.root && e(r, n);
      },
      filter: function filter(e) {
        var t = [];
        return this.forEach(function(r, n) {
          e(r, n) && t.push(n);
        }), t;
      },
      file: function file(e, t, r) {
        if (1 !== arguments.length) return e = this.root + e, n.call(this, e, t, r), this;
        if (_(e)) {
          var o = e;
          return this.filter(function(e, t) {
            return !t.dir && o.test(e);
          });
        }
        var i = this.files[this.root + e];
        return i && !i.dir ? i : null;
      },
      folder: function folder(e) {
        if (!e) return this;
        if (_(e)) return this.filter(function(t, r) {
          return r.dir && e.test(t);
        });
        var t = this.root + e,
          r = m.call(this, t),
          n = this.clone();
        return n.root = r.name, n;
      },
      remove: function remove(e) {
        e = this.root + e;
        var t = this.files[e];
        if (t || ("/" !== e.slice(-1) && (e += "/"), t = this.files[e]), t && !t.dir) delete this.files[e];
        else
          for (var r = this.filter(function(t, r) {
              return r.name.slice(0, e.length) === e;
            }), n = 0; n < r.length; n++) delete this.files[r[n].name];
        return this;
      },
      generate: function generate() {
        throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
      },
      generateInternalStream: function generateInternalStream(e) {
        var t,
          r = {};
        try {
          if ((r = i.extend(e || {}, {
              streamFiles: !1,
              compression: "STORE",
              compressionOptions: null,
              type: "",
              platform: "DOS",
              comment: null,
              mimeType: "application/zip",
              encodeFileName: o.utf8encode
            })).type = r.type.toLowerCase(), r.compression = r.compression.toUpperCase(), "binarystring" === r.type && (r.type = "string"), !r.type) throw new Error("No output type specified.");
          i.checkSupport(r.type), "darwin" !== r.platform && "freebsd" !== r.platform && "linux" !== r.platform && "sunos" !== r.platform || (r.platform = "UNIX"), "win32" === r.platform && (r.platform = "DOS");
          var n = r.comment || this.comment || "";
          t = f.generateWorker(this, r, n);
        } catch (u) {
          (t = new s("error")).error(u);
        }
        return new a(t, r.type || "string", r.mimeType);
      },
      generateAsync: function generateAsync(e, t) {
        return this.generateInternalStream(e).accumulate(t);
      },
      generateNodeStream: function generateNodeStream(e, t) {
        return (e = e || {}).type || (e.type = "nodebuffer"), this.generateInternalStream(e).toNodejsStream(t);
      }
    };
    t.exports = v;
  }, {
    "./compressedObject": 2,
    "./defaults": 5,
    "./generate": 9,
    "./nodejs/NodejsStreamInputAdapter": 12,
    "./nodejsUtils": 14,
    "./stream/GenericWorker": 28,
    "./stream/StreamHelper": 29,
    "./utf8": 31,
    "./utils": 32,
    "./zipObject": 35
  }],
  16: [function(e, t, r) {
    t.exports = e("stream");
  }, {
    stream: void 0
  }],
  17: [function(e, t, r) {
    var n = e("./DataReader");

    function o(e) {
      n.call(this, e);
      for (var t = 0; t < this.data.length; t++) e[t] = 255 & e[t];
    }
    e("../utils").inherits(o, n), o.prototype.byteAt = function(e) {
      return this.data[this.zero + e];
    }, o.prototype.lastIndexOfSignature = function(e) {
      for (var t = e.charCodeAt(0), r = e.charCodeAt(1), n = e.charCodeAt(2), o = e.charCodeAt(3), i = this.length - 4; 0 <= i; --i)
        if (this.data[i] === t && this.data[i + 1] === r && this.data[i + 2] === n && this.data[i + 3] === o) return i - this.zero;
      return -1;
    }, o.prototype.readAndCheckSignature = function(e) {
      var t = e.charCodeAt(0),
        r = e.charCodeAt(1),
        n = e.charCodeAt(2),
        o = e.charCodeAt(3),
        i = this.readData(4);
      return t === i[0] && r === i[1] && n === i[2] && o === i[3];
    }, o.prototype.readData = function(e) {
      if (this.checkOffset(e), 0 === e) return [];
      var t = this.data.slice(this.zero + this.index, this.zero + this.index + e);
      return this.index += e, t;
    }, t.exports = o;
  }, {
    "../utils": 32,
    "./DataReader": 18
  }],
  18: [function(e, t, r) {
    var n = e("../utils");

    function o(e) {
      this.data = e, this.length = e.length, this.index = 0, this.zero = 0;
    }
    o.prototype = {
      checkOffset: function checkOffset(e) {
        this.checkIndex(this.index + e);
      },
      checkIndex: function checkIndex(e) {
        if (this.length < this.zero + e || e < 0) throw new Error("End of data reached (data length = " + this.length + ", asked index = " + e + "). Corrupted zip ?");
      },
      setIndex: function setIndex(e) {
        this.checkIndex(e), this.index = e;
      },
      skip: function skip(e) {
        this.setIndex(this.index + e);
      },
      byteAt: function byteAt() {},
      readInt: function readInt(e) {
        var t,
          r = 0;
        for (this.checkOffset(e), t = this.index + e - 1; t >= this.index; t--) r = (r << 8) + this.byteAt(t);
        return this.index += e, r;
      },
      readString: function readString(e) {
        return n.transformTo("string", this.readData(e));
      },
      readData: function readData() {},
      lastIndexOfSignature: function lastIndexOfSignature() {},
      readAndCheckSignature: function readAndCheckSignature() {},
      readDate: function readDate() {
        var e = this.readInt(4);
        return new Date(Date.UTC(1980 + (e >> 25 & 127), (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (31 & e) << 1));
      }
    }, t.exports = o;
  }, {
    "../utils": 32
  }],
  19: [function(e, t, r) {
    var n = e("./Uint8ArrayReader");

    function o(e) {
      n.call(this, e);
    }
    e("../utils").inherits(o, n), o.prototype.readData = function(e) {
      this.checkOffset(e);
      var t = this.data.slice(this.zero + this.index, this.zero + this.index + e);
      return this.index += e, t;
    }, t.exports = o;
  }, {
    "../utils": 32,
    "./Uint8ArrayReader": 21
  }],
  20: [function(e, t, r) {
    var n = e("./DataReader");

    function o(e) {
      n.call(this, e);
    }
    e("../utils").inherits(o, n), o.prototype.byteAt = function(e) {
      return this.data.charCodeAt(this.zero + e);
    }, o.prototype.lastIndexOfSignature = function(e) {
      return this.data.lastIndexOf(e) - this.zero;
    }, o.prototype.readAndCheckSignature = function(e) {
      return e === this.readData(4);
    }, o.prototype.readData = function(e) {
      this.checkOffset(e);
      var t = this.data.slice(this.zero + this.index, this.zero + this.index + e);
      return this.index += e, t;
    }, t.exports = o;
  }, {
    "../utils": 32,
    "./DataReader": 18
  }],
  21: [function(e, t, r) {
    var n = e("./ArrayReader");

    function o(e) {
      n.call(this, e);
    }
    e("../utils").inherits(o, n), o.prototype.readData = function(e) {
      if (this.checkOffset(e), 0 === e) return new Uint8Array(0);
      var t = this.data.subarray(this.zero + this.index, this.zero + this.index + e);
      return this.index += e, t;
    }, t.exports = o;
  }, {
    "../utils": 32,
    "./ArrayReader": 17
  }],
  22: [function(e, t, r) {
    var n = e("../utils"),
      o = e("../support"),
      i = e("./ArrayReader"),
      s = e("./StringReader"),
      a = e("./NodeBufferReader"),
      u = e("./Uint8ArrayReader");
    t.exports = function(e) {
      var t = n.getTypeOf(e);
      return n.checkSupport(t), "string" !== t || o.uint8array ? "nodebuffer" === t ? new a(e) : o.uint8array ? new u(n.transformTo("uint8array", e)) : new i(n.transformTo("array", e)) : new s(e);
    };
  }, {
    "../support": 30,
    "../utils": 32,
    "./ArrayReader": 17,
    "./NodeBufferReader": 19,
    "./StringReader": 20,
    "./Uint8ArrayReader": 21
  }],
  23: [function(e, t, r) {
    r.LOCAL_FILE_HEADER = "PK", r.CENTRAL_FILE_HEADER = "PK", r.CENTRAL_DIRECTORY_END = "PK", r.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK", r.ZIP64_CENTRAL_DIRECTORY_END = "PK", r.DATA_DESCRIPTOR = "PK\b";
  }, {}],
  24: [function(e, t, r) {
    var n = e("./GenericWorker"),
      o = e("../utils");

    function i(e) {
      n.call(this, "ConvertWorker to " + e), this.destType = e;
    }
    o.inherits(i, n), i.prototype.processChunk = function(e) {
      this.push({
        data: o.transformTo(this.destType, e.data),
        meta: e.meta
      });
    }, t.exports = i;
  }, {
    "../utils": 32,
    "./GenericWorker": 28
  }],
  25: [function(e, t, r) {
    var n = e("./GenericWorker"),
      o = e("../crc32");

    function i() {
      n.call(this, "Crc32Probe"), this.withStreamInfo("crc32", 0);
    }
    e("../utils").inherits(i, n), i.prototype.processChunk = function(e) {
      this.streamInfo.crc32 = o(e.data, this.streamInfo.crc32 || 0), this.push(e);
    }, t.exports = i;
  }, {
    "../crc32": 4,
    "../utils": 32,
    "./GenericWorker": 28
  }],
  26: [function(e, t, r) {
    var n = e("../utils"),
      o = e("./GenericWorker");

    function i(e) {
      o.call(this, "DataLengthProbe for " + e), this.propName = e, this.withStreamInfo(e, 0);
    }
    n.inherits(i, o), i.prototype.processChunk = function(e) {
      if (e) {
        var t = this.streamInfo[this.propName] || 0;
        this.streamInfo[this.propName] = t + e.data.length;
      }
      o.prototype.processChunk.call(this, e);
    }, t.exports = i;
  }, {
    "../utils": 32,
    "./GenericWorker": 28
  }],
  27: [function(e, t, r) {
    var n = e("../utils"),
      o = e("./GenericWorker");

    function i(e) {
      o.call(this, "DataWorker");
      var t = this;
      this.dataIsReady = !1, this.index = 0, this.max = 0, this.data = null, this.type = "", this._tickScheduled = !1, e.then(function(e) {
        t.dataIsReady = !0, t.data = e, t.max = e && e.length || 0, t.type = n.getTypeOf(e), t.isPaused || t._tickAndRepeat();
      }, function(e) {
        t.error(e);
      });
    }
    n.inherits(i, o), i.prototype.cleanUp = function() {
      o.prototype.cleanUp.call(this), this.data = null;
    }, i.prototype.resume = function() {
      return !!o.prototype.resume.call(this) && (!this._tickScheduled && this.dataIsReady && (this._tickScheduled = !0, n.delay(this._tickAndRepeat, [], this)), !0);
    }, i.prototype._tickAndRepeat = function() {
      this._tickScheduled = !1, this.isPaused || this.isFinished || (this._tick(), this.isFinished || (n.delay(this._tickAndRepeat, [], this), this._tickScheduled = !0));
    }, i.prototype._tick = function() {
      if (this.isPaused || this.isFinished) return !1;
      var e = null,
        t = Math.min(this.max, this.index + 16384);
      if (this.index >= this.max) return this.end();
      switch (this.type) {
        case "string":
          e = this.data.substring(this.index, t);
          break;
        case "uint8array":
          e = this.data.subarray(this.index, t);
          break;
        case "array":
        case "nodebuffer":
          e = this.data.slice(this.index, t);
      }
      return this.index = t, this.push({
        data: e,
        meta: {
          percent: this.max ? this.index / this.max * 100 : 0
        }
      });
    }, t.exports = i;
  }, {
    "../utils": 32,
    "./GenericWorker": 28
  }],
  28: [function(e, t, r) {
    function n(e) {
      this.name = e || "default", this.streamInfo = {}, this.generatedError = null, this.extraStreamInfo = {}, this.isPaused = !0, this.isFinished = !1, this.isLocked = !1, this._listeners = {
        data: [],
        end: [],
        error: []
      }, this.previous = null;
    }
    n.prototype = {
      push: function push(e) {
        this.emit("data", e);
      },
      end: function end() {
        if (this.isFinished) return !1;
        this.flush();
        try {
          this.emit("end"), this.cleanUp(), this.isFinished = !0;
        } catch (e) {
          this.emit("error", e);
        }
        return !0;
      },
      error: function error(e) {
        return !this.isFinished && (this.isPaused ? this.generatedError = e : (this.isFinished = !0, this.emit("error", e), this.previous && this.previous.error(e), this.cleanUp()), !0);
      },
      on: function on(e, t) {
        return this._listeners[e].push(t), this;
      },
      cleanUp: function cleanUp() {
        this.streamInfo = this.generatedError = this.extraStreamInfo = null, this._listeners = [];
      },
      emit: function emit(e, t) {
        if (this._listeners[e])
          for (var r = 0; r < this._listeners[e].length; r++) this._listeners[e][r].call(this, t);
      },
      pipe: function pipe(e) {
        return e.registerPrevious(this);
      },
      registerPrevious: function registerPrevious(e) {
        if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
        this.streamInfo = e.streamInfo, this.mergeStreamInfo(), this.previous = e;
        var t = this;
        return e.on("data", function(e) {
          t.processChunk(e);
        }), e.on("end", function() {
          t.end();
        }), e.on("error", function(e) {
          t.error(e);
        }), this;
      },
      pause: function pause() {
        return !this.isPaused && !this.isFinished && (this.isPaused = !0, this.previous && this.previous.pause(), !0);
      },
      resume: function resume() {
        if (!this.isPaused || this.isFinished) return !1;
        var e = this.isPaused = !1;
        return this.generatedError && (this.error(this.generatedError), e = !0), this.previous && this.previous.resume(), !e;
      },
      flush: function flush() {},
      processChunk: function processChunk(e) {
        this.push(e);
      },
      withStreamInfo: function withStreamInfo(e, t) {
        return this.extraStreamInfo[e] = t, this.mergeStreamInfo(), this;
      },
      mergeStreamInfo: function mergeStreamInfo() {
        for (var e in this.extraStreamInfo) Object.prototype.hasOwnProperty.call(this.extraStreamInfo, e) && (this.streamInfo[e] = this.extraStreamInfo[e]);
      },
      lock: function lock() {
        if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
        this.isLocked = !0, this.previous && this.previous.lock();
      },
      toString: function toString() {
        var e = "Worker " + this.name;
        return this.previous ? this.previous + " -> " + e : e;
      }
    }, t.exports = n;
  }, {}],
  29: [function(e, t, r) {
    var n = e("../utils"),
      o = e("./ConvertWorker"),
      i = e("./GenericWorker"),
      s = e("../base64"),
      a = e("../support"),
      u = e("../external"),
      c = null;
    if (a.nodestream) try {
      c = e("../nodejs/NodejsStreamOutputAdapter");
    } catch (h) {}

    function l(e, t) {
      return new u.Promise(function(r, o) {
        var i = [],
          a = e._internalType,
          u = e._outputType,
          c = e._mimeType;
        e.on("data", function(e, r) {
          i.push(e), t && t(r);
        }).on("error", function(e) {
          i = [], o(e);
        }).on("end", function() {
          try {
            var e = function(e, t, r) {
              switch (e) {
                case "blob":
                  return n.newBlob(n.transformTo("arraybuffer", t), r);
                case "base64":
                  return s.encode(t);
                default:
                  return n.transformTo(e, t);
              }
            }(u, function(e, t) {
              var r,
                n = 0,
                o = null,
                i = 0;
              for (r = 0; r < t.length; r++) i += t[r].length;
              switch (e) {
                case "string":
                  return t.join("");
                case "array":
                  return Array.prototype.concat.apply([], t);
                case "uint8array":
                  for (o = new Uint8Array(i), r = 0; r < t.length; r++) o.set(t[r], n), n += t[r].length;
                  return o;
                case "nodebuffer":
                  return Buffer.concat(t);
                default:
                  throw new Error("concat : unsupported type '" + e + "'");
              }
            }(a, i), c);
            r(e);
          } catch (t) {
            o(t);
          }
          i = [];
        }).resume();
      });
    }

    function f(e, t, r) {
      var s = t;
      switch (t) {
        case "blob":
        case "arraybuffer":
          s = "uint8array";
          break;
        case "base64":
          s = "string";
      }
      try {
        this._internalType = s, this._outputType = t, this._mimeType = r, n.checkSupport(s), this._worker = e.pipe(new o(s)), e.lock();
      } catch (a) {
        this._worker = new i("error"), this._worker.error(a);
      }
    }
    f.prototype = {
      accumulate: function accumulate(e) {
        return l(this, e);
      },
      on: function on(e, t) {
        var r = this;
        return "data" === e ? this._worker.on(e, function(e) {
          t.call(r, e.data, e.meta);
        }) : this._worker.on(e, function() {
          n.delay(t, arguments, r);
        }), this;
      },
      resume: function resume() {
        return n.delay(this._worker.resume, [], this._worker), this;
      },
      pause: function pause() {
        return this._worker.pause(), this;
      },
      toNodejsStream: function toNodejsStream(e) {
        if (n.checkSupport("nodestream"), "nodebuffer" !== this._outputType) throw new Error(this._outputType + " is not supported by this method");
        return new c(this, {
          objectMode: "nodebuffer" !== this._outputType
        }, e);
      }
    }, t.exports = f;
  }, {
    "../base64": 1,
    "../external": 6,
    "../nodejs/NodejsStreamOutputAdapter": 13,
    "../support": 30,
    "../utils": 32,
    "./ConvertWorker": 24,
    "./GenericWorker": 28
  }],
  30: [function(e, t, r) {
    if (r.base64 = !0, r.array = !0, r.string = !0, r.arraybuffer = "undefined" != typeof ArrayBuffer && "undefined" != typeof Uint8Array, r.nodebuffer = "undefined" != typeof Buffer, r.uint8array = "undefined" != typeof Uint8Array, "undefined" == typeof ArrayBuffer) r.blob = !1;
    else {
      var n = new ArrayBuffer(0);
      try {
        r.blob = 0 === new Blob([n], {
          type: "application/zip"
        }).size;
      } catch (i) {
        try {
          var o = new(self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
          o.append(n), r.blob = 0 === o.getBlob("application/zip").size;
        } catch (s) {
          r.blob = !1;
        }
      }
    }
    try {
      r.nodestream = !!e("readable-stream").Readable;
    } catch (i) {
      r.nodestream = !1;
    }
  }, {
    "readable-stream": 16
  }],
  31: [function(e, t, r) {
    for (var n = e("./utils"), o = e("./support"), i = e("./nodejsUtils"), s = e("./stream/GenericWorker"), a = new Array(256), u = 0; u < 256; u++) a[u] = 252 <= u ? 6 : 248 <= u ? 5 : 240 <= u ? 4 : 224 <= u ? 3 : 192 <= u ? 2 : 1;

    function c() {
      s.call(this, "utf-8 decode"), this.leftOver = null;
    }

    function l() {
      s.call(this, "utf-8 encode");
    }
    a[254] = a[254] = 1, r.utf8encode = function(e) {
      return o.nodebuffer ? i.newBufferFrom(e, "utf-8") : function(e) {
        var t,
          r,
          n,
          i,
          s,
          a = e.length,
          u = 0;
        for (i = 0; i < a; i++) 55296 == (64512 & (r = e.charCodeAt(i))) && i + 1 < a && 56320 == (64512 & (n = e.charCodeAt(i + 1))) && (r = 65536 + (r - 55296 << 10) + (n - 56320), i++), u += r < 128 ? 1 : r < 2048 ? 2 : r < 65536 ? 3 : 4;
        for (t = o.uint8array ? new Uint8Array(u) : new Array(u), i = s = 0; s < u; i++) 55296 == (64512 & (r = e.charCodeAt(i))) && i + 1 < a && 56320 == (64512 & (n = e.charCodeAt(i + 1))) && (r = 65536 + (r - 55296 << 10) + (n - 56320), i++), r < 128 ? t[s++] = r : (r < 2048 ? t[s++] = 192 | r >>> 6 : (r < 65536 ? t[s++] = 224 | r >>> 12 : (t[s++] = 240 | r >>> 18, t[s++] = 128 | r >>> 12 & 63), t[s++] = 128 | r >>> 6 & 63), t[s++] = 128 | 63 & r);
        return t;
      }(e);
    }, r.utf8decode = function(e) {
      return o.nodebuffer ? n.transformTo("nodebuffer", e).toString("utf-8") : function(e) {
        var t,
          r,
          o,
          i,
          s = e.length,
          u = new Array(2 * s);
        for (t = r = 0; t < s;)
          if ((o = e[t++]) < 128) u[r++] = o;
          else if (4 < (i = a[o])) u[r++] = 65533, t += i - 1;
        else {
          for (o &= 2 === i ? 31 : 3 === i ? 15 : 7; 1 < i && t < s;) o = o << 6 | 63 & e[t++], i--;
          1 < i ? u[r++] = 65533 : o < 65536 ? u[r++] = o : (o -= 65536, u[r++] = 55296 | o >> 10 & 1023, u[r++] = 56320 | 1023 & o);
        }
        return u.length !== r && (u.subarray ? u = u.subarray(0, r) : u.length = r), n.applyFromCharCode(u);
      }(e = n.transformTo(o.uint8array ? "uint8array" : "array", e));
    }, n.inherits(c, s), c.prototype.processChunk = function(e) {
      var t = n.transformTo(o.uint8array ? "uint8array" : "array", e.data);
      if (this.leftOver && this.leftOver.length) {
        if (o.uint8array) {
          var i = t;
          (t = new Uint8Array(i.length + this.leftOver.length)).set(this.leftOver, 0), t.set(i, this.leftOver.length);
        } else t = this.leftOver.concat(t);
        this.leftOver = null;
      }
      var s = function(e, t) {
          var r;
          for ((t = t || e.length) > e.length && (t = e.length), r = t - 1; 0 <= r && 128 == (192 & e[r]);) r--;
          return r < 0 || 0 === r ? t : r + a[e[r]] > t ? r : t;
        }(t),
        u = t;
      s !== t.length && (o.uint8array ? (u = t.subarray(0, s), this.leftOver = t.subarray(s, t.length)) : (u = t.slice(0, s), this.leftOver = t.slice(s, t.length))), this.push({
        data: r.utf8decode(u),
        meta: e.meta
      });
    }, c.prototype.flush = function() {
      this.leftOver && this.leftOver.length && (this.push({
        data: r.utf8decode(this.leftOver),
        meta: {}
      }), this.leftOver = null);
    }, r.Utf8DecodeWorker = c, n.inherits(l, s), l.prototype.processChunk = function(e) {
      this.push({
        data: r.utf8encode(e.data),
        meta: e.meta
      });
    }, r.Utf8EncodeWorker = l;
  }, {
    "./nodejsUtils": 14,
    "./stream/GenericWorker": 28,
    "./support": 30,
    "./utils": 32
  }],
  32: [function(e, t, r) {
    var n = e("./support"),
      o = e("./base64"),
      i = e("./nodejsUtils"),
      s = e("./external");

    function a(e) {
      return e;
    }

    function u(e, t) {
      for (var r = 0; r < e.length; ++r) t[r] = 255 & e.charCodeAt(r);
      return t;
    }
    e("setimmediate"), r.newBlob = function(e, t) {
      r.checkSupport("blob");
      try {
        return new Blob([e], {
          type: t
        });
      } catch (o) {
        try {
          var n = new(self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
          return n.append(e), n.getBlob(t);
        } catch (i) {
          throw new Error("Bug : can't construct the Blob.");
        }
      }
    };
    var c = {
      stringifyByChunk: function stringifyByChunk(e, t, r) {
        var n = [],
          o = 0,
          i = e.length;
        if (i <= r) return String.fromCharCode.apply(null, e);
        for (; o < i;) "array" === t || "nodebuffer" === t ? n.push(String.fromCharCode.apply(null, e.slice(o, Math.min(o + r, i)))) : n.push(String.fromCharCode.apply(null, e.subarray(o, Math.min(o + r, i)))), o += r;
        return n.join("");
      },
      stringifyByChar: function stringifyByChar(e) {
        for (var t = "", r = 0; r < e.length; r++) t += String.fromCharCode(e[r]);
        return t;
      },
      applyCanBeUsed: {
        uint8array: function() {
          try {
            return n.uint8array && 1 === String.fromCharCode.apply(null, new Uint8Array(1)).length;
          } catch (e) {
            return !1;
          }
        }(),
        nodebuffer: function() {
          try {
            return n.nodebuffer && 1 === String.fromCharCode.apply(null, i.allocBuffer(1)).length;
          } catch (e) {
            return !1;
          }
        }()
      }
    };

    function l(e) {
      var t = 65536,
        n = r.getTypeOf(e),
        o = !0;
      if ("uint8array" === n ? o = c.applyCanBeUsed.uint8array : "nodebuffer" === n && (o = c.applyCanBeUsed.nodebuffer), o)
        for (; 1 < t;) try {
          return c.stringifyByChunk(e, n, t);
        } catch (i) {
          t = Math.floor(t / 2);
        }
      return c.stringifyByChar(e);
    }

    function f(e, t) {
      for (var r = 0; r < e.length; r++) t[r] = e[r];
      return t;
    }
    r.applyFromCharCode = l;
    var h = {};
    h.string = {
      string: a,
      array: function array(e) {
        return u(e, new Array(e.length));
      },
      arraybuffer: function arraybuffer(e) {
        return h.string.uint8array(e).buffer;
      },
      uint8array: function uint8array(e) {
        return u(e, new Uint8Array(e.length));
      },
      nodebuffer: function nodebuffer(e) {
        return u(e, i.allocBuffer(e.length));
      }
    }, h.array = {
      string: l,
      array: a,
      arraybuffer: function arraybuffer(e) {
        return new Uint8Array(e).buffer;
      },
      uint8array: function uint8array(e) {
        return new Uint8Array(e);
      },
      nodebuffer: function nodebuffer(e) {
        return i.newBufferFrom(e);
      }
    }, h.arraybuffer = {
      string: function string(e) {
        return l(new Uint8Array(e));
      },
      array: function array(e) {
        return f(new Uint8Array(e), new Array(e.byteLength));
      },
      arraybuffer: a,
      uint8array: function uint8array(e) {
        return new Uint8Array(e);
      },
      nodebuffer: function nodebuffer(e) {
        return i.newBufferFrom(new Uint8Array(e));
      }
    }, h.uint8array = {
      string: l,
      array: function array(e) {
        return f(e, new Array(e.length));
      },
      arraybuffer: function arraybuffer(e) {
        return e.buffer;
      },
      uint8array: a,
      nodebuffer: function nodebuffer(e) {
        return i.newBufferFrom(e);
      }
    }, h.nodebuffer = {
      string: l,
      array: function array(e) {
        return f(e, new Array(e.length));
      },
      arraybuffer: function arraybuffer(e) {
        return h.nodebuffer.uint8array(e).buffer;
      },
      uint8array: function uint8array(e) {
        return f(e, new Uint8Array(e.length));
      },
      nodebuffer: a
    }, r.transformTo = function(e, t) {
      if (t = t || "", !e) return t;
      r.checkSupport(e);
      var n = r.getTypeOf(t);
      return h[n][e](t);
    }, r.resolve = function(e) {
      for (var t = e.split("/"), r = [], n = 0; n < t.length; n++) {
        var o = t[n];
        "." === o || "" === o && 0 !== n && n !== t.length - 1 || (".." === o ? r.pop() : r.push(o));
      }
      return r.join("/");
    }, r.getTypeOf = function(e) {
      return "string" == typeof e ? "string" : "[object Array]" === Object.prototype.toString.call(e) ? "array" : n.nodebuffer && i.isBuffer(e) ? "nodebuffer" : n.uint8array && e instanceof Uint8Array ? "uint8array" : n.arraybuffer && e instanceof ArrayBuffer ? "arraybuffer" : void 0;
    }, r.checkSupport = function(e) {
      if (!n[e.toLowerCase()]) throw new Error(e + " is not supported by this platform");
    }, r.MAX_VALUE_16BITS = 65535, r.MAX_VALUE_32BITS = -1, r.pretty = function(e) {
      var t,
        r,
        n = "";
      for (r = 0; r < (e || "").length; r++) n += "\\x" + ((t = e.charCodeAt(r)) < 16 ? "0" : "") + t.toString(16).toUpperCase();
      return n;
    }, r.delay = function(e, t, r) {
      setImmediate(function() {
        e.apply(r || null, t || []);
      });
    }, r.inherits = function(e, t) {
      function r() {}
      r.prototype = t.prototype, e.prototype = new r();
    }, r.extend = function() {
      var e,
        t,
        r = {};
      for (e = 0; e < arguments.length; e++)
        for (t in arguments[e]) Object.prototype.hasOwnProperty.call(arguments[e], t) && void 0 === r[t] && (r[t] = arguments[e][t]);
      return r;
    }, r.prepareContent = function(e, t, i, a, c) {
      return s.Promise.resolve(t).then(function(e) {
        return n.blob && (e instanceof Blob || -1 !== ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(e))) && "undefined" != typeof FileReader ? new s.Promise(function(t, r) {
          var n = new FileReader();
          n.onload = function(e) {
            t(e.target.result);
          }, n.onerror = function(e) {
            r(e.target.error);
          }, n.readAsArrayBuffer(e);
        }) : e;
      }).then(function(t) {
        var l,
          f = r.getTypeOf(t);
        return f ? ("arraybuffer" === f ? t = r.transformTo("uint8array", t) : "string" === f && (c ? t = o.decode(t) : i && !0 !== a && (t = u(l = t, n.uint8array ? new Uint8Array(l.length) : new Array(l.length)))), t) : s.Promise.reject(new Error("Can't read the data of '" + e + "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"));
      });
    };
  }, {
    "./base64": 1,
    "./external": 6,
    "./nodejsUtils": 14,
    "./support": 30,
    setimmediate: 54
  }],
  33: [function(e, t, r) {
    var n = e("./reader/readerFor"),
      o = e("./utils"),
      i = e("./signature"),
      s = e("./zipEntry"),
      a = e("./support");

    function u(e) {
      this.files = [], this.loadOptions = e;
    }
    u.prototype = {
      checkSignature: function checkSignature(e) {
        if (!this.reader.readAndCheckSignature(e)) {
          this.reader.index -= 4;
          var t = this.reader.readString(4);
          throw new Error("Corrupted zip or bug: unexpected signature (" + o.pretty(t) + ", expected " + o.pretty(e) + ")");
        }
      },
      isSignature: function isSignature(e, t) {
        var r = this.reader.index;
        this.reader.setIndex(e);
        var n = this.reader.readString(4) === t;
        return this.reader.setIndex(r), n;
      },
      readBlockEndOfCentral: function readBlockEndOfCentral() {
        this.diskNumber = this.reader.readInt(2), this.diskWithCentralDirStart = this.reader.readInt(2), this.centralDirRecordsOnThisDisk = this.reader.readInt(2), this.centralDirRecords = this.reader.readInt(2), this.centralDirSize = this.reader.readInt(4), this.centralDirOffset = this.reader.readInt(4), this.zipCommentLength = this.reader.readInt(2);
        var e = this.reader.readData(this.zipCommentLength),
          t = a.uint8array ? "uint8array" : "array",
          r = o.transformTo(t, e);
        this.zipComment = this.loadOptions.decodeFileName(r);
      },
      readBlockZip64EndOfCentral: function readBlockZip64EndOfCentral() {
        this.zip64EndOfCentralSize = this.reader.readInt(8), this.reader.skip(4), this.diskNumber = this.reader.readInt(4), this.diskWithCentralDirStart = this.reader.readInt(4), this.centralDirRecordsOnThisDisk = this.reader.readInt(8), this.centralDirRecords = this.reader.readInt(8), this.centralDirSize = this.reader.readInt(8), this.centralDirOffset = this.reader.readInt(8), this.zip64ExtensibleData = {};
        for (var e, t, r, n = this.zip64EndOfCentralSize - 44; 0 < n;) e = this.reader.readInt(2), t = this.reader.readInt(4), r = this.reader.readData(t), this.zip64ExtensibleData[e] = {
          id: e,
          length: t,
          value: r
        };
      },
      readBlockZip64EndOfCentralLocator: function readBlockZip64EndOfCentralLocator() {
        if (this.diskWithZip64CentralDirStart = this.reader.readInt(4), this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8), this.disksCount = this.reader.readInt(4), 1 < this.disksCount) throw new Error("Multi-volumes zip are not supported");
      },
      readLocalFiles: function readLocalFiles() {
        var e, t;
        for (e = 0; e < this.files.length; e++) t = this.files[e], this.reader.setIndex(t.localHeaderOffset), this.checkSignature(i.LOCAL_FILE_HEADER), t.readLocalPart(this.reader), t.handleUTF8(), t.processAttributes();
      },
      readCentralDir: function readCentralDir() {
        var e;
        for (this.reader.setIndex(this.centralDirOffset); this.reader.readAndCheckSignature(i.CENTRAL_FILE_HEADER);)(e = new s({
          zip64: this.zip64
        }, this.loadOptions)).readCentralPart(this.reader), this.files.push(e);
        if (this.centralDirRecords !== this.files.length && 0 !== this.centralDirRecords && 0 === this.files.length) throw new Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length);
      },
      readEndOfCentral: function readEndOfCentral() {
        var e = this.reader.lastIndexOfSignature(i.CENTRAL_DIRECTORY_END);
        if (e < 0) throw this.isSignature(0, i.LOCAL_FILE_HEADER) ? new Error("Corrupted zip: can't find end of central directory") : new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");
        this.reader.setIndex(e);
        var t = e;
        if (this.checkSignature(i.CENTRAL_DIRECTORY_END), this.readBlockEndOfCentral(), this.diskNumber === o.MAX_VALUE_16BITS || this.diskWithCentralDirStart === o.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === o.MAX_VALUE_16BITS || this.centralDirRecords === o.MAX_VALUE_16BITS || this.centralDirSize === o.MAX_VALUE_32BITS || this.centralDirOffset === o.MAX_VALUE_32BITS) {
          if (this.zip64 = !0, (e = this.reader.lastIndexOfSignature(i.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
          if (this.reader.setIndex(e), this.checkSignature(i.ZIP64_CENTRAL_DIRECTORY_LOCATOR), this.readBlockZip64EndOfCentralLocator(), !this.isSignature(this.relativeOffsetEndOfZip64CentralDir, i.ZIP64_CENTRAL_DIRECTORY_END) && (this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(i.ZIP64_CENTRAL_DIRECTORY_END), this.relativeOffsetEndOfZip64CentralDir < 0)) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");
          this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir), this.checkSignature(i.ZIP64_CENTRAL_DIRECTORY_END), this.readBlockZip64EndOfCentral();
        }
        var r = this.centralDirOffset + this.centralDirSize;
        this.zip64 && (r += 20, r += 12 + this.zip64EndOfCentralSize);
        var n = t - r;
        if (0 < n) this.isSignature(t, i.CENTRAL_FILE_HEADER) || (this.reader.zero = n);
        else if (n < 0) throw new Error("Corrupted zip: missing " + Math.abs(n) + " bytes.");
      },
      prepareReader: function prepareReader(e) {
        this.reader = n(e);
      },
      load: function load(e) {
        this.prepareReader(e), this.readEndOfCentral(), this.readCentralDir(), this.readLocalFiles();
      }
    }, t.exports = u;
  }, {
    "./reader/readerFor": 22,
    "./signature": 23,
    "./support": 30,
    "./utils": 32,
    "./zipEntry": 34
  }],
  34: [function(e, t, r) {
    var n = e("./reader/readerFor"),
      o = e("./utils"),
      i = e("./compressedObject"),
      s = e("./crc32"),
      a = e("./utf8"),
      u = e("./compressions"),
      c = e("./support");

    function l(e, t) {
      this.options = e, this.loadOptions = t;
    }
    l.prototype = {
      isEncrypted: function isEncrypted() {
        return 1 == (1 & this.bitFlag);
      },
      useUTF8: function useUTF8() {
        return 2048 == (2048 & this.bitFlag);
      },
      readLocalPart: function readLocalPart(e) {
        var t, r;
        if (e.skip(22), this.fileNameLength = e.readInt(2), r = e.readInt(2), this.fileName = e.readData(this.fileNameLength), e.skip(r), -1 === this.compressedSize || -1 === this.uncompressedSize) throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");
        if (null === (t = function(e) {
            for (var t in u)
              if (Object.prototype.hasOwnProperty.call(u, t) && u[t].magic === e) return u[t];
            return null;
          }(this.compressionMethod))) throw new Error("Corrupted zip : compression " + o.pretty(this.compressionMethod) + " unknown (inner file : " + o.transformTo("string", this.fileName) + ")");
        this.decompressed = new i(this.compressedSize, this.uncompressedSize, this.crc32, t, e.readData(this.compressedSize));
      },
      readCentralPart: function readCentralPart(e) {
        this.versionMadeBy = e.readInt(2), e.skip(2), this.bitFlag = e.readInt(2), this.compressionMethod = e.readString(2), this.date = e.readDate(), this.crc32 = e.readInt(4), this.compressedSize = e.readInt(4), this.uncompressedSize = e.readInt(4);
        var t = e.readInt(2);
        if (this.extraFieldsLength = e.readInt(2), this.fileCommentLength = e.readInt(2), this.diskNumberStart = e.readInt(2), this.internalFileAttributes = e.readInt(2), this.externalFileAttributes = e.readInt(4), this.localHeaderOffset = e.readInt(4), this.isEncrypted()) throw new Error("Encrypted zip are not supported");
        e.skip(t), this.readExtraFields(e), this.parseZIP64ExtraField(e), this.fileComment = e.readData(this.fileCommentLength);
      },
      processAttributes: function processAttributes() {
        this.unixPermissions = null, this.dosPermissions = null;
        var e = this.versionMadeBy >> 8;
        this.dir = !!(16 & this.externalFileAttributes), 0 == e && (this.dosPermissions = 63 & this.externalFileAttributes), 3 == e && (this.unixPermissions = this.externalFileAttributes >> 16 & 65535), this.dir || "/" !== this.fileNameStr.slice(-1) || (this.dir = !0);
      },
      parseZIP64ExtraField: function parseZIP64ExtraField() {
        if (this.extraFields[1]) {
          var e = n(this.extraFields[1].value);
          this.uncompressedSize === o.MAX_VALUE_32BITS && (this.uncompressedSize = e.readInt(8)), this.compressedSize === o.MAX_VALUE_32BITS && (this.compressedSize = e.readInt(8)), this.localHeaderOffset === o.MAX_VALUE_32BITS && (this.localHeaderOffset = e.readInt(8)), this.diskNumberStart === o.MAX_VALUE_32BITS && (this.diskNumberStart = e.readInt(4));
        }
      },
      readExtraFields: function readExtraFields(e) {
        var t,
          r,
          n,
          o = e.index + this.extraFieldsLength;
        for (this.extraFields || (this.extraFields = {}); e.index + 4 < o;) t = e.readInt(2), r = e.readInt(2), n = e.readData(r), this.extraFields[t] = {
          id: t,
          length: r,
          value: n
        };
        e.setIndex(o);
      },
      handleUTF8: function handleUTF8() {
        var e = c.uint8array ? "uint8array" : "array";
        if (this.useUTF8()) this.fileNameStr = a.utf8decode(this.fileName), this.fileCommentStr = a.utf8decode(this.fileComment);
        else {
          var t = this.findExtraFieldUnicodePath();
          if (null !== t) this.fileNameStr = t;
          else {
            var r = o.transformTo(e, this.fileName);
            this.fileNameStr = this.loadOptions.decodeFileName(r);
          }
          var n = this.findExtraFieldUnicodeComment();
          if (null !== n) this.fileCommentStr = n;
          else {
            var i = o.transformTo(e, this.fileComment);
            this.fileCommentStr = this.loadOptions.decodeFileName(i);
          }
        }
      },
      findExtraFieldUnicodePath: function findExtraFieldUnicodePath() {
        var e = this.extraFields[28789];
        if (e) {
          var t = n(e.value);
          return 1 !== t.readInt(1) || s(this.fileName) !== t.readInt(4) ? null : a.utf8decode(t.readData(e.length - 5));
        }
        return null;
      },
      findExtraFieldUnicodeComment: function findExtraFieldUnicodeComment() {
        var e = this.extraFields[25461];
        if (e) {
          var t = n(e.value);
          return 1 !== t.readInt(1) || s(this.fileComment) !== t.readInt(4) ? null : a.utf8decode(t.readData(e.length - 5));
        }
        return null;
      }
    }, t.exports = l;
  }, {
    "./compressedObject": 2,
    "./compressions": 3,
    "./crc32": 4,
    "./reader/readerFor": 22,
    "./support": 30,
    "./utf8": 31,
    "./utils": 32
  }],
  35: [function(e, t, r) {
    function n(e, t, r) {
      this.name = e, this.dir = r.dir, this.date = r.date, this.comment = r.comment, this.unixPermissions = r.unixPermissions, this.dosPermissions = r.dosPermissions, this._data = t, this._dataBinary = r.binary, this.options = {
        compression: r.compression,
        compressionOptions: r.compressionOptions
      };
    }
    var o = e("./stream/StreamHelper"),
      i = e("./stream/DataWorker"),
      s = e("./utf8"),
      a = e("./compressedObject"),
      u = e("./stream/GenericWorker");
    n.prototype = {
      internalStream: function internalStream(e) {
        var t = null,
          r = "string";
        try {
          if (!e) throw new Error("No output type specified.");
          var n = "string" === (r = e.toLowerCase()) || "text" === r;
          "binarystring" !== r && "text" !== r || (r = "string"), t = this._decompressWorker();
          var i = !this._dataBinary;
          i && !n && (t = t.pipe(new s.Utf8EncodeWorker())), !i && n && (t = t.pipe(new s.Utf8DecodeWorker()));
        } catch (a) {
          (t = new u("error")).error(a);
        }
        return new o(t, r, "");
      },
      async: function async (e, t) {
        return this.internalStream(e).accumulate(t);
      },
      nodeStream: function nodeStream(e, t) {
        return this.internalStream(e || "nodebuffer").toNodejsStream(t);
      },
      _compressWorker: function _compressWorker(e, t) {
        if (this._data instanceof a && this._data.compression.magic === e.magic) return this._data.getCompressedWorker();
        var r = this._decompressWorker();
        return this._dataBinary || (r = r.pipe(new s.Utf8EncodeWorker())), a.createWorkerFrom(r, e, t);
      },
      _decompressWorker: function _decompressWorker() {
        return this._data instanceof a ? this._data.getContentWorker() : this._data instanceof u ? this._data : new i(this._data);
      }
    };
    for (var c = ["asText", "asBinary", "asNodeBuffer", "asUint8Array", "asArrayBuffer"], l = function l() {
        throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
      }, f = 0; f < c.length; f++) n.prototype[c[f]] = l;
    t.exports = n;
  }, {
    "./compressedObject": 2,
    "./stream/DataWorker": 27,
    "./stream/GenericWorker": 28,
    "./stream/StreamHelper": 29,
    "./utf8": 31
  }],
  36: [function(e, t, r) {
    (function(e) {
      var r,
        n,
        o = e.MutationObserver || e.WebKitMutationObserver;
      if (o) {
        var i = 0,
          s = new o(l),
          a = e.document.createTextNode("");
        s.observe(a, {
          characterData: !0
        }), r = function r() {
          a.data = i = ++i % 2;
        };
      } else if (e.setImmediate || void 0 === e.MessageChannel) r = "document" in e && "onreadystatechange" in e.document.createElement("script") ? function() {
        var t = e.document.createElement("script");
        t.onreadystatechange = function() {
          l(), t.onreadystatechange = null, t.parentNode.removeChild(t), t = null;
        }, e.document.documentElement.appendChild(t);
      } : function() {
        setTimeout(l, 0);
      };
      else {
        var u = new e.MessageChannel();
        u.port1.onmessage = l, r = function r() {
          u.port2.postMessage(0);
        };
      }
      var c = [];

      function l() {
        var e, t;
        n = !0;
        for (var r = c.length; r;) {
          for (t = c, c = [], e = -1; ++e < r;) t[e]();
          r = c.length;
        }
        n = !1;
      }
      t.exports = function(e) {
        1 !== c.push(e) || n || r();
      };
    }).call(this, void 0 !== ra ? ra : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
  }, {}],
  37: [function(e, t, r) {
    var n = e("immediate");

    function o() {}
    var i = {},
      s = ["REJECTED"],
      a = ["FULFILLED"],
      u = ["PENDING"];

    function c(e) {
      if ("function" != typeof e) throw new TypeError("resolver must be a function");
      this.state = u, this.queue = [], this.outcome = void 0, e !== o && d(this, e);
    }

    function l(e, t, r) {
      this.promise = e, "function" == typeof t && (this.onFulfilled = t, this.callFulfilled = this.otherCallFulfilled), "function" == typeof r && (this.onRejected = r, this.callRejected = this.otherCallRejected);
    }

    function f(e, t, r) {
      n(function() {
        var n;
        try {
          n = t(r);
        } catch (o) {
          return i.reject(e, o);
        }
        n === e ? i.reject(e, new TypeError("Cannot resolve promise with itself")) : i.resolve(e, n);
      });
    }

    function h(e) {
      var t = e && e.then;
      if (e && ("object" == _typeof2(e) || "function" == typeof e) && "function" == typeof t) return function() {
        t.apply(e, arguments);
      };
    }

    function d(e, t) {
      var r = !1;

      function n(t) {
        r || (r = !0, i.reject(e, t));
      }

      function o(t) {
        r || (r = !0, i.resolve(e, t));
      }
      var s = p(function() {
        t(o, n);
      });
      "error" === s.status && n(s.value);
    }

    function p(e, t) {
      var r = {};
      try {
        r.value = e(t), r.status = "success";
      } catch (n) {
        r.status = "error", r.value = n;
      }
      return r;
    }
    (t.exports = c).prototype.finally = function(e) {
      if ("function" != typeof e) return this;
      var t = this.constructor;
      return this.then(function(r) {
        return t.resolve(e()).then(function() {
          return r;
        });
      }, function(r) {
        return t.resolve(e()).then(function() {
          throw r;
        });
      });
    }, c.prototype.catch = function(e) {
      return this.then(null, e);
    }, c.prototype.then = function(e, t) {
      if ("function" != typeof e && this.state === a || "function" != typeof t && this.state === s) return this;
      var r = new this.constructor(o);
      return this.state !== u ? f(r, this.state === a ? e : t, this.outcome) : this.queue.push(new l(r, e, t)), r;
    }, l.prototype.callFulfilled = function(e) {
      i.resolve(this.promise, e);
    }, l.prototype.otherCallFulfilled = function(e) {
      f(this.promise, this.onFulfilled, e);
    }, l.prototype.callRejected = function(e) {
      i.reject(this.promise, e);
    }, l.prototype.otherCallRejected = function(e) {
      f(this.promise, this.onRejected, e);
    }, i.resolve = function(e, t) {
      var r = p(h, t);
      if ("error" === r.status) return i.reject(e, r.value);
      var n = r.value;
      if (n) d(e, n);
      else {
        e.state = a, e.outcome = t;
        for (var o = -1, s = e.queue.length; ++o < s;) e.queue[o].callFulfilled(t);
      }
      return e;
    }, i.reject = function(e, t) {
      e.state = s, e.outcome = t;
      for (var r = -1, n = e.queue.length; ++r < n;) e.queue[r].callRejected(t);
      return e;
    }, c.resolve = function(e) {
      return e instanceof this ? e : i.resolve(new this(o), e);
    }, c.reject = function(e) {
      var t = new this(o);
      return i.reject(t, e);
    }, c.all = function(e) {
      var t = this;
      if ("[object Array]" !== Object.prototype.toString.call(e)) return this.reject(new TypeError("must be an array"));
      var r = e.length,
        n = !1;
      if (!r) return this.resolve([]);
      for (var s = new Array(r), a = 0, u = -1, c = new this(o); ++u < r;) l(e[u], u);
      return c;

      function l(e, o) {
        t.resolve(e).then(function(e) {
          s[o] = e, ++a !== r || n || (n = !0, i.resolve(c, s));
        }, function(e) {
          n || (n = !0, i.reject(c, e));
        });
      }
    }, c.race = function(e) {
      var t = this;
      if ("[object Array]" !== Object.prototype.toString.call(e)) return this.reject(new TypeError("must be an array"));
      var r = e.length,
        n = !1;
      if (!r) return this.resolve([]);
      for (var s, a = -1, u = new this(o); ++a < r;) s = e[a], t.resolve(s).then(function(e) {
        n || (n = !0, i.resolve(u, e));
      }, function(e) {
        n || (n = !0, i.reject(u, e));
      });
      return u;
    };
  }, {
    immediate: 36
  }],
  38: [function(e, t, r) {
    var n = {};
    (0, e("./lib/utils/common").assign)(n, e("./lib/deflate"), e("./lib/inflate"), e("./lib/zlib/constants")), t.exports = n;
  }, {
    "./lib/deflate": 39,
    "./lib/inflate": 40,
    "./lib/utils/common": 41,
    "./lib/zlib/constants": 44
  }],
  39: [function(e, t, r) {
    var n = e("./zlib/deflate"),
      o = e("./utils/common"),
      i = e("./utils/strings"),
      s = e("./zlib/messages"),
      a = e("./zlib/zstream"),
      u = Object.prototype.toString,
      c = 0,
      l = -1,
      f = 0,
      h = 8;

    function d(e) {
      if (!(this instanceof d)) return new d(e);
      this.options = o.assign({
        level: l,
        method: h,
        chunkSize: 16384,
        windowBits: 15,
        memLevel: 8,
        strategy: f,
        to: ""
      }, e || {});
      var t = this.options;
      t.raw && 0 < t.windowBits ? t.windowBits = -t.windowBits : t.gzip && 0 < t.windowBits && t.windowBits < 16 && (t.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new a(), this.strm.avail_out = 0;
      var r = n.deflateInit2(this.strm, t.level, t.method, t.windowBits, t.memLevel, t.strategy);
      if (r !== c) throw new Error(s[r]);
      if (t.header && n.deflateSetHeader(this.strm, t.header), t.dictionary) {
        var p;
        if (p = "string" == typeof t.dictionary ? i.string2buf(t.dictionary) : "[object ArrayBuffer]" === u.call(t.dictionary) ? new Uint8Array(t.dictionary) : t.dictionary, (r = n.deflateSetDictionary(this.strm, p)) !== c) throw new Error(s[r]);
        this._dict_set = !0;
      }
    }

    function p(e, t) {
      var r = new d(t);
      if (r.push(e, !0), r.err) throw r.msg || s[r.err];
      return r.result;
    }
    d.prototype.push = function(e, t) {
      var r,
        s,
        a = this.strm,
        l = this.options.chunkSize;
      if (this.ended) return !1;
      s = t === ~~t ? t : !0 === t ? 4 : 0, "string" == typeof e ? a.input = i.string2buf(e) : "[object ArrayBuffer]" === u.call(e) ? a.input = new Uint8Array(e) : a.input = e, a.next_in = 0, a.avail_in = a.input.length;
      do {
        if (0 === a.avail_out && (a.output = new o.Buf8(l), a.next_out = 0, a.avail_out = l), 1 !== (r = n.deflate(a, s)) && r !== c) return this.onEnd(r), !(this.ended = !0);
        0 !== a.avail_out && (0 !== a.avail_in || 4 !== s && 2 !== s) || ("string" === this.options.to ? this.onData(i.buf2binstring(o.shrinkBuf(a.output, a.next_out))) : this.onData(o.shrinkBuf(a.output, a.next_out)));
      } while ((0 < a.avail_in || 0 === a.avail_out) && 1 !== r);
      return 4 === s ? (r = n.deflateEnd(this.strm), this.onEnd(r), this.ended = !0, r === c) : 2 !== s || (this.onEnd(c), !(a.avail_out = 0));
    }, d.prototype.onData = function(e) {
      this.chunks.push(e);
    }, d.prototype.onEnd = function(e) {
      e === c && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = o.flattenChunks(this.chunks)), this.chunks = [], this.err = e, this.msg = this.strm.msg;
    }, r.Deflate = d, r.deflate = p, r.deflateRaw = function(e, t) {
      return (t = t || {}).raw = !0, p(e, t);
    }, r.gzip = function(e, t) {
      return (t = t || {}).gzip = !0, p(e, t);
    };
  }, {
    "./utils/common": 41,
    "./utils/strings": 42,
    "./zlib/deflate": 46,
    "./zlib/messages": 51,
    "./zlib/zstream": 53
  }],
  40: [function(e, t, r) {
    var n = e("./zlib/inflate"),
      o = e("./utils/common"),
      i = e("./utils/strings"),
      s = e("./zlib/constants"),
      a = e("./zlib/messages"),
      u = e("./zlib/zstream"),
      c = e("./zlib/gzheader"),
      l = Object.prototype.toString;

    function f(e) {
      if (!(this instanceof f)) return new f(e);
      this.options = o.assign({
        chunkSize: 16384,
        windowBits: 0,
        to: ""
      }, e || {});
      var t = this.options;
      t.raw && 0 <= t.windowBits && t.windowBits < 16 && (t.windowBits = -t.windowBits, 0 === t.windowBits && (t.windowBits = -15)), !(0 <= t.windowBits && t.windowBits < 16) || e && e.windowBits || (t.windowBits += 32), 15 < t.windowBits && t.windowBits < 48 && 0 == (15 & t.windowBits) && (t.windowBits |= 15), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new u(), this.strm.avail_out = 0;
      var r = n.inflateInit2(this.strm, t.windowBits);
      if (r !== s.Z_OK) throw new Error(a[r]);
      this.header = new c(), n.inflateGetHeader(this.strm, this.header);
    }

    function h(e, t) {
      var r = new f(t);
      if (r.push(e, !0), r.err) throw r.msg || a[r.err];
      return r.result;
    }
    f.prototype.push = function(e, t) {
      var r,
        a,
        u,
        c,
        f,
        h,
        d = this.strm,
        p = this.options.chunkSize,
        g = this.options.dictionary,
        m = !1;
      if (this.ended) return !1;
      a = t === ~~t ? t : !0 === t ? s.Z_FINISH : s.Z_NO_FLUSH, "string" == typeof e ? d.input = i.binstring2buf(e) : "[object ArrayBuffer]" === l.call(e) ? d.input = new Uint8Array(e) : d.input = e, d.next_in = 0, d.avail_in = d.input.length;
      do {
        if (0 === d.avail_out && (d.output = new o.Buf8(p), d.next_out = 0, d.avail_out = p), (r = n.inflate(d, s.Z_NO_FLUSH)) === s.Z_NEED_DICT && g && (h = "string" == typeof g ? i.string2buf(g) : "[object ArrayBuffer]" === l.call(g) ? new Uint8Array(g) : g, r = n.inflateSetDictionary(this.strm, h)), r === s.Z_BUF_ERROR && !0 === m && (r = s.Z_OK, m = !1), r !== s.Z_STREAM_END && r !== s.Z_OK) return this.onEnd(r), !(this.ended = !0);
        d.next_out && (0 !== d.avail_out && r !== s.Z_STREAM_END && (0 !== d.avail_in || a !== s.Z_FINISH && a !== s.Z_SYNC_FLUSH) || ("string" === this.options.to ? (u = i.utf8border(d.output, d.next_out), c = d.next_out - u, f = i.buf2string(d.output, u), d.next_out = c, d.avail_out = p - c, c && o.arraySet(d.output, d.output, u, c, 0), this.onData(f)) : this.onData(o.shrinkBuf(d.output, d.next_out)))), 0 === d.avail_in && 0 === d.avail_out && (m = !0);
      } while ((0 < d.avail_in || 0 === d.avail_out) && r !== s.Z_STREAM_END);
      return r === s.Z_STREAM_END && (a = s.Z_FINISH), a === s.Z_FINISH ? (r = n.inflateEnd(this.strm), this.onEnd(r), this.ended = !0, r === s.Z_OK) : a !== s.Z_SYNC_FLUSH || (this.onEnd(s.Z_OK), !(d.avail_out = 0));
    }, f.prototype.onData = function(e) {
      this.chunks.push(e);
    }, f.prototype.onEnd = function(e) {
      e === s.Z_OK && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = o.flattenChunks(this.chunks)), this.chunks = [], this.err = e, this.msg = this.strm.msg;
    }, r.Inflate = f, r.inflate = h, r.inflateRaw = function(e, t) {
      return (t = t || {}).raw = !0, h(e, t);
    }, r.ungzip = h;
  }, {
    "./utils/common": 41,
    "./utils/strings": 42,
    "./zlib/constants": 44,
    "./zlib/gzheader": 47,
    "./zlib/inflate": 49,
    "./zlib/messages": 51,
    "./zlib/zstream": 53
  }],
  41: [function(e, t, r) {
    var n = "undefined" != typeof Uint8Array && "undefined" != typeof Uint16Array && "undefined" != typeof Int32Array;
    r.assign = function(e) {
      for (var t = Array.prototype.slice.call(arguments, 1); t.length;) {
        var r = t.shift();
        if (r) {
          if ("object" != _typeof2(r)) throw new TypeError(r + "must be non-object");
          for (var n in r) r.hasOwnProperty(n) && (e[n] = r[n]);
        }
      }
      return e;
    }, r.shrinkBuf = function(e, t) {
      return e.length === t ? e : e.subarray ? e.subarray(0, t) : (e.length = t, e);
    };
    var o = {
        arraySet: function arraySet(e, t, r, n, o) {
          if (t.subarray && e.subarray) e.set(t.subarray(r, r + n), o);
          else
            for (var i = 0; i < n; i++) e[o + i] = t[r + i];
        },
        flattenChunks: function flattenChunks(e) {
          var t, r, n, o, i, s;
          for (t = n = 0, r = e.length; t < r; t++) n += e[t].length;
          for (s = new Uint8Array(n), t = o = 0, r = e.length; t < r; t++) i = e[t], s.set(i, o), o += i.length;
          return s;
        }
      },
      i = {
        arraySet: function arraySet(e, t, r, n, o) {
          for (var i = 0; i < n; i++) e[o + i] = t[r + i];
        },
        flattenChunks: function flattenChunks(e) {
          return [].concat.apply([], e);
        }
      };
    r.setTyped = function(e) {
      e ? (r.Buf8 = Uint8Array, r.Buf16 = Uint16Array, r.Buf32 = Int32Array, r.assign(r, o)) : (r.Buf8 = Array, r.Buf16 = Array, r.Buf32 = Array, r.assign(r, i));
    }, r.setTyped(n);
  }, {}],
  42: [function(e, t, r) {
    var n = e("./common"),
      o = !0,
      i = !0;
    try {
      String.fromCharCode.apply(null, [0]);
    } catch (c) {
      o = !1;
    }
    try {
      String.fromCharCode.apply(null, new Uint8Array(1));
    } catch (c) {
      i = !1;
    }
    for (var s = new n.Buf8(256), a = 0; a < 256; a++) s[a] = 252 <= a ? 6 : 248 <= a ? 5 : 240 <= a ? 4 : 224 <= a ? 3 : 192 <= a ? 2 : 1;

    function u(e, t) {
      if (t < 65537 && (e.subarray && i || !e.subarray && o)) return String.fromCharCode.apply(null, n.shrinkBuf(e, t));
      for (var r = "", s = 0; s < t; s++) r += String.fromCharCode(e[s]);
      return r;
    }
    s[254] = s[254] = 1, r.string2buf = function(e) {
      var t,
        r,
        o,
        i,
        s,
        a = e.length,
        u = 0;
      for (i = 0; i < a; i++) 55296 == (64512 & (r = e.charCodeAt(i))) && i + 1 < a && 56320 == (64512 & (o = e.charCodeAt(i + 1))) && (r = 65536 + (r - 55296 << 10) + (o - 56320), i++), u += r < 128 ? 1 : r < 2048 ? 2 : r < 65536 ? 3 : 4;
      for (t = new n.Buf8(u), i = s = 0; s < u; i++) 55296 == (64512 & (r = e.charCodeAt(i))) && i + 1 < a && 56320 == (64512 & (o = e.charCodeAt(i + 1))) && (r = 65536 + (r - 55296 << 10) + (o - 56320), i++), r < 128 ? t[s++] = r : (r < 2048 ? t[s++] = 192 | r >>> 6 : (r < 65536 ? t[s++] = 224 | r >>> 12 : (t[s++] = 240 | r >>> 18, t[s++] = 128 | r >>> 12 & 63), t[s++] = 128 | r >>> 6 & 63), t[s++] = 128 | 63 & r);
      return t;
    }, r.buf2binstring = function(e) {
      return u(e, e.length);
    }, r.binstring2buf = function(e) {
      for (var t = new n.Buf8(e.length), r = 0, o = t.length; r < o; r++) t[r] = e.charCodeAt(r);
      return t;
    }, r.buf2string = function(e, t) {
      var r,
        n,
        o,
        i,
        a = t || e.length,
        c = new Array(2 * a);
      for (r = n = 0; r < a;)
        if ((o = e[r++]) < 128) c[n++] = o;
        else if (4 < (i = s[o])) c[n++] = 65533, r += i - 1;
      else {
        for (o &= 2 === i ? 31 : 3 === i ? 15 : 7; 1 < i && r < a;) o = o << 6 | 63 & e[r++], i--;
        1 < i ? c[n++] = 65533 : o < 65536 ? c[n++] = o : (o -= 65536, c[n++] = 55296 | o >> 10 & 1023, c[n++] = 56320 | 1023 & o);
      }
      return u(c, n);
    }, r.utf8border = function(e, t) {
      var r;
      for ((t = t || e.length) > e.length && (t = e.length), r = t - 1; 0 <= r && 128 == (192 & e[r]);) r--;
      return r < 0 || 0 === r ? t : r + s[e[r]] > t ? r : t;
    };
  }, {
    "./common": 41
  }],
  43: [function(e, t, r) {
    t.exports = function(e, t, r, n) {
      for (var o = 65535 & e | 0, i = e >>> 16 & 65535 | 0, s = 0; 0 !== r;) {
        for (r -= s = 2e3 < r ? 2e3 : r; i = i + (o = o + t[n++] | 0) | 0, --s;);
        o %= 65521, i %= 65521;
      }
      return o | i << 16 | 0;
    };
  }, {}],
  44: [function(e, t, r) {
    t.exports = {
      Z_NO_FLUSH: 0,
      Z_PARTIAL_FLUSH: 1,
      Z_SYNC_FLUSH: 2,
      Z_FULL_FLUSH: 3,
      Z_FINISH: 4,
      Z_BLOCK: 5,
      Z_TREES: 6,
      Z_OK: 0,
      Z_STREAM_END: 1,
      Z_NEED_DICT: 2,
      Z_ERRNO: -1,
      Z_STREAM_ERROR: -2,
      Z_DATA_ERROR: -3,
      Z_BUF_ERROR: -5,
      Z_NO_COMPRESSION: 0,
      Z_BEST_SPEED: 1,
      Z_BEST_COMPRESSION: 9,
      Z_DEFAULT_COMPRESSION: -1,
      Z_FILTERED: 1,
      Z_HUFFMAN_ONLY: 2,
      Z_RLE: 3,
      Z_FIXED: 4,
      Z_DEFAULT_STRATEGY: 0,
      Z_BINARY: 0,
      Z_TEXT: 1,
      Z_UNKNOWN: 2,
      Z_DEFLATED: 8
    };
  }, {}],
  45: [function(e, t, r) {
    var n = function() {
      for (var e, t = [], r = 0; r < 256; r++) {
        e = r;
        for (var n = 0; n < 8; n++) e = 1 & e ? 3988292384 ^ e >>> 1 : e >>> 1;
        t[r] = e;
      }
      return t;
    }();
    t.exports = function(e, t, r, o) {
      var i = n,
        s = o + r;
      e ^= -1;
      for (var a = o; a < s; a++) e = e >>> 8 ^ i[255 & (e ^ t[a])];
      return -1 ^ e;
    };
  }, {}],
  46: [function(e, t, r) {
    var n,
      o = e("../utils/common"),
      i = e("./trees"),
      s = e("./adler32"),
      a = e("./crc32"),
      u = e("./messages"),
      c = 0,
      l = 4,
      f = 0,
      h = -2,
      d = -1,
      p = 4,
      g = 2,
      m = 8,
      _ = 9,
      v = 286,
      y = 30,
      b = 19,
      w = 2 * v + 1,
      S = 15,
      k = 3,
      x = 258,
      E = x + k + 1,
      I = 42,
      A = 113,
      T = 1,
      O = 2,
      C = 3,
      P = 4;

    function R(e, t) {
      return e.msg = u[t], t;
    }

    function j(e) {
      return (e << 1) - (4 < e ? 9 : 0);
    }

    function L(e) {
      for (var t = e.length; 0 <= --t;) e[t] = 0;
    }

    function B(e) {
      var t = e.state,
        r = t.pending;
      r > e.avail_out && (r = e.avail_out), 0 !== r && (o.arraySet(e.output, t.pending_buf, t.pending_out, r, e.next_out), e.next_out += r, t.pending_out += r, e.total_out += r, e.avail_out -= r, t.pending -= r, 0 === t.pending && (t.pending_out = 0));
    }

    function U(e, t) {
      i._tr_flush_block(e, 0 <= e.block_start ? e.block_start : -1, e.strstart - e.block_start, t), e.block_start = e.strstart, B(e.strm);
    }

    function z(e, t) {
      e.pending_buf[e.pending++] = t;
    }

    function $(e, t) {
      e.pending_buf[e.pending++] = t >>> 8 & 255, e.pending_buf[e.pending++] = 255 & t;
    }

    function D(e, t) {
      var r,
        n,
        o = e.max_chain_length,
        i = e.strstart,
        s = e.prev_length,
        a = e.nice_match,
        u = e.strstart > e.w_size - E ? e.strstart - (e.w_size - E) : 0,
        c = e.window,
        l = e.w_mask,
        f = e.prev,
        h = e.strstart + x,
        d = c[i + s - 1],
        p = c[i + s];
      e.prev_length >= e.good_match && (o >>= 2), a > e.lookahead && (a = e.lookahead);
      do {
        if (c[(r = t) + s] === p && c[r + s - 1] === d && c[r] === c[i] && c[++r] === c[i + 1]) {
          i += 2, r++;
          do {} while (c[++i] === c[++r] && c[++i] === c[++r] && c[++i] === c[++r] && c[++i] === c[++r] && c[++i] === c[++r] && c[++i] === c[++r] && c[++i] === c[++r] && c[++i] === c[++r] && i < h);
          if (n = x - (h - i), i = h - x, s < n) {
            if (e.match_start = t, a <= (s = n)) break;
            d = c[i + s - 1], p = c[i + s];
          }
        }
      } while ((t = f[t & l]) > u && 0 != --o);
      return s <= e.lookahead ? s : e.lookahead;
    }

    function F(e) {
      var t,
        r,
        n,
        i,
        u,
        c,
        l,
        f,
        h,
        d,
        p = e.w_size;
      do {
        if (i = e.window_size - e.lookahead - e.strstart, e.strstart >= p + (p - E)) {
          for (o.arraySet(e.window, e.window, p, p, 0), e.match_start -= p, e.strstart -= p, e.block_start -= p, t = r = e.hash_size; n = e.head[--t], e.head[t] = p <= n ? n - p : 0, --r;);
          for (t = r = p; n = e.prev[--t], e.prev[t] = p <= n ? n - p : 0, --r;);
          i += p;
        }
        if (0 === e.strm.avail_in) break;
        if (c = e.strm, l = e.window, f = e.strstart + e.lookahead, d = void 0, (h = i) < (d = c.avail_in) && (d = h), r = 0 === d ? 0 : (c.avail_in -= d, o.arraySet(l, c.input, c.next_in, d, f), 1 === c.state.wrap ? c.adler = s(c.adler, l, d, f) : 2 === c.state.wrap && (c.adler = a(c.adler, l, d, f)), c.next_in += d, c.total_in += d, d), e.lookahead += r, e.lookahead + e.insert >= k)
          for (u = e.strstart - e.insert, e.ins_h = e.window[u], e.ins_h = (e.ins_h << e.hash_shift ^ e.window[u + 1]) & e.hash_mask; e.insert && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[u + k - 1]) & e.hash_mask, e.prev[u & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = u, u++, e.insert--, !(e.lookahead + e.insert < k)););
      } while (e.lookahead < E && 0 !== e.strm.avail_in);
    }

    function N(e, t) {
      for (var r, n;;) {
        if (e.lookahead < E) {
          if (F(e), e.lookahead < E && t === c) return T;
          if (0 === e.lookahead) break;
        }
        if (r = 0, e.lookahead >= k && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + k - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), 0 !== r && e.strstart - r <= e.w_size - E && (e.match_length = D(e, r)), e.match_length >= k) {
          if (n = i._tr_tally(e, e.strstart - e.match_start, e.match_length - k), e.lookahead -= e.match_length, e.match_length <= e.max_lazy_match && e.lookahead >= k) {
            for (e.match_length--; e.strstart++, e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + k - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart, 0 != --e.match_length;);
            e.strstart++;
          } else e.strstart += e.match_length, e.match_length = 0, e.ins_h = e.window[e.strstart], e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + 1]) & e.hash_mask;
        } else n = i._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++;
        if (n && (U(e, !1), 0 === e.strm.avail_out)) return T;
      }
      return e.insert = e.strstart < k - 1 ? e.strstart : k - 1, t === l ? (U(e, !0), 0 === e.strm.avail_out ? C : P) : e.last_lit && (U(e, !1), 0 === e.strm.avail_out) ? T : O;
    }

    function M(e, t) {
      for (var r, n, o;;) {
        if (e.lookahead < E) {
          if (F(e), e.lookahead < E && t === c) return T;
          if (0 === e.lookahead) break;
        }
        if (r = 0, e.lookahead >= k && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + k - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), e.prev_length = e.match_length, e.prev_match = e.match_start, e.match_length = k - 1, 0 !== r && e.prev_length < e.max_lazy_match && e.strstart - r <= e.w_size - E && (e.match_length = D(e, r), e.match_length <= 5 && (1 === e.strategy || e.match_length === k && 4096 < e.strstart - e.match_start) && (e.match_length = k - 1)), e.prev_length >= k && e.match_length <= e.prev_length) {
          for (o = e.strstart + e.lookahead - k, n = i._tr_tally(e, e.strstart - 1 - e.prev_match, e.prev_length - k), e.lookahead -= e.prev_length - 1, e.prev_length -= 2; ++e.strstart <= o && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + k - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), 0 != --e.prev_length;);
          if (e.match_available = 0, e.match_length = k - 1, e.strstart++, n && (U(e, !1), 0 === e.strm.avail_out)) return T;
        } else if (e.match_available) {
          if ((n = i._tr_tally(e, 0, e.window[e.strstart - 1])) && U(e, !1), e.strstart++, e.lookahead--, 0 === e.strm.avail_out) return T;
        } else e.match_available = 1, e.strstart++, e.lookahead--;
      }
      return e.match_available && (n = i._tr_tally(e, 0, e.window[e.strstart - 1]), e.match_available = 0), e.insert = e.strstart < k - 1 ? e.strstart : k - 1, t === l ? (U(e, !0), 0 === e.strm.avail_out ? C : P) : e.last_lit && (U(e, !1), 0 === e.strm.avail_out) ? T : O;
    }

    function q(e, t, r, n, o) {
      this.good_length = e, this.max_lazy = t, this.nice_length = r, this.max_chain = n, this.func = o;
    }

    function W() {
      this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = m, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new o.Buf16(2 * w), this.dyn_dtree = new o.Buf16(2 * (2 * y + 1)), this.bl_tree = new o.Buf16(2 * (2 * b + 1)), L(this.dyn_ltree), L(this.dyn_dtree), L(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new o.Buf16(S + 1), this.heap = new o.Buf16(2 * v + 1), L(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new o.Buf16(2 * v + 1), L(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
    }

    function H(e) {
      var t;
      return e && e.state ? (e.total_in = e.total_out = 0, e.data_type = g, (t = e.state).pending = 0, t.pending_out = 0, t.wrap < 0 && (t.wrap = -t.wrap), t.status = t.wrap ? I : A, e.adler = 2 === t.wrap ? 0 : 1, t.last_flush = c, i._tr_init(t), f) : R(e, h);
    }

    function V(e) {
      var t,
        r = H(e);
      return r === f && ((t = e.state).window_size = 2 * t.w_size, L(t.head), t.max_lazy_match = n[t.level].max_lazy, t.good_match = n[t.level].good_length, t.nice_match = n[t.level].nice_length, t.max_chain_length = n[t.level].max_chain, t.strstart = 0, t.block_start = 0, t.lookahead = 0, t.insert = 0, t.match_length = t.prev_length = k - 1, t.match_available = 0, t.ins_h = 0), r;
    }

    function K(e, t, r, n, i, s) {
      if (!e) return h;
      var a = 1;
      if (t === d && (t = 6), n < 0 ? (a = 0, n = -n) : 15 < n && (a = 2, n -= 16), i < 1 || _ < i || r !== m || n < 8 || 15 < n || t < 0 || 9 < t || s < 0 || p < s) return R(e, h);
      8 === n && (n = 9);
      var u = new W();
      return (e.state = u).strm = e, u.wrap = a, u.gzhead = null, u.w_bits = n, u.w_size = 1 << u.w_bits, u.w_mask = u.w_size - 1, u.hash_bits = i + 7, u.hash_size = 1 << u.hash_bits, u.hash_mask = u.hash_size - 1, u.hash_shift = ~~((u.hash_bits + k - 1) / k), u.window = new o.Buf8(2 * u.w_size), u.head = new o.Buf16(u.hash_size), u.prev = new o.Buf16(u.w_size), u.lit_bufsize = 1 << i + 6, u.pending_buf_size = 4 * u.lit_bufsize, u.pending_buf = new o.Buf8(u.pending_buf_size), u.d_buf = 1 * u.lit_bufsize, u.l_buf = 3 * u.lit_bufsize, u.level = t, u.strategy = s, u.method = r, V(e);
    }
    n = [new q(0, 0, 0, 0, function(e, t) {
      var r = 65535;
      for (r > e.pending_buf_size - 5 && (r = e.pending_buf_size - 5);;) {
        if (e.lookahead <= 1) {
          if (F(e), 0 === e.lookahead && t === c) return T;
          if (0 === e.lookahead) break;
        }
        e.strstart += e.lookahead, e.lookahead = 0;
        var n = e.block_start + r;
        if ((0 === e.strstart || e.strstart >= n) && (e.lookahead = e.strstart - n, e.strstart = n, U(e, !1), 0 === e.strm.avail_out)) return T;
        if (e.strstart - e.block_start >= e.w_size - E && (U(e, !1), 0 === e.strm.avail_out)) return T;
      }
      return e.insert = 0, t === l ? (U(e, !0), 0 === e.strm.avail_out ? C : P) : (e.strstart > e.block_start && (U(e, !1), e.strm.avail_out), T);
    }), new q(4, 4, 8, 4, N), new q(4, 5, 16, 8, N), new q(4, 6, 32, 32, N), new q(4, 4, 16, 16, M), new q(8, 16, 32, 32, M), new q(8, 16, 128, 128, M), new q(8, 32, 128, 256, M), new q(32, 128, 258, 1024, M), new q(32, 258, 258, 4096, M)], r.deflateInit = function(e, t) {
      return K(e, t, m, 15, 8, 0);
    }, r.deflateInit2 = K, r.deflateReset = V, r.deflateResetKeep = H, r.deflateSetHeader = function(e, t) {
      return e && e.state ? 2 !== e.state.wrap ? h : (e.state.gzhead = t, f) : h;
    }, r.deflate = function(e, t) {
      var r, o, s, u;
      if (!e || !e.state || 5 < t || t < 0) return e ? R(e, h) : h;
      if (o = e.state, !e.output || !e.input && 0 !== e.avail_in || 666 === o.status && t !== l) return R(e, 0 === e.avail_out ? -5 : h);
      if (o.strm = e, r = o.last_flush, o.last_flush = t, o.status === I)
        if (2 === o.wrap) e.adler = 0, z(o, 31), z(o, 139), z(o, 8), o.gzhead ? (z(o, (o.gzhead.text ? 1 : 0) + (o.gzhead.hcrc ? 2 : 0) + (o.gzhead.extra ? 4 : 0) + (o.gzhead.name ? 8 : 0) + (o.gzhead.comment ? 16 : 0)), z(o, 255 & o.gzhead.time), z(o, o.gzhead.time >> 8 & 255), z(o, o.gzhead.time >> 16 & 255), z(o, o.gzhead.time >> 24 & 255), z(o, 9 === o.level ? 2 : 2 <= o.strategy || o.level < 2 ? 4 : 0), z(o, 255 & o.gzhead.os), o.gzhead.extra && o.gzhead.extra.length && (z(o, 255 & o.gzhead.extra.length), z(o, o.gzhead.extra.length >> 8 & 255)), o.gzhead.hcrc && (e.adler = a(e.adler, o.pending_buf, o.pending, 0)), o.gzindex = 0, o.status = 69) : (z(o, 0), z(o, 0), z(o, 0), z(o, 0), z(o, 0), z(o, 9 === o.level ? 2 : 2 <= o.strategy || o.level < 2 ? 4 : 0), z(o, 3), o.status = A);
        else {
          var d = m + (o.w_bits - 8 << 4) << 8;
          d |= (2 <= o.strategy || o.level < 2 ? 0 : o.level < 6 ? 1 : 6 === o.level ? 2 : 3) << 6, 0 !== o.strstart && (d |= 32), d += 31 - d % 31, o.status = A, $(o, d), 0 !== o.strstart && ($(o, e.adler >>> 16), $(o, 65535 & e.adler)), e.adler = 1;
        }
      if (69 === o.status)
        if (o.gzhead.extra) {
          for (s = o.pending; o.gzindex < (65535 & o.gzhead.extra.length) && (o.pending !== o.pending_buf_size || (o.gzhead.hcrc && o.pending > s && (e.adler = a(e.adler, o.pending_buf, o.pending - s, s)), B(e), s = o.pending, o.pending !== o.pending_buf_size));) z(o, 255 & o.gzhead.extra[o.gzindex]), o.gzindex++;
          o.gzhead.hcrc && o.pending > s && (e.adler = a(e.adler, o.pending_buf, o.pending - s, s)), o.gzindex === o.gzhead.extra.length && (o.gzindex = 0, o.status = 73);
        } else o.status = 73;
      if (73 === o.status)
        if (o.gzhead.name) {
          s = o.pending;
          do {
            if (o.pending === o.pending_buf_size && (o.gzhead.hcrc && o.pending > s && (e.adler = a(e.adler, o.pending_buf, o.pending - s, s)), B(e), s = o.pending, o.pending === o.pending_buf_size)) {
              u = 1;
              break;
            }
            u = o.gzindex < o.gzhead.name.length ? 255 & o.gzhead.name.charCodeAt(o.gzindex++) : 0, z(o, u);
          } while (0 !== u);
          o.gzhead.hcrc && o.pending > s && (e.adler = a(e.adler, o.pending_buf, o.pending - s, s)), 0 === u && (o.gzindex = 0, o.status = 91);
        } else o.status = 91;
      if (91 === o.status)
        if (o.gzhead.comment) {
          s = o.pending;
          do {
            if (o.pending === o.pending_buf_size && (o.gzhead.hcrc && o.pending > s && (e.adler = a(e.adler, o.pending_buf, o.pending - s, s)), B(e), s = o.pending, o.pending === o.pending_buf_size)) {
              u = 1;
              break;
            }
            u = o.gzindex < o.gzhead.comment.length ? 255 & o.gzhead.comment.charCodeAt(o.gzindex++) : 0, z(o, u);
          } while (0 !== u);
          o.gzhead.hcrc && o.pending > s && (e.adler = a(e.adler, o.pending_buf, o.pending - s, s)), 0 === u && (o.status = 103);
        } else o.status = 103;
      if (103 === o.status && (o.gzhead.hcrc ? (o.pending + 2 > o.pending_buf_size && B(e), o.pending + 2 <= o.pending_buf_size && (z(o, 255 & e.adler), z(o, e.adler >> 8 & 255), e.adler = 0, o.status = A)) : o.status = A), 0 !== o.pending) {
        if (B(e), 0 === e.avail_out) return o.last_flush = -1, f;
      } else if (0 === e.avail_in && j(t) <= j(r) && t !== l) return R(e, -5);
      if (666 === o.status && 0 !== e.avail_in) return R(e, -5);
      if (0 !== e.avail_in || 0 !== o.lookahead || t !== c && 666 !== o.status) {
        var p = 2 === o.strategy ? function(e, t) {
          for (var r;;) {
            if (0 === e.lookahead && (F(e), 0 === e.lookahead)) {
              if (t === c) return T;
              break;
            }
            if (e.match_length = 0, r = i._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++, r && (U(e, !1), 0 === e.strm.avail_out)) return T;
          }
          return e.insert = 0, t === l ? (U(e, !0), 0 === e.strm.avail_out ? C : P) : e.last_lit && (U(e, !1), 0 === e.strm.avail_out) ? T : O;
        }(o, t) : 3 === o.strategy ? function(e, t) {
          for (var r, n, o, s, a = e.window;;) {
            if (e.lookahead <= x) {
              if (F(e), e.lookahead <= x && t === c) return T;
              if (0 === e.lookahead) break;
            }
            if (e.match_length = 0, e.lookahead >= k && 0 < e.strstart && (n = a[o = e.strstart - 1]) === a[++o] && n === a[++o] && n === a[++o]) {
              s = e.strstart + x;
              do {} while (n === a[++o] && n === a[++o] && n === a[++o] && n === a[++o] && n === a[++o] && n === a[++o] && n === a[++o] && n === a[++o] && o < s);
              e.match_length = x - (s - o), e.match_length > e.lookahead && (e.match_length = e.lookahead);
            }
            if (e.match_length >= k ? (r = i._tr_tally(e, 1, e.match_length - k), e.lookahead -= e.match_length, e.strstart += e.match_length, e.match_length = 0) : (r = i._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++), r && (U(e, !1), 0 === e.strm.avail_out)) return T;
          }
          return e.insert = 0, t === l ? (U(e, !0), 0 === e.strm.avail_out ? C : P) : e.last_lit && (U(e, !1), 0 === e.strm.avail_out) ? T : O;
        }(o, t) : n[o.level].func(o, t);
        if (p !== C && p !== P || (o.status = 666), p === T || p === C) return 0 === e.avail_out && (o.last_flush = -1), f;
        if (p === O && (1 === t ? i._tr_align(o) : 5 !== t && (i._tr_stored_block(o, 0, 0, !1), 3 === t && (L(o.head), 0 === o.lookahead && (o.strstart = 0, o.block_start = 0, o.insert = 0))), B(e), 0 === e.avail_out)) return o.last_flush = -1, f;
      }
      return t !== l ? f : o.wrap <= 0 ? 1 : (2 === o.wrap ? (z(o, 255 & e.adler), z(o, e.adler >> 8 & 255), z(o, e.adler >> 16 & 255), z(o, e.adler >> 24 & 255), z(o, 255 & e.total_in), z(o, e.total_in >> 8 & 255), z(o, e.total_in >> 16 & 255), z(o, e.total_in >> 24 & 255)) : ($(o, e.adler >>> 16), $(o, 65535 & e.adler)), B(e), 0 < o.wrap && (o.wrap = -o.wrap), 0 !== o.pending ? f : 1);
    }, r.deflateEnd = function(e) {
      var t;
      return e && e.state ? (t = e.state.status) !== I && 69 !== t && 73 !== t && 91 !== t && 103 !== t && t !== A && 666 !== t ? R(e, h) : (e.state = null, t === A ? R(e, -3) : f) : h;
    }, r.deflateSetDictionary = function(e, t) {
      var r,
        n,
        i,
        a,
        u,
        c,
        l,
        d,
        p = t.length;
      if (!e || !e.state) return h;
      if (2 === (a = (r = e.state).wrap) || 1 === a && r.status !== I || r.lookahead) return h;
      for (1 === a && (e.adler = s(e.adler, t, p, 0)), r.wrap = 0, p >= r.w_size && (0 === a && (L(r.head), r.strstart = 0, r.block_start = 0, r.insert = 0), d = new o.Buf8(r.w_size), o.arraySet(d, t, p - r.w_size, r.w_size, 0), t = d, p = r.w_size), u = e.avail_in, c = e.next_in, l = e.input, e.avail_in = p, e.next_in = 0, e.input = t, F(r); r.lookahead >= k;) {
        for (n = r.strstart, i = r.lookahead - (k - 1); r.ins_h = (r.ins_h << r.hash_shift ^ r.window[n + k - 1]) & r.hash_mask, r.prev[n & r.w_mask] = r.head[r.ins_h], r.head[r.ins_h] = n, n++, --i;);
        r.strstart = n, r.lookahead = k - 1, F(r);
      }
      return r.strstart += r.lookahead, r.block_start = r.strstart, r.insert = r.lookahead, r.lookahead = 0, r.match_length = r.prev_length = k - 1, r.match_available = 0, e.next_in = c, e.input = l, e.avail_in = u, r.wrap = a, f;
    }, r.deflateInfo = "pako deflate (from Nodeca project)";
  }, {
    "../utils/common": 41,
    "./adler32": 43,
    "./crc32": 45,
    "./messages": 51,
    "./trees": 52
  }],
  47: [function(e, t, r) {
    t.exports = function() {
      this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
    };
  }, {}],
  48: [function(e, t, r) {
    t.exports = function(e, t) {
      var r, n, o, i, s, a, u, c, l, f, h, d, p, g, m, _, v, y, b, w, S, k, x, E, I;
      r = e.state, n = e.next_in, E = e.input, o = n + (e.avail_in - 5), i = e.next_out, I = e.output, s = i - (t - e.avail_out), a = i + (e.avail_out - 257), u = r.dmax, c = r.wsize, l = r.whave, f = r.wnext, h = r.window, d = r.hold, p = r.bits, g = r.lencode, m = r.distcode, _ = (1 << r.lenbits) - 1, v = (1 << r.distbits) - 1;
      e: do {
        p < 15 && (d += E[n++] << p, p += 8, d += E[n++] << p, p += 8), y = g[d & _];
        t: for (;;) {
          if (d >>>= b = y >>> 24, p -= b, 0 == (b = y >>> 16 & 255)) I[i++] = 65535 & y;
          else {
            if (!(16 & b)) {
              if (0 == (64 & b)) {
                y = g[(65535 & y) + (d & (1 << b) - 1)];
                continue t;
              }
              if (32 & b) {
                r.mode = 12;
                break e;
              }
              e.msg = "invalid literal/length code", r.mode = 30;
              break e;
            }
            w = 65535 & y, (b &= 15) && (p < b && (d += E[n++] << p, p += 8), w += d & (1 << b) - 1, d >>>= b, p -= b), p < 15 && (d += E[n++] << p, p += 8, d += E[n++] << p, p += 8), y = m[d & v];
            r: for (;;) {
              if (d >>>= b = y >>> 24, p -= b, !(16 & (b = y >>> 16 & 255))) {
                if (0 == (64 & b)) {
                  y = m[(65535 & y) + (d & (1 << b) - 1)];
                  continue r;
                }
                e.msg = "invalid distance code", r.mode = 30;
                break e;
              }
              if (S = 65535 & y, p < (b &= 15) && (d += E[n++] << p, (p += 8) < b && (d += E[n++] << p, p += 8)), u < (S += d & (1 << b) - 1)) {
                e.msg = "invalid distance too far back", r.mode = 30;
                break e;
              }
              if (d >>>= b, p -= b, (b = i - s) < S) {
                if (l < (b = S - b) && r.sane) {
                  e.msg = "invalid distance too far back", r.mode = 30;
                  break e;
                }
                if (x = h, (k = 0) === f) {
                  if (k += c - b, b < w) {
                    for (w -= b; I[i++] = h[k++], --b;);
                    k = i - S, x = I;
                  }
                } else if (f < b) {
                  if (k += c + f - b, (b -= f) < w) {
                    for (w -= b; I[i++] = h[k++], --b;);
                    if (k = 0, f < w) {
                      for (w -= b = f; I[i++] = h[k++], --b;);
                      k = i - S, x = I;
                    }
                  }
                } else if (k += f - b, b < w) {
                  for (w -= b; I[i++] = h[k++], --b;);
                  k = i - S, x = I;
                }
                for (; 2 < w;) I[i++] = x[k++], I[i++] = x[k++], I[i++] = x[k++], w -= 3;
                w && (I[i++] = x[k++], 1 < w && (I[i++] = x[k++]));
              } else {
                for (k = i - S; I[i++] = I[k++], I[i++] = I[k++], I[i++] = I[k++], 2 < (w -= 3););
                w && (I[i++] = I[k++], 1 < w && (I[i++] = I[k++]));
              }
              break;
            }
          }
          break;
        }
      } while (n < o && i < a);
      n -= w = p >> 3, d &= (1 << (p -= w << 3)) - 1, e.next_in = n, e.next_out = i, e.avail_in = n < o ? o - n + 5 : 5 - (n - o), e.avail_out = i < a ? a - i + 257 : 257 - (i - a), r.hold = d, r.bits = p;
    };
  }, {}],
  49: [function(e, t, r) {
    var n = e("../utils/common"),
      o = e("./adler32"),
      i = e("./crc32"),
      s = e("./inffast"),
      a = e("./inftrees"),
      u = 1,
      c = 2,
      l = 0,
      f = -2,
      h = 1,
      d = 852,
      p = 592;

    function g(e) {
      return (e >>> 24 & 255) + (e >>> 8 & 65280) + ((65280 & e) << 8) + ((255 & e) << 24);
    }

    function m() {
      this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new n.Buf16(320), this.work = new n.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
    }

    function _(e) {
      var t;
      return e && e.state ? (t = e.state, e.total_in = e.total_out = t.total = 0, e.msg = "", t.wrap && (e.adler = 1 & t.wrap), t.mode = h, t.last = 0, t.havedict = 0, t.dmax = 32768, t.head = null, t.hold = 0, t.bits = 0, t.lencode = t.lendyn = new n.Buf32(d), t.distcode = t.distdyn = new n.Buf32(p), t.sane = 1, t.back = -1, l) : f;
    }

    function v(e) {
      var t;
      return e && e.state ? ((t = e.state).wsize = 0, t.whave = 0, t.wnext = 0, _(e)) : f;
    }

    function y(e, t) {
      var r, n;
      return e && e.state ? (n = e.state, t < 0 ? (r = 0, t = -t) : (r = 1 + (t >> 4), t < 48 && (t &= 15)), t && (t < 8 || 15 < t) ? f : (null !== n.window && n.wbits !== t && (n.window = null), n.wrap = r, n.wbits = t, v(e))) : f;
    }

    function b(e, t) {
      var r, n;
      return e ? (n = new m(), (e.state = n).window = null, (r = y(e, t)) !== l && (e.state = null), r) : f;
    }
    var w,
      S,
      k = !0;

    function x(e) {
      if (k) {
        var t;
        for (w = new n.Buf32(512), S = new n.Buf32(32), t = 0; t < 144;) e.lens[t++] = 8;
        for (; t < 256;) e.lens[t++] = 9;
        for (; t < 280;) e.lens[t++] = 7;
        for (; t < 288;) e.lens[t++] = 8;
        for (a(u, e.lens, 0, 288, w, 0, e.work, {
            bits: 9
          }), t = 0; t < 32;) e.lens[t++] = 5;
        a(c, e.lens, 0, 32, S, 0, e.work, {
          bits: 5
        }), k = !1;
      }
      e.lencode = w, e.lenbits = 9, e.distcode = S, e.distbits = 5;
    }

    function E(e, t, r, o) {
      var i,
        s = e.state;
      return null === s.window && (s.wsize = 1 << s.wbits, s.wnext = 0, s.whave = 0, s.window = new n.Buf8(s.wsize)), o >= s.wsize ? (n.arraySet(s.window, t, r - s.wsize, s.wsize, 0), s.wnext = 0, s.whave = s.wsize) : (o < (i = s.wsize - s.wnext) && (i = o), n.arraySet(s.window, t, r - o, i, s.wnext), (o -= i) ? (n.arraySet(s.window, t, r - o, o, 0), s.wnext = o, s.whave = s.wsize) : (s.wnext += i, s.wnext === s.wsize && (s.wnext = 0), s.whave < s.wsize && (s.whave += i))), 0;
    }
    r.inflateReset = v, r.inflateReset2 = y, r.inflateResetKeep = _, r.inflateInit = function(e) {
      return b(e, 15);
    }, r.inflateInit2 = b, r.inflate = function(e, t) {
      var r,
        d,
        p,
        m,
        _,
        v,
        y,
        b,
        w,
        S,
        k,
        I,
        A,
        T,
        O,
        C,
        P,
        R,
        j,
        L,
        B,
        U,
        z,
        $,
        D = 0,
        F = new n.Buf8(4),
        N = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
      if (!e || !e.state || !e.output || !e.input && 0 !== e.avail_in) return f;
      12 === (r = e.state).mode && (r.mode = 13), _ = e.next_out, p = e.output, y = e.avail_out, m = e.next_in, d = e.input, v = e.avail_in, b = r.hold, w = r.bits, S = v, k = y, U = l;
      e: for (;;) switch (r.mode) {
        case h:
          if (0 === r.wrap) {
            r.mode = 13;
            break;
          }
          for (; w < 16;) {
            if (0 === v) break e;
            v--, b += d[m++] << w, w += 8;
          }
          if (2 & r.wrap && 35615 === b) {
            F[r.check = 0] = 255 & b, F[1] = b >>> 8 & 255, r.check = i(r.check, F, 2, 0), w = b = 0, r.mode = 2;
            break;
          }
          if (r.flags = 0, r.head && (r.head.done = !1), !(1 & r.wrap) || (((255 & b) << 8) + (b >> 8)) % 31) {
            e.msg = "incorrect header check", r.mode = 30;
            break;
          }
          if (8 != (15 & b)) {
            e.msg = "unknown compression method", r.mode = 30;
            break;
          }
          if (w -= 4, B = 8 + (15 & (b >>>= 4)), 0 === r.wbits) r.wbits = B;
          else if (B > r.wbits) {
            e.msg = "invalid window size", r.mode = 30;
            break;
          }
          r.dmax = 1 << B, e.adler = r.check = 1, r.mode = 512 & b ? 10 : 12, w = b = 0;
          break;
        case 2:
          for (; w < 16;) {
            if (0 === v) break e;
            v--, b += d[m++] << w, w += 8;
          }
          if (r.flags = b, 8 != (255 & r.flags)) {
            e.msg = "unknown compression method", r.mode = 30;
            break;
          }
          if (57344 & r.flags) {
            e.msg = "unknown header flags set", r.mode = 30;
            break;
          }
          r.head && (r.head.text = b >> 8 & 1), 512 & r.flags && (F[0] = 255 & b, F[1] = b >>> 8 & 255, r.check = i(r.check, F, 2, 0)), w = b = 0, r.mode = 3;
        case 3:
          for (; w < 32;) {
            if (0 === v) break e;
            v--, b += d[m++] << w, w += 8;
          }
          r.head && (r.head.time = b), 512 & r.flags && (F[0] = 255 & b, F[1] = b >>> 8 & 255, F[2] = b >>> 16 & 255, F[3] = b >>> 24 & 255, r.check = i(r.check, F, 4, 0)), w = b = 0, r.mode = 4;
        case 4:
          for (; w < 16;) {
            if (0 === v) break e;
            v--, b += d[m++] << w, w += 8;
          }
          r.head && (r.head.xflags = 255 & b, r.head.os = b >> 8), 512 & r.flags && (F[0] = 255 & b, F[1] = b >>> 8 & 255, r.check = i(r.check, F, 2, 0)), w = b = 0, r.mode = 5;
        case 5:
          if (1024 & r.flags) {
            for (; w < 16;) {
              if (0 === v) break e;
              v--, b += d[m++] << w, w += 8;
            }
            r.length = b, r.head && (r.head.extra_len = b), 512 & r.flags && (F[0] = 255 & b, F[1] = b >>> 8 & 255, r.check = i(r.check, F, 2, 0)), w = b = 0;
          } else r.head && (r.head.extra = null);
          r.mode = 6;
        case 6:
          if (1024 & r.flags && (v < (I = r.length) && (I = v), I && (r.head && (B = r.head.extra_len - r.length, r.head.extra || (r.head.extra = new Array(r.head.extra_len)), n.arraySet(r.head.extra, d, m, I, B)), 512 & r.flags && (r.check = i(r.check, d, I, m)), v -= I, m += I, r.length -= I), r.length)) break e;
          r.length = 0, r.mode = 7;
        case 7:
          if (2048 & r.flags) {
            if (0 === v) break e;
            for (I = 0; B = d[m + I++], r.head && B && r.length < 65536 && (r.head.name += String.fromCharCode(B)), B && I < v;);
            if (512 & r.flags && (r.check = i(r.check, d, I, m)), v -= I, m += I, B) break e;
          } else r.head && (r.head.name = null);
          r.length = 0, r.mode = 8;
        case 8:
          if (4096 & r.flags) {
            if (0 === v) break e;
            for (I = 0; B = d[m + I++], r.head && B && r.length < 65536 && (r.head.comment += String.fromCharCode(B)), B && I < v;);
            if (512 & r.flags && (r.check = i(r.check, d, I, m)), v -= I, m += I, B) break e;
          } else r.head && (r.head.comment = null);
          r.mode = 9;
        case 9:
          if (512 & r.flags) {
            for (; w < 16;) {
              if (0 === v) break e;
              v--, b += d[m++] << w, w += 8;
            }
            if (b !== (65535 & r.check)) {
              e.msg = "header crc mismatch", r.mode = 30;
              break;
            }
            w = b = 0;
          }
          r.head && (r.head.hcrc = r.flags >> 9 & 1, r.head.done = !0), e.adler = r.check = 0, r.mode = 12;
          break;
        case 10:
          for (; w < 32;) {
            if (0 === v) break e;
            v--, b += d[m++] << w, w += 8;
          }
          e.adler = r.check = g(b), w = b = 0, r.mode = 11;
        case 11:
          if (0 === r.havedict) return e.next_out = _, e.avail_out = y, e.next_in = m, e.avail_in = v, r.hold = b, r.bits = w, 2;
          e.adler = r.check = 1, r.mode = 12;
        case 12:
          if (5 === t || 6 === t) break e;
        case 13:
          if (r.last) {
            b >>>= 7 & w, w -= 7 & w, r.mode = 27;
            break;
          }
          for (; w < 3;) {
            if (0 === v) break e;
            v--, b += d[m++] << w, w += 8;
          }
          switch (r.last = 1 & b, w -= 1, 3 & (b >>>= 1)) {
            case 0:
              r.mode = 14;
              break;
            case 1:
              if (x(r), r.mode = 20, 6 !== t) break;
              b >>>= 2, w -= 2;
              break e;
            case 2:
              r.mode = 17;
              break;
            case 3:
              e.msg = "invalid block type", r.mode = 30;
          }
          b >>>= 2, w -= 2;
          break;
        case 14:
          for (b >>>= 7 & w, w -= 7 & w; w < 32;) {
            if (0 === v) break e;
            v--, b += d[m++] << w, w += 8;
          }
          if ((65535 & b) != (b >>> 16 ^ 65535)) {
            e.msg = "invalid stored block lengths", r.mode = 30;
            break;
          }
          if (r.length = 65535 & b, w = b = 0, r.mode = 15, 6 === t) break e;
        case 15:
          r.mode = 16;
        case 16:
          if (I = r.length) {
            if (v < I && (I = v), y < I && (I = y), 0 === I) break e;
            n.arraySet(p, d, m, I, _), v -= I, m += I, y -= I, _ += I, r.length -= I;
            break;
          }
          r.mode = 12;
          break;
        case 17:
          for (; w < 14;) {
            if (0 === v) break e;
            v--, b += d[m++] << w, w += 8;
          }
          if (r.nlen = 257 + (31 & b), b >>>= 5, w -= 5, r.ndist = 1 + (31 & b), b >>>= 5, w -= 5, r.ncode = 4 + (15 & b), b >>>= 4, w -= 4, 286 < r.nlen || 30 < r.ndist) {
            e.msg = "too many length or distance symbols", r.mode = 30;
            break;
          }
          r.have = 0, r.mode = 18;
        case 18:
          for (; r.have < r.ncode;) {
            for (; w < 3;) {
              if (0 === v) break e;
              v--, b += d[m++] << w, w += 8;
            }
            r.lens[N[r.have++]] = 7 & b, b >>>= 3, w -= 3;
          }
          for (; r.have < 19;) r.lens[N[r.have++]] = 0;
          if (r.lencode = r.lendyn, r.lenbits = 7, z = {
              bits: r.lenbits
            }, U = a(0, r.lens, 0, 19, r.lencode, 0, r.work, z), r.lenbits = z.bits, U) {
            e.msg = "invalid code lengths set", r.mode = 30;
            break;
          }
          r.have = 0, r.mode = 19;
        case 19:
          for (; r.have < r.nlen + r.ndist;) {
            for (; C = (D = r.lencode[b & (1 << r.lenbits) - 1]) >>> 16 & 255, P = 65535 & D, !((O = D >>> 24) <= w);) {
              if (0 === v) break e;
              v--, b += d[m++] << w, w += 8;
            }
            if (P < 16) b >>>= O, w -= O, r.lens[r.have++] = P;
            else {
              if (16 === P) {
                for ($ = O + 2; w < $;) {
                  if (0 === v) break e;
                  v--, b += d[m++] << w, w += 8;
                }
                if (b >>>= O, w -= O, 0 === r.have) {
                  e.msg = "invalid bit length repeat", r.mode = 30;
                  break;
                }
                B = r.lens[r.have - 1], I = 3 + (3 & b), b >>>= 2, w -= 2;
              } else if (17 === P) {
                for ($ = O + 3; w < $;) {
                  if (0 === v) break e;
                  v--, b += d[m++] << w, w += 8;
                }
                w -= O, B = 0, I = 3 + (7 & (b >>>= O)), b >>>= 3, w -= 3;
              } else {
                for ($ = O + 7; w < $;) {
                  if (0 === v) break e;
                  v--, b += d[m++] << w, w += 8;
                }
                w -= O, B = 0, I = 11 + (127 & (b >>>= O)), b >>>= 7, w -= 7;
              }
              if (r.have + I > r.nlen + r.ndist) {
                e.msg = "invalid bit length repeat", r.mode = 30;
                break;
              }
              for (; I--;) r.lens[r.have++] = B;
            }
          }
          if (30 === r.mode) break;
          if (0 === r.lens[256]) {
            e.msg = "invalid code -- missing end-of-block", r.mode = 30;
            break;
          }
          if (r.lenbits = 9, z = {
              bits: r.lenbits
            }, U = a(u, r.lens, 0, r.nlen, r.lencode, 0, r.work, z), r.lenbits = z.bits, U) {
            e.msg = "invalid literal/lengths set", r.mode = 30;
            break;
          }
          if (r.distbits = 6, r.distcode = r.distdyn, z = {
              bits: r.distbits
            }, U = a(c, r.lens, r.nlen, r.ndist, r.distcode, 0, r.work, z), r.distbits = z.bits, U) {
            e.msg = "invalid distances set", r.mode = 30;
            break;
          }
          if (r.mode = 20, 6 === t) break e;
        case 20:
          r.mode = 21;
        case 21:
          if (6 <= v && 258 <= y) {
            e.next_out = _, e.avail_out = y, e.next_in = m, e.avail_in = v, r.hold = b, r.bits = w, s(e, k), _ = e.next_out, p = e.output, y = e.avail_out, m = e.next_in, d = e.input, v = e.avail_in, b = r.hold, w = r.bits, 12 === r.mode && (r.back = -1);
            break;
          }
          for (r.back = 0; C = (D = r.lencode[b & (1 << r.lenbits) - 1]) >>> 16 & 255, P = 65535 & D, !((O = D >>> 24) <= w);) {
            if (0 === v) break e;
            v--, b += d[m++] << w, w += 8;
          }
          if (C && 0 == (240 & C)) {
            for (R = O, j = C, L = P; C = (D = r.lencode[L + ((b & (1 << R + j) - 1) >> R)]) >>> 16 & 255, P = 65535 & D, !(R + (O = D >>> 24) <= w);) {
              if (0 === v) break e;
              v--, b += d[m++] << w, w += 8;
            }
            b >>>= R, w -= R, r.back += R;
          }
          if (b >>>= O, w -= O, r.back += O, r.length = P, 0 === C) {
            r.mode = 26;
            break;
          }
          if (32 & C) {
            r.back = -1, r.mode = 12;
            break;
          }
          if (64 & C) {
            e.msg = "invalid literal/length code", r.mode = 30;
            break;
          }
          r.extra = 15 & C, r.mode = 22;
        case 22:
          if (r.extra) {
            for ($ = r.extra; w < $;) {
              if (0 === v) break e;
              v--, b += d[m++] << w, w += 8;
            }
            r.length += b & (1 << r.extra) - 1, b >>>= r.extra, w -= r.extra, r.back += r.extra;
          }
          r.was = r.length, r.mode = 23;
        case 23:
          for (; C = (D = r.distcode[b & (1 << r.distbits) - 1]) >>> 16 & 255, P = 65535 & D, !((O = D >>> 24) <= w);) {
            if (0 === v) break e;
            v--, b += d[m++] << w, w += 8;
          }
          if (0 == (240 & C)) {
            for (R = O, j = C, L = P; C = (D = r.distcode[L + ((b & (1 << R + j) - 1) >> R)]) >>> 16 & 255, P = 65535 & D, !(R + (O = D >>> 24) <= w);) {
              if (0 === v) break e;
              v--, b += d[m++] << w, w += 8;
            }
            b >>>= R, w -= R, r.back += R;
          }
          if (b >>>= O, w -= O, r.back += O, 64 & C) {
            e.msg = "invalid distance code", r.mode = 30;
            break;
          }
          r.offset = P, r.extra = 15 & C, r.mode = 24;
        case 24:
          if (r.extra) {
            for ($ = r.extra; w < $;) {
              if (0 === v) break e;
              v--, b += d[m++] << w, w += 8;
            }
            r.offset += b & (1 << r.extra) - 1, b >>>= r.extra, w -= r.extra, r.back += r.extra;
          }
          if (r.offset > r.dmax) {
            e.msg = "invalid distance too far back", r.mode = 30;
            break;
          }
          r.mode = 25;
        case 25:
          if (0 === y) break e;
          if (I = k - y, r.offset > I) {
            if ((I = r.offset - I) > r.whave && r.sane) {
              e.msg = "invalid distance too far back", r.mode = 30;
              break;
            }
            A = I > r.wnext ? (I -= r.wnext, r.wsize - I) : r.wnext - I, I > r.length && (I = r.length), T = r.window;
          } else T = p, A = _ - r.offset, I = r.length;
          for (y < I && (I = y), y -= I, r.length -= I; p[_++] = T[A++], --I;);
          0 === r.length && (r.mode = 21);
          break;
        case 26:
          if (0 === y) break e;
          p[_++] = r.length, y--, r.mode = 21;
          break;
        case 27:
          if (r.wrap) {
            for (; w < 32;) {
              if (0 === v) break e;
              v--, b |= d[m++] << w, w += 8;
            }
            if (k -= y, e.total_out += k, r.total += k, k && (e.adler = r.check = r.flags ? i(r.check, p, k, _ - k) : o(r.check, p, k, _ - k)), k = y, (r.flags ? b : g(b)) !== r.check) {
              e.msg = "incorrect data check", r.mode = 30;
              break;
            }
            w = b = 0;
          }
          r.mode = 28;
        case 28:
          if (r.wrap && r.flags) {
            for (; w < 32;) {
              if (0 === v) break e;
              v--, b += d[m++] << w, w += 8;
            }
            if (b !== (4294967295 & r.total)) {
              e.msg = "incorrect length check", r.mode = 30;
              break;
            }
            w = b = 0;
          }
          r.mode = 29;
        case 29:
          U = 1;
          break e;
        case 30:
          U = -3;
          break e;
        case 31:
          return -4;
        default:
          return f;
      }
      return e.next_out = _, e.avail_out = y, e.next_in = m, e.avail_in = v, r.hold = b, r.bits = w, (r.wsize || k !== e.avail_out && r.mode < 30 && (r.mode < 27 || 4 !== t)) && E(e, e.output, e.next_out, k - e.avail_out) ? (r.mode = 31, -4) : (S -= e.avail_in, k -= e.avail_out, e.total_in += S, e.total_out += k, r.total += k, r.wrap && k && (e.adler = r.check = r.flags ? i(r.check, p, k, e.next_out - k) : o(r.check, p, k, e.next_out - k)), e.data_type = r.bits + (r.last ? 64 : 0) + (12 === r.mode ? 128 : 0) + (20 === r.mode || 15 === r.mode ? 256 : 0), (0 == S && 0 === k || 4 === t) && U === l && (U = -5), U);
    }, r.inflateEnd = function(e) {
      if (!e || !e.state) return f;
      var t = e.state;
      return t.window && (t.window = null), e.state = null, l;
    }, r.inflateGetHeader = function(e, t) {
      var r;
      return e && e.state ? 0 == (2 & (r = e.state).wrap) ? f : ((r.head = t).done = !1, l) : f;
    }, r.inflateSetDictionary = function(e, t) {
      var r,
        n = t.length;
      return e && e.state ? 0 !== (r = e.state).wrap && 11 !== r.mode ? f : 11 === r.mode && o(1, t, n, 0) !== r.check ? -3 : E(e, t, n, n) ? (r.mode = 31, -4) : (r.havedict = 1, l) : f;
    }, r.inflateInfo = "pako inflate (from Nodeca project)";
  }, {
    "../utils/common": 41,
    "./adler32": 43,
    "./crc32": 45,
    "./inffast": 48,
    "./inftrees": 50
  }],
  50: [function(e, t, r) {
    var n = e("../utils/common"),
      o = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0],
      i = [16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78],
      s = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0],
      a = [16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64];
    t.exports = function(e, t, r, u, c, l, f, h) {
      var d,
        p,
        g,
        m,
        _,
        v,
        y,
        b,
        w,
        S = h.bits,
        k = 0,
        x = 0,
        E = 0,
        I = 0,
        A = 0,
        T = 0,
        O = 0,
        C = 0,
        P = 0,
        R = 0,
        j = null,
        L = 0,
        B = new n.Buf16(16),
        U = new n.Buf16(16),
        z = null,
        $ = 0;
      for (k = 0; k <= 15; k++) B[k] = 0;
      for (x = 0; x < u; x++) B[t[r + x]]++;
      for (A = S, I = 15; 1 <= I && 0 === B[I]; I--);
      if (I < A && (A = I), 0 === I) return c[l++] = 20971520, c[l++] = 20971520, h.bits = 1, 0;
      for (E = 1; E < I && 0 === B[E]; E++);
      for (A < E && (A = E), k = C = 1; k <= 15; k++)
        if (C <<= 1, (C -= B[k]) < 0) return -1;
      if (0 < C && (0 === e || 1 !== I)) return -1;
      for (U[1] = 0, k = 1; k < 15; k++) U[k + 1] = U[k] + B[k];
      for (x = 0; x < u; x++) 0 !== t[r + x] && (f[U[t[r + x]]++] = x);
      if (v = 0 === e ? (j = z = f, 19) : 1 === e ? (j = o, L -= 257, z = i, $ -= 257, 256) : (j = s, z = a, -1), k = E, _ = l, O = x = R = 0, g = -1, m = (P = 1 << (T = A)) - 1, 1 === e && 852 < P || 2 === e && 592 < P) return 1;
      for (;;) {
        for (y = k - O, w = f[x] < v ? (b = 0, f[x]) : f[x] > v ? (b = z[$ + f[x]], j[L + f[x]]) : (b = 96, 0), d = 1 << k - O, E = p = 1 << T; c[_ + (R >> O) + (p -= d)] = y << 24 | b << 16 | w | 0, 0 !== p;);
        for (d = 1 << k - 1; R & d;) d >>= 1;
        if (0 !== d ? (R &= d - 1, R += d) : R = 0, x++, 0 == --B[k]) {
          if (k === I) break;
          k = t[r + f[x]];
        }
        if (A < k && (R & m) !== g) {
          for (0 === O && (O = A), _ += E, C = 1 << (T = k - O); T + O < I && !((C -= B[T + O]) <= 0);) T++, C <<= 1;
          if (P += 1 << T, 1 === e && 852 < P || 2 === e && 592 < P) return 1;
          c[g = R & m] = A << 24 | T << 16 | _ - l | 0;
        }
      }
      return 0 !== R && (c[_ + R] = k - O << 24 | 64 << 16 | 0), h.bits = A, 0;
    };
  }, {
    "../utils/common": 41
  }],
  51: [function(e, t, r) {
    t.exports = {
      2: "need dictionary",
      1: "stream end",
      0: "",
      "-1": "file error",
      "-2": "stream error",
      "-3": "data error",
      "-4": "insufficient memory",
      "-5": "buffer error",
      "-6": "incompatible version"
    };
  }, {}],
  52: [function(e, t, r) {
    var n = e("../utils/common"),
      o = 0,
      i = 1;

    function s(e) {
      for (var t = e.length; 0 <= --t;) e[t] = 0;
    }
    var a = 0,
      u = 29,
      c = 256,
      l = c + 1 + u,
      f = 30,
      h = 19,
      d = 2 * l + 1,
      p = 15,
      g = 16,
      m = 7,
      _ = 256,
      v = 16,
      y = 17,
      b = 18,
      w = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0],
      S = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13],
      k = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7],
      x = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15],
      E = new Array(2 * (l + 2));
    s(E);
    var I = new Array(2 * f);
    s(I);
    var A = new Array(512);
    s(A);
    var T = new Array(256);
    s(T);
    var O = new Array(u);
    s(O);
    var C,
      P,
      R,
      j = new Array(f);

    function L(e, t, r, n, o) {
      this.static_tree = e, this.extra_bits = t, this.extra_base = r, this.elems = n, this.max_length = o, this.has_stree = e && e.length;
    }

    function B(e, t) {
      this.dyn_tree = e, this.max_code = 0, this.stat_desc = t;
    }

    function U(e) {
      return e < 256 ? A[e] : A[256 + (e >>> 7)];
    }

    function z(e, t) {
      e.pending_buf[e.pending++] = 255 & t, e.pending_buf[e.pending++] = t >>> 8 & 255;
    }

    function $(e, t, r) {
      e.bi_valid > g - r ? (e.bi_buf |= t << e.bi_valid & 65535, z(e, e.bi_buf), e.bi_buf = t >> g - e.bi_valid, e.bi_valid += r - g) : (e.bi_buf |= t << e.bi_valid & 65535, e.bi_valid += r);
    }

    function D(e, t, r) {
      $(e, r[2 * t], r[2 * t + 1]);
    }

    function F(e, t) {
      for (var r = 0; r |= 1 & e, e >>>= 1, r <<= 1, 0 < --t;);
      return r >>> 1;
    }

    function N(e, t, r) {
      var n,
        o,
        i = new Array(p + 1),
        s = 0;
      for (n = 1; n <= p; n++) i[n] = s = s + r[n - 1] << 1;
      for (o = 0; o <= t; o++) {
        var a = e[2 * o + 1];
        0 !== a && (e[2 * o] = F(i[a]++, a));
      }
    }

    function M(e) {
      var t;
      for (t = 0; t < l; t++) e.dyn_ltree[2 * t] = 0;
      for (t = 0; t < f; t++) e.dyn_dtree[2 * t] = 0;
      for (t = 0; t < h; t++) e.bl_tree[2 * t] = 0;
      e.dyn_ltree[2 * _] = 1, e.opt_len = e.static_len = 0, e.last_lit = e.matches = 0;
    }

    function q(e) {
      8 < e.bi_valid ? z(e, e.bi_buf) : 0 < e.bi_valid && (e.pending_buf[e.pending++] = e.bi_buf), e.bi_buf = 0, e.bi_valid = 0;
    }

    function W(e, t, r, n) {
      var o = 2 * t,
        i = 2 * r;
      return e[o] < e[i] || e[o] === e[i] && n[t] <= n[r];
    }

    function H(e, t, r) {
      for (var n = e.heap[r], o = r << 1; o <= e.heap_len && (o < e.heap_len && W(t, e.heap[o + 1], e.heap[o], e.depth) && o++, !W(t, n, e.heap[o], e.depth));) e.heap[r] = e.heap[o], r = o, o <<= 1;
      e.heap[r] = n;
    }

    function V(e, t, r) {
      var n,
        o,
        i,
        s,
        a = 0;
      if (0 !== e.last_lit)
        for (; n = e.pending_buf[e.d_buf + 2 * a] << 8 | e.pending_buf[e.d_buf + 2 * a + 1], o = e.pending_buf[e.l_buf + a], a++, 0 === n ? D(e, o, t) : (D(e, (i = T[o]) + c + 1, t), 0 !== (s = w[i]) && $(e, o -= O[i], s), D(e, i = U(--n), r), 0 !== (s = S[i]) && $(e, n -= j[i], s)), a < e.last_lit;);
      D(e, _, t);
    }

    function K(e, t) {
      var r,
        n,
        o,
        i = t.dyn_tree,
        s = t.stat_desc.static_tree,
        a = t.stat_desc.has_stree,
        u = t.stat_desc.elems,
        c = -1;
      for (e.heap_len = 0, e.heap_max = d, r = 0; r < u; r++) 0 !== i[2 * r] ? (e.heap[++e.heap_len] = c = r, e.depth[r] = 0) : i[2 * r + 1] = 0;
      for (; e.heap_len < 2;) i[2 * (o = e.heap[++e.heap_len] = c < 2 ? ++c : 0)] = 1, e.depth[o] = 0, e.opt_len--, a && (e.static_len -= s[2 * o + 1]);
      for (t.max_code = c, r = e.heap_len >> 1; 1 <= r; r--) H(e, i, r);
      for (o = u; r = e.heap[1], e.heap[1] = e.heap[e.heap_len--], H(e, i, 1), n = e.heap[1], e.heap[--e.heap_max] = r, e.heap[--e.heap_max] = n, i[2 * o] = i[2 * r] + i[2 * n], e.depth[o] = (e.depth[r] >= e.depth[n] ? e.depth[r] : e.depth[n]) + 1, i[2 * r + 1] = i[2 * n + 1] = o, e.heap[1] = o++, H(e, i, 1), 2 <= e.heap_len;);
      e.heap[--e.heap_max] = e.heap[1],
        function(e, t) {
          var r,
            n,
            o,
            i,
            s,
            a,
            u = t.dyn_tree,
            c = t.max_code,
            l = t.stat_desc.static_tree,
            f = t.stat_desc.has_stree,
            h = t.stat_desc.extra_bits,
            g = t.stat_desc.extra_base,
            m = t.stat_desc.max_length,
            _ = 0;
          for (i = 0; i <= p; i++) e.bl_count[i] = 0;
          for (u[2 * e.heap[e.heap_max] + 1] = 0, r = e.heap_max + 1; r < d; r++) m < (i = u[2 * u[2 * (n = e.heap[r]) + 1] + 1] + 1) && (i = m, _++), u[2 * n + 1] = i, c < n || (e.bl_count[i]++, s = 0, g <= n && (s = h[n - g]), a = u[2 * n], e.opt_len += a * (i + s), f && (e.static_len += a * (l[2 * n + 1] + s)));
          if (0 !== _) {
            do {
              for (i = m - 1; 0 === e.bl_count[i];) i--;
              e.bl_count[i]--, e.bl_count[i + 1] += 2, e.bl_count[m]--, _ -= 2;
            } while (0 < _);
            for (i = m; 0 !== i; i--)
              for (n = e.bl_count[i]; 0 !== n;) c < (o = e.heap[--r]) || (u[2 * o + 1] !== i && (e.opt_len += (i - u[2 * o + 1]) * u[2 * o], u[2 * o + 1] = i), n--);
          }
        }(e, t), N(i, c, e.bl_count);
    }

    function Z(e, t, r) {
      var n,
        o,
        i = -1,
        s = t[1],
        a = 0,
        u = 7,
        c = 4;
      for (0 === s && (u = 138, c = 3), t[2 * (r + 1) + 1] = 65535, n = 0; n <= r; n++) o = s, s = t[2 * (n + 1) + 1], ++a < u && o === s || (a < c ? e.bl_tree[2 * o] += a : 0 !== o ? (o !== i && e.bl_tree[2 * o]++, e.bl_tree[2 * v]++) : a <= 10 ? e.bl_tree[2 * y]++ : e.bl_tree[2 * b]++, i = o, c = (a = 0) === s ? (u = 138, 3) : o === s ? (u = 6, 3) : (u = 7, 4));
    }

    function J(e, t, r) {
      var n,
        o,
        i = -1,
        s = t[1],
        a = 0,
        u = 7,
        c = 4;
      for (0 === s && (u = 138, c = 3), n = 0; n <= r; n++)
        if (o = s, s = t[2 * (n + 1) + 1], !(++a < u && o === s)) {
          if (a < c)
            for (; D(e, o, e.bl_tree), 0 != --a;);
          else 0 !== o ? (o !== i && (D(e, o, e.bl_tree), a--), D(e, v, e.bl_tree), $(e, a - 3, 2)) : a <= 10 ? (D(e, y, e.bl_tree), $(e, a - 3, 3)) : (D(e, b, e.bl_tree), $(e, a - 11, 7));
          i = o, c = (a = 0) === s ? (u = 138, 3) : o === s ? (u = 6, 3) : (u = 7, 4);
        }
    }
    s(j);
    var G = !1;

    function Y(e, t, r, o) {
      var i, s, u, c;
      $(e, (a << 1) + (o ? 1 : 0), 3), s = t, u = r, c = !0, q(i = e), c && (z(i, u), z(i, ~u)), n.arraySet(i.pending_buf, i.window, s, u, i.pending), i.pending += u;
    }
    r._tr_init = function(e) {
      G || (function() {
        var e,
          t,
          r,
          n,
          o,
          i = new Array(p + 1);
        for (n = r = 0; n < u - 1; n++)
          for (O[n] = r, e = 0; e < 1 << w[n]; e++) T[r++] = n;
        for (T[r - 1] = n, n = o = 0; n < 16; n++)
          for (j[n] = o, e = 0; e < 1 << S[n]; e++) A[o++] = n;
        for (o >>= 7; n < f; n++)
          for (j[n] = o << 7, e = 0; e < 1 << S[n] - 7; e++) A[256 + o++] = n;
        for (t = 0; t <= p; t++) i[t] = 0;
        for (e = 0; e <= 143;) E[2 * e + 1] = 8, e++, i[8]++;
        for (; e <= 255;) E[2 * e + 1] = 9, e++, i[9]++;
        for (; e <= 279;) E[2 * e + 1] = 7, e++, i[7]++;
        for (; e <= 287;) E[2 * e + 1] = 8, e++, i[8]++;
        for (N(E, l + 1, i), e = 0; e < f; e++) I[2 * e + 1] = 5, I[2 * e] = F(e, 5);
        C = new L(E, w, c + 1, l, p), P = new L(I, S, 0, f, p), R = new L(new Array(0), k, 0, h, m);
      }(), G = !0), e.l_desc = new B(e.dyn_ltree, C), e.d_desc = new B(e.dyn_dtree, P), e.bl_desc = new B(e.bl_tree, R), e.bi_buf = 0, e.bi_valid = 0, M(e);
    }, r._tr_stored_block = Y, r._tr_flush_block = function(e, t, r, n) {
      var s,
        a,
        u = 0;
      0 < e.level ? (2 === e.strm.data_type && (e.strm.data_type = function(e) {
        var t,
          r = 4093624447;
        for (t = 0; t <= 31; t++, r >>>= 1)
          if (1 & r && 0 !== e.dyn_ltree[2 * t]) return o;
        if (0 !== e.dyn_ltree[18] || 0 !== e.dyn_ltree[20] || 0 !== e.dyn_ltree[26]) return i;
        for (t = 32; t < c; t++)
          if (0 !== e.dyn_ltree[2 * t]) return i;
        return o;
      }(e)), K(e, e.l_desc), K(e, e.d_desc), u = function(e) {
        var t;
        for (Z(e, e.dyn_ltree, e.l_desc.max_code), Z(e, e.dyn_dtree, e.d_desc.max_code), K(e, e.bl_desc), t = h - 1; 3 <= t && 0 === e.bl_tree[2 * x[t] + 1]; t--);
        return e.opt_len += 3 * (t + 1) + 5 + 5 + 4, t;
      }(e), s = e.opt_len + 3 + 7 >>> 3, (a = e.static_len + 3 + 7 >>> 3) <= s && (s = a)) : s = a = r + 5, r + 4 <= s && -1 !== t ? Y(e, t, r, n) : 4 === e.strategy || a === s ? ($(e, 2 + (n ? 1 : 0), 3), V(e, E, I)) : ($(e, 4 + (n ? 1 : 0), 3), function(e, t, r, n) {
        var o;
        for ($(e, t - 257, 5), $(e, r - 1, 5), $(e, n - 4, 4), o = 0; o < n; o++) $(e, e.bl_tree[2 * x[o] + 1], 3);
        J(e, e.dyn_ltree, t - 1), J(e, e.dyn_dtree, r - 1);
      }(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, u + 1), V(e, e.dyn_ltree, e.dyn_dtree)), M(e), n && q(e);
    }, r._tr_tally = function(e, t, r) {
      return e.pending_buf[e.d_buf + 2 * e.last_lit] = t >>> 8 & 255, e.pending_buf[e.d_buf + 2 * e.last_lit + 1] = 255 & t, e.pending_buf[e.l_buf + e.last_lit] = 255 & r, e.last_lit++, 0 === t ? e.dyn_ltree[2 * r]++ : (e.matches++, t--, e.dyn_ltree[2 * (T[r] + c + 1)]++, e.dyn_dtree[2 * U(t)]++), e.last_lit === e.lit_bufsize - 1;
    }, r._tr_align = function(e) {
      var t;
      $(e, 2, 3), D(e, _, E), 16 === (t = e).bi_valid ? (z(t, t.bi_buf), t.bi_buf = 0, t.bi_valid = 0) : 8 <= t.bi_valid && (t.pending_buf[t.pending++] = 255 & t.bi_buf, t.bi_buf >>= 8, t.bi_valid -= 8);
    };
  }, {
    "../utils/common": 41
  }],
  53: [function(e, t, r) {
    t.exports = function() {
      this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
    };
  }, {}],
  54: [function(e, t, r) {
    (function(e) {
      ! function(e, t) {
        if (!e.setImmediate) {
          var r,
            n,
            o,
            i,
            s = 1,
            a = {},
            u = !1,
            c = e.document,
            l = Object.getPrototypeOf && Object.getPrototypeOf(e);
          l = l && l.setTimeout ? l : e, r = "[object process]" === {}.toString.call(e.process) ? function(e) {
            process.nextTick(function() {
              h(e);
            });
          } : function() {
            if (e.postMessage && !e.importScripts) {
              var t = !0,
                r = e.onmessage;
              return e.onmessage = function() {
                t = !1;
              }, e.postMessage("", "*"), e.onmessage = r, t;
            }
          }() ? (i = "setImmediate$" + Math.random() + "$", e.addEventListener ? e.addEventListener("message", d, !1) : e.attachEvent("onmessage", d), function(t) {
            e.postMessage(i + t, "*");
          }) : e.MessageChannel ? ((o = new MessageChannel()).port1.onmessage = function(e) {
            h(e.data);
          }, function(e) {
            o.port2.postMessage(e);
          }) : c && "onreadystatechange" in c.createElement("script") ? (n = c.documentElement, function(e) {
            var t = c.createElement("script");
            t.onreadystatechange = function() {
              h(e), t.onreadystatechange = null, n.removeChild(t), t = null;
            }, n.appendChild(t);
          }) : function(e) {
            setTimeout(h, 0, e);
          }, l.setImmediate = function(e) {
            "function" != typeof e && (e = new Function("" + e));
            for (var t = new Array(arguments.length - 1), n = 0; n < t.length; n++) t[n] = arguments[n + 1];
            var o = {
              callback: e,
              args: t
            };
            return a[s] = o, r(s), s++;
          }, l.clearImmediate = f;
        }

        function f(e) {
          delete a[e];
        }

        function h(e) {
          if (u) setTimeout(h, 0, e);
          else {
            var r = a[e];
            if (r) {
              u = !0;
              try {
                ! function(e) {
                  var r = e.callback,
                    n = e.args;
                  switch (n.length) {
                    case 0:
                      r();
                      break;
                    case 1:
                      r(n[0]);
                      break;
                    case 2:
                      r(n[0], n[1]);
                      break;
                    case 3:
                      r(n[0], n[1], n[2]);
                      break;
                    default:
                      r.apply(t, n);
                  }
                }(r);
              } finally {
                f(e), u = !1;
              }
            }
          }
        }

        function d(t) {
          t.source === e && "string" == typeof t.data && 0 === t.data.indexOf(i) && h(+t.data.slice(i.length));
        }
      }("undefined" == typeof self ? void 0 === e ? this : e : self);
    }).call(this, void 0 !== ra ? ra : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
  }, {}]
}, {}, [10])(10));
var Kb = function Kb(e, t) {
    var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !1;
    var n = r ? function(e) {
      return Cn(e, !0);
    }(e) : On(e);
    if ("undefined" == typeof window) return n;
    var o = window.__uniSSR;
    if (!o) return n;
    var i = di() ? "data" : "globalData";
    return function(e) {
      var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
      if (!e) throw new Error((t ? "shallowSsrRef" : "ssrRef") + ": You must provide a key.");
    }(t, r), _(o[i], t) && (n.value = o[i][t], "data" === i && delete o[i][t]), n;
  },
  Zb = {
    en: {
      "uniCloud.component.add.success": "Success",
      "uniCloud.component.update.success": "Success",
      "uniCloud.component.remove.showModal.title": "Tips",
      "uniCloud.component.remove.showModal.content": "是否删除该数据"
    },
    es: {
      "uniCloud.component.add.success": "新增成功",
      "uniCloud.component.update.success": "修改成功",
      "uniCloud.component.remove.showModal.title": "提示",
      "uniCloud.component.remove.showModal.content": "是否删除该数据"
    },
    fr: {
      "uniCloud.component.add.success": "新增成功",
      "uniCloud.component.update.success": "修改成功",
      "uniCloud.component.remove.showModal.title": "提示",
      "uniCloud.component.remove.showModal.content": "是否删除该数据"
    },
    "zh-Hans": {
      "uniCloud.component.add.success": "新增成功",
      "uniCloud.component.update.success": "修改成功",
      "uniCloud.component.remove.showModal.title": "提示",
      "uniCloud.component.remove.showModal.content": "是否删除该数据"
    },
    "zh-Hant": {
      "uniCloud.component.add.success": "新增成功",
      "uniCloud.component.update.success": "修改成功",
      "uniCloud.component.remove.showModal.title": "提示",
      "uniCloud.component.remove.showModal.content": "是否刪除數據"
    }
  };
exports.JSZip = Vb, exports.TransformStream = gb, exports.WritableStream = Hv, exports._ = aa, exports._export_sfc = function(e, t) {
  var r = e.__vccOpts || e;
  var _iterator18 = _createForOfIteratorHelper2(t),
    _step18;
  try {
    for (_iterator18.s(); !(_step18 = _iterator18.n()).done;) {
      var _step18$value = _slicedToArray2(_step18.value, 2),
        _n65 = _step18$value[0],
        _o46 = _step18$value[1];
      r[_n65] = _o46;
    }
  } catch (err) {
    err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
    _iterator18.e(err);
  } finally {
    _iterator18.f();
  }
  return r;
}, exports.b = Xf, exports.chunk = function(e, t, r) {
  t = (r ? ku(e, t, r) : void 0 === t) ? 1 : Hc(Ua(t), 0);
  var n = null == e ? 0 : e.length;
  if (!n || t < 1) return [];
  for (var o = 0, i = 0, s = Array(Wc(n / t)); o < n;) s[i++] = Pc(e, o, o += t);
  return s;
}, exports.computed = xi, exports.createSSRApp = ps, exports.customAlphabet = function(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 21;
  return function() {
    var r = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : t;
    var n = "",
      o = 0 | r;
    for (; o--;) n += e[Math.random() * e.length | 0];
    return n;
  };
}, exports.defineComponent = function(e, t) {
  return w(e) ? function() {
    return p({
      name: e.name
    }, t, {
      setup: e
    });
  }() : e;
}, exports.e = function(e) {
  for (var _len24 = arguments.length, t = new Array(_len24 > 1 ? _len24 - 1 : 0), _key24 = 1; _key24 < _len24; _key24++) {
    t[_key24 - 1] = arguments[_key24];
  }
  return p.apply(void 0, [e].concat(t));
}, exports.every = Ql, exports.f = function(e, t) {
  return function(e, t) {
    var r;
    if (v(e) || S(e)) {
      r = new Array(e.length);
      for (var _n66 = 0, _o47 = e.length; _n66 < _o47; _n66++) r[_n66] = t(e[_n66], _n66, _n66);
    } else if ("number" == typeof e) {
      r = new Array(e);
      for (var _n67 = 0; _n67 < e; _n67++) r[_n67] = t(_n67 + 1, _n67, _n67);
    } else if (x(e)) {
      if (e[Symbol.iterator]) r = Array.from(e, function(e, r) {
        return t(e, r, r);
      });
      else {
        var _n68 = Object.keys(e);
        r = new Array(_n68.length);
        for (var _o48 = 0, _i23 = _n68.length; _o48 < _i23; _o48++) {
          var _i24 = _n68[_o48];
          r[_o48] = t(e[_i24], _i24, _o48);
        }
      }
    } else r = [];
    return r;
  }(e, t);
}, exports.filter = function(e, t) {
  return (Sa(e) ? Yc : Xl)(e, $l(t));
}, exports.findLastIndex = function(e, t, r) {
  var n = null == e ? 0 : e.length;
  if (!n) return -1;
  var o = n - 1;
  return void 0 !== r && (o = Ua(r), o = r < 0 ? ef(n + o, 0) : tf(o, n - 1)), cu(e, $l(t), o, !0);
}, exports.flatMap = function(e, t) {
  return xc(nf(e, t), 1);
}, exports.fromPairs = function(e) {
  for (var t = -1, r = null == e ? 0 : e.length, n = {}; ++t < r;) {
    var o = e[t];
    n[o[0]] = o[1];
  }
  return n;
}, exports.getCurrentInstance = di, exports.inRange = function(e, t, r) {
  return t = Ba(t), void 0 === r ? (r = t, t = 0) : r = Ba(r),
    function(e, t, r) {
      return e >= af(t, r) && e < sf(t, r);
    }(e = La(e), t, r);
}, exports.includes = ff, exports.index = ar, exports.initVueI18n = function(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var r = arguments.length > 2 ? arguments[2] : undefined;
  var n = arguments.length > 3 ? arguments[3] : undefined;
  if ("string" != typeof e) {
    var _r53 = [t, e];
    e = _r53[0], t = _r53[1];
  }
  "string" != typeof e && (e = void 0 !== ar && ar.getLocale ? ar.getLocale() : "undefined" != typeof global && global.getLocale ? global.getLocale() : "en"), "string" != typeof r && (r = "undefined" != typeof __uniConfig && __uniConfig.fallbackLocale || "en");
  var o = new _e({
    locale: e,
    fallbackLocale: r,
    messages: t,
    watcher: n
  });
  var _i25 = function i(e, t) {
    if ("function" != typeof getApp) _i25 = function i(e, t) {
      return o.t(e, t);
    };
    else {
      var _e96 = !1;
      _i25 = function i(t, r) {
        var n = getApp().$vm;
        return n && (n.$locale, _e96 || (_e96 = !0, function(e, t) {
          e.$watchLocale ? e.$watchLocale(function(e) {
            t.setLocale(e);
          }) : e.$watch(function() {
            return e.$locale;
          }, function(e) {
            t.setLocale(e);
          });
        }(n, o))), o.t(t, r);
      };
    }
    return _i25(e, t);
  };
  return {
    i18n: o,
    f: function f(e, t, r) {
      return o.f(e, t, r);
    },
    t: function t(e, _t88) {
      return _i25(e, _t88);
    },
    add: function add(e, t) {
      var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !0;
      return o.add(e, t, r);
    },
    watch: function watch(e) {
      return o.watchLocale(e);
    },
    getLocale: function getLocale() {
      return o.getLocale();
    },
    setLocale: function setLocale(e) {
      return o.setLocale(e);
    }
  };
}, exports.inject = yo, exports.isArray = Sa, exports.isEmpty = function(e) {
  if (null == e) return !0;
  if (Su(e) && (Sa(e) || "string" == typeof e || "function" == typeof e.splice || Bu(e) || qu(e) || Pu(e))) return !e.length;
  var t = pl(e);
  if ("[object Map]" == t || "[object Set]" == t) return !e.size;
  if (Eu(e)) return !Ju(e).length;
  for (var r in e)
    if (hf.call(e, r)) return !1;
  return !0;
}, exports.isFunction = $a, exports.isInteger = df, exports.isMatch = function(e, t) {
  return e === t || Cl(e, t, Rl(t));
}, exports.isNil = mf, exports.isNumber = pf, exports.isObject = Oa, exports.isSafeInteger = _f, exports.isString = uf, exports.map = nf, exports.max = function(e) {
  return e && e.length ? function(e, t, r) {
    for (var n = -1, o = e.length; ++n < o;) {
      var i = e[n],
        s = t(i);
      if (null != s && (void 0 === a ? s == s && !ba(s) : r(s, a))) var a = s,
        u = i;
    }
    return u;
  }(e, za, of) : void 0;
}, exports.merge = yf, exports.messages = Zb, exports.n = function() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : new Uint8Array();
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
  Bh[0] = 4294967295 ^ t;
  var _iterator19 = _createForOfIteratorHelper2(e),
    _step19;
  try {
    for (_iterator19.s(); !(_step19 = _iterator19.n()).done;) {
      var r = _step19.value;
      Bh[0] = Uh[255 & (Bh[0] ^ r)] ^ Bh[0] >>> 8;
    }
  } catch (err) {
    err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
    _iterator19.e(err);
  } finally {
    _iterator19.f();
  }
  return (4294967295 ^ Bh[0]) >>> 0;
}, exports.n$1 = function(e) {
  return V(e);
}, exports.nanoid = function() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 21;
  var t = "",
    r = 0 | e;
  for (; r--;) t += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
  return t;
}, exports.nextTick$1 = Zn, exports.o = function(e, t) {
  return fs(e, t);
}, exports.omitBy = function(e, t) {
  return wf(e, function(e) {
    if ("function" != typeof e) throw new TypeError("Expected a function");
    return function() {
      var t = arguments;
      switch (t.length) {
        case 0:
          return !e.call(this);
        case 1:
          return !e.call(this, t[0]);
        case 2:
          return !e.call(this, t[0], t[1]);
        case 3:
          return !e.call(this, t[0], t[1], t[2]);
      }
      return !e.apply(this, t);
    };
  }($l(t)));
}, exports.onBeforeMount = Io, exports.onBeforeUnmount = Co, exports.onMounted = Ao, exports.onUnmounted = Po, exports.orderBy = function(e, t, r, n) {
  return null == e ? [] : (Sa(t) || (t = null == t ? [] : [t]), Sa(r = n ? void 0 : r) || (r = null == r ? [] : [r]), kf(e, t, r));
}, exports.p = function(e) {
  return function(e) {
    var _di = di(),
      t = _di.uid,
      r = _di.__counter;
    return t + "," + ((ss[t] || (ss[t] = [])).push(ui(e)) - 1) + "," + r;
  }(e);
}, exports.parseInt = If, exports.pickBy = wf, exports.provide = vo, exports.r = function(e, t, r) {
  return ds(e, t, r);
}, exports.reactive = gn, exports.ref = On, exports.resolveComponent = function(e, t) {
  return function(e, t) {
    var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !0;
    var n = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !1;
    var o = io || hi;
    if (o) {
      var _r54 = o.type;
      if ("components" === e) {
        var _e97 = function(e) {
          var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !0;
          return w(e) ? e.displayName || e.name : e.name || t && e.__name;
        }(_r54, !1);
        if (_e97 && (_e97 === t || _e97 === j(t) || _e97 === U(j(t)))) return _r54;
      }
      var _i26 = ao(o[e] || _r54[e], t) || ao(o.appContext[e], t);
      return !_i26 && n ? _r54 : _i26;
    }
  }("components", e, !0, t) || e;
}, exports.s = function(e) {
  return ls(e);
}, exports.serial = qb, exports.set = function(e, t, r) {
  return null == e ? e : bf(e, t, r);
}, exports.shallowSsrRef = function(e, t) {
  return Kb(e, t, !0);
}, exports.some = function(e, t, r) {
  var n = Sa(e) ? vl : Af;
  return r && ku(e, t, r) && (t = void 0), n(e, $l(t));
}, exports.sortedIndex = function(e, t) {
  return Cf(e, t);
}, exports.sr = function(e, t, r) {
  return function(e, t) {
    var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    var _di2 = di(),
      n = _di2.$templateRefs;
    n.push({
      i: t,
      r: e,
      k: r.k,
      f: r.f
    });
  }(e, t, r);
}, exports.ssrRef = function(e, t) {
  return Kb(e, t);
}, exports.sumBy = Pf, exports.t = function() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : new Uint8Array();
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 25443;
  jh[0] = t;
  var _iterator20 = _createForOfIteratorHelper2(e),
    _step20;
  try {
    for (_iterator20.s(); !(_step20 = _iterator20.n()).done;) {
      var r = _step20.value;
      jh[0] = Lh[255 & (jh[0] ^ r)] ^ jh[0] >>> 8;
    }
  } catch (err) {
    err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
    _iterator20.e(err);
  } finally {
    _iterator20.f();
  }
  return jh[0];
}, exports.t$1 = function(e) {
  return function(e) {
    return S(e) ? e : null == e ? "" : v(e) || x(e) && (e.toString === I || !w(e.toString)) ? JSON.stringify(e, K, 2) : String(e);
  }(e);
}, exports.take = function(e, t, r) {
  return e && e.length ? Pc(e, 0, (t = r || void 0 === t ? 1 : Ua(t)) < 0 ? 0 : t) : [];
}, exports.text_min = {}, exports.times = function(e, t) {
  if ((e = Ua(e)) < 1 || e > 9007199254740991) return [];
  var r,
    n = 4294967295,
    o = Rf(e, 4294967295);
  e -= 4294967295;
  for (var i = Iu(o, t = "function" == typeof(r = t) ? r : za); ++n < e;) t(n);
  return i;
}, exports.toInteger = Ua, exports.toPairs = Jl, exports.toSafeInteger = jf, exports.toUpper = function(e) {
  return _c(e).toUpperCase();
}, exports.tr = km, exports.trim = function(e, t, r) {
  if ((e = _c(e)) && (r || void 0 === t)) return Ta(e);
  if (!e || !(t = Ea(t))) return e;
  var n = qc(e),
    o = qc(t),
    i = function(e, t) {
      for (var r = -1, n = e.length; ++r < n && fu(t, e[r], 0) > -1;);
      return r;
    }(n, o),
    s = function(e, t) {
      for (var r = e.length; r-- && fu(t, e[r], 0) > -1;);
      return r;
    }(n, o) + 1;
  return function(e, t, r) {
    var n = e.length;
    return r = void 0 === r ? n : r, !t && r >= n ? e : Pc(e, t, r);
  }(n, i, s).join("");
}, exports.uniqWith = function(e, t) {
  return t = "function" == typeof t ? t : void 0, e && e.length ? function(e, t, r) {
    var n = -1,
      o = hu,
      i = e.length,
      s = !0,
      a = [],
      u = a;
    if (r) s = !1, o = Kl;
    else if (i >= 200) {
      var c = t ? null : Lf(e);
      if (c) return Sl(c);
      s = !1, o = yl, u = new _l();
    } else u = t ? [] : a;
    e: for (; ++n < i;) {
      var l = e[n],
        f = t ? t(l) : l;
      if (l = r || 0 !== l ? l : 0, s && f == f) {
        for (var h = u.length; h--;)
          if (u[h] === f) continue e;
        t && u.push(f), a.push(l);
      } else o(u, f, r) || (u !== a && u.push(f), a.push(l));
    }
    return a;
  }(e, void 0, t) : [];
}, exports.unref = Rn, exports.useSlots = function() {
  return function() {
    var e = di();
    return e.setupContext || (e.setupContext = Si(e));
  }().slots;
}, exports.values = cf, exports.watch = co, exports.wx$1 = sr;