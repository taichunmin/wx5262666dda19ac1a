var _regeneratorRuntime2 = require("./@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("./@babel/runtime/helpers/asyncToGenerator");
Object.defineProperty(exports, Symbol.toStringTag, {
  value: "Module"
});
var o = require("./common/vendor.js"),
  e = require("./common/utils.js");
Math;
var n = {
  globalData: {
    ultra: null,
    currentTabbar: 0,
    speakerOn: !0,
    isios: !1,
    stop_flag: !1,
    ic_keys: {},
    card: {
      sectors_key: e.getSectorsKey(),
      keys: e.WELL_KNOWN_KEYS,
      body: e.getEmptyCardBody(),
      e_sector: null,
      toggle: o._.times(16, function() {
        return !0;
      }),
      atqa: "",
      ats: "",
      sak: "",
      uid: "",
      name: ""
    }
  },
  onLaunch: function() {
    var _onLaunch = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee(o) {
      return _regeneratorRuntime2().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
          case "end":
            return _context.stop();
        }
      }, _callee);
    }));

    function onLaunch(_x) {
      return _onLaunch.apply(this, arguments);
    }
    return onLaunch;
  }(),
  onShow: function onShow(o) {
    console.log("App Show"), console.log("应用启动路径：", o.path);
  },
  onHide: function onHide() {
    console.log("App Hide");
  },
  onError: function onError(o) {
    console.log("App Error", o);
  },
  onunhandledrejection: function onunhandledrejection(o) {
    console.log("App unhandledrejection", o);
  },
  onPageNotFound: function onPageNotFound(o) {
    console.log("App PageNotFound", o);
  },
  onThemeChange: function onThemeChange(o) {
    console.log("App ThemeChange", o);
  },
  onLastPageBackPress: function onLastPageBackPress() {
    console.log("App LastPageBackPress");
  },
  onExit: function onExit() {
    console.log("App Exit");
  }
};

function t() {
  return {
    app: o.createSSRApp(n)
  };
}
globalThis.TextDecoder || (globalThis.TextDecoder = o.text_min.TextDecoder), globalThis.TextEncoder || (globalThis.TextEncoder = o.text_min.TextEncoder), t().app.mount("#app"), exports.createApp = t;