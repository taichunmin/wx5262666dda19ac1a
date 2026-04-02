var _objectSpread2 = require("../../@babel/runtime/helpers/objectSpread2");
var _regeneratorRuntime2 = require("../../@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("../../@babel/runtime/helpers/asyncToGenerator");
require("../../@babel/runtime/helpers/Objectvalues");
var e = require("../../common/vendor.js"),
  t = require("../../common/utils.js");
require("../../common/chameleon-ultra.js/ChameleonUltra.js");
var s = require("../../common/chameleon-ultra.js/enums.js"),
  o = require("../../common/chameleon-ultra.js/plugin/DfuZip.js"),
  n = require("../../uni_modules/wot-design-uni/components/wd-message-box/index.js");
require("../../uni_modules/wot-design-uni/components/wd-cell-group/types.js"), require("../../uni_modules/wot-design-uni/locale/index.js"), require("../../uni_modules/wot-design-uni/dayjs/index.js");
var i = require("../../common/ultra-utils.js"),
  a = require("../../common/enums.js"),
  c = require("../../common/assets.js"),
  l = e.tr.importObject("ext-storage-co"),
  d = {
    setup: function setup() {
      return {
        message: n.useMessage(),
        slotMessage: n.useMessage("slot-setting-box")
      };
    },
    data: function data() {
      return {
        connected: !1,
        FreqType: s.FreqType,
        ButtonType: s.ButtonType,
        devices: [],
        updateLock: !1,
        currentDevice: null,
        backupName: "",
        showBackup: !1,
        loadingBackup: !1,
        loadingFactory: !1,
        loadingRestore: !1,
        hfInput: "",
        lfInput: "",
        hfChecked: !1,
        lfChecked: !1,
        index: 0,
        deviceInfo: a.defaultDeviceInfo,
        showSetting: !1,
        animationList: Object.values(t.animationMap),
        buttonList: Object.values(t.buttonList),
        file_id: null,
        progress: 0,
        showProgress: !1,
        progressText: ""
      };
    },
    onLoad: function onLoad() {},
    onShow: function onShow() {
      var e;
      getApp().globalData.currentTabbar = 1, (null == (e = getApp().globalData.ultra) ? void 0 : e.isConnected()) ? (this.connected = !0, this.updateDevice()) : this.connected = !1;
    },
    onPullDownRefresh: function onPullDownRefresh() {
      var _this = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee() {
        var t;
        return _regeneratorRuntime2().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              t = getApp().globalData.ultra;
              if (!(null == t ? void 0 : t.isConnected())) {
                _context.next = 7;
                break;
              }
              _context.next = 4;
              return _this.updateDevice();
            case 4:
              e.index.showToast({
                title: "更新完成",
                icon: "none"
              });
              _context.next = 8;
              break;
            case 7:
              e.index.showToast({
                title: "设备未连接",
                icon: "none"
              });
            case 8:
              e.index.stopPullDownRefresh();
            case 9:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }))();
    },
    computed: {
      hfColor: function hfColor() {
        return this.hfChecked ? "green" : "grey";
      },
      lfColor: function lfColor() {
        return this.lfChecked ? "blue" : "grey";
      },
      enabledSlots: function enabledSlots() {
        return this.deviceInfo.enabledSlots;
      },
      freqNames: function freqNames() {
        return this.deviceInfo.freqNames;
      },
      currentAnimation: function currentAnimation() {
        return t.animationMap[this.deviceInfo.animationMode];
      },
      pressAText: function pressAText() {
        return this.buttonList[this.deviceInfo.pressA];
      },
      pressBText: function pressBText() {
        return this.buttonList[this.deviceInfo.pressB];
      },
      longPressAText: function longPressAText() {
        return this.buttonList[this.deviceInfo.longPressA];
      },
      longPressBText: function longPressBText() {
        return this.buttonList[this.deviceInfo.longPressB];
      }
    },
    methods: {
      updateDevice: function updateDevice() {
        var _this2 = this;
        return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee2() {
          var _t;
          return _regeneratorRuntime2().wrap(function _callee2$(_context2) {
            while (1) switch (_context2.prev = _context2.next) {
              case 0:
                if (!_this2.updateLock) {
                  _context2.next = 4;
                  break;
                }
                e.index.showToast({
                  title: "正在获取设备信息",
                  icon: "none"
                });
                _context2.next = 17;
                break;
              case 4:
                _context2.prev = 4;
                _this2.updateLock = !0;
                _context2.next = 8;
                return i.ultraUtils.getDeviceInfo(function(e) {
                  console.log("current data1: ", e), _this2.deviceInfo = _objectSpread2(_objectSpread2({}, _this2.deviceInfo), e);
                });
              case 8:
                _t = _context2.sent;
                _this2.deviceInfo = _t, e.index.getStorage({
                  key: "devices",
                  success: function success(e) {
                    _this2.devices = e.data;
                  }
                });
                _context2.next = 14;
                break;
              case 12:
                _context2.prev = 12;
                _context2.t0 = _context2["catch"](4);
              case 14:
                _context2.prev = 14;
                _this2.updateLock = !1;
                return _context2.finish(14);
              case 17:
              case "end":
                return _context2.stop();
            }
          }, _callee2, null, [
            [4, 12, 14, 17]
          ]);
        }))();
      },
      onHFSwitchChange: function onHFSwitchChange(e) {
        this.hfChecked = e.detail.value;
      },
      onLFSwitchChange: function onLFSwitchChange(e) {
        this.lfChecked = e.detail.value;
      },
      slotSetting: function slotSetting(e) {
        var _this3 = this;
        this.index = e, this.hfInput = this.deviceInfo.freqNames[e][2], this.lfInput = this.deviceInfo.freqNames[e][1], this.hfChecked = this.deviceInfo.enabledSlots[e].hf, this.lfChecked = this.deviceInfo.enabledSlots[e].lf, this.slotMessage.alert({
          title: "\u5361\u69FD ".concat(e + 1)
        }).then(function() {
          _this3.saveSetting();
        });
      },
      deleteSlotModal: function deleteSlotModal(e) {
        var _this4 = this;
        this.message.confirm({
          msg: "是否删除卡槽内信息?",
          title: "提示"
        }).then( /*#__PURE__*/ _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee3() {
          return _regeneratorRuntime2().wrap(function _callee3$(_context3) {
            while (1) switch (_context3.prev = _context3.next) {
              case 0:
                _this4.deleteSlot(e);
              case 1:
              case "end":
                return _context3.stop();
            }
          }, _callee3);
        }))).catch(function() {});
      },
      deleteSlot: function deleteSlot(e) {
        var _this5 = this;
        return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee4() {
          var t, o;
          return _regeneratorRuntime2().wrap(function _callee4$(_context4) {
            while (1) switch (_context4.prev = _context4.next) {
              case 0:
                t = getApp().globalData.ultra, o = _this5.index;
                _context4.next = 3;
                return t.cmdSlotDeleteFreqType(o, e);
              case 3:
                _context4.next = 5;
                return t.cmdSlotDeleteFreqName(o, e);
              case 5:
                e === s.FreqType.HF ? (_this5.hfInput = void 0, _this5.hfChecked = !1, _this5.deviceInfo.freqNames[o][s.FreqType.HF] = void 0, _this5.deviceInfo.enabledSlots[o].hf = !1) : (_this5.lfInput = void 0, _this5.lfChecked = !1, _this5.deviceInfo.freqNames[o][s.FreqType.LF] = void 0, _this5.deviceInfo.enabledSlots[o].lf = !1);
              case 6:
              case "end":
                return _context4.stop();
            }
          }, _callee4);
        }))();
      },
      saveSetting: function saveSetting() {
        var _this6 = this;
        return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee5() {
          var e, t, o, n, i, a, c, l, d, r;
          return _regeneratorRuntime2().wrap(function _callee5$(_context5) {
            while (1) switch (_context5.prev = _context5.next) {
              case 0:
                e = getApp().globalData.ultra, t = _this6.index, o = _this6.hfInput, n = _this6.lfInput, i = _this6.hfChecked, a = _this6.lfChecked, c = _this6.deviceInfo.freqNames[t][s.FreqType.HF], l = _this6.deviceInfo.freqNames[t][s.FreqType.LF], d = _this6.deviceInfo.enabledSlots[t].hf, r = _this6.deviceInfo.enabledSlots[t].lf;
                _context5.prev = 1;
                _context5.t0 = o !== c;
                if (!_context5.t0) {
                  _context5.next = 13;
                  break;
                }
                if (!("" === o)) {
                  _context5.next = 10;
                  break;
                }
                _context5.next = 7;
                return e.cmdSlotDeleteFreqName(t, s.FreqType.HF);
              case 7:
                _this6.deviceInfo.freqNames[t][s.FreqType.HF] = void 0;
                _context5.next = 13;
                break;
              case 10:
                _context5.next = 12;
                return e.cmdSlotSetFreqName(t, s.FreqType.HF, o);
              case 12:
                _this6.deviceInfo.freqNames[t][s.FreqType.HF] = o;
              case 13:
                _context5.t1 = n !== l;
                if (!_context5.t1) {
                  _context5.next = 24;
                  break;
                }
                if (!("" === n)) {
                  _context5.next = 21;
                  break;
                }
                _context5.next = 18;
                return e.cmdSlotDeleteFreqName(t, s.FreqType.LF);
              case 18:
                _this6.deviceInfo.freqNames[t][s.FreqType.LF] = void 0;
                _context5.next = 24;
                break;
              case 21:
                _context5.next = 23;
                return e.cmdSlotSetFreqName(t, s.FreqType.LF, n);
              case 23:
                _this6.deviceInfo.freqNames[t][s.FreqType.LF] = n;
              case 24:
                _context5.t2 = i !== d;
                if (!_context5.t2) {
                  _context5.next = 29;
                  break;
                }
                _context5.next = 28;
                return e.cmdSlotSetEnable(t, s.FreqType.HF, i);
              case 28:
                _this6.deviceInfo.enabledSlots[t].hf = i;
              case 29:
                _context5.t3 = a !== r;
                if (!_context5.t3) {
                  _context5.next = 34;
                  break;
                }
                _context5.next = 33;
                return e.cmdSlotSetEnable(t, s.FreqType.LF, a);
              case 33:
                _this6.deviceInfo.enabledSlots[t].lf = a;
              case 34:
                _context5.next = 39;
                break;
              case 36:
                _context5.prev = 36;
                _context5.t4 = _context5["catch"](1);
                console.log("update slot setting error: ", _context5.t4);
              case 39:
              case "end":
                return _context5.stop();
            }
          }, _callee5, null, [
            [1, 36]
          ]);
        }))();
      },
      handlePopupShow: function handlePopupShow() {
        this.$refs.segmentedRef1.updateActiveStyle(!0), this.$refs.segmentedRef2.updateActiveStyle(!0), this.$refs.segmentedRef3.updateActiveStyle(!0), this.$refs.segmentedRef4.updateActiveStyle(!0), this.$refs.segmentedRef5.updateActiveStyle(!0);
      },
      openSetting: function openSetting() {
        this.showSetting = !0;
      },
      updateRelease: function updateRelease() {
        var _this7 = this;
        return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee7() {
          var s, n, i, _a, _c, _d, _r;
          return _regeneratorRuntime2().wrap(function _callee7$(_context7) {
            while (1) switch (_context7.prev = _context7.next) {
              case 0:
                s = _this7.file_id;
                if (s) {
                  _context7.next = 3;
                  break;
                }
                return _context7.abrupt("return");
              case 3:
                e.index.setStorageSync("updateFirmwareID", _this7.file_id);
                n = getApp().globalData.ultra, i = function i(_ref2) {
                  var t = _ref2.func,
                    s = _ref2.offset,
                    o = _ref2.size,
                    n = _ref2.type;
                  "dfuUpdateObject" === t && 2 === n && (_this7.progress = e._.round(o > 0 ? s / o * 100 : 0, 1));
                };
                _context7.prev = 5;
                _this7.progressText = "下载固件中...", _this7.showProgress = !0;
                _context7.next = 9;
                return l.downloadFile(s);
              case 9:
                _a = _context7.sent.fileContent;
                if (_a) {
                  _context7.next = 12;
                  break;
                }
                throw new Error("file not exist!");
              case 12:
                _this7.progressText = "固件下载完成";
                _c = new o.DfuZip(new e.b(_a.data));
                _context7.next = 16;
                return _c.getAppImage();
              case 16:
                _d = _context7.sent;
                _this7.progressText = "进入更新模式，重连中";
                _context7.next = 20;
                return n.cmdDfuEnter();
              case 20:
                _r = 0;
              case 21:
                _context7.next = 23;
                return t.sleep(1e3);
              case 23:
                if (n.isConnected()) {
                  _context7.next = 28;
                  break;
                }
                if (!(_r++, 15 === _r && (_this7.progressText = "按A或B键，唤醒变色龙"), _r > 30)) {
                  _context7.next = 26;
                  break;
                }
                throw new Error("更新失败，重新连接设备尝试");
              case 26:
                _context7.next = 21;
                break;
              case 28:
                if (n.isDfu()) {
                  _context7.next = 30;
                  break;
                }
                throw new Error("Device is not in DFU mode");
              case 30:
                n.emitter.on("progress", i);
                _this7.progressText = "固件刷入中，请勿操作";
                _context7.next = 34;
                return n.dfuUpdateImage(_d);
              case 34:
                _context7.next = 36;
                return n.disconnect();
              case 36:
                e.index.removeStorageSync("updateFirmwareID");
                _this7.message.alert({
                  title: "刷入成功",
                  msg: "按 B 键三次启动变色龙"
                }).then( /*#__PURE__*/ _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee6() {
                  return _regeneratorRuntime2().wrap(function _callee6$(_context6) {
                    while (1) switch (_context6.prev = _context6.next) {
                      case 0:
                        e.index.reLaunch({
                          url: "/pages/index/index"
                        });
                      case 1:
                      case "end":
                        return _context6.stop();
                    }
                  }, _callee6);
                })));
                _context7.next = 43;
                break;
              case 40:
                _context7.prev = 40;
                _context7.t0 = _context7["catch"](5);
                _this7.message.alert({
                  title: "更新失败",
                  msg: _context7.t0.message
                });
              case 43:
                _context7.prev = 43;
                n.emitter.removeListener("progress", i), _this7.showProgress = !1;
                return _context7.finish(43);
              case 46:
              case "end":
                return _context7.stop();
            }
          }, _callee7, null, [
            [5, 40, 43, 46]
          ]);
        }))();
      },
      changeAnimation: function changeAnimation(e) {
        var _this8 = this;
        return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee8() {
          var t, _e;
          return _regeneratorRuntime2().wrap(function _callee8$(_context8) {
            while (1) switch (_context8.prev = _context8.next) {
              case 0:
                t = _this8.animationList.indexOf(e.value);
                _context8.prev = 1;
                _e = getApp().globalData.ultra;
                _context8.next = 5;
                return _e.cmdSetAnimationMode(t);
              case 5:
                _this8.deviceInfo.animationMode = t;
                _context8.next = 11;
                break;
              case 8:
                _context8.prev = 8;
                _context8.t0 = _context8["catch"](1);
                console.error("设置动画模式失败:", _context8.t0);
              case 11:
              case "end":
                return _context8.stop();
            }
          }, _callee8, null, [
            [1, 8]
          ]);
        }))();
      },
      onPressBtnA: function onPressBtnA(e) {
        var _this9 = this;
        return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee9() {
          var t, _e2;
          return _regeneratorRuntime2().wrap(function _callee9$(_context9) {
            while (1) switch (_context9.prev = _context9.next) {
              case 0:
                t = _this9.buttonList.indexOf(e.value);
                _context9.prev = 1;
                _e2 = getApp().globalData.ultra;
                _context9.next = 5;
                return _e2.cmdSetButtonPressAction(s.ButtonType.BUTTON_A, t);
              case 5:
                _this9.deviceInfo.pressA = t;
                _context9.next = 10;
                break;
              case 8:
                _context9.prev = 8;
                _context9.t0 = _context9["catch"](1);
              case 10:
              case "end":
                return _context9.stop();
            }
          }, _callee9, null, [
            [1, 8]
          ]);
        }))();
      },
      onPressBtnB: function onPressBtnB(e) {
        var _this10 = this;
        return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee10() {
          var t, _e3;
          return _regeneratorRuntime2().wrap(function _callee10$(_context10) {
            while (1) switch (_context10.prev = _context10.next) {
              case 0:
                t = _this10.buttonList.indexOf(e.value);
                _context10.prev = 1;
                _e3 = getApp().globalData.ultra;
                _context10.next = 5;
                return _e3.cmdSetButtonPressAction(s.ButtonType.BUTTON_B, t);
              case 5:
                _this10.deviceInfo.pressB = t;
                _context10.next = 10;
                break;
              case 8:
                _context10.prev = 8;
                _context10.t0 = _context10["catch"](1);
              case 10:
              case "end":
                return _context10.stop();
            }
          }, _callee10, null, [
            [1, 8]
          ]);
        }))();
      },
      onLongPressBtnA: function onLongPressBtnA(e) {
        var _this11 = this;
        return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee11() {
          var t, _e4;
          return _regeneratorRuntime2().wrap(function _callee11$(_context11) {
            while (1) switch (_context11.prev = _context11.next) {
              case 0:
                t = _this11.buttonList.indexOf(e.value);
                _context11.prev = 1;
                _e4 = getApp().globalData.ultra;
                _context11.next = 5;
                return _e4.cmdSetButtonLongPressAction(s.ButtonType.BUTTON_A, t);
              case 5:
                _this11.deviceInfo.longPressA = t;
                _context11.next = 10;
                break;
              case 8:
                _context11.prev = 8;
                _context11.t0 = _context11["catch"](1);
              case 10:
              case "end":
                return _context11.stop();
            }
          }, _callee11, null, [
            [1, 8]
          ]);
        }))();
      },
      onLongPressBtnB: function onLongPressBtnB(e) {
        var _this12 = this;
        return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee12() {
          var t, _e5;
          return _regeneratorRuntime2().wrap(function _callee12$(_context12) {
            while (1) switch (_context12.prev = _context12.next) {
              case 0:
                t = _this12.buttonList.indexOf(e.value);
                _context12.prev = 1;
                _e5 = getApp().globalData.ultra;
                _context12.next = 5;
                return _e5.cmdSetButtonLongPressAction(s.ButtonType.BUTTON_B, t);
              case 5:
                _this12.deviceInfo.longPressB = t;
                _context12.next = 10;
                break;
              case 8:
                _context12.prev = 8;
                _context12.t0 = _context12["catch"](1);
              case 10:
              case "end":
                return _context12.stop();
            }
          }, _callee12, null, [
            [1, 8]
          ]);
        }))();
      },
      saveDeviceSetting: function saveDeviceSetting() {
        var _this13 = this;
        return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee13() {
          var t;
          return _regeneratorRuntime2().wrap(function _callee13$(_context13) {
            while (1) switch (_context13.prev = _context13.next) {
              case 0:
                t = getApp().globalData.ultra;
                _context13.prev = 1;
                _context13.next = 4;
                return t.cmdSaveSettings();
              case 4:
                e.index.showToast({
                  title: "保存成功",
                  icon: "none"
                });
                _context13.next = 10;
                break;
              case 7:
                _context13.prev = 7;
                _context13.t0 = _context13["catch"](1);
                e.index.showToast({
                  title: "保存失败，" + _context13.t0,
                  icon: "none"
                });
              case 10:
                _context13.prev = 10;
                _this13.showSetting = !1;
                return _context13.finish(10);
              case 13:
              case "end":
                return _context13.stop();
            }
          }, _callee13, null, [
            [1, 7, 10, 13]
          ]);
        }))();
      },
      reset: function reset() {
        var _this14 = this;
        return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee14() {
          var _t2;
          return _regeneratorRuntime2().wrap(function _callee14$(_context14) {
            while (1) switch (_context14.prev = _context14.next) {
              case 0:
                _context14.prev = 0;
                _t2 = getApp().globalData.ultra;
                _context14.next = 4;
                return _t2.cmdResetSettings();
              case 4:
                _this14.deviceInfo = _objectSpread2(_objectSpread2({}, _this14.deviceInfo), a.defaultDeviceSetting);
                e.index.showToast({
                  title: "重置成功",
                  icon: "none"
                });
                _context14.next = 11;
                break;
              case 8:
                _context14.prev = 8;
                _context14.t0 = _context14["catch"](0);
                e.index.showToast({
                  title: "重置失败，" + _context14.t0,
                  icon: "none"
                });
              case 11:
              case "end":
                return _context14.stop();
            }
          }, _callee14, null, [
            [0, 8]
          ]);
        }))();
      },
      confirmFactory: function confirmFactory() {
        var _this15 = this;
        e.index.showModal({
          title: "提示",
          content: "恢复出厂设置会清空卡槽内数据，请谨慎操作！",
          success: function() {
            var _success = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee15(e) {
              return _regeneratorRuntime2().wrap(function _callee15$(_context15) {
                while (1) switch (_context15.prev = _context15.next) {
                  case 0:
                    if (!e.confirm) {
                      _context15.next = 5;
                      break;
                    }
                    _context15.next = 3;
                    return _this15.factory();
                  case 3:
                    _context15.next = 6;
                    break;
                  case 5:
                    e.cancel;
                  case 6:
                  case "end":
                    return _context15.stop();
                }
              }, _callee15);
            }));

            function success(_x) {
              return _success.apply(this, arguments);
            }
            return success;
          }()
        });
      },
      factory: function factory() {
        var _this16 = this;
        return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee16() {
          var t;
          return _regeneratorRuntime2().wrap(function _callee16$(_context16) {
            while (1) switch (_context16.prev = _context16.next) {
              case 0:
                t = getApp().globalData.ultra;
                _this16.loadingFactory = !0;
                _context16.prev = 2;
                _context16.next = 5;
                return t.cmdWipeFds();
              case 5:
                _context16.next = 7;
                return t.disconnect();
              case 7:
                e.index.reLaunch({
                  url: "/pages/index/index"
                });
                _context16.next = 13;
                break;
              case 10:
                _context16.prev = 10;
                _context16.t0 = _context16["catch"](2);
                e.index.showToast({
                  title: "重置失败, " + _context16.t0,
                  icon: "error"
                });
              case 13:
                _context16.prev = 13;
                _this16.loadingFactory = !1;
                return _context16.finish(13);
              case 16:
              case "end":
                return _context16.stop();
            }
          }, _callee16, null, [
            [2, 10, 13, 16]
          ]);
        }))();
      },
      backupDevice: function backupDevice() {
        var _this17 = this;
        this.message.prompt({
          title: "备份",
          inputValue: this.backupName,
          inputPlaceholder: "请数据备份名称",
          inputValidate: function inputValidate(e) {
            return t.isValidString(e) && !_this17.devices.some(function(t) {
              return t.name === e;
            });
          },
          inputError: "名称已存在"
        }).then( /*#__PURE__*/ function() {
          var _ref4 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee17(t) {
            return _regeneratorRuntime2().wrap(function _callee17$(_context17) {
              while (1) switch (_context17.prev = _context17.next) {
                case 0:
                  _context17.t0 = "confirm" === t.action;
                  if (!_context17.t0) {
                    _context17.next = 7;
                    break;
                  }
                  _this17.loadingBackup = !0;
                  _context17.next = 5;
                  return i.ultraUtils.backupDevice(t.value);
                case 5:
                  _this17.devices = _context17.sent;
                  e.index.showToast({
                    title: "备份成功",
                    icon: "success"
                  });
                case 7:
                case "end":
                  return _context17.stop();
              }
            }, _callee17);
          }));
          return function(_x2) {
            return _ref4.apply(this, arguments);
          };
        }()).catch(function(t) {
          "cancel" !== (null == t ? void 0 : t.action) && e.index.showToast({
            title: "备份失败，" + t.message,
            icon: "error"
          });
        }).finally(function() {
          _this17.loadingBackup = !1;
        });
      },
      restoreDevice: function restoreDevice(_ref5) {
        var _this18 = this;
        return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee18() {
          var t, s;
          return _regeneratorRuntime2().wrap(function _callee18$(_context18) {
            while (1) switch (_context18.prev = _context18.next) {
              case 0:
                t = _ref5.item, s = _ref5.index;
                _this18.loadingRestore = !0;
                _context18.prev = 2;
                _context18.next = 5;
                return i.ultraUtils.restoreDevice(t);
              case 5:
                e.index.showToast({
                  title: "同步完成",
                  icon: "success"
                });
                _context18.next = 8;
                return _this18.updateDevice();
              case 8:
                _context18.next = 13;
                break;
              case 10:
                _context18.prev = 10;
                _context18.t0 = _context18["catch"](2);
                console.log(_context18.t0);
              case 13:
                _context18.prev = 13;
                _this18.loadingRestore = !1;
                return _context18.finish(13);
              case 16:
              case "end":
                return _context18.stop();
            }
          }, _callee18, null, [
            [2, 10, 13, 16]
          ]);
        }))();
      }
    }
  };
if (!Array) {
  (e.resolveComponent("device-status") + e.resolveComponent("apple-battery") + e.resolveComponent("cu-slot") + e.resolveComponent("ic-icon") + e.resolveComponent("wd-input") + e.resolveComponent("wd-icon") + e.resolveComponent("wd-switch") + e.resolveComponent("id-icon") + e.resolveComponent("wd-message-box") + e.resolveComponent("uni-data-select") + e.resolveComponent("wd-button") + e.resolveComponent("uni-section") + e.resolveComponent("wd-divider") + e.resolveComponent("wd-segmented") + e.resolveComponent("wd-text") + e.resolveComponent("wd-popup") + e.resolveComponent("wd-circle") + e.resolveComponent("wd-fab") + e.resolveComponent("wd-action-sheet"))();
}
Math || (function() {
  return "../../components/device-status/device-status.js";
} + function() {
  return "../../components/apple-battery/apple-battery.js";
} + function() {
  return "../../components/cu-slot/cu-slot.js";
} + function() {
  return "../../components/ic-icon/ic-icon.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-input/wd-input.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-icon/wd-icon.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-switch/wd-switch.js";
} + function() {
  return "../../components/id-icon/id-icon.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-message-box/wd-message-box.js";
} + function() {
  return "../../uni_modules/uni-data-select/components/uni-data-select/uni-data-select.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-button/wd-button.js";
} + function() {
  return "../../uni_modules/uni-section/components/uni-section/uni-section.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-divider/wd-divider.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-segmented/wd-segmented.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-text/wd-text.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-popup/wd-popup.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-circle/wd-circle.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-fab/wd-fab.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-action-sheet/wd-action-sheet.js";
})();
var r = e._export_sfc(d, [
  ["render", function(t, s, o, n, i, a) {
    return e.e({
      a: e.p({
        connected: i.connected
      }),
      b: i.connected
    }, i.connected ? {
      c: e.t$1(i.deviceInfo.bleAddress),
      d: c._imports_0,
      e: e.p({
        "battery-level": i.deviceInfo.battery.level
      }),
      f: e.f(a.enabledSlots, function(t, s, o) {
        return {
          a: s,
          b: e.o(function(e) {
            return a.slotSetting(s);
          }, s),
          c: "df9ac9b8-2-" + o,
          d: e.p({
            slotData: t,
            index: s,
            name: a.freqNames[s]
          })
        };
      })
    } : {
      g: c._imports_1
    }, {
      h: e.p({
        hfColor: a.hfColor
      }),
      i: e.o(function(e) {
        return i.hfInput = e;
      }),
      j: e.p({
        "custom-class": "slot-name",
        type: "text",
        placeholder: "请输入名称",
        modelValue: i.hfInput
      }),
      k: e.o(function(e) {
        return a.deleteSlotModal(i.FreqType.HF);
      }),
      l: e.p({
        "custom-class": "close-icon",
        name: "close"
      }),
      m: e.o(function(e) {
        return i.hfChecked = e;
      }),
      n: e.p({
        "custom-class": "switch",
        size: "18px",
        modelValue: i.hfChecked
      }),
      o: e.p({
        lfColor: a.lfColor
      }),
      p: e.o(function(e) {
        return i.lfInput = e;
      }),
      q: e.p({
        "custom-class": "slot-name",
        type: "text",
        placeholder: "请输入名称",
        modelValue: i.lfInput
      }),
      r: e.o(function(e) {
        return a.deleteSlotModal(i.FreqType.LF);
      }),
      s: e.p({
        "custom-class": "close-icon",
        name: "close"
      }),
      t: e.o(function(e) {
        return i.lfChecked = e;
      }),
      v: e.p({
        "custom-class": "switch",
        size: "18px",
        modelValue: i.lfChecked
      }),
      w: e.p({
        selector: "slot-setting-box"
      }),
      x: e.t$1(i.deviceInfo.gitVersion),
      y: e.o(function(e) {
        return i.file_id = e;
      }),
      z: e.p({
        collection: "firmwares",
        field: "file_id as value, file_name as text",
        placeholder: "请选择固件",
        clear: !1,
        modelValue: i.file_id
      }),
      A: e.o(a.updateRelease),
      B: e.p({
        "custom-class": "mt-10"
      }),
      C: e.p({
        title: "固件管理",
        type: "line"
      }),
      D: e.sr("segmentedRef1", "df9ac9b8-18,df9ac9b8-17"),
      E: e.o(a.changeAnimation),
      F: e.p({
        size: "small",
        options: i.animationList,
        value: a.currentAnimation
      }),
      G: e.p({
        title: "动画",
        type: "line"
      }),
      H: e.p({
        text: "A按钮",
        bold: !0
      }),
      I: e.sr("segmentedRef2", "df9ac9b8-21,df9ac9b8-19"),
      J: e.o(a.onPressBtnA),
      K: e.p({
        "custom-class": "mt-10",
        size: "small",
        options: i.buttonList,
        value: a.pressAText
      }),
      L: e.p({
        "custom-class": "mt-10",
        text: "B按钮",
        bold: !0
      }),
      M: e.sr("segmentedRef3", "df9ac9b8-23,df9ac9b8-19"),
      N: e.o(a.onPressBtnB),
      O: e.p({
        "custom-class": "mt-10",
        size: "small",
        options: i.buttonList,
        value: a.pressBText
      }),
      P: e.p({
        "custom-class": "mt-10",
        text: "A长按",
        bold: !0
      }),
      Q: e.sr("segmentedRef4", "df9ac9b8-25,df9ac9b8-19"),
      R: e.o(a.onLongPressBtnA),
      S: e.p({
        "custom-class": "mt-10",
        size: "small",
        options: i.buttonList,
        value: a.longPressAText
      }),
      T: e.p({
        "custom-class": "mt-10",
        text: "B长按",
        bold: !0
      }),
      U: e.sr("segmentedRef5", "df9ac9b8-27,df9ac9b8-19"),
      V: e.o(a.onLongPressBtnB),
      W: e.p({
        "custom-class": "mt-10",
        size: "small",
        options: i.buttonList,
        value: a.longPressBText
      }),
      X: e.p({
        title: "按钮设置",
        type: "line"
      }),
      Y: e.o(a.saveDeviceSetting),
      Z: e.p({
        icon: "save"
      }),
      aa: e.o(a.reset),
      ab: e.p({
        "custom-class": "mt-10",
        icon: "refresh"
      }),
      ac: e.o(a.backupDevice),
      ad: e.p({
        icon: "cloud-upload",
        loading: i.loadingBackup
      }),
      ae: e.o(function(e) {
        return i.showBackup = !0;
      }),
      af: e.p({
        "custom-class": "mt-10",
        icon: "cloud-download",
        loading: i.loadingRestore
      }),
      ag: e.o(a.confirmFactory),
      ah: e.p({
        "custom-class": "mt-20",
        type: "error",
        icon: "delete",
        loading: i.loadingFactory
      }),
      ai: e.p({
        title: "其他设置",
        type: "line"
      }),
      aj: e.o(a.handlePopupShow),
      ak: e.o(function(e) {
        return i.showSetting = e;
      }),
      al: e.p({
        "custom-style": "border-radius:32rpx;",
        "lazy-render": !1,
        modelValue: i.showSetting
      }),
      am: e.o(function(e) {
        return i.progress = e;
      }),
      an: e.p({
        text: String(i.progress),
        size: 80,
        modelValue: i.progress
      }),
      ao: e.p({
        "custom-class": "progress-text",
        text: i.progressText
      }),
      ap: e.o(function(e) {
        return i.showProgress = e;
      }),
      aq: e.p({
        "close-on-click-modal": !1,
        "custom-style": "border-radius:32rpx;",
        modelValue: i.showProgress
      }),
      ar: e.o(a.openSetting),
      as: e.p({
        type: "primary",
        position: "right-bottom",
        expandable: !1,
        zIndex: 9
      }),
      at: e.o(a.restoreDevice),
      av: e.o(function(e) {
        return i.showBackup = e;
      }),
      aw: e.p({
        actions: i.devices,
        title: "备份记录",
        modelValue: i.showBackup
      })
    });
  }]
]);
wx.createPage(r);