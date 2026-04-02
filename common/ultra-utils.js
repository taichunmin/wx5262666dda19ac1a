var _slicedToArray2 = require("../@babel/runtime/helpers/slicedToArray");
var _defineProperty2 = require("../@babel/runtime/helpers/defineProperty");
var _regeneratorRuntime2 = require("../@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("../@babel/runtime/helpers/asyncToGenerator");
var _createForOfIteratorHelper2 = require("../@babel/runtime/helpers/createForOfIteratorHelper");
var _classCallCheck2 = require("../@babel/runtime/helpers/classCallCheck");
var _createClass2 = require("../@babel/runtime/helpers/createClass");
var t = require("./vendor.js"),
  e = require("./enums.js");
require("./chameleon-ultra.js/ChameleonUltra.js");
var a = require("./chameleon-ultra.js/enums.js");
var r = new( /*#__PURE__*/ function() {
  function _class() {
    _classCallCheck2(this, _class);
  }
  _createClass2(_class, [{
    key: "ultra",
    get: function get() {
      var t = getApp();
      return t && t.globalData ? t.globalData.ultra : null;
    }
  }, {
    key: "ensureConnected",
    value: function ensureConnected() {
      if (!this.ultra || !this.ultra.isConnected()) throw new Error("设备未连接，请先连接 ChameleonUltra 设备");
    }
  }, {
    key: "getAntiFromBuffer",
    value: function getAntiFromBuffer(a) {
      var r = {};
      var _iterator = _createForOfIteratorHelper2(e.antiList),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var _ref;
          var s = _step.value;
          var _e = (_ref = null == a ? void 0 : a[s]) !== null && _ref !== void 0 ? _ref : new t.b();
          "atqa" === s && (_e = _e.reverse()), r[s] = _e.toString("hex");
        }
      } catch (err) {
        err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      return r;
    }
  }, {
    key: "getAntiFromObject",
    value: function getAntiFromObject(e) {
      return {
        atqa: t.b.fromHexString(e.atqa).reverse(),
        ats: t.b.fromHexString(e.ats),
        sak: t.b.fromHexString(e.sak),
        uid: t.b.fromHexString(e.uid)
      };
    }
  }, {
    key: "getSectorFromBuffer",
    value: function getSectorFromBuffer(e) {
      return t._.times(4, function(t) {
        return e.subarray(16 * t, 16 * t + 16).toString("hex");
      }).join("\n");
    }
  }, {
    key: "getSectorFromString",
    value: function getSectorFromString(e) {
      return t.b.fromHexString(e);
    }
  }, {
    key: "getIdHexFromBuffer",
    value: function getIdHexFromBuffer(t) {
      var _t$id;
      var e = ((_t$id = t.id) !== null && _t$id !== void 0 ? _t$id : t).toString("hex");
      return e.length > 10 ? e.slice(-10) : e;
    }
  }, {
    key: "cmdHidProxGetEmu",
    value: function() {
      var _cmdHidProxGetEmu = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee() {
        return _regeneratorRuntime2().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              _context.prev = 0;
              _context.next = 3;
              return this.ultra.cmdHidProxGetEmu();
            case 3:
              return _context.abrupt("return", _context.sent);
            case 6:
              _context.prev = 6;
              _context.t0 = _context["catch"](0);
              throw _context.t0.message.includes("invalid cmd") ? new Error("请更新固件后重试") : _context.t0;
            case 9:
            case "end":
              return _context.stop();
          }
        }, _callee, this, [
          [0, 6]
        ]);
      }));

      function cmdHidProxGetEmu() {
        return _cmdHidProxGetEmu.apply(this, arguments);
      }
      return cmdHidProxGetEmu;
    }()
  }, {
    key: "getDeviceInfo",
    value: function() {
      var _getDeviceInfo = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee2() {
        var t,
          e,
          r,
          s,
          i,
          n,
          o,
          l,
          c,
          u,
          m,
          d,
          h,
          _args2 = arguments;
        return _regeneratorRuntime2().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              t = _args2.length > 0 && _args2[0] !== undefined ? _args2[0] : null;
              e = function e(_e2, a) {
                t && "function" == typeof t && t(_defineProperty2({}, _e2, a));
              };
              _context2.next = 4;
              return this.ultra.cmdBleGetAddress();
            case 4:
              r = _context2.sent;
              e("bleAddress", r);
              _context2.next = 8;
              return this.ultra.cmdGetBatteryInfo();
            case 8:
              s = _context2.sent;
              _context2.t0 = 0 === (null == s ? void 0 : s.level);
              if (!_context2.t0) {
                _context2.next = 14;
                break;
              }
              _context2.next = 13;
              return this.ultra.cmdGetBatteryInfo();
            case 13:
              s = _context2.sent;
            case 14:
              e("battery", s);
              _context2.next = 17;
              return this.ultra.cmdGetDeviceChipId();
            case 17:
              i = _context2.sent;
              e("chipId", i);
              _context2.next = 21;
              return this.ultra.cmdGetGitVersion();
            case 21:
              n = _context2.sent;
              e("gitVersion", n);
              _context2.next = 25;
              return this.ultra.cmdSlotGetIsEnable();
            case 25:
              o = _context2.sent;
              e("enabledSlots", o);
              _context2.next = 29;
              return this.cmdSlotGetFreqNames();
            case 29:
              l = _context2.sent;
              e("freqNames", l);
              _context2.next = 33;
              return this.ultra.cmdGetAnimationMode();
            case 33:
              c = _context2.sent;
              e("animationMode", c);
              _context2.next = 37;
              return this.ultra.cmdGetButtonPressAction(a.ButtonType.BUTTON_A);
            case 37:
              u = _context2.sent;
              e("pressA", u);
              _context2.next = 41;
              return this.ultra.cmdGetButtonPressAction(a.ButtonType.BUTTON_B);
            case 41:
              m = _context2.sent;
              e("pressB", m);
              _context2.next = 45;
              return this.ultra.cmdGetButtonLongPressAction(a.ButtonType.BUTTON_A);
            case 45:
              d = _context2.sent;
              e("longPressA", d);
              _context2.next = 49;
              return this.ultra.cmdGetButtonLongPressAction(a.ButtonType.BUTTON_B);
            case 49:
              h = _context2.sent;
              e("longPressB", h);
              _context2.t1 = 0 === (null == s ? void 0 : s.level);
              if (!_context2.t1) {
                _context2.next = 56;
                break;
              }
              _context2.next = 55;
              return this.ultra.cmdGetBatteryInfo();
            case 55:
              s = _context2.sent;
            case 56:
              e("battery", s);
              return _context2.abrupt("return", {
                bleAddress: r,
                chipId: i,
                gitVersion: n,
                battery: s,
                enabledSlots: o,
                freqNames: l,
                animationMode: c,
                pressA: u,
                pressB: m,
                longPressA: d,
                longPressB: h
              });
            case 58:
            case "end":
              return _context2.stop();
          }
        }, _callee2, this);
      }));

      function getDeviceInfo() {
        return _getDeviceInfo.apply(this, arguments);
      }
      return getDeviceInfo;
    }()
  }, {
    key: "restoreDevice",
    value: function() {
      var _restoreDevice = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee3(e) {
        var r, _iterator2, _step2, _step2$value, s, i, _e3, _t2, _e4, _r;
        return _regeneratorRuntime2().wrap(function _callee3$(_context3) {
          while (1) switch (_context3.prev = _context3.next) {
            case 0:
              r = e.slots;
              _iterator2 = _createForOfIteratorHelper2(r.entries());
              _context3.prev = 2;
              _iterator2.s();
            case 4:
              if ((_step2 = _iterator2.n()).done) {
                _context3.next = 48;
                break;
              }
              _step2$value = _slicedToArray2(_step2.value, 2), s = _step2$value[0], i = _step2$value[1];
              _e3 = i.hfTagData;
              if (!(i.hfTagType === a.TagType.MIFARE_1024)) {
                _context3.next = 24;
                break;
              }
              _context3.next = 10;
              return this.ultra.slotChangeTagTypeAndActive(s, a.TagType.MIFARE_1024, null);
            case 10:
              _context3.next = 12;
              return this.ultra.cmdHf14aSetAntiCollData(this.getAntiFromObject(_e3.antiObject));
            case 12:
              _t2 = _e3.blocks;
              _e4 = 0;
            case 14:
              if (!(_e4 < _t2.length)) {
                _context3.next = 20;
                break;
              }
              _context3.next = 17;
              return this.ultra.cmdMf1EmuWriteBlock(_e4 << 2, this.getSectorFromString(_t2[_e4]));
            case 17:
              _e4++;
              _context3.next = 14;
              break;
            case 20:
              _context3.t0 = _e3.name;
              if (!_context3.t0) {
                _context3.next = 24;
                break;
              }
              _context3.next = 24;
              return this.ultra.cmdSlotSetFreqName(s, a.FreqType.HF, _e3.name);
            case 24:
              _r = i.lfTagData;
              if (!(i.lfTagType === a.TagType.EM410X)) {
                _context3.next = 36;
                break;
              }
              _context3.next = 28;
              return this.ultra.slotChangeTagTypeAndActive(s, null, a.TagType.EM410X);
            case 28:
              _context3.next = 30;
              return this.ultra.cmdEm410xSetEmuId(t.b.from(_r.id, "hex"));
            case 30:
              _context3.t1 = _r.name;
              if (!_context3.t1) {
                _context3.next = 34;
                break;
              }
              _context3.next = 34;
              return this.ultra.cmdSlotSetFreqName(s, a.FreqType.LF, _r.name);
            case 34:
              _context3.next = 46;
              break;
            case 36:
              _context3.t2 = i.lfTagType === a.TagType.HIDProx;
              if (!_context3.t2) {
                _context3.next = 46;
                break;
              }
              _context3.next = 40;
              return this.ultra.slotChangeTagTypeAndActive(s, null, a.TagType.HIDProx);
            case 40:
              _context3.next = 42;
              return this.ultra.cmdHidProxSetEmu(_r.hid);
            case 42:
              _context3.t3 = _r.name;
              if (!_context3.t3) {
                _context3.next = 46;
                break;
              }
              _context3.next = 46;
              return this.ultra.cmdSlotSetFreqName(s, a.FreqType.LF, _r.name);
            case 46:
              _context3.next = 4;
              break;
            case 48:
              _context3.next = 53;
              break;
            case 50:
              _context3.prev = 50;
              _context3.t4 = _context3["catch"](2);
              _iterator2.e(_context3.t4);
            case 53:
              _context3.prev = 53;
              _iterator2.f();
              return _context3.finish(53);
            case 56:
            case "end":
              return _context3.stop();
          }
        }, _callee3, this, [
          [2, 50, 53, 56]
        ]);
      }));

      function restoreDevice(_x) {
        return _restoreDevice.apply(this, arguments);
      }
      return restoreDevice;
    }()
  }, {
    key: "cmdSlotGetFreqNames",
    value: function() {
      var _cmdSlotGetFreqNames = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee4() {
        var t, _r2, _e5;
        return _regeneratorRuntime2().wrap(function _callee4$(_context4) {
          while (1) switch (_context4.prev = _context4.next) {
            case 0:
              t = [];
              _context4.prev = 1;
              _context4.next = 4;
              return this.ultra.cmdSlotGetFreqNames();
            case 4:
              t = _context4.sent;
              _context4.next = 24;
              break;
            case 7:
              _context4.prev = 7;
              _context4.t0 = _context4["catch"](1);
              if (_context4.t0.message.includes("invalid cmd")) {
                _context4.next = 11;
                break;
              }
              throw _context4.t0;
            case 11:
              _r2 = 0;
            case 12:
              if (!(_r2 < 8)) {
                _context4.next = 24;
                break;
              }
              _e5 = {};
              _context4.next = 16;
              return this.ultra.cmdSlotGetFreqName(_r2, a.FreqType.HF);
            case 16:
              _e5[a.FreqType.HF] = _context4.sent;
              _context4.next = 19;
              return this.ultra.cmdSlotGetFreqName(_r2, a.FreqType.LF);
            case 19:
              _e5[a.FreqType.LF] = _context4.sent;
              t[_r2] = _e5;
            case 21:
              _r2++;
              _context4.next = 12;
              break;
            case 24:
              return _context4.abrupt("return", t);
            case 25:
            case "end":
              return _context4.stop();
          }
        }, _callee4, this, [
          [1, 7]
        ]);
      }));

      function cmdSlotGetFreqNames() {
        return _cmdSlotGetFreqNames.apply(this, arguments);
      }
      return cmdSlotGetFreqNames;
    }()
  }, {
    key: "backupDevice",
    value: function() {
      var _backupDevice = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee5(e) {
        var r, s, i, _iterator3, _step3, _step3$value, _t3, o, _e6, _r3, _t4, _e7, _e8, n;
        return _regeneratorRuntime2().wrap(function _callee5$(_context5) {
          while (1) switch (_context5.prev = _context5.next) {
            case 0:
              _context5.next = 2;
              return this.ultra.cmdSlotGetInfo();
            case 2:
              r = _context5.sent;
              _context5.next = 5;
              return this.ultra.cmdSlotGetIsEnable();
            case 5:
              s = _context5.sent;
              _context5.next = 8;
              return this.cmdSlotGetFreqNames();
            case 8:
              i = _context5.sent;
              _iterator3 = _createForOfIteratorHelper2(r.entries());
              _context5.prev = 10;
              _iterator3.s();
            case 12:
              if ((_step3 = _iterator3.n()).done) {
                _context5.next = 46;
                break;
              }
              _step3$value = _slicedToArray2(_step3.value, 2), _t3 = _step3$value[0], o = _step3$value[1];
              _context5.next = 16;
              return this.ultra.cmdSlotSetActive(_t3);
            case 16:
              if (!(o.hfTagType === a.TagType.MIFARE_1024)) {
                _context5.next = 32;
                break;
              }
              _context5.next = 19;
              return this.ultra.cmdHf14aGetAntiCollData();
            case 19:
              _e6 = _context5.sent;
              _r3 = [];
              _t4 = 0;
            case 22:
              if (!(_t4 < 16)) {
                _context5.next = 31;
                break;
              }
              _context5.t0 = this;
              _context5.next = 26;
              return this.ultra.cmdMf1EmuReadBlock(_t4 << 2, 4);
            case 26:
              _context5.t1 = _context5.sent;
              _r3[_t4] = _context5.t0.getSectorFromBuffer.call(_context5.t0, _context5.t1);
            case 28:
              _t4++;
              _context5.next = 22;
              break;
            case 31:
              o.hfTagData = {
                antiObject: this.getAntiFromBuffer(_e6),
                blocks: _r3,
                enable: s[_t3].hf,
                name: i[_t3][a.FreqType.HF]
              };
            case 32:
              if (!(o.lfTagType === a.TagType.EM410X)) {
                _context5.next = 39;
                break;
              }
              _context5.next = 35;
              return this.ultra.cmdEm410xGetEmuId();
            case 35:
              _e7 = _context5.sent;
              o.lfTagData = {
                id: this.getIdHexFromBuffer(_e7),
                enable: s[_t3].lf,
                name: i[_t3][a.FreqType.LF]
              };
              _context5.next = 44;
              break;
            case 39:
              if (!(o.lfTagType === a.TagType.HIDProx)) {
                _context5.next = 44;
                break;
              }
              _context5.next = 42;
              return this.cmdHidProxGetEmu();
            case 42:
              _e8 = _context5.sent;
              o.lfTagData = {
                hid: _e8,
                enable: s[_t3].lf,
                name: i[_t3][a.FreqType.LF]
              };
            case 44:
              _context5.next = 12;
              break;
            case 46:
              _context5.next = 51;
              break;
            case 48:
              _context5.prev = 48;
              _context5.t2 = _context5["catch"](10);
              _iterator3.e(_context5.t2);
            case 51:
              _context5.prev = 51;
              _iterator3.f();
              return _context5.finish(51);
            case 54:
              n = t.index.getStorageSync("devices") || [];
              return _context5.abrupt("return", (n.push({
                name: e,
                slots: r
              }), t.index.setStorage({
                key: "devices",
                data: n
              }), n));
            case 56:
            case "end":
              return _context5.stop();
          }
        }, _callee5, this, [
          [10, 48, 51, 54]
        ]);
      }));

      function backupDevice(_x2) {
        return _backupDevice.apply(this, arguments);
      }
      return backupDevice;
    }()
  }, {
    key: "getSlotsStatus",
    value: function() {
      var _getSlotsStatus = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee6() {
        return _regeneratorRuntime2().wrap(function _callee6$(_context6) {
          while (1) switch (_context6.prev = _context6.next) {
            case 0:
              this.ensureConnected();
              _context6.prev = 1;
              _context6.next = 4;
              return this.ultra.cmdSlotGetIsEnable();
            case 4:
              return _context6.abrupt("return", _context6.sent);
            case 7:
              _context6.prev = 7;
              _context6.t0 = _context6["catch"](1);
              throw console.error("[UltraUtils] 获取卡槽状态失败:", _context6.t0), _context6.t0;
            case 10:
            case "end":
              return _context6.stop();
          }
        }, _callee6, this, [
          [1, 7]
        ]);
      }));

      function getSlotsStatus() {
        return _getSlotsStatus.apply(this, arguments);
      }
      return getSlotsStatus;
    }()
  }, {
    key: "getSlotDetail",
    value: function() {
      var _getSlotDetail = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee7(t) {
        var _e9, _r4, s;
        return _regeneratorRuntime2().wrap(function _callee7$(_context7) {
          while (1) switch (_context7.prev = _context7.next) {
            case 0:
              if (!(this.ensureConnected(), t < 0 || t > 7)) {
                _context7.next = 2;
                break;
              }
              throw new Error("卡槽索引无效 (0-7)");
            case 2:
              _context7.prev = 2;
              _context7.next = 5;
              return this.ultra.cmdSlotGetFreqName(t, a.FreqType.HF);
            case 5:
              _e9 = _context7.sent;
              _context7.next = 8;
              return this.ultra.cmdSlotGetFreqName(t, a.FreqType.LF);
            case 8:
              _r4 = _context7.sent;
              _context7.next = 11;
              return this.ultra.cmdSlotGetIsEnable();
            case 11:
              s = _context7.sent;
              return _context7.abrupt("return", {
                index: t,
                names: {
                  hf: _e9 || "\u5361\u69FD ".concat(t + 1, " (HF)"),
                  lf: _r4 || "\u5361\u69FD ".concat(t + 1, " (LF)")
                },
                enabled: s[t]
              });
            case 15:
              _context7.prev = 15;
              _context7.t0 = _context7["catch"](2);
              throw console.error("[UltraUtils] \u83B7\u53D6\u5361\u69FD ".concat(t, " \u4FE1\u606F\u5931\u8D25:"), _context7.t0), _context7.t0;
            case 18:
            case "end":
              return _context7.stop();
          }
        }, _callee7, this, [
          [2, 15]
        ]);
      }));

      function getSlotDetail(_x3) {
        return _getSlotDetail.apply(this, arguments);
      }
      return getSlotDetail;
    }()
  }, {
    key: "readSlotM1Data",
    value: function() {
      var _readSlotM1Data = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee8(t) {
        return _regeneratorRuntime2().wrap(function _callee8$(_context8) {
          while (1) switch (_context8.prev = _context8.next) {
            case 0:
              this.ensureConnected();
              _context8.prev = 1;
              _context8.next = 4;
              return this.ultra.cmdSlotSetActive(t);
            case 4:
              _context8.next = 6;
              return this.ultra.cmdMf1EmuReadBlock(0);
            case 6:
              return _context8.abrupt("return", _context8.sent.toString("hex"));
            case 9:
              _context8.prev = 9;
              _context8.t0 = _context8["catch"](1);
              throw console.error("[UltraUtils] \u8BFB\u53D6\u5361\u69FD ".concat(t, " \u6570\u636E\u5931\u8D25:"), _context8.t0), _context8.t0;
            case 12:
            case "end":
              return _context8.stop();
          }
        }, _callee8, this, [
          [1, 9]
        ]);
      }));

      function readSlotM1Data(_x4) {
        return _readSlotM1Data.apply(this, arguments);
      }
      return readSlotM1Data;
    }()
  }]);
  return _class;
}())();
exports.ultraUtils = r;