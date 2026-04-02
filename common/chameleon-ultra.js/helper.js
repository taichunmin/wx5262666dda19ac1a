var _regeneratorRuntime2 = require("../../@babel/runtime/helpers/regeneratorRuntime");
var _toConsumableArray2 = require("../../@babel/runtime/helpers/toConsumableArray");
var _asyncToGenerator2 = require("../../@babel/runtime/helpers/asyncToGenerator");
var e = require("../vendor.js");
exports.middlewareCompose = function(r) {
  if (!e.isArray(r)) throw new TypeError("Middleware stack must be an array!");
  if (e.some(r, function(r) {
      return !e.isFunction(r);
    })) throw new TypeError("Middleware must be composed of functions!");
  return /*#__PURE__*/ _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee3() {
    var t,
      n,
      i,
      s,
      o,
      _args3 = arguments;
    return _regeneratorRuntime2().wrap(function _callee3$(_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          t = _args3.length > 0 && _args3[0] !== undefined ? _args3[0] : {};
          n = _args3.length > 1 ? _args3[1] : undefined;
          i = [].concat(_toConsumableArray2(r), _toConsumableArray2(e.isFunction(n) ? [n] : []));
          if (!(0 === i.length)) {
            _context3.next = 5;
            break;
          }
          return _context3.abrupt("return");
        case 5:
          s = e.times(i.length + 1, function() {
            return 0;
          }), o = /*#__PURE__*/ function() {
            var _ref2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee2(r) {
              var _e;
              return _regeneratorRuntime2().wrap(function _callee2$(_context2) {
                while (1) switch (_context2.prev = _context2.next) {
                  case 0:
                    if (!(0 !== s[r])) {
                      _context2.next = 2;
                      break;
                    }
                    throw new Error("middleware[".concat(r, "] called multiple times"));
                  case 2:
                    if (!(r >= i.length)) {
                      _context2.next = 6;
                      break;
                    }
                    s[r] = 2;
                    _context2.next = 19;
                    break;
                  case 6:
                    _context2.prev = 6;
                    s[r] = 1;
                    _context2.next = 10;
                    return i[r](t, /*#__PURE__*/ _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee() {
                      return _regeneratorRuntime2().wrap(function _callee$(_context) {
                        while (1) switch (_context.prev = _context.next) {
                          case 0:
                            _context.next = 2;
                            return o(r + 1);
                          case 2:
                            return _context.abrupt("return", _context.sent);
                          case 3:
                          case "end":
                            return _context.stop();
                        }
                      }, _callee);
                    })));
                  case 10:
                    _e = _context2.sent;
                    if (!(1 === s[r + 1])) {
                      _context2.next = 13;
                      break;
                    }
                    throw new Error("next() in middleware[".concat(r, "] should be awaited"));
                  case 13:
                    return _context2.abrupt("return", (s[r] = 2, _e));
                  case 16:
                    _context2.prev = 16;
                    _context2.t0 = _context2["catch"](6);
                    throw s[r] = 3, e.isString(_context2.t0.stack) && (_context2.t0.stack = _context2.t0.stack.replace(/at async dispatch[^\n]+\n[^\n]+\n\s*/g, "")), _context2.t0;
                  case 19:
                  case "end":
                    return _context2.stop();
                }
              }, _callee2, null, [
                [6, 16]
              ]);
            }));
            return function o(_x) {
              return _ref2.apply(this, arguments);
            };
          }();
          _context3.next = 8;
          return o(0);
        case 8:
          return _context3.abrupt("return", _context3.sent);
        case 9:
        case "end":
          return _context3.stop();
      }
    }, _callee3);
  }));
}, exports.sleep = /*#__PURE__*/ function() {
  var _ref4 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee4(e) {
    var r;
    return _regeneratorRuntime2().wrap(function _callee4$(_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          _context4.next = 2;
          return new Promise(function(t) {
            r = setTimeout(t, e);
          });
        case 2:
          void 0 !== r && (clearTimeout(r), r = void 0);
        case 3:
        case "end":
          return _context4.stop();
      }
    }, _callee4);
  }));
  return function(_x2) {
    return _ref4.apply(this, arguments);
  };
}(), exports.versionCompare = function(r, t) {
  var n = e.map([r, t], function(r, t) {
    var n = e.trim(r).match(/^(?:(\d+)[.]?)(?:(\d+)[.]?)?(?:(\d+)[.]?)?/);
    if (e.isNil(n)) throw new Error("invalid version: str".concat(t + 1, " = ").concat(r));
    return e.map(n.slice(1), function(r) {
      return e.isNil(r) ? 0 : e.toSafeInteger(r);
    });
  });
  for (var _e2 = 0; _e2 < 3; _e2++) {
    if (n[0][_e2] > n[1][_e2]) return 1;
    if (n[0][_e2] < n[1][_e2]) return -1;
  }
  return 0;
};