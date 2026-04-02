require("../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../common/vendor.js"),
  t = require("../common/util.js"),
  i = require("./types.js");
Math || s();
var s = function s() {
    return "../wd-img/wd-img.js";
  },
  a = e.defineComponent({
    name: "wd-status-tip",
    options: {
      addGlobalClass: !0,
      virtualHost: !0,
      styleIsolation: "shared"
    },
    props: i.statusTipProps,
    setup: function setup(i) {
      var s = i,
        a = e.computed(function() {
          var e = "";
          return e = ["search", "network", "content", "collect", "comment", "halo", "message"].includes(s.image) ? "".concat(s.urlPrefix).concat(s.image, ".png") : s.image, e;
        }),
        o = e.computed(function() {
          var e = {};
          return s.imageSize && (t.isObj(s.imageSize) ? (t.isDef(s.imageSize.height) && (e.height = t.addUnit(s.imageSize.height)), t.isDef(s.imageSize.width) && (e.width = t.addUnit(s.imageSize.width))) : e = {
            height: t.addUnit(s.imageSize),
            width: t.addUnit(s.imageSize)
          }), "".concat(t.objToStyle(e));
        });
      return function(t, i) {
        return e.e({
          a: t.$slots.image
        }, t.$slots.image ? {} : a.value ? {
          c: e.p({
            mode: t.imageMode,
            src: a.value,
            "custom-class": "wd-status-tip__image",
            "custom-style": o.value
          })
        } : {}, {
          b: a.value,
          d: t.tip
        }, t.tip ? {
          e: e.t$1(t.tip)
        } : {}, {
          f: e.n$1("wd-status-tip  ".concat(t.customClass)),
          g: e.s(t.customStyle)
        });
      };
    }
  }),
  o = e._export_sfc(a, [
    ["__scopeId", "data-v-60dce407"]
  ]);
wx.createComponent(o);