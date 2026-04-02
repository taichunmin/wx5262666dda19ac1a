var _slicedToArray2 = require("../../../@babel/runtime/helpers/slicedToArray");
var _createForOfIteratorHelper2 = require("../../../@babel/runtime/helpers/createForOfIteratorHelper");
var _regeneratorRuntime2 = require("../../../@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("../../../@babel/runtime/helpers/asyncToGenerator");
var _classCallCheck2 = require("../../../@babel/runtime/helpers/classCallCheck");
var _createClass2 = require("../../../@babel/runtime/helpers/createClass");
var t,
  i,
  e,
  a,
  s,
  r,
  n = function n(t, i, e) {
    if (!i.has(t)) throw TypeError("Cannot " + e);
  },
  o = function o(t, i, e) {
    return n(t, i, "read from private field"), e ? e.call(t) : i.get(t);
  },
  l = function l(t, i, e) {
    if (i.has(t)) throw TypeError("Cannot add the same private member more than once");
    i instanceof WeakSet ? i.add(t) : i.set(t, e);
  },
  h = function h(t, i, e, a) {
    return n(t, i, "write to private field"), a ? a.call(t, e) : i.set(t, e), e;
  };
var d = require("../../vendor.js"),
  c = require("../iifeExportHelper.js");
var f = /*#__PURE__*/ function() {
  function f(n) {
    _classCallCheck2(this, f);
    l(this, t, void 0), l(this, i, void 0), l(this, e, void 0), l(this, a, null), l(this, s, null), l(this, r, void 0), h(this, r, n);
  }
  _createClass2(f, [{
    key: "getManifest",
    value: function() {
      var _getManifest = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee2() {
        var _o,
          _o2,
          _this = this;
        return _regeneratorRuntime2().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              if (!((_o = o(this, s)) !== null && _o !== void 0)) {
                _context2.next = 4;
                break;
              }
              _o;
              _context2.next = 11;
              break;
            case 4:
              _context2.t0 = h;
              _context2.t1 = this;
              _context2.t2 = s;
              _context2.next = 9;
              return d.JSZip.loadAsync(o(this, r));
            case 9:
              _context2.t3 = _context2.sent;
              (0, _context2.t0)(_context2.t1, _context2.t2, _context2.t3);
            case 11:
              if (!((_o2 = o(this, a)) !== null && _o2 !== void 0)) {
                _context2.next = 15;
                break;
              }
              _o2;
              _context2.next = 22;
              break;
            case 15:
              _context2.t4 = h;
              _context2.t5 = this;
              _context2.t6 = a;
              _context2.next = 20;
              return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee() {
                var t, i, e;
                return _regeneratorRuntime2().wrap(function _callee$(_context) {
                  while (1) switch (_context.prev = _context.next) {
                    case 0:
                      _context.next = 2;
                      return null == (i = null == (t = o(_this, s)) ? void 0 : t.file("manifest.json")) ? void 0 : i.async("string");
                    case 2:
                      e = _context.sent;
                      if (!d.isNil(e)) {
                        _context.next = 5;
                        break;
                      }
                      throw new Error("Unable to find manifest, is this a proper DFU package?");
                    case 5:
                      return _context.abrupt("return", JSON.parse(e).manifest);
                    case 6:
                    case "end":
                      return _context.stop();
                  }
                }, _callee);
              }))();
            case 20:
              _context2.t7 = _context2.sent;
              (0, _context2.t4)(_context2.t5, _context2.t6, _context2.t7);
            case 22:
              return _context2.abrupt("return", o(this, a));
            case 23:
            case "end":
              return _context2.stop();
          }
        }, _callee2, this);
      }));

      function getManifest() {
        return _getManifest.apply(this, arguments);
      }
      return getManifest;
    }()
  }, {
    key: "getFirstImageFile",
    value: function() {
      var _getFirstImageFile = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee4(t) {
        var _this2 = this;
        var i, _iterator, _step, _e, _t, _yield$Promise$all, _yield$Promise$all2, _a, _r;
        return _regeneratorRuntime2().wrap(function _callee4$(_context4) {
          while (1) switch (_context4.prev = _context4.next) {
            case 0:
              _context4.next = 2;
              return this.getManifest();
            case 2:
              i = _context4.sent;
              _iterator = _createForOfIteratorHelper2(t);
              _context4.prev = 4;
              _iterator.s();
            case 6:
              if ((_step = _iterator.n()).done) {
                _context4.next = 20;
                break;
              }
              _e = _step.value;
              _t = i[_e];
              if (!d.isNil(_t)) {
                _context4.next = 11;
                break;
              }
              return _context4.abrupt("continue", 18);
            case 11:
              _context4.next = 13;
              return Promise.all(d.map([_t.dat_file, _t.bin_file], /*#__PURE__*/ function() {
                var _ref2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee3(t) {
                  var i, e, a;
                  return _regeneratorRuntime2().wrap(function _callee3$(_context3) {
                    while (1) switch (_context3.prev = _context3.next) {
                      case 0:
                        _context3.next = 2;
                        return null == (e = null == (i = o(_this2, s)) ? void 0 : i.file(t)) ? void 0 : e.async("uint8array");
                      case 2:
                        a = _context3.sent;
                        if (!d.isNil(a)) {
                          _context3.next = 5;
                          break;
                        }
                        throw new Error("Failed to read ".concat(t, " from DFU package"));
                      case 5:
                        return _context3.abrupt("return", d.b.fromView(a));
                      case 6:
                      case "end":
                        return _context3.stop();
                    }
                  }, _callee3);
                }));
                return function(_x2) {
                  return _ref2.apply(this, arguments);
                };
              }()));
            case 13:
              _yield$Promise$all = _context4.sent;
              _yield$Promise$all2 = _slicedToArray2(_yield$Promise$all, 2);
              _a = _yield$Promise$all2[0];
              _r = _yield$Promise$all2[1];
              return _context4.abrupt("return", {
                type: _e,
                header: _a,
                body: _r
              });
            case 18:
              _context4.next = 6;
              break;
            case 20:
              _context4.next = 25;
              break;
            case 22:
              _context4.prev = 22;
              _context4.t0 = _context4["catch"](4);
              _iterator.e(_context4.t0);
            case 25:
              _context4.prev = 25;
              _iterator.f();
              return _context4.finish(25);
            case 28:
              return _context4.abrupt("return", null);
            case 29:
            case "end":
              return _context4.stop();
          }
        }, _callee4, this, [
          [4, 22, 25, 28]
        ]);
      }));

      function getFirstImageFile(_x) {
        return _getFirstImageFile.apply(this, arguments);
      }
      return getFirstImageFile;
    }()
  }, {
    key: "getBaseImage",
    value: function() {
      var _getBaseImage = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee5() {
        return _regeneratorRuntime2().wrap(function _callee5$(_context5) {
          while (1) switch (_context5.prev = _context5.next) {
            case 0:
              _context5.t0 = void 0 === o(this, i);
              if (!_context5.t0) {
                _context5.next = 9;
                break;
              }
              _context5.t1 = h;
              _context5.t2 = this;
              _context5.t3 = i;
              _context5.next = 7;
              return this.getFirstImageFile(["softdevice", "bootloader", "softdevice_bootloader"]);
            case 7:
              _context5.t4 = _context5.sent;
              (0, _context5.t1)(_context5.t2, _context5.t3, _context5.t4);
            case 9:
              return _context5.abrupt("return", o(this, i));
            case 10:
            case "end":
              return _context5.stop();
          }
        }, _callee5, this);
      }));

      function getBaseImage() {
        return _getBaseImage.apply(this, arguments);
      }
      return getBaseImage;
    }()
  }, {
    key: "getAppImage",
    value: function() {
      var _getAppImage = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee6() {
        return _regeneratorRuntime2().wrap(function _callee6$(_context6) {
          while (1) switch (_context6.prev = _context6.next) {
            case 0:
              _context6.t0 = void 0 === o(this, t);
              if (!_context6.t0) {
                _context6.next = 9;
                break;
              }
              _context6.t1 = h;
              _context6.t2 = this;
              _context6.t3 = t;
              _context6.next = 7;
              return this.getFirstImageFile(["application"]);
            case 7:
              _context6.t4 = _context6.sent;
              (0, _context6.t1)(_context6.t2, _context6.t3, _context6.t4);
            case 9:
              return _context6.abrupt("return", o(this, t));
            case 10:
            case "end":
              return _context6.stop();
          }
        }, _callee6, this);
      }));

      function getAppImage() {
        return _getAppImage.apply(this, arguments);
      }
      return getAppImage;
    }()
  }, {
    key: "getGitVersion",
    value: function() {
      var _getGitVersion = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee7() {
        var t, _ref3, _i;
        return _regeneratorRuntime2().wrap(function _callee7$(_context7) {
          while (1) switch (_context7.prev = _context7.next) {
            case 0:
              if (!(void 0 === o(this, e))) {
                _context7.next = 5;
                break;
              }
              _context7.next = 3;
              return this.getAppImage();
            case 3:
              _i = _context7.sent;
              h(this, e, (_ref3 = null == (t = null == _i ? void 0 : _i.body.toString("utf8").match(/\x00(v\d+(?:\.\d+)*[\w-]*)\x00/)) ? void 0 : t[1]) !== null && _ref3 !== void 0 ? _ref3 : null);
            case 5:
              return _context7.abrupt("return", o(this, e));
            case 6:
            case "end":
              return _context7.stop();
          }
        }, _callee7, this);
      }));

      function getGitVersion() {
        return _getGitVersion.apply(this, arguments);
      }
      return getGitVersion;
    }()
  }]);
  return f;
}();
t = new WeakMap(), i = new WeakMap(), e = new WeakMap(), a = new WeakMap(), s = new WeakMap(), r = new WeakMap(), c.setObject(globalThis, ["ChameleonUltraJS", "DfuZip"], f), exports.DfuZip = f;