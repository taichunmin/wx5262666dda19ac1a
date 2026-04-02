var e = require("../../../../common/vendor.js"),
  t = require("../common/util.js"),
  o = Symbol("None"),
  r = {
    title: "",
    showCancelButton: !1,
    show: !1,
    closeOnClickModal: !0,
    msg: "",
    type: "alert",
    inputType: "text",
    inputValue: "",
    showErr: !1,
    zIndex: 99,
    lazyRender: !0,
    inputError: ""
  };
exports.defaultOptions = r, exports.getMessageDefaultOptionKey = function(e) {
  return e ? "__MESSAGE_OPTION__".concat(e) : "__MESSAGE_OPTION__";
}, exports.useMessage = function() {
  var s = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "";
  var n = s ? "__MESSAGE_OPTION__" + s : "__MESSAGE_OPTION__",
    l = e.inject(n, e.ref(o));
  l.value === o && (l.value = r, e.provide(n, l));
  var p = function p(e) {
      return function(o) {
        var r = t.deepMerge({
          type: e
        }, "string" == typeof o ? {
          title: o
        } : o);
        return "confirm" === r.type || "prompt" === r.type ? r.showCancelButton = !0 : r.showCancelButton = !1, i(r);
      };
    },
    i = function i(e) {
      return new Promise(function(o, s) {
        var n = t.deepMerge(r, "string" == typeof e ? {
          title: e
        } : e);
        l.value = t.deepMerge(n, {
          show: !0,
          success: function success(e) {
            a(), o(e);
          },
          fail: function fail(e) {
            a(), s(e);
          }
        });
      });
    },
    u = p("alert"),
    c = p("confirm"),
    _ = p("prompt"),
    a = function a() {
      l.value !== o && (l.value.show = !1);
    };
  return {
    show: i,
    alert: u,
    confirm: c,
    prompt: _,
    close: a
  };
};