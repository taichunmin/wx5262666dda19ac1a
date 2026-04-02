var e = require("../../../../common/vendor.js"),
  o = require("../common/util.js"),
  s = require("./types.js"),
  r = e.defineComponent({
    name: "wd-img",
    options: {
      virtualHost: !0,
      addGlobalClass: !0,
      styleIsolation: "shared"
    },
    props: s.imgProps,
    emits: ["error", "click", "load"],
    setup: function setup(s, _ref) {
      var r = _ref.emit;
      var i = s,
        t = r,
        d = e.computed(function() {
          var e = {};
          return o.isDef(i.height) && (e.height = o.addUnit(i.height)), o.isDef(i.width) && (e.width = o.addUnit(i.width)), o.isDef(i.radius) && (e["border-radius"] = o.addUnit(i.radius), e.overflow = "hidden"), "".concat(o.objToStyle(e)).concat(i.customStyle);
        }),
        a = e.computed(function() {
          return "wd-img  ".concat(i.round ? "is-round" : "", " ").concat(i.customClass);
        }),
        u = e.ref("loading");

      function n(e) {
        u.value = "error", t("error", e);
      }

      function c(o) {
        i.enablePreview && i.src && "success" == u.value && e.index.previewImage({
          urls: [i.previewSrc || i.src]
        }), t("click", o);
      }

      function l(e) {
        u.value = "success", t("load", e);
      }
      return function(o, s) {
        return e.e({
          a: e.n$1("wd-img__image ".concat(o.customImage)),
          b: e.s("success" !== u.value ? "width: 0;height: 0;" : ""),
          c: o.src,
          d: o.mode,
          e: o.showMenuByLongpress,
          f: o.lazyLoad,
          g: e.o(l),
          h: e.o(n),
          i: "loading" === u.value
        }, (u.value, {}), {
          j: "error" === u.value
        }, (u.value, {}), {
          k: e.n$1(a.value),
          l: e.o(c),
          m: e.s(d.value)
        });
      };
    }
  }),
  i = e._export_sfc(r, [
    ["__scopeId", "data-v-fd7ed4c6"]
  ]);
wx.createComponent(i);