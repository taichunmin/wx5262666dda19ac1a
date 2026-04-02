var e = require("../../../../common/vendor.js"),
  n = require("../common/util.js");
exports.useRaf = function(t) {
  var u = e.ref(null),
    o = function o() {
      n.isH5 && n.isNumber(u.value) ? cancelAnimationFrame(u.value) : n.isDef(u.value) && clearTimeout(u.value);
    };
  return e.onUnmounted(function() {
    o();
  }), {
    start: function start() {
      var e = function e(_e) {
        t(_e);
      };
      n.isH5 ? u.value = requestAnimationFrame(e) : u.value = setTimeout(function() {
        return e(Date.now());
      }, 1e3 / 30);
    },
    cancel: o
  };
};