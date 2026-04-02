var _regeneratorRuntime2 = require("../../@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("../../@babel/runtime/helpers/asyncToGenerator");
var e = require("../../common/vendor.js"),
  t = require("../../common/utils.js");
require("../../common/chameleon-ultra.js/ChameleonUltra.js");
var o = require("../../common/chameleon-ultra.js/enums.js"),
  s = require("../../uni_modules/wot-design-uni/components/wd-message-box/index.js");
require("../../uni_modules/wot-design-uni/components/wd-cell-group/types.js"), require("../../uni_modules/wot-design-uni/locale/index.js"), require("../../uni_modules/wot-design-uni/dayjs/index.js");
var n = {
  setup: function setup() {
    return {
      message: s.useMessage()
    };
  },
  data: function data() {
    return {
      connected: !0,
      card: null,
      swiperList: ["https://chameleonultra.cn/images/phone1.jpg", "https://chameleonultra.cn/images/phone2.jpg", "https://chameleonultra.cn/images/phone3.jpg"],
      current: 0,
      activeStep: 0,
      currentSlot: 7,
      slotRange: t.SLOT_ARRAY,
      loadingEmu: !1,
      loadingWrite: !1,
      keys: t.WELL_KNOWN_KEYS
    };
  },
  onLoad: function onLoad(t) {
    var o = t.cardID,
      s = e.index.getStorageSync("cards");
    this.card = s[o];
    getApp().globalData.ultra.isConnected() || (this.connected = !1);
  },
  methods: {
    tabChange: function tabChange(e) {
      this.activeStep = e.index;
    },
    emuCard: function emuCard() {
      var _this = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee() {
        var t, s, n, _a;
        return _regeneratorRuntime2().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              _this.loadingEmu = !0;
              t = getApp().globalData.ultra, s = _this.card, n = s.body;
              _context.prev = 2;
              _context.next = 5;
              return t.slotChangeTagTypeAndActive(_this.currentSlot, o.TagType.MIFARE_1024, null);
            case 5:
              _context.next = 7;
              return t.cmdHf14aSetAntiCollData({
                atqa: e.b.fromHexString(s.atqa).reverse(),
                ats: e.b.fromHexString(s.ats),
                sak: e.b.fromHexString(s.sak),
                uid: e.b.fromHexString(s.uid)
              });
            case 7:
              _a = e.b.fromHexString(n[0]);
              _context.next = 10;
              return t.cmdMf1EmuWriteBlock(0, _a);
            case 10:
              _this.activeStep = 1;
              _context.next = 16;
              break;
            case 13:
              _context.prev = 13;
              _context.t0 = _context["catch"](2);
              e.index.showToast({
                title: "模拟错误：" + _context.t0,
                icon: "none"
              });
            case 16:
              _context.prev = 16;
              _context.t1 = t.isConnected();
              if (!_context.t1) {
                _context.next = 23;
                break;
              }
              _context.next = 21;
              return t.cmdChangeDeviceMode(o.DeviceMode.TAG);
            case 21:
              _context.next = 23;
              return t.cmdSlotSetActive(_this.currentSlot);
            case 23:
              _this.loadingEmu = !1;
              return _context.finish(16);
            case 25:
            case "end":
              return _context.stop();
          }
        }, _callee, null, [
          [2, 13, 16, 25]
        ]);
      }))();
    },
    doneEmu: function doneEmu() {
      this.activeStep = 2;
    },
    writeAction: function writeAction() {
      var _this2 = this;
      this.message.alert({
        msg: "即将弹出卡包页面，请勿退出；等待变色龙灯光闪烁完毕，可以切换回当前页面",
        title: "提示"
      }).then(function() {
        _this2.writeData();
      });
    },
    writeAgain: function writeAgain(t, s, n) {
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee2() {
        var a, i, c, _e, r;
        return _regeneratorRuntime2().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              a = getApp().globalData.ultra, i = [], c = e.b.from("ffffffffffff", "hex");
              _e = 0;
            case 2:
              if (!(_e < t.length)) {
                _context2.next = 29;
                break;
              }
              r = t[_e];
              if (!((r + 1) % 4 != 0 || n[r - 1] && n[r - 2] && n[r - 3])) {
                _context2.next = 25;
                break;
              }
              _context2.prev = 5;
              _context2.next = 8;
              return a.cmdMf1WriteBlock({
                block: r,
                keyType: o.Mf1KeyType.KEY_A,
                key: c,
                data: s[r]
              });
            case 8:
              n[r] = !0;
              return _context2.abrupt("continue", 26);
            case 12:
              _context2.prev = 12;
              _context2.t0 = _context2["catch"](5);
              console.log("block: ", r, _context2.t0);
            case 15:
              _context2.prev = 15;
              _context2.next = 18;
              return a.cmdMf1WriteBlock({
                block: r,
                keyType: o.Mf1KeyType.KEY_B,
                key: c,
                data: s[r]
              });
            case 18:
              _context2.next = 23;
              break;
            case 20:
              _context2.prev = 20;
              _context2.t1 = _context2["catch"](15);
              console.log("block: ", r, _context2.t1), i.push(r);
            case 23:
              _context2.next = 26;
              break;
            case 25:
              console.log("block: ", r, "控制块不写"), i.push(t[_e]);
            case 26:
              _e++;
              _context2.next = 2;
              break;
            case 29:
              return _context2.abrupt("return", i);
            case 30:
            case "end":
              return _context2.stop();
          }
        }, _callee2, null, [
          [5, 12],
          [15, 20]
        ]);
      }))();
    },
    writeData: function writeData() {
      var _this3 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee3() {
        var t, s, n, a, i, r, d, u, m, _a2, c, _i, _r, _d, _e2, p, _e3, _t;
        return _regeneratorRuntime2().wrap(function _callee3$(_context3) {
          while (1) switch (_context3.prev = _context3.next) {
            case 0:
              _this3.loadingWrite = !0;
              t = getApp().globalData.ultra;
              s = [];
              n = {}, a = _this3.card, i = a.body;
              _context3.prev = 4;
              d = 0;
            case 6:
              _context3.prev = 6;
              _context3.t0 = e._;
              _context3.next = 10;
              return t.cmdHf14aScan();
            case 10:
              _context3.t1 = _context3.sent;
              r = _context3.t0.first.call(_context3.t0, _context3.t1);
              return _context3.abrupt("break", 21);
            case 15:
              _context3.prev = 15;
              _context3.t2 = _context3["catch"](6);
            case 17:
              if (!(d++, d > 10)) {
                _context3.next = 19;
                break;
              }
              throw new Error("not found");
            case 19:
              _context3.next = 6;
              break;
            case 21:
              if (!(r.uid.toString("hex") !== a.uid)) {
                _context3.next = 23;
                break;
              }
              throw new Error("wrong card");
            case 23:
              e.index.showLoading({
                title: "写入中"
              });
              u = e.b.from("ffffffffffff", "hex"), m = new Array(64).fill(!1);
              _a2 = 0;
            case 26:
              if (!(_a2 < 16)) {
                _context3.next = 70;
                break;
              }
              c = i[_a2].split("\n");
              _i = 0;
            case 29:
              if (!(_i < 4)) {
                _context3.next = 67;
                break;
              }
              if (!(0 === _a2 && 0 === _i)) {
                _context3.next = 33;
                break;
              }
              m[0] = !0;
              return _context3.abrupt("continue", 64);
            case 33:
              _r = c[_i];
              if (!(3 === _i && "ffffffffffffff078069ffffffffffff" === _r)) {
                _context3.next = 36;
                break;
              }
              return _context3.abrupt("continue", 64);
            case 36:
              if (!("00000000000000000000000000000000" === _r)) {
                _context3.next = 39;
                break;
              }
              m[4 * _a2 + _i] = !0;
              return _context3.abrupt("continue", 64);
            case 39:
              _d = e.b.from(_r, "hex");
              if (!(3 === _i)) {
                _context3.next = 45;
                break;
              }
              _e2 = 4 * _a2;
              if (!(!m[_e2] || !m[_e2 + 1] || !m[_e2 + 2])) {
                _context3.next = 45;
                break;
              }
              console.log("block:", 4 * _a2 + _i, "跳过控制块"), s.push(4 * _a2 + _i), n[4 * _a2 + _i] = _d;
              return _context3.abrupt("continue", 64);
            case 45:
              _context3.prev = 45;
              _context3.next = 48;
              return t.cmdMf1WriteBlock({
                block: 4 * _a2 + _i,
                keyType: o.Mf1KeyType.KEY_A,
                key: u,
                data: _d
              });
            case 48:
              m[4 * _a2 + _i] = !0;
              return _context3.abrupt("continue", 64);
            case 52:
              _context3.prev = 52;
              _context3.t3 = _context3["catch"](45);
              console.log("block:", 4 * _a2 + _i, _context3.t3);
            case 55:
              _context3.prev = 55;
              _context3.next = 58;
              return t.cmdMf1WriteBlock({
                block: 4 * _a2 + _i,
                keyType: o.Mf1KeyType.KEY_B,
                key: u,
                data: _d
              });
            case 58:
              m[4 * _a2 + _i] = !0;
              _context3.next = 64;
              break;
            case 61:
              _context3.prev = 61;
              _context3.t4 = _context3["catch"](55);
              console.log("block:", 4 * _a2 + _i, _context3.t4), s.push(4 * _a2 + _i), n[4 * _a2 + _i] = _d;
            case 64:
              _i++;
              _context3.next = 29;
              break;
            case 67:
              _a2++;
              _context3.next = 26;
              break;
            case 70:
              if (!(0 === s.length)) {
                _context3.next = 74;
                break;
              }
              p = "写入成功, 现在可以去刷手机/手环试试啦";
              _context3.next = 87;
              break;
            case 74:
              _t = 0;
            case 75:
              _context3.next = 77;
              return _this3.writeAgain(s, n, m);
            case 77:
              _e3 = _context3.sent;
              if (!(0 === _e3.length)) {
                _context3.next = 81;
                break;
              }
              p = "写入成功, 现在可以去刷手机/手环试试啦";
              return _context3.abrupt("break", 87);
            case 81:
              if (!(_t++, _t > 7)) {
                _context3.next = 84;
                break;
              }
              p = "块" + s.join(",") + "写入失败";
              return _context3.abrupt("break", 87);
            case 84:
              s = _e3;
            case 85:
              _context3.next = 75;
              break;
            case 87:
              _this3.message.alert(p);
              _context3.next = 93;
              break;
            case 90:
              _context3.prev = 90;
              _context3.t5 = _context3["catch"](4);
              "not found" == _context3.t5.message ? _this3.message.alert({
                msg: "变色龙灯光面贴在手机感应区",
                title: "未发现手机"
              }) : "wrong card" == _context3.t5.message ? _this3.message.alert({
                msg: "检查卡片是否设置为默认卡",
                title: "卡片错误"
              }) : "need crack" == _context3.t5.message ? _this3.message.alert({
                msg: "请删除当前卡片，重新复制卡号",
                title: "手机扇区加密"
              }) : "HF tag not found error" == _context3.t5.message ? _this3.message.alert({
                msg: "请将变色龙灯光面贴在手机NFC感应区域，再次写入尝试",
                title: "写入中断"
              }) : _this3.message.alert({
                msg: _context3.t5.message,
                title: "写入错误"
              });
            case 93:
              _context3.prev = 93;
              e.index.hideLoading(), _this3.loadingWrite = !1;
              return _context3.finish(93);
            case 96:
            case "end":
              return _context3.stop();
          }
        }, _callee3, null, [
          [4, 90, 93, 96],
          [6, 15],
          [45, 52],
          [55, 61]
        ]);
      }))();
    }
  }
};
if (!Array) {
  (e.resolveComponent("device-status") + e.resolveComponent("wd-swiper") + e.resolveComponent("wd-text") + e.resolveComponent("wd-tab") + e.resolveComponent("wd-tabs") + e.resolveComponent("uni-data-select") + e.resolveComponent("wd-button") + e.resolveComponent("wd-message-box"))();
}
Math || (function() {
  return "../../components/device-status/device-status.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-swiper/wd-swiper.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-text/wd-text.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-tab/wd-tab.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-tabs/wd-tabs.js";
} + function() {
  return "../../uni_modules/uni-data-select/components/uni-data-select/uni-data-select.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-button/wd-button.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-message-box/wd-message-box.js";
})();
var a = e._export_sfc(n, [
  ["render", function(t, o, s, n, a, i) {
    return e.e({
      a: e.p({
        connected: a.connected
      }),
      b: e.o(function(e) {
        return a.activeStep = e;
      }),
      c: e.p({
        list: a.swiperList,
        autoplay: !1,
        indicator: !1,
        loop: !1,
        current: a.activeStep
      }),
      d: e.p({
        "custom-class": "title",
        bold: !0,
        color: "black",
        size: "34rpx",
        text: "选择卡槽模拟卡号"
      }),
      e: e.p({
        "custom-class": "content",
        text: "选择一个变色龙卡槽，模拟卡片卡号"
      }),
      f: e.p({
        "custom-class": "content",
        text: "该卡槽内数据会清空，请备份好数据"
      }),
      g: e.p({
        title: "步骤1"
      }),
      h: e.p({
        "custom-class": "title",
        bold: !0,
        color: "black",
        size: "34rpx",
        text: "手机/手环模拟卡号"
      }),
      i: e.p({
        "custom-class": "content",
        text: "手机手环NFC添加实体门卡, 贴近变色龙复制卡号"
      }),
      j: e.p({
        "custom-class": "content",
        text: "复制完成后将卡片设置为默认卡"
      }),
      k: e.p({
        title: "步骤2"
      }),
      l: e.p({
        "custom-class": "title",
        bold: !0,
        color: "black",
        size: "34rpx",
        text: "写入数据"
      }),
      m: e.p({
        "custom-class": "content",
        text: "手机贴近变色龙, 点击写入数据"
      }),
      n: e.p({
        title: "步骤3"
      }),
      o: e.o(i.tabChange),
      p: e.o(function(e) {
        return a.activeStep = e;
      }),
      q: e.p({
        animated: !0,
        swipeable: !0,
        modelValue: a.activeStep
      }),
      r: 0 === a.activeStep
    }, 0 === a.activeStep ? {
      s: e.o(function(e) {
        return a.currentSlot = e;
      }),
      t: e.p({
        localdata: a.slotRange,
        mode: "none",
        align: "center",
        placement: "top",
        clear: !1,
        modelValue: a.currentSlot
      }),
      v: e.o(i.emuCard),
      w: e.p({
        "custom-class": "btn-readslot",
        loading: a.loadingEmu,
        size: "large"
      })
    } : {}, {
      x: 1 === a.activeStep
    }, 1 === a.activeStep ? {
      y: e.o(i.doneEmu),
      z: e.p({
        "custom-class": "write-data",
        size: "large"
      })
    } : {}, {
      A: 2 === a.activeStep
    }, 2 === a.activeStep ? {
      B: e.o(i.writeAction),
      C: e.p({
        "custom-class": "write-data",
        size: "large",
        loading: a.loadingWrite
      })
    } : {});
  }]
]);
wx.createPage(a);