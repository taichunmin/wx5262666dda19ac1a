var _regeneratorRuntime2 = require("../../@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("../../@babel/runtime/helpers/asyncToGenerator");
var e = require("../../common/vendor.js"),
  t = require("../../common/chameleon-ultra.js/ChameleonUltra.js");
require("../../common/chameleon-ultra.js/enums.js");
var o = require("../../common/utils.js"),
  n = require("../../common/webble.js"),
  s = require("../../common/chameleon-ultra.js/plugin/WebserialAdapter.js"),
  a = require("../../common/chameleon-ultra.js/plugin/DfuZip.js"),
  c = e.tr.importObject("ext-storage-co"),
  i = new t.ChameleonUltra(),
  l = {
    data: function data() {
      return {
        connected: !1,
        showConnectPopup: !1,
        showProgress: !1,
        progressText: "",
        progress: 0,
        slotRange: [o.SLOT_TYPE_ARRAY, o.SLOT_ARRAY1],
        currentSlot: [2, 0],
        enabledSlots: [],
        zeroSlot: !1,
        lastColumnIndex: null
      };
    },
    onLoad: function onLoad() {
      var _this = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee2() {
        return _regeneratorRuntime2().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              "web" === e.index.getSystemInfoSync().uniPlatform ? i.use(new s.WebserialAdapter()) : i.use(new n.WebbleAdapter()), getApp().globalData.ultra = i, o.checkAuth("mp-weixin").then(function() {
                _this.searchDevice();
              }), e.index.onBLEConnectionStateChange( /*#__PURE__*/ function() {
                var _ref = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee(e) {
                  var t;
                  return _regeneratorRuntime2().wrap(function _callee$(_context) {
                    while (1) switch (_context.prev = _context.next) {
                      case 0:
                        _context.t0 = e.deviceId === (null == (t = null == i ? void 0 : i.port) ? void 0 : t.deviceId) && !1 === e.connected;
                        if (!_context.t0) {
                          _context.next = 7;
                          break;
                        }
                        console.log("device disconnect");
                        _context.next = 5;
                        return i.disconnect(new Error("WebBLE server disconnected"));
                      case 5:
                        _this.connected = !1;
                        _this.searchDevice();
                      case 7:
                      case "end":
                        return _context.stop();
                    }
                  }, _callee);
                }));
                return function(_x) {
                  return _ref.apply(this, arguments);
                };
              }());
            case 1:
            case "end":
              return _context2.stop();
          }
        }, _callee2);
      }))();
    },
    onShow: function onShow() {
      getApp().globalData.currentTabbar = 0;
      var t = getApp().globalData.ultra;
      this.connected && !(null == t ? void 0 : t.isConnected()) ? (this.connected = !1, this.searchDevice()) : !this.connected && (null == t ? void 0 : t.isConnected()) ? (e.index.hideTabBar({
        animation: !0
      }), this.showConnectPopup = !0) : (null == t ? void 0 : t.isConnected()) && this.updataSlots();
    },
    onPullDownRefresh: function onPullDownRefresh() {
      var _this2 = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee3() {
        return _regeneratorRuntime2().wrap(function _callee3$(_context3) {
          while (1) switch (_context3.prev = _context3.next) {
            case 0:
              _context3.prev = 0;
              _context3.next = 3;
              return _this2.searchDevice();
            case 3:
              _context3.prev = 3;
              e.index.stopPullDownRefresh();
              return _context3.finish(3);
            case 6:
            case "end":
              return _context3.stop();
          }
        }, _callee3, null, [
          [0, , 3, 6]
        ]);
      }))();
    },
    methods: {
      searchDevice: function searchDevice() {
        var _this3 = this;
        return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee4() {
          var t;
          return _regeneratorRuntime2().wrap(function _callee4$(_context4) {
            while (1) switch (_context4.prev = _context4.next) {
              case 0:
                if (!(!0 === _this3.connecting)) {
                  _context4.next = 2;
                  break;
                }
                return _context4.abrupt("return", void e.index.showToast({
                  title: "搜索设备中",
                  icon: "loading"
                }));
              case 2:
                _this3.connecting = !0;
                t = getApp().globalData.ultra;
              case 4:
                if (!t.isConnected()) {
                  _context4.next = 7;
                  break;
                }
                0 == getApp().globalData.currentTabbar && (_this3.connected ? e.index.showToast({
                  title: "设备已连接",
                  icon: "none"
                }) : (e.index.hideTabBar({
                  animation: !0
                }), _this3.showConnectPopup = !0));
                return _context4.abrupt("break", 19);
              case 7:
                _context4.prev = 7;
                _context4.next = 10;
                return t.connect();
              case 10:
                _context4.next = 17;
                break;
              case 12:
                _context4.prev = 12;
                _context4.t0 = _context4["catch"](7);
                _context4.next = 16;
                return o.sleep(100);
              case 16:
                return _context4.abrupt("continue", 17);
              case 17:
                _context4.next = 4;
                break;
              case 19:
                _this3.connecting = !1;
              case 20:
              case "end":
                return _context4.stop();
            }
          }, _callee4, null, [
            [7, 12]
          ]);
        }))();
      },
      disconnect: function disconnect() {
        var e;
        null == (e = getApp().globalData.ultra) || e.disconnect(), this.connected = !1;
      },
      connectDevice: function connectDevice() {
        var _this4 = this;
        return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee5() {
          return _regeneratorRuntime2().wrap(function _callee5$(_context5) {
            while (1) switch (_context5.prev = _context5.next) {
              case 0:
                _this4.showConnectPopup = !1;
                _this4.connected = !0;
                e.index.showTabBar({
                  animation: !0
                });
                _context5.next = 5;
                return _this4.checkDFU();
              case 5:
                _context5.next = 7;
                return _this4.updataSlots();
              case 7:
              case "end":
                return _context5.stop();
            }
          }, _callee5);
        }))();
      },
      closePopup: function closePopup() {
        var t;
        null == (t = getApp().globalData.ultra) || t.disconnect(), this.showConnectPopup = !1, e.index.showTabBar({
          animation: !0
        });
      },
      check_update: function check_update() {
        var t = e.index.getDeviceInfo();
        t.platform.includes("android") || t.platform.includes("ios") || console.error("ERR.您的设备无法连接蓝牙");
        var o = e.index.getUpdateManager();
        o.onCheckForUpdate(function(e) {}), o.onUpdateReady(function(e) {
          o.applyUpdate();
        }), o.onUpdateFailed(function(e) {});
      },
      checkDFU: function checkDFU() {
        var _this5 = this;
        return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee6() {
          var t, o, _n, _t, _s, _i, _l;
          return _regeneratorRuntime2().wrap(function _callee6$(_context6) {
            while (1) switch (_context6.prev = _context6.next) {
              case 0:
                t = getApp().globalData.ultra;
                if (t.isDfu()) {
                  _context6.next = 3;
                  break;
                }
                return _context6.abrupt("return");
              case 3:
                _this5.progressText = "更新设备中，请稍等", _this5.showProgress = !0;
                o = function o(_ref2) {
                  var t = _ref2.func,
                    o = _ref2.offset,
                    n = _ref2.size,
                    s = _ref2.type;
                  "dfuUpdateObject" === t && 2 === s && (_this5.progress = e._.round(n > 0 ? o / n * 100 : 0, 1));
                };
                _context6.prev = 5;
                _n = e.index.getStorageSync("updateFirmwareID");
                if (!(!_n.length > 0)) {
                  _context6.next = 12;
                  break;
                }
                _t = e.tr.databaseForJQL();
                _context6.next = 11;
                return _t.collection("firmwares").get();
              case 11:
                _n = _context6.sent.data[0].file_id;
              case 12:
                _this5.progressText = "下载固件中...";
                _context6.next = 15;
                return c.downloadFile(_n);
              case 15:
                _s = _context6.sent.fileContent;
                if (_s) {
                  _context6.next = 18;
                  break;
                }
                throw new Error("file not exist!");
              case 18:
                _i = new a.DfuZip(new e.b(_s.data));
                _context6.next = 21;
                return _i.getAppImage();
              case 21:
                _l = _context6.sent;
                if (t.isDfu()) {
                  _context6.next = 24;
                  break;
                }
                throw new Error("Device is not in DFU mode");
              case 24:
                t.emitter.on("progress", o);
                _this5.progressText = "更新中，请勿操作";
                _context6.next = 28;
                return t.dfuUpdateImage(_l);
              case 28:
                _context6.next = 30;
                return t.disconnect();
              case 30:
                e.index.reLaunch({
                  url: "/pages/index/index"
                });
                _context6.next = 36;
                break;
              case 33:
                _context6.prev = 33;
                _context6.t0 = _context6["catch"](5);
                e.index.showToast({
                  title: _context6.t0,
                  icon: "none"
                });
              case 36:
                _context6.prev = 36;
                t.emitter.removeListener("progress", o), _this5.showProgress = !1;
                return _context6.finish(36);
              case 39:
              case "end":
                return _context6.stop();
            }
          }, _callee6, null, [
            [5, 33, 36, 39]
          ]);
        }))();
      },
      updataSlots: function updataSlots() {
        var _this6 = this;
        return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee7() {
          var e, t;
          return _regeneratorRuntime2().wrap(function _callee7$(_context7) {
            while (1) switch (_context7.prev = _context7.next) {
              case 0:
                e = getApp().globalData.ultra;
                _context7.prev = 1;
                _context7.next = 4;
                return e.cmdSlotGetIsEnable();
              case 4:
                _this6.enabledSlots = _context7.sent;
                t = _this6.enabledSlots.some(function(e) {
                  return e.hf || e.lf;
                });
                _this6.zeroSlot = !t;
                _context7.next = 12;
                break;
              case 9:
                _context7.prev = 9;
                _context7.t0 = _context7["catch"](1);
                console.log("获取卡槽状态失败： ", _context7.t0.message);
              case 12:
              case "end":
                return _context7.stop();
            }
          }, _callee7, null, [
            [1, 9]
          ]);
        }))();
      },
      columnChange: function columnChange(e) {
        var t = e.getColumnIndex(0);
        if (t === this.lastColumnIndex) return;
        var o = this.enabledSlots,
          n = this.slotRange[1];
        0 === t ? o.map(function(e, t) {
          n[t].disabled = !e.hf;
        }) : o.map(function(e, t) {
          n[t].disabled = !e.lf;
        }), this.lastColumnIndex = t;
      }
    }
  };
if (!Array) {
  (e.resolveComponent("device-status") + e.resolveComponent("wd-text") + e.resolveComponent("wd-button") + e.resolveComponent("wd-picker") + e.resolveComponent("searching-canvas") + e.resolveComponent("wd-img") + e.resolveComponent("wd-action-sheet") + e.resolveComponent("wd-circle") + e.resolveComponent("wd-popup"))();
}
Math || (function() {
  return "../../components/device-status/device-status.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-text/wd-text.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-button/wd-button.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-picker/wd-picker.js";
} + function() {
  return "../../components/searching-canvas/searching-canvas.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-img/wd-img.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-action-sheet/wd-action-sheet.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-circle/wd-circle.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-popup/wd-popup.js";
})();
var r = e._export_sfc(l, [
  ["render", function(t, o, n, s, a, c) {
    return e.e({
      a: e.p({
        connected: a.connected
      }),
      b: a.connected
    }, a.connected ? {
      c: e.p({
        text: "ChameleonUltra",
        color: "black",
        bold: !0
      }),
      d: e.o(c.disconnect),
      e: e.p({
        icon: "link-unlink",
        plain: !0,
        type: "warning",
        size: "small",
        "custom-class": "btn-disconnect"
      }),
      f: e.t$1(a.zeroSlot ? "空" : a.currentSlot[1] + 1),
      g: e.p({
        "custom-class": "btn-slot",
        plain: !0,
        size: "small",
        icon: "chevron-down-circle",
        type: 1 === a.currentSlot[0] ? "primary" : "success"
      }),
      h: e.o(function(e) {
        return a.currentSlot = e;
      }),
      i: e.p({
        "custom-class": "select-slot",
        columns: a.slotRange,
        size: "large",
        "use-default-slot": !0,
        "root-portal": !0,
        "column-change": c.columnChange,
        modelValue: a.currentSlot
      }),
      j: e.o(function(t) {
        return e.index.navigateTo({
          url: "/subPackage/reading/index?slot=" + a.currentSlot[1] + "&type=" + a.currentSlot[0]
        });
      }),
      k: e.p({
        "custom-class": "btn-readslot",
        size: "large",
        disabled: a.zeroSlot
      }),
      l: e.o(function(t) {
        return e.index.navigateTo({
          url: "/subPackage/reading/index"
        });
      }),
      m: e.p({
        "custom-class": "btn-read",
        size: "large"
      })
    } : e.e({
      n: !a.showConnectPopup
    }, (a.showConnectPopup, {}), {
      o: e.p({
        text: "1. 唤醒变色龙"
      }),
      p: e.p({
        text: "2. 打开手机蓝牙和位置信息或定位服务"
      }),
      q: e.p({
        text: "3. 确保微信取得了蓝牙和定位权限"
      })
    }), {
      r: e.p({
        width: 100,
        height: 186,
        src: "https://chameleonultra.cn/images/ultra.png"
      }),
      s: e.p({
        text: "Chameleon Ultra",
        color: "black",
        bold: !0
      }),
      t: e.o(c.connectDevice),
      v: e.p({
        size: "large",
        "custom-class": "btn-connect"
      }),
      w: e.o(c.closePopup),
      x: e.o(function(e) {
        return a.showConnectPopup = e;
      }),
      y: e.p({
        title: "发现设备",
        modelValue: a.showConnectPopup
      }),
      z: e.o(function(e) {
        return a.progress = e;
      }),
      A: e.p({
        text: String(a.progress),
        size: 80,
        modelValue: a.progress
      }),
      B: e.p({
        "custom-class": "progress-text",
        text: a.progressText
      }),
      C: e.o(function(e) {
        return a.showProgress = e;
      }),
      D: e.p({
        "close-on-click-modal": !1,
        "custom-style": "border-radius:32rpx;",
        modelValue: a.showProgress
      })
    });
  }]
]);
wx.createPage(r);