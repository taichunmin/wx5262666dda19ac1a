var _toConsumableArray2 = require("../../@babel/runtime/helpers/toConsumableArray");
var _createForOfIteratorHelper2 = require("../../@babel/runtime/helpers/createForOfIteratorHelper");
var _classCallCheck2 = require("../../@babel/runtime/helpers/classCallCheck");
var _createClass2 = require("../../@babel/runtime/helpers/createClass");
var e,
  t,
  r = function r(e, t, _r) {
    if (!t.has(e)) throw TypeError("Cannot " + _r);
  },
  s = function s(e, t, _s) {
    return r(e, t, "read from private field"), _s ? _s.call(e) : t.get(e);
  },
  n = function n(e, t, r) {
    if (t.has(e)) throw TypeError("Cannot add the same private member more than once");
    t instanceof WeakSet ? t.add(e) : t.set(e, r);
  };
var i = require("../vendor.js"),
  o = /*#__PURE__*/ function() {
    function o() {
      _classCallCheck2(this, o);
      n(this, e, o.defaultMaxListeners), n(this, t, new Map());
    }
    _createClass2(o, [{
      key: "emit",
      value: function emit(e) {
        var _this = this;
        var r = this.rawListeners(e);
        if (0 === r.length) return !1;
        for (var _len = arguments.length, t = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
          t[_key - 1] = arguments[_key];
        }
        var _iterator = _createForOfIteratorHelper2(r),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var _n = _step.value;
            try {
              var _e = _n.apply(null, t);
              if (!i.isFunction(null == _e ? void 0 : _e.catch)) continue;
              _e.catch(function(e) {
                e instanceof Error && _this.emit("error", e);
              });
            } catch (s) {
              this.emit("error", s);
            }
          }
        } catch (err) {
          err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
        return !0;
      }
    }, {
      key: "dispatchEvent",
      value: function dispatchEvent(e) {
        return this.emit(e.type, e), !0;
      }
    }, {
      key: "eventNames",
      value: function eventNames() {
        return _toConsumableArray2(s(this, t).keys());
      }
    }, {
      key: "getMaxListeners",
      value: function getMaxListeners() {
        return s(this, e);
      }
    }, {
      key: "listenerCount",
      value: function listenerCount(e, t) {
        var r = this.rawListeners(e);
        return void 0 === t ? r.length : i.sumBy(r, function(e) {
          return c(t, e) ? 1 : 0;
        });
      }
    }, {
      key: "listeners",
      value: function listeners(e) {
        return i.map(s(this, t).get(e), function(e) {
          var _e$listener;
          return (_e$listener = e.listener) !== null && _e$listener !== void 0 ? _e$listener : e;
        });
      }
    }, {
      key: "on",
      value: function on(r, n) {
        var _s$get;
        var i = (_s$get = s(this, t).get(r)) !== null && _s$get !== void 0 ? _s$get : [];
        if (s(this, t).has(r) || s(this, t).set(r, i), s(this, e) > 0 && i.length >= s(this, e)) throw new Error("Max listeners exceeded for event: ".concat(String(r)));
        return this.emit("newListener", r, n), i.push(n), this;
      }
    }, {
      key: "addListener",
      get: function get() {
        return this.on;
      }
    }, {
      key: "addEventListener",
      value: function addEventListener(e, t) {
        var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
        return "boolean" == typeof r && (r = {
          capture: r
        }), !0 === r.once ? this.once(e, t) : this.on(e, t);
      }
    }, {
      key: "once",
      value: function once(e, t) {
        return this.on(e, a(this, e, t));
      }
    }, {
      key: "prependListener",
      value: function prependListener(r, n) {
        var _s$get2;
        var i = (_s$get2 = s(this, t).get(r)) !== null && _s$get2 !== void 0 ? _s$get2 : [];
        if (s(this, t).has(r) || s(this, t).set(r, i), s(this, e) > 0 && i.length >= s(this, e)) throw new Error("Max listeners exceeded for event: ".concat(String(r)));
        return i.unshift(n), this.emit("newListener", r, n), this;
      }
    }, {
      key: "prependOnceListener",
      value: function prependOnceListener(e, t) {
        return this.prependListener(e, a(this, e, t));
      }
    }, {
      key: "removeAllListeners",
      value: function removeAllListeners(e) {
        if (void 0 !== e) s(this, t).delete(e);
        else {
          var _iterator2 = _createForOfIteratorHelper2(s(this, t).keys()),
            _step2;
          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              var _r2 = _step2.value;
              s(this, t).delete(_r2);
            }
          } catch (err) {
            err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
        }
        return this;
      }
    }, {
      key: "removeListener",
      value: function removeListener(e, r) {
        var _s$get3;
        var n = (_s$get3 = s(this, t).get(e)) !== null && _s$get3 !== void 0 ? _s$get3 : [],
          _o = i.findLastIndex(n, function(e) {
            return c(r, e);
          });
        return _o >= 0 && (n.splice(_o, 1), this.emit("removeListener", e, r)), this;
      }
    }, {
      key: "removeEventListener",
      value: function removeEventListener(e, t) {
        var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
        this.removeListener(e, t);
      }
    }, {
      key: "off",
      get: function get() {
        return this.removeListener;
      }
    }, {
      key: "setMaxListeners",
      value: function setMaxListeners(t) {
        var s, n, i, _o2;
        return i = t, r(s = this, n = e, "write to private field"), _o2 ? _o2.call(s, i) : n.set(s, i), this;
      }
    }, {
      key: "rawListeners",
      value: function rawListeners(e) {
        var _s$get4;
        return _toConsumableArray2((_s$get4 = s(this, t).get(e)) !== null && _s$get4 !== void 0 ? _s$get4 : []);
      }
    }]);
    return o;
  }();
e = new WeakMap(), t = new WeakMap(), o.defaultMaxListeners = 10;
var h = o;

function a(e, t, r) {
  var s = function s() {
    for (var _len2 = arguments.length, s = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
      s[_key2] = arguments[_key2];
    }
    e.removeListener(t, r), r.apply(null, s);
  };
  return s.listener = r, s;
}

function c(e, t) {
  var _e$listener2, _t$listener;
  return ((_e$listener2 = e.listener) !== null && _e$listener2 !== void 0 ? _e$listener2 : e) === ((_t$listener = t.listener) !== null && _t$listener !== void 0 ? _t$listener : t);
}
exports.EventEmitter = h;