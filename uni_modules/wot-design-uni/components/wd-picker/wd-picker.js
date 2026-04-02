var e = require("../../../../common/vendor.js"),
  l = require("../common/util.js"),
  a = require("../wd-picker-view/types.js"),
  o = require("../composables/useTranslate.js"),
  t = require("./types.js");
Math || (u + i + n + s)();
var u = function u() {
    return "../wd-icon/wd-icon.js";
  },
  s = function s() {
    return "../wd-popup/wd-popup.js";
  },
  n = function n() {
    return "../wd-picker-view/wd-picker-view.js";
  },
  i = function i() {
    return "../wd-cell/wd-cell.js";
  },
  r = e.defineComponent({
    name: "wd-picker",
    options: {
      virtualHost: !0,
      addGlobalClass: !0,
      styleIsolation: "shared"
    },
    props: t.pickerProps,
    emits: ["confirm", "open", "cancel", "clear", "update:modelValue"],
    setup: function setup(t, _ref) {
      var u = _ref.expose,
        s = _ref.emit;
      var _o$useTranslate = o.useTranslate("picker"),
        n = _o$useTranslate.translate,
        i = t,
        r = s,
        c = e.ref(null),
        d = e.ref(!1),
        m = e.ref(!1),
        p = e.ref(""),
        v = e.ref(""),
        f = e.ref([]),
        h = e.ref([]),
        g = e.ref(!1),
        y = e.ref(!1),
        b = e.computed(function() {
          return i.loading || d.value;
        });
      e.watch(function() {
        return i.displayFormat;
      }, function(e) {
        e && !l.isFunction(e) && console.error("The type of displayFormat must be Function"), c.value && 0 !== c.value.getSelectedIndex().length && _(i.modelValue);
      }, {
        immediate: !0,
        deep: !0
      }), e.watch(function() {
        return i.modelValue;
      }, function(e) {
        v.value = e, _(e);
      }, {
        deep: !0,
        immediate: !0
      }), e.watch(function() {
        return i.columns;
      }, function(e) {
        f.value = l.deepClone(e), h.value = l.deepClone(e), 0 === e.length ? (v.value = l.isArray(i.modelValue) ? [] : "", p.value = "") : _(i.modelValue);
      }, {
        deep: !0,
        immediate: !0
      }), e.watch(function() {
        return i.columnChange;
      }, function(e) {
        e && !l.isFunction(e) && console.error("The type of columnChange must be Function");
      }, {
        deep: !0,
        immediate: !0
      });
      var w = e.computed(function() {
          return i.clearable && !i.disabled && !i.readonly && p.value.length > 0;
        }),
        k = e.computed(function() {
          return !i.disabled && !i.readonly && !w.value;
        }),
        C = e.computed(function() {
          var e = ["wd-picker__cell"];
          return i.disabled && e.push("is-disabled"), i.readonly && e.push("is-readonly"), i.error && e.push("is-error"), p.value || e.push("wd-picker__cell--placeholder"), e.join(" ");
        }),
        _e$getCurrentInstance = e.getCurrentInstance(),
        $ = _e$getCurrentInstance.proxy;

      function _(o) {
        l.isArray(o) && o.length > 0 || l.isDef(o) && !l.isArray(o) && "" !== o ? c.value ? e.nextTick$1(function() {
          F(c.value.getSelects());
        }) : F(function(e) {
          var o = a.formatArray(i.columns, i.valueKey, i.labelKey);
          if (0 === i.columns.length) return;
          if ("" === e || !l.isDef(e) || l.isArray(e) && 0 === e.length) return;
          var t = l.getType(e);
          if (-1 === ["string", "number", "boolean", "array"].indexOf(t)) return [];
          0 === (e = (e = l.isArray(e) ? e : [e]).slice(0, o.length)).length && (e = o.map(function() {
            return 0;
          }));
          var u = [];
          e.forEach(function(e, l) {
            var a = o[l].findIndex(function(l) {
              return l[i.valueKey].toString() === e.toString();
            });
            a = -1 === a ? 0 : a, u.push(a);
          });
          var s = u.map(function(e, l) {
            return o[l][e];
          });
          if (1 === s.length) return s[0];
          return s;
        }(o)) : p.value = "";
      }

      function V() {
        i.disabled || i.readonly || (r("open"), m.value = !0, v.value = i.modelValue, f.value = h.value);
      }

      function x() {
        m.value = !1, r("cancel");
        var e = setTimeout(function() {
          clearTimeout(e), l.isDef(c.value) && c.value.resetColumns(h.value);
        }, 300);
      }

      function j() {
        if (b.value) return;
        if (g.value) return void(y.value = !0);
        var e = i.beforeConfirm;
        e && l.isFunction(e) ? e(v.value, function(e) {
          e && A();
        }, $.$.exposed) : A();
      }

      function A() {
        if (b.value || i.disabled) return void(m.value = !1);
        var e = c.value.getSelects(),
          a = c.value.getValues(),
          o = c.value.getColumnsData();
        m.value = !1, h.value = l.deepClone(o), r("update:modelValue", a), F(e), r("confirm", {
          value: a,
          selectedItems: e
        });
      }

      function T(_ref2) {
        var e = _ref2.value;
        v.value = e;
      }

      function F(e) {
        if (l.isArray(e) && !e.length || !e) return;
        var a = i.valueKey,
          o = i.labelKey;
        p.value = (i.displayFormat || l.defaultDisplayFormat)(e, {
          valueKey: a,
          labelKey: o
        });
      }

      function K() {}

      function q() {
        g.value = !0;
      }

      function I() {
        g.value = !1, y.value && (y.value = !1, j());
      }

      function S() {
        var e = l.isArray(v.value) ? [] : "";
        r("update:modelValue", e), r("clear");
      }
      return e.onMounted(function() {
          _(i.modelValue);
        }), e.onBeforeMount(function() {
          f.value = l.deepClone(i.columns), h.value = l.deepClone(i.columns);
        }), u({
          close: function close() {
            x();
          },
          open: function open() {
            V();
          },
          setLoading: function setLoading(e) {
            d.value = e;
          }
        }),
        function(l, a) {
          return e.e({
            a: !l.$slots.default
          }, l.$slots.default ? {
            j: e.o(V)
          } : e.e({
            b: l.$slots.label
          }, (l.$slots.label, {}), {
            c: k.value
          }, k.value ? {
            d: e.p({
              "custom-class": "wd-picker__arrow",
              name: "arrow-right"
            })
          } : w.value ? {
            f: e.p({
              "custom-class": "wd-picker__clear",
              name: "error-fill"
            }),
            g: e.o(S)
          } : {}, {
            e: w.value,
            h: e.o(V),
            i: e.p({
              title: l.label,
              value: p.value ? p.value : l.placeholder || e.unref(n)("placeholder"),
              required: l.required,
              size: l.size,
              "title-width": l.labelWidth,
              prop: l.prop,
              rules: l.rules,
              clickable: !l.disabled && !l.readonly,
              "value-align": l.alignRight ? "right" : "left",
              "custom-class": C.value,
              "custom-style": l.customStyle,
              "custom-title-class": l.customLabelClass,
              "custom-value-class": l.customValueClass,
              ellipsis: l.ellipsis,
              "use-title-slot": !!l.$slots.label,
              "marker-side": l.markerSide
            })
          }), {
            k: e.t$1(l.cancelButtonText || e.unref(n)("cancel")),
            l: e.o(x),
            m: l.title
          }, l.title ? {
            n: e.t$1(l.title)
          } : {}, {
            o: e.t$1(l.confirmButtonText || e.unref(n)("done")),
            p: e.n$1("wd-picker__action " + (b.value ? "is-loading" : "")),
            q: e.o(j),
            r: e.o(K),
            s: e.sr(c, "1ec1b6e7-4,1ec1b6e7-3", {
              k: "pickerViewWd"
            }),
            t: e.o(T),
            v: e.o(q),
            w: e.o(I),
            x: e.o(function(e) {
              return v.value = e;
            }),
            y: e.p({
              "custom-class": l.customViewClass,
              columns: f.value,
              loading: b.value,
              "loading-color": l.loadingColor,
              "columns-height": l.columnsHeight,
              "value-key": l.valueKey,
              "label-key": l.labelKey,
              "immediate-change": l.immediateChange,
              "column-change": l.columnChange,
              modelValue: v.value
            }),
            z: e.o(x),
            A: e.o(function(e) {
              return m.value = e;
            }),
            B: e.p({
              position: "bottom",
              "hide-when-close": !1,
              "close-on-click-modal": l.closeOnClickModal,
              "z-index": l.zIndex,
              "safe-area-inset-bottom": l.safeAreaInsetBottom,
              "root-portal": l.rootPortal,
              "custom-class": "wd-picker__popup",
              modelValue: m.value
            }),
            C: e.n$1("wd-picker ".concat(l.disabled ? "is-disabled" : "", " ").concat(l.size ? "is-" + l.size : "", " ").concat(l.alignRight ? "is-align-right" : "", " ").concat(l.error ? "is-error" : "", " ").concat(l.customClass)),
            D: e.s(l.customStyle)
          });
        };
    }
  }),
  c = e._export_sfc(r, [
    ["__scopeId", "data-v-1ec1b6e7"]
  ]);
wx.createComponent(c);