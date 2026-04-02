require("../../@babel/runtime/helpers/Arrayincludes");
var _defineProperty2 = require("../../@babel/runtime/helpers/defineProperty");
var _toConsumableArray2 = require("../../@babel/runtime/helpers/toConsumableArray");
var _createForOfIteratorHelper2 = require("../../@babel/runtime/helpers/createForOfIteratorHelper");
var _slicedToArray2 = require("../../@babel/runtime/helpers/slicedToArray");
var _objectSpread2 = require("../../@babel/runtime/helpers/objectSpread2");
var _regeneratorRuntime2 = require("../../@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("../../@babel/runtime/helpers/asyncToGenerator");
var _classCallCheck2 = require("../../@babel/runtime/helpers/classCallCheck");
var _createClass2 = require("../../@babel/runtime/helpers/createClass");
var _asyncIterator2 = require("../../@babel/runtime/helpers/asyncIterator");
var t,
  e,
  a,
  i,
  s,
  r,
  c,
  n,
  o,
  l,
  d,
  h,
  f,
  w,
  m,
  u,
  y,
  E,
  p,
  T = function T(t, e, a) {
    if (!e.has(t)) throw TypeError("Cannot " + a);
  },
  b = function b(t, e, a) {
    return T(t, e, "read from private field"), a ? a.call(t) : e.get(t);
  },
  _ = function _(t, e, a) {
    if (e.has(t)) throw TypeError("Cannot add the same private member more than once");
    e instanceof WeakSet ? e.add(t) : e.set(t, a);
  },
  g = function g(t, e, a, i) {
    return T(t, e, "write to private field"), i ? i.call(t, a) : e.set(t, a), a;
  },
  k = function k(t, e, a) {
    return T(t, e, "access private method"), a;
  };
var M = require("../vendor.js"),
  C = require("./decoder.js"),
  S = require("./EventAsyncGenerator.js"),
  I = require("./EventEmitter.js"),
  D = require("./helper.js"),
  A = require("./enums.js"),
  B = new M.b(2).writeUInt16BE(4591),
  R = {
    gte: "2.0",
    lt: "3.0"
  };

function v(t) {
  return M.isInteger(t) && t >= 0 && t <= 255;
}

function F(t, e, a) {
  var i = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "";
  if (!v(t)) throw new TypeError("".concat(i, "block should be a integer"));
  if (!A.isMf1KeyType(e)) throw new TypeError("".concat(i, "keyType should be a Mf1KeyType"));
  C.bufIsLenOrFail(a, A.BYTES_PER_MF1_KEY, "".concat(i, "key"));
}

function N(t) {
  return M.toUpper(t.toString("hex"));
}

function O(t) {
  throw new Error(t.message, {
    cause: t
  });
}
var G = /*#__PURE__*/ function() {
  function T() {
    var _this = this;
    _classCallCheck2(this, T);
    _(this, n), _(this, l), _(this, h), _(this, w), _(this, u), _(this, E), _(this, t, void 0), _(this, e, void 0), _(this, a, void 0), _(this, i, void 0), _(this, s, void 0), _(this, r, void 0), _(this, c, void 0), g(this, t, null), g(this, e, !1), g(this, a, null), g(this, i, new Set()), g(this, r, new Map()), g(this, c, new Map()), this.readDefaultTimeout = 5e3, this.emitter = new I.EventEmitter(), this.port = null, g(this, s, function(t) {
      _this.emitter.emit("error", new Error(t.message, {
        cause: t
      }));
    });
  }
  _createClass2(T, [{
    key: "use",
    value: function() {
      var _use = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee(t, e) {
        var a, i;
        return _regeneratorRuntime2().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              a = "$".concat(t.name);
              _context.next = 3;
              return t.install({
                Buffer: M.b,
                ultra: this
              }, e);
            case 3:
              i = _context.sent;
              return _context.abrupt("return", (M.isNil(i) || (this[a] = i), this));
            case 5:
            case "end":
              return _context.stop();
          }
        }, _callee, this);
      }));

      function use(_x, _x2) {
        return _use.apply(this, arguments);
      }
      return use;
    }()
  }, {
    key: "addHook",
    value: function addHook(t, e) {
      var _b$get;
      var a = (_b$get = b(this, c).get(t)) !== null && _b$get !== void 0 ? _b$get : [];
      return b(this, c).has(t) || b(this, c).set(t, a), a.push(e), b(this, r).set(t, D.middlewareCompose(a)), this;
    }
  }, {
    key: "invokeHook",
    value: function() {
      var _invokeHook = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee2(t) {
        var _b$get2;
        var e,
          a,
          i,
          _args2 = arguments;
        return _regeneratorRuntime2().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              e = _args2.length > 1 && _args2[1] !== undefined ? _args2[1] : {};
              a = _args2.length > 2 ? _args2[2] : undefined;
              i = (_b$get2 = b(this, r).get(t)) !== null && _b$get2 !== void 0 ? _b$get2 : D.middlewareCompose([]);
              b(this, r).has(t) || b(this, r).set(t, i);
              _context2.next = 6;
              return i(_objectSpread2(_objectSpread2({}, e), {}, {
                ultra: this
              }), a);
            case 6:
              return _context2.abrupt("return", _context2.sent);
            case 7:
            case "end":
              return _context2.stop();
          }
        }, _callee2, this);
      }));

      function invokeHook(_x3) {
        return _invokeHook.apply(this, arguments);
      }
      return invokeHook;
    }()
  }, {
    key: "connect",
    value: function() {
      var _connect = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee4() {
        var _this2 = this;
        var _e;
        return _regeneratorRuntime2().wrap(function _callee4$(_context4) {
          while (1) switch (_context4.prev = _context4.next) {
            case 0:
              _context4.prev = 0;
              _context4.next = 3;
              return this.invokeHook("connect", {}, /*#__PURE__*/ function() {
                var _ref = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee3(t, e) {
                  var i, s;
                  return _regeneratorRuntime2().wrap(function _callee3$(_context3) {
                    while (1) switch (_context3.prev = _context3.next) {
                      case 0:
                        if (!M.isNil(_this2.port)) {
                          _context3.next = 2;
                          break;
                        }
                        throw new Error("this.port is undefined. Did you remember to use adapter plugin?");
                      case 2:
                        i = new Promise(function(t) {
                          return _this2.emitter.once("connected", t);
                        });
                        if (!M.isNil(_this2.port.readable)) {
                          _context3.next = 5;
                          break;
                        }
                        throw new Error("this.port.readable is nil");
                      case 5:
                        g(_this2, a, _this2.port.readable.getReader()), _this2.isDfu() ? k(_this2, h, f).call(_this2) : k(_this2, l, d).call(_this2);
                        _context3.next = 8;
                        return i;
                      case 8:
                        s = _context3.sent;
                        k(_this2, n, o).call(_this2, "core", "connected at ".concat(s.toISOString()));
                      case 10:
                      case "end":
                        return _context3.stop();
                    }
                  }, _callee3);
                }));
                return function(_x4, _x5) {
                  return _ref.apply(this, arguments);
                };
              }());
            case 3:
              _context4.next = 12;
              break;
            case 5:
              _context4.prev = 5;
              _context4.t0 = _context4["catch"](0);
              _e = new Error("Failed to connect: ".concat(_context4.t0.message), {
                cause: _context4.t0
              });
              b(this, s).call(this, _e);
              _context4.next = 11;
              return this.disconnect(_e);
            case 11:
              throw _e;
            case 12:
            case "end":
              return _context4.stop();
          }
        }, _callee4, this, [
          [0, 5]
        ]);
      }));

      function connect() {
        return _connect.apply(this, arguments);
      }
      return connect;
    }()
  }, {
    key: "disconnect",
    value: function() {
      var _disconnect = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee6() {
        var _this3 = this;
        var r,
          _args6 = arguments;
        return _regeneratorRuntime2().wrap(function _callee6$(_context6) {
          while (1) switch (_context6.prev = _context6.next) {
            case 0:
              r = _args6.length > 0 && _args6[0] !== undefined ? _args6[0] : new Error("disconnect()");
              _context6.prev = 1;
              if (!b(this, e)) {
                _context6.next = 4;
                break;
              }
              return _context6.abrupt("return");
            case 4:
              g(this, e, !0);
              this.emitter.emit("error", r);
              k(this, n, o).call(this, "core", "disconnecting...");
              _context6.next = 9;
              return this.invokeHook("disconnect", {
                err: r
              }, /*#__PURE__*/ function() {
                var _ref2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee5(e, c) {
                  var l, d, h, f, w, m, u, y, E, p, _ref3, _ref4, _e2, _yield$_e, _yield$_e2, _c, _T, _T2$message;
                  return _regeneratorRuntime2().wrap(function _callee5$(_context5) {
                    while (1) switch (_context5.prev = _context5.next) {
                      case 0:
                        _context5.prev = 0;
                        g(_this3, t, null), b(_this3, i).clear();
                        _e2 = _this3.isConnected() ? new Promise(function(t) {
                          _this3.emitter.once("disconnected", function(e, a) {
                            t([e, a]);
                          });
                        }) : Promise.resolve([new Date(), r.message]);
                        _context5.next = 5;
                        return null == (l = b(_this3, a)) ? void 0 : l.cancel(r).catch(b(_this3, s));
                      case 5:
                        (null == (h = null == (d = _this3.port) ? void 0 : d.readable) ? void 0 : h.locked) && (null == (f = b(_this3, a)) || f.releaseLock());
                        _context5.next = 8;
                        return null == (m = null == (w = _this3.port) ? void 0 : w.writable) ? void 0 : m.close().catch(b(_this3, s));
                      case 8:
                        k(_this3, n, o).call(_this3, "core", "locked: readable = ".concat((_ref3 = null == (y = null == (u = _this3.port) ? void 0 : u.readable) ? void 0 : y.locked) !== null && _ref3 !== void 0 ? _ref3 : "?", ", writable = ").concat((_ref4 = null == (p = null == (E = _this3.port) ? void 0 : E.writable) ? void 0 : p.locked) !== null && _ref4 !== void 0 ? _ref4 : "?"));
                        _this3.port = null;
                        _context5.next = 12;
                        return _e2;
                      case 12:
                        _yield$_e = _context5.sent;
                        _yield$_e2 = _slicedToArray2(_yield$_e, 2);
                        _c = _yield$_e2[0];
                        _T = _yield$_e2[1];
                        k(_this3, n, o).call(_this3, "core", "disconnected at ".concat(_c.toISOString(), ", reason = ").concat(_T !== null && _T !== void 0 ? _T : r.message));
                        _context5.next = 22;
                        break;
                      case 19:
                        _context5.prev = 19;
                        _context5.t0 = _context5["catch"](0);
                        throw new Error((_T2$message = _context5.t0.message) !== null && _T2$message !== void 0 ? _T2$message : "Failed to disconnect", {
                          cause: _context5.t0
                        });
                      case 22:
                      case "end":
                        return _context5.stop();
                    }
                  }, _callee5, null, [
                    [0, 19]
                  ]);
                }));
                return function(_x6, _x7) {
                  return _ref2.apply(this, arguments);
                };
              }());
            case 9:
              _context6.prev = 9;
              g(this, e, !1);
              return _context6.finish(9);
            case 12:
            case "end":
              return _context6.stop();
          }
        }, _callee6, this, [
          [1, , 9, 12]
        ]);
      }));

      function disconnect() {
        return _disconnect.apply(this, arguments);
      }
      return disconnect;
    }()
  }, {
    key: "isConnected",
    value: function isConnected() {
      var _ref5;
      var t, e;
      return (_ref5 = null == (e = null == (t = null == this ? void 0 : this.port) ? void 0 : t.isOpen) ? void 0 : e.call(t)) !== null && _ref5 !== void 0 ? _ref5 : !1;
    }
  }, {
    key: "isDfu",
    value: function isDfu() {
      var _ref6;
      var t, e;
      return (_ref6 = null == (e = null == (t = null == this ? void 0 : this.port) ? void 0 : t.isDfu) ? void 0 : e.call(t)) !== null && _ref6 !== void 0 ? _ref6 : !1;
    }
  }, {
    key: "cmdGetAppVersion",
    value: function() {
      var _cmdGetAppVersion = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee7() {
        var t, e, _yield$e, a, i;
        return _regeneratorRuntime2().wrap(function _callee7$(_context7) {
          while (1) switch (_context7.prev = _context7.next) {
            case 0:
              t = A.Cmd.GET_APP_VERSION;
              _context7.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context7.sent;
              _context7.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context7.next = 8;
              return e();
            case 8:
              _yield$e = _context7.sent;
              a = _yield$e.status;
              i = _yield$e.data;
              if (!(a === A.UltraResCode.HF_TAG_OK && 1 === i.readUInt16BE(0))) {
                _context7.next = 13;
                break;
              }
              throw new Error("Unsupported protocol. Firmware update is required.");
            case 13:
              return _context7.abrupt("return", "".concat(i[0], ".").concat(i[1]));
            case 14:
            case "end":
              return _context7.stop();
          }
        }, _callee7, this);
      }));

      function cmdGetAppVersion() {
        return _cmdGetAppVersion.apply(this, arguments);
      }
      return cmdGetAppVersion;
    }()
  }, {
    key: "cmdChangeDeviceMode",
    value: function() {
      var _cmdChangeDeviceMode = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee8(e) {
        var a, i;
        return _regeneratorRuntime2().wrap(function _callee8$(_context8) {
          while (1) switch (_context8.prev = _context8.next) {
            case 0:
              if (A.isDeviceMode(e)) {
                _context8.next = 2;
                break;
              }
              throw new TypeError("Invalid device mode");
            case 2:
              a = A.Cmd.CHANGE_DEVICE_MODE;
              _context8.next = 5;
              return k(this, E, p).call(this, {
                cmd: a
              });
            case 5:
              i = _context8.sent;
              _context8.next = 8;
              return k(this, u, y).call(this, {
                cmd: a,
                data: M.b.pack("!B", e)
              });
            case 8:
              _context8.next = 10;
              return i();
            case 10:
              g(this, t, e);
            case 11:
            case "end":
              return _context8.stop();
          }
        }, _callee8, this);
      }));

      function cmdChangeDeviceMode(_x8) {
        return _cmdChangeDeviceMode.apply(this, arguments);
      }
      return cmdChangeDeviceMode;
    }()
  }, {
    key: "cmdGetDeviceMode",
    value: function() {
      var _cmdGetDeviceMode = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee9() {
        var e, a, i;
        return _regeneratorRuntime2().wrap(function _callee9$(_context9) {
          while (1) switch (_context9.prev = _context9.next) {
            case 0:
              e = A.Cmd.GET_DEVICE_MODE;
              _context9.next = 3;
              return k(this, E, p).call(this, {
                cmd: e
              });
            case 3:
              a = _context9.sent;
              _context9.next = 6;
              return k(this, u, y).call(this, {
                cmd: e
              });
            case 6:
              _context9.next = 8;
              return a();
            case 8:
              i = _context9.sent.data;
              return _context9.abrupt("return", (g(this, t, i[0]), b(this, t)));
            case 10:
            case "end":
              return _context9.stop();
          }
        }, _callee9, this);
      }));

      function cmdGetDeviceMode() {
        return _cmdGetDeviceMode.apply(this, arguments);
      }
      return cmdGetDeviceMode;
    }()
  }, {
    key: "assureDeviceMode",
    value: function() {
      var _assureDeviceMode = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee10(e) {
        return _regeneratorRuntime2().wrap(function _callee10$(_context10) {
          while (1) switch (_context10.prev = _context10.next) {
            case 0:
              _context10.t0 = b(this, t) !== e;
              if (!_context10.t0) {
                _context10.next = 4;
                break;
              }
              _context10.next = 4;
              return this.cmdChangeDeviceMode(e);
            case 4:
            case "end":
              return _context10.stop();
          }
        }, _callee10, this);
      }));

      function assureDeviceMode(_x9) {
        return _assureDeviceMode.apply(this, arguments);
      }
      return assureDeviceMode;
    }()
  }, {
    key: "cmdSlotSetActive",
    value: function() {
      var _cmdSlotSetActive = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee11(t) {
        var e, a;
        return _regeneratorRuntime2().wrap(function _callee11$(_context11) {
          while (1) switch (_context11.prev = _context11.next) {
            case 0:
              if (A.isSlot(t)) {
                _context11.next = 2;
                break;
              }
              throw new TypeError("Invalid slot");
            case 2:
              e = A.Cmd.SET_ACTIVE_SLOT;
              _context11.next = 5;
              return k(this, E, p).call(this, {
                cmd: e
              });
            case 5:
              a = _context11.sent;
              _context11.next = 8;
              return k(this, u, y).call(this, {
                cmd: e,
                data: M.b.pack("!B", t)
              });
            case 8:
              _context11.next = 10;
              return a();
            case 10:
            case "end":
              return _context11.stop();
          }
        }, _callee11, this);
      }));

      function cmdSlotSetActive(_x10) {
        return _cmdSlotSetActive.apply(this, arguments);
      }
      return cmdSlotSetActive;
    }()
  }, {
    key: "cmdSlotChangeTagType",
    value: function() {
      var _cmdSlotChangeTagType = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee12(t, e) {
        var a, i;
        return _regeneratorRuntime2().wrap(function _callee12$(_context12) {
          while (1) switch (_context12.prev = _context12.next) {
            case 0:
              if (A.isSlot(t)) {
                _context12.next = 2;
                break;
              }
              throw new TypeError("Invalid slot");
            case 2:
              if (A.isTagType(e)) {
                _context12.next = 4;
                break;
              }
              throw new TypeError("Invalid tagType");
            case 4:
              a = A.Cmd.SET_SLOT_TAG_TYPE;
              _context12.next = 7;
              return k(this, E, p).call(this, {
                cmd: a
              });
            case 7:
              i = _context12.sent;
              _context12.next = 10;
              return k(this, u, y).call(this, {
                cmd: a,
                data: M.b.pack("!BH", t, e)
              });
            case 10:
              _context12.next = 12;
              return i();
            case 12:
            case "end":
              return _context12.stop();
          }
        }, _callee12, this);
      }));

      function cmdSlotChangeTagType(_x11, _x12) {
        return _cmdSlotChangeTagType.apply(this, arguments);
      }
      return cmdSlotChangeTagType;
    }()
  }, {
    key: "cmdSlotResetTagType",
    value: function() {
      var _cmdSlotResetTagType = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee13(t, e) {
        var a, i;
        return _regeneratorRuntime2().wrap(function _callee13$(_context13) {
          while (1) switch (_context13.prev = _context13.next) {
            case 0:
              if (A.isSlot(t)) {
                _context13.next = 2;
                break;
              }
              throw new TypeError("Invalid slot");
            case 2:
              if (A.isTagType(e)) {
                _context13.next = 4;
                break;
              }
              throw new TypeError("Invalid tagType");
            case 4:
              a = A.Cmd.SET_SLOT_DATA_DEFAULT;
              _context13.next = 7;
              return k(this, E, p).call(this, {
                cmd: a
              });
            case 7:
              i = _context13.sent;
              _context13.next = 10;
              return k(this, u, y).call(this, {
                cmd: a,
                data: M.b.pack("!BH", t, e)
              });
            case 10:
              _context13.next = 12;
              return i();
            case 12:
            case "end":
              return _context13.stop();
          }
        }, _callee13, this);
      }));

      function cmdSlotResetTagType(_x13, _x14) {
        return _cmdSlotResetTagType.apply(this, arguments);
      }
      return cmdSlotResetTagType;
    }()
  }, {
    key: "cmdSlotSetEnable",
    value: function() {
      var _cmdSlotSetEnable = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee14(t, e, a) {
        var i, s;
        return _regeneratorRuntime2().wrap(function _callee14$(_context14) {
          while (1) switch (_context14.prev = _context14.next) {
            case 0:
              if (A.isSlot(t)) {
                _context14.next = 2;
                break;
              }
              throw new TypeError("Invalid slot");
            case 2:
              if (A.isValidFreqType(e)) {
                _context14.next = 4;
                break;
              }
              throw new TypeError("Invalid freq");
            case 4:
              if (!M.isNil(a)) {
                _context14.next = 6;
                break;
              }
              throw new TypeError("enable is required");
            case 6:
              i = A.Cmd.SET_SLOT_ENABLE;
              _context14.next = 9;
              return k(this, E, p).call(this, {
                cmd: i
              });
            case 9:
              s = _context14.sent;
              _context14.next = 12;
              return k(this, u, y).call(this, {
                cmd: i,
                data: M.b.pack("!BB?", t, e, a)
              });
            case 12:
              _context14.next = 14;
              return s();
            case 14:
            case "end":
              return _context14.stop();
          }
        }, _callee14, this);
      }));

      function cmdSlotSetEnable(_x15, _x16, _x17) {
        return _cmdSlotSetEnable.apply(this, arguments);
      }
      return cmdSlotSetEnable;
    }()
  }, {
    key: "slotChangeTagTypeAndActive",
    value: function() {
      var _slotChangeTagTypeAndActive = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee15(t, e, a) {
        return _regeneratorRuntime2().wrap(function _callee15$(_context15) {
          while (1) switch (_context15.prev = _context15.next) {
            case 0:
              if (A.isSlot(t)) {
                _context15.next = 2;
                break;
              }
              throw new TypeError("Invalid slot");
            case 2:
              if (M.isNil(e)) {
                _context15.next = 11;
                break;
              }
              if (!(!A.isTagType(e) || e <= A.TagType.LF_END)) {
                _context15.next = 5;
                break;
              }
              throw new TypeError("Invalid hfTagType = ".concat(e));
            case 5:
              _context15.next = 7;
              return this.cmdSlotChangeTagType(t, e);
            case 7:
              _context15.next = 9;
              return this.cmdSlotResetTagType(t, e);
            case 9:
              _context15.next = 11;
              return this.cmdSlotSetEnable(t, A.FreqType.HF, !0);
            case 11:
              if (M.isNil(a)) {
                _context15.next = 20;
                break;
              }
              if (!(!A.isTagType(a) || a > A.TagType.LF_END)) {
                _context15.next = 14;
                break;
              }
              throw new TypeError("Invalid lfTagType = ".concat(a));
            case 14:
              _context15.next = 16;
              return this.cmdSlotChangeTagType(t, a);
            case 16:
              _context15.next = 18;
              return this.cmdSlotResetTagType(t, a);
            case 18:
              _context15.next = 20;
              return this.cmdSlotSetEnable(t, A.FreqType.LF, !0);
            case 20:
              _context15.next = 22;
              return this.cmdSlotSaveSettings();
            case 22:
              _context15.next = 24;
              return this.cmdSlotSetActive(t);
            case 24:
            case "end":
              return _context15.stop();
          }
        }, _callee15, this);
      }));

      function slotChangeTagTypeAndActive(_x18, _x19, _x20) {
        return _slotChangeTagTypeAndActive.apply(this, arguments);
      }
      return slotChangeTagTypeAndActive;
    }()
  }, {
    key: "cmdSlotSetFreqName",
    value: function() {
      var _cmdSlotSetFreqName = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee16(t, e, a) {
        var i, s, r;
        return _regeneratorRuntime2().wrap(function _callee16$(_context16) {
          while (1) switch (_context16.prev = _context16.next) {
            case 0:
              if (A.isSlot(t)) {
                _context16.next = 2;
                break;
              }
              throw new TypeError("Invalid slot");
            case 2:
              if (A.isValidFreqType(e)) {
                _context16.next = 4;
                break;
              }
              throw new TypeError("Invalid freq");
            case 4:
              if (M.isString(a)) {
                _context16.next = 6;
                break;
              }
              throw new TypeError("name should be a string");
            case 6:
              i = M.b.from(a);
              if (M.inRange(i.length, 1, 33)) {
                _context16.next = 9;
                break;
              }
              throw new TypeError("byteLength of name should between 1 and 32");
            case 9:
              s = A.Cmd.SET_SLOT_TAG_NICK;
              _context16.next = 12;
              return k(this, E, p).call(this, {
                cmd: s
              });
            case 12:
              r = _context16.sent;
              _context16.next = 15;
              return k(this, u, y).call(this, {
                cmd: s,
                data: M.b.pack("!BB".concat(i.length, "s"), t, e, i)
              });
            case 15:
              _context16.next = 17;
              return r();
            case 17:
            case "end":
              return _context16.stop();
          }
        }, _callee16, this);
      }));

      function cmdSlotSetFreqName(_x21, _x22, _x23) {
        return _cmdSlotSetFreqName.apply(this, arguments);
      }
      return cmdSlotSetFreqName;
    }()
  }, {
    key: "cmdSlotGetFreqName",
    value: function() {
      var _cmdSlotGetFreqName = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee17(t, e) {
        var _a, _i;
        return _regeneratorRuntime2().wrap(function _callee17$(_context17) {
          while (1) switch (_context17.prev = _context17.next) {
            case 0:
              _context17.prev = 0;
              if (A.isSlot(t)) {
                _context17.next = 3;
                break;
              }
              throw new TypeError("Invalid slot");
            case 3:
              if (A.isValidFreqType(e)) {
                _context17.next = 5;
                break;
              }
              throw new TypeError("Invalid freq");
            case 5:
              _a = A.Cmd.GET_SLOT_TAG_NICK;
              _context17.next = 8;
              return k(this, E, p).call(this, {
                cmd: _a
              });
            case 8:
              _i = _context17.sent;
              _context17.next = 11;
              return k(this, u, y).call(this, {
                cmd: _a,
                data: M.b.pack("!BB", t, e)
              });
            case 11:
              _context17.next = 13;
              return _i();
            case 13:
              return _context17.abrupt("return", _context17.sent.data.toString("utf8"));
            case 16:
              _context17.prev = 16;
              _context17.t0 = _context17["catch"](0);
              if (!(_context17.t0.status === A.UltraResCode.FLASH_READ_FAIL)) {
                _context17.next = 20;
                break;
              }
              return _context17.abrupt("return");
            case 20:
              throw _context17.t0;
            case 21:
            case "end":
              return _context17.stop();
          }
        }, _callee17, this, [
          [0, 16]
        ]);
      }));

      function cmdSlotGetFreqName(_x24, _x25) {
        return _cmdSlotGetFreqName.apply(this, arguments);
      }
      return cmdSlotGetFreqName;
    }()
  }, {
    key: "cmdSlotSaveSettings",
    value: function() {
      var _cmdSlotSaveSettings = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee18() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee18$(_context18) {
          while (1) switch (_context18.prev = _context18.next) {
            case 0:
              t = A.Cmd.SLOT_DATA_CONFIG_SAVE;
              _context18.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context18.sent;
              _context18.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context18.next = 8;
              return e();
            case 8:
            case "end":
              return _context18.stop();
          }
        }, _callee18, this);
      }));

      function cmdSlotSaveSettings() {
        return _cmdSlotSaveSettings.apply(this, arguments);
      }
      return cmdSlotSaveSettings;
    }()
  }, {
    key: "cmdDfuEnter",
    value: function() {
      var _cmdDfuEnter = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee19() {
        var t, _e3;
        return _regeneratorRuntime2().wrap(function _callee19$(_context19) {
          while (1) switch (_context19.prev = _context19.next) {
            case 0:
              t = A.Cmd.ENTER_BOOTLOADER;
              _context19.next = 3;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 3:
              _e3 = 500;
            case 4:
              if (!(_e3 >= 0 && this.isConnected())) {
                _context19.next = 10;
                break;
              }
              _context19.next = 7;
              return D.sleep(10);
            case 7:
              _e3--;
              _context19.next = 4;
              break;
            case 10:
              _context19.t0 = this.isConnected();
              if (!_context19.t0) {
                _context19.next = 16;
                break;
              }
              _context19.next = 14;
              return this.disconnect(new Error("Enter bootloader mode"));
            case 14:
              _context19.next = 16;
              return D.sleep(500);
            case 16:
              k(this, n, o).call(this, "core", "cmdDfuEnter: device disconnected");
            case 17:
            case "end":
              return _context19.stop();
          }
        }, _callee19, this);
      }));

      function cmdDfuEnter() {
        return _cmdDfuEnter.apply(this, arguments);
      }
      return cmdDfuEnter;
    }()
  }, {
    key: "cmdGetDeviceChipId",
    value: function() {
      var _cmdGetDeviceChipId = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee20() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee20$(_context20) {
          while (1) switch (_context20.prev = _context20.next) {
            case 0:
              t = A.Cmd.GET_DEVICE_CHIP_ID;
              _context20.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context20.sent;
              _context20.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context20.next = 8;
              return e();
            case 8:
              return _context20.abrupt("return", _context20.sent.data.toString("hex"));
            case 9:
            case "end":
              return _context20.stop();
          }
        }, _callee20, this);
      }));

      function cmdGetDeviceChipId() {
        return _cmdGetDeviceChipId.apply(this, arguments);
      }
      return cmdGetDeviceChipId;
    }()
  }, {
    key: "cmdBleGetAddress",
    value: function() {
      var _cmdBleGetAddress = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee21() {
        var _N$match;
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee21$(_context21) {
          while (1) switch (_context21.prev = _context21.next) {
            case 0:
              t = A.Cmd.GET_DEVICE_ADDRESS;
              _context21.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context21.sent;
              _context21.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context21.t1 = N;
              _context21.next = 9;
              return e();
            case 9:
              _context21.t2 = _context21.sent.data;
              _context21.t3 = _N$match = (0, _context21.t1)(_context21.t2).match(/.{2}/g);
              _context21.t0 = _context21.t3 !== null;
              if (!_context21.t0) {
                _context21.next = 14;
                break;
              }
              _context21.t0 = _N$match !== void 0;
            case 14:
              if (!_context21.t0) {
                _context21.next = 18;
                break;
              }
              _context21.t4 = _N$match;
              _context21.next = 19;
              break;
            case 18:
              _context21.t4 = [];
            case 19:
              return _context21.abrupt("return", _context21.t4.join(":"));
            case 20:
            case "end":
              return _context21.stop();
          }
        }, _callee21, this);
      }));

      function cmdBleGetAddress() {
        return _cmdBleGetAddress.apply(this, arguments);
      }
      return cmdBleGetAddress;
    }()
  }, {
    key: "cmdSaveSettings",
    value: function() {
      var _cmdSaveSettings = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee22() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee22$(_context22) {
          while (1) switch (_context22.prev = _context22.next) {
            case 0:
              t = A.Cmd.SAVE_SETTINGS;
              _context22.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context22.sent;
              _context22.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context22.next = 8;
              return e();
            case 8:
            case "end":
              return _context22.stop();
          }
        }, _callee22, this);
      }));

      function cmdSaveSettings() {
        return _cmdSaveSettings.apply(this, arguments);
      }
      return cmdSaveSettings;
    }()
  }, {
    key: "cmdResetSettings",
    value: function() {
      var _cmdResetSettings = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee23() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee23$(_context23) {
          while (1) switch (_context23.prev = _context23.next) {
            case 0:
              t = A.Cmd.RESET_SETTINGS;
              _context23.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context23.sent;
              _context23.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context23.next = 8;
              return e();
            case 8:
            case "end":
              return _context23.stop();
          }
        }, _callee23, this);
      }));

      function cmdResetSettings() {
        return _cmdResetSettings.apply(this, arguments);
      }
      return cmdResetSettings;
    }()
  }, {
    key: "cmdSetAnimationMode",
    value: function() {
      var _cmdSetAnimationMode = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee24(t) {
        var e, a;
        return _regeneratorRuntime2().wrap(function _callee24$(_context24) {
          while (1) switch (_context24.prev = _context24.next) {
            case 0:
              if (A.isAnimationMode(t)) {
                _context24.next = 2;
                break;
              }
              throw new TypeError("Invalid mode");
            case 2:
              e = A.Cmd.SET_ANIMATION_MODE;
              _context24.next = 5;
              return k(this, E, p).call(this, {
                cmd: e
              });
            case 5:
              a = _context24.sent;
              _context24.next = 8;
              return k(this, u, y).call(this, {
                cmd: e,
                data: M.b.pack("!B", t)
              });
            case 8:
              _context24.next = 10;
              return a();
            case 10:
            case "end":
              return _context24.stop();
          }
        }, _callee24, this);
      }));

      function cmdSetAnimationMode(_x26) {
        return _cmdSetAnimationMode.apply(this, arguments);
      }
      return cmdSetAnimationMode;
    }()
  }, {
    key: "cmdGetAnimationMode",
    value: function() {
      var _cmdGetAnimationMode = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee25() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee25$(_context25) {
          while (1) switch (_context25.prev = _context25.next) {
            case 0:
              t = A.Cmd.GET_ANIMATION_MODE;
              _context25.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context25.sent;
              _context25.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context25.next = 8;
              return e();
            case 8:
              return _context25.abrupt("return", _context25.sent.data[0]);
            case 9:
            case "end":
              return _context25.stop();
          }
        }, _callee25, this);
      }));

      function cmdGetAnimationMode() {
        return _cmdGetAnimationMode.apply(this, arguments);
      }
      return cmdGetAnimationMode;
    }()
  }, {
    key: "cmdGetGitVersion",
    value: function() {
      var _cmdGetGitVersion = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee26() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee26$(_context26) {
          while (1) switch (_context26.prev = _context26.next) {
            case 0:
              t = A.Cmd.GET_GIT_VERSION;
              _context26.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context26.sent;
              _context26.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context26.next = 8;
              return e();
            case 8:
              return _context26.abrupt("return", _context26.sent.data.toString("utf8"));
            case 9:
            case "end":
              return _context26.stop();
          }
        }, _callee26, this);
      }));

      function cmdGetGitVersion() {
        return _cmdGetGitVersion.apply(this, arguments);
      }
      return cmdGetGitVersion;
    }()
  }, {
    key: "cmdSlotGetActive",
    value: function() {
      var _cmdSlotGetActive = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee27() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee27$(_context27) {
          while (1) switch (_context27.prev = _context27.next) {
            case 0:
              t = A.Cmd.GET_ACTIVE_SLOT;
              _context27.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context27.sent;
              _context27.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context27.next = 8;
              return e();
            case 8:
              return _context27.abrupt("return", _context27.sent.data[0]);
            case 9:
            case "end":
              return _context27.stop();
          }
        }, _callee27, this);
      }));

      function cmdSlotGetActive() {
        return _cmdSlotGetActive.apply(this, arguments);
      }
      return cmdSlotGetActive;
    }()
  }, {
    key: "cmdSlotGetInfo",
    value: function() {
      var _cmdSlotGetInfo = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee28() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee28$(_context28) {
          while (1) switch (_context28.prev = _context28.next) {
            case 0:
              t = A.Cmd.GET_SLOT_INFO;
              _context28.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context28.sent;
              _context28.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context28.t0 = C.SlotInfo;
              _context28.next = 9;
              return e();
            case 9:
              _context28.t1 = _context28.sent.data;
              return _context28.abrupt("return", _context28.t0.fromCmd1019.call(_context28.t0, _context28.t1));
            case 11:
            case "end":
              return _context28.stop();
          }
        }, _callee28, this);
      }));

      function cmdSlotGetInfo() {
        return _cmdSlotGetInfo.apply(this, arguments);
      }
      return cmdSlotGetInfo;
    }()
  }, {
    key: "cmdWipeFds",
    value: function() {
      var _cmdWipeFds = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee29() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee29$(_context29) {
          while (1) switch (_context29.prev = _context29.next) {
            case 0:
              t = A.Cmd.WIPE_FDS;
              _context29.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context29.sent;
              _context29.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context29.next = 8;
              return e();
            case 8:
            case "end":
              return _context29.stop();
          }
        }, _callee29, this);
      }));

      function cmdWipeFds() {
        return _cmdWipeFds.apply(this, arguments);
      }
      return cmdWipeFds;
    }()
  }, {
    key: "cmdSlotDeleteFreqName",
    value: function() {
      var _cmdSlotDeleteFreqName = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee30(t, e) {
        var _a2, _i2;
        return _regeneratorRuntime2().wrap(function _callee30$(_context30) {
          while (1) switch (_context30.prev = _context30.next) {
            case 0:
              _context30.prev = 0;
              if (A.isSlot(t)) {
                _context30.next = 3;
                break;
              }
              throw new TypeError("Invalid slot");
            case 3:
              if (A.isValidFreqType(e)) {
                _context30.next = 5;
                break;
              }
              throw new TypeError("Invalid freq");
            case 5:
              _a2 = A.Cmd.DELETE_SLOT_TAG_NICK;
              _context30.next = 8;
              return k(this, E, p).call(this, {
                cmd: _a2
              });
            case 8:
              _i2 = _context30.sent;
              _context30.next = 11;
              return k(this, u, y).call(this, {
                cmd: _a2,
                data: M.b.pack("!BB", t, e)
              });
            case 11:
              _context30.next = 13;
              return _i2();
            case 13:
              return _context30.abrupt("return", !0);
            case 16:
              _context30.prev = 16;
              _context30.t0 = _context30["catch"](0);
              if (!(_context30.t0.status === A.UltraResCode.FLASH_WRITE_FAIL)) {
                _context30.next = 20;
                break;
              }
              return _context30.abrupt("return", !1);
            case 20:
              throw _context30.t0;
            case 21:
            case "end":
              return _context30.stop();
          }
        }, _callee30, this, [
          [0, 16]
        ]);
      }));

      function cmdSlotDeleteFreqName(_x27, _x28) {
        return _cmdSlotDeleteFreqName.apply(this, arguments);
      }
      return cmdSlotDeleteFreqName;
    }()
  }, {
    key: "cmdSlotGetIsEnable",
    value: function() {
      var _cmdSlotGetIsEnable = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee31() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee31$(_context31) {
          while (1) switch (_context31.prev = _context31.next) {
            case 0:
              t = A.Cmd.GET_ENABLED_SLOTS;
              _context31.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context31.sent;
              _context31.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context31.t0 = C.SlotFreqIsEnable;
              _context31.next = 9;
              return e();
            case 9:
              _context31.t1 = _context31.sent.data;
              return _context31.abrupt("return", _context31.t0.fromCmd1023.call(_context31.t0, _context31.t1));
            case 11:
            case "end":
              return _context31.stop();
          }
        }, _callee31, this);
      }));

      function cmdSlotGetIsEnable() {
        return _cmdSlotGetIsEnable.apply(this, arguments);
      }
      return cmdSlotGetIsEnable;
    }()
  }, {
    key: "cmdSlotDeleteFreqType",
    value: function() {
      var _cmdSlotDeleteFreqType = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee32(t, e) {
        var a, i;
        return _regeneratorRuntime2().wrap(function _callee32$(_context32) {
          while (1) switch (_context32.prev = _context32.next) {
            case 0:
              if (A.isSlot(t)) {
                _context32.next = 2;
                break;
              }
              throw new TypeError("Invalid slot");
            case 2:
              if (A.isValidFreqType(e)) {
                _context32.next = 4;
                break;
              }
              throw new TypeError("Invalid freq");
            case 4:
              a = A.Cmd.DELETE_SLOT_SENSE_TYPE;
              _context32.next = 7;
              return k(this, E, p).call(this, {
                cmd: a
              });
            case 7:
              i = _context32.sent;
              _context32.next = 10;
              return k(this, u, y).call(this, {
                cmd: a,
                data: M.b.pack("!BB", t, e)
              });
            case 10:
              _context32.next = 12;
              return i();
            case 12:
            case "end":
              return _context32.stop();
          }
        }, _callee32, this);
      }));

      function cmdSlotDeleteFreqType(_x29, _x30) {
        return _cmdSlotDeleteFreqType.apply(this, arguments);
      }
      return cmdSlotDeleteFreqType;
    }()
  }, {
    key: "cmdGetBatteryInfo",
    value: function() {
      var _cmdGetBatteryInfo = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee33() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee33$(_context33) {
          while (1) switch (_context33.prev = _context33.next) {
            case 0:
              t = A.Cmd.GET_BATTERY_INFO;
              _context33.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context33.sent;
              _context33.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context33.t0 = C.BatteryInfo;
              _context33.next = 9;
              return e();
            case 9:
              _context33.t1 = _context33.sent.data;
              return _context33.abrupt("return", _context33.t0.fromCmd1025.call(_context33.t0, _context33.t1));
            case 11:
            case "end":
              return _context33.stop();
          }
        }, _callee33, this);
      }));

      function cmdGetBatteryInfo() {
        return _cmdGetBatteryInfo.apply(this, arguments);
      }
      return cmdGetBatteryInfo;
    }()
  }, {
    key: "cmdGetButtonPressAction",
    value: function() {
      var _cmdGetButtonPressAction = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee34(t) {
        var e, a;
        return _regeneratorRuntime2().wrap(function _callee34$(_context34) {
          while (1) switch (_context34.prev = _context34.next) {
            case 0:
              if (A.isButtonType(t)) {
                _context34.next = 2;
                break;
              }
              throw new TypeError("Invalid btn");
            case 2:
              e = A.Cmd.GET_BUTTON_PRESS_CONFIG;
              _context34.next = 5;
              return k(this, E, p).call(this, {
                cmd: e
              });
            case 5:
              a = _context34.sent;
              _context34.next = 8;
              return k(this, u, y).call(this, {
                cmd: e,
                data: M.b.pack("!B", t)
              });
            case 8:
              _context34.next = 10;
              return a();
            case 10:
              return _context34.abrupt("return", _context34.sent.data[0]);
            case 11:
            case "end":
              return _context34.stop();
          }
        }, _callee34, this);
      }));

      function cmdGetButtonPressAction(_x31) {
        return _cmdGetButtonPressAction.apply(this, arguments);
      }
      return cmdGetButtonPressAction;
    }()
  }, {
    key: "cmdSetButtonPressAction",
    value: function() {
      var _cmdSetButtonPressAction = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee35(t, e) {
        var a, i;
        return _regeneratorRuntime2().wrap(function _callee35$(_context35) {
          while (1) switch (_context35.prev = _context35.next) {
            case 0:
              if (A.isButtonType(t)) {
                _context35.next = 2;
                break;
              }
              throw new TypeError("Invalid btn");
            case 2:
              if (A.isButtonAction(e)) {
                _context35.next = 4;
                break;
              }
              throw new TypeError("Invalid action");
            case 4:
              a = A.Cmd.SET_BUTTON_PRESS_CONFIG;
              _context35.next = 7;
              return k(this, E, p).call(this, {
                cmd: a
              });
            case 7:
              i = _context35.sent;
              _context35.next = 10;
              return k(this, u, y).call(this, {
                cmd: a,
                data: M.b.pack("!BB", t, e)
              });
            case 10:
              _context35.next = 12;
              return i();
            case 12:
            case "end":
              return _context35.stop();
          }
        }, _callee35, this);
      }));

      function cmdSetButtonPressAction(_x32, _x33) {
        return _cmdSetButtonPressAction.apply(this, arguments);
      }
      return cmdSetButtonPressAction;
    }()
  }, {
    key: "cmdGetButtonLongPressAction",
    value: function() {
      var _cmdGetButtonLongPressAction = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee36(t) {
        var e, a;
        return _regeneratorRuntime2().wrap(function _callee36$(_context36) {
          while (1) switch (_context36.prev = _context36.next) {
            case 0:
              if (A.isButtonType(t)) {
                _context36.next = 2;
                break;
              }
              throw new TypeError("Invalid btn");
            case 2:
              e = A.Cmd.GET_LONG_BUTTON_PRESS_CONFIG;
              _context36.next = 5;
              return k(this, E, p).call(this, {
                cmd: e
              });
            case 5:
              a = _context36.sent;
              _context36.next = 8;
              return k(this, u, y).call(this, {
                cmd: e,
                data: M.b.pack("!B", t)
              });
            case 8:
              _context36.next = 10;
              return a();
            case 10:
              return _context36.abrupt("return", _context36.sent.data[0]);
            case 11:
            case "end":
              return _context36.stop();
          }
        }, _callee36, this);
      }));

      function cmdGetButtonLongPressAction(_x34) {
        return _cmdGetButtonLongPressAction.apply(this, arguments);
      }
      return cmdGetButtonLongPressAction;
    }()
  }, {
    key: "cmdSetButtonLongPressAction",
    value: function() {
      var _cmdSetButtonLongPressAction = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee37(t, e) {
        var a, i;
        return _regeneratorRuntime2().wrap(function _callee37$(_context37) {
          while (1) switch (_context37.prev = _context37.next) {
            case 0:
              if (A.isButtonType(t)) {
                _context37.next = 2;
                break;
              }
              throw new TypeError("Invalid btn");
            case 2:
              if (A.isButtonAction(e)) {
                _context37.next = 4;
                break;
              }
              throw new TypeError("Invalid action");
            case 4:
              a = A.Cmd.SET_LONG_BUTTON_PRESS_CONFIG;
              _context37.next = 7;
              return k(this, E, p).call(this, {
                cmd: a
              });
            case 7:
              i = _context37.sent;
              _context37.next = 10;
              return k(this, u, y).call(this, {
                cmd: a,
                data: M.b.pack("!BB", t, e)
              });
            case 10:
              _context37.next = 12;
              return i();
            case 12:
            case "end":
              return _context37.stop();
          }
        }, _callee37, this);
      }));

      function cmdSetButtonLongPressAction(_x35, _x36) {
        return _cmdSetButtonLongPressAction.apply(this, arguments);
      }
      return cmdSetButtonLongPressAction;
    }()
  }, {
    key: "cmdBleSetPairingKey",
    value: function() {
      var _cmdBleSetPairingKey = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee38(t) {
        var e, a;
        return _regeneratorRuntime2().wrap(function _callee38$(_context38) {
          while (1) switch (_context38.prev = _context38.next) {
            case 0:
              if (!(!M.isString(t) || !/^\d{6}$/.test(t))) {
                _context38.next = 2;
                break;
              }
              throw new TypeError("Invalid key, must be 6 digits");
            case 2:
              e = A.Cmd.SET_BLE_PAIRING_KEY;
              _context38.next = 5;
              return k(this, E, p).call(this, {
                cmd: e
              });
            case 5:
              a = _context38.sent;
              _context38.next = 8;
              return k(this, u, y).call(this, {
                cmd: e,
                data: M.b.from(t)
              });
            case 8:
              _context38.next = 10;
              return a();
            case 10:
            case "end":
              return _context38.stop();
          }
        }, _callee38, this);
      }));

      function cmdBleSetPairingKey(_x37) {
        return _cmdBleSetPairingKey.apply(this, arguments);
      }
      return cmdBleSetPairingKey;
    }()
  }, {
    key: "cmdBleGetPairingKey",
    value: function() {
      var _cmdBleGetPairingKey = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee39() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee39$(_context39) {
          while (1) switch (_context39.prev = _context39.next) {
            case 0:
              t = A.Cmd.GET_BLE_PAIRING_KEY;
              _context39.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context39.sent;
              _context39.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context39.next = 8;
              return e();
            case 8:
              return _context39.abrupt("return", _context39.sent.data.toString("utf8"));
            case 9:
            case "end":
              return _context39.stop();
          }
        }, _callee39, this);
      }));

      function cmdBleGetPairingKey() {
        return _cmdBleGetPairingKey.apply(this, arguments);
      }
      return cmdBleGetPairingKey;
    }()
  }, {
    key: "cmdBleDeleteAllBonds",
    value: function() {
      var _cmdBleDeleteAllBonds = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee40() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee40$(_context40) {
          while (1) switch (_context40.prev = _context40.next) {
            case 0:
              t = A.Cmd.DELETE_ALL_BLE_BONDS;
              _context40.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context40.sent;
              _context40.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context40.next = 8;
              return e();
            case 8:
            case "end":
              return _context40.stop();
          }
        }, _callee40, this);
      }));

      function cmdBleDeleteAllBonds() {
        return _cmdBleDeleteAllBonds.apply(this, arguments);
      }
      return cmdBleDeleteAllBonds;
    }()
  }, {
    key: "cmdGetDeviceModel",
    value: function() {
      var _cmdGetDeviceModel = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee41() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee41$(_context41) {
          while (1) switch (_context41.prev = _context41.next) {
            case 0:
              t = A.Cmd.GET_DEVICE_MODEL;
              _context41.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context41.sent;
              _context41.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context41.next = 8;
              return e();
            case 8:
              return _context41.abrupt("return", _context41.sent.data[0]);
            case 9:
            case "end":
              return _context41.stop();
          }
        }, _callee41, this);
      }));

      function cmdGetDeviceModel() {
        return _cmdGetDeviceModel.apply(this, arguments);
      }
      return cmdGetDeviceModel;
    }()
  }, {
    key: "cmdGetDeviceSettings",
    value: function() {
      var _cmdGetDeviceSettings = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee42() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee42$(_context42) {
          while (1) switch (_context42.prev = _context42.next) {
            case 0:
              t = A.Cmd.GET_DEVICE_SETTINGS;
              _context42.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context42.sent;
              _context42.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context42.t0 = C.DeviceSettings;
              _context42.next = 9;
              return e();
            case 9:
              _context42.t1 = _context42.sent.data;
              return _context42.abrupt("return", _context42.t0.fromCmd1034.call(_context42.t0, _context42.t1));
            case 11:
            case "end":
              return _context42.stop();
          }
        }, _callee42, this);
      }));

      function cmdGetDeviceSettings() {
        return _cmdGetDeviceSettings.apply(this, arguments);
      }
      return cmdGetDeviceSettings;
    }()
  }, {
    key: "cmdGetSupportedCmds",
    value: function() {
      var _cmdGetSupportedCmds = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee43() {
        var t, e, a, i, _s;
        return _regeneratorRuntime2().wrap(function _callee43$(_context43) {
          while (1) switch (_context43.prev = _context43.next) {
            case 0:
              t = A.Cmd.GET_DEVICE_CAPABILITIES;
              _context43.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context43.sent;
              _context43.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context43.next = 8;
              return e();
            case 8:
              a = _context43.sent.data;
              i = new Set();
              for (_s = 0; _s < a.length; _s += 2) i.add(a.readUInt16BE(_s));
              return _context43.abrupt("return", i);
            case 12:
            case "end":
              return _context43.stop();
          }
        }, _callee43, this);
      }));

      function cmdGetSupportedCmds() {
        return _cmdGetSupportedCmds.apply(this, arguments);
      }
      return cmdGetSupportedCmds;
    }()
  }, {
    key: "isCmdSupported",
    value: function() {
      var _isCmdSupported = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee44(t) {
        return _regeneratorRuntime2().wrap(function _callee44$(_context44) {
          while (1) switch (_context44.prev = _context44.next) {
            case 0:
              _context44.t0 = 0 === b(this, i).size;
              if (!_context44.t0) {
                _context44.next = 9;
                break;
              }
              _context44.t1 = g;
              _context44.t2 = this;
              _context44.t3 = i;
              _context44.next = 7;
              return this.cmdGetSupportedCmds();
            case 7:
              _context44.t4 = _context44.sent;
              (0, _context44.t1)(_context44.t2, _context44.t3, _context44.t4);
            case 9:
              return _context44.abrupt("return", b(this, i).has(t));
            case 10:
            case "end":
              return _context44.stop();
          }
        }, _callee44, this);
      }));

      function isCmdSupported(_x38) {
        return _isCmdSupported.apply(this, arguments);
      }
      return isCmdSupported;
    }()
  }, {
    key: "cmdBleGetPairingMode",
    value: function() {
      var _cmdBleGetPairingMode = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee45() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee45$(_context45) {
          while (1) switch (_context45.prev = _context45.next) {
            case 0:
              t = A.Cmd.GET_BLE_PAIRING_ENABLE;
              _context45.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context45.sent;
              _context45.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context45.next = 8;
              return e();
            case 8:
              _context45.t0 = _context45.sent.data[0];
              return _context45.abrupt("return", 1 === _context45.t0);
            case 10:
            case "end":
              return _context45.stop();
          }
        }, _callee45, this);
      }));

      function cmdBleGetPairingMode() {
        return _cmdBleGetPairingMode.apply(this, arguments);
      }
      return cmdBleGetPairingMode;
    }()
  }, {
    key: "cmdBleSetPairingMode",
    value: function() {
      var _cmdBleSetPairingMode = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee46(t) {
        var e, a;
        return _regeneratorRuntime2().wrap(function _callee46$(_context46) {
          while (1) switch (_context46.prev = _context46.next) {
            case 0:
              if (!M.isNil(t)) {
                _context46.next = 2;
                break;
              }
              throw new TypeError("enable is required");
            case 2:
              e = A.Cmd.SET_BLE_PAIRING_ENABLE;
              _context46.next = 5;
              return k(this, E, p).call(this, {
                cmd: e
              });
            case 5:
              a = _context46.sent;
              _context46.next = 8;
              return k(this, u, y).call(this, {
                cmd: e,
                data: M.b.pack("!?", t)
              });
            case 8:
              _context46.next = 10;
              return a();
            case 10:
            case "end":
              return _context46.stop();
          }
        }, _callee46, this);
      }));

      function cmdBleSetPairingMode(_x39) {
        return _cmdBleSetPairingMode.apply(this, arguments);
      }
      return cmdBleSetPairingMode;
    }()
  }, {
    key: "cmdSlotGetFreqNames",
    value: function() {
      var _cmdSlotGetFreqNames = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee47() {
        var t, e, a, i, s, _r, _t, _i3, _arr, _e4, _a3;
        return _regeneratorRuntime2().wrap(function _callee47$(_context47) {
          while (1) switch (_context47.prev = _context47.next) {
            case 0:
              e = A.Cmd.GET_ALL_SLOT_NICKS;
              _context47.next = 3;
              return k(this, E, p).call(this, {
                cmd: e
              });
            case 3:
              a = _context47.sent;
              _context47.next = 6;
              return k(this, u, y).call(this, {
                cmd: e
              });
            case 6:
              _context47.next = 8;
              return a();
            case 8:
              _context47.t0 = t = _context47.sent;
              if (!(null == _context47.t0)) {
                _context47.next = 13;
                break;
              }
              _context47.t1 = void 0;
              _context47.next = 14;
              break;
            case 13:
              _context47.t1 = t.data;
            case 14:
              i = _context47.t1;
              s = [];
              for (_r = 0; _r < 8; _r++) {
                _t = {};
                for (_i3 = 0, _arr = [A.FreqType.HF, A.FreqType.LF]; _i3 < _arr.length; _i3++) {
                  _e4 = _arr[_i3];
                  _a3 = void 0;
                  i.length >= 1 && (i[0] > 0 && (_a3 = i.subarray(1, 1 + i[0]).toString("utf8")), i = i.subarray(1 + i[0])), _t[_e4] = _a3;
                }
                s.push(_t);
              }
              return _context47.abrupt("return", s);
            case 18:
            case "end":
              return _context47.stop();
          }
        }, _callee47, this);
      }));

      function cmdSlotGetFreqNames() {
        return _cmdSlotGetFreqNames.apply(this, arguments);
      }
      return cmdSlotGetFreqNames;
    }()
  }, {
    key: "cmdHf14aScan",
    value: function() {
      var _cmdHf14aScan = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee48() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee48$(_context48) {
          while (1) switch (_context48.prev = _context48.next) {
            case 0:
              _context48.next = 2;
              return this.assureDeviceMode(A.DeviceMode.READER);
            case 2:
              t = A.Cmd.HF14A_SCAN;
              _context48.next = 5;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 5:
              e = _context48.sent;
              _context48.next = 8;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 8:
              _context48.t0 = C.Hf14aAntiColl;
              _context48.next = 11;
              return e();
            case 11:
              _context48.t1 = _context48.sent.data;
              return _context48.abrupt("return", _context48.t0.fromCmd2000.call(_context48.t0, _context48.t1));
            case 13:
            case "end":
              return _context48.stop();
          }
        }, _callee48, this);
      }));

      function cmdHf14aScan() {
        return _cmdHf14aScan.apply(this, arguments);
      }
      return cmdHf14aScan;
    }()
  }, {
    key: "cmdMf1IsSupport",
    value: function() {
      var _cmdMf1IsSupport = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee49() {
        var t, _e5;
        return _regeneratorRuntime2().wrap(function _callee49$(_context49) {
          while (1) switch (_context49.prev = _context49.next) {
            case 0:
              _context49.prev = 0;
              _context49.next = 3;
              return this.assureDeviceMode(A.DeviceMode.READER);
            case 3:
              t = A.Cmd.MF1_DETECT_SUPPORT;
              _context49.next = 6;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 6:
              _e5 = _context49.sent;
              _context49.next = 9;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 9:
              _context49.next = 11;
              return _e5();
            case 11:
              return _context49.abrupt("return", !0);
            case 14:
              _context49.prev = 14;
              _context49.t0 = _context49["catch"](0);
              if (!(_context49.t0.status === A.UltraResCode.HF_ERR_STAT)) {
                _context49.next = 18;
                break;
              }
              return _context49.abrupt("return", !1);
            case 18:
              throw _context49.t0;
            case 19:
            case "end":
              return _context49.stop();
          }
        }, _callee49, this, [
          [0, 14]
        ]);
      }));

      function cmdMf1IsSupport() {
        return _cmdMf1IsSupport.apply(this, arguments);
      }
      return cmdMf1IsSupport;
    }()
  }, {
    key: "cmdMf1TestPrngType",
    value: function() {
      var _cmdMf1TestPrngType = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee50() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee50$(_context50) {
          while (1) switch (_context50.prev = _context50.next) {
            case 0:
              _context50.next = 2;
              return this.assureDeviceMode(A.DeviceMode.READER);
            case 2:
              t = A.Cmd.MF1_DETECT_NT_LEVEL;
              _context50.next = 5;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 5:
              e = _context50.sent;
              _context50.next = 8;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 8:
              _context50.next = 10;
              return e();
            case 10:
              return _context50.abrupt("return", _context50.sent.data[0]);
            case 11:
            case "end":
              return _context50.stop();
          }
        }, _callee50, this);
      }));

      function cmdMf1TestPrngType() {
        return _cmdMf1TestPrngType.apply(this, arguments);
      }
      return cmdMf1TestPrngType;
    }()
  }, {
    key: "cmdMf1AcquireStaticNested",
    value: function() {
      var _cmdMf1AcquireStaticNested = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee51(t, e) {
        var a, i;
        return _regeneratorRuntime2().wrap(function _callee51$(_context51) {
          while (1) switch (_context51.prev = _context51.next) {
            case 0:
              if (!(F(t.block, t.keyType, t.key, "known."), !v(e.block))) {
                _context51.next = 2;
                break;
              }
              throw new TypeError("Invalid target.block");
            case 2:
              if (A.isMf1KeyType(e.keyType)) {
                _context51.next = 4;
                break;
              }
              throw new TypeError("Invalid target.keyType");
            case 4:
              _context51.next = 6;
              return this.assureDeviceMode(A.DeviceMode.READER);
            case 6:
              a = A.Cmd.MF1_STATIC_NESTED_ACQUIRE;
              _context51.next = 9;
              return k(this, E, p).call(this, {
                cmd: a
              });
            case 9:
              i = _context51.sent;
              _context51.next = 12;
              return k(this, u, y).call(this, {
                cmd: a,
                data: M.b.pack("!BB6sBB", t.keyType, t.block, t.key, e.keyType, e.block)
              });
            case 12:
              _context51.t0 = C.Mf1AcquireStaticNestedRes;
              _context51.next = 15;
              return i();
            case 15:
              _context51.t1 = _context51.sent.data;
              return _context51.abrupt("return", _context51.t0.fromCmd2003.call(_context51.t0, _context51.t1));
            case 17:
            case "end":
              return _context51.stop();
          }
        }, _callee51, this);
      }));

      function cmdMf1AcquireStaticNested(_x40, _x41) {
        return _cmdMf1AcquireStaticNested.apply(this, arguments);
      }
      return cmdMf1AcquireStaticNested;
    }()
  }, {
    key: "cmdMf1AcquireDarkside",
    value: function() {
      var _cmdMf1AcquireDarkside = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee52(t, e, a) {
        var i,
          s,
          r,
          _args52 = arguments;
        return _regeneratorRuntime2().wrap(function _callee52$(_context52) {
          while (1) switch (_context52.prev = _context52.next) {
            case 0:
              i = _args52.length > 3 && _args52[3] !== undefined ? _args52[3] : 30;
              if (M.isSafeInteger(t)) {
                _context52.next = 3;
                break;
              }
              throw new TypeError("Invalid block");
            case 3:
              if (A.isMf1KeyType(e)) {
                _context52.next = 5;
                break;
              }
              throw new TypeError("Invalid keyType");
            case 5:
              if (!M.isNil(a)) {
                _context52.next = 7;
                break;
              }
              throw new TypeError("Invalid isFirst");
            case 7:
              if (M.isSafeInteger(i)) {
                _context52.next = 9;
                break;
              }
              throw new TypeError("Invalid syncMax");
            case 9:
              _context52.next = 11;
              return this.assureDeviceMode(A.DeviceMode.READER);
            case 11:
              s = A.Cmd.MF1_DARKSIDE_ACQUIRE;
              _context52.next = 14;
              return k(this, E, p).call(this, {
                cmd: s,
                timeout: 1e4 * i
              });
            case 14:
              r = _context52.sent;
              _context52.next = 17;
              return k(this, u, y).call(this, {
                cmd: s,
                data: M.b.pack("!BB?B", e, t, a, i)
              });
            case 17:
              _context52.t0 = C.Mf1DarksideRes;
              _context52.next = 20;
              return r();
            case 20:
              _context52.t1 = _context52.sent.data;
              return _context52.abrupt("return", _context52.t0.fromCmd2004.call(_context52.t0, _context52.t1));
            case 22:
            case "end":
              return _context52.stop();
          }
        }, _callee52, this);
      }));

      function cmdMf1AcquireDarkside(_x42, _x43, _x44) {
        return _cmdMf1AcquireDarkside.apply(this, arguments);
      }
      return cmdMf1AcquireDarkside;
    }()
  }, {
    key: "cmdMf1TestNtDistance",
    value: function() {
      var _cmdMf1TestNtDistance = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee53(t) {
        var e, a;
        return _regeneratorRuntime2().wrap(function _callee53$(_context53) {
          while (1) switch (_context53.prev = _context53.next) {
            case 0:
              F(t.block, t.keyType, t.key, "known.");
              _context53.next = 3;
              return this.assureDeviceMode(A.DeviceMode.READER);
            case 3:
              e = A.Cmd.MF1_DETECT_NT_DIST;
              _context53.next = 6;
              return k(this, E, p).call(this, {
                cmd: e
              });
            case 6:
              a = _context53.sent;
              _context53.next = 9;
              return k(this, u, y).call(this, {
                cmd: e,
                data: M.b.pack("!BB6s", t.keyType, t.block, t.key)
              });
            case 9:
              _context53.t0 = C.Mf1NtDistanceRes;
              _context53.next = 12;
              return a();
            case 12:
              _context53.t1 = _context53.sent.data;
              return _context53.abrupt("return", _context53.t0.fromCmd2005.call(_context53.t0, _context53.t1));
            case 14:
            case "end":
              return _context53.stop();
          }
        }, _callee53, this);
      }));

      function cmdMf1TestNtDistance(_x45) {
        return _cmdMf1TestNtDistance.apply(this, arguments);
      }
      return cmdMf1TestNtDistance;
    }()
  }, {
    key: "cmdMf1AcquireNested",
    value: function() {
      var _cmdMf1AcquireNested = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee54(t, e) {
        var a, i;
        return _regeneratorRuntime2().wrap(function _callee54$(_context54) {
          while (1) switch (_context54.prev = _context54.next) {
            case 0:
              if (M.isSafeInteger(e.block)) {
                _context54.next = 2;
                break;
              }
              throw new TypeError("Invalid target.block");
            case 2:
              _context54.next = 4;
              return this.assureDeviceMode(A.DeviceMode.READER);
            case 4:
              a = A.Cmd.MF1_NESTED_ACQUIRE;
              _context54.next = 7;
              return k(this, E, p).call(this, {
                cmd: a
              });
            case 7:
              i = _context54.sent;
              _context54.next = 10;
              return k(this, u, y).call(this, {
                cmd: a,
                data: M.b.pack("!BB6sBB", t.keyType, t.block, t.key, e.keyType, e.block)
              });
            case 10:
              _context54.t0 = C.Mf1NestedRes;
              _context54.next = 13;
              return i();
            case 13:
              _context54.t1 = _context54.sent.data;
              return _context54.abrupt("return", _context54.t0.fromCmd2006.call(_context54.t0, _context54.t1));
            case 15:
            case "end":
              return _context54.stop();
          }
        }, _callee54, this);
      }));

      function cmdMf1AcquireNested(_x46, _x47) {
        return _cmdMf1AcquireNested.apply(this, arguments);
      }
      return cmdMf1AcquireNested;
    }()
  }, {
    key: "cmdMf1CheckBlockKey",
    value: function() {
      var _cmdMf1CheckBlockKey = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee55(t) {
        var e, a, i, _t2, _s2;
        return _regeneratorRuntime2().wrap(function _callee55$(_context55) {
          while (1) switch (_context55.prev = _context55.next) {
            case 0:
              e = t.block, a = t.keyType, i = t.key;
              _context55.prev = 1;
              F(e, a, i);
              _context55.next = 5;
              return this.assureDeviceMode(A.DeviceMode.READER);
            case 5:
              _t2 = A.Cmd.MF1_AUTH_ONE_KEY_BLOCK;
              _context55.next = 8;
              return k(this, E, p).call(this, {
                cmd: _t2
              });
            case 8:
              _s2 = _context55.sent;
              _context55.next = 11;
              return k(this, u, y).call(this, {
                cmd: _t2,
                data: M.b.pack("!BB6s", a, e, i)
              });
            case 11:
              _context55.next = 13;
              return _s2();
            case 13:
              return _context55.abrupt("return", !0);
            case 16:
              _context55.prev = 16;
              _context55.t0 = _context55["catch"](1);
              if (!(_context55.t0.status === A.UltraResCode.MF_ERR_AUTH)) {
                _context55.next = 20;
                break;
              }
              return _context55.abrupt("return", !1);
            case 20:
              throw _context55.t0;
            case 21:
            case "end":
              return _context55.stop();
          }
        }, _callee55, this, [
          [1, 16]
        ]);
      }));

      function cmdMf1CheckBlockKey(_x48) {
        return _cmdMf1CheckBlockKey.apply(this, arguments);
      }
      return cmdMf1CheckBlockKey;
    }()
  }, {
    key: "cmdMf1ReadBlock",
    value: function() {
      var _cmdMf1ReadBlock = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee56(t) {
        var e, a, i, s, r;
        return _regeneratorRuntime2().wrap(function _callee56$(_context56) {
          while (1) switch (_context56.prev = _context56.next) {
            case 0:
              e = t.block, a = t.keyType, i = t.key;
              F(e, a, i);
              _context56.next = 4;
              return this.assureDeviceMode(A.DeviceMode.READER);
            case 4:
              s = A.Cmd.MF1_READ_ONE_BLOCK;
              _context56.next = 7;
              return k(this, E, p).call(this, {
                cmd: s
              });
            case 7:
              r = _context56.sent;
              _context56.next = 10;
              return k(this, u, y).call(this, {
                cmd: s,
                data: M.b.pack("!BB6s", a, e, i)
              });
            case 10:
              _context56.next = 12;
              return r();
            case 12:
              return _context56.abrupt("return", _context56.sent.data);
            case 13:
            case "end":
              return _context56.stop();
          }
        }, _callee56, this);
      }));

      function cmdMf1ReadBlock(_x49) {
        return _cmdMf1ReadBlock.apply(this, arguments);
      }
      return cmdMf1ReadBlock;
    }()
  }, {
    key: "cmdMf1WriteBlock",
    value: function() {
      var _cmdMf1WriteBlock = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee57(t) {
        var e, a, i, s, r, c;
        return _regeneratorRuntime2().wrap(function _callee57$(_context57) {
          while (1) switch (_context57.prev = _context57.next) {
            case 0:
              e = t.block, a = t.keyType, i = t.key, s = t.data;
              F(e, a, i);
              C.bufIsLenOrFail(s, 16, "data");
              _context57.next = 5;
              return this.assureDeviceMode(A.DeviceMode.READER);
            case 5:
              r = A.Cmd.MF1_WRITE_ONE_BLOCK;
              _context57.next = 8;
              return k(this, E, p).call(this, {
                cmd: r
              });
            case 8:
              c = _context57.sent;
              _context57.next = 11;
              return k(this, u, y).call(this, {
                cmd: r,
                data: M.b.pack("!BB6s16s", a, e, i, s)
              });
            case 11:
              _context57.next = 13;
              return c();
            case 13:
            case "end":
              return _context57.stop();
          }
        }, _callee57, this);
      }));

      function cmdMf1WriteBlock(_x50) {
        return _cmdMf1WriteBlock.apply(this, arguments);
      }
      return cmdMf1WriteBlock;
    }()
  }, {
    key: "hf14aInfo",
    value: function() {
      var _hf14aInfo = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee58() {
        var t, e, _iterator2, _step2, _a4, _e6;
        return _regeneratorRuntime2().wrap(function _callee58$(_context58) {
          while (1) switch (_context58.prev = _context58.next) {
            case 0:
              t = [];
              _context58.next = 3;
              return this.cmdHf14aScan();
            case 3:
              e = _context58.sent;
              _iterator2 = _createForOfIteratorHelper2(e);
              try {
                for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
                  _a4 = _step2.value;
                  _e6 = {
                    antiColl: _a4,
                    nxpTypeBySak: A.NxpTypeBySak.get(_a4.sak[0])
                  };
                  t.push(_e6);
                }
              } catch (err) {
                err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
                _iterator2.e(err);
              } finally {
                _iterator2.f();
              }
              _context58.t0 = 1 === e.length;
              if (!_context58.t0) {
                _context58.next = 11;
                break;
              }
              _context58.next = 10;
              return this.cmdMf1IsSupport();
            case 10:
              _context58.t0 = _context58.sent;
            case 11:
              _context58.t1 = _context58.t0;
              if (!_context58.t1) {
                _context58.next = 16;
                break;
              }
              _context58.next = 15;
              return this.cmdMf1TestPrngType();
            case 15:
              t[0].prngType = _context58.sent;
            case 16:
              return _context58.abrupt("return", t);
            case 17:
            case "end":
              return _context58.stop();
          }
        }, _callee58, this);
      }));

      function hf14aInfo() {
        return _hf14aInfo.apply(this, arguments);
      }
      return hf14aInfo;
    }()
  }, {
    key: "cmdHf14aRaw",
    value: function() {
      var _cmdHf14aRaw = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee59(t) {
        var _t$activateRfField, e, _t$waitResponse, a, _t$appendCrc, i, _t$autoSelect, s, _t$keepRfField, r, _t$checkResponseCrc, c, _t$dataBitLength, n, _t$timeout, o, _t$data, l, d, _i4, _arr2, _arr2$_i, w, m, h, f;
        return _regeneratorRuntime2().wrap(function _callee59$(_context59) {
          while (1) switch (_context59.prev = _context59.next) {
            case 0:
              _t$activateRfField = t.activateRfField, e = _t$activateRfField === void 0 ? !1 : _t$activateRfField, _t$waitResponse = t.waitResponse, a = _t$waitResponse === void 0 ? !0 : _t$waitResponse, _t$appendCrc = t.appendCrc, i = _t$appendCrc === void 0 ? !1 : _t$appendCrc, _t$autoSelect = t.autoSelect, s = _t$autoSelect === void 0 ? !1 : _t$autoSelect, _t$keepRfField = t.keepRfField, r = _t$keepRfField === void 0 ? !1 : _t$keepRfField, _t$checkResponseCrc = t.checkResponseCrc, c = _t$checkResponseCrc === void 0 ? !1 : _t$checkResponseCrc, _t$dataBitLength = t.dataBitLength, n = _t$dataBitLength === void 0 ? 0 : _t$dataBitLength, _t$timeout = t.timeout, o = _t$timeout === void 0 ? 1e3 : _t$timeout, _t$data = t.data, l = _t$data === void 0 ? new M.b() : _t$data;
              if (M.b.isBuffer(l)) {
                _context59.next = 3;
                break;
              }
              throw new TypeError("data must be a Buffer");
            case 3:
              if (M.isSafeInteger(o)) {
                _context59.next = 5;
                break;
              }
              throw new TypeError("Invalid timeout");
            case 5:
              if (M.isSafeInteger(n)) {
                _context59.next = 7;
                break;
              }
              throw new TypeError("Invalid dataBitLength");
            case 7:
              n = 8 * (l.length - 1) + (n + 7) % 8 + 1;
              d = M.b.pack("!xHH".concat(l.length, "s"), o, n, l);
              for (_i4 = 0, _arr2 = [
                  [0, e],
                  [1, a],
                  [2, i],
                  [3, s],
                  [4, r],
                  [5, c]
                ]; _i4 < _arr2.length; _i4++) {
                _arr2$_i = _slicedToArray2(_arr2[_i4], 2), w = _arr2$_i[0], m = _arr2$_i[1];
                d.writeBitMSB(m, w);
              }
              _context59.next = 12;
              return this.assureDeviceMode(A.DeviceMode.READER);
            case 12:
              h = A.Cmd.HF14A_RAW;
              _context59.next = 15;
              return k(this, E, p).call(this, {
                cmd: h,
                timeout: 5e3 + o
              });
            case 15:
              f = _context59.sent;
              _context59.next = 18;
              return k(this, u, y).call(this, {
                cmd: h,
                data: d
              });
            case 18:
              _context59.next = 20;
              return f();
            case 20:
              return _context59.abrupt("return", _context59.sent.data);
            case 21:
            case "end":
              return _context59.stop();
          }
        }, _callee59, this);
      }));

      function cmdHf14aRaw(_x51) {
        return _cmdHf14aRaw.apply(this, arguments);
      }
      return cmdHf14aRaw;
    }()
  }, {
    key: "cmdMf1VblockManipulate",
    value: function() {
      var _cmdMf1VblockManipulate = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee60(t, e, a, i) {
        var s, r, c;
        return _regeneratorRuntime2().wrap(function _callee60$(_context60) {
          while (1) switch (_context60.prev = _context60.next) {
            case 0:
              if (!(F(t.block, t.keyType, t.key, "src."), F(i.block, i.keyType, i.key, "dst."), !A.isMf1VblockOperator(e))) {
                _context60.next = 2;
                break;
              }
              throw new TypeError("Invalid operator");
            case 2:
              if (M.isSafeInteger(a)) {
                _context60.next = 4;
                break;
              }
              throw new TypeError("Invalid operand");
            case 4:
              _context60.next = 6;
              return this.assureDeviceMode(A.DeviceMode.READER);
            case 6:
              s = A.Cmd.MF1_MANIPULATE_VALUE_BLOCK;
              r = M.b.pack("!BB6sBiBB6s", t.keyType, t.block, t.key, e, a, i.keyType, i.block, i.key);
              _context60.next = 10;
              return k(this, E, p).call(this, {
                cmd: s
              });
            case 10:
              c = _context60.sent;
              _context60.next = 13;
              return k(this, u, y).call(this, {
                cmd: s,
                data: r
              });
            case 13:
              _context60.next = 15;
              return c();
            case 15:
            case "end":
              return _context60.stop();
          }
        }, _callee60, this);
      }));

      function cmdMf1VblockManipulate(_x52, _x53, _x54, _x55) {
        return _cmdMf1VblockManipulate.apply(this, arguments);
      }
      return cmdMf1VblockManipulate;
    }()
  }, {
    key: "mf1VblockGetValue",
    value: function() {
      var _mf1VblockGetValue = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee61(t) {
        var e, _M$times, _M$times2, a, i, s, _e$subarray, _e$subarray2, r, c, n, o;
        return _regeneratorRuntime2().wrap(function _callee61$(_context61) {
          while (1) switch (_context61.prev = _context61.next) {
            case 0:
              _context61.next = 2;
              return this.cmdMf1ReadBlock(t);
            case 2:
              e = _context61.sent;
              _M$times = M.times(3, function(t) {
                return e.readInt32LE(4 * t);
              });
              _M$times2 = _slicedToArray2(_M$times, 3);
              a = _M$times2[0];
              i = _M$times2[1];
              s = _M$times2[2];
              if (!(a !== s || a + i !== -1)) {
                _context61.next = 10;
                break;
              }
              throw new Error("Invalid value of value block: ".concat(e.toString("hex")));
            case 10:
              _e$subarray = e.subarray(12, 16), _e$subarray2 = _slicedToArray2(_e$subarray, 4), r = _e$subarray2[0], c = _e$subarray2[1], n = _e$subarray2[2], o = _e$subarray2[3];
              if (!(r !== n || c !== o || r + c !== 255)) {
                _context61.next = 13;
                break;
              }
              throw new Error("Invalid address of value block: ".concat(e.toString("hex")));
            case 13:
              return _context61.abrupt("return", {
                adr: r,
                value: a
              });
            case 14:
            case "end":
              return _context61.stop();
          }
        }, _callee61, this);
      }));

      function mf1VblockGetValue(_x56) {
        return _mf1VblockGetValue.apply(this, arguments);
      }
      return mf1VblockGetValue;
    }()
  }, {
    key: "mf1VblockSetValue",
    value: function() {
      var _mf1VblockSetValue = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee62(t, e) {
        var a, _e$value, i, _e$adr, s, r, c;
        return _regeneratorRuntime2().wrap(function _callee62$(_context62) {
          while (1) switch (_context62.prev = _context62.next) {
            case 0:
              a = new M.b(16), _e$value = e.value, i = _e$value === void 0 ? 0 : _e$value, _e$adr = e.adr, s = _e$adr === void 0 ? t.block : _e$adr;
              if (M.isSafeInteger(i)) {
                _context62.next = 3;
                break;
              }
              throw new TypeError("Invalid val.value");
            case 3:
              r = -i - 1, c = 255 - s;
              a.writeInt32LE(i, 0).writeInt32LE(r, 4).writeInt32LE(i, 8);
              a[12] = a[14] = s;
              a[13] = a[15] = c;
              _context62.next = 9;
              return this.cmdMf1WriteBlock(_objectSpread2(_objectSpread2({}, t), {}, {
                data: a
              }));
            case 9:
            case "end":
              return _context62.stop();
          }
        }, _callee62, this);
      }));

      function mf1VblockSetValue(_x57, _x58) {
        return _mf1VblockSetValue.apply(this, arguments);
      }
      return mf1VblockSetValue;
    }()
  }, {
    key: "cmdMf1CheckKeysOfSectors",
    value: function() {
      var _cmdMf1CheckKeysOfSectors = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee63(t) {
        var e, a, i, _iterator3, _step3, _o, _ref7, s, r, c, n;
        return _regeneratorRuntime2().wrap(function _callee63$(_context63) {
          while (1) switch (_context63.prev = _context63.next) {
            case 0:
              t.keys = T.mf1UniqueKeys(t.keys);
              e = t.keys, a = t.mask;
              if (!(C.bufIsLenOrFail(a, 10, "mask"), e.length < 1 || e.length > q(A.BYTES_PER_MF1_KEY, 10))) {
                _context63.next = 4;
                break;
              }
              throw new TypeError("Invalid keys.length = ".concat(e.length));
            case 4:
              i = 80;
              _iterator3 = _createForOfIteratorHelper2(a);
              try {
                for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
                  _o = _step3.value;
                  for (; _o > 0;) {
                    _ref7 = [i - (1 & _o), _o >>> 1];
                    i = _ref7[0];
                    _o = _ref7[1];
                  }
                }
              } catch (err) {
                err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
                _iterator3.e(err);
              } finally {
                _iterator3.f();
              }
              if (!(i < 1)) {
                _context63.next = 9;
                break;
              }
              return _context63.abrupt("return", null);
            case 9:
              _context63.next = 11;
              return this.assureDeviceMode(A.DeviceMode.READER);
            case 11:
              s = A.Cmd.MF1_CHECK_KEYS_OF_SECTORS;
              r = M.b.concat([a].concat(_toConsumableArray2(e)));
              c = 5e3 + i * (e.length + 1) * 100;
              _context63.next = 16;
              return k(this, E, p).call(this, {
                cmd: s,
                timeout: c
              });
            case 16:
              n = _context63.sent;
              _context63.next = 19;
              return k(this, u, y).call(this, {
                cmd: s,
                data: r
              });
            case 19:
              _context63.t0 = C.Mf1CheckKeysOfSectorsRes;
              _context63.next = 22;
              return n();
            case 22:
              _context63.t1 = _context63.sent.data;
              return _context63.abrupt("return", _context63.t0.fromCmd2012.call(_context63.t0, _context63.t1));
            case 24:
            case "end":
              return _context63.stop();
          }
        }, _callee63, this);
      }));

      function cmdMf1CheckKeysOfSectors(_x59) {
        return _cmdMf1CheckKeysOfSectors.apply(this, arguments);
      }
      return cmdMf1CheckKeysOfSectors;
    }()
  }, {
    key: "cmdMf1AcquireHardNested",
    value: function() {
      var _cmdMf1AcquireHardNested = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee64(t, e) {
        var _e$slow;
        var a, i;
        return _regeneratorRuntime2().wrap(function _callee64$(_context64) {
          while (1) switch (_context64.prev = _context64.next) {
            case 0:
              if (!(F(t.block, t.keyType, t.key, "known."), !M.isSafeInteger(e.block))) {
                _context64.next = 2;
                break;
              }
              throw new TypeError("Invalid target.block");
            case 2:
              if (A.isMf1KeyType(e.keyType)) {
                _context64.next = 4;
                break;
              }
              throw new TypeError("Invalid target.keyType");
            case 4:
              e.slow = Boolean((_e$slow = e.slow) !== null && _e$slow !== void 0 ? _e$slow : !1);
              _context64.next = 7;
              return this.assureDeviceMode(A.DeviceMode.READER);
            case 7:
              a = A.Cmd.MF1_HARDNESTED_ACQUIRE;
              _context64.next = 10;
              return k(this, E, p).call(this, {
                cmd: a
              });
            case 10:
              i = _context64.sent;
              _context64.next = 13;
              return k(this, u, y).call(this, {
                cmd: a,
                data: M.b.pack("!BBB6sBB", e.slow, t.keyType, t.block, t.key, e.keyType, e.block)
              });
            case 13:
              _context64.t0 = C.Mf1AcquireHardNestedRes;
              _context64.next = 16;
              return i();
            case 16:
              _context64.t1 = _context64.sent.data;
              return _context64.abrupt("return", _context64.t0.fromCmd2013.call(_context64.t0, _context64.t1));
            case 18:
            case "end":
              return _context64.stop();
          }
        }, _callee64, this);
      }));

      function cmdMf1AcquireHardNested(_x60, _x61) {
        return _cmdMf1AcquireHardNested.apply(this, arguments);
      }
      return cmdMf1AcquireHardNested;
    }()
  }, {
    key: "cmdMf1AcquireStaticEncryptedNested",
    value: function() {
      var _cmdMf1AcquireStaticEncryptedNested = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee65(t) {
        var _t$key, e, _t$startSector, a, _t$maxSectors, i, s, r, c;
        return _regeneratorRuntime2().wrap(function _callee65$(_context65) {
          while (1) switch (_context65.prev = _context65.next) {
            case 0:
              _t$key = t.key, e = _t$key === void 0 ? M.b.from("A396EFA4E24F", "hex") : _t$key, _t$startSector = t.startSector, a = _t$startSector === void 0 ? 0 : _t$startSector, _t$maxSectors = t.maxSectors, i = _t$maxSectors === void 0 ? 16 : _t$maxSectors;
              C.bufIsLenOrFail(e, A.BYTES_PER_MF1_KEY, "key");
              s = M.b.pack("!6sBB", e, i, a);
              _context65.next = 5;
              return this.assureDeviceMode(A.DeviceMode.READER);
            case 5:
              r = A.Cmd.MF1_ENC_NESTED_ACQUIRE;
              _context65.next = 8;
              return k(this, E, p).call(this, {
                cmd: r
              });
            case 8:
              c = _context65.sent;
              _context65.next = 11;
              return k(this, u, y).call(this, {
                cmd: r,
                data: s
              });
            case 11:
              _context65.t0 = C.Mf1AcquireStaticEncryptedNestedDecoder;
              _context65.t1 = a;
              _context65.next = 15;
              return c();
            case 15:
              _context65.t2 = _context65.sent.data;
              return _context65.abrupt("return", _context65.t0.fromCmd2014.call(_context65.t0, _context65.t1, _context65.t2));
            case 17:
            case "end":
              return _context65.stop();
          }
        }, _callee65, this);
      }));

      function cmdMf1AcquireStaticEncryptedNested(_x62) {
        return _cmdMf1AcquireStaticEncryptedNested.apply(this, arguments);
      }
      return cmdMf1AcquireStaticEncryptedNested;
    }()
  }, {
    key: "cmdMf1CheckKeysOfBlock",
    value: function() {
      var _cmdMf1CheckKeysOfBlock = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee66(t) {
        var e, a, i, s, r, c, n;
        return _regeneratorRuntime2().wrap(function _callee66$(_context66) {
          while (1) switch (_context66.prev = _context66.next) {
            case 0:
              t.keys = T.mf1UniqueKeys(t.keys);
              a = t.block, i = t.keyType, s = t.keys;
              if (v(a)) {
                _context66.next = 4;
                break;
              }
              throw new TypeError("opts.block should be a integer");
            case 4:
              if (A.isMf1KeyType(i)) {
                _context66.next = 6;
                break;
              }
              throw new TypeError("opts.keyType should be a Mf1KeyType");
            case 6:
              if (!(s.length < 1 || s.length > q(A.BYTES_PER_MF1_KEY, 3))) {
                _context66.next = 8;
                break;
              }
              throw new TypeError("Invalid opts.keys.length");
            case 8:
              _context66.next = 10;
              return this.assureDeviceMode(A.DeviceMode.READER);
            case 10:
              r = A.Cmd.MF1_CHECK_KEYS_ON_BLOCK;
              _context66.next = 13;
              return k(this, E, p).call(this, {
                cmd: r
              });
            case 13:
              c = _context66.sent;
              n = M.b.concat([M.b.pack("!BBB", a, i, s.length)].concat(_toConsumableArray2(s)));
              _context66.next = 17;
              return k(this, u, y).call(this, {
                cmd: r,
                data: n
              });
            case 17:
              _context66.next = 19;
              return c();
            case 19:
              _context66.t0 = e = _context66.sent;
              if (!(null == _context66.t0)) {
                _context66.next = 24;
                break;
              }
              _context66.t1 = void 0;
              _context66.next = 25;
              break;
            case 24:
              _context66.t1 = e.data.subarray(1);
            case 25:
              return _context66.abrupt("return", _context66.t1);
            case 26:
            case "end":
              return _context66.stop();
          }
        }, _callee66, this);
      }));

      function cmdMf1CheckKeysOfBlock(_x63) {
        return _cmdMf1CheckKeysOfBlock.apply(this, arguments);
      }
      return cmdMf1CheckKeysOfBlock;
    }()
  }, {
    key: "cmdEm410xScan",
    value: function() {
      var _cmdEm410xScan = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee67() {
        var t, e, a, i, s;
        return _regeneratorRuntime2().wrap(function _callee67$(_context67) {
          while (1) switch (_context67.prev = _context67.next) {
            case 0:
              _context67.next = 2;
              return this.assureDeviceMode(A.DeviceMode.READER);
            case 2:
              t = A.Cmd.EM410X_SCAN;
              _context67.next = 5;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 5:
              e = _context67.sent;
              _context67.next = 8;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 8:
              _context67.next = 10;
              return e();
            case 10:
              a = _context67.sent.data;
              if (!(5 === a.length)) {
                _context67.next = 13;
                break;
              }
              return _context67.abrupt("return", {
                tagType: A.TagType.EM410X_64,
                id: a
              });
            case 13:
              i = a.readUint16BE(0), s = A.TagTypeLfIdLen.get(i);
              if (!M.isNil(s)) {
                _context67.next = 16;
                break;
              }
              throw new Error("lfIdLen not defined, tagType = ".concat(A.TagType[i]));
            case 16:
              return _context67.abrupt("return", {
                tagType: i,
                id: a.subarray(2).subarray(0, s)
              });
            case 17:
            case "end":
              return _context67.stop();
          }
        }, _callee67, this);
      }));

      function cmdEm410xScan() {
        return _cmdEm410xScan.apply(this, arguments);
      }
      return cmdEm410xScan;
    }()
  }, {
    key: "cmdEm410xWriteToT55xx",
    value: function() {
      var _cmdEm410xWriteToT55xx = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee68(t, e, a) {
        var _c2, i, s, r;
        return _regeneratorRuntime2().wrap(function _callee68$(_context68) {
          while (1) switch (_context68.prev = _context68.next) {
            case 0:
              if (!(C.bufIsLenOrFail(t, 5, "id"), C.bufIsLenOrFail(e, 4, "newKey"), a.length < 1 || a.length > q(4, 9))) {
                _context68.next = 2;
                break;
              }
              throw new TypeError("Invalid oldKeys.length = ".concat(a.length));
            case 2:
              for (_c2 = 0; _c2 < a.length; _c2++) C.bufIsLenOrFail(a[_c2], 4, "oldKeys[".concat(_c2, "]"));
              _context68.next = 5;
              return this.assureDeviceMode(A.DeviceMode.READER);
            case 5:
              i = A.Cmd.EM410X_WRITE_TO_T55XX;
              s = M.b.concat([t, e].concat(_toConsumableArray2(a)));
              _context68.next = 9;
              return k(this, E, p).call(this, {
                cmd: i
              });
            case 9:
              r = _context68.sent;
              _context68.next = 12;
              return k(this, u, y).call(this, {
                cmd: i,
                data: s
              });
            case 12:
              _context68.next = 14;
              return r();
            case 14:
            case "end":
              return _context68.stop();
          }
        }, _callee68, this);
      }));

      function cmdEm410xWriteToT55xx(_x64, _x65, _x66) {
        return _cmdEm410xWriteToT55xx.apply(this, arguments);
      }
      return cmdEm410xWriteToT55xx;
    }()
  }, {
    key: "cmdHidProxScan",
    value: function() {
      var _cmdHidProxScan = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee69() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee69$(_context69) {
          while (1) switch (_context69.prev = _context69.next) {
            case 0:
              _context69.next = 2;
              return this.assureDeviceMode(A.DeviceMode.READER);
            case 2:
              t = A.Cmd.HIDPROX_SCAN;
              _context69.next = 5;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 5:
              e = _context69.sent;
              _context69.next = 8;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 8:
              _context69.t0 = C.HidProxScanRes;
              _context69.next = 11;
              return e();
            case 11:
              _context69.t1 = _context69.sent.data;
              return _context69.abrupt("return", _context69.t0.fromCmd3002.call(_context69.t0, _context69.t1));
            case 13:
            case "end":
              return _context69.stop();
          }
        }, _callee69, this);
      }));

      function cmdHidProxScan() {
        return _cmdHidProxScan.apply(this, arguments);
      }
      return cmdHidProxScan;
    }()
  }, {
    key: "cmdHidProxWriteToT55xx",
    value: function() {
      var _cmdHidProxWriteToT55xx = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee70(t, e, a) {
        var i, _n, s, r, c;
        return _regeneratorRuntime2().wrap(function _callee70$(_context70) {
          while (1) switch (_context70.prev = _context70.next) {
            case 0:
              i = x(t);
              if (!(C.bufIsLenOrFail(e, 4, "newKey"), a.length < 1 || a.length > q(4, 17))) {
                _context70.next = 3;
                break;
              }
              throw new TypeError("Invalid oldKeys.length = ".concat(a.length));
            case 3:
              for (_n = 0; _n < a.length; _n++) C.bufIsLenOrFail(a[_n], 4, "oldKeys[".concat(_n, "]"));
              _context70.next = 6;
              return this.assureDeviceMode(A.DeviceMode.READER);
            case 6:
              s = A.Cmd.HIDPROX_WRITE_TO_T55XX;
              r = M.b.concat([i, e].concat(_toConsumableArray2(a)));
              _context70.next = 10;
              return k(this, E, p).call(this, {
                cmd: s
              });
            case 10:
              c = _context70.sent;
              _context70.next = 13;
              return k(this, u, y).call(this, {
                cmd: s,
                data: r
              });
            case 13:
              _context70.next = 15;
              return c();
            case 15:
            case "end":
              return _context70.stop();
          }
        }, _callee70, this);
      }));

      function cmdHidProxWriteToT55xx(_x67, _x68, _x69) {
        return _cmdHidProxWriteToT55xx.apply(this, arguments);
      }
      return cmdHidProxWriteToT55xx;
    }()
  }, {
    key: "cmdMf1EmuWriteBlock",
    value: function() {
      var _cmdMf1EmuWriteBlock = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee71(t, e) {
        var a, i;
        return _regeneratorRuntime2().wrap(function _callee71$(_context71) {
          while (1) switch (_context71.prev = _context71.next) {
            case 0:
              if (M.isSafeInteger(t)) {
                _context71.next = 2;
                break;
              }
              throw new TypeError("Invalid offset");
            case 2:
              if (!(!M.b.isBuffer(e) || e.length % 16 != 0)) {
                _context71.next = 4;
                break;
              }
              throw new TypeError("data must be a Buffer with length be multiples of 16");
            case 4:
              a = A.Cmd.MF1_WRITE_EMU_BLOCK_DATA;
              _context71.next = 7;
              return k(this, E, p).call(this, {
                cmd: a
              });
            case 7:
              i = _context71.sent;
              _context71.next = 10;
              return k(this, u, y).call(this, {
                cmd: a,
                data: M.b.pack("!B".concat(e.length, "s"), t, e)
              });
            case 10:
              _context71.next = 12;
              return i();
            case 12:
            case "end":
              return _context71.stop();
          }
        }, _callee71, this);
      }));

      function cmdMf1EmuWriteBlock(_x70, _x71) {
        return _cmdMf1EmuWriteBlock.apply(this, arguments);
      }
      return cmdMf1EmuWriteBlock;
    }()
  }, {
    key: "cmdHf14aSetAntiCollData",
    value: function() {
      var _cmdHf14aSetAntiCollData = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee72(t) {
        var e, a, i, _t$ats, s, r, c;
        return _regeneratorRuntime2().wrap(function _callee72$(_context72) {
          while (1) switch (_context72.prev = _context72.next) {
            case 0:
              e = t.uid, a = t.atqa, i = t.sak, _t$ats = t.ats, s = _t$ats === void 0 ? new M.b() : _t$ats;
              if (!(!M.b.isBuffer(e) || !M.includes([4, 7, 10], e.length))) {
                _context72.next = 3;
                break;
              }
              throw new TypeError("uid must be a Buffer with length 4, 7 or 10");
            case 3:
              if (!(C.bufIsLenOrFail(a, 2, "atqa"), C.bufIsLenOrFail(i, 1, "sak"), !M.b.isBuffer(s))) {
                _context72.next = 5;
                break;
              }
              throw new TypeError("ats must be a Buffer");
            case 5:
              r = A.Cmd.HF14A_SET_ANTI_COLL_DATA;
              _context72.next = 8;
              return k(this, E, p).call(this, {
                cmd: r
              });
            case 8:
              c = _context72.sent;
              _context72.next = 11;
              return k(this, u, y).call(this, {
                cmd: r,
                data: M.b.pack("!".concat(e.length + 1, "p2ss").concat(s.length + 1, "p"), e, a, i, s)
              });
            case 11:
              _context72.next = 13;
              return c();
            case 13:
            case "end":
              return _context72.stop();
          }
        }, _callee72, this);
      }));

      function cmdHf14aSetAntiCollData(_x72) {
        return _cmdHf14aSetAntiCollData.apply(this, arguments);
      }
      return cmdHf14aSetAntiCollData;
    }()
  }, {
    key: "cmdMf1SetDetectionEnable",
    value: function() {
      var _cmdMf1SetDetectionEnable = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee73(t) {
        var e, a;
        return _regeneratorRuntime2().wrap(function _callee73$(_context73) {
          while (1) switch (_context73.prev = _context73.next) {
            case 0:
              if (!M.isNil(t)) {
                _context73.next = 2;
                break;
              }
              throw new TypeError("enable is required");
            case 2:
              e = A.Cmd.MF1_SET_DETECTION_ENABLE;
              _context73.next = 5;
              return k(this, E, p).call(this, {
                cmd: e
              });
            case 5:
              a = _context73.sent;
              _context73.next = 8;
              return k(this, u, y).call(this, {
                cmd: e,
                data: M.b.pack("!?", t)
              });
            case 8:
              _context73.next = 10;
              return a();
            case 10:
            case "end":
              return _context73.stop();
          }
        }, _callee73, this);
      }));

      function cmdMf1SetDetectionEnable(_x73) {
        return _cmdMf1SetDetectionEnable.apply(this, arguments);
      }
      return cmdMf1SetDetectionEnable;
    }()
  }, {
    key: "cmdMf1GetDetectionCount",
    value: function() {
      var _cmdMf1GetDetectionCount = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee74() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee74$(_context74) {
          while (1) switch (_context74.prev = _context74.next) {
            case 0:
              t = A.Cmd.MF1_GET_DETECTION_COUNT;
              _context74.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context74.sent;
              _context74.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context74.next = 8;
              return e();
            case 8:
              return _context74.abrupt("return", _context74.sent.data.readUInt32BE());
            case 9:
            case "end":
              return _context74.stop();
          }
        }, _callee74, this);
      }));

      function cmdMf1GetDetectionCount() {
        return _cmdMf1GetDetectionCount.apply(this, arguments);
      }
      return cmdMf1GetDetectionCount;
    }()
  }, {
    key: "cmdMf1GetDetectionLogs",
    value: function() {
      var _cmdMf1GetDetectionLogs = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee75() {
        var t,
          e,
          a,
          _args75 = arguments;
        return _regeneratorRuntime2().wrap(function _callee75$(_context75) {
          while (1) switch (_context75.prev = _context75.next) {
            case 0:
              t = _args75.length > 0 && _args75[0] !== undefined ? _args75[0] : 0;
              if (M.isSafeInteger(t)) {
                _context75.next = 3;
                break;
              }
              throw new TypeError("Invalid offset");
            case 3:
              e = A.Cmd.MF1_GET_DETECTION_LOG;
              _context75.next = 6;
              return k(this, E, p).call(this, {
                cmd: e
              });
            case 6:
              a = _context75.sent;
              _context75.next = 9;
              return k(this, u, y).call(this, {
                cmd: e,
                data: M.b.pack("!I", t)
              });
            case 9:
              _context75.t0 = C.Mf1DetectionLog;
              _context75.next = 12;
              return a();
            case 12:
              _context75.t1 = _context75.sent.data;
              return _context75.abrupt("return", _context75.t0.fromCmd4006.call(_context75.t0, _context75.t1));
            case 14:
            case "end":
              return _context75.stop();
          }
        }, _callee75, this);
      }));

      function cmdMf1GetDetectionLogs() {
        return _cmdMf1GetDetectionLogs.apply(this, arguments);
      }
      return cmdMf1GetDetectionLogs;
    }()
  }, {
    key: "cmdMf1GetDetectionEnable",
    value: function() {
      var _cmdMf1GetDetectionEnable = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee76() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee76$(_context76) {
          while (1) switch (_context76.prev = _context76.next) {
            case 0:
              t = A.Cmd.MF1_GET_DETECTION_ENABLE;
              _context76.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context76.sent;
              _context76.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context76.next = 8;
              return e();
            case 8:
              _context76.t0 = _context76.sent.data[0];
              return _context76.abrupt("return", 1 === _context76.t0);
            case 10:
            case "end":
              return _context76.stop();
          }
        }, _callee76, this);
      }));

      function cmdMf1GetDetectionEnable() {
        return _cmdMf1GetDetectionEnable.apply(this, arguments);
      }
      return cmdMf1GetDetectionEnable;
    }()
  }, {
    key: "cmdMf1EmuReadBlock",
    value: function() {
      var _cmdMf1EmuReadBlock = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee77() {
        var t,
          e,
          a,
          i,
          _args77 = arguments;
        return _regeneratorRuntime2().wrap(function _callee77$(_context77) {
          while (1) switch (_context77.prev = _context77.next) {
            case 0:
              t = _args77.length > 0 && _args77[0] !== undefined ? _args77[0] : 0;
              e = _args77.length > 1 && _args77[1] !== undefined ? _args77[1] : 1;
              a = A.Cmd.MF1_READ_EMU_BLOCK_DATA;
              _context77.next = 5;
              return k(this, E, p).call(this, {
                cmd: a
              });
            case 5:
              i = _context77.sent;
              _context77.next = 8;
              return k(this, u, y).call(this, {
                cmd: a,
                data: M.b.pack("!BB", t, e)
              });
            case 8:
              _context77.next = 10;
              return i();
            case 10:
              return _context77.abrupt("return", _context77.sent.data);
            case 11:
            case "end":
              return _context77.stop();
          }
        }, _callee77, this);
      }));

      function cmdMf1EmuReadBlock() {
        return _cmdMf1EmuReadBlock.apply(this, arguments);
      }
      return cmdMf1EmuReadBlock;
    }()
  }, {
    key: "cmdMf1GetEmuSettings",
    value: function() {
      var _cmdMf1GetEmuSettings = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee78() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee78$(_context78) {
          while (1) switch (_context78.prev = _context78.next) {
            case 0:
              t = A.Cmd.MF1_GET_EMULATOR_CONFIG;
              _context78.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context78.sent;
              _context78.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context78.t0 = C.Mf1EmuSettings;
              _context78.next = 9;
              return e();
            case 9:
              _context78.t1 = _context78.sent.data;
              return _context78.abrupt("return", _context78.t0.fromCmd4009.call(_context78.t0, _context78.t1));
            case 11:
            case "end":
              return _context78.stop();
          }
        }, _callee78, this);
      }));

      function cmdMf1GetEmuSettings() {
        return _cmdMf1GetEmuSettings.apply(this, arguments);
      }
      return cmdMf1GetEmuSettings;
    }()
  }, {
    key: "cmdMf1GetGen1aMode",
    value: function() {
      var _cmdMf1GetGen1aMode = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee79() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee79$(_context79) {
          while (1) switch (_context79.prev = _context79.next) {
            case 0:
              t = A.Cmd.MF1_GET_GEN1A_MODE;
              _context79.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context79.sent;
              _context79.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context79.next = 8;
              return e();
            case 8:
              _context79.t0 = _context79.sent.data[0];
              return _context79.abrupt("return", 1 === _context79.t0);
            case 10:
            case "end":
              return _context79.stop();
          }
        }, _callee79, this);
      }));

      function cmdMf1GetGen1aMode() {
        return _cmdMf1GetGen1aMode.apply(this, arguments);
      }
      return cmdMf1GetGen1aMode;
    }()
  }, {
    key: "cmdMf1SetGen1aMode",
    value: function() {
      var _cmdMf1SetGen1aMode = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee80(t) {
        var e, a;
        return _regeneratorRuntime2().wrap(function _callee80$(_context80) {
          while (1) switch (_context80.prev = _context80.next) {
            case 0:
              if (!M.isNil(t)) {
                _context80.next = 2;
                break;
              }
              throw new TypeError("enable is required");
            case 2:
              e = A.Cmd.MF1_SET_GEN1A_MODE;
              _context80.next = 5;
              return k(this, E, p).call(this, {
                cmd: e
              });
            case 5:
              a = _context80.sent;
              _context80.next = 8;
              return k(this, u, y).call(this, {
                cmd: e,
                data: M.b.pack("!?", t)
              });
            case 8:
              _context80.next = 10;
              return a();
            case 10:
            case "end":
              return _context80.stop();
          }
        }, _callee80, this);
      }));

      function cmdMf1SetGen1aMode(_x74) {
        return _cmdMf1SetGen1aMode.apply(this, arguments);
      }
      return cmdMf1SetGen1aMode;
    }()
  }, {
    key: "cmdMf1GetGen2Mode",
    value: function() {
      var _cmdMf1GetGen2Mode = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee81() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee81$(_context81) {
          while (1) switch (_context81.prev = _context81.next) {
            case 0:
              t = A.Cmd.MF1_GET_GEN2_MODE;
              _context81.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context81.sent;
              _context81.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context81.next = 8;
              return e();
            case 8:
              _context81.t0 = _context81.sent.data[0];
              return _context81.abrupt("return", 1 === _context81.t0);
            case 10:
            case "end":
              return _context81.stop();
          }
        }, _callee81, this);
      }));

      function cmdMf1GetGen2Mode() {
        return _cmdMf1GetGen2Mode.apply(this, arguments);
      }
      return cmdMf1GetGen2Mode;
    }()
  }, {
    key: "cmdMf1SetGen2Mode",
    value: function() {
      var _cmdMf1SetGen2Mode = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee82(t) {
        var e, a;
        return _regeneratorRuntime2().wrap(function _callee82$(_context82) {
          while (1) switch (_context82.prev = _context82.next) {
            case 0:
              if (!M.isNil(t)) {
                _context82.next = 2;
                break;
              }
              throw new TypeError("enable is required");
            case 2:
              e = A.Cmd.MF1_SET_GEN2_MODE;
              _context82.next = 5;
              return k(this, E, p).call(this, {
                cmd: e
              });
            case 5:
              a = _context82.sent;
              _context82.next = 8;
              return k(this, u, y).call(this, {
                cmd: e,
                data: M.b.pack("!?", t)
              });
            case 8:
              _context82.next = 10;
              return a();
            case 10:
            case "end":
              return _context82.stop();
          }
        }, _callee82, this);
      }));

      function cmdMf1SetGen2Mode(_x75) {
        return _cmdMf1SetGen2Mode.apply(this, arguments);
      }
      return cmdMf1SetGen2Mode;
    }()
  }, {
    key: "cmdMf1GetAntiCollMode",
    value: function() {
      var _cmdMf1GetAntiCollMode = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee83() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee83$(_context83) {
          while (1) switch (_context83.prev = _context83.next) {
            case 0:
              t = A.Cmd.HF14A_GET_BLOCK_ANTI_COLL_MODE;
              _context83.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context83.sent;
              _context83.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context83.next = 8;
              return e();
            case 8:
              _context83.t0 = _context83.sent.data[0];
              return _context83.abrupt("return", 1 === _context83.t0);
            case 10:
            case "end":
              return _context83.stop();
          }
        }, _callee83, this);
      }));

      function cmdMf1GetAntiCollMode() {
        return _cmdMf1GetAntiCollMode.apply(this, arguments);
      }
      return cmdMf1GetAntiCollMode;
    }()
  }, {
    key: "cmdMf1SetAntiCollMode",
    value: function() {
      var _cmdMf1SetAntiCollMode = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee84(t) {
        var e, a;
        return _regeneratorRuntime2().wrap(function _callee84$(_context84) {
          while (1) switch (_context84.prev = _context84.next) {
            case 0:
              if (!M.isNil(t)) {
                _context84.next = 2;
                break;
              }
              throw new TypeError("enable is required");
            case 2:
              e = A.Cmd.HF14A_SET_BLOCK_ANTI_COLL_MODE;
              _context84.next = 5;
              return k(this, E, p).call(this, {
                cmd: e
              });
            case 5:
              a = _context84.sent;
              _context84.next = 8;
              return k(this, u, y).call(this, {
                cmd: e,
                data: M.b.pack("!?", t)
              });
            case 8:
              _context84.next = 10;
              return a();
            case 10:
            case "end":
              return _context84.stop();
          }
        }, _callee84, this);
      }));

      function cmdMf1SetAntiCollMode(_x76) {
        return _cmdMf1SetAntiCollMode.apply(this, arguments);
      }
      return cmdMf1SetAntiCollMode;
    }()
  }, {
    key: "cmdMf1GetWriteMode",
    value: function() {
      var _cmdMf1GetWriteMode = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee85() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee85$(_context85) {
          while (1) switch (_context85.prev = _context85.next) {
            case 0:
              t = A.Cmd.MF1_GET_WRITE_MODE;
              _context85.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context85.sent;
              _context85.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context85.next = 8;
              return e();
            case 8:
              return _context85.abrupt("return", _context85.sent.data[0]);
            case 9:
            case "end":
              return _context85.stop();
          }
        }, _callee85, this);
      }));

      function cmdMf1GetWriteMode() {
        return _cmdMf1GetWriteMode.apply(this, arguments);
      }
      return cmdMf1GetWriteMode;
    }()
  }, {
    key: "cmdMf1SetWriteMode",
    value: function() {
      var _cmdMf1SetWriteMode = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee86(t) {
        var e, a;
        return _regeneratorRuntime2().wrap(function _callee86$(_context86) {
          while (1) switch (_context86.prev = _context86.next) {
            case 0:
              if (A.isMf1EmuWriteMode(t)) {
                _context86.next = 2;
                break;
              }
              throw new TypeError("Invalid mode");
            case 2:
              e = A.Cmd.MF1_SET_WRITE_MODE;
              _context86.next = 5;
              return k(this, E, p).call(this, {
                cmd: e
              });
            case 5:
              a = _context86.sent;
              _context86.next = 8;
              return k(this, u, y).call(this, {
                cmd: e,
                data: M.b.pack("!B", t)
              });
            case 8:
              _context86.next = 10;
              return a();
            case 10:
            case "end":
              return _context86.stop();
          }
        }, _callee86, this);
      }));

      function cmdMf1SetWriteMode(_x77) {
        return _cmdMf1SetWriteMode.apply(this, arguments);
      }
      return cmdMf1SetWriteMode;
    }()
  }, {
    key: "cmdHf14aGetAntiCollData",
    value: function() {
      var _cmdHf14aGetAntiCollData = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee87() {
        var t, e, a;
        return _regeneratorRuntime2().wrap(function _callee87$(_context87) {
          while (1) switch (_context87.prev = _context87.next) {
            case 0:
              t = A.Cmd.HF14A_GET_ANTI_COLL_DATA;
              _context87.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context87.sent;
              _context87.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context87.next = 8;
              return e();
            case 8:
              a = _context87.sent.data;
              return _context87.abrupt("return", a.length > 0 ? C.Hf14aAntiColl.fromBuffer(a) : null);
            case 10:
            case "end":
              return _context87.stop();
          }
        }, _callee87, this);
      }));

      function cmdHf14aGetAntiCollData() {
        return _cmdHf14aGetAntiCollData.apply(this, arguments);
      }
      return cmdHf14aGetAntiCollData;
    }()
  }, {
    key: "cmdMfuGetMagicMode",
    value: function() {
      var _cmdMfuGetMagicMode = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee88() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee88$(_context88) {
          while (1) switch (_context88.prev = _context88.next) {
            case 0:
              t = A.Cmd.MF0_NTAG_GET_UID_MAGIC_MODE;
              _context88.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context88.sent;
              _context88.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context88.next = 8;
              return e();
            case 8:
              _context88.t0 = _context88.sent.data[0];
              return _context88.abrupt("return", 1 === _context88.t0);
            case 10:
            case "end":
              return _context88.stop();
          }
        }, _callee88, this);
      }));

      function cmdMfuGetMagicMode() {
        return _cmdMfuGetMagicMode.apply(this, arguments);
      }
      return cmdMfuGetMagicMode;
    }()
  }, {
    key: "cmdMfuSetMagicMode",
    value: function() {
      var _cmdMfuSetMagicMode = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee89(t) {
        var e, a;
        return _regeneratorRuntime2().wrap(function _callee89$(_context89) {
          while (1) switch (_context89.prev = _context89.next) {
            case 0:
              if (!M.isNil(t)) {
                _context89.next = 2;
                break;
              }
              throw new TypeError("enable is required");
            case 2:
              e = A.Cmd.MF0_NTAG_SET_UID_MAGIC_MODE;
              _context89.next = 5;
              return k(this, E, p).call(this, {
                cmd: e
              });
            case 5:
              a = _context89.sent;
              _context89.next = 8;
              return k(this, u, y).call(this, {
                cmd: e,
                data: M.b.pack("!?", t)
              });
            case 8:
              _context89.next = 10;
              return a();
            case 10:
            case "end":
              return _context89.stop();
          }
        }, _callee89, this);
      }));

      function cmdMfuSetMagicMode(_x78) {
        return _cmdMfuSetMagicMode.apply(this, arguments);
      }
      return cmdMfuSetMagicMode;
    }()
  }, {
    key: "cmdMfuReadEmuPage",
    value: function() {
      var _cmdMfuReadEmuPage = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee90() {
        var t,
          e,
          a,
          i,
          _args90 = arguments;
        return _regeneratorRuntime2().wrap(function _callee90$(_context90) {
          while (1) switch (_context90.prev = _context90.next) {
            case 0:
              t = _args90.length > 0 && _args90[0] !== undefined ? _args90[0] : 0;
              e = _args90.length > 1 && _args90[1] !== undefined ? _args90[1] : 1;
              if (M.inRange(e, 1, 129)) {
                _context90.next = 4;
                break;
              }
              throw new TypeError("length must be in range [1, 128]");
            case 4:
              a = A.Cmd.MF0_NTAG_READ_EMU_PAGE_DATA;
              _context90.next = 7;
              return k(this, E, p).call(this, {
                cmd: a
              });
            case 7:
              i = _context90.sent;
              _context90.next = 10;
              return k(this, u, y).call(this, {
                cmd: a,
                data: M.b.pack("!BB", t, e)
              });
            case 10:
              _context90.next = 12;
              return i();
            case 12:
              return _context90.abrupt("return", _context90.sent.data);
            case 13:
            case "end":
              return _context90.stop();
          }
        }, _callee90, this);
      }));

      function cmdMfuReadEmuPage() {
        return _cmdMfuReadEmuPage.apply(this, arguments);
      }
      return cmdMfuReadEmuPage;
    }()
  }, {
    key: "cmdMfuWriteEmuPage",
    value: function() {
      var _cmdMfuWriteEmuPage = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee91(t, e) {
        var a, i, s;
        return _regeneratorRuntime2().wrap(function _callee91$(_context91) {
          while (1) switch (_context91.prev = _context91.next) {
            case 0:
              if (M.isSafeInteger(t)) {
                _context91.next = 2;
                break;
              }
              throw new TypeError("Invalid offset");
            case 2:
              if (M.b.isBuffer(e)) {
                _context91.next = 4;
                break;
              }
              throw new TypeError("data must be a Buffer");
            case 4:
              if (M.inRange(e.length, 4, 509)) {
                _context91.next = 6;
                break;
              }
              throw new TypeError("data.length must be in range [4, 508]");
            case 6:
              a = Math.trunc(e.length / 4);
              if (!(e.length !== 4 * a)) {
                _context91.next = 9;
                break;
              }
              throw new TypeError("data.length must be multiples of 4");
            case 9:
              i = A.Cmd.MF0_NTAG_WRITE_EMU_PAGE_DATA;
              _context91.next = 12;
              return k(this, E, p).call(this, {
                cmd: i
              });
            case 12:
              s = _context91.sent;
              _context91.next = 15;
              return k(this, u, y).call(this, {
                cmd: i,
                data: M.b.pack("!BB".concat(e.length, "s"), t, a, e)
              });
            case 15:
              _context91.next = 17;
              return s();
            case 17:
            case "end":
              return _context91.stop();
          }
        }, _callee91, this);
      }));

      function cmdMfuWriteEmuPage(_x79, _x80) {
        return _cmdMfuWriteEmuPage.apply(this, arguments);
      }
      return cmdMfuWriteEmuPage;
    }()
  }, {
    key: "cmdMfuGetEmuVersion",
    value: function() {
      var _cmdMfuGetEmuVersion = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee92() {
        var t, e, _yield$e2, a;
        return _regeneratorRuntime2().wrap(function _callee92$(_context92) {
          while (1) switch (_context92.prev = _context92.next) {
            case 0:
              t = A.Cmd.MF0_NTAG_GET_VERSION_DATA;
              _context92.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context92.sent;
              _context92.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context92.next = 8;
              return e();
            case 8:
              _yield$e2 = _context92.sent;
              a = _yield$e2.data;
              return _context92.abrupt("return", a.length > 0 ? a : void 0);
            case 11:
            case "end":
              return _context92.stop();
          }
        }, _callee92, this);
      }));

      function cmdMfuGetEmuVersion() {
        return _cmdMfuGetEmuVersion.apply(this, arguments);
      }
      return cmdMfuGetEmuVersion;
    }()
  }, {
    key: "cmdMfuSetEmuVersion",
    value: function() {
      var _cmdMfuSetEmuVersion = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee93(t) {
        var e, a;
        return _regeneratorRuntime2().wrap(function _callee93$(_context93) {
          while (1) switch (_context93.prev = _context93.next) {
            case 0:
              C.bufIsLenOrFail(t, 8, "version");
              e = A.Cmd.MF0_NTAG_SET_VERSION_DATA;
              _context93.next = 4;
              return k(this, E, p).call(this, {
                cmd: e
              });
            case 4:
              a = _context93.sent;
              _context93.next = 7;
              return k(this, u, y).call(this, {
                cmd: e,
                data: t
              });
            case 7:
              _context93.next = 9;
              return a();
            case 9:
            case "end":
              return _context93.stop();
          }
        }, _callee93, this);
      }));

      function cmdMfuSetEmuVersion(_x81) {
        return _cmdMfuSetEmuVersion.apply(this, arguments);
      }
      return cmdMfuSetEmuVersion;
    }()
  }, {
    key: "cmdMfuGetEmuSignature",
    value: function() {
      var _cmdMfuGetEmuSignature = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee94() {
        var t, e, _yield$e3, a;
        return _regeneratorRuntime2().wrap(function _callee94$(_context94) {
          while (1) switch (_context94.prev = _context94.next) {
            case 0:
              t = A.Cmd.MF0_NTAG_GET_SIGNATURE_DATA;
              _context94.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context94.sent;
              _context94.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context94.next = 8;
              return e();
            case 8:
              _yield$e3 = _context94.sent;
              a = _yield$e3.data;
              return _context94.abrupt("return", a.length > 0 ? a : void 0);
            case 11:
            case "end":
              return _context94.stop();
          }
        }, _callee94, this);
      }));

      function cmdMfuGetEmuSignature() {
        return _cmdMfuGetEmuSignature.apply(this, arguments);
      }
      return cmdMfuGetEmuSignature;
    }()
  }, {
    key: "cmdMfuSetEmuSignature",
    value: function() {
      var _cmdMfuSetEmuSignature = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee95(t) {
        var e, a;
        return _regeneratorRuntime2().wrap(function _callee95$(_context95) {
          while (1) switch (_context95.prev = _context95.next) {
            case 0:
              C.bufIsLenOrFail(t, 32, "signature");
              e = A.Cmd.MF0_NTAG_SET_SIGNATURE_DATA;
              _context95.next = 4;
              return k(this, E, p).call(this, {
                cmd: e
              });
            case 4:
              a = _context95.sent;
              _context95.next = 7;
              return k(this, u, y).call(this, {
                cmd: e,
                data: t
              });
            case 7:
              _context95.next = 9;
              return a();
            case 9:
            case "end":
              return _context95.stop();
          }
        }, _callee95, this);
      }));

      function cmdMfuSetEmuSignature(_x82) {
        return _cmdMfuSetEmuSignature.apply(this, arguments);
      }
      return cmdMfuSetEmuSignature;
    }()
  }, {
    key: "cmdMfuGetEmuCounter",
    value: function() {
      var _cmdMfuGetEmuCounter = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee96(t) {
        var e, a, _yield$a, i, _ref8, s, r;
        return _regeneratorRuntime2().wrap(function _callee96$(_context96) {
          while (1) switch (_context96.prev = _context96.next) {
            case 0:
              if (M.includes([0, 1, 2], t)) {
                _context96.next = 2;
                break;
              }
              throw new TypeError("Invalid addr");
            case 2:
              e = A.Cmd.MF0_NTAG_GET_COUNTER_DATA;
              _context96.next = 5;
              return k(this, E, p).call(this, {
                cmd: e
              });
            case 5:
              a = _context96.sent;
              _context96.next = 8;
              return k(this, u, y).call(this, {
                cmd: e,
                data: M.b.pack("!B", t)
              });
            case 8:
              _context96.next = 10;
              return a();
            case 10:
              _yield$a = _context96.sent;
              i = _yield$a.data;
              if (!(4 !== i.length)) {
                _context96.next = 14;
                break;
              }
              return _context96.abrupt("return", {
                counter: void 0,
                tearing: void 0
              });
            case 14:
              _ref8 = [i.readUIntBE(0, 3), 0 === i[3]], s = _ref8[0], r = _ref8[1];
              return _context96.abrupt("return", {
                counter: s,
                tearing: r
              });
            case 16:
            case "end":
              return _context96.stop();
          }
        }, _callee96, this);
      }));

      function cmdMfuGetEmuCounter(_x83) {
        return _cmdMfuGetEmuCounter.apply(this, arguments);
      }
      return cmdMfuGetEmuCounter;
    }()
  }, {
    key: "cmdMfuSetEmuCounter",
    value: function() {
      var _cmdMfuSetEmuCounter = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee97(t) {
        var _t$addr, e, _t$counter, a, _t$resetTearing, i, s, r, c;
        return _regeneratorRuntime2().wrap(function _callee97$(_context97) {
          while (1) switch (_context97.prev = _context97.next) {
            case 0:
              _t$addr = t.addr, e = _t$addr === void 0 ? 2 : _t$addr, _t$counter = t.counter, a = _t$counter === void 0 ? 0 : _t$counter, _t$resetTearing = t.resetTearing, i = _t$resetTearing === void 0 ? !1 : _t$resetTearing;
              if (M.includes([0, 1, 2], e)) {
                _context97.next = 3;
                break;
              }
              throw new TypeError("Invalid addr");
            case 3:
              if (!(!M.isSafeInteger(a) || !M.inRange(a, 16777216))) {
                _context97.next = 5;
                break;
              }
              throw new TypeError("Invalid counter");
            case 5:
              s = new M.b(4);
              s[0] = (i ? 128 : 0) + e, s.writeUIntBE(a, 1, 3);
              r = A.Cmd.MF0_NTAG_SET_COUNTER_DATA;
              _context97.next = 10;
              return k(this, E, p).call(this, {
                cmd: r
              });
            case 10:
              c = _context97.sent;
              _context97.next = 13;
              return k(this, u, y).call(this, {
                cmd: r,
                data: s
              });
            case 13:
              _context97.next = 15;
              return c();
            case 15:
            case "end":
              return _context97.stop();
          }
        }, _callee97, this);
      }));

      function cmdMfuSetEmuCounter(_x84) {
        return _cmdMfuSetEmuCounter.apply(this, arguments);
      }
      return cmdMfuSetEmuCounter;
    }()
  }, {
    key: "cmdMfuResetEmuAuthFailedCounter",
    value: function() {
      var _cmdMfuResetEmuAuthFailedCounter = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee98() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee98$(_context98) {
          while (1) switch (_context98.prev = _context98.next) {
            case 0:
              t = A.Cmd.MF0_NTAG_RESET_AUTH_CNT;
              _context98.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context98.sent;
              _context98.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context98.next = 8;
              return e();
            case 8:
              return _context98.abrupt("return", _context98.sent.data[0]);
            case 9:
            case "end":
              return _context98.stop();
          }
        }, _callee98, this);
      }));

      function cmdMfuResetEmuAuthFailedCounter() {
        return _cmdMfuResetEmuAuthFailedCounter.apply(this, arguments);
      }
      return cmdMfuResetEmuAuthFailedCounter;
    }()
  }, {
    key: "cmdMfuGetEmuPageSize",
    value: function() {
      var _cmdMfuGetEmuPageSize = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee99() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee99$(_context99) {
          while (1) switch (_context99.prev = _context99.next) {
            case 0:
              t = A.Cmd.MF0_NTAG_GET_PAGE_COUNT;
              _context99.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context99.sent;
              _context99.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context99.next = 8;
              return e();
            case 8:
              return _context99.abrupt("return", _context99.sent.data[0]);
            case 9:
            case "end":
              return _context99.stop();
          }
        }, _callee99, this);
      }));

      function cmdMfuGetEmuPageSize() {
        return _cmdMfuGetEmuPageSize.apply(this, arguments);
      }
      return cmdMfuGetEmuPageSize;
    }()
  }, {
    key: "cmdMfuGetEmuWriteMode",
    value: function() {
      var _cmdMfuGetEmuWriteMode = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee100() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee100$(_context100) {
          while (1) switch (_context100.prev = _context100.next) {
            case 0:
              t = A.Cmd.MF0_NTAG_GET_WRITE_MODE;
              _context100.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context100.sent;
              _context100.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context100.next = 8;
              return e();
            case 8:
              return _context100.abrupt("return", _context100.sent.data[0]);
            case 9:
            case "end":
              return _context100.stop();
          }
        }, _callee100, this);
      }));

      function cmdMfuGetEmuWriteMode() {
        return _cmdMfuGetEmuWriteMode.apply(this, arguments);
      }
      return cmdMfuGetEmuWriteMode;
    }()
  }, {
    key: "cmdMfuSetWriteMode",
    value: function() {
      var _cmdMfuSetWriteMode = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee101(t) {
        var e, a;
        return _regeneratorRuntime2().wrap(function _callee101$(_context101) {
          while (1) switch (_context101.prev = _context101.next) {
            case 0:
              if (A.isMfuEmuWriteMode(t)) {
                _context101.next = 2;
                break;
              }
              throw new TypeError("Invalid mode");
            case 2:
              e = A.Cmd.MF0_NTAG_SET_WRITE_MODE;
              _context101.next = 5;
              return k(this, E, p).call(this, {
                cmd: e
              });
            case 5:
              a = _context101.sent;
              _context101.next = 8;
              return k(this, u, y).call(this, {
                cmd: e,
                data: M.b.pack("!B", t)
              });
            case 8:
              _context101.next = 10;
              return a();
            case 10:
            case "end":
              return _context101.stop();
          }
        }, _callee101, this);
      }));

      function cmdMfuSetWriteMode(_x85) {
        return _cmdMfuSetWriteMode.apply(this, arguments);
      }
      return cmdMfuSetWriteMode;
    }()
  }, {
    key: "mfuAuth",
    value: function() {
      var _mfuAuth = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee102(t) {
        var e, _t$autoSelect2, _i5, _t$keepRfField2, _s3, _r2, _c3, _n2, _t3;
        return _regeneratorRuntime2().wrap(function _callee102$(_context102) {
          while (1) switch (_context102.prev = _context102.next) {
            case 0:
              _context102.prev = 0;
              _t$autoSelect2 = t.autoSelect, _i5 = _t$autoSelect2 === void 0 ? !0 : _t$autoSelect2, _t$keepRfField2 = t.keepRfField, _s3 = _t$keepRfField2 === void 0 ? !0 : _t$keepRfField2, _r2 = t.key, _c3 = t.timeout;
              if (M.b.isBuffer(_r2)) {
                _context102.next = 4;
                break;
              }
              throw new TypeError("key must be a Buffer");
            case 4:
              if (!(16 === _r2.length)) {
                _context102.next = 6;
                break;
              }
              throw new Error("auth Ultralight-C is not implemented");
            case 6:
              if (!(4 !== _r2.length)) {
                _context102.next = 8;
                break;
              }
              throw new Error("key must be a 4 bytes Buffer.");
            case 8:
              _context102.next = 10;
              return this.cmdHf14aRaw({
                appendCrc: !0,
                autoSelect: _i5,
                data: M.b.pack("!B".concat(_r2.length, "s"), A.MfuCmd.PWD_AUTH, _r2),
                keepRfField: _s3,
                waitResponse: !0,
                timeout: _c3
              });
            case 10:
              _n2 = _context102.sent;
              _context102.prev = 11;
              return _context102.abrupt("return", $(_n2));
            case 15:
              _context102.prev = 15;
              _context102.t0 = _context102["catch"](11);
              _t3 = null == (e = null == _context102.t0 ? void 0 : _context102.t0.data) ? void 0 : e.resp;
              throw 1 === _t3.length && 4 === _t3[0] && (_context102.t0.status = A.UltraResCode.MF_ERR_AUTH), _context102.t0;
            case 19:
              _context102.next = 24;
              break;
            case 21:
              _context102.prev = 21;
              _context102.t1 = _context102["catch"](0);
              throw new Error("Auth failed: ".concat(_context102.t1.message), {
                cause: _context102.t1
              });
            case 24:
            case "end":
              return _context102.stop();
          }
        }, _callee102, this, [
          [0, 21],
          [11, 15]
        ]);
      }));

      function mfuAuth(_x86) {
        return _mfuAuth.apply(this, arguments);
      }
      return mfuAuth;
    }()
  }, {
    key: "mfuReadPages",
    value: function() {
      var _mfuReadPages = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee103(t) {
        var e, a, i;
        return _regeneratorRuntime2().wrap(function _callee103$(_context103) {
          while (1) switch (_context103.prev = _context103.next) {
            case 0:
              e = t.key, a = t.start, i = t.timeout;
              if (M.isSafeInteger(a)) {
                _context103.next = 3;
                break;
              }
              throw new TypeError("Invalid start");
            case 3:
              _context103.t0 = M.isNil(e);
              if (_context103.t0) {
                _context103.next = 7;
                break;
              }
              _context103.next = 7;
              return this.mfuAuth({
                keepRfField: !0,
                key: e
              });
            case 7:
              _context103.next = 9;
              return this.cmdHf14aRaw({
                appendCrc: !0,
                autoSelect: M.isNil(e),
                checkResponseCrc: !0,
                data: M.b.pack("!BB", A.MfuCmd.READ, a),
                timeout: i
              });
            case 9:
              return _context103.abrupt("return", _context103.sent);
            case 10:
            case "end":
              return _context103.stop();
          }
        }, _callee103, this);
      }));

      function mfuReadPages(_x87) {
        return _mfuReadPages.apply(this, arguments);
      }
      return mfuReadPages;
    }()
  }, {
    key: "mfuFastReadPages",
    value: function() {
      var _mfuFastReadPages = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee104(t) {
        var e, a, i, s;
        return _regeneratorRuntime2().wrap(function _callee104$(_context104) {
          while (1) switch (_context104.prev = _context104.next) {
            case 0:
              e = t.end, a = t.key, i = t.start, s = t.timeout;
              if (!(!M.isSafeInteger(i) || i < 0 || i > e)) {
                _context104.next = 3;
                break;
              }
              throw new TypeError("Invalid start");
            case 3:
              if (!(!M.isSafeInteger(e) || e < i || e > 255)) {
                _context104.next = 5;
                break;
              }
              throw new TypeError("Invalid end");
            case 5:
              _context104.t0 = M.isNil(a);
              if (_context104.t0) {
                _context104.next = 9;
                break;
              }
              _context104.next = 9;
              return this.mfuAuth({
                keepRfField: !0,
                key: a
              });
            case 9:
              _context104.next = 11;
              return this.cmdHf14aRaw({
                appendCrc: !0,
                autoSelect: M.isNil(a),
                checkResponseCrc: !0,
                data: M.b.pack("!BBB", A.MfuCmd.FAST_READ, i, e),
                timeout: s
              });
            case 11:
              return _context104.abrupt("return", _context104.sent);
            case 12:
            case "end":
              return _context104.stop();
          }
        }, _callee104, this);
      }));

      function mfuFastReadPages(_x88) {
        return _mfuFastReadPages.apply(this, arguments);
      }
      return mfuFastReadPages;
    }()
  }, {
    key: "mfuDetectTagType",
    value: function() {
      var _mfuDetectTagType = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee105() {
        var _this4 = this,
          _ref9,
          _ref10;
        var t, e, a, _t4, i, _t5, r, c, n;
        return _regeneratorRuntime2().wrap(function _callee105$(_context105) {
          while (1) switch (_context105.prev = _context105.next) {
            case 0:
              t = 500;
              _context105.next = 3;
              return this.cmdHf14aScan();
            case 3:
              e = _context105.sent;
              if (!(e.length > 1)) {
                _context105.next = 6;
                break;
              }
              throw new Error("More than one tag detected.");
            case 6:
              if (!(0 === e.length)) {
                _context105.next = 8;
                break;
              }
              throw new Error("Tag not found.");
            case 8:
              a = e[0];
              if (!(68 !== a.atqa.readUint16LE(0) || 0 !== a.sak[0])) {
                _context105.next = 11;
                break;
              }
              throw new Error("Unknown tag: atqa = ".concat(N(a.atqa.toReversed()), ", sak = ").concat(N(a.sak)));
            case 11:
              if (!(5 === a.uid[0])) {
                _context105.next = 14;
                break;
              }
              _t4 = a.uid[1] >>> 4;
              return _context105.abrupt("return", 1 === _t4 ? A.NxpMfuType.MY_D : 2 === _t4 ? A.NxpMfuType.MY_D_NFC : 3 === _t4 ? A.NxpMfuType.MY_D_MOVE : 7 === _t4 ? A.NxpMfuType.MY_D_MOVE_LEAN : A.NxpMfuType.UNKNOWN);
            case 14:
              _context105.next = 16;
              return this.cmdHf14aRaw({
                appendCrc: !0,
                autoSelect: !0,
                data: M.b.pack("!B", A.MfuCmd.GET_VERSION),
                timeout: t
              }).catch(function(t) {
                b(_this4, s).call(_this4, t);
              });
            case 16:
              i = _context105.sent;
              if (!M.b.isBuffer(i)) {
                _context105.next = 28;
                break;
              }
              if (!(10 !== i.length)) {
                _context105.next = 20;
                break;
              }
              return _context105.abrupt("return", 1 === i.length ? A.NxpMfuType.UL_C : 0 === i.length ? A.NxpMfuType.UL : A.NxpMfuType.UNKNOWN);
            case 20:
              if (!(_t5 = A.MfuVerToNxpMfuType.get(N(i.subarray(0, 8))), !M.isNil(_t5))) {
                _context105.next = 22;
                break;
              }
              return _context105.abrupt("return", _t5);
            case 22:
              if (!(_t5 = A.MfuVerToNxpMfuType.get(N(i.subarray(0, 7))), !M.isNil(_t5))) {
                _context105.next = 24;
                break;
              }
              return _context105.abrupt("return", _t5);
            case 24:
              if (!(4 === i[2])) {
                _context105.next = 26;
                break;
              }
              return _context105.abrupt("return", A.NxpMfuType.NTAG);
            case 26:
              if (!(3 === i[2])) {
                _context105.next = 28;
                break;
              }
              return _context105.abrupt("return", A.NxpMfuType.UL_EV1);
            case 28:
              _context105.next = 30;
              return this.cmdHf14aRaw({
                appendCrc: !0,
                autoSelect: !0,
                data: M.b.pack("!B", A.MfuCmd.TDES_AUTH),
                timeout: t
              }).catch(function(t) {
                b(_this4, s).call(_this4, t);
              });
            case 30:
              r = _context105.sent;
              if (!M.b.isBuffer(r)) {
                _context105.next = 33;
                break;
              }
              return _context105.abrupt("return", A.NxpMfuType.UL_C);
            case 33:
              _context105.next = 35;
              return this.mfuReadPages({
                start: 38,
                timeout: t
              }).catch(function(t) {
                b(_this4, s).call(_this4, t);
              });
            case 35:
              c = _context105.sent;
              if (!(0 === ((_ref9 = null == c ? void 0 : c.length) !== null && _ref9 !== void 0 ? _ref9 : 0))) {
                _context105.next = 38;
                break;
              }
              return _context105.abrupt("return", A.NxpMfuType.UL);
            case 38:
              _context105.next = 40;
              return this.mfuReadPages({
                start: 48,
                timeout: t
              }).catch(function(t) {
                b(_this4, s).call(_this4, t);
              });
            case 40:
              n = _context105.sent;
              return _context105.abrupt("return", 0 === ((_ref10 = null == n ? void 0 : n.length) !== null && _ref10 !== void 0 ? _ref10 : 0) ? A.NxpMfuType.NTAG_203 : A.NxpMfuType.UNKNOWN);
            case 42:
            case "end":
              return _context105.stop();
          }
        }, _callee105, this);
      }));

      function mfuDetectTagType() {
        return _mfuDetectTagType.apply(this, arguments);
      }
      return mfuDetectTagType;
    }()
  }, {
    key: "mfuReadDump",
    value: function() {
      var _mfuReadDump = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee106() {
        var t,
          e,
          _t$end,
          a,
          _t$start,
          i,
          r,
          c,
          _t6,
          _args106 = arguments;
        return _regeneratorRuntime2().wrap(function _callee106$(_context106) {
          while (1) switch (_context106.prev = _context106.next) {
            case 0:
              t = _args106.length > 0 && _args106[0] !== undefined ? _args106[0] : {};
              e = t.key, _t$end = t.end, a = _t$end === void 0 ? 256 : _t$end, _t$start = t.start, i = _t$start === void 0 ? 0 : _t$start, r = new M.b(4 * (a - i));
              c = 0;
              _context106.prev = 3;
            case 4:
              if (!(c < r.length)) {
                _context106.next = 13;
                break;
              }
              _context106.next = 7;
              return this.mfuReadPages({
                key: e,
                start: i + c / 4
              });
            case 7:
              _t6 = _context106.sent;
              if (!(0 === _t6.length)) {
                _context106.next = 10;
                break;
              }
              return _context106.abrupt("break", 13);
            case 10:
              _t6.length > r.length - c && (_t6 = _t6.subarray(0, r.length - c)), r.set(_t6, c), c += _t6.length;
            case 11:
              _context106.next = 4;
              break;
            case 13:
              _context106.next = 18;
              break;
            case 15:
              _context106.prev = 15;
              _context106.t0 = _context106["catch"](3);
              b(this, s).call(this, _context106.t0);
            case 18:
              return _context106.abrupt("return", r.subarray(0, c));
            case 19:
            case "end":
              return _context106.stop();
          }
        }, _callee106, this, [
          [3, 15]
        ]);
      }));

      function mfuReadDump() {
        return _mfuReadDump.apply(this, arguments);
      }
      return mfuReadDump;
    }()
  }, {
    key: "mfuAssertEmuTagType",
    value: function() {
      var _mfuAssertEmuTagType = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee107() {
        var t, e, a;
        return _regeneratorRuntime2().wrap(function _callee107$(_context107) {
          while (1) switch (_context107.prev = _context107.next) {
            case 0:
              _context107.next = 2;
              return this.cmdSlotGetActive();
            case 2:
              t = _context107.sent;
              _context107.next = 5;
              return this.cmdSlotGetInfo();
            case 5:
              e = _context107.sent;
              a = e[t].hfTagType;
              if (A.isMfuEmuTagType(a)) {
                _context107.next = 9;
                break;
              }
              throw new Error("Invalid tagType: ".concat(A.TagType[a]));
            case 9:
              return _context107.abrupt("return", a);
            case 10:
            case "end":
              return _context107.stop();
          }
        }, _callee107, this);
      }));

      function mfuAssertEmuTagType() {
        return _mfuAssertEmuTagType.apply(this, arguments);
      }
      return mfuAssertEmuTagType;
    }()
  }, {
    key: "mfuGetEmuSettings",
    value: function() {
      var _mfuGetEmuSettings = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee108() {
        var _this5 = this;
        var t, e, a, i, r, c, n, _s4, _c4, _e7;
        return _regeneratorRuntime2().wrap(function _callee108$(_context108) {
          while (1) switch (_context108.prev = _context108.next) {
            case 0:
              _context108.next = 2;
              return this.mfuAssertEmuTagType();
            case 2:
              t = function t(_t7) {
                b(_this5, s).call(_this5, _t7);
              };
              _context108.next = 5;
              return this.cmdMfuGetMagicMode().catch(t);
            case 5:
              e = _context108.sent;
              _context108.next = 8;
              return this.cmdMfuGetEmuPageSize().catch(t);
            case 8:
              a = _context108.sent;
              _context108.next = 11;
              return this.cmdMfuGetEmuSignature().catch(t);
            case 11:
              i = _context108.sent;
              _context108.next = 14;
              return this.cmdMfuGetEmuVersion().catch(t);
            case 14:
              r = _context108.sent;
              n = [];
              _s4 = 0;
            case 17:
              if (!(_s4 < 3)) {
                _context108.next = 25;
                break;
              }
              _context108.next = 20;
              return this.cmdMfuGetEmuCounter(_s4).catch(t);
            case 20:
              _e7 = _context108.sent;
              n.push(null == _e7 ? void 0 : _e7.counter), (_c4 = c) !== null && _c4 !== void 0 ? _c4 : c = null == _e7 ? void 0 : _e7.tearing;
            case 22:
              _s4++;
              _context108.next = 17;
              break;
            case 25:
              return _context108.abrupt("return", {
                counters: n,
                magic: e,
                pageSize: a,
                signature: i,
                tearing: c,
                version: r
              });
            case 26:
            case "end":
              return _context108.stop();
          }
        }, _callee108, this);
      }));

      function mfuGetEmuSettings() {
        return _mfuGetEmuSettings.apply(this, arguments);
      }
      return mfuGetEmuSettings;
    }()
  }, {
    key: "mfuReadCounter",
    value: function() {
      var _mfuReadCounter = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee109(t) {
        var _t$addr2, e, a;
        return _regeneratorRuntime2().wrap(function _callee109$(_context109) {
          while (1) switch (_context109.prev = _context109.next) {
            case 0:
              _t$addr2 = t.addr, e = _t$addr2 === void 0 ? 2 : _t$addr2, a = t.key;
              if (M.includes([0, 1, 2], e)) {
                _context109.next = 3;
                break;
              }
              throw new TypeError("Invalid addr of counter");
            case 3:
              _context109.t0 = M.isNil(a);
              if (_context109.t0) {
                _context109.next = 7;
                break;
              }
              _context109.next = 7;
              return this.mfuAuth({
                keepRfField: !0,
                key: a
              });
            case 7:
              _context109.t1 = $;
              _context109.next = 10;
              return this.cmdHf14aRaw({
                appendCrc: !0,
                autoSelect: M.isNil(a),
                waitResponse: !0,
                data: M.b.pack("!BB", A.MfuCmd.READ_CNT, e)
              });
            case 10:
              _context109.t2 = _context109.sent;
              return _context109.abrupt("return", (0, _context109.t1)(_context109.t2).readUintLE(0, 3));
            case 12:
            case "end":
              return _context109.stop();
          }
        }, _callee109, this);
      }));

      function mfuReadCounter(_x89) {
        return _mfuReadCounter.apply(this, arguments);
      }
      return mfuReadCounter;
    }()
  }, {
    key: "mfuReadSignature",
    value: function() {
      var _mfuReadSignature = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee110() {
        return _regeneratorRuntime2().wrap(function _callee110$(_context110) {
          while (1) switch (_context110.prev = _context110.next) {
            case 0:
              _context110.t0 = $;
              _context110.next = 3;
              return this.cmdHf14aRaw({
                appendCrc: !0,
                autoSelect: !0,
                data: M.b.pack("!BB", A.MfuCmd.READ_SIG, 0)
              });
            case 3:
              _context110.t1 = _context110.sent;
              return _context110.abrupt("return", (0, _context110.t0)(_context110.t1));
            case 5:
            case "end":
              return _context110.stop();
          }
        }, _callee110, this);
      }));

      function mfuReadSignature() {
        return _mfuReadSignature.apply(this, arguments);
      }
      return mfuReadSignature;
    }()
  }, {
    key: "mfuGetVersion",
    value: function() {
      var _mfuGetVersion = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee111() {
        var t,
          _args111 = arguments;
        return _regeneratorRuntime2().wrap(function _callee111$(_context111) {
          while (1) switch (_context111.prev = _context111.next) {
            case 0:
              t = _args111.length > 0 && _args111[0] !== undefined ? _args111[0] : {};
              _context111.t0 = $;
              _context111.next = 4;
              return this.cmdHf14aRaw({
                appendCrc: !0,
                autoSelect: !0,
                data: M.b.pack("!B", A.MfuCmd.GET_VERSION),
                timeout: t.timeout
              });
            case 4:
              _context111.t1 = _context111.sent;
              return _context111.abrupt("return", (0, _context111.t0)(_context111.t1));
            case 6:
            case "end":
              return _context111.stop();
          }
        }, _callee111, this);
      }));

      function mfuGetVersion() {
        return _mfuGetVersion.apply(this, arguments);
      }
      return mfuGetVersion;
    }()
  }, {
    key: "mfuWritePage",
    value: function() {
      var _mfuWritePage = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee112(t) {
        var e, a, i;
        return _regeneratorRuntime2().wrap(function _callee112$(_context112) {
          while (1) switch (_context112.prev = _context112.next) {
            case 0:
              e = t.data, a = t.key, i = t.start;
              if (M.isSafeInteger(i)) {
                _context112.next = 3;
                break;
              }
              throw new TypeError("Invalid start");
            case 3:
              C.bufIsLenOrFail(e, 4, "data");
              _context112.t0 = M.isNil(a);
              if (_context112.t0) {
                _context112.next = 8;
                break;
              }
              _context112.next = 8;
              return this.mfuAuth({
                keepRfField: !0,
                key: a
              });
            case 8:
              _context112.next = 10;
              return this.cmdHf14aRaw({
                appendCrc: !0,
                autoSelect: M.isNil(a),
                checkResponseCrc: !0,
                data: M.b.pack("!BB4s", A.MfuCmd.WRITE, i, e)
              });
            case 10:
            case "end":
              return _context112.stop();
          }
        }, _callee112, this);
      }));

      function mfuWritePage(_x90) {
        return _mfuWritePage.apply(this, arguments);
      }
      return mfuWritePage;
    }()
  }, {
    key: "mfuReadEmuDump",
    value: function() {
      var _mfuReadEmuDump = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee113() {
        var t, e, _a5;
        return _regeneratorRuntime2().wrap(function _callee113$(_context113) {
          while (1) switch (_context113.prev = _context113.next) {
            case 0:
              _context113.next = 2;
              return this.cmdMfuGetEmuPageSize();
            case 2:
              t = _context113.sent;
              e = new M.b(4 * t);
              _a5 = 0;
            case 5:
              if (!(_a5 < t)) {
                _context113.next = 14;
                break;
              }
              _context113.t0 = e.subarray(4 * _a5);
              _context113.next = 9;
              return this.cmdMfuReadEmuPage(_a5, Math.min(128, t - _a5));
            case 9:
              _context113.t1 = _context113.sent;
              _context113.t0.set.call(_context113.t0, _context113.t1);
            case 11:
              _a5 += 128;
              _context113.next = 5;
              break;
            case 14:
              return _context113.abrupt("return", e);
            case 15:
            case "end":
              return _context113.stop();
          }
        }, _callee113, this);
      }));

      function mfuReadEmuDump() {
        return _mfuReadEmuDump.apply(this, arguments);
      }
      return mfuReadEmuDump;
    }()
  }, {
    key: "mfuWriteEmuDump",
    value: function() {
      var _mfuWriteEmuDump = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee114(t) {
        var e, _a6, _e8;
        return _regeneratorRuntime2().wrap(function _callee114$(_context114) {
          while (1) switch (_context114.prev = _context114.next) {
            case 0:
              _context114.next = 2;
              return this.cmdMfuGetEmuPageSize();
            case 2:
              e = _context114.sent;
              t = t.subarray(0, 4 * e), C.bufIsLenOrFail(t, 4 * e, "dump");
              _a6 = 0;
            case 5:
              if (!(_a6 < e)) {
                _context114.next = 12;
                break;
              }
              _e8 = t.subarray(4 * _a6).subarray(0, 508);
              _context114.next = 9;
              return this.cmdMfuWriteEmuPage(_a6, _e8);
            case 9:
              _a6 += 127;
              _context114.next = 5;
              break;
            case 12:
            case "end":
              return _context114.stop();
          }
        }, _callee114, this);
      }));

      function mfuWriteEmuDump(_x91) {
        return _mfuWriteEmuDump.apply(this, arguments);
      }
      return mfuWriteEmuDump;
    }()
  }, {
    key: "cmdEm410xSetEmuId",
    value: function() {
      var _cmdEm410xSetEmuId = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee115(t) {
        var e, a;
        return _regeneratorRuntime2().wrap(function _callee115$(_context115) {
          while (1) switch (_context115.prev = _context115.next) {
            case 0:
              C.bufIsLenOrFail(t, 5, "id");
              e = A.Cmd.EM410X_SET_EMU_ID;
              _context115.next = 4;
              return k(this, E, p).call(this, {
                cmd: e
              });
            case 4:
              a = _context115.sent;
              _context115.next = 7;
              return k(this, u, y).call(this, {
                cmd: e,
                data: t
              });
            case 7:
              _context115.next = 9;
              return a();
            case 9:
            case "end":
              return _context115.stop();
          }
        }, _callee115, this);
      }));

      function cmdEm410xSetEmuId(_x92) {
        return _cmdEm410xSetEmuId.apply(this, arguments);
      }
      return cmdEm410xSetEmuId;
    }()
  }, {
    key: "cmdEm410xGetEmuId",
    value: function() {
      var _cmdEm410xGetEmuId = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee116() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee116$(_context116) {
          while (1) switch (_context116.prev = _context116.next) {
            case 0:
              t = A.Cmd.EM410X_GET_EMU_ID;
              _context116.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context116.sent;
              _context116.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context116.next = 8;
              return e();
            case 8:
              return _context116.abrupt("return", _context116.sent.data);
            case 9:
            case "end":
              return _context116.stop();
          }
        }, _callee116, this);
      }));

      function cmdEm410xGetEmuId() {
        return _cmdEm410xGetEmuId.apply(this, arguments);
      }
      return cmdEm410xGetEmuId;
    }()
  }, {
    key: "cmdHidProxSetEmu",
    value: function() {
      var _cmdHidProxSetEmu = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee117(t) {
        var e, a, i;
        return _regeneratorRuntime2().wrap(function _callee117$(_context117) {
          while (1) switch (_context117.prev = _context117.next) {
            case 0:
              e = x(t);
              a = A.Cmd.HIDPROX_SET_EMU_ID;
              _context117.next = 4;
              return k(this, E, p).call(this, {
                cmd: a
              });
            case 4:
              i = _context117.sent;
              _context117.next = 7;
              return k(this, u, y).call(this, {
                cmd: a,
                data: e
              });
            case 7:
              _context117.next = 9;
              return i();
            case 9:
            case "end":
              return _context117.stop();
          }
        }, _callee117, this);
      }));

      function cmdHidProxSetEmu(_x93) {
        return _cmdHidProxSetEmu.apply(this, arguments);
      }
      return cmdHidProxSetEmu;
    }()
  }, {
    key: "cmdHidProxGetEmu",
    value: function() {
      var _cmdHidProxGetEmu = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee118() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee118$(_context118) {
          while (1) switch (_context118.prev = _context118.next) {
            case 0:
              t = A.Cmd.HIDPROX_GET_EMU_ID;
              _context118.next = 3;
              return k(this, E, p).call(this, {
                cmd: t
              });
            case 3:
              e = _context118.sent;
              _context118.next = 6;
              return k(this, u, y).call(this, {
                cmd: t
              });
            case 6:
              _context118.t0 = C.HidProxScanRes;
              _context118.next = 9;
              return e();
            case 9:
              _context118.t1 = _context118.sent.data;
              return _context118.abrupt("return", _context118.t0.fromCmd3002.call(_context118.t0, _context118.t1));
            case 11:
            case "end":
              return _context118.stop();
          }
        }, _callee118, this);
      }));

      function cmdHidProxGetEmu() {
        return _cmdHidProxGetEmu.apply(this, arguments);
      }
      return cmdHidProxGetEmu;
    }()
  }, {
    key: "isSupportedAppVersion",
    value: function() {
      var _isSupportedAppVersion = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee119() {
        var t, e, a;
        return _regeneratorRuntime2().wrap(function _callee119$(_context119) {
          while (1) switch (_context119.prev = _context119.next) {
            case 0:
              t = R.gte;
              e = R.lt;
              _context119.next = 4;
              return this.cmdGetAppVersion();
            case 4:
              a = _context119.sent;
              return _context119.abrupt("return", D.versionCompare(a, t) >= 0 && D.versionCompare(a, e) < 0);
            case 6:
            case "end":
              return _context119.stop();
          }
        }, _callee119, this);
      }));

      function isSupportedAppVersion() {
        return _isSupportedAppVersion.apply(this, arguments);
      }
      return isSupportedAppVersion;
    }()
  }, {
    key: "mf1Halt",
    value: function() {
      var _mf1Halt = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee120() {
        return _regeneratorRuntime2().wrap(function _callee120$(_context120) {
          while (1) switch (_context120.prev = _context120.next) {
            case 0:
              _context120.next = 2;
              return this.cmdHf14aRaw({
                appendCrc: !0,
                data: M.b.pack("!H", 20480),
                waitResponse: !1
              });
            case 2:
            case "end":
              return _context120.stop();
          }
        }, _callee120, this);
      }));

      function mf1Halt() {
        return _mf1Halt.apply(this, arguments);
      }
      return mf1Halt;
    }()
  }, {
    key: "_mf1Gen1aAuth",
    value: function() {
      var _mf1Gen1aAuth2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee121(t) {
        return _regeneratorRuntime2().wrap(function _callee121$(_context121) {
          while (1) switch (_context121.prev = _context121.next) {
            case 0:
              _context121.prev = 0;
              if (!M.isNil(t)) {
                _context121.next = 3;
                break;
              }
              throw new TypeError("cb is required");
            case 3:
              _context121.next = 5;
              return this.mf1Halt();
            case 5:
              _context121.next = 7;
              return this.cmdHf14aRaw({
                data: M.b.pack("!B", 64),
                dataBitLength: 7,
                keepRfField: !0
              }).catch(function(t) {
                throw new Error("Gen1a auth failed 1: ".concat(t.message), {
                  cause: t
                });
              });
            case 7:
              _context121.t0 = _context121.sent[0];
              if (!(10 !== _context121.t0)) {
                _context121.next = 10;
                break;
              }
              throw new Error("Gen1a auth failed 1");
            case 10:
              _context121.next = 12;
              return this.cmdHf14aRaw({
                data: M.b.pack("!B", 67),
                keepRfField: !0
              }).catch(function(t) {
                throw new Error("Gen1a auth failed 2: ".concat(t.message), {
                  cause: t
                });
              });
            case 12:
              _context121.t1 = _context121.sent[0];
              if (!(10 !== _context121.t1)) {
                _context121.next = 15;
                break;
              }
              throw new Error("Gen1a auth failed 2");
            case 15:
              _context121.next = 17;
              return t();
            case 17:
              return _context121.abrupt("return", _context121.sent);
            case 18:
              _context121.prev = 18;
              _context121.t2 = this.isConnected();
              if (!_context121.t2) {
                _context121.next = 23;
                break;
              }
              _context121.next = 23;
              return this.mf1Halt();
            case 23:
              return _context121.finish(18);
            case 24:
            case "end":
              return _context121.stop();
          }
        }, _callee121, this, [
          [0, , 18, 24]
        ]);
      }));

      function _mf1Gen1aAuth(_x94) {
        return _mf1Gen1aAuth2.apply(this, arguments);
      }
      return _mf1Gen1aAuth;
    }()
  }, {
    key: "mf1Gen1aReadBlocks",
    value: function() {
      var _mf1Gen1aReadBlocks = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee123(t) {
        var _this6 = this;
        var e,
          _args123 = arguments;
        return _regeneratorRuntime2().wrap(function _callee123$(_context123) {
          while (1) switch (_context123.prev = _context123.next) {
            case 0:
              e = _args123.length > 1 && _args123[1] !== undefined ? _args123[1] : 1;
              if (M.isSafeInteger(t)) {
                _context123.next = 3;
                break;
              }
              throw new TypeError("Invalid offset");
            case 3:
              if (M.isSafeInteger(e)) {
                _context123.next = 5;
                break;
              }
              throw new TypeError("Invalid length");
            case 5:
              _context123.next = 7;
              return this._mf1Gen1aAuth( /*#__PURE__*/ _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee122() {
                var a, _i6;
                return _regeneratorRuntime2().wrap(function _callee122$(_context122) {
                  while (1) switch (_context122.prev = _context122.next) {
                    case 0:
                      a = new M.b(16 * e);
                      _i6 = 0;
                    case 2:
                      if (!(_i6 < e)) {
                        _context122.next = 12;
                        break;
                      }
                      _context122.t0 = a;
                      _context122.next = 6;
                      return _this6.cmdHf14aRaw({
                        appendCrc: !0,
                        checkResponseCrc: !0,
                        data: M.b.pack("!BB", 48, t + _i6),
                        keepRfField: !0
                      });
                    case 6:
                      _context122.t1 = _context122.sent;
                      _context122.t2 = 16 * _i6;
                      _context122.t0.set.call(_context122.t0, _context122.t1, _context122.t2);
                    case 9:
                      _i6++;
                      _context122.next = 2;
                      break;
                    case 12:
                      return _context122.abrupt("return", a);
                    case 13:
                    case "end":
                      return _context122.stop();
                  }
                }, _callee122);
              })));
            case 7:
              return _context123.abrupt("return", _context123.sent);
            case 8:
            case "end":
              return _context123.stop();
          }
        }, _callee123, this);
      }));

      function mf1Gen1aReadBlocks(_x95) {
        return _mf1Gen1aReadBlocks.apply(this, arguments);
      }
      return mf1Gen1aReadBlocks;
    }()
  }, {
    key: "mf1Gen1aWriteBlocks",
    value: function() {
      var _mf1Gen1aWriteBlocks = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee125(t, e) {
        var _this7 = this;
        return _regeneratorRuntime2().wrap(function _callee125$(_context125) {
          while (1) switch (_context125.prev = _context125.next) {
            case 0:
              if (M.isSafeInteger(t)) {
                _context125.next = 2;
                break;
              }
              throw new TypeError("Invalid offset");
            case 2:
              if (!(!M.b.isBuffer(e) || e.length % 16 != 0)) {
                _context125.next = 4;
                break;
              }
              throw new TypeError("data must be a Buffer with length be multiples of 16");
            case 4:
              _context125.next = 6;
              return this._mf1Gen1aAuth( /*#__PURE__*/ _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee124() {
                var a, _e9;
                return _regeneratorRuntime2().wrap(function _callee124$(_context124) {
                  while (1) switch (_context124.prev = _context124.next) {
                    case 0:
                      a = e.chunk(16);
                      _e9 = 0;
                    case 2:
                      if (!(_e9 < a.length)) {
                        _context124.next = 16;
                        break;
                      }
                      _context124.next = 5;
                      return _this7.cmdHf14aRaw({
                        appendCrc: !0,
                        data: M.b.pack("!BB", 160, t + _e9),
                        keepRfField: !0
                      });
                    case 5:
                      _context124.t0 = _context124.sent[0];
                      if (!(10 !== _context124.t0)) {
                        _context124.next = 8;
                        break;
                      }
                      throw new Error("Gen1a write failed 1");
                    case 8:
                      _context124.next = 10;
                      return _this7.cmdHf14aRaw({
                        appendCrc: !0,
                        data: a[_e9],
                        keepRfField: !0
                      });
                    case 10:
                      _context124.t1 = _context124.sent[0];
                      if (!(10 !== _context124.t1)) {
                        _context124.next = 13;
                        break;
                      }
                      throw new Error("Gen1a write failed 2");
                    case 13:
                      _e9++;
                      _context124.next = 2;
                      break;
                    case 16:
                    case "end":
                      return _context124.stop();
                  }
                }, _callee124);
              })));
            case 6:
            case "end":
              return _context125.stop();
          }
        }, _callee125, this);
      }));

      function mf1Gen1aWriteBlocks(_x96, _x97) {
        return _mf1Gen1aWriteBlocks.apply(this, arguments);
      }
      return mf1Gen1aWriteBlocks;
    }()
  }, {
    key: "mf1CheckSectorKeys",
    value: function() {
      var _mf1CheckSectorKeys = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee126(t, e) {
        var _M$omitBy;
        var a, _yield$this$mf1CheckK, _yield$this$mf1CheckK2, i, s;
        return _regeneratorRuntime2().wrap(function _callee126$(_context126) {
          while (1) switch (_context126.prev = _context126.next) {
            case 0:
              if (M.isSafeInteger(t)) {
                _context126.next = 2;
                break;
              }
              throw new TypeError("Invalid sector");
            case 2:
              a = M.b.alloc(10, 255);
              a[t >>> 2] ^= 3 << 6 - t % 4 * 2;
              _context126.next = 6;
              return this.mf1CheckKeysOfSectors({
                keys: e,
                mask: a
              });
            case 6:
              _yield$this$mf1CheckK = _context126.sent.slice(2 * t).slice(0, 2);
              _yield$this$mf1CheckK2 = _slicedToArray2(_yield$this$mf1CheckK, 2);
              i = _yield$this$mf1CheckK2[0];
              s = _yield$this$mf1CheckK2[1];
              return _context126.abrupt("return", M.omitBy((_M$omitBy = {}, _defineProperty2(_M$omitBy, A.Mf1KeyType.KEY_A, i), _defineProperty2(_M$omitBy, A.Mf1KeyType.KEY_B, s), _M$omitBy), M.isNil));
            case 11:
            case "end":
              return _context126.stop();
          }
        }, _callee126, this);
      }));

      function mf1CheckSectorKeys(_x98, _x99) {
        return _mf1CheckSectorKeys.apply(this, arguments);
      }
      return mf1CheckSectorKeys;
    }()
  }, {
    key: "mf1CheckKeysOfSectors",
    value: function() {
      var _mf1CheckKeysOfSectors = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee127(t) {
        var _t$chunkSize, e, a, _t$mask, i, _t$maxSectors2, s, r, _t8, _n3, c, _iterator4, _step4, _n4, _t9, _e10;
        return _regeneratorRuntime2().wrap(function _callee127$(_context127) {
          while (1) switch (_context127.prev = _context127.next) {
            case 0:
              _t$chunkSize = t.chunkSize, e = _t$chunkSize === void 0 ? 20 : _t$chunkSize, a = t.keys, _t$mask = t.mask, i = _t$mask === void 0 ? new M.b(10) : _t$mask, _t$maxSectors2 = t.maxSectors, s = _t$maxSectors2 === void 0 ? 40 : _t$maxSectors2, r = t.onChunkKeys;
              if (!(a = T.mf1UniqueKeys(a), 0 === a.length)) {
                _context127.next = 3;
                break;
              }
              throw new TypeError("Invalid keys");
            case 3:
              if (M.b.isBuffer(i)) {
                if (10 !== i.length) {
                  _t8 = new M.b(10);
                  _t8.copy(i, 0, 0, 10), i = _t8;
                }
              } else i = new M.b(10);
              for (_n3 = s !== null && s !== void 0 ? s : 40; _n3 < 40; _n3++) i[_n3 >>> 2] |= 3 << 6 - _n3 % 4 * 2;
              c = new Array(2 * s).fill(null);
              _iterator4 = _createForOfIteratorHelper2(M.chunk(a, e));
              _context127.prev = 7;
              _iterator4.s();
            case 9:
              if ((_step4 = _iterator4.n()).done) {
                _context127.next = 22;
                break;
              }
              _n4 = _step4.value;
              _context127.next = 13;
              return null == r ? void 0 : r({
                keys: _n4,
                mask: i
              });
            case 13:
              _context127.next = 15;
              return this.cmdMf1CheckKeysOfSectors({
                keys: _n4,
                mask: i
              });
            case 15:
              _t9 = _context127.sent;
              if (!M.isNil(_t9)) {
                _context127.next = 18;
                break;
              }
              return _context127.abrupt("break", 22);
            case 18:
              i.or(_t9.found);
              for (_e10 = 0; _e10 < 2 * s; _e10++) M.isNil(_t9.sectorKeys[_e10]) || (c[_e10] = _t9.sectorKeys[_e10]);
            case 20:
              _context127.next = 9;
              break;
            case 22:
              _context127.next = 27;
              break;
            case 24:
              _context127.prev = 24;
              _context127.t0 = _context127["catch"](7);
              _iterator4.e(_context127.t0);
            case 27:
              _context127.prev = 27;
              _iterator4.f();
              return _context127.finish(27);
            case 30:
              return _context127.abrupt("return", c);
            case 31:
            case "end":
              return _context127.stop();
          }
        }, _callee127, this, [
          [7, 24, 27, 30]
        ]);
      }));

      function mf1CheckKeysOfSectors(_x100) {
        return _mf1CheckKeysOfSectors.apply(this, arguments);
      }
      return mf1CheckKeysOfSectors;
    }()
  }, {
    key: "mf1ReadBlockByKeys",
    value: function() {
      var _mf1ReadBlockByKeys = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee128(t, e) {
        var a, i, _i7, _arr3, _r3, _e11;
        return _regeneratorRuntime2().wrap(function _callee128$(_context128) {
          while (1) switch (_context128.prev = _context128.next) {
            case 0:
              a = Math.trunc(t / 4);
              _context128.next = 3;
              return this.mf1CheckSectorKeys(a, e);
            case 3:
              i = _context128.sent;
              if (!M.isEmpty(i)) {
                _context128.next = 6;
                break;
              }
              throw new Error("No valid key");
            case 6:
              _i7 = 0, _arr3 = [A.Mf1KeyType.KEY_B, A.Mf1KeyType.KEY_A];
            case 7:
              if (!(_i7 < _arr3.length)) {
                _context128.next = 25;
                break;
              }
              _r3 = _arr3[_i7];
              _e11 = i[_r3];
              if (M.isNil(_e11)) {
                _context128.next = 22;
                break;
              }
              _context128.prev = 11;
              _context128.next = 14;
              return this.cmdMf1ReadBlock({
                block: t,
                keyType: _r3,
                key: _e11
              });
            case 14:
              return _context128.abrupt("return", _context128.sent);
            case 17:
              _context128.prev = 17;
              _context128.t0 = _context128["catch"](11);
              if (this.isConnected()) {
                _context128.next = 21;
                break;
              }
              throw _context128.t0;
            case 21:
              k(this, n, o).call(this, "mf1", "Failed to read block ".concat(t, " with ").concat(A.Mf1KeyType[_r3], " = ").concat(N(_e11)));
            case 22:
              _i7++;
              _context128.next = 7;
              break;
            case 25:
              throw new Error("Failed to read block ".concat(t));
            case 26:
            case "end":
              return _context128.stop();
          }
        }, _callee128, this, [
          [11, 17]
        ]);
      }));

      function mf1ReadBlockByKeys(_x101, _x102) {
        return _mf1ReadBlockByKeys.apply(this, arguments);
      }
      return mf1ReadBlockByKeys;
    }()
  }, {
    key: "mf1ReadSectorByKeys",
    value: function() {
      var _mf1ReadSectorByKeys = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee129(t, e) {
        var a, _ref13, _ref14, i, s, r, c, l, h, _i8, _arr4, _e12, _i9;
        return _regeneratorRuntime2().wrap(function _callee129$(_context129) {
          while (1) switch (_context129.prev = _context129.next) {
            case 0:
              _context129.next = 2;
              return this.mf1CheckSectorKeys(t, e);
            case 2:
              a = _context129.sent;
              if (!M.isEmpty(a)) {
                _context129.next = 5;
                break;
              }
              throw new Error("No valid key");
            case 5:
              _ref13 = t < 32 ? [4, 4 * t, 64] : [16, 16 * t - 384, 256], _ref14 = _slicedToArray2(_ref13, 3), i = _ref14[0], s = _ref14[1], r = _ref14[2], c = new M.b(r), l = M.times(i, function() {
                return !1;
              });
              h = 0;
            case 7:
              if (!(h < i)) {
                _context129.next = 35;
                break;
              }
              _i8 = 0, _arr4 = [A.Mf1KeyType.KEY_B, A.Mf1KeyType.KEY_A];
            case 9:
              if (!(_i8 < _arr4.length)) {
                _context129.next = 32;
                break;
              }
              _e12 = _arr4[_i8];
              _i9 = a[_e12];
              if (M.isNil(_i9)) {
                _context129.next = 29;
                break;
              }
              _context129.prev = 13;
              _context129.t0 = c;
              _context129.next = 17;
              return this.cmdMf1ReadBlock({
                block: s + h,
                keyType: _e12,
                key: _i9
              });
            case 17:
              _context129.t1 = _context129.sent;
              _context129.t2 = 16 * h;
              _context129.t0.set.call(_context129.t0, _context129.t1, _context129.t2);
              l[h] = !0;
              return _context129.abrupt("break", 32);
            case 24:
              _context129.prev = 24;
              _context129.t3 = _context129["catch"](13);
              if (this.isConnected()) {
                _context129.next = 28;
                break;
              }
              throw _context129.t3;
            case 28:
              k(this, n, o).call(this, "mf1", "Failed to read block ".concat(4 * t + h, " with ").concat(A.Mf1KeyType[_e12], " = ").concat(N(_i9)));
            case 29:
              _i8++;
              _context129.next = 9;
              break;
            case 32:
              h++;
              _context129.next = 7;
              break;
            case 35:
              return _context129.abrupt("return", (M.isNil(a[A.Mf1KeyType.KEY_A]) || c.subarray(-16).set(a[A.Mf1KeyType.KEY_A]), M.isNil(a[A.Mf1KeyType.KEY_B]) || c.subarray(-6).set(a[A.Mf1KeyType.KEY_B]), {
                data: c,
                success: l
              }));
            case 36:
            case "end":
              return _context129.stop();
          }
        }, _callee129, this, [
          [13, 24]
        ]);
      }));

      function mf1ReadSectorByKeys(_x103, _x104) {
        return _mf1ReadSectorByKeys.apply(this, arguments);
      }
      return mf1ReadSectorByKeys;
    }()
  }, {
    key: "mf1WriteBlockByKeys",
    value: function() {
      var _mf1WriteBlockByKeys = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee130(t, e, a) {
        var i, s, _i10, _arr5, c, _e13;
        return _regeneratorRuntime2().wrap(function _callee130$(_context130) {
          while (1) switch (_context130.prev = _context130.next) {
            case 0:
              if (!(C.bufIsLenOrFail(a, 16, "data"), t % 4 == 3 && !T.mf1IsValidAcl(a))) {
                _context130.next = 2;
                break;
              }
              throw new TypeError("Invalid ACL bytes of data");
            case 2:
              i = Math.trunc(t / 4);
              _context130.next = 5;
              return this.mf1CheckSectorKeys(i, e);
            case 5:
              s = _context130.sent;
              if (!M.isEmpty(s)) {
                _context130.next = 8;
                break;
              }
              throw new Error("No valid key");
            case 8:
              _i10 = 0, _arr5 = [A.Mf1KeyType.KEY_B, A.Mf1KeyType.KEY_A];
            case 9:
              if (!(_i10 < _arr5.length)) {
                _context130.next = 27;
                break;
              }
              c = _arr5[_i10];
              _e13 = s[c];
              if (M.isNil(_e13)) {
                _context130.next = 24;
                break;
              }
              _context130.prev = 13;
              _context130.next = 16;
              return this.cmdMf1WriteBlock({
                block: t,
                keyType: c,
                key: _e13,
                data: a
              });
            case 16:
              return _context130.abrupt("return", void _context130.sent);
            case 19:
              _context130.prev = 19;
              _context130.t0 = _context130["catch"](13);
              if (this.isConnected()) {
                _context130.next = 23;
                break;
              }
              throw _context130.t0;
            case 23:
              k(this, n, o).call(this, "mf1", "Failed to write block ".concat(t, " with ").concat(A.Mf1KeyType[c], " = ").concat(N(_e13)));
            case 24:
              _i10++;
              _context130.next = 9;
              break;
            case 27:
              throw new Error("Failed to write block ".concat(t));
            case 28:
            case "end":
              return _context130.stop();
          }
        }, _callee130, this, [
          [13, 19]
        ]);
      }));

      function mf1WriteBlockByKeys(_x105, _x106, _x107) {
        return _mf1WriteBlockByKeys.apply(this, arguments);
      }
      return mf1WriteBlockByKeys;
    }()
  }, {
    key: "mf1WriteSectorByKeys",
    value: function() {
      var _mf1WriteSectorByKeys = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee131(t, e, a) {
        var i, s, c, _i11, _arr6, _e14, l;
        return _regeneratorRuntime2().wrap(function _callee131$(_context131) {
          while (1) switch (_context131.prev = _context131.next) {
            case 0:
              if (!(C.bufIsLenOrFail(a, 64, "data"), !T.mf1IsValidAcl(a))) {
                _context131.next = 2;
                break;
              }
              throw new TypeError("Invalid ACL bytes of data");
            case 2:
              _context131.next = 4;
              return this.mf1CheckSectorKeys(t, e);
            case 4:
              i = _context131.sent;
              if (!M.isEmpty(i)) {
                _context131.next = 7;
                break;
              }
              throw new Error("No valid key");
            case 7:
              s = M.times(4, function() {
                return !1;
              });
              c = 0;
            case 9:
              if (!(c < 4)) {
                _context131.next = 33;
                break;
              }
              _i11 = 0, _arr6 = [A.Mf1KeyType.KEY_B, A.Mf1KeyType.KEY_A];
            case 11:
              if (!(_i11 < _arr6.length)) {
                _context131.next = 30;
                break;
              }
              _e14 = _arr6[_i11];
              l = i[_e14];
              if (M.isNil(l)) {
                _context131.next = 27;
                break;
              }
              _context131.prev = 15;
              _context131.next = 18;
              return this.cmdMf1WriteBlock({
                block: 4 * t + c,
                keyType: _e14,
                key: l,
                data: a.subarray(16 * c).subarray(0, 16)
              });
            case 18:
              s[c] = !0;
              return _context131.abrupt("break", 30);
            case 22:
              _context131.prev = 22;
              _context131.t0 = _context131["catch"](15);
              if (this.isConnected()) {
                _context131.next = 26;
                break;
              }
              throw _context131.t0;
            case 26:
              k(this, n, o).call(this, "mf1", "Failed to write block ".concat(4 * t + c, " with ").concat(A.Mf1KeyType[_e14], " = ").concat(N(l)));
            case 27:
              _i11++;
              _context131.next = 11;
              break;
            case 30:
              c++;
              _context131.next = 9;
              break;
            case 33:
              return _context131.abrupt("return", {
                success: s
              });
            case 34:
            case "end":
              return _context131.stop();
          }
        }, _callee131, this, [
          [15, 22]
        ]);
      }));

      function mf1WriteSectorByKeys(_x108, _x109, _x110) {
        return _mf1WriteSectorByKeys.apply(this, arguments);
      }
      return mf1WriteSectorByKeys;
    }()
  }, {
    key: "cmdDfuGetProtocol",
    value: function() {
      var _cmdDfuGetProtocol = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee132() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee132$(_context132) {
          while (1) switch (_context132.prev = _context132.next) {
            case 0:
              _context132.t0 = this.isConnected();
              if (_context132.t0) {
                _context132.next = 4;
                break;
              }
              _context132.next = 4;
              return this.connect();
            case 4:
              if (this.isDfu()) {
                _context132.next = 6;
                break;
              }
              throw new Error("Please enter DFU mode first.");
            case 6:
              t = A.DfuOp.PROTOCOL_VERSION;
              _context132.next = 9;
              return k(this, E, p).call(this, {
                op: t
              });
            case 9:
              e = _context132.sent;
              _context132.next = 12;
              return k(this, w, m).call(this, M.b.pack("<B", t));
            case 12:
              _context132.next = 14;
              return e();
            case 14:
              return _context132.abrupt("return", _context132.sent.data[0]);
            case 15:
            case "end":
              return _context132.stop();
          }
        }, _callee132, this);
      }));

      function cmdDfuGetProtocol() {
        return _cmdDfuGetProtocol.apply(this, arguments);
      }
      return cmdDfuGetProtocol;
    }()
  }, {
    key: "cmdDfuCreateObject",
    value: function() {
      var _cmdDfuCreateObject = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee133(t, e) {
        var a, i;
        return _regeneratorRuntime2().wrap(function _callee133$(_context133) {
          while (1) switch (_context133.prev = _context133.next) {
            case 0:
              _context133.t0 = this.isConnected();
              if (_context133.t0) {
                _context133.next = 4;
                break;
              }
              _context133.next = 4;
              return this.connect();
            case 4:
              if (this.isDfu()) {
                _context133.next = 6;
                break;
              }
              throw new Error("Please enter DFU mode first.");
            case 6:
              if (A.isValidDfuObjType(t)) {
                _context133.next = 8;
                break;
              }
              throw new TypeError("Invalid type");
            case 8:
              a = A.DfuOp.OBJECT_CREATE;
              _context133.next = 11;
              return k(this, E, p).call(this, {
                op: a
              });
            case 11:
              i = _context133.sent;
              _context133.next = 14;
              return k(this, w, m).call(this, M.b.pack("<BBI", a, t, e));
            case 14:
              _context133.next = 16;
              return i();
            case 16:
            case "end":
              return _context133.stop();
          }
        }, _callee133, this);
      }));

      function cmdDfuCreateObject(_x111, _x112) {
        return _cmdDfuCreateObject.apply(this, arguments);
      }
      return cmdDfuCreateObject;
    }()
  }, {
    key: "cmdDfuSetPrn",
    value: function() {
      var _cmdDfuSetPrn = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee134(t) {
        var e, a;
        return _regeneratorRuntime2().wrap(function _callee134$(_context134) {
          while (1) switch (_context134.prev = _context134.next) {
            case 0:
              _context134.t0 = this.isConnected();
              if (_context134.t0) {
                _context134.next = 4;
                break;
              }
              _context134.next = 4;
              return this.connect();
            case 4:
              if (this.isDfu()) {
                _context134.next = 6;
                break;
              }
              throw new Error("Please enter DFU mode first.");
            case 6:
              e = A.DfuOp.RECEIPT_NOTIF_SET;
              _context134.next = 9;
              return k(this, E, p).call(this, {
                op: e
              });
            case 9:
              a = _context134.sent;
              _context134.next = 12;
              return k(this, w, m).call(this, M.b.pack("<BI", e, t));
            case 12:
              _context134.next = 14;
              return a();
            case 14:
            case "end":
              return _context134.stop();
          }
        }, _callee134, this);
      }));

      function cmdDfuSetPrn(_x113) {
        return _cmdDfuSetPrn.apply(this, arguments);
      }
      return cmdDfuSetPrn;
    }()
  }, {
    key: "cmdDfuGetObjectCrc",
    value: function() {
      var _cmdDfuGetObjectCrc = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee135() {
        var t, e, _yield$e$data$unpack, _yield$e$data$unpack2, a, i;
        return _regeneratorRuntime2().wrap(function _callee135$(_context135) {
          while (1) switch (_context135.prev = _context135.next) {
            case 0:
              _context135.t0 = this.isConnected();
              if (_context135.t0) {
                _context135.next = 4;
                break;
              }
              _context135.next = 4;
              return this.connect();
            case 4:
              if (this.isDfu()) {
                _context135.next = 6;
                break;
              }
              throw new Error("Please enter DFU mode first.");
            case 6:
              t = A.DfuOp.CRC_GET;
              _context135.next = 9;
              return k(this, E, p).call(this, {
                op: t
              });
            case 9:
              e = _context135.sent;
              _context135.next = 12;
              return k(this, w, m).call(this, M.b.pack("<B", t));
            case 12:
              _context135.next = 14;
              return e();
            case 14:
              _yield$e$data$unpack = _context135.sent.data.unpack("<II");
              _yield$e$data$unpack2 = _slicedToArray2(_yield$e$data$unpack, 2);
              a = _yield$e$data$unpack2[0];
              i = _yield$e$data$unpack2[1];
              return _context135.abrupt("return", {
                offset: a,
                crc32: i
              });
            case 19:
            case "end":
              return _context135.stop();
          }
        }, _callee135, this);
      }));

      function cmdDfuGetObjectCrc() {
        return _cmdDfuGetObjectCrc.apply(this, arguments);
      }
      return cmdDfuGetObjectCrc;
    }()
  }, {
    key: "cmdDfuExecuteObject",
    value: function() {
      var _cmdDfuExecuteObject = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee136() {
        var t, e;
        return _regeneratorRuntime2().wrap(function _callee136$(_context136) {
          while (1) switch (_context136.prev = _context136.next) {
            case 0:
              _context136.t0 = this.isConnected();
              if (_context136.t0) {
                _context136.next = 4;
                break;
              }
              _context136.next = 4;
              return this.connect();
            case 4:
              if (this.isDfu()) {
                _context136.next = 6;
                break;
              }
              throw new Error("Please enter DFU mode first.");
            case 6:
              t = A.DfuOp.OBJECT_EXECUTE;
              _context136.next = 9;
              return k(this, E, p).call(this, {
                op: t
              });
            case 9:
              e = _context136.sent;
              _context136.next = 12;
              return k(this, w, m).call(this, M.b.pack("<B", t));
            case 12:
              _context136.next = 14;
              return e();
            case 14:
            case "end":
              return _context136.stop();
          }
        }, _callee136, this);
      }));

      function cmdDfuExecuteObject() {
        return _cmdDfuExecuteObject.apply(this, arguments);
      }
      return cmdDfuExecuteObject;
    }()
  }, {
    key: "cmdDfuSelectObject",
    value: function() {
      var _cmdDfuSelectObject = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee137(t) {
        var e, a, _yield$a$data$unpack, _yield$a$data$unpack2, i, s, r;
        return _regeneratorRuntime2().wrap(function _callee137$(_context137) {
          while (1) switch (_context137.prev = _context137.next) {
            case 0:
              _context137.t0 = this.isConnected();
              if (_context137.t0) {
                _context137.next = 4;
                break;
              }
              _context137.next = 4;
              return this.connect();
            case 4:
              if (this.isDfu()) {
                _context137.next = 6;
                break;
              }
              throw new Error("Please enter DFU mode first.");
            case 6:
              if (A.isValidDfuObjType(t)) {
                _context137.next = 8;
                break;
              }
              throw new TypeError("Invalid type");
            case 8:
              e = A.DfuOp.OBJECT_SELECT;
              _context137.next = 11;
              return k(this, E, p).call(this, {
                op: e
              });
            case 11:
              a = _context137.sent;
              _context137.next = 14;
              return k(this, w, m).call(this, M.b.pack("<BB", e, t));
            case 14:
              _context137.next = 16;
              return a();
            case 16:
              _yield$a$data$unpack = _context137.sent.data.unpack("<III");
              _yield$a$data$unpack2 = _slicedToArray2(_yield$a$data$unpack, 3);
              i = _yield$a$data$unpack2[0];
              s = _yield$a$data$unpack2[1];
              r = _yield$a$data$unpack2[2];
              return _context137.abrupt("return", {
                crc32: r,
                maxSize: i,
                offset: s
              });
            case 22:
            case "end":
              return _context137.stop();
          }
        }, _callee137, this);
      }));

      function cmdDfuSelectObject(_x114) {
        return _cmdDfuSelectObject.apply(this, arguments);
      }
      return cmdDfuSelectObject;
    }()
  }, {
    key: "cmdDfuGetMtu",
    value: function() {
      var _cmdDfuGetMtu = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee138() {
        var t, e, a;
        return _regeneratorRuntime2().wrap(function _callee138$(_context138) {
          while (1) switch (_context138.prev = _context138.next) {
            case 0:
              _context138.t0 = this.isConnected();
              if (_context138.t0) {
                _context138.next = 4;
                break;
              }
              _context138.next = 4;
              return this.connect();
            case 4:
              if (this.isDfu()) {
                _context138.next = 6;
                break;
              }
              throw new Error("Please enter DFU mode first.");
            case 6:
              t = A.DfuOp.MTU_GET;
              _context138.next = 9;
              return k(this, E, p).call(this, {
                op: t
              });
            case 9:
              e = _context138.sent;
              _context138.next = 12;
              return k(this, w, m).call(this, M.b.pack("<B", t));
            case 12:
              _context138.next = 14;
              return e();
            case 14:
              a = _context138.sent.data;
              return _context138.abrupt("return", a.length < 2 ? void 0 : a.readUInt16LE(0));
            case 16:
            case "end":
              return _context138.stop();
          }
        }, _callee138, this);
      }));

      function cmdDfuGetMtu() {
        return _cmdDfuGetMtu.apply(this, arguments);
      }
      return cmdDfuGetMtu;
    }()
  }, {
    key: "cmdDfuPing",
    value: function() {
      var _cmdDfuPing = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee139(t) {
        var e, a;
        return _regeneratorRuntime2().wrap(function _callee139$(_context139) {
          while (1) switch (_context139.prev = _context139.next) {
            case 0:
              _context139.t0 = this.isConnected();
              if (_context139.t0) {
                _context139.next = 4;
                break;
              }
              _context139.next = 4;
              return this.connect();
            case 4:
              if (this.isDfu()) {
                _context139.next = 6;
                break;
              }
              throw new Error("Please enter DFU mode first.");
            case 6:
              e = A.DfuOp.PING;
              _context139.next = 9;
              return k(this, E, p).call(this, {
                op: e
              });
            case 9:
              a = _context139.sent;
              _context139.next = 12;
              return k(this, w, m).call(this, M.b.pack("<BB", e, t));
            case 12:
              _context139.next = 14;
              return a();
            case 14:
              return _context139.abrupt("return", _context139.sent.data[0]);
            case 15:
            case "end":
              return _context139.stop();
          }
        }, _callee139, this);
      }));

      function cmdDfuPing(_x115) {
        return _cmdDfuPing.apply(this, arguments);
      }
      return cmdDfuPing;
    }()
  }, {
    key: "cmdDfuGetHardwareVersion",
    value: function() {
      var _cmdDfuGetHardwareVersion = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee140() {
        var t, e, _yield$e$data$unpack3, _yield$e$data$unpack4, a, i, s, r, c;
        return _regeneratorRuntime2().wrap(function _callee140$(_context140) {
          while (1) switch (_context140.prev = _context140.next) {
            case 0:
              _context140.t0 = this.isConnected();
              if (_context140.t0) {
                _context140.next = 4;
                break;
              }
              _context140.next = 4;
              return this.connect();
            case 4:
              if (this.isDfu()) {
                _context140.next = 6;
                break;
              }
              throw new Error("Please enter DFU mode first.");
            case 6:
              t = A.DfuOp.HARDWARE_VERSION;
              _context140.next = 9;
              return k(this, E, p).call(this, {
                op: t
              });
            case 9:
              e = _context140.sent;
              _context140.next = 12;
              return k(this, w, m).call(this, M.b.pack("<B", t));
            case 12:
              _context140.next = 14;
              return e();
            case 14:
              _yield$e$data$unpack3 = _context140.sent.data.unpack("<I4sIII");
              _yield$e$data$unpack4 = _slicedToArray2(_yield$e$data$unpack3, 5);
              a = _yield$e$data$unpack4[0];
              i = _yield$e$data$unpack4[1];
              s = _yield$e$data$unpack4[2];
              r = _yield$e$data$unpack4[3];
              c = _yield$e$data$unpack4[4];
              return _context140.abrupt("return", {
                part: "nRF".concat(a.toString(16)),
                variant: i.toReversed().toString(),
                romSize: s,
                ramSize: r,
                romPageSize: c
              });
            case 22:
            case "end":
              return _context140.stop();
          }
        }, _callee140, this);
      }));

      function cmdDfuGetHardwareVersion() {
        return _cmdDfuGetHardwareVersion.apply(this, arguments);
      }
      return cmdDfuGetHardwareVersion;
    }()
  }, {
    key: "cmdDfuGetFirmwareVersion",
    value: function() {
      var _cmdDfuGetFirmwareVersion = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee141(t) {
        var e, a, _yield$a$data$unpack3, _yield$a$data$unpack4, i, s, r, c;
        return _regeneratorRuntime2().wrap(function _callee141$(_context141) {
          while (1) switch (_context141.prev = _context141.next) {
            case 0:
              _context141.t0 = this.isConnected();
              if (_context141.t0) {
                _context141.next = 4;
                break;
              }
              _context141.next = 4;
              return this.connect();
            case 4:
              if (this.isDfu()) {
                _context141.next = 6;
                break;
              }
              throw new Error("Please enter DFU mode first.");
            case 6:
              if (A.isDfuFwId(t)) {
                _context141.next = 8;
                break;
              }
              throw new TypeError("Invalid id");
            case 8:
              e = A.DfuOp.FIRMWARE_VERSION;
              _context141.next = 11;
              return k(this, E, p).call(this, {
                op: e
              });
            case 11:
              a = _context141.sent;
              _context141.next = 14;
              return k(this, w, m).call(this, M.b.pack("<BB", e, t));
            case 14:
              _context141.next = 16;
              return a();
            case 16:
              _yield$a$data$unpack3 = _context141.sent.data.unpack("<BIII");
              _yield$a$data$unpack4 = _slicedToArray2(_yield$a$data$unpack3, 4);
              i = _yield$a$data$unpack4[0];
              s = _yield$a$data$unpack4[1];
              r = _yield$a$data$unpack4[2];
              c = _yield$a$data$unpack4[3];
              return _context141.abrupt("return", {
                type: i,
                version: s,
                addr: r,
                len: c
              });
            case 23:
            case "end":
              return _context141.stop();
          }
        }, _callee141, this);
      }));

      function cmdDfuGetFirmwareVersion(_x116) {
        return _cmdDfuGetFirmwareVersion.apply(this, arguments);
      }
      return cmdDfuGetFirmwareVersion;
    }()
  }, {
    key: "cmdDfuAbort",
    value: function() {
      var _cmdDfuAbort = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee142() {
        var t;
        return _regeneratorRuntime2().wrap(function _callee142$(_context142) {
          while (1) switch (_context142.prev = _context142.next) {
            case 0:
              _context142.t0 = this.isConnected();
              if (_context142.t0) {
                _context142.next = 4;
                break;
              }
              _context142.next = 4;
              return this.connect();
            case 4:
              if (this.isDfu()) {
                _context142.next = 6;
                break;
              }
              throw new Error("Please enter DFU mode first.");
            case 6:
              t = A.DfuOp.ABORT;
              _context142.next = 9;
              return k(this, w, m).call(this, M.b.pack("<B", t));
            case 9:
            case "end":
              return _context142.stop();
          }
        }, _callee142, this);
      }));

      function cmdDfuAbort() {
        return _cmdDfuAbort.apply(this, arguments);
      }
      return cmdDfuAbort;
    }()
  }, {
    key: "dfuUpdateObject",
    value: function() {
      var _dfuUpdateObject = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee143(t, e) {
        var _this8 = this;
        var a, i, s, r, c, l, d, _a7;
        return _regeneratorRuntime2().wrap(function _callee143$(_context143) {
          while (1) switch (_context143.prev = _context143.next) {
            case 0:
              if (A.isValidDfuObjType(t)) {
                _context143.next = 2;
                break;
              }
              throw new TypeError("Invalid type");
            case 2:
              if (!M.isNil(null == (a = this.port) ? void 0 : a.dfuWriteObject)) {
                _context143.next = 4;
                break;
              }
              throw new Error("this.port.dfuWriteObject is not implemented");
            case 4:
              i = function i(a) {
                _this8.emitter.emit("progress", {
                  func: "dfuUpdateObject",
                  offset: a,
                  size: e.length,
                  type: t
                });
              };
              _context143.next = 7;
              return this.cmdDfuSelectObject(t);
            case 7:
              s = _context143.sent;
              k(this, n, o).call(this, "core", "uploaded = ".concat(JSON.stringify(s)));
              r = e.subarray(0, s.offset), c = {
                offset: r.length,
                crc32: M.n(r)
              }, l = 0;
              _context143.t0 = M.isMatch(s, c);
              if (_context143.t0) {
                _context143.next = 21;
                break;
              }
              k(this, n, o).call(this, "core", "aborted");
              _context143.next = 15;
              return this.cmdDfuAbort();
            case 15:
              _context143.t1 = Object;
              _context143.t2 = s;
              _context143.next = 19;
              return this.cmdDfuSelectObject(t);
            case 19:
              _context143.t3 = _context143.sent;
              _context143.t1.assign.call(_context143.t1, _context143.t2, _context143.t3);
            case 21:
              i(s.offset);
              _context143.next = 24;
              return this.cmdDfuGetMtu();
            case 24:
              d = _context143.sent;
            case 25:
              if (!(s.offset < e.length)) {
                _context143.next = 47;
                break;
              }
              r = e.subarray(s.offset).subarray(0, s.maxSize);
              _context143.next = 29;
              return this.cmdDfuCreateObject(t, r.length);
            case 29:
              _context143.next = 31;
              return this.port.dfuWriteObject(r, d);
            case 31:
              _a7 = {
                offset: s.offset + r.length,
                crc32: M.n(r, s.crc32)
              };
              _context143.next = 34;
              return this.cmdDfuGetObjectCrc();
            case 34:
              c = _context143.sent;
              if (!M.isMatch(c, _a7)) {
                _context143.next = 43;
                break;
              }
              _context143.next = 38;
              return this.cmdDfuExecuteObject();
            case 38:
              Object.assign(s, c);
              l = 0;
              i(s.offset);
              _context143.next = 45;
              break;
            case 43:
              if (!(l++, l > 10)) {
                _context143.next = 45;
                break;
              }
              throw new Error("crc32 check failed 10 times");
            case 45:
              _context143.next = 25;
              break;
            case 47:
            case "end":
              return _context143.stop();
          }
        }, _callee143, this);
      }));

      function dfuUpdateObject(_x117, _x118) {
        return _dfuUpdateObject.apply(this, arguments);
      }
      return dfuUpdateObject;
    }()
  }, {
    key: "dfuUpdateImage",
    value: function() {
      var _dfuUpdateImage = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee144(t) {
        var e;
        return _regeneratorRuntime2().wrap(function _callee144$(_context144) {
          while (1) switch (_context144.prev = _context144.next) {
            case 0:
              _context144.next = 2;
              return this.dfuUpdateObject(A.DfuObjType.COMMAND, t.header);
            case 2:
              _context144.next = 4;
              return this.dfuUpdateObject(A.DfuObjType.DATA, t.body);
            case 4:
              e = 500;
            case 5:
              if (!(e >= 0 && this.isConnected())) {
                _context144.next = 11;
                break;
              }
              _context144.next = 8;
              return D.sleep(10);
            case 8:
              e--;
              _context144.next = 5;
              break;
            case 11:
              _context144.t0 = this.isConnected();
              if (!_context144.t0) {
                _context144.next = 17;
                break;
              }
              _context144.next = 15;
              return this.disconnect(new Error("Reboot after DFU"));
            case 15:
              _context144.next = 17;
              return D.sleep(500);
            case 17:
              k(this, n, o).call(this, "core", "rebooted");
            case 18:
            case "end":
              return _context144.stop();
          }
        }, _callee144, this);
      }));

      function dfuUpdateImage(_x119) {
        return _dfuUpdateImage.apply(this, arguments);
      }
      return dfuUpdateImage;
    }()
  }], [{
    key: "mf1TrailerBlockNoOfSector",
    value: function mf1TrailerBlockNoOfSector(t) {
      return t < 32 ? 4 * t + 3 : 16 * t - 369;
    }
  }, {
    key: "mf1IsValidAcl",
    value: function mf1IsValidAcl(t) {
      if (!M.b.isBuffer(t) || !M.includes([3, 4, 16, 64], t.length)) throw new TypeError("data must be a Buffer with length 3, 4, 16 or 64");
      16 === t.length ? t = t.subarray(6) : 64 === t.length && (t = t.subarray(54));
      var e = [];
      for (var a = 0; a < 3; a++) e.push((240 & t[a]) >>> 4, 15 & t[a]);
      return M.every([
        [1, 2],
        [0, 5],
        [3, 4]
      ], function(_ref15) {
        var _ref16 = _slicedToArray2(_ref15, 2),
          t = _ref16[0],
          a = _ref16[1];
        return 15 == (e[t] ^ e[a]);
      });
    }
  }, {
    key: "mf1UniqueKeys",
    value: function mf1UniqueKeys(t) {
      return M.uniqWith(M.filter(t, function(t) {
        return M.b.isBuffer(t) && t.length === A.BYTES_PER_MF1_KEY;
      }), M.b.equals);
    }
  }, {
    key: "mf1GenMagicBlock0",
    value: function mf1GenMagicBlock0(t) {
      var _t$buf, _t$sak, _t$atqa;
      var e = (_t$buf = t.buf) !== null && _t$buf !== void 0 ? _t$buf : new M.b(16);
      if (!M.b.isBuffer(e) || e.length < 16) throw new TypeError("Invalid buf");
      if (!M.b.isBuffer(t.uid) || !M.includes([4, 7, 10], t.uid.length)) throw new TypeError("Invalid uid");
      return e.set(t.uid, 0), 4 !== t.uid.length || ((_t$sak = t.sak) !== null && _t$sak !== void 0 ? _t$sak : t.sak = M.b.of(8), C.bufIsLenOrFail(t.sak, 1, "sak"), (_t$atqa = t.atqa) !== null && _t$atqa !== void 0 ? _t$atqa : t.atqa = M.b.of(4, 0), C.bufIsLenOrFail(t.atqa, 2, "atqa"), e[4] = t.uid.xor(), e[5] = t.sak[0], e.set(t.atqa, 6)), e;
    }
  }, {
    key: "mf1GenEmptyDump",
    value: function mf1GenEmptyDump() {
      var _t$tagType, _t$uid, _t$atqa2, _t$buf2, _t$sak2, _t$atqa3, _t$buf3, _t$sak3, _t$atqa4, _t$buf4, _t$sak4, _A$TagType$t$tagType;
      var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      (_t$tagType = t.tagType) !== null && _t$tagType !== void 0 ? _t$tagType : t.tagType = A.TagType.MIFARE_1024, (_t$uid = t.uid) !== null && _t$uid !== void 0 ? _t$uid : t.uid = M.b.of(222, 173, 190, 239);
      var e = M.b.from("FFFFFFFFFFFFFF078069FFFFFFFFFFFF", "hex");
      switch (t.tagType) {
        case A.TagType.MIFARE_1024:
          (_t$atqa2 = t.atqa) !== null && _t$atqa2 !== void 0 ? _t$atqa2 : t.atqa = M.b.of(4, 0), (_t$buf2 = t.buf) !== null && _t$buf2 !== void 0 ? _t$buf2 : t.buf = new M.b(1024), (_t$sak2 = t.sak) !== null && _t$sak2 !== void 0 ? _t$sak2 : t.sak = M.b.of(8), C.bufIsLenOrFail(t.buf, 1024, "buf"), T.mf1GenMagicBlock0(t);
          for (var a = 0; a < 16; a++) t.buf.set(e, 64 * a + 48);
          return t.buf;
        case A.TagType.MIFARE_2048:
          (_t$atqa3 = t.atqa) !== null && _t$atqa3 !== void 0 ? _t$atqa3 : t.atqa = M.b.of(4, 0), (_t$buf3 = t.buf) !== null && _t$buf3 !== void 0 ? _t$buf3 : t.buf = new M.b(2048), (_t$sak3 = t.sak) !== null && _t$sak3 !== void 0 ? _t$sak3 : t.sak = M.b.of(8), C.bufIsLenOrFail(t.buf, 2048, "buf"), T.mf1GenMagicBlock0(t);
          for (var _a8 = 0; _a8 < 32; _a8++) t.buf.set(e, 64 * _a8 + 48);
          return t.buf;
        case A.TagType.MIFARE_4096:
          (_t$atqa4 = t.atqa) !== null && _t$atqa4 !== void 0 ? _t$atqa4 : t.atqa = M.b.of(2, 0), (_t$buf4 = t.buf) !== null && _t$buf4 !== void 0 ? _t$buf4 : t.buf = new M.b(4096), (_t$sak4 = t.sak) !== null && _t$sak4 !== void 0 ? _t$sak4 : t.sak = M.b.of(24), C.bufIsLenOrFail(t.buf, 4096, "buf"), T.mf1GenMagicBlock0(t);
          for (var _a9 = 0; _a9 < 32; _a9++) t.buf.set(e, 64 * _a9 + 48);
          for (var _a10 = 32; _a10 < 40; _a10++) t.buf.set(e, 256 * _a10 - 5904);
          return t.buf;
        default:
          throw new Error("opts.tagType is not supported: ".concat((_A$TagType$t$tagType = A.TagType[t.tagType]) !== null && _A$TagType$t$tagType !== void 0 ? _A$TagType$t$tagType : t.tagType));
      }
    }
  }, {
    key: "mf1DumpToPm3Json",
    value: function mf1DumpToPm3Json(t) {
      var _t$ats2, _t$sig;
      var e = t.body;
      if (!M.b.isBuffer(e)) throw new TypeError("body must be a Buffer");
      if (e.length % 16 != 0) throw new Error("Invalid body length");
      C.bufIsLenOrFail(t.atqa, 2, "atqa"), C.bufIsLenOrFail(t.sak, 1, "sak");
      return {
        Created: "chameleon-ultra.js",
        FileType: "mfc v3",
        blocks: M.fromPairs(M.map(e.chunk(16), function(t, e) {
          return [e, N(t)];
        })),
        Card: {
          UID: N(t.uid),
          ATQA: N(t.atqa),
          SAK: N(t.sak),
          ATS: N((_t$ats2 = t.ats) !== null && _t$ats2 !== void 0 ? _t$ats2 : new M.b()),
          SIGNATURE: N((_t$sig = t.sig) !== null && _t$sig !== void 0 ? _t$sig : new M.b())
        }
      };
    }
  }, {
    key: "mf1DumpFromPm3Json",
    value: function mf1DumpFromPm3Json(t) {
      var _c$blocks, _M$max, _ref17, _ref18, _ref19, _ref20, _ref21;
      var e, a, i, s, r;
      if (ArrayBuffer.isView(t) && (t = M.b.fromView(t)), M.b.isBuffer(t) && (t = t.toString("utf8")), M.isString(t) && (t = JSON.parse(t)), !M.isObject(t)) throw new TypeError("invalid type of pm3Json");
      var c = t;
      if (!M.includes(["mfcard", "mfc v2", "mfc v3"], c.FileType)) throw new Error("Unsupported FileType: ".concat(c.FileType));
      (_c$blocks = c.blocks) !== null && _c$blocks !== void 0 ? _c$blocks : c.blocks = {};
      var n = (_M$max = M.max(M.map(c.blocks, function(t, e) {
          return M.toInteger(e);
        }))) !== null && _M$max !== void 0 ? _M$max : 0,
        o = n < 64 ? A.TagType.MIFARE_1024 : n < 128 ? A.TagType.MIFARE_2048 : A.TagType.MIFARE_4096,
        l = new M.b(o === A.TagType.MIFARE_1024 ? 1024 : o === A.TagType.MIFARE_2048 ? 2048 : 4096);
      var _iterator5 = _createForOfIteratorHelper2(M.toPairs(c.blocks)),
        _step5;
      try {
        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
          var _step5$value = _slicedToArray2(_step5.value, 2),
            d = _step5$value[0],
            h = _step5$value[1];
          var _t10 = M.b.from(h.replaceAll("-", "0"), "hex");
          16 === _t10.length && l.set(_t10, 16 * M.toInteger(d));
        }
      } catch (err) {
        err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
        _iterator5.e(err);
      } finally {
        _iterator5.f();
      }
      return {
        atqa: M.b.from((_ref17 = null == (e = c.Card) ? void 0 : e.ATQA) !== null && _ref17 !== void 0 ? _ref17 : "", "hex"),
        uid: M.b.from((_ref18 = null == (a = c.Card) ? void 0 : a.UID) !== null && _ref18 !== void 0 ? _ref18 : "", "hex"),
        sak: M.b.from((_ref19 = null == (i = c.Card) ? void 0 : i.SAK) !== null && _ref19 !== void 0 ? _ref19 : "", "hex"),
        ats: M.b.from((_ref20 = null == (s = c.Card) ? void 0 : s.ATS) !== null && _ref20 !== void 0 ? _ref20 : "", "hex"),
        sig: M.b.from((_ref21 = null == (r = c.Card) ? void 0 : r.SIGNATURE) !== null && _ref21 !== void 0 ? _ref21 : "", "hex"),
        tagType: o,
        body: l
      };
    }
  }, {
    key: "mf1DumpToEml",
    value: function mf1DumpToEml(t) {
      var e = t.body;
      if (!M.b.isBuffer(e)) throw new TypeError("body must be a Buffer");
      if (e.length % 16 != 0) throw new Error("Invalid body length");
      return e.chunk(16).map(N).join("\n");
    }
  }, {
    key: "mf1DumpFromEml",
    value: function mf1DumpFromEml(t) {
      if (ArrayBuffer.isView(t) && (t = M.b.fromView(t)), M.b.isBuffer(t) && (t = t.toString("utf8")), !M.isString(t)) throw new TypeError("invalid type of eml");
      var e = M.b.from(t.replaceAll("-", "0"), "hex").subarray(0, 4096);
      return new M.b(e.length <= 1024 ? 1024 : e.length <= 2048 ? 2048 : 4096).set(e), e;
    }
  }, {
    key: "mf1DumpToMct",
    value: function mf1DumpToMct(t) {
      var e = t.body;
      if (!M.b.isBuffer(e)) throw new TypeError("body must be a Buffer");
      if (e.length % 16 != 0) throw new Error("Invalid body length");
      var a = e.chunk(16),
        i = [];
      for (var _s5 = 0; _s5 < a.length; _s5++) 0 == (_s5 < 128 ? _s5 % 4 : _s5 % 16) && i.push("+Sector: " + (_s5 < 128 ? _s5 / 4 : _s5 / 16 + 24)), i.push(N(a[_s5]));
      return i.join("\n");
    }
  }, {
    key: "mf1DumpFromMct",
    value: function mf1DumpFromMct(t) {
      if (ArrayBuffer.isView(t) && (t = M.b.fromView(t)), M.b.isBuffer(t) && (t = t.toString("utf8")), !M.isString(t)) throw new TypeError("invalid type of mct");
      var e = new M.b(4096);
      var a = 0,
        i = 0;
      var _iterator6 = _createForOfIteratorHelper2(t.split(/(\r?\n)+/)),
        _step6;
      try {
        for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
          var _s6 = _step6.value;
          if (/^[+]Sector: \d+$/.test(_s6)) {
            var _t11 = M.parseInt(_s6.slice(9));
            i = _t11 < 32 ? 4 * _t11 : 16 * (_t11 - 24);
          } else if (/^[0-9a-fA-F-]{32}$/.test(_s6)) {
            if (i >= 256) throw new Error("Invalid block number: ".concat(i));
            var _t12 = M.b.from(_s6.replaceAll("-", "0"), "hex");
            if (16 !== _t12.length) throw new Error("Invalid block size: ".concat(_t12.length, " bytes"));
            e.set(_t12, 16 * i), i > a && (a = i), i++;
          }
        }
      } catch (err) {
        err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
        _iterator6.e(err);
      } finally {
        _iterator6.f();
      }
      return e.subarray(0, a < 64 ? 1024 : a < 128 ? 2048 : 4096);
    }
  }, {
    key: "mf1KeysFromDict",
    value: function mf1KeysFromDict(t) {
      if (!M.isString(t)) throw new TypeError("dict must be a string");
      return t = t.replaceAll(/(\r?\n)+/g, "\n").replaceAll(/#[^\n]*\n?/gm, ""), T.mf1UniqueKeys(M.b.from(t, "hex").chunk(A.BYTES_PER_MF1_KEY));
    }
  }]);
  return T;
}();
t = new WeakMap(), e = new WeakMap(), a = new WeakMap(), i = new WeakMap(), s = new WeakMap(), r = new WeakMap(), c = new WeakMap(), n = new WeakSet(), o = function o(t, e) {
  var _this$emitter;
  for (var _len = arguments.length, a = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) {
    a[_key - 2] = arguments[_key];
  }
  (_this$emitter = this.emitter).emit.apply(_this$emitter, ["debug", t, e].concat(a));
}, l = new WeakSet(), d = /*#__PURE__*/ function() {
  var _ref22 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee145() {
    var t, e, _yield$t$read$catch, _a11, _i12, _s7, _t13, _e15;
    return _regeneratorRuntime2().wrap(function _callee145$(_context145) {
      while (1) switch (_context145.prev = _context145.next) {
        case 0:
          t = b(this, a);
          if (!M.isNil(t)) {
            _context145.next = 3;
            break;
          }
          throw new Error("this.#rxReader is nil");
        case 3:
          _context145.prev = 3;
          e = [];
          this.emitter.emit("connected", new Date());
        case 6:
          _context145.next = 8;
          return t.read().catch(O);
        case 8:
          _yield$t$read$catch = _context145.sent;
          _a11 = _yield$t$read$catch.done;
          _i12 = _yield$t$read$catch.value;
          if (!M.isNil(_i12)) {
            _context145.next = 13;
            break;
          }
          return _context145.abrupt("break", 38);
        case 13:
          e.push(M.b.isBuffer(_i12) ? _i12 : M.b.fromView(_i12));
          _s7 = M.b.concat(e.splice(0, e.length));
          _context145.prev = 15;
        case 16:
          if (!(_s7.length > 0)) {
            _context145.next = 31;
            break;
          }
          _t13 = _s7.indexOf(B);
          if (!(_t13 < 0)) {
            _context145.next = 20;
            break;
          }
          return _context145.abrupt("break", 31);
        case 20:
          if (!(_t13 > 0 && (_s7 = _s7.subarray(_t13)), _s7.length < 10)) {
            _context145.next = 22;
            break;
          }
          return _context145.abrupt("break", 31);
        case 22:
          if (!(H(_s7.subarray(2, 8)) !== _s7[8])) {
            _context145.next = 25;
            break;
          }
          _s7 = _s7.subarray(1);
          return _context145.abrupt("continue", 29);
        case 25:
          _e15 = _s7.readUInt16BE(6) + 10;
          if (!(_s7.length < _e15)) {
            _context145.next = 28;
            break;
          }
          return _context145.abrupt("break", 31);
        case 28:
          H(_s7.subarray(9, _e15 - 1)) === _s7[_e15 - 1] ? (this.emitter.emit("resp", new K(_s7.slice(0, _e15))), _s7 = _s7.subarray(_e15)) : _s7 = _s7.subarray(1);
        case 29:
          _context145.next = 16;
          break;
        case 31:
          _context145.prev = 31;
          _s7.length > 0 && e.push(_s7);
          return _context145.finish(31);
        case 34:
          if (!_a11) {
            _context145.next = 36;
            break;
          }
          return _context145.abrupt("break", 38);
        case 36:
          _context145.next = 6;
          break;
        case 38:
          this.emitter.emit("disconnected", new Date());
          _context145.next = 44;
          break;
        case 41:
          _context145.prev = 41;
          _context145.t0 = _context145["catch"](3);
          b(this, s).call(this, _context145.t0), this.emitter.emit("disconnected", new Date(), _context145.t0.message);
        case 44:
        case "end":
          return _context145.stop();
      }
    }, _callee145, this, [
      [3, 41],
      [15, , 31, 34]
    ]);
  }));
  return function d() {
    return _ref22.apply(this, arguments);
  };
}(), h = new WeakSet(), f = /*#__PURE__*/ function() {
  var _ref23 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee146() {
    var t, _yield$t$read$catch2, e, _a12;
    return _regeneratorRuntime2().wrap(function _callee146$(_context146) {
      while (1) switch (_context146.prev = _context146.next) {
        case 0:
          t = b(this, a);
          if (!M.isNil(t)) {
            _context146.next = 3;
            break;
          }
          throw new Error("this.#rxReader is nil");
        case 3:
          _context146.prev = 3;
          this.emitter.emit("connected", new Date());
        case 5:
          _context146.next = 7;
          return t.read().catch(O);
        case 7:
          _yield$t$read$catch2 = _context146.sent;
          e = _yield$t$read$catch2.done;
          _a12 = _yield$t$read$catch2.value;
          if (!M.isNil(_a12)) {
            _context146.next = 12;
            break;
          }
          return _context146.abrupt("break", 16);
        case 12:
          if (!(this.emitter.emit("resp", new P(M.b.isBuffer(_a12) ? _a12 : M.b.fromView(_a12))), e)) {
            _context146.next = 14;
            break;
          }
          return _context146.abrupt("break", 16);
        case 14:
          _context146.next = 5;
          break;
        case 16:
          this.emitter.emit("disconnected", new Date());
          _context146.next = 22;
          break;
        case 19:
          _context146.prev = 19;
          _context146.t0 = _context146["catch"](3);
          b(this, s).call(this, _context146.t0), this.emitter.emit("disconnected", new Date(), _context146.t0.message);
        case 22:
        case "end":
          return _context146.stop();
      }
    }, _callee146, this, [
      [3, 19]
    ]);
  }));
  return function f() {
    return _ref23.apply(this, arguments);
  };
}(), w = new WeakSet(), m = /*#__PURE__*/ function() {
  var _ref24 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee147(t) {
    var e, a, i, s;
    return _regeneratorRuntime2().wrap(function _callee147$(_context147) {
      while (1) switch (_context147.prev = _context147.next) {
        case 0:
          if (M.b.isBuffer(t)) {
            _context147.next = 2;
            break;
          }
          throw new TypeError("buf must be a Buffer");
        case 2:
          _context147.t0 = this.isConnected();
          if (_context147.t0) {
            _context147.next = 6;
            break;
          }
          _context147.next = 6;
          return this.connect();
        case 6:
          i = this.isDfu() ? new P(t) : new K(t);
          i instanceof P && i.op === A.DfuOp.OBJECT_WRITE || k(this, n, o).call(this, "send", i.inspect);
          s = null == (a = null == (e = this.port) ? void 0 : e.writable) ? void 0 : a.getWriter();
          if (!M.isNil(s)) {
            _context147.next = 11;
            break;
          }
          throw new Error("Failed to getWriter(). Did you remember to use adapter plugin?");
        case 11:
          _context147.next = 13;
          return s.write(t);
        case 13:
          s.releaseLock();
        case 14:
        case "end":
          return _context147.stop();
      }
    }, _callee147, this);
  }));
  return function m(_x120) {
    return _ref24.apply(this, arguments);
  };
}(), u = new WeakSet(), y = /*#__PURE__*/ function() {
  var _ref25 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee148(t) {
    var e, _t$status, a, _t$data2, i, s;
    return _regeneratorRuntime2().wrap(function _callee148$(_context148) {
      while (1) switch (_context148.prev = _context148.next) {
        case 0:
          e = t.cmd, _t$status = t.status, a = _t$status === void 0 ? 0 : _t$status, _t$data2 = t.data, i = _t$data2 === void 0 ? M.b.allocUnsafe(0) : _t$data2, s = M.b.pack("!2sHHHx".concat(i.length, "sx"), B, e, a, i.length, i);
          s[8] = H(s.subarray(2, 8));
          s[s.length - 1] = H(s.subarray(9, -1));
          _context148.next = 5;
          return k(this, w, m).call(this, s);
        case 5:
        case "end":
          return _context148.stop();
      }
    }, _callee148, this);
  }));
  return function y(_x121) {
    return _ref25.apply(this, arguments);
  };
}(), E = new WeakSet(), p = /*#__PURE__*/ function() {
  var _ref26 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee150(t) {
    var _this9 = this;
    var e, _i13;
    return _regeneratorRuntime2().wrap(function _callee150$(_context150) {
      while (1) switch (_context150.prev = _context150.next) {
        case 0:
          _context150.prev = 0;
          _context150.t0 = this.isConnected();
          if (_context150.t0) {
            _context150.next = 5;
            break;
          }
          _context150.next = 5;
          return this.connect();
        case 5:
          if (!M.isNil(b(this, a))) {
            _context150.next = 7;
            break;
          }
          throw new Error("#rxReader is undefined");
        case 7:
          M.isNil(t.timeout) && (t.timeout = this.readDefaultTimeout);
          e = new S.EventAsyncGenerator();
          return _context150.abrupt("return", (this.emitter.on("resp", e.onData), this.emitter.once("disconnected", e.onClose), e.removeCallback = function() {
            _this9.emitter.removeListener("resp", e.onData), _this9.emitter.removeListener("disconnected", e.onClose), M.isNil(_i13) || (clearTimeout(_i13), _i13 = void 0);
          }, /*#__PURE__*/ _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee149() {
            var a, s, _iteratorAbruptCompletion, _didIteratorError, _iteratorError, _iterator, _step, _i14, _ref28;
            return _regeneratorRuntime2().wrap(function _callee149$(_context149) {
              while (1) switch (_context149.prev = _context149.next) {
                case 0:
                  _i13 = setTimeout(function() {
                    e.onError(new Error("read resp timeout (".concat(t.timeout, "ms)")));
                  }, t.timeout);
                  s = null;
                  _iteratorAbruptCompletion = false;
                  _didIteratorError = false;
                  _context149.prev = 4;
                  _iterator = _asyncIterator2(e);
                case 6:
                  _context149.next = 8;
                  return _iterator.next();
                case 8:
                  if (!(_iteratorAbruptCompletion = !(_step = _context149.sent).done)) {
                    _context149.next = 18;
                    break;
                  }
                  _i14 = _step.value;
                  if (!((M.isNil(t.cmd) || _i14.cmd === t.cmd) && (M.isNil(t.op) || _i14.op === t.op) && ((_ref28 = null == (a = t.filter) ? void 0 : a.call(t, _i14)) !== null && _ref28 !== void 0 ? _ref28 : 1))) {
                    _context149.next = 15;
                    break;
                  }
                  if (!_i14.errMsg) {
                    _context149.next = 13;
                    break;
                  }
                  throw k(_this9, n, o).call(_this9, "respError", _i14.inspect), M.merge(new Error(_i14.errMsg), _objectSpread2({
                    data: {
                      resp1: _i14
                    }
                  }, _i14 instanceof K ? {
                    status: _i14.status
                  } : {
                    status: _i14.result
                  }));
                case 13:
                  k(_this9, n, o).call(_this9, "resp", _i14.inspect), s = _i14;
                  return _context149.abrupt("break", 18);
                case 15:
                  _iteratorAbruptCompletion = false;
                  _context149.next = 6;
                  break;
                case 18:
                  _context149.next = 24;
                  break;
                case 20:
                  _context149.prev = 20;
                  _context149.t0 = _context149["catch"](4);
                  _didIteratorError = true;
                  _iteratorError = _context149.t0;
                case 24:
                  _context149.prev = 24;
                  _context149.prev = 25;
                  if (!(_iteratorAbruptCompletion && _iterator.return != null)) {
                    _context149.next = 29;
                    break;
                  }
                  _context149.next = 29;
                  return _iterator.return();
                case 29:
                  _context149.prev = 29;
                  if (!_didIteratorError) {
                    _context149.next = 32;
                    break;
                  }
                  throw _iteratorError;
                case 32:
                  return _context149.finish(29);
                case 33:
                  return _context149.finish(24);
                case 34:
                  if (!M.isNil(s)) {
                    _context149.next = 36;
                    break;
                  }
                  throw new Error("device disconnected");
                case 36:
                  return _context149.abrupt("return", s);
                case 37:
                case "end":
                  return _context149.stop();
              }
            }, _callee149, null, [
              [4, 20, 24, 34],
              [25, , 29, 33]
            ]);
          }))));
        case 12:
          _context150.prev = 12;
          _context150.t1 = _context150["catch"](0);
          throw this.emitter.emit("error", _context150.t1), _context150.t1;
        case 15:
        case "end":
          return _context150.stop();
      }
    }, _callee150, this, [
      [0, 12]
    ]);
  }));
  return function p(_x122) {
    return _ref26.apply(this, arguments);
  };
}(), G.VERSION_SUPPORTED = R;
var L = G;
var U = /*#__PURE__*/ function() {
  function t(_t14) {
    _classCallCheck2(this, t);
    this.buf = M.b.isBuffer(_t14) ? _t14 : M.b.fromView(_t14);
  }
  _createClass2(t, [{
    key: "cmd",
    get: function get() {
      return this.buf.readUInt16BE(2);
    }
  }, {
    key: "data",
    get: function get() {
      return this.buf.subarray(9, -1);
    }
  }, {
    key: "inspect",
    get: function get() {
      return t.inspect(this);
    }
  }, {
    key: "status",
    get: function get() {
      return this.buf.readUInt16BE(4);
    }
  }, {
    key: "errMsg",
    get: function get() {
      var _A$UltraErrMsg$get;
      var _t16 = this.status;
      if (A.isFailedUltraResCode(_t16)) return (_A$UltraErrMsg$get = A.UltraErrMsg.get(_t16)) !== null && _A$UltraErrMsg$get !== void 0 ? _A$UltraErrMsg$get : "Unknown status code: ".concat(_t16);
    }
  }], [{
    key: "inspect",
    value: function inspect(_t15) {
      var e = _t15.buf;
      return [N(e.subarray(0, 2)), N(e.subarray(2, 4)), N(e.subarray(4, 6)), N(e.subarray(6, 8)), N(e.subarray(8, 9)), e.readUInt16BE(6) > 0 ? N(e.subarray(9, -1)) : "(no data)", N(e.subarray(-1))].join(" ");
    }
  }]);
  return t;
}();
U.MAX_DATA_LEN = 512;
var K = U;
var P = /*#__PURE__*/ function() {
  function P(t) {
    _classCallCheck2(this, P);
    this.buf = t;
  }
  _createClass2(P, [{
    key: "isResp",
    get: function get() {
      return +(this.buf[0] === A.DfuOp.RESPONSE);
    }
  }, {
    key: "data",
    get: function get() {
      return this.buf.subarray(1 === this.isResp ? 3 : 1);
    }
  }, {
    key: "inspect",
    get: function get() {
      return P.inspect(this);
    }
  }, {
    key: "op",
    get: function get() {
      return this.buf[this.isResp];
    }
  }, {
    key: "result",
    get: function get() {
      return 0 === this.isResp ? A.DfuResCode.SUCCESS : this.buf[2] === A.DfuResCode.EXT_ERROR ? this.buf.readUInt16BE(2) : this.buf[2];
    }
  }, {
    key: "errMsg",
    get: function get() {
      var _A$DfuErrMsg$get;
      var t = this.result;
      if (t !== A.DfuResCode.SUCCESS) return (_A$DfuErrMsg$get = A.DfuErrMsg.get(t)) !== null && _A$DfuErrMsg$get !== void 0 ? _A$DfuErrMsg$get : "Unknown DfuResCode: ".concat(t);
    }
  }], [{
    key: "inspect",
    value: function inspect(t) {
      return 1 === t.isResp ? "op = ".concat(A.DfuOp[t.op], ", resCode = ").concat(A.DfuResCode[t.result], ", data = ").concat(N(t.data)) : t.op === A.DfuOp.OBJECT_WRITE ? "op = ".concat(A.DfuOp[t.op], ", data.length = ").concat(t.data.length) : "op = ".concat(A.DfuOp[t.op], ", data = ").concat(N(t.data));
    }
  }]);
  return P;
}();

function H(t) {
  var e = 0;
  var _iterator7 = _createForOfIteratorHelper2(t),
    _step7;
  try {
    for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
      var _a13 = _step7.value;
      e += _a13;
    }
  } catch (err) {
    err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
    _iterator7.e(err);
  } finally {
    _iterator7.f();
  }
  return 256 - e & 255;
}

function $(t) {
  var e = function e(_e16, a) {
    return M.merge(new Error(a), {
      status: _e16,
      data: {
        resp: t
      }
    });
  };
  if (1 === t.length && 10 !== t[0]) throw e(A.UltraResCode.HF_ERR_STAT, "received NAK 0x".concat(N(t)));
  if (t.length < 3) throw e(A.UltraResCode.HF_ERR_CRC, "unexpected resp");
  var a = t.subarray(0, -2);
  if (M.t(a) !== t.readUInt16LE(a.length)) throw e(A.UltraResCode.HF_ERR_CRC, "invalid crc16a of resp");
  return a;
}

function q() {
  var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
  var e = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
  var a = Math.trunc((K.MAX_DATA_LEN - e) / t);
  return Math.max(0, a);
}

function x(t) {
  var _ref29 = function(t) {
      var e = _objectSpread2({
          format: A.HidProxFormat.H10301,
          fc: 0,
          il: 0,
          oem: 0
        }, t),
        a = A.HidProxFormatLimit.get(e.format);
      if (M.isNil(a)) return e;
      if (e.fc < 0 || e.fc > a[0]) throw new RangeError("Facility must between 0 and ".concat(a[0]));
      if (e.cn < 0 || e.cn > a[1]) throw new RangeError("Card Number must between 0 and ".concat(a[1]));
      if (e.il < 0 || e.il > a[2]) throw new RangeError("Issue Level must between 0 and ".concat(a[2]));
      if (e.oem < 0 || e.oem > a[3]) throw new RangeError("OEM must between 0 and ".concat(a[3]));
      return e;
    }(t),
    e = _ref29.format,
    a = _ref29.fc,
    i = _ref29.cn,
    s = _ref29.il,
    r = _ref29.oem;
  return M.b.pack("!BIBIBH", e, a, Math.trunc(i / 4294967296), 4294967295 & i, s, r);
}
exports.ChameleonUltra = L;