var _createForOfIteratorHelper2 = require("../../../@babel/runtime/helpers/createForOfIteratorHelper");
var _regeneratorRuntime2 = require("../../../@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("../../../@babel/runtime/helpers/asyncToGenerator");
var _classCallCheck2 = require("../../../@babel/runtime/helpers/classCallCheck");
var _createClass2 = require("../../../@babel/runtime/helpers/createClass");
var t,
  e,
  r,
  i,
  s,
  a,
  o,
  n,
  l,
  h,
  c = function c(t, e, r) {
    if (!e.has(t)) throw TypeError("Cannot " + r);
  },
  u = function u(t, e, r) {
    return c(t, e, "read from private field"), r ? r.call(t) : e.get(t);
  },
  d = function d(t, e, r) {
    if (e.has(t)) throw TypeError("Cannot add the same private member more than once");
    e instanceof WeakSet ? e.add(t) : e.set(t, r);
  },
  p = function p(t, e, r, i) {
    return c(t, e, "write to private field"), i ? i.call(t, r) : e.set(t, r), r;
  };
var w = require("../../vendor.js"),
  f = require("../enums.js"),
  b = require("../helper.js"),
  g = require("../iifeExportHelper.js"),
  m = [{
    usbVendorId: 26728,
    usbProductId: 34438
  }, {
    usbVendorId: 6421,
    usbProductId: 21023
  }];

function v(t) {
  return w.toUpper("000".concat(t.toString(16)).slice(-4));
}
var W = /*#__PURE__*/ function() {
  function W() {
    var _ref,
      _ref2,
      _ref3,
      _n$serial,
      _this = this;
    _classCallCheck2(this, W);
    d(this, o), d(this, t, void 0), d(this, e, void 0), d(this, r, void 0), d(this, i, void 0), d(this, s, void 0), d(this, a, void 0), p(this, t, !1), p(this, e, !1), this.name = "adapter", this.port = null;
    var n = (_ref = null == globalThis ? void 0 : globalThis.navigator) !== null && _ref !== void 0 ? _ref : {};
    p(this, s, (_ref2 = null == globalThis ? void 0 : globalThis.TransformStream) !== null && _ref2 !== void 0 ? _ref2 : TransformStream), p(this, a, (_ref3 = null == globalThis ? void 0 : globalThis.WritableStream) !== null && _ref3 !== void 0 ? _ref3 : WritableStream), p(this, i, (_n$serial = n.serial) !== null && _n$serial !== void 0 ? _n$serial : "usb" in n ? w.serial : null), p(this, r, function(t) {
      var e;
      null == (e = _this.ultra) || e.emitter.emit("error", w.set(new Error(t.message), "originalError", t));
    });
  }
  _createClass2(W, [{
    key: "install",
    value: function() {
      var _install = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee5(l, h) {
        var _this2 = this;
        var d, g, _W;
        return _regeneratorRuntime2().wrap(function _callee5$(_context5) {
          while (1) switch (_context5.prev = _context5.next) {
            case 0:
              d = this.ultra = l.ultra, g = l.Buffer;
              _context5.t0 = w.isNil(d.$adapter);
              if (_context5.t0) {
                _context5.next = 5;
                break;
              }
              _context5.next = 5;
              return d.disconnect(new Error("adapter replaced"));
            case 5:
              _W = {
                isSupported: function isSupported() {
                  return !w.isNil(u(_this2, i));
                }
              };
              return _context5.abrupt("return", (d.addHook("connect", /*#__PURE__*/ function() {
                var _ref4 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee3(l, h) {
                  var _r, y, T, S;
                  return _regeneratorRuntime2().wrap(function _callee3$(_context3) {
                    while (1) switch (_context3.prev = _context3.next) {
                      case 0:
                        if (!(d.$adapter !== _W)) {
                          _context3.next = 4;
                          break;
                        }
                        _context3.next = 3;
                        return h();
                      case 3:
                        return _context3.abrupt("return", _context3.sent);
                      case 4:
                        _context3.prev = 4;
                        if (_W.isSupported()) {
                          _context3.next = 7;
                          break;
                        }
                        throw new Error("WebSerial not supported");
                      case 7:
                        _context3.next = 9;
                        return u(_this2, i).requestPort({
                          filters: m
                        });
                      case 9:
                        _this2.port = _context3.sent;
                        if (!w.isNil(_this2.port)) {
                          _context3.next = 12;
                          break;
                        }
                        throw new Error("user canceled");
                      case 12:
                        _context3.next = 14;
                        return _this2.port.getInfo();
                      case 14:
                        _r = _context3.sent;
                        (y = _this2, T = o, S = n, c(y, T, "access private method"), S).call(_this2, "port selected, usbVendorId = 0x".concat(v(_r.usbVendorId), ", usbProductId = 0x").concat(v(_r.usbProductId)));
                        p(_this2, t, w.isMatch(_r, m[1]));
                        _context3.next = 19;
                        return _this2.port.open({
                          baudRate: 115200
                        });
                      case 19:
                        if (!(w.isNil(_this2.port.readable) || w.isNil(_this2.port.writable))) {
                          _context3.next = 24;
                          break;
                        }
                        _context3.next = 22;
                        return b.sleep(10);
                      case 22:
                        _context3.next = 19;
                        break;
                      case 24:
                        p(_this2, e, !0);
                        _this2.port.addEventListener("disconnect", function() {
                          d.disconnect(new Error("Webserial disconnect"));
                        });
                        u(_this2, t) ? d.port = {
                          isOpen: function isOpen() {
                            return u(_this2, e);
                          },
                          isDfu: function isDfu() {
                            return u(_this2, t);
                          },
                          readable: _this2.port.readable.pipeThrough(new(u(_this2, s))(new k(g))),
                          writable: new(u(_this2, a))({
                            write: function() {
                              var _write = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee(t) {
                                var e, r, i;
                                return _regeneratorRuntime2().wrap(function _callee$(_context) {
                                  while (1) switch (_context.prev = _context.next) {
                                    case 0:
                                      i = null == (r = null == (e = _this2.port) ? void 0 : e.writable) ? void 0 : r.getWriter();
                                      if (!w.isNil(i)) {
                                        _context.next = 3;
                                        break;
                                      }
                                      throw new Error("Failed to getWriter(). Did you remember to use adapter plugin?");
                                    case 3:
                                      _context.next = 5;
                                      return i.write(E(t, g));
                                    case 5:
                                      i.releaseLock();
                                    case 6:
                                    case "end":
                                      return _context.stop();
                                  }
                                }, _callee);
                              }));

                              function write(_x5) {
                                return _write.apply(this, arguments);
                              }
                              return write;
                            }()
                          }),
                          dfuWriteObject: function() {
                            var _dfuWriteObject = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee2(t, e) {
                              var r, i, s, a, o, _iterator, _step, _n;
                              return _regeneratorRuntime2().wrap(function _callee2$(_context2) {
                                while (1) switch (_context2.prev = _context2.next) {
                                  case 0:
                                    if (!w.isNil(e)) {
                                      _context2.next = 2;
                                      break;
                                    }
                                    throw new Error("mtu is required");
                                  case 2:
                                    s = Math.trunc((e - 1) / 2) - 1;
                                    o = null == (i = null == (r = _this2.port) ? void 0 : r.writable) ? void 0 : i.getWriter();
                                    if (!w.isNil(o)) {
                                      _context2.next = 6;
                                      break;
                                    }
                                    throw new Error("Failed to getWriter(). Did you remember to use adapter plugin?");
                                  case 6:
                                    _iterator = _createForOfIteratorHelper2(t.chunk(s));
                                    _context2.prev = 7;
                                    _iterator.s();
                                  case 9:
                                    if ((_step = _iterator.n()).done) {
                                      _context2.next = 17;
                                      break;
                                    }
                                    _n = _step.value;
                                    (null == a ? void 0 : a.length) !== _n.length && (a = g.alloc(_n.length + 1), a[0] = f.DfuOp.OBJECT_WRITE);
                                    a.set(_n, 1);
                                    _context2.next = 15;
                                    return o.write(E(a, g));
                                  case 15:
                                    _context2.next = 9;
                                    break;
                                  case 17:
                                    _context2.next = 22;
                                    break;
                                  case 19:
                                    _context2.prev = 19;
                                    _context2.t0 = _context2["catch"](7);
                                    _iterator.e(_context2.t0);
                                  case 22:
                                    _context2.prev = 22;
                                    _iterator.f();
                                    return _context2.finish(22);
                                  case 25:
                                    o.releaseLock();
                                  case 26:
                                  case "end":
                                    return _context2.stop();
                                }
                              }, _callee2, null, [
                                [7, 19, 22, 25]
                              ]);
                            }));

                            function dfuWriteObject(_x6, _x7) {
                              return _dfuWriteObject.apply(this, arguments);
                            }
                            return dfuWriteObject;
                          }()
                        } : d.port = w.merge(_this2.port, {
                          isOpen: function isOpen() {
                            return u(_this2, e);
                          },
                          isDfu: function isDfu() {
                            return u(_this2, t);
                          }
                        });
                        _context3.next = 29;
                        return h();
                      case 29:
                        return _context3.abrupt("return", _context3.sent);
                      case 32:
                        _context3.prev = 32;
                        _context3.t0 = _context3["catch"](4);
                        throw u(_this2, r).call(_this2, _context3.t0), _context3.t0;
                      case 35:
                      case "end":
                        return _context3.stop();
                    }
                  }, _callee3, null, [
                    [4, 32]
                  ]);
                }));
                return function(_x3, _x4) {
                  return _ref4.apply(this, arguments);
                };
              }()), d.addHook("disconnect", /*#__PURE__*/ function() {
                var _ref5 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee4(i, s) {
                  return _regeneratorRuntime2().wrap(function _callee4$(_context4) {
                    while (1) switch (_context4.prev = _context4.next) {
                      case 0:
                        if (!(d.$adapter !== _W || w.isNil(_this2.port))) {
                          _context4.next = 4;
                          break;
                        }
                        _context4.next = 3;
                        return s();
                      case 3:
                        return _context4.abrupt("return", _context4.sent);
                      case 4:
                        _context4.next = 6;
                        return s().catch(u(_this2, r));
                      case 6:
                        _context4.next = 8;
                        return _this2.port.close().catch(u(_this2, r));
                      case 8:
                        p(_this2, e, !1);
                        p(_this2, t, !1);
                        _this2.port = null;
                      case 11:
                      case "end":
                        return _context4.stop();
                    }
                  }, _callee4);
                }));
                return function(_x8, _x9) {
                  return _ref5.apply(this, arguments);
                };
              }()), _W));
            case 7:
            case "end":
              return _context5.stop();
          }
        }, _callee5, this);
      }));

      function install(_x, _x2) {
        return _install.apply(this, arguments);
      }
      return install;
    }()
  }]);
  return W;
}();
t = new WeakMap(), e = new WeakMap(), r = new WeakMap(), i = new WeakMap(), s = new WeakMap(), a = new WeakMap(), o = new WeakSet(), n = function n(t) {
  var _r$emitter;
  var r;
  for (var _len = arguments.length, e = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
    e[_key - 1] = arguments[_key];
  }
  null == (r = this.ultra) || (_r$emitter = r.emitter).emit.apply(_r$emitter, ["debug", "webserial", t].concat(e));
}, g.setObject(globalThis, ["ChameleonUltraJS", "WebserialAdapter"], W);
var k = /*#__PURE__*/ function() {
  function k(t) {
    _classCallCheck2(this, k);
    d(this, l, []), d(this, h, void 0), p(this, h, t);
  }
  _createClass2(k, [{
    key: "transform",
    value: function transform(t, e) {
      u(this, h).isBuffer(t) || (t = u(this, h).fromView(t)), u(this, l).push(t);
      var r = u(this, h).concat(u(this, l).splice(0, u(this, l).length));
      try {
        for (; r.length > 0;) {
          var _t = r.indexOf(192);
          if (_t < 0) break;
          var _i = y(r.subarray(0, _t + 1));
          _i.length > 0 && e.enqueue(_i), r = r.subarray(_t + 1);
        }
      } finally {
        r.length > 0 && u(this, l).push(r);
      }
    }
  }]);
  return k;
}();

function E(t, e) {
  var r = t.length;
  var _iterator2 = _createForOfIteratorHelper2(t),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var _a = _step2.value;
      192 !== _a && 219 !== _a || r++;
    }
  } catch (err) {
    err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  var i = e.alloc(r + 1);
  var s = 0;
  var _iterator3 = _createForOfIteratorHelper2(t),
    _step3;
  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
      var _a2 = _step3.value;
      192 === _a2 ? (i[s++] = 219, i[s++] = 220) : 219 === _a2 ? (i[s++] = 219, i[s++] = 221) : i[s++] = _a2;
    }
  } catch (err) {
    err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  return i[s] = 192, i;
}

function y(t) {
  var e = 0;
  for (var _r2 = 0; _r2 < t.length; _r2++)
    if (219 === t[_r2]) {
      if (++_r2 >= t.length) break;
      220 === t[_r2] ? t[e++] = 192 : 221 === t[_r2] && (t[e++] = 219);
    } else {
      if (192 === t[_r2]) break;
      t[e++] = t[_r2];
    }
  return t.slice(0, e);
}
l = new WeakMap(), h = new WeakMap(), exports.WebserialAdapter = W;