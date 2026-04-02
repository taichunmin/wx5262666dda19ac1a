var _regeneratorRuntime2 = require("../../@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("../../@babel/runtime/helpers/asyncToGenerator");
var e = require("../../common/vendor.js"),
  t = require("../../uni_modules/wot-design-uni/components/wd-message-box/index.js");
require("../../uni_modules/wot-design-uni/components/wd-cell-group/types.js"), require("../../uni_modules/wot-design-uni/locale/index.js"), require("../../uni_modules/wot-design-uni/dayjs/index.js");
var o = e.customAlphabet("123456789abcdefghjkmnpqrstuvwxyz", 9),
  n = e.tr.databaseForJQL(),
  i = {
    setup: function setup() {
      return {
        message: t.useMessage()
      };
    },
    data: function data() {
      return {
        connected: !1,
        card: {},
        id: "",
        isIC: !1,
        isID: !1,
        logined: !1
      };
    },
    onLoad: function onLoad(t) {
      var _this = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee() {
        var o, n;
        return _regeneratorRuntime2().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              n = e.index.getStorageSync("cards");
              _this.id = t.id, _this.card = n[t.id], _this.card.sak ? _this.isIC = !0 : _this.isID = !0, (null == (o = getApp().globalData.ultra) ? void 0 : o.isConnected()) && (_this.connected = !0);
              _context.next = 4;
              return e.tr.getCurrentUserInfo();
            case 4:
              _context.t0 = _context.sent.uid;
              if (!_context.t0) {
                _context.next = 7;
                break;
              }
              _this.logined = !0;
            case 7:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }))();
    },
    methods: {
      writePhone: function writePhone() {
        var t = this.card;
        (null == t ? void 0 : t.sectors_key.some(function(e) {
          return e.haskeyA || e.haskeyB;
        })) ? e.index.navigateTo({
          url: "/pages/write-phone/write-phone?cardID=" + this.id
        }): e.index.showToast({
          title: "未解密卡片，无法写入手机",
          icon: "error"
        });
      },
      writeCard: function writeCard() {
        this.connected ? e.index.navigateTo({
          url: "/subPackage/reading/index?card=" + this.id
        }) : e.index.showToast({
          title: "当前设备未连接",
          icon: "error"
        });
      },
      shareCard: function shareCard() {
        if (!this.logined) return void e.index.showToast({
          title: "用户未登录",
          icon: "error"
        });
        var t = o(),
          i = {
            share_id: t,
            card_id: this.card._id
          };
        n.collection("shares").add(i).then(function(o) {
          e.index.setClipboardData({
            data: "https://chameleonultra.cn/share?id=" + t,
            success: function success() {
              e.index.showToast({
                title: "已复制链接到剪切板",
                icon: "none"
              });
            }
          });
        }).catch(function(t) {
          e.index.showToast({
            title: t.message,
            icon: "none"
          });
        });
      },
      deleteCard: function deleteCard() {
        var t = this.id,
          o = e.index.getStorageSync("cards");
        delete o[t], console.log(o), e.index.setStorageSync("cards", o), e.index.navigateBack();
      },
      confirmEdit: function confirmEdit() {
        var _this2 = this;
        this.message.prompt({
          title: "重命名",
          inputPlaceholder: "请输入卡片名字",
          inputPattern: /.{1,20}/i
        }).then(function(e) {
          "confirm" == e.action && _this2.editCardName(e.value);
        }).catch(function(e) {
          console.log(e);
        });
      },
      editCardName: function editCardName(t) {
        var o = e.index.getStorageSync("cards");
        this.card.name = t, o[this.id] = this.card, e.index.setStorage({
          key: "cards",
          data: o
        });
      }
    }
  };
if (!Array) {
  (e.resolveComponent("device-status") + e.resolveComponent("wd-text") + e.resolveComponent("wd-icon") + e.resolveComponent("uni-dateformat") + e.resolveComponent("wd-button") + e.resolveComponent("wd-message-box"))();
}
Math || (function() {
  return "../../components/device-status/device-status.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-text/wd-text.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-icon/wd-icon.js";
} + function() {
  return "../../uni_modules/uni-dateformat/components/uni-dateformat/uni-dateformat.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-button/wd-button.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-message-box/wd-message-box.js";
})();
var s = e._export_sfc(i, [
  ["render", function(t, o, n, i, s, a) {
    var d, r, c, l;
    return e.e({
      a: e.p({
        connected: s.connected
      }),
      b: e.p({
        text: s.card.name ? s.card.name : "未命名",
        color: "black",
        bold: !0,
        size: "40rpx"
      }),
      c: e.o(a.confirmEdit),
      d: e.p({
        name: "edit-outline",
        size: "40rpx"
      }),
      e: e.t$1(s.card.sak),
      f: e.t$1(s.card.atqa),
      g: e.t$1(null == (r = null == (d = s.card) ? void 0 : d.uid) ? void 0 : r.toUpperCase()),
      h: e.p({
        date: s.card.created_at
      }),
      i: s.isIC,
      j: e.p({
        text: s.card.name ? s.card.name : "未命名",
        color: "black",
        bold: !0,
        size: "40rpx"
      }),
      k: e.o(a.confirmEdit),
      l: e.p({
        name: "edit-outline",
        size: "22px"
      }),
      m: e.t$1(null == (l = null == (c = s.card) ? void 0 : c.uid) ? void 0 : l.toUpperCase()),
      n: e.t$1(new Date(s.card.created_at).toLocaleString()),
      o: s.isID,
      p: e.p({
        name: "arrow-right",
        size: "18px"
      }),
      q: e.o(function() {
        return a.shareCard && a.shareCard.apply(a, arguments);
      }),
      r: e.p({
        name: "arrow-right",
        size: "18px"
      }),
      s: e.o(function() {
        return a.deleteCard && a.deleteCard.apply(a, arguments);
      }),
      t: s.isIC
    }, s.isIC ? {
      v: e.o(a.writePhone),
      w: e.p({
        "custom-class": "action-btn",
        plain: !0,
        size: "large"
      })
    } : {}, {
      x: e.o(a.writeCard),
      y: e.p({
        "custom-class": "action-btn",
        size: "large"
      })
    });
  }]
]);
wx.createPage(s);