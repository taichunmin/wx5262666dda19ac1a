var e = require("../../../../common/vendor.js"),
  o = require("./types.js"),
  t = require("../common/util.js");
Math || (a + l + n)();
var n = function n() {
    return "../wd-popup/wd-popup.js";
  },
  a = function a() {
    return "../wd-icon/wd-icon.js";
  },
  l = function l() {
    return "../wd-loading/wd-loading.js";
  },
  s = e.defineComponent({
    name: "wd-action-sheet",
    options: {
      addGlobalClass: !0,
      virtualHost: !0,
      styleIsolation: "shared"
    },
    props: o.actionSheetProps,
    emits: ["select", "click-modal", "cancel", "closed", "close", "open", "opened", "update:modelValue"],
    setup: function setup(o, _ref) {
      var n = _ref.emit;
      var a = o,
        l = n,
        s = e.ref([]),
        c = e.ref(!1);

      function i() {
        return a.panels.length && !t.isArray(a.panels[0]);
      }

      function d(e, o, t) {
        if ("action" === o) {
          if (a.actions[e].disabled || a.actions[e].loading) return;
          l("select", {
            item: a.actions[e],
            index: e
          });
        } else i() ? l("select", {
          item: a.panels[Number(t)],
          index: t
        }) : l("select", {
          item: a.panels[e][Number(t)],
          rowIndex: e,
          colIndex: t
        });
        a.closeOnClickAction && p();
      }

      function r() {
        l("click-modal");
      }

      function u() {
        l("cancel"), p();
      }

      function p() {
        l("update:modelValue", !1), l("close");
      }

      function m() {
        l("open");
      }

      function h() {
        l("opened");
      }

      function f() {
        l("closed");
      }
      return e.watch(function() {
          return a.panels;
        }, function() {
          s.value = i() ? [a.panels] : a.panels;
        }, {
          deep: !0,
          immediate: !0
        }), e.watch(function() {
          return a.modelValue;
        }, function(e) {
          c.value = e;
        }, {
          deep: !0,
          immediate: !0
        }),
        function(o, t) {
          return e.e({
            a: o.title
          }, o.title ? {
            b: e.t$1(o.title),
            c: e.o(p),
            d: e.p({
              "custom-class": "wd-action-sheet__close",
              name: "add"
            }),
            e: e.n$1("wd-action-sheet__header ".concat(o.customHeaderClass))
          } : {}, {
            f: o.actions && o.actions.length
          }, o.actions && o.actions.length ? {
            g: e.f(o.actions, function(o, t, n) {
              return e.e({
                a: o.loading
              }, o.loading ? {
                b: "11a2f132-2-" + n + ",11a2f132-0",
                c: e.p({
                  "custom-class": "`wd-action-sheet__action-loading"
                })
              } : {
                d: e.t$1(o.name)
              }, {
                e: !o.loading && o.subname
              }, !o.loading && o.subname ? {
                f: e.t$1(o.subname)
              } : {}, {
                g: t,
                h: e.n$1("wd-action-sheet__action ".concat(o.disabled ? "wd-action-sheet__action--disabled" : "", "  ").concat(o.loading ? "wd-action-sheet__action--loading" : "")),
                i: e.s("color: ".concat(o.color)),
                j: e.o(function(e) {
                  return d(t, "action");
                }, t)
              });
            })
          } : {}, {
            h: s.value && s.value.length
          }, s.value && s.value.length ? {
            i: e.f(s.value, function(o, t, n) {
              return {
                a: e.f(o, function(o, n, a) {
                  return {
                    a: o.iconUrl,
                    b: e.t$1(o.title),
                    c: n,
                    d: e.o(function(e) {
                      return d(t, "panels", n);
                    }, n)
                  };
                }),
                b: t
              };
            })
          } : {}, {
            j: o.cancelText
          }, o.cancelText ? {
            k: e.t$1(o.cancelText),
            l: e.o(u)
          } : {}, {
            m: e.n$1("wd-action-sheet ".concat(o.customClass)),
            n: e.s("".concat(o.actions && o.actions.length || o.panels && o.panels.length ? "margin: 0 10px calc(var(--window-bottom) + 10px) 10px; border-radius: 16px;" : "margin-bottom: var(--window-bottom);", " ").concat(o.customStyle)),
            o: e.o(m),
            p: e.o(p),
            q: e.o(h),
            r: e.o(f),
            s: e.o(r),
            t: e.o(function(e) {
              return c.value = e;
            }),
            v: e.p({
              "custom-class": "wd-action-sheet__popup",
              "custom-style": "" + (o.actions && o.actions.length || o.panels && o.panels.length ? "background: transparent;" : ""),
              duration: o.duration,
              position: "bottom",
              "close-on-click-modal": o.closeOnClickModal,
              "safe-area-inset-bottom": o.safeAreaInsetBottom,
              "lazy-render": o.lazyRender,
              "root-portal": o.rootPortal,
              "z-index": o.zIndex,
              modelValue: c.value
            })
          });
        };
    }
  }),
  c = e._export_sfc(s, [
    ["__scopeId", "data-v-11a2f132"]
  ]);
wx.createComponent(c);