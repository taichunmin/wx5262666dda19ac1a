var e = require("../../../../common/vendor.js"),
  o = require("./types.js");
Math || (l + t + a + s)();
var t = function t() {
    return "../wd-icon/wd-icon.js";
  },
  l = function l() {
    return "../wd-overlay/wd-overlay.js";
  },
  a = function a() {
    return "../wd-transition/wd-transition.js";
  },
  s = function s() {
    return "../wd-root-portal/wd-root-portal.js";
  },
  n = e.defineComponent({
    name: "wd-popup",
    options: {
      virtualHost: !0,
      addGlobalClass: !0,
      styleIsolation: "shared"
    },
    props: o.popupProps,
    emits: ["update:modelValue", "before-enter", "enter", "before-leave", "leave", "after-leave", "after-enter", "click-modal", "close"],
    setup: function setup(o, _ref) {
      var t = _ref.emit;
      var l = o,
        a = t,
        s = e.computed(function() {
          return l.transition ? l.transition : "center" === l.position ? ["zoom-in", "fade"] : "left" === l.position ? "slide-left" : "right" === l.position ? "slide-right" : "bottom" === l.position ? "slide-up" : "top" === l.position ? "slide-down" : "slide-up";
        }),
        n = e.ref(0),
        r = e.computed(function() {
          return "z-index:".concat(l.zIndex, "; padding-bottom: ").concat(n.value, "px;").concat(l.customStyle);
        }),
        d = e.computed(function() {
          return "wd-popup wd-popup--".concat(l.position, " ").concat(l.transition || "center" !== l.position ? "" : "is-deep", " ").concat(l.customClass || "");
        });

      function i() {
        a("click-modal"), l.closeOnClickModal && c();
      }

      function c() {
        a("close"), a("update:modelValue", !1);
      }

      function p() {}
      return e.onBeforeMount(function() {
          if (l.safeAreaInsetBottom) {
            var _e$index$getSystemInf = e.index.getSystemInfoSync(),
              _o = _e$index$getSystemInf.safeArea,
              _t = _e$index$getSystemInf.screenHeight,
              _l = _e$index$getSystemInf.safeAreaInsets;
            n.value = _o ? _t - (_o.bottom || 0) : 0;
          }
        }),
        function(o, t) {
          return e.e({
            a: o.rootPortal
          }, o.rootPortal ? e.e({
            b: o.modal
          }, o.modal ? {
            c: e.o(i),
            d: e.o(p),
            e: e.p({
              show: o.modelValue,
              "z-index": o.zIndex,
              "lock-scroll": o.lockScroll,
              duration: o.duration,
              "custom-style": o.modalStyle
            })
          } : {}, {
            f: o.closable
          }, o.closable ? {
            g: e.o(c),
            h: e.p({
              "custom-class": "wd-popup__close",
              name: "add"
            })
          } : {}, {
            i: e.o(function(e) {
              return a("before-enter");
            }),
            j: e.o(function(e) {
              return a("enter");
            }),
            k: e.o(function(e) {
              return a("after-enter");
            }),
            l: e.o(function(e) {
              return a("before-leave");
            }),
            m: e.o(function(e) {
              return a("leave");
            }),
            n: e.o(function(e) {
              return a("after-leave");
            }),
            o: e.p({
              "lazy-render": o.lazyRender,
              "custom-class": d.value,
              "custom-style": r.value,
              duration: o.duration,
              show: o.modelValue,
              name: s.value,
              destroy: o.hideWhenClose
            })
          }) : e.e({
            p: o.modal
          }, o.modal ? {
            q: e.o(i),
            r: e.o(p),
            s: e.p({
              show: o.modelValue,
              "z-index": o.zIndex,
              "lock-scroll": o.lockScroll,
              duration: o.duration,
              "custom-style": o.modalStyle
            })
          } : {}, {
            t: o.closable
          }, o.closable ? {
            v: e.o(c),
            w: e.p({
              "custom-class": "wd-popup__close",
              name: "add"
            })
          } : {}, {
            x: e.o(function(e) {
              return a("before-enter");
            }),
            y: e.o(function(e) {
              return a("enter");
            }),
            z: e.o(function(e) {
              return a("after-enter");
            }),
            A: e.o(function(e) {
              return a("before-leave");
            }),
            B: e.o(function(e) {
              return a("leave");
            }),
            C: e.o(function(e) {
              return a("after-leave");
            }),
            D: e.p({
              "lazy-render": o.lazyRender,
              "custom-class": d.value,
              "custom-style": r.value,
              duration: o.duration,
              show: o.modelValue,
              name: s.value,
              destroy: o.hideWhenClose
            })
          }));
        };
    }
  }),
  r = e._export_sfc(n, [
    ["__scopeId", "data-v-161bc30f"]
  ]);
wx.createComponent(r);