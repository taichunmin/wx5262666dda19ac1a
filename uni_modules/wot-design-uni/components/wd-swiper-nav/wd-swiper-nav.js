var t = require("../../../../common/vendor.js"),
  e = require("./types.js"),
  o = t.defineComponent({
    __name: "wd-swiper-nav",
    props: e.swiperNavprops,
    emits: ["change"],
    setup: function setup(e, _ref) {
      var o = _ref.emit;
      var n = o;

      function s(t) {
        n("change", {
          dir: t,
          source: "nav"
        });
      }
      return function(e, o) {
        return t.e({
          a: e.showControls
        }, e.showControls ? {
          b: t.o(function(t) {
            return s("prev");
          }),
          c: t.o(function(t) {
            return s("next");
          })
        } : {}, {
          d: e.total >= e.minShowNum
        }, e.total >= e.minShowNum ? t.e({
          e: "dots" === e.type || "dots-bar" === e.type
        }, "dots" === e.type || "dots-bar" === e.type ? {
          f: t.f(e.total, function(o, n, s) {
            return {
              a: n,
              b: t.n$1("wd-swiper-nav__item--".concat(e.type, " ").concat(e.current === n ? "is-active" : "", " is-").concat(e.direction))
            };
          })
        } : {}, {
          g: "fraction" === e.type
        }, "fraction" === e.type ? {
          h: t.t$1(e.current + 1),
          i: t.t$1(e.total)
        } : {}, {
          j: t.s(e.customStyle),
          k: t.n$1("wd-swiper-nav wd-swiper-nav--".concat(e.direction, " wd-swiper-nav--").concat(e.type, " wd-swiper-nav--").concat(e.indicatorPosition, " ").concat(e.customClass))
        }) : {});
      };
    }
  }),
  n = t._export_sfc(o, [
    ["__scopeId", "data-v-b08131c2"]
  ]);
wx.createComponent(n);