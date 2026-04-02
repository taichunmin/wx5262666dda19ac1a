var _regeneratorRuntime2 = require("../@babel/runtime/helpers/regeneratorRuntime");
var _createForOfIteratorHelper2 = require("../@babel/runtime/helpers/createForOfIteratorHelper");
var _classCallCheck2 = require("../@babel/runtime/helpers/classCallCheck");
var _createClass2 = require("../@babel/runtime/helpers/createClass");
var _asyncToGenerator2 = require("../@babel/runtime/helpers/asyncToGenerator");
var _typeof2 = require("../@babel/runtime/helpers/typeof");
var e,
  t,
  i,
  r,
  a,
  c,
  s,
  n,
  o,
  l,
  d,
  h = Object.defineProperty,
  u = function u(e, t, i) {
    return function(e, t, i) {
      t in e ? h(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: i
      }) : e[t] = i;
    }(e, "symbol" != _typeof2(t) ? t + "" : t, i), i;
  },
  f = function f(e, t, i) {
    if (!t.has(e)) throw TypeError("Cannot " + i);
  },
  w = function w(e, t, i) {
    return f(e, t, "read from private field"), i ? i.call(e) : t.get(e);
  },
  v = function v(e, t, i) {
    if (t.has(e)) throw TypeError("Cannot add the same private member more than once");
    t instanceof WeakSet ? t.add(e) : t.set(e, i);
  },
  p = function p(e, t, i, r) {
    return f(e, t, "write to private field"), r ? r.call(e, i) : t.set(e, i), i;
  },
  E = function E(e, t, i) {
    return f(e, t, "access private method"), i;
  };
var b = require("./vendor.js");
var C = Object.defineProperty,
  m = function m(e, t) {
    return C(e, "name", {
      value: t,
      configurable: !0
    });
  };

function I(_x) {
  return _I.apply(this, arguments);
}

function _I() {
  _I = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee13(e) {
    var t;
    return _regeneratorRuntime2().wrap(function _callee13$(_context15) {
      while (1) switch (_context15.prev = _context15.next) {
        case 0:
          _context15.next = 2;
          return new Promise(function(i) {
            t = setTimeout(i, e);
          });
        case 2:
          void 0 !== t && (clearTimeout(t), t = void 0);
        case 3:
        case "end":
          return _context15.stop();
      }
    }, _callee13);
  }));
  return _I.apply(this, arguments);
}

function B(e) {
  var t = _typeof2(e);
  return null != e && ("object" === t || "function" === t);
}
m(I, "sleep"), m(B, "isObject"), m(function(e, t, i) {
  if (!B(e) || !Array.isArray(t) || t.length < 1) return e;
  var r = e;
  for (var _a = 0; _a < t.length; _a++) {
    var _e = t[_a];
    if (_a === t.length - 1) {
      r[_e] = i;
      break;
    }
    B(r[_e]) || (r[_e] = {}), r = r[_e];
  }
  return e;
}, "setObject");
var g = "6E400001-B5A3-F393-E0A9-E50E24DCCA9E",
  y = (i = /*#__PURE__*/ function() {
    function i() {
      var _this = this;
      _classCallCheck2(this, i);
      v(this, t), v(this, e, !1), u(this, "isConnecting", !1), u(this, "bluetooth"), u(this, "Buffer"), u(this, "ctrlChar", null), u(this, "device", null), u(this, "emitErr"), u(this, "name", "adapter"), u(this, "packtChar", null), u(this, "port", null), u(this, "rxChar", null), u(this, "TransformStream"), u(this, "ultra"), u(this, "WritableStream"), this.WritableStream = b.WritableStream, this.TransformStream = b.TransformStream, this.emitErr = function(e) {
        var t;
        null == (t = _this.ultra) || t.emitter.emit("error", b._.set(new Error(e.message), "originalError", e));
      };
    }
    _createClass2(i, [{
      key: "install",
      value: function() {
        var _install = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee8(t, _i) {
          var _ref,
            _this2 = this;
          var r, a, c, s, n, o;
          return _regeneratorRuntime2().wrap(function _callee8$(_context9) {
            while (1) switch (_context9.prev = _context9.next) {
              case 0:
                r = t.ultra, a = t.Buffer;
                _ref = [r, a], this.ultra = _ref[0], this.Buffer = _ref[1];
                _context9.t0 = b._.isNil(r.$adapter);
                if (_context9.t0) {
                  _context9.next = 6;
                  break;
                }
                _context9.next = 6;
                return r.disconnect(new Error("adapter replaced"));
              case 6:
                c = this, s = !1;
                b.wx$1.openBluetoothAdapter({
                  success: function success(e) {
                    s = !0;
                  }
                }), b.wx$1.onBluetoothAdapterStateChange(function(e) {
                  e.available ? b.wx$1.openBluetoothAdapter({
                    success: function success(e) {
                      s = !0;
                    }
                  }) : s = !1;
                });
                n = {
                  isSupported: m(function() {
                    return s;
                  }, "isSupported")
                }, o = m(function() {
                  var _w;
                  return (_w = w(c, e)) !== null && _w !== void 0 ? _w : !1;
                }, "gattIsConnected");
                return _context9.abrupt("return", (r.addHook("connect", /*#__PURE__*/ function() {
                  var _ref2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee6(t, _i2) {
                    var _e2, a;
                    return _regeneratorRuntime2().wrap(function _callee6$(_context7) {
                      while (1) switch (_context7.prev = _context7.next) {
                        case 0:
                          if (!(r.$adapter !== n)) {
                            _context7.next = 4;
                            break;
                          }
                          _context7.next = 3;
                          return _i2();
                        case 3:
                          return _context7.abrupt("return", _context7.sent);
                        case 4:
                          if (n.isSupported()) {
                            _context7.next = 6;
                            break;
                          }
                          throw new Error("WebBLE not supported");
                        case 6:
                          if (!c.isConnecting) {
                            _context7.next = 8;
                            break;
                          }
                          throw new Error("device is connecting");
                        case 8:
                          c.isConnecting = !0;
                          _context7.prev = 9;
                          _e2 = 0;
                        case 11:
                          if (!(_e2 < 100 && 0 != o())) {
                            _context7.next = 17;
                            break;
                          }
                          _context7.next = 14;
                          return I(100);
                        case 14:
                          _e2++;
                          _context7.next = 11;
                          break;
                        case 17:
                          a = new c.TransformStream();
                          b.wx$1.startBluetoothDevicesDiscovery({
                            services: ["fe59".toUpperCase(), g],
                            allowDuplicatesKey: !0,
                            success: function success(e) {}
                          }), b.wx$1.onBluetoothDeviceFound(function(t) {
                            try {
                              var i = t.devices;
                              var _iterator = _createForOfIteratorHelper2(i),
                                _step;
                              try {
                                for (_iterator.s(); !(_step = _iterator.n()).done;) {
                                  var _t = _step.value;
                                  if (_t.name.includes("ChameleonUltra")) {
                                    var r = _t.deviceId;
                                    c.device = _t, b.wx$1.createBLEConnection({
                                      deviceId: r,
                                      success: function() {
                                        var _success = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee2() {
                                          return _regeneratorRuntime2().wrap(function _callee2$(_context2) {
                                            while (1) switch (_context2.prev = _context2.next) {
                                              case 0:
                                                b.wx$1.getBLEDeviceServices({
                                                  deviceId: r,
                                                  success: function success(t) {
                                                    for (var _i4 = 0; _i4 < t.services.length; _i4++)
                                                      if (t.services[_i4].uuid.toUpperCase() == g) {
                                                        b.wx$1.getBLEDeviceCharacteristics({
                                                          deviceId: r,
                                                          serviceId: g,
                                                          success: function success(t) {
                                                            for (var _i5 = 0; _i5 < t.characteristics.length; _i5++)
                                                              if ("6E400003-B5A3-F393-E0A9-E50E24DCCA9E" == t.characteristics[_i5].uuid.toUpperCase()) {
                                                                b.wx$1.notifyBLECharacteristicValueChange({
                                                                  state: !0,
                                                                  deviceId: r,
                                                                  serviceId: g,
                                                                  characteristicId: "6E400003-B5A3-F393-E0A9-E50E24DCCA9E",
                                                                  success: function success(t) {
                                                                    p(c, e, !0), c.port = {
                                                                      deviceId: c.device.deviceId,
                                                                      isOpen: m(function() {
                                                                        return w(c, e);
                                                                      }, "isOpen"),
                                                                      readable: a.readable,
                                                                      writable: new c.WritableStream(new x(c))
                                                                    };
                                                                  }
                                                                }), b.wx$1.offBLECharacteristicValueChange(), b.wx$1.onBLECharacteristicValueChange( /*#__PURE__*/ function() {
                                                                  var _ref3 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee(e) {
                                                                    var _t2;
                                                                    return _regeneratorRuntime2().wrap(function _callee$(_context) {
                                                                      while (1) switch (_context.prev = _context.next) {
                                                                        case 0:
                                                                          _context.prev = 0;
                                                                          _context.next = 3;
                                                                          return I(5);
                                                                        case 3:
                                                                          _t2 = a.writable.getWriter();
                                                                          if (!b._.isNil(_t2)) {
                                                                            _context.next = 6;
                                                                            break;
                                                                          }
                                                                          throw new Error("Failed to get txStream writer");
                                                                        case 6:
                                                                          _context.next = 8;
                                                                          return _t2.write(c.Buffer.from(e.value));
                                                                        case 8:
                                                                          _context.next = 10;
                                                                          return _t2.releaseLock();
                                                                        case 10:
                                                                          _context.next = 14;
                                                                          break;
                                                                        case 12:
                                                                          _context.prev = 12;
                                                                          _context.t0 = _context["catch"](0);
                                                                        case 14:
                                                                        case "end":
                                                                          return _context.stop();
                                                                      }
                                                                    }, _callee, null, [
                                                                      [0, 12]
                                                                    ]);
                                                                  }));
                                                                  return function(_x6) {
                                                                    return _ref3.apply(this, arguments);
                                                                  };
                                                                }());
                                                                break;
                                                              }
                                                          }
                                                        });
                                                        break;
                                                      }
                                                  }
                                                });
                                              case 1:
                                              case "end":
                                                return _context2.stop();
                                            }
                                          }, _callee2);
                                        }));

                                        function success() {
                                          return _success.apply(this, arguments);
                                        }
                                        return success;
                                      }()
                                    });
                                    break;
                                  }
                                  if (_t.name.includes("CU")) {
                                    r = _t.deviceId;
                                    c.device = _t, b.wx$1.createBLEConnection({
                                      deviceId: r,
                                      success: function() {
                                        var _success2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee5() {
                                          var _t3;
                                          return _regeneratorRuntime2().wrap(function _callee5$(_context6) {
                                            while (1) switch (_context6.prev = _context6.next) {
                                              case 0:
                                                _t3 = 0;
                                              case 1:
                                                if (!(_t3 < 5)) {
                                                  _context6.next = 8;
                                                  break;
                                                }
                                                _context6.next = 4;
                                                return I(500);
                                              case 4:
                                                b.wx$1.getBLEDeviceServices({
                                                  deviceId: r,
                                                  success: function success(t) {
                                                    for (var _i6 = 0; _i6 < t.services.length; _i6++)
                                                      if (t.services[_i6].uuid.toUpperCase().includes("fe59".toUpperCase())) {
                                                        c.device.serviceId = t.services[_i6].uuid, b.wx$1.getBLEDeviceCharacteristics({
                                                          deviceId: r,
                                                          serviceId: c.device.serviceId,
                                                          success: function success(t) {
                                                            for (var _i7 = 0; _i7 < t.characteristics.length; _i7++)
                                                              if (t.characteristics[_i7].uuid.toUpperCase() == "8ec90001-f315-4f60-9fb8-838830daea50".toUpperCase()) {
                                                                c.device.characteristicId = t.characteristics[_i7].uuid, b.wx$1.notifyBLECharacteristicValueChange({
                                                                  state: !0,
                                                                  deviceId: r,
                                                                  serviceId: c.device.serviceId,
                                                                  characteristicId: c.device.characteristicId,
                                                                  success: function success(t) {
                                                                    p(c, e, !0), c.port = {
                                                                      deviceId: c.device.deviceId,
                                                                      isOpen: m(function() {
                                                                        return w(c, e);
                                                                      }, "isOpen"),
                                                                      isDfu: m(function() {
                                                                        return !0;
                                                                      }, "isDfu"),
                                                                      readable: a.readable,
                                                                      writable: new c.WritableStream(new $(c)),
                                                                      dfuWriteObject: m( /*#__PURE__*/ function() {
                                                                        var _ref4 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee3(e, t) {
                                                                          var i, _iterator2, _step2, _loop;
                                                                          return _regeneratorRuntime2().wrap(function _callee3$(_context4) {
                                                                            while (1) switch (_context4.prev = _context4.next) {
                                                                              case 0:
                                                                                _context4.next = 2;
                                                                                return I(50);
                                                                              case 2:
                                                                                _iterator2 = _createForOfIteratorHelper2(e.chunk(20));
                                                                                _context4.prev = 3;
                                                                                _loop = /*#__PURE__*/ _regeneratorRuntime2().mark(function _loop() {
                                                                                  var a, e;
                                                                                  return _regeneratorRuntime2().wrap(function _loop$(_context3) {
                                                                                    while (1) switch (_context3.prev = _context3.next) {
                                                                                      case 0:
                                                                                        a = _step2.value;
                                                                                        (null == i ? void 0 : i.length) !== a.length && (i = new c.Buffer(a.length)), i.set(a);
                                                                                        e = !1;
                                                                                        b.wx$1.writeBLECharacteristicValue({
                                                                                          deviceId: r,
                                                                                          serviceId: c.device.serviceId,
                                                                                          characteristicId: "8ec90002-f315-4f60-9fb8-838830daea50".toUpperCase(),
                                                                                          value: i.buffer,
                                                                                          writeType: "writeNoResponse",
                                                                                          fail: function fail() {},
                                                                                          complete: function complete(t) {
                                                                                            e = !0;
                                                                                          }
                                                                                        });
                                                                                      case 4:
                                                                                        if (!(1 != e)) {
                                                                                          _context3.next = 9;
                                                                                          break;
                                                                                        }
                                                                                        _context3.next = 7;
                                                                                        return I(5);
                                                                                      case 7:
                                                                                        _context3.next = 4;
                                                                                        break;
                                                                                      case 9:
                                                                                      case "end":
                                                                                        return _context3.stop();
                                                                                    }
                                                                                  }, _loop);
                                                                                });
                                                                                _iterator2.s();
                                                                              case 6:
                                                                                if ((_step2 = _iterator2.n()).done) {
                                                                                  _context4.next = 10;
                                                                                  break;
                                                                                }
                                                                                return _context4.delegateYield(_loop(), "t0", 8);
                                                                              case 8:
                                                                                _context4.next = 6;
                                                                                break;
                                                                              case 10:
                                                                                _context4.next = 15;
                                                                                break;
                                                                              case 12:
                                                                                _context4.prev = 12;
                                                                                _context4.t1 = _context4["catch"](3);
                                                                                _iterator2.e(_context4.t1);
                                                                              case 15:
                                                                                _context4.prev = 15;
                                                                                _iterator2.f();
                                                                                return _context4.finish(15);
                                                                              case 18:
                                                                              case "end":
                                                                                return _context4.stop();
                                                                            }
                                                                          }, _callee3, null, [
                                                                            [3, 12, 15, 18]
                                                                          ]);
                                                                        }));
                                                                        return function(_x7, _x8) {
                                                                          return _ref4.apply(this, arguments);
                                                                        };
                                                                      }(), "dfuWriteObject")
                                                                    };
                                                                  }
                                                                }), b.wx$1.offBLECharacteristicValueChange(), b.wx$1.onBLECharacteristicValueChange( /*#__PURE__*/ function() {
                                                                  var _ref5 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee4(e) {
                                                                    var _t4;
                                                                    return _regeneratorRuntime2().wrap(function _callee4$(_context5) {
                                                                      while (1) switch (_context5.prev = _context5.next) {
                                                                        case 0:
                                                                          _context5.prev = 0;
                                                                          _context5.next = 3;
                                                                          return I(5);
                                                                        case 3:
                                                                          _t4 = a.writable.getWriter();
                                                                          if (!b._.isNil(_t4)) {
                                                                            _context5.next = 6;
                                                                            break;
                                                                          }
                                                                          throw new Error("Failed to get txStream writer");
                                                                        case 6:
                                                                          _context5.next = 8;
                                                                          return _t4.write(c.Buffer.from(e.value));
                                                                        case 8:
                                                                          _context5.next = 10;
                                                                          return _t4.releaseLock();
                                                                        case 10:
                                                                          _context5.next = 14;
                                                                          break;
                                                                        case 12:
                                                                          _context5.prev = 12;
                                                                          _context5.t0 = _context5["catch"](0);
                                                                        case 14:
                                                                        case "end":
                                                                          return _context5.stop();
                                                                      }
                                                                    }, _callee4, null, [
                                                                      [0, 12]
                                                                    ]);
                                                                  }));
                                                                  return function(_x9) {
                                                                    return _ref5.apply(this, arguments);
                                                                  };
                                                                }());
                                                                break;
                                                              }
                                                          }
                                                        });
                                                        break;
                                                      }
                                                  }
                                                });
                                              case 5:
                                                _t3++;
                                                _context6.next = 1;
                                                break;
                                              case 8:
                                              case "end":
                                                return _context6.stop();
                                            }
                                          }, _callee5);
                                        }));

                                        function success() {
                                          return _success2.apply(this, arguments);
                                        }
                                        return success;
                                      }()
                                    });
                                    break;
                                  }
                                }
                              } catch (err) {
                                err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
                                _iterator.e(err);
                              } finally {
                                _iterator.f();
                              }
                            } catch (s) {}
                          });
                        case 19:
                          if (o()) {
                            _context7.next = 24;
                            break;
                          }
                          _context7.next = 22;
                          return I(1e3);
                        case 22:
                          _context7.next = 19;
                          break;
                        case 24:
                          b.wx$1.stopBluetoothDevicesDiscovery({
                            success: function success(e) {}
                          });
                          r.port = _this2.port;
                          c.isConnecting = !1;
                          _context7.next = 29;
                          return _i2();
                        case 29:
                          return _context7.abrupt("return", _context7.sent);
                        case 32:
                          _context7.prev = 32;
                          _context7.t0 = _context7["catch"](9);
                          c.isConnecting = !1;
                        case 35:
                        case "end":
                          return _context7.stop();
                      }
                    }, _callee6, null, [
                      [9, 32]
                    ]);
                  }));
                  return function(_x4, _x5) {
                    return _ref2.apply(this, arguments);
                  };
                }()), r.addHook("disconnect", /*#__PURE__*/ function() {
                  var _ref6 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee7(t, _i3) {
                    var _t5;
                    return _regeneratorRuntime2().wrap(function _callee7$(_context8) {
                      while (1) switch (_context8.prev = _context8.next) {
                        case 0:
                          _context8.prev = 0;
                          if (!(r.$adapter !== n || b._.isNil(_this2.device))) {
                            _context8.next = 5;
                            break;
                          }
                          _context8.next = 4;
                          return _i3();
                        case 4:
                          return _context8.abrupt("return", _context8.sent);
                        case 5:
                          _context8.next = 7;
                          return _i3().catch(_this2.emitErr);
                        case 7:
                          _t5 = _this2;
                          b.wx$1.offBLECharacteristicValueChange(), b.wx$1.closeBLEConnection({
                            deviceId: _t5.device.deviceId,
                            success: function success(e) {},
                            complete: function complete() {
                              for (var _i8 = 0, _arr = ["port", "rxChar", "ctrlChar", "packtChar", "device"]; _i8 < _arr.length; _i8++) {
                                var _e3 = _arr[_i8];
                                this[_e3] = null;
                              }
                              p(_t5, e, !1);
                            }
                          });
                        case 9:
                          if (!o()) {
                            _context8.next = 14;
                            break;
                          }
                          _context8.next = 12;
                          return I(100);
                        case 12:
                          _context8.next = 9;
                          break;
                        case 14:
                          _context8.next = 19;
                          break;
                        case 16:
                          _context8.prev = 16;
                          _context8.t0 = _context8["catch"](0);
                          throw _this2.emitErr(_context8.t0), _context8.t0;
                        case 19:
                        case "end":
                          return _context8.stop();
                      }
                    }, _callee7, null, [
                      [0, 16]
                    ]);
                  }));
                  return function(_x10, _x11) {
                    return _ref6.apply(this, arguments);
                  };
                }()), n));
              case 10:
              case "end":
                return _context9.stop();
            }
          }, _callee8, this);
        }));

        function install(_x2, _x3) {
          return _install.apply(this, arguments);
        }
        return install;
      }()
    }]);
    return i;
  }(), e = new WeakMap(), t = new WeakSet(), function(e) {
    var _i$emitter;
    var i;
    for (var _len = arguments.length, t = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
      t[_key - 1] = arguments[_key];
    }
    null == (i = this.ultra) || (_i$emitter = i.emitter).emit.apply(_i$emitter, ["debug", "webble", e].concat(t));
  }, m(i, "WebbleAdapter"), i),
  x = (s = /*#__PURE__*/ function() {
    function s(e) {
      _classCallCheck2(this, s);
      if (v(this, a), v(this, r, void 0), u(this, "Buffer"), u(this, "buf2"), p(this, r, e), b._.isNil(w(this, r).Buffer)) throw new Error("this.#adapter.Buffer can not be null");
      this.Buffer = w(this, r).Buffer;
    }
    _createClass2(s, [{
      key: "write",
      value: function() {
        var _write = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee10(e) {
          var _this3 = this;
          var _t6, _i9, _iterator3, _step3, _loop2;
          return _regeneratorRuntime2().wrap(function _callee10$(_context12) {
            while (1) switch (_context12.prev = _context12.next) {
              case 0:
                _context12.prev = 0;
                _t6 = this, _i9 = null;
                _iterator3 = _createForOfIteratorHelper2(e.chunk(20));
                _context12.prev = 3;
                _loop2 = /*#__PURE__*/ _regeneratorRuntime2().mark(function _loop2() {
                  var _s, e;
                  return _regeneratorRuntime2().wrap(function _loop2$(_context11) {
                    while (1) switch (_context11.prev = _context11.next) {
                      case 0:
                        _s = _step3.value;
                        _this3.Buffer.isBuffer(_i9) && _s.length === _i9.length || (_i9 = new _this3.Buffer(_s.length)), _i9.set(_s), E(_this3, a, c).call(_this3, "bleWrite = ".concat(_i9.toString("hex")));
                        e = !1;
                        b.wx$1.writeBLECharacteristicValue({
                          deviceId: w(_t6, r).device.deviceId,
                          serviceId: g,
                          characteristicId: "6E400002-B5A3-F393-E0A9-E50E24DCCA9E",
                          value: _i9.buffer,
                          writeType: "writeNoResponse",
                          fail: function fail() {
                            return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee9() {
                              return _regeneratorRuntime2().wrap(function _callee9$(_context10) {
                                while (1) switch (_context10.prev = _context10.next) {
                                  case 0:
                                    _context10.next = 2;
                                    return I(50);
                                  case 2:
                                    b.wx$1.writeBLECharacteristicValue({
                                      deviceId: w(_t6, r).device.deviceId,
                                      serviceId: g,
                                      characteristicId: "6E400002-B5A3-F393-E0A9-E50E24DCCA9E",
                                      value: _i9.buffer,
                                      writeType: "writeNoResponse",
                                      complete: function complete(t) {
                                        e = !0;
                                      }
                                    });
                                  case 3:
                                  case "end":
                                    return _context10.stop();
                                }
                              }, _callee9);
                            }))();
                          },
                          success: function success(t) {
                            e = !0;
                          }
                        });
                      case 4:
                        if (!(1 != e)) {
                          _context11.next = 9;
                          break;
                        }
                        _context11.next = 7;
                        return I(5);
                      case 7:
                        _context11.next = 4;
                        break;
                      case 9:
                      case "end":
                        return _context11.stop();
                    }
                  }, _loop2);
                });
                _iterator3.s();
              case 6:
                if ((_step3 = _iterator3.n()).done) {
                  _context12.next = 10;
                  break;
                }
                return _context12.delegateYield(_loop2(), "t0", 8);
              case 8:
                _context12.next = 6;
                break;
              case 10:
                _context12.next = 15;
                break;
              case 12:
                _context12.prev = 12;
                _context12.t1 = _context12["catch"](3);
                _iterator3.e(_context12.t1);
              case 15:
                _context12.prev = 15;
                _iterator3.f();
                return _context12.finish(15);
              case 18:
                _context12.next = 23;
                break;
              case 20:
                _context12.prev = 20;
                _context12.t2 = _context12["catch"](0);
                throw w(this, r).emitErr(_context12.t2), _context12.t2;
              case 23:
              case "end":
                return _context12.stop();
            }
          }, _callee10, this, [
            [0, 20],
            [3, 12, 15, 18]
          ]);
        }));

        function write(_x12) {
          return _write.apply(this, arguments);
        }
        return write;
      }()
    }]);
    return s;
  }(), r = new WeakMap(), a = new WeakSet(), c = function c(e) {
    var _i$emitter2;
    var i;
    for (var _len2 = arguments.length, t = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
      t[_key2 - 1] = arguments[_key2];
    }
    null == (i = w(this, r).ultra) || (_i$emitter2 = i.emitter).emit.apply(_i$emitter2, ["debug", "webble", e].concat(t));
  }, m(s, "UltraRxSink"), s),
  $ = (d = /*#__PURE__*/ function() {
    function d(e) {
      _classCallCheck2(this, d);
      if (v(this, o), v(this, n, void 0), u(this, "Buffer"), p(this, n, e), b._.isNil(w(this, n).Buffer)) throw new Error("this.#adapter.Buffer can not be null");
      this.Buffer = w(this, n).Buffer;
    }
    _createClass2(d, [{
      key: "write",
      value: function() {
        var _write2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee12(e) {
          var _t7, _i10;
          return _regeneratorRuntime2().wrap(function _callee12$(_context14) {
            while (1) switch (_context14.prev = _context14.next) {
              case 0:
                _context14.prev = 0;
                _t7 = this;
                if (!(e.length !== e.buffer.byteLength && (e = e.slice()), e.length > 20)) {
                  _context14.next = 4;
                  break;
                }
                throw new Error("chunk.length > 20 (BLE MTU)");
              case 4:
                E(this, o, l).call(this, "bleWrite = ".concat(e.toString("hex")));
                _i10 = !1;
                b.wx$1.writeBLECharacteristicValue({
                  deviceId: w(_t7, n).device.deviceId,
                  serviceId: w(_t7, n).device.serviceId,
                  characteristicId: w(_t7, n).device.characteristicId,
                  value: e.buffer,
                  writeType: "write",
                  fail: function fail() {
                    return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee11() {
                      return _regeneratorRuntime2().wrap(function _callee11$(_context13) {
                        while (1) switch (_context13.prev = _context13.next) {
                          case 0:
                            _context13.next = 2;
                            return I(50);
                          case 2:
                            b.wx$1.writeBLECharacteristicValue({
                              deviceId: w(_t7, n).device.deviceId,
                              serviceId: w(_t7, n).device.serviceId,
                              characteristicId: w(_t7, n).device.characteristicId,
                              value: e.buffer,
                              writeType: "write",
                              complete: function complete(e) {
                                _i10 = !0;
                              }
                            });
                          case 3:
                          case "end":
                            return _context13.stop();
                        }
                      }, _callee11);
                    }))();
                  },
                  success: function success() {
                    _i10 = !0;
                  }
                });
              case 7:
                if (!(1 != _i10)) {
                  _context14.next = 12;
                  break;
                }
                _context14.next = 10;
                return I(5);
              case 10:
                _context14.next = 7;
                break;
              case 12:
                _context14.next = 17;
                break;
              case 14:
                _context14.prev = 14;
                _context14.t0 = _context14["catch"](0);
                throw w(this, n).emitErr(_context14.t0), _context14.t0;
              case 17:
              case "end":
                return _context14.stop();
            }
          }, _callee12, this, [
            [0, 14]
          ]);
        }));

        function write(_x13) {
          return _write2.apply(this, arguments);
        }
        return write;
      }()
    }]);
    return d;
  }(), n = new WeakMap(), o = new WeakSet(), l = function l(e) {
    var _i$emitter3;
    var i;
    for (var _len3 = arguments.length, t = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) {
      t[_key3 - 1] = arguments[_key3];
    }
    null == (i = w(this, n).ultra) || (_i$emitter3 = i.emitter).emit.apply(_i$emitter3, ["debug", "webble", e].concat(t));
  }, m(d, "DfuRxSink"), d);
exports.WebbleAdapter = y;