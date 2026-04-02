var _regeneratorRuntime2 = require("../../@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("../../@babel/runtime/helpers/asyncToGenerator");
var e = require("../../common/vendor.js"),
  o = require("../../common/assets.js"),
  i = e.tr.importObject("uni-id-co"),
  t = {
    data: function data() {
      return {
        logined: !1,
        loadingLogout: !1,
        uid: ""
      };
    },
    onLoad: function onLoad() {
      this.getUserInfo();
    },
    onShow: function onShow() {
      getApp().globalData.currentTabbar = 3;
    },
    methods: {
      getUserInfo: function getUserInfo() {
        var o = e.tr.getCurrentUserInfo();
        o.uid && (this.logined = !0, this.uid = o.uid), console.log(o);
      },
      logOut: function logOut() {
        var _this = this;
        return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee() {
          return _regeneratorRuntime2().wrap(function _callee$(_context) {
            while (1) switch (_context.prev = _context.next) {
              case 0:
                _context.prev = 0;
                _this.loadingLogout = !0;
                _context.next = 4;
                return i.logout();
              case 4:
                _this.logined = !1;
                _context.next = 10;
                break;
              case 7:
                _context.prev = 7;
                _context.t0 = _context["catch"](0);
                e.index.showToast({
                  title: _context.t0,
                  icon: "none"
                });
              case 10:
                _context.prev = 10;
                _this.loadingLogout = !1;
                return _context.finish(10);
              case 13:
              case "end":
                return _context.stop();
            }
          }, _callee, null, [
            [0, 7, 10, 13]
          ]);
        }))();
      },
      login: function login() {
        var _this2 = this;
        return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee2() {
          var o;
          return _regeneratorRuntime2().wrap(function _callee2$(_context2) {
            while (1) switch (_context2.prev = _context2.next) {
              case 0:
                o = e.index.getSystemInfoSync().uniPlatform;
                if (!("mp-weixin" == o)) {
                  _context2.next = 6;
                  break;
                }
                _context2.next = 4;
                return _this2.loginByWeiXin();
              case 4:
                _context2.next = 10;
                break;
              case 6:
                _context2.t0 = "web" == o;
                if (!_context2.t0) {
                  _context2.next = 10;
                  break;
                }
                _context2.next = 10;
                return _this2.loginByWeb();
              case 10:
              case "end":
                return _context2.stop();
            }
          }, _callee2);
        }))();
      },
      loginByWeb: function loginByWeb() {
        var _this3 = this;
        return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee3() {
          return _regeneratorRuntime2().wrap(function _callee3$(_context3) {
            while (1) switch (_context3.prev = _context3.next) {
              case 0:
                _context3.prev = 0;
                _context3.next = 3;
                return i.login({
                  username: "xxx",
                  password: "xxx",
                  captcha: "xxx"
                });
              case 3:
                _this3.getUserInfo();
                _this3.logined = !0;
                _context3.next = 10;
                break;
              case 7:
                _context3.prev = 7;
                _context3.t0 = _context3["catch"](0);
                console.log(_context3.t0);
              case 10:
              case "end":
                return _context3.stop();
            }
          }, _callee3, null, [
            [0, 7]
          ]);
        }))();
      },
      loginByWeiXin: function loginByWeiXin() {
        var _this4 = this;
        return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee5() {
          return _regeneratorRuntime2().wrap(function _callee5$(_context5) {
            while (1) switch (_context5.prev = _context5.next) {
              case 0:
                e.index.login({
                  provider: "weixin",
                  success: function() {
                    var _success = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee4(o) {
                      return _regeneratorRuntime2().wrap(function _callee4$(_context4) {
                        while (1) switch (_context4.prev = _context4.next) {
                          case 0:
                            _context4.prev = 0;
                            _context4.next = 3;
                            return i.loginByWeixin({
                              code: o.code
                            });
                          case 3:
                            e.index.showToast({
                              title: "登录成功",
                              icon: "success"
                            });
                            _this4.getUserInfo();
                            _this4.logined = !0;
                            _context4.next = 11;
                            break;
                          case 8:
                            _context4.prev = 8;
                            _context4.t0 = _context4["catch"](0);
                            console.error("登录微信失败：", _context4.t0);
                          case 11:
                          case "end":
                            return _context4.stop();
                        }
                      }, _callee4, null, [
                        [0, 8]
                      ]);
                    }));

                    function success(_x) {
                      return _success.apply(this, arguments);
                    }
                    return success;
                  }(),
                  fail: function fail(e) {
                    console.error("获取微信code失败");
                  }
                });
              case 1:
              case "end":
                return _context5.stop();
            }
          }, _callee5);
        }))();
      },
      getVip: function getVip() {
        e.index.showToast({
          title: "内测中，功能使用无限制",
          icon: "none"
        });
      },
      keyManager: function keyManager() {
        console.log("keyManager"), e.index.navigateTo({
          url: "/pages/keys-manager/keys-manager"
        });
      },
      setting: function setting() {
        e.index.navigateTo({
          url: "/pages/settings/settings"
        });
      },
      support: function support() {
        e.index.navigateTo({
          url: "/pages/support/support"
        });
      },
      help: function help() {
        e.index.navigateTo({
          url: "/pages/help/help"
        });
      },
      updateLog: function updateLog() {
        e.index.navigateTo({
          url: "/pages/logs/logs"
        });
      }
    }
  };
if (!Array) {
  (e.resolveComponent("wd-img") + e.resolveComponent("wd-button") + e.resolveComponent("uni-icons") + e.resolveComponent("uni-section"))();
}
Math || (function() {
  return "../../uni_modules/wot-design-uni/components/wd-img/wd-img.js";
} + function() {
  return "../../uni_modules/wot-design-uni/components/wd-button/wd-button.js";
} + function() {
  return "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
} + function() {
  return "../../uni_modules/uni-section/components/uni-section/uni-section.js";
})();
var n = e._export_sfc(t, [
  ["render", function(i, t, n, s, a, g) {
    var r;
    return e.e({
      a: e.p({
        "custom-class": "avatar",
        width: 50,
        height: 50,
        mode: "aspectFit",
        src: "https://chameleonultra.cn/images/rfid-logo.png"
      }),
      b: a.logined
    }, a.logined ? {
      c: e.t$1(null == (r = a.uid) ? void 0 : r.slice(-6)),
      d: e.o(g.logOut),
      e: e.p({
        hairline: !0,
        type: "text",
        loading: a.loadingLogout
      })
    } : {
      f: e.o(function() {
        return g.login && g.login.apply(g, arguments);
      })
    }, {
      g: e.p({
        type: "right",
        size: "16"
      }),
      h: o._imports_0$1,
      i: e.o(g.keyManager),
      j: e.p({
        title: "密码库管理"
      }),
      k: e.p({
        type: "right",
        size: "16"
      }),
      l: o._imports_1$1,
      m: e.o(g.setting),
      n: e.p({
        title: "功能设置"
      }),
      o: e.p({
        type: "right",
        size: "16"
      }),
      p: o._imports_2,
      q: e.o(g.support),
      r: e.p({
        title: "技术支持"
      }),
      s: e.p({
        type: "right",
        size: "16"
      }),
      t: o._imports_3,
      v: e.o(g.help),
      w: e.p({
        title: "问题帮助"
      }),
      x: e.p({
        type: "right",
        size: "16"
      }),
      y: o._imports_4,
      z: e.o(g.updateLog),
      A: e.p({
        title: "更新日志"
      })
    });
  }]
]);
wx.createPage(n);