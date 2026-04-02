require("../../@babel/runtime/helpers/Arrayincludes");
var _slicedToArray2 = require("../../@babel/runtime/helpers/slicedToArray");
var _createForOfIteratorHelper2 = require("../../@babel/runtime/helpers/createForOfIteratorHelper");
var _toConsumableArray2 = require("../../@babel/runtime/helpers/toConsumableArray");
var _regeneratorRuntime2 = require("../../@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("../../@babel/runtime/helpers/asyncToGenerator");
var _objectSpread2 = require("../../@babel/runtime/helpers/objectSpread2");
var e = require("../../common/vendor.js");
require("../../common/chameleon-ultra.js/ChameleonUltra.js");
var t = require("../../common/chameleon-ultra.js/enums.js"),
  s = require("../../common/utils.js"),
  a = require("../../common/chameleon-ultra.js/Crypto1.js"),
  i = require("../../uni_modules/wot-design-uni/components/wd-message-box/index.js");
require("../../uni_modules/wot-design-uni/components/wd-cell-group/types.js"), require("../../uni_modules/wot-design-uni/locale/index.js"), require("../../uni_modules/wot-design-uni/dayjs/index.js");
var o = require("../../common/card-utils.js"),
  r = require("../../common/ultra-utils.js");
e.tr.databaseForJQL();
var n = e.tr.importObject("Crypto1", {
    customUI: !0
  }),
  _a$Crypto = a.Crypto1,
  c = _a$Crypto.lfsrRecovery32,
  h = _a$Crypto.toUint32,
  d = _a$Crypto.nestedIsValidNonce,
  l = _a$Crypto.evenParity8,
  f = _a$Crypto.oddParity8,
  y = _a$Crypto.castToUint32;
var k = e._.times(65536, function() {
    return 0;
  }),
  u = e._.times(65536, function() {
    return 0;
  });

function p(e) {
  return u[(k[e] - 1) % 65535];
}
var w = {
  setup: function setup() {
    return {
      message: i.useMessage()
    };
  },
  data: function data() {
    return {
      searchingCount: 0,
      isPageActive: !1,
      body: s.getEmptyCardBody(),
      card: s.getEmptyCard(),
      showCardInfo: {},
      sectors_key: s.getSectorsKey(),
      cardSectorsKey: [],
      id_hex: "",
      id_keys: "19920427\n1dd00a11\n20206666\n51243648",
      cardName: "",
      hid: {},
      R_STATUS: s.R_STATUS,
      RD_STATUS: s.RD_STATUS,
      HidProxFormatName: t.HidProxFormatName,
      readedStatus: s.RD_STATUS.READING,
      readedTitle: "读卡成功",
      keys: s.WELL_KNOWN_KEYS,
      slotRange: s.SLOT_ARRAY,
      info: "",
      detect_logs: [],
      currentSlot: 0,
      sniffSlot: 0,
      crack_with2cards: !1,
      writeCULoading: !1,
      writeCardLoading: !1,
      formatLoading: !1,
      e_sector: null,
      showAction: !1,
      enable2CardCrack: !1,
      stopFlag: !1,
      doneCrackLoading: !1,
      showStopCrack: !1,
      showInterrupt: !1,
      showMoreCrackBtn: !1,
      showMoreCrackPopup: !1,
      showSavePopup: !1
    };
  },
  onLoad: function onLoad(t) {
    this.isPageActive = !0;
    var a = t.slot,
      i = t.card;
    if (a) {
      var _e = t.type;
      this.readSlot(a, _e);
    } else {
      if (i) {
        var _t = e.index.getStorageSync("cards")[i];
        return _t.sak ? (this.card = {
          uid: _t.uid,
          sak: _t.sak,
          atqa: _t.atqa,
          ats: _t.ats
        }, this.showCardInfo = _objectSpread2({}, this.card), this.body = _t.body, this.sectors_key = null == _t ? void 0 : _t.sectors_key, this.status = s.R_STATUS.READED_IC, this.readedStatus = s.RD_STATUS.SUCCESS) : (this.id_hex = _t.uid, this.status = s.R_STATUS.READED_ID), this.readedTitle = "加载卡包成功", void(this.showAction = !0);
      }
      this.startRead();
    }
  },
  onShow: function onShow() {},
  onUnload: function onUnload() {
    this.isPageActive = !1;
  },
  computed: {
    cardType: function cardType() {
      return this.status === s.R_STATUS.READED_IC ? s.getCardTypeFromSAK(this.showCardInfo.sak) : "EM410x";
    },
    showFormat: function showFormat() {
      return !(!this.sectors_key.every(function(e) {
        return e.haskeyA || e.haskeyB;
      }) || this.readedStatus !== s.RD_STATUS.SUCCESS);
    },
    status: function status() {
      return this.showCardInfo.sak ? s.R_STATUS.READED_IC : this.hid.cn ? s.R_STATUS.READED_HID : this.id_hex ? s.R_STATUS.READED_ID : this.searchingCount >= 10 ? s.R_STATUS.NOTFOUND : s.R_STATUS.SEARCHING;
    },
    id_dec: {
      get: function get() {
        var t = parseInt(this.id_hex, 16);
        return e._.isNaN(t) ? "" : t;
      },
      set: function set(t) {
        var s = parseInt(t, 10);
        e._.isNaN(s) ? this.id_dec = "".padStart(10, this.id_hex) : this.id_dec = s.toString(16).padStart(10, this.id_hex);
      }
    }
  },
  methods: {
    checkPageActive: function checkPageActive() {
      if (!this.isPageActive) throw new Error("Page Unload");
    },
    readSlot: function readSlot(a, i) {
      var _this = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee() {
        var o, _t2, _e2, _e3;
        return _regeneratorRuntime2().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              o = getApp().globalData.ultra;
              _context.prev = 1;
              _context.next = 4;
              return o.cmdSlotSetActive(Number(a));
            case 4:
              if (!(i == t.FreqType.HF)) {
                _context.next = 26;
                break;
              }
              _this.status = s.R_STATUS.READED_IC;
              _context.next = 8;
              return o.cmdHf14aGetAntiCollData();
            case 8:
              _t2 = _context.sent;
              if (!e._.isNil(_t2)) {
                _context.next = 11;
                break;
              }
              throw new Error("卡槽 " + (Number(a) + 1) + " 内没有数据!");
            case 11:
              _this.setHf14aInfo(_t2), _this.updateCardShowInfo();
              _e2 = 0;
            case 13:
              if (!(_e2 < 16)) {
                _context.next = 23;
                break;
              }
              _context.t0 = _this;
              _context.t1 = _e2;
              _context.next = 18;
              return o.cmdMf1EmuReadBlock(_e2 << 2, 4);
            case 18:
              _context.t2 = _context.sent;
              _context.t0.mfCardSetSector.call(_context.t0, _context.t1, _context.t2);
            case 20:
              _e2++;
              _context.next = 13;
              break;
            case 23:
              _this.checkSectorsKey(), _this.readedStatus = s.RD_STATUS.SUCCESS;
              _context.next = 37;
              break;
            case 26:
              _this.status = s.R_STATUS.READED_ID;
              _context.prev = 27;
              _context.next = 30;
              return o.cmdEm410xGetEmuId();
            case 30:
              _e3 = _context.sent;
              _this.id_hex = _e3.toString("hex");
              _context.next = 37;
              break;
            case 34:
              _context.prev = 34;
              _context.t3 = _context["catch"](27);
              throw new Error("卡槽 " + (Number(a) + 1) + " 内没有数据!");
            case 37:
              _this.readedTitle = "读卡槽成功", _this.showAction = !0;
              _context.next = 43;
              break;
            case 40:
              _context.prev = 40;
              _context.t4 = _context["catch"](1);
              _this.readedStatus = s.RD_STATUS.FAILED, _this.info = "读卡槽失败: " + _context.t4.message, i == t.FreqType.HF ? _this.showCardInfo = e._.cloneDeep(_this.card) : _this.id_hex = "0000000000";
            case 43:
            case "end":
              return _context.stop();
          }
        }, _callee, null, [
          [1, 40],
          [27, 34]
        ]);
      }))();
    },
    startRead: function startRead() {
      var _this2 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee2() {
        var t, _s, _e4;
        return _regeneratorRuntime2().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              t = getApp().globalData.ultra;
            case 1:
              _context2.prev = 1;
              _this2.checkPageActive();
              _context2.t0 = _this2;
              _context2.t1 = e._;
              _context2.next = 7;
              return t.cmdHf14aScan();
            case 7:
              _context2.t2 = _context2.sent;
              _context2.t3 = _context2.t1.first.call(_context2.t1, _context2.t2);
              _s = _context2.t0.setHf14aInfo.call(_context2.t0, _context2.t3);
              _this2.showCardInfo = _objectSpread2(_objectSpread2({}, _this2.showCardInfo), _s), _this2.hfRead();
              return _context2.abrupt("break", 47);
            case 14:
              _context2.prev = 14;
              _context2.t4 = _context2["catch"](1);
              console.log("高频扫描失败:", _context2.t4);
            case 17:
              _context2.prev = 17;
              _this2.checkPageActive();
              _context2.next = 21;
              return t.cmdHidProxScan();
            case 21:
              _this2.hid = _context2.sent;
              _this2.showAction = !0;
              return _context2.abrupt("break", 47);
            case 26:
              _context2.prev = 26;
              _context2.t5 = _context2["catch"](17);
              console.log("HID扫描失败:", _context2.t5);
            case 29:
              _context2.prev = 29;
              _this2.checkPageActive();
              _context2.next = 33;
              return t.cmdEm410xScan();
            case 33:
              _e4 = _context2.sent;
              _this2.id_hex = r.ultraUtils.getIdHexFromBuffer(_e4), _this2.showAction = !0;
              return _context2.abrupt("break", 47);
            case 38:
              _context2.prev = 38;
              _context2.t6 = _context2["catch"](29);
              console.log("LF扫描失败:", _context2.t6);
            case 41:
              if (!(_this2.searchingCount++ >= s.maxSearchingCount)) {
                _context2.next = 43;
                break;
              }
              return _context2.abrupt("break", 47);
            case 43:
              _context2.next = 45;
              return s.sleep(100);
            case 45:
              _context2.next = 1;
              break;
            case 47:
            case "end":
              return _context2.stop();
          }
        }, _callee2, null, [
          [1, 14],
          [17, 26],
          [29, 38]
        ]);
      }))();
    },
    hfRead: function hfRead() {
      var _this3 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee4() {
        var t, a, i, _t3, _s2, _e5;
        return _regeneratorRuntime2().wrap(function _callee4$(_context4) {
          while (1) switch (_context4.prev = _context4.next) {
            case 0:
              t = _this3.card, a = getApp().globalData.ultra, i = _this3.sectors_key;
              _this3.info = "开始读卡...";
              _context4.prev = 2;
              _context4.prev = 3;
              _context4.next = 6;
              return a._mf1Gen1aAuth( /*#__PURE__*/ _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee3() {
                return _regeneratorRuntime2().wrap(function _callee3$(_context3) {
                  while (1) switch (_context3.prev = _context3.next) {
                    case 0:
                      _this3.info = "检测到UID卡，进入UID卡读取流程";
                      _context3.next = 3;
                      return _this3.readGen1a();
                    case 3:
                      _this3.readedStatus = s.RD_STATUS.SUCCESS;
                      _this3.showAction = !0;
                    case 5:
                    case "end":
                      return _context3.stop();
                  }
                }, _callee3);
              })));
            case 6:
              _context4.next = 29;
              break;
            case 8:
              _context4.prev = 8;
              _context4.t0 = _context4["catch"](3);
              if (_context4.t0.message.includes("Gen1a auth failed")) {
                _context4.next = 12;
                break;
              }
              throw _context4.t0;
            case 12:
              _t3 = e.index.getStorageSync("sniff");
              _context4.t1 = (null == _t3 ? void 0 : _t3.uid) == _this3.card.uid;
              if (!_context4.t1) {
                _context4.next = 17;
                break;
              }
              _context4.next = 17;
              return _this3.sniffCal(_t3.slot);
            case 17:
              _this3.info = "正在验证密钥";
              _context4.next = 20;
              return _this3.loadKeys();
            case 20:
              _s2 = _this3.getKeysBuffer();
              _context4.next = 23;
              return _this3.checkCrackedKey(_s2);
            case 23:
              _context4.t2 = i.some(function(e) {
                return !e.haskeyA || !e.haskeyB;
              });
              if (!_context4.t2) {
                _context4.next = 27;
                break;
              }
              _context4.next = 27;
              return _this3.Crack();
            case 27:
              _context4.next = 29;
              return _this3.hfReadBlock();
            case 29:
              _context4.next = 38;
              break;
            case 31:
              _context4.prev = 31;
              _context4.t3 = _context4["catch"](2);
              if (!(_context4.t3.message.includes("not found error") && "20" !== _this3.card.sak && "28" !== _this3.card.sak)) {
                _context4.next = 35;
                break;
              }
              return _context4.abrupt("return", (_this3.showInterrupt = !0, _this3.readedStatus = s.RD_STATUS.FAILED, void(_this3.info = "读卡中断，请重试")));
            case 35:
              _this3.showAction = !0, _this3.readedStatus = s.RD_STATUS.FAILED;
              _e5 = i.some(function(e) {
                return e.haskeyA || e.haskeyB;
              });
              "08" === t.sak || _e5 ? (_this3.info = _context4.t3.message, _this3.showMoreCrackPopup = !0, _this3.showMoreCrackBtn = !0) : _this3.info = "不支持的类型，可写入卡槽模拟卡片卡号";
            case 38:
              _context4.prev = 38;
              _this3.saveKeys(), _this3.cardSectorsKey = e._.cloneDeep(i), _this3.fillBlock0();
              return _context4.finish(38);
            case 41:
            case "end":
              return _context4.stop();
          }
        }, _callee4, null, [
          [2, 31, 38, 41],
          [3, 8]
        ]);
      }))();
    },
    hfReadBlock: function hfReadBlock() {
      var _this4 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee5() {
        var a, i, o, _s3, _r, _c, _h, r;
        return _regeneratorRuntime2().wrap(function _callee5$(_context5) {
          while (1) switch (_context5.prev = _context5.next) {
            case 0:
              _this4.showMoreCrackBtn = !1;
              a = getApp().globalData.ultra, i = [], o = _this4.sectors_key;
              _s3 = 0;
            case 3:
              if (!(_s3 < 16)) {
                _context5.next = 53;
                break;
              }
              _this4.checkPageActive(), _this4.info = "正在读取扇区：" + _s3 + "...", o[_s3] = _objectSpread2(_objectSpread2({}, o[_s3]), {}, {
                loadingA: !0,
                loadingB: !0
              });
              _r = e.b.alloc(64, 0);
              _c = 0;
            case 7:
              if (!(_c < 4)) {
                _context5.next = 49;
                break;
              }
              _h = 4 * _s3 + _c;
              _context5.prev = 9;
              if (!o[_s3].haskeyA) {
                _context5.next = 18;
                break;
              }
              _context5.t0 = _r;
              _context5.next = 14;
              return a.cmdMf1ReadBlock({
                block: _h,
                keyType: t.Mf1KeyType.KEY_A,
                key: e.b.from(o[_s3].keyA, "hex")
              });
            case 14:
              _context5.t1 = _context5.sent;
              _context5.t2 = 16 * _c;
              _context5.t0.set.call(_context5.t0, _context5.t1, _context5.t2);
              return _context5.abrupt("continue", 46);
            case 18:
              _context5.next = 26;
              break;
            case 20:
              _context5.prev = 20;
              _context5.t3 = _context5["catch"](9);
              if (!_context5.t3.message.includes("not found error")) {
                _context5.next = 24;
                break;
              }
              throw _context5.t3;
            case 24:
              if (a.isConnected()) {
                _context5.next = 26;
                break;
              }
              throw _context5.t3;
            case 26:
              _context5.prev = 26;
              if (!o[_s3].haskeyB) {
                _context5.next = 36;
                break;
              }
              _context5.t4 = _r;
              _context5.next = 31;
              return a.cmdMf1ReadBlock({
                block: 4 * _s3 + _c,
                keyType: t.Mf1KeyType.KEY_B,
                key: e.b.from(o[_s3].keyB, "hex")
              });
            case 31:
              _context5.t5 = _context5.sent;
              _context5.t6 = 16 * _c;
              _context5.t4.set.call(_context5.t4, _context5.t5, _context5.t6);
              _context5.next = 37;
              break;
            case 36:
              i.push(4 * _s3 + _c);
            case 37:
              _context5.next = 46;
              break;
            case 39:
              _context5.prev = 39;
              _context5.t7 = _context5["catch"](26);
              if (!_context5.t7.message.includes("not found error")) {
                _context5.next = 43;
                break;
              }
              throw _context5.t7;
            case 43:
              if (a.isConnected()) {
                _context5.next = 45;
                break;
              }
              throw _context5.t7;
            case 45:
              i.push(4 * _s3 + _c);
            case 46:
              _c++;
              _context5.next = 7;
              break;
            case 49:
              o[_s3] = _objectSpread2(_objectSpread2({}, o[_s3]), {}, {
                loadingA: !1,
                loadingB: !1
              }), o[_s3].haskeyA && _r.set(e.b.from(o[_s3].keyA, "hex"), 48), o[_s3].haskeyB && _r.set(e.b.from(o[_s3].keyB, "hex"), 58), _this4.mfCardSetSector(_s3, _r);
            case 50:
              _s3++;
              _context5.next = 3;
              break;
            case 53:
              r = o.every(function(e) {
                return e.haskeyA && e.haskeyB;
              });
              if (!(0 === i.length)) {
                _context5.next = 58;
                break;
              }
              _this4.showAction = !0, _this4.readedStatus = s.RD_STATUS.SUCCESS, e.index.removeStorage({
                key: "sniff"
              });
              _context5.next = 61;
              break;
            case 58:
              if (r) {
                _context5.next = 60;
                break;
              }
              throw new Error("块 " + s.handleFailedText(i) + " 读取失败");
            case 60:
              _this4.showAction = !0, _this4.readedStatus = s.RD_STATUS.FAILED, _this4.info = "块 " + s.handleFailedText(i) + " 读取失败, 区块可能损坏", e.index.removeStorage({
                key: "sniff"
              });
            case 61:
            case "end":
              return _context5.stop();
          }
        }, _callee5, null, [
          [9, 20],
          [26, 39]
        ]);
      }))();
    },
    stopCrack: function stopCrack() {
      this.doneCrackLoading = !0, this.stopFlag = !0;
    },
    retryReading: function retryReading() {
      this.clearStatus(), this.startRead();
    },
    clearStatus: function clearStatus() {
      this.showInterrupt = !1, this.sectors_key = s.getSectorsKey(), this.card = s.getEmptyCard(), this.showCardInfo = {}, this.hid = {}, this.id_hex = "", this.searchingCount = 0;
    },
    sniff_action: function sniff_action() {
      this.showMoreCrackPopup = !1, this.$refs.sniffPopup.open();
    },
    confirmSniff: function confirmSniff() {
      var _this5 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee6() {
        var s, a, i, o, r, _t4, _a;
        return _regeneratorRuntime2().wrap(function _callee6$(_context6) {
          while (1) switch (_context6.prev = _context6.next) {
            case 0:
              _this5.$refs.sniffPopup.close(), e.index.showLoading({
                title: "写入中"
              });
              s = getApp().globalData.ultra, a = _this5.card, i = _this5.sniffSlot, o = _this5.body;
              _context6.prev = 2;
              r = o[0].split("\n")[0];
              if (!((parseInt(r.substring(0, 2), 16) ^ parseInt(r.substring(2, 4), 16) ^ parseInt(r.substring(4, 6), 16) ^ parseInt(r.substring(6, 8), 16)) != parseInt(r.substring(8, 10), 16))) {
                _context6.next = 6;
                break;
              }
              throw new Error("数据有误，卡号XOR校验码不正确");
            case 6:
              if (/^([\dA-Fa-f]{8}\s*)+$/.test(a.uid)) {
                _context6.next = 8;
                break;
              }
              throw new Error("卡号有误，IC卡号应为8位16进制数");
            case 8:
              if (/^([\dA-Fa-f]{2}\s*)+$/.test(a.sak)) {
                _context6.next = 10;
                break;
              }
              throw new Error("SAK有误，SAK应为2位16进制数");
            case 10:
              if (/^([\dA-Fa-f]{4}\s*)+$/.test(a.atqa)) {
                _context6.next = 12;
                break;
              }
              throw new Error("ATQA有误，ATQA应为4位16进制数");
            case 12:
              _context6.next = 14;
              return s.cmdSlotSetActive(i);
            case 14:
              _context6.next = 16;
              return s.cmdSlotChangeTagType(i, t.TagType.MIFARE_1024);
            case 16:
              _context6.next = 18;
              return s.cmdSlotResetTagType(i, t.TagType.MIFARE_1024);
            case 18:
              _context6.next = 20;
              return s.cmdSlotSetEnable(i, t.FreqType.HF, !0);
            case 20:
              _context6.next = 22;
              return s.cmdMf1SetAntiCollMode(0);
            case 22:
              _context6.next = 24;
              return s.cmdMf1SetDetectionEnable(1);
            case 24:
              _context6.next = 26;
              return s.cmdMf1SetGen1aMode(0);
            case 26:
              _context6.next = 28;
              return s.cmdMf1SetGen2Mode(0);
            case 28:
              _context6.next = 30;
              return s.cmdMf1SetWriteMode(0);
            case 30:
              _context6.next = 32;
              return s.cmdHf14aSetAntiCollData({
                atqa: e.b.fromHexString(a.atqa).reverse(),
                ats: e.b.fromHexString(a.ats),
                sak: e.b.fromHexString(a.sak),
                uid: e.b.fromHexString(a.uid)
              });
            case 32:
              _t4 = 0;
            case 33:
              if (!(_t4 < 16)) {
                _context6.next = 40;
                break;
              }
              _a = e.b.fromHexString(o[_t4]);
              _context6.next = 37;
              return s.cmdMf1EmuWriteBlock(_t4 << 2, _a);
            case 37:
              _t4++;
              _context6.next = 33;
              break;
            case 40:
              _context6.next = 42;
              return s.cmdSlotSaveSettings();
            case 42:
              e.index.showToast({
                title: "现在可以去刷卡侦测了"
              });
              e.index.setStorage({
                key: "sniff",
                data: {
                  uid: _this5.card.uid,
                  slot: i
                }
              });
              _context6.next = 49;
              break;
            case 46:
              _context6.prev = 46;
              _context6.t0 = _context6["catch"](2);
              e.index.showToast({
                title: "失败:\n" + _context6.t0.message,
                icon: "error"
              });
            case 49:
              _context6.prev = 49;
              e.index.hideLoading();
              _context6.t1 = s.isConnected();
              if (!_context6.t1) {
                _context6.next = 57;
                break;
              }
              _context6.next = 55;
              return s.cmdSlotSetActive(_this5.sniffSlot);
            case 55:
              _context6.next = 57;
              return s.cmdChangeDeviceMode(t.DeviceMode.TAG);
            case 57:
              return _context6.finish(49);
            case 58:
            case "end":
              return _context6.stop();
          }
        }, _callee6, null, [
          [2, 46, 49, 58]
        ]);
      }))();
    },
    sniffCal: function sniffCal(t) {
      var _this6 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee7() {
        var s, a, i, _i, _e6, o, r, n, _iterator, _step, _e7, _t5, _s4, _e8, c;
        return _regeneratorRuntime2().wrap(function _callee7$(_context7) {
          while (1) switch (_context7.prev = _context7.next) {
            case 0:
              s = getApp().globalData.ultra;
              _context7.next = 3;
              return s.cmdMf1GetDetectionCount();
            case 3:
              a = _context7.sent;
              if (!(a < 2)) {
                _context7.next = 6;
                break;
              }
              return _context7.abrupt("return", void e.index.showToast({
                title: "未检测到侦测数据，进入普通读卡模式",
                icon: "none"
              }));
            case 6:
              e.index.showToast({
                title: "开始计算侦测密钥",
                icon: "none"
              });
              i = [];
            case 8:
              if (!(i.length < a)) {
                _context7.next = 16;
                break;
              }
              _this6.info = "读取数据： " + i.length + " / " + a;
              _context7.next = 12;
              return s.cmdMf1GetDetectionLogs(i.length);
            case 12:
              _e6 = _context7.sent;
              (_i = i).push.apply(_i, _toConsumableArray2(_e6));
            case 14:
              _context7.next = 8;
              break;
            case 16:
              i = e._.values(e._.groupBy(i, function(e) {
                return "".concat(e.uid.toString("hex"), "-").concat(e.block, "-").concat(e.isKeyB ? 1 : 0);
              }));
              o = i.length;
              r = 0;
              n = [];
              _iterator = _createForOfIteratorHelper2(i);
              try {
                for (_iterator.s(); !(_step = _iterator.n()).done;) {
                  _e7 = _step.value;
                  _this6.info = "计算密钥：" + r + "/" + o;
                  _t5 = _e7[0], _s4 = _e7[1];
                  try {
                    _e8 = _this6.mfkey32v2(_t5.uid, _t5, _s4);
                    n.push(_e8);
                  } catch (h) {}
                  r++;
                }
              } catch (err) {
                err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
                _iterator.e(err);
              } finally {
                _iterator.f();
              }
              c = _this6.keys.concat(n);
              _this6.keys = e._.uniq(c), _this6.info = "计算完成，开始解卡", _this6.detect_logs = i;
            case 24:
            case "end":
              return _context7.stop();
          }
        }, _callee7);
      }))();
    },
    writeToCU: function writeToCU() {
      var _this7 = this;
      this.writeCardLoading || this.formatLoading ? e.index.showToast({
        title: "写卡中，请稍后操作",
        icon: "none"
      }) : this.message.prompt({
        title: "卡槽命名",
        inputValue: this.cardName
      }).then(function(e) {
        if (console.log(e), "confirm" !== e.action) return;
        _this7.writeCULoading = !0;
        var t = e.value;
        s.isValidString(t) || (t = "未命名"), _this7.status === s.R_STATUS.READED_ID ? _this7.lfSlotWrite(t) : _this7.status === s.R_STATUS.READED_IC ? _this7.hfSlotWrite(t) : _this7.status === s.R_STATUS.READED_HID && _this7.hidSlotWrite(t);
      }).catch(function(e) {
        console.log(e);
      });
    },
    writeCard: function writeCard() {
      var _this8 = this;
      if (this.writeCULoading) e.index.showToast({
        title: "写卡槽中，请稍后操作",
        icon: "none"
      });
      else if (this.formatLoading) e.index.showToast({
        title: "格式化卡片中，请稍后操作",
        icon: "none"
      });
      else if (this.status !== s.R_STATUS.READED_ID) {
        if (this.status !== s.R_STATUS.READED_HID) {
          if (this.showFormat) e.index.showModal({
            title: "准备写卡",
            content: "请将复制卡置于变色龙灯光面",
            showCancel: !1,
            success: function success(e) {
              e.confirm ? _this8.writeICCard() : e.cancel && console.log("用户点击取消");
            }
          });
          else {
            this.sectors_key.some(function(e) {
              return e.haskeyA || e.haskeyB;
            }) ? e.index.showModal({
              title: "准备写卡",
              content: "部分扇区读取失败，是否写入已读取的数据?",
              showCancel: !1,
              success: function success(e) {
                e.confirm ? _this8.writeICCard() : e.cancel && console.log("用户点击取消");
              }
            }) : e.index.showModal({
              title: "准备写卡",
              content: "数据读取失败，仅写入卡号?",
              showCancel: !1,
              success: function success(e) {
                e.confirm ? _this8.writeICCard() : e.cancel && console.log("用户点击取消");
              }
            });
          }
        } else e.index.showModal({
          title: "开始写卡",
          content: "请将复制卡置于变色龙图案面",
          showCancel: !1,
          success: function success(e) {
            e.confirm ? _this8.writeHIDCard() : e.cancel && console.log("用户点击取消");
          }
        });
      } else e.index.showModal({
        title: "开始写卡",
        content: "请将复制卡置于变色龙图案面",
        showCancel: !1,
        success: function success(e) {
          e.confirm ? _this8.writeIDCard() : e.cancel && console.log("用户点击取消");
        }
      });
    },
    saveCard: function saveCard() {
      var _this9 = this;
      var t;
      var a = new Date(),
        i = this.cardName,
        o = this.cardType,
        r = e.nanoid();
      if (this.status === s.R_STATUS.READED_ID) t = {
        _id: r,
        id: this.id_hex + "_" + i,
        uid: this.id_hex,
        name: i,
        type: o,
        created_at: a.getTime()
      };
      else if (this.status === s.R_STATUS.READED_HID) t = {
        _id: r,
        id: this.hid.cn + "_" + i,
        name: i,
        hid: this.hid,
        type: "HID",
        created_at: a.getTime()
      };
      else {
        var _e9 = this.card;
        t = {
          _id: r,
          id: _e9.uid + "_" + i,
          atqa: _e9.atqa,
          ats: _e9.ats,
          body: this.body,
          sectors_key: this.cardSectorsKey,
          sak: _e9.sak,
          uid: _e9.uid,
          name: i,
          type: o,
          created_at: a.getTime()
        };
      }
      var n = e.index.getStorageSync("cards"),
        c = Object.keys(n).length > 0 ? n : {};
      if (c[t.id]) return e.index.showToast({
        title: "已存在相同卡片"
      }), void(this.showSavePopup = !1);
      c[t.id] = t, e.index.setStorage({
        key: "cards",
        data: c,
        success: function success() {
          _this9.cardName = "", e.index.showToast({
            title: "保存成功"
          });
        }
      }), this.showSavePopup = !1;
    },
    openSavePopup: function openSavePopup() {
      this.showSavePopup = !0;
    },
    readGen1a: function readGen1a() {
      var _this10 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee8() {
        var t, s, a, _i2, _o, _t6, _r2, _n;
        return _regeneratorRuntime2().wrap(function _callee8$(_context8) {
          while (1) switch (_context8.prev = _context8.next) {
            case 0:
              t = [], s = _this10.sectors_key, a = getApp().globalData.ultra;
              _i2 = 0;
            case 2:
              if (!(_i2 < 16)) {
                _context8.next = 23;
                break;
              }
              _this10.info = "读卡中：正在读扇区 " + _i2;
              _o = new e.b(64);
              s[_i2] = _objectSpread2(_objectSpread2({}, s[_i2]), {}, {
                loadingA: !0,
                loadingB: !0
              });
              _t6 = 0;
            case 7:
              if (!(_t6 < 4)) {
                _context8.next = 17;
                break;
              }
              _context8.t0 = _o;
              _context8.next = 11;
              return a.cmdHf14aRaw({
                appendCrc: !0,
                checkResponseCrc: !0,
                data: e.b.pack("!BB", 48, 4 * _i2 + _t6),
                keepRfField: !0
              });
            case 11:
              _context8.t1 = _context8.sent;
              _context8.t2 = 16 * _t6;
              _context8.t0.set.call(_context8.t0, _context8.t1, _context8.t2);
            case 14:
              _t6++;
              _context8.next = 7;
              break;
            case 17:
              _this10.mfCardSetSector(_i2, _o);
              _r2 = _o.subarray(48, 54).toString("hex"), _n = _o.subarray(58, 64).toString("hex");
              t.push(_r2, _n), s[_i2] = _objectSpread2(_objectSpread2({}, s[_i2]), {}, {
                loadingA: !1,
                loadingB: !1,
                haskeyA: !0,
                haskeyB: !0,
                keyA: _r2,
                keyB: _n
              });
            case 20:
              _i2++;
              _context8.next = 2;
              break;
            case 23:
              _this10.info = "读卡完成", _this10.keys = e._.uniq(t);
            case 24:
            case "end":
              return _context8.stop();
          }
        }, _callee8);
      }))();
    },
    setHf14aInfo: function setHf14aInfo(t) {
      var s = this.card;
      for (var _i3 = 0, _arr = ["uid", "atqa", "sak", "ats"]; _i3 < _arr.length; _i3++) {
        var _ref2;
        var _a2 = _arr[_i3];
        var _i4 = (_ref2 = null == t ? void 0 : t[_a2]) !== null && _ref2 !== void 0 ? _ref2 : new e.b();
        "atqa" === _a2 && (_i4 = _i4.reverse()), s[_a2] = _i4.toString("hex");
      }
      return {
        uid: s.uid,
        atqa: s.atqa,
        sak: s.sak,
        ats: s.ats
      };
    },
    mfCardSetSector: function mfCardSetSector(t, s) {
      var a = e._.times(4, function(e) {
        return s.subarray(16 * e, 16 * e + 16).toString("hex");
      });
      this.body[t] = a.join("\n");
    },
    loadKeys: function loadKeys() {
      var t = (e.index.getStorageSync("ic_keys") || {})[this.card.uid.toUpperCase()] || [],
        s = e.index.getStorageSync("user_keys") || [];
      this.keys = e._.uniq([].concat(_toConsumableArray2(this.keys), _toConsumableArray2(t), _toConsumableArray2(s)));
    },
    getKeysBuffer: function getKeysBuffer(t) {
      var s = t || this.keys.join("\n"),
        a = e._.chain(e.b.from(s, "hex").chunk(6)).filter(function(t) {
          return e.b.isBuffer(t) && 6 === t.length;
        }).value();
      if (0 === a.length) throw new Error("No keys found");
      return a;
    },
    checkCrackedKey: function checkCrackedKey(s) {
      var _this11 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee9() {
        var a, i, o, r, _e10, n, _c2, _s5, _s6;
        return _regeneratorRuntime2().wrap(function _callee9$(_context9) {
          while (1) switch (_context9.prev = _context9.next) {
            case 0:
              a = getApp().globalData.ultra, i = e.b.alloc(10, 255), o = _this11.sectors_key;
              _this11.card;
              r = _this11.keys;
              for (_e10 = 0; _e10 < 16; _e10++) o[_e10].haskeyA || (i[_e10 >>> 2] ^= 2 << 6 - _e10 % 4 * 2), o[_e10].haskeyB || (i[_e10 >>> 2] ^= 1 << 6 - _e10 % 4 * 2);
              _context9.next = 6;
              return a.mf1CheckKeysOfSectors({
                chunkSize: 20,
                keys: s,
                mask: i
              });
            case 6:
              n = _context9.sent;
              for (_c2 = 0; _c2 < 16; _c2++) {
                if (!e._.isNil(n[2 * _c2])) {
                  _s5 = n[2 * _c2].toString("hex");
                  o[_c2] = _objectSpread2(_objectSpread2({}, o[_c2]), {}, {
                    haskeyA: !0,
                    loadingA: !1,
                    keyA: _s5
                  }), r.includes(_s5) || r.push(_s5), e._.isNil(_this11.e_sector) && (_this11.e_sector = {
                    secNo: _c2,
                    keyType: t.Mf1KeyType.KEY_A,
                    key: _s5
                  });
                }
                if (!e._.isNil(n[2 * _c2 + 1])) {
                  _s6 = n[2 * _c2 + 1].toString("hex");
                  o[_c2] = _objectSpread2(_objectSpread2({}, o[_c2]), {}, {
                    haskeyB: !0,
                    loadingB: !1,
                    keyB: _s6
                  }), r.includes(_s6) || r.push(_s6), e._.isNil(_this11.e_sector) && (_this11.e_sector = {
                    secNo: _c2,
                    keyType: t.Mf1KeyType.KEY_B,
                    key: _s6
                  });
                }
              }
            case 8:
            case "end":
              return _context9.stop();
          }
        }, _callee9);
      }))();
    },
    Crack: function Crack() {
      var _this12 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee12() {
        var s, i, o, r, c, h, d, _i5, _o2, _r3, _u, _h2, _a3, _h3, _a4, _o3, _h4, _h5, _d, _l, _f, _yield$s$mf1CheckKeys, _yield$s$mf1CheckKeys2, _y, _u2, _h6, _h7, _d2, _l2, _f2, _yield$s$mf1CheckKeys3, _yield$s$mf1CheckKeys4, _y2, _u3, l, _e11;
        return _regeneratorRuntime2().wrap(function _callee12$(_context12) {
          while (1) switch (_context12.prev = _context12.next) {
            case 0:
              s = getApp().globalData.ultra;
              _this12.crack_with2cards;
              i = _this12.sectors_key, o = _this12.card, r = _this12.e_sector;
              c = null;
              d = 0;
            case 5:
              _context12.prev = 5;
              _context12.t0 = e._;
              _context12.next = 9;
              return s.hf14aInfo();
            case 9:
              _context12.t1 = _context12.sent;
              h = _context12.t0.first.call(_context12.t0, _context12.t1);
              return _context12.abrupt("break", 20);
            case 14:
              _context12.prev = 14;
              _context12.t2 = _context12["catch"](5);
              if (!(d++, 5 == d)) {
                _context12.next = 18;
                break;
              }
              throw _context12.t2;
            case 18:
              _context12.next = 5;
              break;
            case 20:
              _context12.prev = 20;
              _context12.next = 23;
              return _this12.Crack_3gen();
            case 23:
              return _context12.abrupt("return", void _context12.sent);
            case 26:
              _context12.prev = 26;
              _context12.t3 = _context12["catch"](20);
              if (!_context12.t3.message.includes("not found error")) {
                _context12.next = 30;
                break;
              }
              throw _context12.t3;
            case 30:
              console.log(_context12.t3);
            case 31:
              if (!e._.isNil(r)) {
                _context12.next = 43;
                break;
              }
              _this12.info = "正在破解全加密卡";
              _i5 = 0;
              _o2 = t.Mf1KeyType.KEY_A;
              _context12.next = 37;
              return a.Crypto1.darkside( /*#__PURE__*/ function() {
                var _ref3 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee10(e) {
                  var a;
                  return _regeneratorRuntime2().wrap(function _callee10$(_context10) {
                    while (1) switch (_context10.prev = _context10.next) {
                      case 0:
                        _context10.next = 2;
                        return s.cmdMf1AcquireDarkside(_i5, _o2, 0 === e);
                      case 2:
                        a = _context10.sent;
                        if (!(a.status === t.DarksideStatus.LUCKY_AUTH_OK)) {
                          _context10.next = 5;
                          break;
                        }
                        throw new Error("LUCKY_AUTH_OK");
                      case 5:
                        if (!(a.status !== t.DarksideStatus.OK)) {
                          _context10.next = 7;
                          break;
                        }
                        throw new Error("该卡片为无漏洞全加密卡，请使用侦测功能获取密钥");
                      case 7:
                        return _context10.abrupt("return", a);
                      case 8:
                      case "end":
                        return _context10.stop();
                    }
                  }, _callee10);
                }));
                return function(_x) {
                  return _ref3.apply(this, arguments);
                };
              }(), /*#__PURE__*/ function() {
                var _ref4 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee11(e) {
                  return _regeneratorRuntime2().wrap(function _callee11$(_context11) {
                    while (1) switch (_context11.prev = _context11.next) {
                      case 0:
                        _context11.next = 2;
                        return s.cmdMf1CheckBlockKey({
                          block: _i5,
                          keyType: _o2,
                          key: e
                        });
                      case 2:
                        return _context11.abrupt("return", _context11.sent);
                      case 3:
                      case "end":
                        return _context11.stop();
                    }
                  }, _callee11);
                }));
                return function(_x2) {
                  return _ref4.apply(this, arguments);
                };
              }());
            case 37:
              _r3 = _context12.sent;
              if (!e._.isNil(_r3)) {
                _context12.next = 40;
                break;
              }
              throw new Error("该卡片为无漏洞全加密卡，请使用侦测功能获取密钥");
            case 40:
              _this12.info = "检查破解出的密钥";
              _context12.next = 43;
              return _this12.checkCrackedKey([_r3]);
            case 43:
              if (!("STATIC" == t.Mf1PrngType[h.prngType])) {
                _context12.next = 117;
                break;
              }
              _u = 0;
            case 45:
              if (!(_u < 16)) {
                _context12.next = 117;
                break;
              }
              if (!(_this12.checkPageActive(), !i[_u].haskeyA)) {
                _context12.next = 80;
                break;
              }
              i[_u].loadingA = !0;
              _context12.next = 50;
              return s.cmdMf1AcquireStaticNested({
                block: 4 * r.secNo,
                keyType: r.keyType,
                key: e.b.from(r.key, "hex")
              }, {
                block: 4 * i[_u].sector,
                keyType: t.Mf1KeyType.KEY_A
              });
            case 50:
              _h2 = _context12.sent;
              if (!(_h2.atks[0].nt2.toString("hex") == _h2.atks[1].nt2.toString("hex"))) {
                _context12.next = 61;
                break;
              }
              _this12.enable2CardCrack = !0, _this12.info = "检测到第一代无漏洞卡，正在破解加密扇区：" + _u + " keyA...";
              _context12.next = 55;
              return s.cmdMf1AcquireNested({
                block: 4 * r.secNo,
                keyType: r.keyType,
                key: e.b.from(r.key, "hex")
              }, {
                block: 4 * i[_u].sector,
                keyType: t.Mf1KeyType.KEY_A
              });
            case 55:
              _a3 = _context12.sent;
              _context12.next = 58;
              return _this12.generate_keysBuf(y(o.uid), _a3[0].nt1, _a3[0].nt2, _a3[0].par);
            case 58:
              c = _context12.sent;
              _context12.next = 76;
              break;
            case 61:
              _this12.info = "正在破解第二代无漏洞卡扇区：" + _u + " keyA...", _h2.keyType = t.Mf1KeyType.KEY_A;
              _context12.prev = 62;
              _context12.t4 = e._;
              _context12.next = 66;
              return n.staticnested(_h2);
            case 66:
              _context12.t5 = _context12.sent;
              _context12.t6 = function(t) {
                return e.b.from(t.data);
              };
              c = _context12.t4.map.call(_context12.t4, _context12.t5, _context12.t6);
              _context12.next = 76;
              break;
            case 71:
              _context12.prev = 71;
              _context12.t7 = _context12["catch"](62);
              _context12.next = 75;
              return a.Crypto1.staticnested(_h2);
            case 75:
              c = _context12.sent;
            case 76:
              _context12.t8 = c.length > 0;
              if (!_context12.t8) {
                _context12.next = 80;
                break;
              }
              _context12.next = 80;
              return _this12.bruteCrack(_u, 2, c);
            case 80:
              if (i[_u].haskeyB) {
                _context12.next = 114;
                break;
              }
              i[_u].loadingB = !0;
              _context12.next = 84;
              return s.cmdMf1AcquireStaticNested({
                block: 4 * r.secNo,
                keyType: r.keyType,
                key: e.b.from(r.key, "hex")
              }, {
                block: 4 * i[_u].sector,
                keyType: t.Mf1KeyType.KEY_B
              });
            case 84:
              _h3 = _context12.sent;
              if (!(_h3.atks[0].nt2.toString("hex") == _h3.atks[1].nt2.toString("hex"))) {
                _context12.next = 95;
                break;
              }
              console.log(), _this12.enable2CardCrack = !0, _this12.info = "检测到第一代无漏洞卡，破解扇区扇区：" + _u + " keyB...";
              _context12.next = 89;
              return s.cmdMf1AcquireNested({
                block: 4 * r.secNo,
                keyType: r.keyType,
                key: e.b.from(r.key, "hex")
              }, {
                block: 4 * i[_u].sector,
                keyType: t.Mf1KeyType.KEY_B
              });
            case 89:
              _a4 = _context12.sent;
              _context12.next = 92;
              return _this12.generate_keysBuf(y(o.uid), _a4[0].nt1, _a4[0].nt2, _a4[0].par);
            case 92:
              c = _context12.sent;
              _context12.next = 110;
              break;
            case 95:
              _this12.info = "检测到第二代无漏洞卡，正在破解加密扇区：" + _u + " keyB...", _h3.keyType = t.Mf1KeyType.KEY_B;
              _context12.prev = 96;
              _context12.t9 = e._;
              _context12.next = 100;
              return n.staticnested(_h3);
            case 100:
              _context12.t10 = _context12.sent;
              _context12.t11 = function(t) {
                return e.b.from(t.data);
              };
              c = _context12.t9.map.call(_context12.t9, _context12.t10, _context12.t11);
              _context12.next = 110;
              break;
            case 105:
              _context12.prev = 105;
              _context12.t12 = _context12["catch"](96);
              _context12.next = 109;
              return a.Crypto1.staticnested(_h3);
            case 109:
              c = _context12.sent;
            case 110:
              _context12.t13 = c.length > 0;
              if (!_context12.t13) {
                _context12.next = 114;
                break;
              }
              _context12.next = 114;
              return _this12.bruteCrack(_u, 1, c);
            case 114:
              _u++;
              _context12.next = 45;
              break;
            case 117:
              if (!("WEAK" == t.Mf1PrngType[h.prngType])) {
                _context12.next = 206;
                break;
              }
              _this12.checkPageActive();
              _o3 = 0;
            case 120:
              if (!(_o3 < 16)) {
                _context12.next = 206;
                break;
              }
              _h4 = 0;
            case 122:
              if (!(_h4 < 1)) {
                _context12.next = 162;
                break;
              }
              if (i[_o3].haskeyA) {
                _context12.next = 159;
                break;
              }
              _this12.info = "正在破解加密扇区：" + _o3 + " keyA", i[_o3].loadingA = !0;
              _context12.next = 127;
              return s.cmdMf1TestNtDistance({
                block: 4 * r.secNo,
                keyType: r.keyType,
                key: e.b.from(r.key, "hex")
              });
            case 127:
              _h5 = _context12.sent;
              _context12.next = 130;
              return s.cmdMf1AcquireNested({
                block: 4 * r.secNo,
                keyType: r.keyType,
                key: e.b.from(r.key, "hex")
              }, {
                block: 4 * i[_o3].sector,
                keyType: t.Mf1KeyType.KEY_A
              });
            case 130:
              _d = _context12.sent;
              _l = {
                uid: _h5.uid.toString("hex"),
                dist: _h5.dist.toString("hex"),
                atks: e._.map(_d, function(e) {
                  return {
                    nt1: e.nt1,
                    nt2: e.nt2,
                    par: e.par
                  };
                })
              };
              _context12.prev = 132;
              _context12.t14 = e._;
              _context12.next = 136;
              return n.nested(_l);
            case 136:
              _context12.t15 = _context12.sent;
              _context12.t16 = function(t) {
                return e.b.from(t.data);
              };
              c = _context12.t14.map.call(_context12.t14, _context12.t15, _context12.t16);
              _context12.next = 146;
              break;
            case 141:
              _context12.prev = 141;
              _context12.t17 = _context12["catch"](132);
              _context12.next = 145;
              return a.Crypto1.nested(_l);
            case 145:
              c = _context12.sent;
            case 146:
              _f = e.b.alloc(10, 255);
              _f[_o3 >>> 2] ^= 2 << 6 - _o3 % 4 * 2;
              _context12.next = 150;
              return s.mf1CheckKeysOfSectors({
                chunkSize: 20,
                keys: c,
                mask: _f
              });
            case 150:
              _yield$s$mf1CheckKeys = _context12.sent.slice(2 * _o3, 2 * _o3 + 2);
              _yield$s$mf1CheckKeys2 = _slicedToArray2(_yield$s$mf1CheckKeys, 2);
              _y = _yield$s$mf1CheckKeys2[0];
              _u2 = _yield$s$mf1CheckKeys2[1];
              _context12.t18 = e._.isNil(_y);
              if (_context12.t18) {
                _context12.next = 158;
                break;
              }
              _context12.next = 158;
              return _this12.checkCrackedKey([_y]);
            case 158:
              i[_o3].loadingA = !1;
            case 159:
              _h4++;
              _context12.next = 122;
              break;
            case 162:
              _h6 = 0;
            case 163:
              if (!(_h6 < 1)) {
                _context12.next = 203;
                break;
              }
              if (i[_o3].haskeyB) {
                _context12.next = 200;
                break;
              }
              i[_o3].loadingB = !0, _this12.info = "正在破解加密扇区：" + _o3 + " keyB";
              _context12.next = 168;
              return s.cmdMf1TestNtDistance({
                block: 4 * r.secNo,
                keyType: r.keyType,
                key: e.b.from(r.key, "hex")
              });
            case 168:
              _h7 = _context12.sent;
              _context12.next = 171;
              return s.cmdMf1AcquireNested({
                block: 4 * r.secNo,
                keyType: r.keyType,
                key: e.b.from(r.key, "hex")
              }, {
                block: 4 * i[_o3].sector,
                keyType: t.Mf1KeyType.KEY_B
              });
            case 171:
              _d2 = _context12.sent;
              _l2 = {
                uid: _h7.uid.toString("hex"),
                dist: _h7.dist.toString("hex"),
                atks: e._.map(_d2, function(e) {
                  return {
                    nt1: e.nt1,
                    nt2: e.nt2,
                    par: e.par
                  };
                })
              };
              _context12.prev = 173;
              _context12.t19 = e._;
              _context12.next = 177;
              return n.nested(_l2);
            case 177:
              _context12.t20 = _context12.sent;
              _context12.t21 = function(t) {
                return e.b.from(t.data);
              };
              c = _context12.t19.map.call(_context12.t19, _context12.t20, _context12.t21);
              _context12.next = 187;
              break;
            case 182:
              _context12.prev = 182;
              _context12.t22 = _context12["catch"](173);
              _context12.next = 186;
              return a.Crypto1.nested(_l2);
            case 186:
              c = _context12.sent;
            case 187:
              _f2 = e.b.alloc(10, 255);
              _f2[_o3 >>> 2] ^= 1 << 6 - _o3 % 4 * 2;
              _context12.next = 191;
              return s.mf1CheckKeysOfSectors({
                chunkSize: 20,
                keys: c,
                mask: _f2
              });
            case 191:
              _yield$s$mf1CheckKeys3 = _context12.sent.slice(2 * _o3, 2 * _o3 + 2);
              _yield$s$mf1CheckKeys4 = _slicedToArray2(_yield$s$mf1CheckKeys3, 2);
              _y2 = _yield$s$mf1CheckKeys4[0];
              _u3 = _yield$s$mf1CheckKeys4[1];
              _context12.t23 = e._.isNil(_u3);
              if (_context12.t23) {
                _context12.next = 199;
                break;
              }
              _context12.next = 199;
              return _this12.checkCrackedKey([_u3]);
            case 199:
              i[_o3].loadingB = !1;
            case 200:
              _h6++;
              _context12.next = 163;
              break;
            case 203:
              _o3++;
              _context12.next = 120;
              break;
            case 206:
              if (!("HARD" == t.Mf1PrngType[h.prngType])) {
                _context12.next = 208;
                break;
              }
              throw new Error("该卡片为国产兼容卡，直接破解需耗费大量时间进行暴力计算，请使用电脑版软件破解，或者使用侦测功能获取密钥");
            case 208:
              l = [];
              for (_e11 = 0; _e11 < 16; _e11++) i[_e11].haskeyA && i[_e11].haskeyB || l.push(_e11);
              0 !== l.length ? _this12.info = "扇区" + l.join(",") + "破解失败" : _this12.info = "破解成功，已重新标记密钥信息";
            case 211:
            case "end":
              return _context12.stop();
          }
        }, _callee12, null, [
          [5, 14],
          [20, 26],
          [62, 71],
          [96, 105],
          [132, 141],
          [173, 182]
        ]);
      }))();
    },
    Crack_3gen: function Crack_3gen() {
      var _this13 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee13() {
        var s, i, o, r, _k, _r4, _c3, _h8, n, _r5, _c4, _h9, _t8, _s7, c, h, d, _t9, _t10, _s8, _t11, _t12, _e12, l, _iterator2, _step2, _t13, f, _iterator3, _step3, _t14, p, w, _e13;
        return _regeneratorRuntime2().wrap(function _callee13$(_context13) {
          while (1) switch (_context13.prev = _context13.next) {
            case 0:
              s = getApp().globalData.ultra, i = _this13.sectors_key, o = _this13.card;
              ! function() {
                var e = 1;
                for (var _t7 = 1; _t7 < 65536; ++_t7) k[(255 & e) << 8 | e >> 8] = _t7, u[_t7] = (255 & e) << 8 | e >> 8, e = e >> 1 | (e ^ e >> 2 ^ e >> 3 ^ e >> 5) << 15, e &= 65535;
              }();
              r = 0;
            case 3:
              _context13.prev = 3;
              _context13.next = 6;
              return s.cmdMf1AcquireNested({
                block: 0,
                keyType: t.Mf1KeyType.KEY_A + 4,
                key: e.b.from("a396efa4e24f", "hex")
              }, {
                block: 0,
                keyType: t.Mf1KeyType.KEY_A + 4
              });
            case 6:
              return _context13.abrupt("break", 17);
            case 9:
              _context13.prev = 9;
              _context13.t0 = _context13["catch"](3);
              if (!("HF tag auth failed" === _context13.t0.message)) {
                _context13.next = 13;
                break;
              }
              throw _context13.t0;
            case 13:
              if (!(r++, 10 == r)) {
                _context13.next = 15;
                break;
              }
              throw _context13.t0;
            case 15:
              _context13.next = 3;
              break;
            case 17:
              _this13.enable2CardCrack = !0, _this13.info = "发现第三代无漏洞卡，正在破解";
              _k = 0;
            case 19:
              if (!(_k < 16)) {
                _context13.next = 46;
                break;
              }
              if (!(!i[_k].haskeyA || !i[_k].haskeyB)) {
                _context13.next = 43;
                break;
              }
              _this13.info = "破解密钥：正在读取卡1，扇区 " + _k + " keyA...";
              _context13.next = 24;
              return s.cmdMf1AcquireNested({
                block: 4 * i[0].sector,
                keyType: t.Mf1KeyType.KEY_A + 4,
                key: e.b.from("a396efa4e24f", "hex")
              }, {
                block: 4 * i[_k].sector,
                keyType: t.Mf1KeyType.KEY_A + 4
              });
            case 24:
              _r4 = _context13.sent;
              _context13.next = 27;
              return s.cmdMf1AcquireNested({
                block: 4 * i[0].sector,
                keyType: t.Mf1KeyType.KEY_A + 4,
                key: e.b.from("a396efa4e24f", "hex")
              }, {
                block: 4 * i[_k].sector,
                keyType: t.Mf1KeyType.KEY_A
              });
            case 27:
              _c3 = _context13.sent;
              _h8 = new a.Crypto1();
              _h8.setLfsr(0xa396efa4e24f);
              n = _r4[0].nt2 ^ _h8.lfsrWord(y(o.uid) ^ _r4[0].nt2, 1);
              _c3[0].nt1 = y(n), _c3[0].nt2 = _c3[0].nt2, i[_k].resA = _c3[0];
              _this13.info = "破解密钥：正在读取卡1，扇区 " + _k + " keyB...";
              _context13.next = 35;
              return s.cmdMf1AcquireNested({
                block: 4 * i[0].sector,
                keyType: t.Mf1KeyType.KEY_A + 4,
                key: e.b.from("a396efa4e24f", "hex")
              }, {
                block: 4 * i[_k].sector,
                keyType: t.Mf1KeyType.KEY_B + 4
              });
            case 35:
              _r5 = _context13.sent;
              _context13.next = 38;
              return s.cmdMf1AcquireNested({
                block: 4 * i[0].sector,
                keyType: t.Mf1KeyType.KEY_A + 4,
                key: e.b.from("a396efa4e24f", "hex")
              }, {
                block: 4 * i[_k].sector,
                keyType: t.Mf1KeyType.KEY_B
              });
            case 38:
              _c4 = _context13.sent;
              _h9 = new a.Crypto1();
              _h9.setLfsr(0xa396efa4e24f);
              n = _r5[0].nt2 ^ _h9.lfsrWord(y(o.uid) ^ _r5[0].nt2, 1);
              _c4[0].nt1 = y(n), _c4[0].nt2 = _c4[0].nt2, i[_k].resB = _c4[0];
            case 43:
              _k++;
              _context13.next = 19;
              break;
            case 46:
              _context13.next = 48;
              return _this13.CrackAll_bySeedNt();
            case 48:
              _t8 = 0;
            case 49:
              if (!(_t8 < 15)) {
                _context13.next = 135;
                break;
              }
              if (i[_t8].haskeyA) {
                _context13.next = 90;
                break;
              }
              _this13.checkPageActive(), _this13.sectors_key[_t8].loadingA = !0;
              _s7 = _t8 + 1;
            case 53:
              if (!(_s7 < 16)) {
                _context13.next = 89;
                break;
              }
              if (i[_s7].haskeyA) {
                _context13.next = 69;
                break;
              }
              _this13.info = "破解密钥：正在计算扇区 " + _t8 + "、" + _s7 + " 的共同keyA密钥...";
              _context13.next = 58;
              return _this13.generate_keysStr_3gen(y(o.uid), i[_t8].resA.nt1, i[_t8].resA.nt2, i[_t8].resA.par);
            case 58:
              c = _context13.sent;
              _context13.next = 61;
              return _this13.generate_keysStr_3gen(y(o.uid), i[_s7].resA.nt1, i[_s7].resA.nt2, i[_s7].resA.par);
            case 61:
              h = _context13.sent;
              d = e._.intersection(c, h);
              if (!(!e._.isNil(d) && d.length > 0)) {
                _context13.next = 69;
                break;
              }
              _t9 = e._.chain(e.b.from(d.join("\n"), "hex").chunk(6)).filter(function(t) {
                return e.b.isBuffer(t) && 6 === t.length;
              }).value();
              _context13.next = 67;
              return _this13.checkCrackedKey(_t9);
            case 67:
              _context13.next = 69;
              return _this13.CrackAll_bySeedNt();
            case 69:
              if (i[_s7].haskeyB) {
                _context13.next = 86;
                break;
              }
              if (!(i[_s7].resA.nt1 == i[_s7].resB.nt1)) {
                _context13.next = 72;
                break;
              }
              return _context13.abrupt("continue", 86);
            case 72:
              _this13.info = "破解密钥：正在计算扇区 " + _t8 + "、" + _s7 + " 的共同keyB密钥...";
              _context13.next = 75;
              return _this13.generate_keysStr_3gen(y(o.uid), i[_t8].resA.nt1, i[_t8].resA.nt2, i[_t8].resA.par);
            case 75:
              c = _context13.sent;
              _context13.next = 78;
              return _this13.generate_keysStr_3gen(y(o.uid), i[_s7].resB.nt1, i[_s7].resB.nt2, i[_s7].resB.par);
            case 78:
              h = _context13.sent;
              d = e._.intersection(c, h);
              if (!(!e._.isNil(d) && d.length > 0)) {
                _context13.next = 86;
                break;
              }
              _t10 = e._.chain(e.b.from(d.join("\n"), "hex").chunk(6)).filter(function(t) {
                return e.b.isBuffer(t) && 6 === t.length;
              }).value();
              _context13.next = 84;
              return _this13.checkCrackedKey(_t10);
            case 84:
              _context13.next = 86;
              return _this13.CrackAll_bySeedNt();
            case 86:
              _s7++;
              _context13.next = 53;
              break;
            case 89:
              _this13.sectors_key[_t8].loadingA = !1;
            case 90:
              if (i[_t8].haskeyB) {
                _context13.next = 132;
                break;
              }
              if (!(_this13.checkPageActive(), i[_t8].resA.nt1 == i[_t8].resB.nt1)) {
                _context13.next = 93;
                break;
              }
              return _context13.abrupt("continue", 132);
            case 93:
              _this13.sectors_key[_t8].loadingB = !0;
              _s8 = _t8 + 1;
            case 95:
              if (!(_s8 < 16)) {
                _context13.next = 131;
                break;
              }
              if (i[_s8].haskeyA) {
                _context13.next = 111;
                break;
              }
              _this13.info = "破解密钥：正在计算扇区 " + _t8 + "、" + _s8 + " 的共同keyA密钥...";
              _context13.next = 100;
              return _this13.generate_keysStr_3gen(y(o.uid), i[_t8].resB.nt1, i[_t8].resB.nt2, i[_t8].resB.par);
            case 100:
              c = _context13.sent;
              _context13.next = 103;
              return _this13.generate_keysStr_3gen(y(o.uid), i[_s8].resA.nt1, i[_s8].resA.nt2, i[_s8].resA.par);
            case 103:
              h = _context13.sent;
              d = e._.intersection(c, h);
              if (!(!e._.isNil(d) && d.length > 0)) {
                _context13.next = 111;
                break;
              }
              _t11 = e._.chain(e.b.from(d.join("\n"), "hex").chunk(6)).filter(function(t) {
                return e.b.isBuffer(t) && 6 === t.length;
              }).value();
              _context13.next = 109;
              return _this13.checkCrackedKey(_t11);
            case 109:
              _context13.next = 111;
              return _this13.CrackAll_bySeedNt();
            case 111:
              if (i[_s8].haskeyB) {
                _context13.next = 128;
                break;
              }
              if (!(i[_s8].resA.nt1 == i[_s8].resB.nt1)) {
                _context13.next = 114;
                break;
              }
              return _context13.abrupt("continue", 128);
            case 114:
              _this13.info = "破解密钥：正在计算扇区 " + _t8 + "、" + _s8 + " 的共同keyB密钥...";
              _context13.next = 117;
              return _this13.generate_keysStr_3gen(y(o.uid), i[_t8].resB.nt1, i[_t8].resB.nt2, i[_t8].resB.par);
            case 117:
              c = _context13.sent;
              _context13.next = 120;
              return _this13.generate_keysStr_3gen(y(o.uid), i[_s8].resB.nt1, i[_s8].resB.nt2, i[_s8].resB.par);
            case 120:
              h = _context13.sent;
              d = e._.intersection(c, h);
              if (!(!e._.isNil(d) && d.length > 0)) {
                _context13.next = 128;
                break;
              }
              _t12 = e._.chain(e.b.from(d.join("\n"), "hex").chunk(6)).filter(function(t) {
                return e.b.isBuffer(t) && 6 === t.length;
              }).value();
              _context13.next = 126;
              return _this13.checkCrackedKey(_t12);
            case 126:
              _context13.next = 128;
              return _this13.CrackAll_bySeedNt();
            case 128:
              _s8++;
              _context13.next = 95;
              break;
            case 131:
              _this13.sectors_key[_t8].loadingB = !1;
            case 132:
              _t8++;
              _context13.next = 49;
              break;
            case 135:
              _e12 = 0;
            case 136:
              if (!(_e12 < 16)) {
                _context13.next = 205;
                break;
              }
              if (i[_e12].haskeyA) {
                _context13.next = 202;
                break;
              }
              if (!(i[_e12].loadingA = !0, _this13.info = "正在破解加密扇区：" + _e12 + " keyA...", i[_e12].resA.nt1 == i[_e12].resB.nt1)) {
                _context13.next = 148;
                break;
              }
              _context13.next = 141;
              return _this13.generate_keysBuf(y(o.uid), i[_e12].resA.nt1, i[_e12].resA.nt2, i[_e12].resA.par);
            case 141:
              _context13.t1 = (f = _context13.sent).length;
              _context13.t2 = _context13.t1 > 0;
              if (!_context13.t2) {
                _context13.next = 146;
                break;
              }
              _context13.next = 146;
              return _this13.bruteCrack(_e12, 2, f);
            case 146:
              _context13.next = 199;
              break;
            case 148:
              l = [];
              _context13.next = 151;
              return _this13.generate_keysBuf(y(o.uid), i[_e12].resA.nt1, i[_e12].resA.nt2, i[_e12].resA.par);
            case 151:
              c = _context13.sent;
              _context13.next = 154;
              return _this13.generate_keysBuf(y(o.uid), i[_e12].resB.nt1, i[_e12].resB.nt2, i[_e12].resB.par);
            case 154:
              h = _context13.sent;
              _iterator2 = _createForOfIteratorHelper2(h);
              _context13.prev = 156;
              _iterator2.s();
            case 158:
              if ((_step2 = _iterator2.n()).done) {
                _context13.next = 167;
                break;
              }
              _t13 = _step2.value;
              _context13.t3 = l;
              _context13.next = 163;
              return compute_seednt16_nt32(i[_e12].resB.nt1, _t13.readUIntBE(0, 6));
            case 163:
              _context13.t4 = _context13.sent;
              _context13.t3.push.call(_context13.t3, _context13.t4);
            case 165:
              _context13.next = 158;
              break;
            case 167:
              _context13.next = 172;
              break;
            case 169:
              _context13.prev = 169;
              _context13.t5 = _context13["catch"](156);
              _iterator2.e(_context13.t5);
            case 172:
              _context13.prev = 172;
              _iterator2.f();
              return _context13.finish(172);
            case 175:
              f = [];
              _iterator3 = _createForOfIteratorHelper2(c);
              _context13.prev = 177;
              _iterator3.s();
            case 179:
              if ((_step3 = _iterator3.n()).done) {
                _context13.next = 187;
                break;
              }
              _t14 = _step3.value;
              _context13.next = 183;
              return compute_seednt16_nt32(i[_e12].resA.nt1, _t14.readUIntBE(0, 6));
            case 183:
              p = _context13.sent;
              l.includes(p) && f.push(_t14);
            case 185:
              _context13.next = 179;
              break;
            case 187:
              _context13.next = 192;
              break;
            case 189:
              _context13.prev = 189;
              _context13.t6 = _context13["catch"](177);
              _iterator3.e(_context13.t6);
            case 192:
              _context13.prev = 192;
              _iterator3.f();
              return _context13.finish(192);
            case 195:
              _context13.t7 = f.length > 0;
              if (!_context13.t7) {
                _context13.next = 199;
                break;
              }
              _context13.next = 199;
              return _this13.bruteCrack(_e12, 2, f);
            case 199:
              _context13.next = 201;
              return _this13.CrackAll_bySeedNt();
            case 201:
              i[_e12].loadingA = !1;
            case 202:
              _e12++;
              _context13.next = 136;
              break;
            case 205:
              w = [];
              for (_e13 = 0; _e13 < 16; _e13++) i[_e13].haskeyA && i[_e13].haskeyB || w.push(_e13);
              if (!(0 !== w.length)) {
                _context13.next = 209;
                break;
              }
              throw _this13.info = "扇区" + w.join(",") + "破解失败", new Error("");
            case 209:
              _this13.info = "破解成功，已重新标记密钥信息";
            case 210:
            case "end":
              return _context13.stop();
          }
        }, _callee13, null, [
          [3, 9],
          [156, 169, 172, 175],
          [177, 189, 192, 195]
        ]);
      }))();
    },
    crack_2cards_info: function crack_2cards_info() {
      var _this14 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee14() {
        return _regeneratorRuntime2().wrap(function _callee14$(_context14) {
          while (1) switch (_context14.prev = _context14.next) {
            case 0:
              _this14.showMoreCrackPopup = !1, e.index.showModal({
                title: "提示",
                content: "请按照提示，依次放上同一门禁的两张卡片",
                success: function success(e) {
                  e.confirm ? (console.log("用户点击确定"), _this14.crack_2cards()) : e.cancel && console.log("用户点击取消");
                }
              });
            case 1:
            case "end":
              return _context14.stop();
          }
        }, _callee14);
      }))();
    },
    crack_2cards: function crack_2cards() {
      var _this15 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee15() {
        var i, o, r, n, c, _u4, _s9, _n2, _c5, _d3, h, _n3, _c6, _d4, _e14, _p, _s10, _c7, _k2, _u5, d, l, f, _t15, _c8, _k3, _u6, _t16, _e15;
        return _regeneratorRuntime2().wrap(function _callee15$(_context15) {
          while (1) switch (_context15.prev = _context15.next) {
            case 0:
              _this15.showAction = !1, _this15.readedStatus = s.RD_STATUS.READING;
              i = getApp().globalData.ultra, o = _this15.sectors_key;
              r = null, n = null;
              c = [];
              _context15.prev = 4;
              _u4 = 0;
            case 6:
              _this15.info = "双卡破解：请放上第一张卡，用时" + _u4 + "秒";
              _context15.prev = 7;
              _context15.t0 = e._;
              _context15.next = 11;
              return i.cmdHf14aScan();
            case 11:
              _context15.t1 = _context15.sent;
              r = _context15.t0.first.call(_context15.t0, _context15.t1);
              _this15.setHf14aInfo(r);
              _this15.showCardInfo = e._.cloneDeep(_this15.card);
              return _context15.abrupt("break", 25);
            case 18:
              _context15.prev = 18;
              _context15.t2 = _context15["catch"](7);
            case 20:
              _u4++;
              _context15.next = 23;
              return s.sleep(1e3);
            case 23:
              _context15.next = 6;
              break;
            case 25:
              _this15.info = "双卡破解：正在读取第一张卡...";
              _s9 = 0;
            case 27:
              if (!(_s9 < 16)) {
                _context15.next = 55;
                break;
              }
              if (o[_s9].haskeyA) {
                _context15.next = 40;
                break;
              }
              _this15.info = "双卡破解：正在读取卡1，扇区 " + _s9 + " keyA...";
              _context15.next = 32;
              return i.cmdMf1AcquireNested({
                block: 4 * o[0].sector,
                keyType: t.Mf1KeyType.KEY_A + 4,
                key: e.b.from("a396efa4e24f", "hex")
              }, {
                block: 4 * o[_s9].sector,
                keyType: t.Mf1KeyType.KEY_A + 4
              });
            case 32:
              _n2 = _context15.sent;
              _context15.next = 35;
              return i.cmdMf1AcquireNested({
                block: 4 * o[0].sector,
                keyType: t.Mf1KeyType.KEY_A + 4,
                key: e.b.from("a396efa4e24f", "hex")
              }, {
                block: 4 * o[_s9].sector,
                keyType: t.Mf1KeyType.KEY_A
              });
            case 35:
              _c5 = _context15.sent;
              _d3 = new a.Crypto1();
              _d3.setLfsr(0xa396efa4e24f);
              h = _n2[0].nt2 ^ _d3.lfsrWord(r.uid.readUIntBE(0, 4) ^ _n2[0].nt2, 1);
              _c5[0].nt1 = y(h), _c5[0].nt2 = _c5[0].nt2, o[_s9].resA = _c5[0];
            case 40:
              if (o[_s9].haskeyB) {
                _context15.next = 52;
                break;
              }
              _this15.info = "双卡破解：正在读取卡1，扇区 " + _s9 + " keyB...";
              _context15.next = 44;
              return i.cmdMf1AcquireNested({
                block: 4 * o[0].sector,
                keyType: t.Mf1KeyType.KEY_A + 4,
                key: e.b.from("a396efa4e24f", "hex")
              }, {
                block: 4 * o[_s9].sector,
                keyType: t.Mf1KeyType.KEY_B + 4
              });
            case 44:
              _n3 = _context15.sent;
              _context15.next = 47;
              return i.cmdMf1AcquireNested({
                block: 4 * o[0].sector,
                keyType: t.Mf1KeyType.KEY_A + 4,
                key: e.b.from("a396efa4e24f", "hex")
              }, {
                block: 4 * o[_s9].sector,
                keyType: t.Mf1KeyType.KEY_B
              });
            case 47:
              _c6 = _context15.sent;
              _d4 = new a.Crypto1();
              _d4.setLfsr(0xa396efa4e24f);
              h = _n3[0].nt2 ^ _d4.lfsrWord(r.uid.readUIntBE(0, 4) ^ _n3[0].nt2, 1);
              _c6[0].nt1 = y(h), _c6[0].nt2 = _c6[0].nt2, o[_s9].resB = _c6[0];
            case 52:
              _s9++;
              _context15.next = 27;
              break;
            case 55:
              for (_e14 = 0; _e14 < 16; _e14++) o[_e14].haskeyA && o[_e14].haskeyB || c.push(_e14);
              if (!(0 === c.length)) {
                _context15.next = 60;
                break;
              }
              _context15.next = 59;
              return _this15.hfReadBlock();
            case 59:
              return _context15.abrupt("return", void(_this15.info = "双卡破解：成功"));
            case 60:
              _p = 0;
            case 61:
              _this15.info = "双卡破解：取下第一张卡，替换上第二张卡，用时" + _p + "秒";
              _context15.prev = 62;
              _context15.t3 = e._;
              _context15.next = 66;
              return i.cmdHf14aScan();
            case 66:
              _context15.t4 = _context15.sent;
              _context15.t5 = (n = _context15.t3.first.call(_context15.t3, _context15.t4)).uid.toString("hex");
              _context15.t6 = r.uid.toString("hex");
              if (!(_context15.t5 == _context15.t6)) {
                _context15.next = 71;
                break;
              }
              throw new Error("两张卡片具有相同的卡号");
            case 71:
              _this15.setHf14aInfo(n), _this15.showCardInfo = e._.cloneDeep(_this15.card);
              return _context15.abrupt("break", 82);
            case 75:
              _context15.prev = 75;
              _context15.t7 = _context15["catch"](62);
            case 77:
              _p++;
              _context15.next = 80;
              return s.sleep(1e3);
            case 80:
              _context15.next = 61;
              break;
            case 82:
              _this15.info = "双卡破解：正在读取第二张卡...";
              _s10 = 0;
            case 84:
              if (!(_s10 < 16)) {
                _context15.next = 132;
                break;
              }
              if (o[_s10].haskeyA) {
                _context15.next = 107;
                break;
              }
              _this15.info = "双卡破解：正在读取卡2，扇区 " + _s10 + " keyA...";
              _context15.next = 89;
              return i.cmdMf1AcquireNested({
                block: 4 * o[0].sector,
                keyType: t.Mf1KeyType.KEY_A + 4,
                key: e.b.from("a396efa4e24f", "hex")
              }, {
                block: 4 * o[_s10].sector,
                keyType: t.Mf1KeyType.KEY_A + 4
              });
            case 89:
              _c7 = _context15.sent;
              _context15.next = 92;
              return i.cmdMf1AcquireNested({
                block: 4 * o[0].sector,
                keyType: t.Mf1KeyType.KEY_A + 4,
                key: e.b.from("a396efa4e24f", "hex")
              }, {
                block: 4 * o[_s10].sector,
                keyType: t.Mf1KeyType.KEY_A
              });
            case 92:
              _k2 = _context15.sent;
              _u5 = new a.Crypto1();
              _u5.setLfsr(0xa396efa4e24f);
              h = _c7[0].nt2 ^ _u5.lfsrWord(n.uid.readUIntBE(0, 4) ^ _c7[0].nt2, 1);
              _context15.next = 98;
              return _this15.generate_keysStr_3gen(r.uid.readUIntBE(0, 4), o[_s10].resA.nt1, o[_s10].resA.nt2, o[_s10].resA.par);
            case 98:
              d = _context15.sent;
              _context15.next = 101;
              return _this15.generate_keysStr_3gen(n.uid.readUIntBE(0, 4), y(h), _k2[0].nt2, _k2[0].par);
            case 101:
              l = _context15.sent;
              f = e._.intersection(d, l);
              if (!(!e._.isNil(f) && f.length > 0)) {
                _context15.next = 107;
                break;
              }
              _t15 = e._.chain(e.b.from(f.join("\n"), "hex").chunk(6)).filter(function(t) {
                return e.b.isBuffer(t) && 6 === t.length;
              }).value();
              _context15.next = 107;
              return _this15.checkCrackedKey(_t15);
            case 107:
              if (o[_s10].haskeyB) {
                _context15.next = 129;
                break;
              }
              _this15.info = "双卡破解：正在读取卡2，扇区 " + _s10 + " keyB...";
              _context15.next = 111;
              return i.cmdMf1AcquireNested({
                block: 4 * o[0].sector,
                keyType: t.Mf1KeyType.KEY_A + 4,
                key: e.b.from("a396efa4e24f", "hex")
              }, {
                block: 4 * o[_s10].sector,
                keyType: t.Mf1KeyType.KEY_B + 4
              });
            case 111:
              _c8 = _context15.sent;
              _context15.next = 114;
              return i.cmdMf1AcquireNested({
                block: 4 * o[0].sector,
                keyType: t.Mf1KeyType.KEY_A + 4,
                key: e.b.from("a396efa4e24f", "hex")
              }, {
                block: 4 * o[_s10].sector,
                keyType: t.Mf1KeyType.KEY_B
              });
            case 114:
              _k3 = _context15.sent;
              _u6 = new a.Crypto1();
              _u6.setLfsr(0xa396efa4e24f);
              h = _c8[0].nt2 ^ _u6.lfsrWord(n.uid.readUIntBE(0, 4) ^ _c8[0].nt2, 1);
              _context15.next = 120;
              return _this15.generate_keysStr_3gen(r.uid.readUIntBE(0, 4), o[_s10].resB.nt1, o[_s10].resB.nt2, o[_s10].resB.par);
            case 120:
              d = _context15.sent;
              _context15.next = 123;
              return _this15.generate_keysStr_3gen(n.uid.readUIntBE(0, 4), y(h), _k3[0].nt2, _k3[0].par);
            case 123:
              l = _context15.sent;
              f = e._.intersection(d, l);
              if (!(!e._.isNil(f) && f.length > 0)) {
                _context15.next = 129;
                break;
              }
              _t16 = e._.chain(e.b.from(f.join("\n"), "hex").chunk(6)).filter(function(t) {
                return e.b.isBuffer(t) && 6 === t.length;
              }).value();
              _context15.next = 129;
              return _this15.checkCrackedKey(_t16);
            case 129:
              _s10++;
              _context15.next = 84;
              break;
            case 132:
              _this15.info = "双卡破解：完成，正在验证密钥...", c = [];
              for (_e15 = 0; _e15 < 16; _e15++) o[_e15].haskeyA && o[_e15].haskeyB || c.push(_e15);
              if (!(0 === c.length)) {
                _context15.next = 138;
                break;
              }
              _context15.next = 137;
              return _this15.hfReadBlock();
            case 137:
              return _context15.abrupt("return", void(_this15.info = "双卡破解：成功"));
            case 138:
              _this15.readedStatus = s.RD_STATUS.FAILED, _this15.info = "双卡破解：扇区" + c.join(",") + "破解失败\n这两张卡分别拥有不同密钥！";
              _context15.next = 157;
              break;
            case 141:
              _context15.prev = 141;
              _context15.t8 = _context15["catch"](4);
              if (!_context15.t8.message.includes("HF tag auth failed")) {
                _context15.next = 156;
                break;
              }
              _context15.prev = 144;
              _context15.next = 147;
              return _this15.crack_2cards_1gen();
            case 147:
              _context15.next = 149;
              return _this15.hfReadBlock();
            case 149:
              _context15.next = 154;
              break;
            case 151:
              _context15.prev = 151;
              _context15.t9 = _context15["catch"](144);
              _this15.readedStatus = s.RD_STATUS.FAILED, _this15.info = "双卡破解：" + _context15.t9.message;
            case 154:
              _context15.next = 157;
              break;
            case 156:
              _this15.readedStatus = s.RD_STATUS.FAILED, _this15.info = "双卡破解：" + _context15.t8.message;
            case 157:
              _context15.prev = 157;
              _this15.showAction = !0;
              _this15.saveKeys();
              _this15.cardSectorsKey = e._.cloneDeep(o);
              _context15.t10 = i.isConnected();
              if (!_context15.t10) {
                _context15.next = 165;
                break;
              }
              _context15.next = 165;
              return i.cmdChangeDeviceMode(t.DeviceMode.TAG);
            case 165:
              return _context15.finish(157);
            case 166:
            case "end":
              return _context15.stop();
          }
        }, _callee15, null, [
          [4, 141, 157, 166],
          [7, 18],
          [62, 75],
          [144, 151]
        ]);
      }))();
    },
    crack_2cards_1gen: function crack_2cards_1gen() {
      var _this16 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee16() {
        var a, i, o, r, n, c, h, _s11, _i6, _i7, d, _e16, l, _s12, _c9, f, y, _t17, _c10, k, _t18, _e17;
        return _regeneratorRuntime2().wrap(function _callee16$(_context16) {
          while (1) switch (_context16.prev = _context16.next) {
            case 0:
              a = getApp().globalData.ultra;
              i = null, o = null;
              r = _this16.e_sector, n = _this16.sectors_key;
              if (!e._.isNil(r)) {
                _context16.next = 5;
                break;
              }
              throw new Error('发现全加密无漏洞卡，并且该卡无法使用"双卡破解"功能');
            case 5:
              c = 0;
            case 6:
              _this16.info = "双卡破解：请放上第一张卡，用时" + c + "秒";
              _context16.prev = 7;
              _context16.t0 = e._;
              _context16.next = 11;
              return a.cmdHf14aScan();
            case 11:
              _context16.t1 = _context16.sent;
              i = _context16.t0.first.call(_context16.t0, _context16.t1);
              _this16.setHf14aInfo(i);
              _this16.showCardInfo = e._.cloneDeep(_this16.card);
              return _context16.abrupt("break", 25);
            case 18:
              _context16.prev = 18;
              _context16.t2 = _context16["catch"](7);
            case 20:
              c++;
              _context16.next = 23;
              return s.sleep(1e3);
            case 23:
              _context16.next = 6;
              break;
            case 25:
              _context16.next = 27;
              return a.cmdMf1AcquireStaticNested({
                block: 4 * r.secNo,
                keyType: r.keyType,
                key: e.b.from(r.key, "hex")
              }, {
                block: 4 * n[0].sector,
                keyType: t.Mf1KeyType.KEY_A
              });
            case 27:
              h = _context16.sent;
              if (!(h.atks[0].nt2.toString("hex") != h.atks[1].nt2.toString("hex"))) {
                _context16.next = 30;
                break;
              }
              throw new Error("破解失败\n请注意，只有第一、三代无漏洞卡支持双卡破解！");
            case 30:
              _this16.info = "双卡破解：正在读取第一张卡...";
              _s11 = 0;
            case 32:
              if (!(_s11 < 16)) {
                _context16.next = 48;
                break;
              }
              if (n[_s11].haskeyA) {
                _context16.next = 39;
                break;
              }
              _this16.info = "双卡破解：正在读取卡1，扇区 " + _s11 + " keyA...";
              _context16.next = 37;
              return a.cmdMf1AcquireNested({
                block: 4 * r.secNo,
                keyType: r.keyType,
                key: e.b.from(r.key, "hex")
              }, {
                block: 4 * n[_s11].sector,
                keyType: t.Mf1KeyType.KEY_A
              });
            case 37:
              _i6 = _context16.sent;
              n[_s11].resA = _i6[0];
            case 39:
              if (n[_s11].haskeyB) {
                _context16.next = 45;
                break;
              }
              _this16.info = "双卡破解：正在读取卡1，扇区 " + _s11 + " keyB...";
              _context16.next = 43;
              return a.cmdMf1AcquireNested({
                block: 4 * r.secNo,
                keyType: r.keyType,
                key: e.b.from(r.key, "hex")
              }, {
                block: 4 * n[_s11].sector,
                keyType: t.Mf1KeyType.KEY_B
              });
            case 43:
              _i7 = _context16.sent;
              n[_s11].resB = _i7[0];
            case 45:
              _s11++;
              _context16.next = 32;
              break;
            case 48:
              d = [];
              for (_e16 = 0; _e16 < 16; _e16++) n[_e16].haskeyA && n[_e16].haskeyB || d.push(_e16);
              if (!(0 === d.length)) {
                _context16.next = 54;
                break;
              }
              _context16.next = 53;
              return _this16.hfReadBlock();
            case 53:
              return _context16.abrupt("return", void(_this16.info = "双卡破解：破解成功，已重新标记密钥信息."));
            case 54:
              l = 0;
            case 55:
              _this16.info = "双卡破解：取下第一张卡，替换上第二张卡，用时" + l + "秒";
              _context16.prev = 56;
              _context16.t3 = e._;
              _context16.next = 60;
              return a.cmdHf14aScan();
            case 60:
              _context16.t4 = _context16.sent;
              _context16.t5 = (o = _context16.t3.first.call(_context16.t3, _context16.t4)).uid.toString("hex");
              _context16.t6 = i.uid.toString("hex");
              if (!(_context16.t5 == _context16.t6)) {
                _context16.next = 65;
                break;
              }
              throw new Error("两张卡片具有相同的卡号");
            case 65:
              _this16.setHf14aInfo(o), _this16.showCardInfo = e._.cloneDeep(_this16.card);
              return _context16.abrupt("break", 76);
            case 69:
              _context16.prev = 69;
              _context16.t7 = _context16["catch"](56);
            case 71:
              l++;
              _context16.next = 74;
              return s.sleep(1e3);
            case 74:
              _context16.next = 55;
              break;
            case 76:
              _this16.info = "双卡破解：正在读取第二张卡...";
              _context16.next = 79;
              return a.cmdMf1AcquireStaticNested({
                block: 4 * r.secNo,
                keyType: r.keyType,
                key: e.b.from(r.key, "hex")
              }, {
                block: 4 * n[0].sector,
                keyType: t.Mf1KeyType.KEY_A
              });
            case 79:
              _context16.t8 = (h = _context16.sent).atks[0].nt2.toString("hex");
              _context16.t9 = h.atks[1].nt2.toString("hex");
              if (!(_context16.t8 != _context16.t9)) {
                _context16.next = 83;
                break;
              }
              throw new Error("破解失败\n请注意，只有第一、三代无漏洞卡支持双卡破解！");
            case 83:
              _s12 = 0;
            case 84:
              if (!(_s12 < 16)) {
                _context16.next = 119;
                break;
              }
              if (n[_s12].haskeyA) {
                _context16.next = 100;
                break;
              }
              _this16.info = "双卡破解：正在读取卡2，扇区 " + _s12 + " keyA...";
              _context16.next = 89;
              return a.cmdMf1AcquireNested({
                block: 4 * r.secNo,
                keyType: r.keyType,
                key: e.b.from(r.key, "hex")
              }, {
                block: 4 * n[_s12].sector,
                keyType: t.Mf1KeyType.KEY_A
              });
            case 89:
              _c9 = _context16.sent;
              _context16.next = 92;
              return _this16.generate_keysStr_3gen(i.uid.readUIntBE(0, 4), n[_s12].resA.nt1, n[_s12].resA.nt2, n[_s12].resA.par);
            case 92:
              f = _context16.sent;
              _context16.next = 95;
              return _this16.generate_keysStr_3gen(o.uid.readUIntBE(0, 4), _c9[0].nt1, _c9[0].nt2, _c9[0].par);
            case 95:
              y = _context16.sent;
              if (!((k = e._.intersection(f, y)).length > 0)) {
                _context16.next = 100;
                break;
              }
              _t17 = e._.chain(e.b.from(k.join("\n"), "hex").chunk(6)).filter(function(t) {
                return e.b.isBuffer(t) && 6 === t.length;
              }).value();
              _context16.next = 100;
              return _this16.checkCrackedKey(_t17);
            case 100:
              if (n[_s12].haskeyB) {
                _context16.next = 116;
                break;
              }
              _this16.info = "双卡破解：正在读取卡2，扇区 " + _s12 + " keyB...";
              _context16.next = 104;
              return a.cmdMf1AcquireNested({
                block: 4 * r.secNo,
                keyType: r.keyType,
                key: e.b.from(r.key, "hex")
              }, {
                block: 4 * n[_s12].sector,
                keyType: t.Mf1KeyType.KEY_B
              });
            case 104:
              _c10 = _context16.sent;
              _context16.next = 107;
              return _this16.generate_keysStr_3gen(i.uid.readUIntBE(0, 4), n[_s12].resB.nt1, n[_s12].resB.nt2, n[_s12].resB.par);
            case 107:
              f = _context16.sent;
              _context16.next = 110;
              return _this16.generate_keysStr_3gen(o.uid.readUIntBE(0, 4), _c10[0].nt1, _c10[0].nt2, _c10[0].par);
            case 110:
              y = _context16.sent;
              k = e._.intersection(f, y);
              if (!(!e._.isNil(k) && k.length > 0)) {
                _context16.next = 116;
                break;
              }
              _t18 = e._.chain(e.b.from(k.join("\n"), "hex").chunk(6)).filter(function(t) {
                return e.b.isBuffer(t) && 6 === t.length;
              }).value();
              _context16.next = 116;
              return _this16.checkCrackedKey(_t18);
            case 116:
              _s12++;
              _context16.next = 84;
              break;
            case 119:
              _this16.info = "双卡破解：完成，正在验证密钥...", d = [];
              for (_e17 = 0; _e17 < 16; _e17++) n[_e17].haskeyA && n[_e17].haskeyB || d.push(_e17);
              if (!(0 === d.length)) {
                _context16.next = 125;
                break;
              }
              _context16.next = 124;
              return _this16.hfReadBlock();
            case 124:
              return _context16.abrupt("return", void(_this16.info = "双卡破解：成功"));
            case 125:
              _this16.readedStatus = s.RD_STATUS.FAILED, _this16.info = " 双卡破解：扇区" + d.join(",") + "破解失败";
            case 126:
            case "end":
              return _context16.stop();
          }
        }, _callee16, null, [
          [7, 18],
          [56, 69]
        ]);
      }))();
    },
    bruteCrack: function bruteCrack(t, s, a) {
      var _this17 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee17() {
        var i, o, r, n, _i8, c, h, _yield$i$mf1CheckKeys, _yield$i$mf1CheckKeys2, _s13, _c11, _i9, _o4;
        return _regeneratorRuntime2().wrap(function _callee17$(_context17) {
          while (1) switch (_context17.prev = _context17.next) {
            case 0:
              _this17.info = "开始暴力破解";
              i = getApp().globalData.ultra, o = e.b.alloc(10, 255);
              o[t >>> 2] ^= s << 6 - t % 4 * 2;
              r = 0;
              n = _this17.sectors_key;
              try {
                _i8 = _this17.card.uid + "_" + t + "_" + s + ".task";
                c = e.index.getStorageSync(_i8);
                c && a[0].readUIntBE(0, 6) == c.key1 && (r = c.index, _this17.info = "发现相同破解任务\n已重新加载破解进度", e.index.removeStorage({
                  key: _i8,
                  success: function success(e) {}
                }));
              } catch (d) {}
              _context17.prev = 6;
              h = e._.slice(a, r);
              _context17.next = 10;
              return i.mf1CheckKeysOfSectors({
                chunkSize: 40,
                keys: h,
                mask: o,
                onChunkKeys: function onChunkKeys(e) {
                  if (_this17.checkPageActive(), r = a.lastIndexOf(e.keys[0]), r > 160 && (_this17.showStopCrack = !0), _this17.stopFlag) throw n[t].loadingA = !1, n[t].loadingB = !1, new Error("中断操作");
                  _this17.info = "正在暴力破解加密扇区：" + t + "\n正验证第" + r + "/" + a.length + "个密钥...";
                }
              });
            case 10:
              _yield$i$mf1CheckKeys = _context17.sent.slice(2 * t, 2 * t + 2);
              _yield$i$mf1CheckKeys2 = _slicedToArray2(_yield$i$mf1CheckKeys, 2);
              _s13 = _yield$i$mf1CheckKeys2[0];
              _c11 = _yield$i$mf1CheckKeys2[1];
              _this17.doneCrackLoading = !1;
              _this17.showStopCrack = !1;
              _this17.showStopCrack = !1;
              _context17.t0 = e._.isNil(_s13);
              if (_context17.t0) {
                _context17.next = 21;
                break;
              }
              _context17.next = 21;
              return _this17.checkCrackedKey([_s13]);
            case 21:
              _context17.t1 = e._.isNil(_c11);
              if (_context17.t1) {
                _context17.next = 25;
                break;
              }
              _context17.next = 25;
              return _this17.checkCrackedKey([_c11]);
            case 25:
              _context17.next = 31;
              break;
            case 27:
              _context17.prev = 27;
              _context17.t2 = _context17["catch"](6);
              _i9 = _this17.card.uid + "_" + t + "_" + s + ".task", _o4 = {};
              throw _o4.index = r, _o4.key1 = a[0].readUIntBE(0, 6), e.index.setStorage({
                data: _o4,
                key: _i9
              }), _this17.doneCrackLoading = !1, _this17.showStopCrack = !1, _context17.t2;
            case 31:
            case "end":
              return _context17.stop();
          }
        }, _callee17, null, [
          [6, 27]
        ]);
      }))();
    },
    CrackAll_bySeedNt: function CrackAll_bySeedNt() {
      var _this18 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee18() {
        var t, _s14;
        return _regeneratorRuntime2().wrap(function _callee18$(_context18) {
          while (1) switch (_context18.prev = _context18.next) {
            case 0:
              t = _this18.sectors_key;
              _s14 = 0;
            case 2:
              if (!(_s14 < 16)) {
                _context18.next = 30;
                break;
              }
              _context18.t0 = t.haskeyA && t.haskeyB;
              if (_context18.t0) {
                _context18.next = 27;
                break;
              }
              _context18.t1 = t.haskeyA || t.haskeyB;
              if (!_context18.t1) {
                _context18.next = 27;
                break;
              }
              _context18.t2 = t.haskeyA && !t.haskeyB;
              if (!_context18.t2) {
                _context18.next = 17;
                break;
              }
              _this18.info = "破解密钥：正在计算扇区 " + _s14 + " 的共同密钥...";
              _context18.t3 = _this18;
              _context18.t4 = t.resB;
              _context18.next = 14;
              return compute_seednt16_nt32(t.resA.nt1, e.b.from(t.keyA, "hex").readUIntBE(0, 6));
            case 14:
              _context18.t5 = _context18.sent;
              _context18.next = 17;
              return _context18.t3.Crack_bySeedNt.call(_context18.t3, _context18.t4, _context18.t5);
            case 17:
              _context18.t6 = !t.haskeyA && t.haskeyB;
              if (!_context18.t6) {
                _context18.next = 27;
                break;
              }
              _this18.info = "破解密钥：正在计算扇区 " + _s14 + " 的共同密钥...";
              _context18.t7 = _this18;
              _context18.t8 = t.resA;
              _context18.next = 24;
              return compute_seednt16_nt32(t.resB.nt1, e.b.from(t.keyB, "hex").readUIntBE(0, 6));
            case 24:
              _context18.t9 = _context18.sent;
              _context18.next = 27;
              return _context18.t7.Crack_bySeedNt.call(_context18.t7, _context18.t8, _context18.t9);
            case 27:
              _s14++;
              _context18.next = 2;
              break;
            case 30:
            case "end":
              return _context18.stop();
          }
        }, _callee18);
      }))();
    },
    saveKeys: function saveKeys() {
      var t = e.index.getStorageSync("ic_keys") || {};
      t[this.card.uid.toUpperCase()] = this.keys, e.index.setStorage({
        key: "ic_keys",
        data: t,
        fail: function fail() {
          return console.log("保存本地key失败");
        }
      });
    },
    lfSlotWrite: function lfSlotWrite(s) {
      var _this19 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee19() {
        var a, i;
        return _regeneratorRuntime2().wrap(function _callee19$(_context19) {
          while (1) switch (_context19.prev = _context19.next) {
            case 0:
              a = getApp().globalData.ultra, i = _this19.currentSlot;
              _context19.prev = 1;
              if (/^([\dA-Fa-f]{10}\s*)+$/.test(_this19.id_hex)) {
                _context19.next = 4;
                break;
              }
              throw new Error("卡号有误，ID卡号应为10位16进制数");
            case 4:
              _context19.next = 6;
              return a.slotChangeTagTypeAndActive(i, null, t.TagType.EM410X);
            case 6:
              _context19.next = 8;
              return a.cmdEm410xSetEmuId(e.b.from(_this19.id_hex, "hex"));
            case 8:
              _context19.next = 10;
              return a.cmdSlotSetFreqName(i, t.FreqType.LF, s);
            case 10:
              e.index.showToast({
                title: "写入成功"
              });
              _context19.next = 16;
              break;
            case 13:
              _context19.prev = 13;
              _context19.t0 = _context19["catch"](1);
              e.index.showToast({
                title: _context19.t0.message,
                icon: "none"
              });
            case 16:
              _context19.prev = 16;
              _this19.writeCULoading = !1;
              _context19.t1 = a.isConnected();
              if (!_context19.t1) {
                _context19.next = 24;
                break;
              }
              _context19.next = 22;
              return a.cmdChangeDeviceMode(t.DeviceMode.TAG);
            case 22:
              _context19.next = 24;
              return a.cmdSlotSetActive(i);
            case 24:
              return _context19.finish(16);
            case 25:
            case "end":
              return _context19.stop();
          }
        }, _callee19, null, [
          [1, 13, 16, 25]
        ]);
      }))();
    },
    hfSlotWrite: function hfSlotWrite(s) {
      var _this20 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee20() {
        var a, i, o, r, n, c, _t19, _s15;
        return _regeneratorRuntime2().wrap(function _callee20$(_context20) {
          while (1) switch (_context20.prev = _context20.next) {
            case 0:
              a = _this20.card, i = _this20.body, o = i[0].split("\n")[0], r = parseInt(o.substring(0, 2), 16) ^ parseInt(o.substring(2, 4), 16) ^ parseInt(o.substring(4, 6), 16) ^ parseInt(o.substring(6, 8), 16), n = getApp().globalData.ultra, c = _this20.currentSlot;
              _context20.prev = 1;
              if (!(r != parseInt(o.substring(8, 10), 16))) {
                _context20.next = 4;
                break;
              }
              throw new Error("数据有误，卡号XOR校验码不正确");
            case 4:
              if (/^([\dA-Fa-f]{8}\s*)+$/.test(a.uid)) {
                _context20.next = 6;
                break;
              }
              throw new Error("卡号有误，IC卡号应为8位16进制数");
            case 6:
              if (/^([\dA-Fa-f]{2}\s*)+$/.test(a.sak)) {
                _context20.next = 8;
                break;
              }
              throw new Error("SAK有误，SAK应为2位16进制数");
            case 8:
              if (/^([\dA-Fa-f]{4}\s*)+$/.test(a.atqa)) {
                _context20.next = 10;
                break;
              }
              throw new Error("ATQA有误，ATQA应为4位16进制数");
            case 10:
              _context20.next = 12;
              return n.slotChangeTagTypeAndActive(c, t.TagType.MIFARE_1024, null);
            case 12:
              _context20.next = 14;
              return n.cmdHf14aSetAntiCollData({
                atqa: e.b.fromHexString(a.atqa).reverse(),
                ats: e.b.fromHexString(a.ats),
                sak: e.b.fromHexString(a.sak),
                uid: e.b.fromHexString(a.uid)
              });
            case 14:
              _t19 = 0;
            case 15:
              if (!(_t19 < 16)) {
                _context20.next = 22;
                break;
              }
              _s15 = e.b.fromHexString(i[_t19]);
              _context20.next = 19;
              return n.cmdMf1EmuWriteBlock(_t19 << 2, _s15);
            case 19:
              _t19++;
              _context20.next = 15;
              break;
            case 22:
              _context20.next = 24;
              return n.cmdSlotSetFreqName(c, t.FreqType.HF, s);
            case 24:
              e.index.showToast({
                title: "写入成功"
              });
              _context20.next = 30;
              break;
            case 27:
              _context20.prev = 27;
              _context20.t0 = _context20["catch"](1);
              e.index.showToast({
                title: _context20.t0.message,
                icon: "none"
              });
            case 30:
              _context20.prev = 30;
              _this20.writeCULoading = !1;
              _context20.t1 = n.isConnected();
              if (!_context20.t1) {
                _context20.next = 38;
                break;
              }
              _context20.next = 36;
              return n.cmdChangeDeviceMode(t.DeviceMode.TAG);
            case 36:
              _context20.next = 38;
              return n.cmdSlotSetActive(c);
            case 38:
              return _context20.finish(30);
            case 39:
            case "end":
              return _context20.stop();
          }
        }, _callee20, null, [
          [1, 27, 30, 39]
        ]);
      }))();
    },
    hidSlotWrite: function hidSlotWrite(s) {
      var _this21 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee21() {
        var a, i;
        return _regeneratorRuntime2().wrap(function _callee21$(_context21) {
          while (1) switch (_context21.prev = _context21.next) {
            case 0:
              a = getApp().globalData.ultra, i = _this21.currentSlot;
              _context21.prev = 1;
              _context21.next = 4;
              return a.slotChangeTagTypeAndActive(i, null, t.TagType.HIDProx);
            case 4:
              _context21.next = 6;
              return a.cmdHidProxSetEmu(_this21.hid);
            case 6:
              _context21.next = 8;
              return a.cmdSlotSetFreqName(i, t.FreqType.LF, s);
            case 8:
              _context21.next = 10;
              return a.cmdSlotSetActive(i);
            case 10:
              e.index.showToast({
                title: "写入成功"
              });
              _context21.next = 16;
              break;
            case 13:
              _context21.prev = 13;
              _context21.t0 = _context21["catch"](1);
              e.index.showToast({
                title: _context21.t0.message,
                icon: "none"
              });
            case 16:
              _context21.prev = 16;
              _this21.writeCULoading = !1;
              _context21.t1 = a.isConnected();
              if (!_context21.t1) {
                _context21.next = 24;
                break;
              }
              _context21.next = 22;
              return a.cmdChangeDeviceMode(t.DeviceMode.TAG);
            case 22:
              _context21.next = 24;
              return a.cmdSlotSetActive(i);
            case 24:
              return _context21.finish(16);
            case 25:
            case "end":
              return _context21.stop();
          }
        }, _callee21, null, [
          [1, 13, 16, 25]
        ]);
      }))();
    },
    writeHIDCard: function writeHIDCard() {
      var _this22 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee22() {
        var s, _a5, _i10;
        return _regeneratorRuntime2().wrap(function _callee22$(_context22) {
          while (1) switch (_context22.prev = _context22.next) {
            case 0:
              s = getApp().globalData.ultra;
              _context22.prev = 1;
              _a5 = e.b.from("20206666", "hex"), _i10 = e.b.from("5124364819920427", "hex").chunk(4);
              _context22.next = 5;
              return s.cmdHidProxWriteToT55xx(_this22.hid, _a5, _i10);
            case 5:
              e.index.showToast({
                title: "写入完成"
              });
              _context22.next = 11;
              break;
            case 8:
              _context22.prev = 8;
              _context22.t0 = _context22["catch"](1);
              _context22.t0.message.includes("not found error") ? e.index.showToast({
                title: "未发现卡片！",
                icon: "none"
              }) : e.index.showToast({
                title: "写入失败: " + _context22.t0.message,
                icon: "none"
              });
            case 11:
              _context22.prev = 11;
              _context22.t1 = s.isConnected();
              if (!_context22.t1) {
                _context22.next = 16;
                break;
              }
              _context22.next = 16;
              return s.cmdChangeDeviceMode(t.DeviceMode.TAG);
            case 16:
              return _context22.finish(11);
            case 17:
            case "end":
              return _context22.stop();
          }
        }, _callee22, null, [
          [1, 8, 11, 17]
        ]);
      }))();
    },
    writeIDCard: function writeIDCard() {
      var _this23 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee23() {
        var _s16, _a6, _i11, _iterator4, _step4, _t20;
        return _regeneratorRuntime2().wrap(function _callee23$(_context23) {
          while (1) switch (_context23.prev = _context23.next) {
            case 0:
              _context23.prev = 0;
              if (/^([\dA-Fa-f]{10}\s*)+$/.test(_this23.id_hex)) {
                _context23.next = 3;
                break;
              }
              throw new Error("卡号有误，ID卡号应为10位16进制数");
            case 3:
              _s16 = e._.chain(e.b.from(_this23.id_keys, "hex").chunk(4)).filter(function(t) {
                return e.b.isBuffer(t) && 4 === t.length;
              }).uniqWith(e.b.equals).value();
              if (!(0 == _s16.length)) {
                _context23.next = 6;
                break;
              }
              throw new Error("未发现有效密钥");
            case 6:
              _i11 = getApp().globalData.ultra;
              _iterator4 = _createForOfIteratorHelper2(_s16);
              _context23.prev = 8;
              _iterator4.s();
            case 10:
              if ((_step4 = _iterator4.n()).done) {
                _context23.next = 23;
                break;
              }
              _t20 = _step4.value;
              _context23.next = 14;
              return _i11.cmdEm410xWriteToT55xx(e.b.from(_this23.id_hex, "hex"), _s16[0], [_t20]);
            case 14:
              _context23.t0 = r.ultraUtils;
              _context23.next = 17;
              return _i11.cmdEm410xScan();
            case 17:
              _context23.t1 = _context23.sent;
              _a6 = _context23.t0.getIdHexFromBuffer.call(_context23.t0, _context23.t1);
              if (!(_a6 == _this23.id_hex)) {
                _context23.next = 21;
                break;
              }
              return _context23.abrupt("break", 23);
            case 21:
              _context23.next = 10;
              break;
            case 23:
              _context23.next = 28;
              break;
            case 25:
              _context23.prev = 25;
              _context23.t2 = _context23["catch"](8);
              _iterator4.e(_context23.t2);
            case 28:
              _context23.prev = 28;
              _iterator4.f();
              return _context23.finish(28);
            case 31:
              if (!(_a6 != _this23.id_hex)) {
                _context23.next = 33;
                break;
              }
              throw new Error("可能卡片不支持修改卡号\n或者尝试用机器背面写卡");
            case 33:
              e.index.showToast({
                title: "写入完成"
              });
              _context23.next = 39;
              break;
            case 36:
              _context23.prev = 36;
              _context23.t3 = _context23["catch"](0);
              _context23.t3.message.includes("not found error") ? e.index.showToast({
                title: "未发现卡片！",
                icon: "none"
              }) : e.index.showToast({
                title: "写入失败: " + _context23.t3.message,
                icon: "none"
              });
            case 39:
              _context23.prev = 39;
              _context23.t4 = ultra.isConnected();
              if (!_context23.t4) {
                _context23.next = 44;
                break;
              }
              _context23.next = 44;
              return ultra.cmdChangeDeviceMode(t.DeviceMode.TAG);
            case 44:
              return _context23.finish(39);
            case 45:
            case "end":
              return _context23.stop();
          }
        }, _callee23, null, [
          [0, 36, 39, 45],
          [8, 25, 28, 31]
        ]);
      }))();
    },
    writeICCard: function writeICCard() {
      var _this24 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee25() {
        var a, i, _t22, _a8;
        return _regeneratorRuntime2().wrap(function _callee25$(_context25) {
          while (1) switch (_context25.prev = _context25.next) {
            case 0:
              _this24.writeCardLoading = !0, _this24.checkController();
              a = _this24.body[0].split("\n")[0], i = getApp().globalData.ultra;
              _context25.prev = 2;
              if (!((parseInt(a.substring(0, 2), 16) ^ parseInt(a.substring(2, 4), 16) ^ parseInt(a.substring(4, 6), 16) ^ parseInt(a.substring(6, 8), 16)) != parseInt(a.substring(8, 10), 16))) {
                _context25.next = 5;
                break;
              }
              throw new Error("数据有误，卡号XOR校验码不正确");
            case 5:
              _context25.prev = 5;
              _context25.next = 8;
              return i._mf1Gen1aAuth( /*#__PURE__*/ _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee24() {
                var _t21, _s17, _a7;
                return _regeneratorRuntime2().wrap(function _callee24$(_context24) {
                  while (1) switch (_context24.prev = _context24.next) {
                    case 0:
                      _t21 = 0;
                    case 1:
                      if (!(_t21 < 16)) {
                        _context24.next = 21;
                        break;
                      }
                      _s17 = e.b.fromHexString(_this24.body[_t21]).chunk(16);
                      _a7 = 0;
                    case 4:
                      if (!(_a7 < _s17.length)) {
                        _context24.next = 18;
                        break;
                      }
                      _context24.next = 7;
                      return i.cmdHf14aRaw({
                        appendCrc: !0,
                        data: e.b.pack("!BB", 160, 4 * _t21 + _a7),
                        keepRfField: !0
                      });
                    case 7:
                      _context24.t0 = _context24.sent[0];
                      if (!(10 !== _context24.t0)) {
                        _context24.next = 10;
                        break;
                      }
                      throw new Error("Gen1a write failed 1");
                    case 10:
                      _context24.next = 12;
                      return i.cmdHf14aRaw({
                        appendCrc: !0,
                        data: _s17[_a7],
                        keepRfField: !0
                      });
                    case 12:
                      _context24.t1 = _context24.sent[0];
                      if (!(10 !== _context24.t1)) {
                        _context24.next = 15;
                        break;
                      }
                      throw new Error("Gen1a write failed 2");
                    case 15:
                      _a7++;
                      _context24.next = 4;
                      break;
                    case 18:
                      _t21++;
                      _context24.next = 1;
                      break;
                    case 21:
                      e.index.showToast({
                        title: "写入完成"
                      });
                    case 22:
                    case "end":
                      return _context24.stop();
                  }
                }, _callee24);
              })));
            case 8:
              _context25.next = 30;
              break;
            case 10:
              _context25.prev = 10;
              _context25.t0 = _context25["catch"](5);
              _this24.sectors_key = s.getSectorsKey();
              _t22 = _this24.sectors_key;
              _context25.t1 = _this24;
              _context25.t2 = e._;
              _context25.next = 18;
              return i.cmdHf14aScan();
            case 18:
              _context25.t3 = _context25.sent;
              _context25.t4 = _context25.t2.first.call(_context25.t2, _context25.t3);
              _context25.t1.setHf14aInfo.call(_context25.t1, _context25.t4);
              _context25.next = 23;
              return _this24.loadKeys();
            case 23:
              _a8 = _this24.getKeysBuffer();
              _context25.next = 26;
              return _this24.checkCrackedKey(_a8);
            case 26:
              if (!_t22.some(function(e) {
                  return !e.haskeyA || !e.haskeyB;
                })) {
                _context25.next = 28;
                break;
              }
              return _context25.abrupt("return", void _this24.message.alert("写入失败，请先格式化卡片"));
            case 28:
              _context25.next = 30;
              return _this24.writeCard2();
            case 30:
              _context25.next = 35;
              break;
            case 32:
              _context25.prev = 32;
              _context25.t5 = _context25["catch"](2);
              _context25.t5.message.includes("not found") ? e.index.showToast({
                title: "未发现卡片",
                icon: "none"
              }) : e.index.showToast({
                title: _context25.t5,
                icon: "none"
              });
            case 35:
              _context25.prev = 35;
              _this24.writeCardLoading = !1;
              _context25.t6 = i.isConnected();
              if (!_context25.t6) {
                _context25.next = 41;
                break;
              }
              _context25.next = 41;
              return i.cmdChangeDeviceMode(t.DeviceMode.TAG);
            case 41:
              return _context25.finish(35);
            case 42:
            case "end":
              return _context25.stop();
          }
        }, _callee25, null, [
          [2, 32, 35, 42],
          [5, 10]
        ]);
      }))();
    },
    writeCard2: function writeCard2() {
      var _this25 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee26() {
        var s, a, i, o, _c12, _r6, r;
        return _regeneratorRuntime2().wrap(function _callee26$(_context26) {
          while (1) switch (_context26.prev = _context26.next) {
            case 0:
              s = getApp().globalData.ultra, a = [], i = _this25.sectors_key, o = _this25.body;
              _c12 = 0;
            case 2:
              if (!(_c12 < 16)) {
                _context26.next = 40;
                break;
              }
              _r6 = 0;
            case 4:
              if (!(_r6 < 4)) {
                _context26.next = 37;
                break;
              }
              if (!i[_c12].haskeyA) {
                _context26.next = 18;
                break;
              }
              _context26.prev = 6;
              _context26.next = 9;
              return s.cmdMf1WriteBlock({
                block: 4 * _c12 + _r6,
                keyType: t.Mf1KeyType.KEY_A,
                key: e.b.from(i[_c12].keyA, "hex"),
                data: e.b.from(o[_c12].split("\n")[_r6], "hex")
              });
            case 9:
              return _context26.abrupt("continue", 34);
            case 12:
              _context26.prev = 12;
              _context26.t0 = _context26["catch"](6);
              if (!_context26.t0.message.includes("not found error")) {
                _context26.next = 16;
                break;
              }
              throw _context26.t0;
            case 16:
              if (s.isConnected()) {
                _context26.next = 18;
                break;
              }
              throw _context26.t0;
            case 18:
              if (!i[_c12].haskeyB) {
                _context26.next = 33;
                break;
              }
              _context26.prev = 19;
              _context26.next = 22;
              return s.cmdMf1WriteBlock({
                block: 4 * _c12 + _r6,
                keyType: t.Mf1KeyType.KEY_B,
                key: e.b.from(i[_c12].keyB, "hex"),
                data: e.b.from(o[_c12].split("\n")[_r6], "hex")
              });
            case 22:
              _context26.next = 31;
              break;
            case 24:
              _context26.prev = 24;
              _context26.t1 = _context26["catch"](19);
              if (!_context26.t1.message.includes("not found error")) {
                _context26.next = 28;
                break;
              }
              throw _context26.t1;
            case 28:
              if (s.isConnected()) {
                _context26.next = 30;
                break;
              }
              throw _context26.t1;
            case 30:
              a.push(4 * _c12 + _r6);
            case 31:
              _context26.next = 34;
              break;
            case 33:
              a.push(4 * _c12 + _r6);
            case 34:
              _r6++;
              _context26.next = 4;
              break;
            case 37:
              _c12++;
              _context26.next = 2;
              break;
            case 40:
              r = 0 === a.length ? "写入卡片成功" : 1 === a.length && 0 == a[0] ? "块0写入失败（请使用复制卡写入）" : "块" + a.join(",") + "写入失败", _this25.message.alert({
                msg: r,
                title: "写卡完成"
              });
            case 41:
            case "end":
              return _context26.stop();
          }
        }, _callee26, null, [
          [6, 12],
          [19, 24]
        ]);
      }))();
    },
    formatCard: function formatCard() {
      var _this26 = this;
      e.index.showModal({
        title: "格式化",
        content: "卡片格式化后不可恢复，确认操作？",
        showCancel: !0,
        success: function success(e) {
          e.confirm ? _this26.formatICCard() : e.cancel && console.log("用户点击取消");
        }
      });
    },
    formatICCard: function formatICCard() {
      var _this27 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee28() {
        var a, i, r, _s19, _h10, _n4, _s20;
        return _regeneratorRuntime2().wrap(function _callee28$(_context28) {
          while (1) switch (_context28.prev = _context28.next) {
            case 0:
              _this27.formatLoading = !0;
              a = s.getEmptyCardBody(), i = [], r = getApp().globalData.ultra;
              _context28.prev = 2;
              _context28.prev = 3;
              _context28.next = 6;
              return r._mf1Gen1aAuth( /*#__PURE__*/ _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee27() {
                var _t23, _s18, _a9;
                return _regeneratorRuntime2().wrap(function _callee27$(_context27) {
                  while (1) switch (_context27.prev = _context27.next) {
                    case 0:
                      _t23 = 0;
                    case 1:
                      if (!(_t23 < 16)) {
                        _context27.next = 21;
                        break;
                      }
                      _s18 = e.b.fromHexString(a[_t23]).chunk(16);
                      _a9 = 0;
                    case 4:
                      if (!(_a9 < _s18.length)) {
                        _context27.next = 18;
                        break;
                      }
                      _context27.next = 7;
                      return r.cmdHf14aRaw({
                        appendCrc: !0,
                        data: e.b.pack("!BB", 160, 4 * _t23 + _a9),
                        keepRfField: !0
                      });
                    case 7:
                      _context27.t0 = _context27.sent[0];
                      if (!(10 !== _context27.t0)) {
                        _context27.next = 10;
                        break;
                      }
                      throw new Error("Gen1a write failed 1");
                    case 10:
                      _context27.next = 12;
                      return r.cmdHf14aRaw({
                        appendCrc: !0,
                        data: _s18[_a9],
                        keepRfField: !0
                      });
                    case 12:
                      _context27.t1 = _context27.sent[0];
                      if (!(10 !== _context27.t1)) {
                        _context27.next = 15;
                        break;
                      }
                      throw new Error("Gen1a write failed 2");
                    case 15:
                      _a9++;
                      _context27.next = 4;
                      break;
                    case 18:
                      _t23++;
                      _context27.next = 1;
                      break;
                    case 21:
                    case "end":
                      return _context27.stop();
                  }
                }, _callee27);
              })));
            case 6:
              _context28.next = 52;
              break;
            case 8:
              _context28.prev = 8;
              _context28.t0 = _context28["catch"](3);
              _s19 = _this27.sectors_key;
              _h10 = 0;
            case 12:
              if (!(_h10 < 16)) {
                _context28.next = 52;
                break;
              }
              _n4 = 0;
            case 14:
              if (!(_n4 < 4)) {
                _context28.next = 49;
                break;
              }
              if (!_s19[_h10].haskeyA) {
                _context28.next = 29;
                break;
              }
              _context28.prev = 16;
              _context28.next = 19;
              return r.cmdMf1WriteBlock({
                block: 4 * _h10 + _n4,
                keyType: t.Mf1KeyType.KEY_A,
                key: e.b.from(_s19[_h10].keyA, "hex"),
                data: e.b.from(a[_h10].split("\n")[_n4], "hex")
              });
            case 19:
              o.initialBlock(_h10, _n4, _this27.body, _s19);
              return _context28.abrupt("continue", 46);
            case 23:
              _context28.prev = 23;
              _context28.t1 = _context28["catch"](16);
              if (!_context28.t1.message.includes("not found")) {
                _context28.next = 27;
                break;
              }
              throw _context28.t1;
            case 27:
              if (r.isConnected()) {
                _context28.next = 29;
                break;
              }
              throw _context28.t1;
            case 29:
              if (!_s19[_h10].haskeyB) {
                _context28.next = 45;
                break;
              }
              _context28.prev = 30;
              _context28.next = 33;
              return r.cmdMf1WriteBlock({
                block: 4 * _h10 + _n4,
                keyType: t.Mf1KeyType.KEY_B,
                key: e.b.from(_s19[_h10].keyB, "hex"),
                data: e.b.from(a[_h10].split("\n")[_n4], "hex")
              });
            case 33:
              o.initialBlock(_h10, _n4, _this27.body, _s19);
              _context28.next = 43;
              break;
            case 36:
              _context28.prev = 36;
              _context28.t2 = _context28["catch"](30);
              if (!_context28.t2.message.includes("not found")) {
                _context28.next = 40;
                break;
              }
              throw _context28.t2;
            case 40:
              if (r.isConnected()) {
                _context28.next = 42;
                break;
              }
              throw _context28.t2;
            case 42:
              i.push(4 * _h10 + _n4);
            case 43:
              _context28.next = 46;
              break;
            case 45:
              i.push(4 * _h10 + _n4);
            case 46:
              _n4++;
              _context28.next = 14;
              break;
            case 49:
              _h10++;
              _context28.next = 12;
              break;
            case 52:
              _s20 = 0 == i.length ? "格式化成功！" : 0 === i.length && 0 === i[0] ? "块0格式化失败（可忽略）" : "块" + i.join(",") + "格式化失败", _this27.message.alert({
                msg: _s20,
                title: "格式化"
              });
              _context28.next = 58;
              break;
            case 55:
              _context28.prev = 55;
              _context28.t3 = _context28["catch"](2);
              _context28.t3.message.includes("not found") ? _this27.message.alert({
                msg: "格式化中断, 未发现卡片",
                title: "格式化"
              }) : _this27.message.alert({
                msg: _context28.t3.message,
                title: "格式化"
              });
            case 58:
              _context28.prev = 58;
              _this27.formatLoading = !1;
              return _context28.finish(58);
            case 61:
            case "end":
              return _context28.stop();
          }
        }, _callee28, null, [
          [2, 55, 58, 61],
          [3, 8],
          [16, 23],
          [30, 36]
        ]);
      }))();
    },
    Crack_bySeedNt: function Crack_bySeedNt(t, s) {
      var _this28 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee29() {
        var a, i, o, r, n, d, l, k, u, _iterator5, _step5, _c13, _t24, _o5;
        return _regeneratorRuntime2().wrap(function _callee29$(_context29) {
          while (1) switch (_context29.prev = _context29.next) {
            case 0:
              a = y(_this28.card.uid), i = t.nt1, o = t.nt2, r = t.par;
              n = (r >> 0 & 1 ^ f(o >> 24 & 255)) << 3 | (r >> 1 & 1 ^ f(o >> 16 & 255)) << 2 | (r >> 2 & 1 ^ f(o >> 8 & 255)) << 1 | (r >> 3 & 1 ^ f(o >> 0 & 255)) << 0, d = h(i ^ a), l = h(i ^ o), k = c(l, d);
              u = [];
              _iterator5 = _createForOfIteratorHelper2(k);
              _context29.prev = 4;
              _iterator5.s();
            case 6:
              if ((_step5 = _iterator5.n()).done) {
                _context29.next = 24;
                break;
              }
              _c13 = _step5.value;
              _c13.lfsrRollbackWord(d, 0);
              _t24 = _c13.getLfsr();
              _context29.next = 12;
              return compute_seednt16_nt32(i, _t24);
            case 12:
              _c13.setLfsr(_t24), _c13.lfsrWord(i ^ a, 0);
              _o5 = _c13.lfsrWord(0, 0);
              if (!(f(255 & i) == (1 & n ^ _o5 >> 24 & 1))) {
                _context29.next = 22;
                break;
              }
              _context29.t0 = s;
              _context29.next = 18;
              return compute_seednt16_nt32(i, _t24);
            case 18:
              _context29.t1 = _context29.sent;
              _context29.t2 = _context29.t0 == _context29.t1;
              if (!_context29.t2) {
                _context29.next = 22;
                break;
              }
              u.push(new e.b(6).writeUIntBE(_t24, 0, 6));
            case 22:
              _context29.next = 6;
              break;
            case 24:
              _context29.next = 29;
              break;
            case 26:
              _context29.prev = 26;
              _context29.t3 = _context29["catch"](4);
              _iterator5.e(_context29.t3);
            case 29:
              _context29.prev = 29;
              _iterator5.f();
              return _context29.finish(29);
            case 32:
              _context29.t4 = !e._.isNil(u) && u.length > 0;
              if (!_context29.t4) {
                _context29.next = 36;
                break;
              }
              _context29.next = 36;
              return _this28.checkCrackedKey(u);
            case 36:
            case "end":
              return _context29.stop();
          }
        }, _callee29, null, [
          [4, 26, 29, 32]
        ]);
      }))();
    },
    generate_keysStr_3gen: function generate_keysStr_3gen(t, s, a, i) {
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee30() {
        var o, r, n, d, l, _iterator6, _step6, _c14, _a10, _i12;
        return _regeneratorRuntime2().wrap(function _callee30$(_context30) {
          while (1) switch (_context30.prev = _context30.next) {
            case 0:
              o = (i >> 0 & 1 ^ f(a >> 24 & 255)) << 3 | (i >> 1 & 1 ^ f(a >> 16 & 255)) << 2 | (i >> 2 & 1 ^ f(a >> 8 & 255)) << 1 | (i >> 3 & 1 ^ f(a >> 0 & 255)) << 0, r = h(s ^ t), n = h(s ^ a), d = c(n, r);
              l = [];
              _iterator6 = _createForOfIteratorHelper2(d);
              try {
                for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
                  _c14 = _step6.value;
                  _c14.lfsrRollbackWord(r, 0);
                  _a10 = _c14.getLfsr();
                  _c14.setLfsr(_a10), _c14.lfsrWord(s ^ t, 0);
                  _i12 = _c14.lfsrWord(0, 0);
                  f(255 & s) == (1 & o ^ _i12 >> 24 & 1) && l.push(new e.b(6).writeUIntBE(_a10, 0, 6).toString("hex"));
                }
              } catch (err) {
                err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
                _iterator6.e(err);
              } finally {
                _iterator6.f();
              }
              return _context30.abrupt("return", l);
            case 5:
            case "end":
              return _context30.stop();
          }
        }, _callee30);
      }))();
    },
    mfkey32v2: function mfkey32v2(e, t, s) {
      return a.Crypto1.mfkey32v2({
        uid: e,
        nt0: t.nt,
        nr0: t.nr,
        ar0: t.ar,
        nt1: s.nt,
        nr1: s.nr,
        ar1: s.ar
      }).toString("hex");
    },
    generate_keysBuf: function generate_keysBuf(t, s, a, i) {
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee31() {
        var o, r, n, d, l, _iterator7, _step7, _c15, _a11, _i13;
        return _regeneratorRuntime2().wrap(function _callee31$(_context31) {
          while (1) switch (_context31.prev = _context31.next) {
            case 0:
              o = (i >> 0 & 1 ^ f(a >> 24 & 255)) << 3 | (i >> 1 & 1 ^ f(a >> 16 & 255)) << 2 | (i >> 2 & 1 ^ f(a >> 8 & 255)) << 1 | (i >> 3 & 1 ^ f(a >> 0 & 255)) << 0, r = h(s ^ t), n = h(s ^ a), d = c(n, r);
              l = [];
              _iterator7 = _createForOfIteratorHelper2(d);
              try {
                for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
                  _c15 = _step7.value;
                  _c15.lfsrRollbackWord(r, 0);
                  _a11 = _c15.getLfsr();
                  _c15.setLfsr(_a11), _c15.lfsrWord(s ^ t, 0);
                  _i13 = _c15.lfsrWord(0, 0);
                  f(255 & s) == (1 & o ^ _i13 >> 24 & 1) && l.push(new e.b(6).writeUIntBE(_a11, 0, 6));
                }
              } catch (err) {
                err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
                _iterator7.e(err);
              } finally {
                _iterator7.f();
              }
              return _context31.abrupt("return", l);
            case 5:
            case "end":
              return _context31.stop();
          }
        }, _callee31);
      }))();
    },
    compute_seednt16_nt32: function compute_seednt16_nt32(t, s) {
      var a = [0, 8, 9, 4, 6, 11, 1, 15, 12, 5, 2, 13, 10, 14, 3, 7],
        i = [0, 13, 1, 14, 4, 10, 15, 7, 5, 3, 8, 6, 9, 2, 12, 11],
        o = new e.b(6).writeUIntBE(t, 0, 4),
        r = new e.b(2);
      r[0] = o[0], r[1] = o[1];
      var n = r.readUIntBE(0, 2),
        c = 14;
      for (var _e18 = 0; _e18 < c; _e18++) n = p(n);
      var h = 1;
      for (var _f3 = 0; _f3 < 48; _f3 += 8) {
        if (32 == _f3) {
          var d = new e.b(6).writeUIntBE(s, 0, 6);
          (l = new e.b(2))[0] = d[0], l[1] = d[1], s = l.readUIntBE(0, 2), h ? (n ^= a[s >> 0 & 15], n ^= i[s >> 0 >> 4 & 15] << 4) : (n ^= i[s >> 0 & 15], n ^= a[s >> 0 >> 4 & 15] << 4);
        } else if (_f3 > 32) {
          var l;
          d = new e.b(2).writeUIntBE(s, 0, 2);
          (l = new e.b(1))[0] = d[0], s = l.readUIntBE(0, 1), h ? (n ^= a[s >> 0 & 15], n ^= i[s >> 0 >> 4 & 15] << 4) : (n ^= i[s >> 0 & 15], n ^= a[s >> 0 >> 4 & 15] << 4);
        } else h ? (n ^= a[s >> _f3 & 15], n ^= i[s >> _f3 >> 4 & 15] << 4) : (n ^= i[s >> _f3 & 15], n ^= a[s >> _f3 >> 4 & 15] << 4);
        h ^= 1, c += 8;
        for (var _e19 = 0; _e19 < 8; _e19++) n = p(n);
      }
      return n;
    },
    checkSectorsKey: function checkSectorsKey() {
      var t = this.body,
        s = this.sectors_key;
      for (var _e20 = 0; _e20 < 16; _e20++) {
        var _a12 = t[_e20].split("\n")[3];
        if ("00000000" === _a12.substring(12, 20)) s[_e20] = {
          haskeyA: !1,
          haskeyB: !1,
          keyA: "",
          keyB: "",
          loadingA: !1,
          loadingB: !1
        };
        else {
          var _t25 = _a12.substring(0, 12),
            _i14 = _a12.substring(20, 32);
          s[_e20] = {
            haskeyA: !0,
            haskeyB: !0,
            keyA: _t25,
            keyB: _i14,
            loadingA: !1,
            loadingB: !1
          };
        }
      }
      this.cardSectorsKey = e._.cloneDeep(this.sectors_key);
    },
    checkController: function checkController() {
      var e = this.body;
      for (var _t26 = 0; _t26 < 16; _t26++) {
        var _s21 = e[_t26].split("\n"),
          _a13 = _s21[3];
        "00000000" == _a13.substring(12, 20) && (_s21[3] = _a13.substring(0, 12) + "ff078069" + _a13.substring(20, 32), e[_t26] = _s21.join("\n"));
      }
    },
    fillBlock0: function fillBlock0() {
      var t = this.body,
        s = t[0].split("\n");
      var a = !1;
      "00000000" === s[3].substring(12, 20) && (a = !0);
      var i = this.sectors_key[0];
      var o = !1;
      if ((i.haskeyA || i.haskeyB) && (o = !0), !o || o && a) {
        var _a14 = this.card,
          _i15 = e.b.from(_a14.atqa, "hex").reverse().toString("hex"),
          _o6 = _a14.uid,
          r = parseInt(_o6.substring(0, 2), 16) ^ parseInt(_o6.substring(2, 4), 16) ^ parseInt(_o6.substring(4, 6), 16) ^ parseInt(_o6.substring(6, 8), 16),
          _n5 = _o6 + r.toString(16).padStart(2, 0) + _a14.sak + _i15 + "0177a2cc35afa51d";
        s[0] = _n5, t[0] = s.join("\n");
      }
    },
    getCardInfoFromBody: function getCardInfoFromBody() {
      var t = this.body[0].split("\n")[0],
        s = t.substring(0, 8),
        a = t.substring(10, 12),
        i = e.b.from(t.substring(12, 16), "hex").reverse().toString("hex");
      this.card = {
        uid: s,
        sak: a,
        atqa: i,
        ats: ""
      }, this.showCardInfo = {
        uid: s,
        sak: a,
        atqa: i,
        ats: ""
      };
    },
    updateCardShowInfo: function updateCardShowInfo() {
      this.showCardInfo = e._.cloneDeep(this.card);
    }
  }
};
if (!Array) {
  (e.resolveComponent("device-status") + e.resolveComponent("searching") + e.resolveComponent("wd-status-tip") + e.resolveComponent("wd-text") + e.resolveComponent("wd-button") + e.resolveComponent("keys-sector") + e.resolveComponent("uni-data-select") + e.resolveComponent("wd-input") + e.resolveComponent("wd-action-sheet") + e.resolveComponent("wd-icon") + e.resolveComponent("wd-popup") + e.resolveComponent("uni-popup-dialog") + e.resolveComponent("uni-popup") + e.resolveComponent("wd-message-box"))();
}
Math || (function() {
  return "../../components/device-status/device-status.js";
} + function() {
  return "../../components/searching/searching.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-status-tip/wd-status-tip.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-text/wd-text.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-button/wd-button.js";
} + function() {
  return "../../components/keys-sector/keys-sector.js";
} + function() {
  return "../../uni_modules/uni-data-select/components/uni-data-select/uni-data-select.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-input/wd-input.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-action-sheet/wd-action-sheet.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-icon/wd-icon.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-popup/wd-popup.js";
} + function() {
  return "../../uni_modules/uni-popup/components/uni-popup-dialog/uni-popup-dialog.js";
} + function() {
  return "../../uni_modules/uni-popup/components/uni-popup/uni-popup.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-message-box/wd-message-box.js";
})();
var g = e._export_sfc(w, [
  ["render", function(t, s, a, i, o, r) {
    var _this29 = this;
    return e.e({
      a: e.p({
        connected: !0
      }),
      b: r.status == o.R_STATUS.SEARCHING
    }, (r.status, o.R_STATUS.SEARCHING, {}), {
      c: r.status == o.R_STATUS.NOTFOUND
    }, r.status == o.R_STATUS.NOTFOUND ? {
      d: e.p({
        image: "network",
        tip: "未搜索到卡片",
        "url-prefix": "https://chameleonultra.cn/wot-assets/"
      }),
      e: e.p({
        text: "请将卡片翻转至设备背面重试"
      }),
      f: e.p({
        text: "大卡片请缓慢移动，找到感应区"
      }),
      g: e.o(r.retryReading),
      h: e.p({
        block: !0,
        size: "large",
        "custom-class": "btn-read-again"
      })
    } : {}, {
      i: r.status === o.R_STATUS.READED_ID
    }, r.status === o.R_STATUS.READED_ID ? e.e({
      j: e.t$1(r.id_dec),
      k: e.t$1(o.id_hex),
      l: o.readedStatus == o.RD_STATUS.SUCCESS
    }, o.readedStatus == o.RD_STATUS.SUCCESS ? {
      m: e.t$1(o.readedTitle)
    } : {}, {
      n: o.readedStatus == o.RD_STATUS.FAILED
    }, o.readedStatus == o.RD_STATUS.FAILED ? {
      o: e.t$1(o.info)
    } : {}) : {}, {
      p: r.status === o.R_STATUS.READED_HID
    }, r.status === o.R_STATUS.READED_HID ? e.e({
      q: e.t$1(o.HidProxFormatName.get(o.hid.format)),
      r: e.t$1(o.hid.cn),
      s: o.readedStatus == o.RD_STATUS.SUCCESS
    }, o.readedStatus == o.RD_STATUS.SUCCESS ? {
      t: e.t$1(o.readedTitle)
    } : {}, {
      v: o.readedStatus == o.RD_STATUS.FAILED
    }, o.readedStatus == o.RD_STATUS.FAILED ? {
      w: e.t$1(o.info)
    } : {}) : {}, {
      x: r.status === o.R_STATUS.READED_IC
    }, r.status === o.R_STATUS.READED_IC ? e.e({
      y: e.t$1(r.cardType),
      z: e.t$1(o.showCardInfo.sak),
      A: e.t$1(o.showCardInfo.atqa),
      B: e.t$1(o.showCardInfo.uid.toUpperCase()),
      C: o.readedStatus == o.RD_STATUS.READING
    }, o.readedStatus == o.RD_STATUS.READING ? {
      D: e.t$1(o.info)
    } : {}, {
      E: o.readedStatus == o.RD_STATUS.SUCCESS
    }, o.readedStatus == o.RD_STATUS.SUCCESS ? {
      F: e.t$1(o.readedTitle)
    } : {}, {
      G: o.readedStatus == o.RD_STATUS.FAILED
    }, o.readedStatus == o.RD_STATUS.FAILED ? {
      H: e.t$1(o.info)
    } : {}, {
      I: o.readedStatus == o.RD_STATUS.NOTSUPPORT
    }, (o.readedStatus, o.RD_STATUS.NOTSUPPORT, {}), {
      J: e.p({
        sectors_key: o.sectors_key
      })
    }) : {}, {
      K: o.showStopCrack
    }, o.showStopCrack ? {
      L: e.p({
        size: "large",
        loading: o.doneCrackLoading,
        disabled: o.doneCrackLoading
      }),
      M: e.o(function() {
        return r.stopCrack && r.stopCrack.apply(r, arguments);
      })
    } : {}, {
      N: o.showInterrupt
    }, o.showInterrupt ? {
      O: e.o(function() {
        return r.retryReading && r.retryReading.apply(r, arguments);
      })
    } : {}, {
      P: o.showAction
    }, o.showAction ? e.e({
      Q: o.showMoreCrackBtn
    }, o.showMoreCrackBtn ? {
      R: e.o(function(e) {
        return _this29.showMoreCrackPopup = !0;
      }),
      S: e.p({
        type: "text",
        "custom-class": "format-btn",
        loading: o.formatLoading,
        disabled: o.formatLoading
      })
    } : {}, {
      T: r.showFormat
    }, r.showFormat ? {
      U: e.o(r.formatCard),
      V: e.p({
        type: "text",
        "custom-class": "format-btn",
        loading: o.formatLoading,
        disabled: o.formatLoading
      })
    } : {}, {
      W: e.o(function(e) {
        return o.currentSlot = e;
      }),
      X: e.p({
        localdata: o.slotRange,
        mode: "none",
        align: "center",
        placement: "top",
        clear: !1,
        modelValue: o.currentSlot
      }),
      Y: e.o(r.writeToCU),
      Z: e.p({
        "custom-class": "writeCU",
        size: "large",
        loading: o.writeCULoading,
        disabled: o.writeCardLoading
      }),
      aa: e.o(r.openSavePopup),
      ab: e.p({
        size: "large",
        plain: !0
      }),
      ac: e.o(r.writeCard),
      ad: e.p({
        "custom-class": "btn-card",
        size: "large",
        loading: o.writeCardLoading,
        disabled: o.writeCULoading
      })
    }) : {}, {
      ae: e.o(function(e) {
        return o.cardName = e;
      }),
      af: e.p({
        type: "text",
        size: "large",
        placeholder: "请输入卡片名称",
        clearable: !0,
        maxlength: 20,
        modelValue: o.cardName
      }),
      ag: e.o(r.saveCard),
      ah: e.p({
        block: !0,
        size: "large",
        "custom-class": "save-card"
      }),
      ai: e.o(function(e) {
        return o.showSavePopup = e;
      }),
      aj: e.p({
        title: "保存卡片",
        modelValue: o.showSavePopup
      }),
      ak: e.p({
        text: "继续破解",
        color: "black",
        bold: !0,
        size: "34rpx"
      }),
      al: e.o(function(e) {
        return _this29.showMoreCrackPopup = !1;
      }),
      am: e.p({
        name: "close",
        size: "22px"
      }),
      an: e.o(r.crack_2cards_info),
      ao: e.p({
        size: "large"
      }),
      ap: e.o(r.sniff_action),
      aq: e.p({
        size: "large"
      }),
      ar: e.o(function(e) {
        return o.showMoreCrackPopup = e;
      }),
      as: e.p({
        "custom-style": "border-radius:32rpx 32rpx 0 0;",
        position: "bottom",
        modelValue: o.showMoreCrackPopup
      }),
      at: e.o(function(e) {
        return o.sniffSlot = e;
      }),
      av: e.p({
        localdata: o.slotRange,
        mode: "underline",
        align: "center",
        placement: "top",
        clear: !1,
        modelValue: o.sniffSlot
      }),
      aw: e.o(r.confirmSniff),
      ax: e.p({
        title: "侦测破解",
        type: "info"
      }),
      ay: e.sr("sniffPopup", "09ab5a56-22"),
      az: e.p({
        type: "dialog"
      })
    });
  }]
]);
wx.createPage(g);