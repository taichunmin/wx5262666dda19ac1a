var _regeneratorRuntime2 = require("../@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("../@babel/runtime/helpers/asyncToGenerator");
var e = require("./vendor.js");
require("./chameleon-ultra.js/ChameleonUltra.js");
var t = require("./chameleon-ultra.js/enums.js");
var o = [{
  value: t.FreqType.HF,
  label: "高频卡槽"
}, {
  value: t.FreqType.LF,
  label: "低频卡槽"
}];
var s = "ffffffffffffff078069ffffffffffff";
var n = {
  "00": "Ntag",
  "08": "M1",
  18: "S70",
  20: "CPU",
  28: "CPU+M1"
};
e._.times(64, function(e) {
  return "<p >dump1:</p><p>" + e + ":</p><p >dump0:</p><br>";
}).join(""), exports.BLOCK_ACL = s, exports.BLOCK_EMPTY = "00000000000000000000000000000000", exports.BLOCK_FACTORY = "deadbeef220804000177a2cc35afa51d", exports.DEFAULT_KEYA = "ffffffffffff", exports.DEFAULT_KEYB = "ffffffffffff", exports.RD_STATUS = {
  READING: 1,
  SUCCESS: 2,
  FAILED: 3,
  NOTSUPPORT: 4,
  READED_IC: 5
}, exports.R_STATUS = {
  SEARCHING: 0,
  READING: 1,
  READED: 2,
  NOTFOUND: 3,
  READED_ID: 4,
  READED_IC: 5,
  READED_HID: 6
}, exports.SLOT_ARRAY = [{
  value: 0,
  text: "卡槽1"
}, {
  value: 1,
  text: "卡槽2"
}, {
  value: 2,
  text: "卡槽3"
}, {
  value: 3,
  text: "卡槽4"
}, {
  value: 4,
  text: "卡槽5"
}, {
  value: 5,
  text: "卡槽6"
}, {
  value: 6,
  text: "卡槽7"
}, {
  value: 7,
  text: "卡槽8"
}], exports.SLOT_ARRAY1 = [{
  value: 0,
  label: "卡槽 1",
  disabled: !1
}, {
  value: 1,
  label: "卡槽 2",
  disabled: !1
}, {
  value: 2,
  label: "卡槽 3",
  disabled: !1
}, {
  value: 3,
  label: "卡槽 4",
  disabled: !1
}, {
  value: 4,
  label: "卡槽 5",
  disabled: !1
}, {
  value: 5,
  label: "卡槽 6",
  disabled: !1
}, {
  value: 6,
  label: "卡槽 7",
  disabled: !1
}, {
  value: 7,
  label: "卡槽 8",
  disabled: !1
}], exports.SLOT_TYPE_ARRAY = o, exports.WELL_KNOWN_KEYS = ["ffffffffffff", "a0a1a2a3a4a5", "000000000000"], exports.animationMap = {
  0: "全部",
  1: "部分",
  2: "无"
}, exports.buttonList = {
  0: "禁用",
  1: "向前",
  2: "向后",
  3: "克隆",
  4: "电量"
}, exports.checkAuth = /*#__PURE__*/ function() {
  var _ref = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee(t) {
    return _regeneratorRuntime2().wrap(function _callee$(_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          return _context.abrupt("return", new Promise(function(o, s) {
            "mp-weixin" === t ? function(t, o) {
              if ("function" != typeof e.index.getSetting) return console.warn("uni.getSetting 方法不可用"), void t();
              e.index.getSetting({
                success: function success(o) {
                  var s = o.authSetting,
                    n = !s["scope.bluetooth"],
                    a = !s["scope.userLocation"];
                  if (!n && !a) return console.log("获取权限成功"), void t();
                  n ? e.index.authorize({
                    scope: "scope.bluetooth",
                    success: function success() {
                      console.log("蓝牙权限授权成功"), a ? e.index.authorize({
                        scope: "scope.userLocation",
                        success: function success() {
                          console.log("位置权限授权成功"), t();
                        },
                        fail: function fail() {
                          console.log("位置权限授权失败"), t();
                        }
                      }) : t();
                    },
                    fail: function fail() {
                      console.log("蓝牙权限授权失败"), t();
                    }
                  }) : a && e.index.authorize({
                    scope: "scope.userLocation",
                    success: function success() {
                      console.log("位置权限授权成功"), t();
                    },
                    fail: function fail() {
                      console.log("位置权限授权失败"), t();
                    }
                  });
                },
                fail: function fail(e) {
                  console.log("查询授权状态失败", e), o(e);
                }
              });
            }(o, s) : o();
          }));
        case 1:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return function(_x) {
    return _ref.apply(this, arguments);
  };
}(), exports.getCardTypeFromSAK = function(e) {
  var _n$e;
  return (_n$e = n[e]) !== null && _n$e !== void 0 ? _n$e : "高频卡";
}, exports.getEmptyCard = function() {
  return {
    uid: "deadbeef",
    sak: "08",
    atqa: "0004",
    ats: ""
  };
}, exports.getEmptyCardBody = function(t) {
  var o = {
    factory: t !== null && t !== void 0 ? t : "deadbeef220804000177a2cc35afa51d",
    empty: "00000000000000000000000000000000",
    acl: s
  };
  return e._.times(16, function(t) {
    return e._.times(4, function(e) {
      return 0 === t && 0 === e ? o.factory : 3 === e ? o.acl : o.empty;
    }).join("\n");
  });
}, exports.getEnabledSlots = function() {
  return e._.times(8, function(e) {
    var t = {
      hf: !1,
      lf: !1
    };
    return t;
  });
}, exports.getFreqNames = function() {
  return e._.times(8, function(e) {
    var t = {
      1: void 0,
      2: void 0
    };
    return t;
  });
}, exports.getSectorsKey = function() {
  return e._.times(16, function(e) {
    var t = {};
    return t.sector = e, t.haskeyA = !1, t.haskeyB = !1, t.loadingA = !1, t.loadingB = !1, t.keyA = "", t.keyB = "", t;
  });
}, exports.handleFailedText = function(e) {
  return 64 === e.length ? "0 ~ 63" : e.length <= 16 ? e.join(",") : e.slice(0, 8).join(",") + ", ..... " + e.slice(-8).join(",");
}, exports.isValidString = function(e) {
  return "string" == typeof e && e.trim().length > 0;
}, exports.maxSearchingCount = 10, exports.sleep = function(e) {
  return new Promise(function(t) {
    return setTimeout(t, e);
  });
};