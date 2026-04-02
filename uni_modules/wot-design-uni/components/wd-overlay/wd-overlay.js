var o = require("../../../../common/vendor.js"),
  t = require("./types.js");
Math || e();
var e = function e() {
    return "../wd-transition/wd-transition.js";
  },
  s = o.defineComponent({
    name: "wd-overlay",
    options: {
      virtualHost: !0,
      addGlobalClass: !0,
      styleIsolation: "shared"
    },
    props: t.overlayProps,
    emits: ["click"],
    setup: function setup(t, _ref) {
      var e = _ref.emit;
      var s = e;

      function n() {
        s("click");
      }
      return function(t, e) {
        return {
          a: o.o(n),
          b: o.p({
            show: t.show,
            name: "fade",
            "custom-class": "wd-overlay",
            duration: t.duration,
            "custom-style": "z-index: ".concat(t.zIndex, "; ").concat(t.customStyle),
            "disable-touch-move": t.lockScroll
          })
        };
      };
    }
  });
wx.createComponent(s);