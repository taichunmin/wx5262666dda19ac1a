var _asyncToGenerator2 = require("../../@babel/runtime/helpers/asyncToGenerator");
var _regeneratorRuntime2 = require("../../@babel/runtime/helpers/regeneratorRuntime");
var _classCallCheck2 = require("../../@babel/runtime/helpers/classCallCheck");
var _createClass2 = require("../../@babel/runtime/helpers/createClass");
var _awaitAsyncGenerator2 = require("../../@babel/runtime/helpers/awaitAsyncGenerator");
var _wrapAsyncGenerator2 = require("../../@babel/runtime/helpers/wrapAsyncGenerator");
var t,
  a,
  s,
  i,
  n = function n(t, a, s) {
    if (!a.has(t)) throw TypeError("Cannot " + s);
  },
  e = function e(t, a, s) {
    return n(t, a, "read from private field"), s ? s.call(t) : a.get(t);
  },
  r = function r(t, a, s) {
    if (a.has(t)) throw TypeError("Cannot add the same private member more than once");
    a instanceof WeakSet ? a.add(t) : a.set(t, s);
  },
  l = function l(t, a, s, i) {
    return n(t, a, "write to private field"), i ? i.call(t, s) : a.set(t, s), s;
  };
var o = Symbol.for("EventAsyncGenerator.close");
var h = /*#__PURE__*/ function(_Symbol$asyncIterator, _Symbol$asyncDispose) {
  function h(n) {
    var _this = this;
    _classCallCheck2(this, h);
    r(this, t, !1), r(this, a, null), r(this, s, void 0), r(this, i, []);
    var _h = this;
    this.onData = function(t) {
      var s, n;
      null !== e(_this, a) ? null == (n = (s = e(_this, a)).resolve) || n.call(s, t) : e(_this, i).push(t);
    }, this.onClose = function() {
      var t, s;
      null !== e(_this, a) ? null == (s = (t = e(_this, a)).resolve) || s.call(t, o) : e(_this, i).push(o), _this.finally();
    }, this.onError = function(t) {
      var s, n;
      null !== e(_this, a) ? null == (n = (s = e(_this, a)).reject) || n.call(s, t) : e(_this, i).push(t), _this.finally();
    }, l(this, s, _wrapAsyncGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee() {
      var _t;
      return _regeneratorRuntime2().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            _context.prev = 0;
            _context.next = 3;
            return _awaitAsyncGenerator2(null == n ? void 0 : n(_h));
          case 3:
            _t = void 0;
            if (!(e(_h, i).length > 0)) {
              _context.next = 8;
              break;
            }
            _t = e(_h, i).shift();
            _context.next = 13;
            break;
          case 8:
            l(_h, a, c());
            _context.next = 11;
            return _awaitAsyncGenerator2(e(_h, a).catch(function(t) {
              return t;
            }));
          case 11:
            _t = _context.sent;
            l(_h, a, null);
          case 13:
            if (!(_t === o)) {
              _context.next = 15;
              break;
            }
            return _context.abrupt("return");
          case 15:
            if (!(_t instanceof Error)) {
              _context.next = 17;
              break;
            }
            throw _t;
          case 17:
            _context.next = 19;
            return _t;
          case 19:
            _context.next = 3;
            break;
          case 21:
            _context.prev = 21;
            _context.next = 24;
            return _awaitAsyncGenerator2(_h.finally());
          case 24:
            return _context.finish(21);
          case 25:
          case "end":
            return _context.stop();
        }
      }, _callee, null, [
        [0, , 21, 25]
      ]);
    }))());
  }
  _createClass2(h, [{
    key: "next",
    value: function() {
      var _next = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee2() {
        var _e;
        var _args2 = arguments;
        return _regeneratorRuntime2().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              _context2.next = 2;
              return (_e = e(this, s)).next.apply(_e, _args2);
            case 2:
              return _context2.abrupt("return", _context2.sent);
            case 3:
            case "end":
              return _context2.stop();
          }
        }, _callee2, this);
      }));

      function next() {
        return _next.apply(this, arguments);
      }
      return next;
    }()
  }, {
    key: "return",
    value: function() {
      var _return2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee3(t) {
        var a;
        return _regeneratorRuntime2().wrap(function _callee3$(_context3) {
          while (1) switch (_context3.prev = _context3.next) {
            case 0:
              _context3.next = 2;
              return e(this, s).return(t);
            case 2:
              a = _context3.sent;
              _context3.next = 5;
              return this.finally();
            case 5:
              return _context3.abrupt("return", a);
            case 6:
            case "end":
              return _context3.stop();
          }
        }, _callee3, this);
      }));

      function _return(_x) {
        return _return2.apply(this, arguments);
      }
      return _return;
    }()
  }, {
    key: "throw",
    value: function() {
      var _throw2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee4(t) {
        var a;
        return _regeneratorRuntime2().wrap(function _callee4$(_context4) {
          while (1) switch (_context4.prev = _context4.next) {
            case 0:
              _context4.next = 2;
              return e(this, s).throw(t);
            case 2:
              a = _context4.sent;
              _context4.next = 5;
              return this.finally();
            case 5:
              return _context4.abrupt("return", a);
            case 6:
            case "end":
              return _context4.stop();
          }
        }, _callee4, this);
      }));

      function _throw(_x2) {
        return _throw2.apply(this, arguments);
      }
      return _throw;
    }()
  }, {
    key: "finally",
    value: function() {
      var _finally2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee5() {
        var a;
        return _regeneratorRuntime2().wrap(function _callee5$(_context5) {
          while (1) switch (_context5.prev = _context5.next) {
            case 0:
              _context5.t0 = e(this, t);
              if (_context5.t0) {
                _context5.next = 5;
                break;
              }
              l(this, t, !0);
              _context5.next = 5;
              return null == (a = this.removeCallback) ? void 0 : a.call(this);
            case 5:
            case "end":
              return _context5.stop();
          }
        }, _callee5, this);
      }));

      function _finally() {
        return _finally2.apply(this, arguments);
      }
      return _finally;
    }()
  }, {
    key: _Symbol$asyncIterator,
    value: function value() {
      return this;
    }
  }, {
    key: _Symbol$asyncDispose,
    value: function() {
      var _value = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee6() {
        return _regeneratorRuntime2().wrap(function _callee6$(_context6) {
          while (1) switch (_context6.prev = _context6.next) {
            case 0:
              _context6.next = 2;
              return this.finally();
            case 2:
            case "end":
              return _context6.stop();
          }
        }, _callee6, this);
      }));

      function value() {
        return _value.apply(this, arguments);
      }
      return value;
    }()
  }]);
  return h;
}(Symbol.asyncIterator, Symbol.asyncDispose);

function c() {
  var t, a;
  var s = new Promise(function() {
    for (var _len = arguments.length, s = new Array(_len), _key = 0; _key < _len; _key++) {
      s[_key] = arguments[_key];
    }
    t = s[0];
    a = s[1];
  });
  return Object.assign(s, {
    resolve: t,
    reject: a
  }), s;
}
t = new WeakMap(), a = new WeakMap(), s = new WeakMap(), i = new WeakMap(), exports.EventAsyncGenerator = h;