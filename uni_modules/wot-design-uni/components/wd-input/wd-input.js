var _regeneratorRuntime2 = require("../../../../@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("../../../../@babel/runtime/helpers/asyncToGenerator");
var e = require("../../../../common/vendor.js"),
  l = require("../common/util.js"),
  a = require("../composables/useCell.js"),
  o = require("../wd-form/types.js"),
  s = require("../composables/useParent.js"),
  r = require("../composables/useTranslate.js"),
  t = require("./types.js");
Math || i();
var i = function i() {
    return "../wd-icon/wd-icon.js";
  },
  n = e.defineComponent({
    name: "wd-input",
    options: {
      virtualHost: !0,
      addGlobalClass: !0,
      styleIsolation: "shared"
    },
    props: t.inputProps,
    emits: ["update:modelValue", "clear", "blur", "focus", "input", "keyboardheightchange", "confirm", "clicksuffixicon", "clickprefixicon", "click"],
    setup: function setup(t, _ref) {
      var i = _ref.emit;
      var n = t,
        u = i,
        c = e.useSlots(),
        _r$useTranslate = r.useTranslate("input"),
        d = _r$useTranslate.translate,
        p = e.ref(!1),
        f = e.ref(!1),
        m = e.ref(!1),
        v = e.ref(!1),
        h = e.ref(function() {
          var e = function(e) {
            var a = n.maxlength;
            if (l.isDef(a) && -1 !== a && String(e).length > a) return e.toString().slice(0, a);
            return e;
          }(n.modelValue);
          a = e, o = n.modelValue, l.isEqual(String(a), String(o)) || u("update:modelValue", e);
          var a, o;
          return e;
        }()),
        b = a.useCell();
      e.watch(function() {
        return n.focus;
      }, function(e) {
        m.value = e;
      }, {
        immediate: !0,
        deep: !0
      }), e.watch(function() {
        return n.modelValue;
      }, function(e) {
        h.value = l.isDef(e) ? String(e) : "";
      });
      var _s$useParent = s.useParent(o.FORM_KEY),
        x = _s$useParent.parent,
        $ = e.computed(function() {
          return l.isDef(n.placeholder) ? n.placeholder : d("placeholder");
        }),
        g = e.computed(function() {
          var e = n.disabled,
            l = n.readonly,
            a = n.clearable,
            o = n.clearTrigger;
          return !(!a || l || e || !h.value || !("always" === o || "focus" === n.clearTrigger && v.value));
        }),
        w = e.computed(function() {
          var e = n.disabled,
            a = n.readonly,
            o = n.maxlength,
            s = n.showWordLimit;
          return Boolean(!e && !a && l.isDef(o) && o > -1 && s);
        }),
        y = e.computed(function() {
          return x && n.prop && x.errorMessages && x.errorMessages[n.prop] ? x.errorMessages[n.prop] : "";
        }),
        _ = e.computed(function() {
          var e = !1;
          if (x && x.props.rules) {
            var _l = x.props.rules;
            for (var _a in _l) Object.prototype.hasOwnProperty.call(_l, _a) && _a === n.prop && Array.isArray(_l[_a]) && (e = _l[_a].some(function(e) {
              return e.required;
            }));
          }
          return n.required || n.rules.some(function(e) {
            return e.required;
          }) || e;
        }),
        I = e.computed(function() {
          return "wd-input  ".concat(n.label || c.label ? "is-cell" : "", " ").concat(n.center ? "is-center" : "", " ").concat(b.border.value ? "is-border" : "", " ").concat(n.size ? "is-" + n.size : "", " ").concat(n.error ? "is-error" : "", " ").concat(n.disabled ? "is-disabled" : "", "  ").concat(h.value && String(h.value).length > 0 ? "is-not-empty" : "", "  ").concat(n.noBorder ? "is-no-border" : "", " ").concat(n.customClass);
        }),
        S = e.computed(function() {
          return "wd-input__label ".concat(n.customLabelClass);
        }),
        k = e.computed(function() {
          return "wd-input__placeholder  ".concat(n.placeholderClass);
        }),
        j = e.computed(function() {
          return n.labelWidth ? l.objToStyle({
            "min-width": n.labelWidth,
            "max-width": n.labelWidth
          }) : "";
        });

      function C() {
        p.value = !p.value;
      }

      function q() {
        return _q.apply(this, arguments);
      }

      function _q() {
        _q = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee() {
          return _regeneratorRuntime2().wrap(function _callee$(_context) {
            while (1) switch (_context.prev = _context.next) {
              case 0:
                v.value = !1;
                h.value = "";
                n.focusWhenClear && (f.value = !0, m.value = !1);
                _context.next = 5;
                return l.pause();
              case 5:
                n.focusWhenClear && (m.value = !0, v.value = !0);
                u("update:modelValue", h.value);
                u("clear");
              case 8:
              case "end":
                return _context.stop();
            }
          }, _callee);
        }));
        return _q.apply(this, arguments);
      }

      function P() {
        return _P.apply(this, arguments);
      }

      function _P() {
        _P = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee2() {
          return _regeneratorRuntime2().wrap(function _callee2$(_context2) {
            while (1) switch (_context2.prev = _context2.next) {
              case 0:
                _context2.next = 2;
                return l.pause(150);
              case 2:
                f.value ? f.value = !1 : (v.value = !1, u("blur", {
                  value: h.value
                }));
              case 3:
              case "end":
                return _context2.stop();
            }
          }, _callee2);
        }));
        return _P.apply(this, arguments);
      }

      function V(_ref2) {
        var e = _ref2.detail;
        v.value = !0, u("focus", e);
      }

      function T(_ref3) {
        var e = _ref3.detail;
        u("update:modelValue", h.value), u("input", e);
      }

      function W(_ref4) {
        var e = _ref4.detail;
        u("keyboardheightchange", e);
      }

      function E(_ref5) {
        var e = _ref5.detail;
        u("confirm", e);
      }

      function M() {
        u("clicksuffixicon");
      }

      function D() {
        u("clickprefixicon");
      }

      function O(e) {
        u("click", e);
      }
      return function(l, a) {
        return e.e({
          a: l.label || l.$slots.label
        }, l.label || l.$slots.label ? e.e({
          b: _.value && "before" === l.markerSide
        }, (_.value && l.markerSide, {}), {
          c: l.prefixIcon || l.$slots.prefix
        }, l.prefixIcon || l.$slots.prefix ? e.e({
          d: l.prefixIcon && !l.$slots.prefix
        }, l.prefixIcon && !l.$slots.prefix ? {
          e: e.o(D),
          f: e.p({
            "custom-class": "wd-input__icon",
            name: l.prefixIcon
          })
        } : {}) : {}, {
          g: l.label && !l.$slots.label
        }, l.label && !l.$slots.label ? {
          h: e.t$1(l.label)
        } : (l.$slots.label, {}), {
          i: l.$slots.label,
          j: _.value && "after" === l.markerSide
        }, (_.value && l.markerSide, {}), {
          k: e.n$1(S.value),
          l: e.s(j.value)
        }) : {}, {
          m: (l.prefixIcon || l.$slots.prefix) && !l.label
        }, !l.prefixIcon && !l.$slots.prefix || l.label ? {} : e.e({
          n: l.prefixIcon && !l.$slots.prefix
        }, l.prefixIcon && !l.$slots.prefix ? {
          o: e.o(D),
          p: e.p({
            "custom-class": "wd-input__icon",
            name: l.prefixIcon
          })
        } : {}), {
          q: e.n$1(l.prefixIcon ? "wd-input__inner--prefix" : ""),
          r: e.n$1(w.value ? "wd-input__inner--count" : ""),
          s: e.n$1(l.alignRight ? "is-align-right" : ""),
          t: e.n$1(l.customInputClass),
          v: l.type,
          w: l.showPassword && !p.value,
          x: $.value,
          y: l.disabled || l.readonly,
          z: l.maxlength,
          A: m.value,
          B: l.confirmType,
          C: l.confirmHold,
          D: l.cursor,
          E: l.cursorSpacing,
          F: l.placeholderStyle,
          G: l.selectionStart,
          H: l.selectionEnd,
          I: l.adjustPosition,
          J: l.holdKeyboard,
          K: l.alwaysEmbed,
          L: k.value,
          M: l.ignoreCompositionEvent,
          N: l.inputmode,
          O: e.o([function(e) {
            return h.value = e.detail.value;
          }, T]),
          P: e.o(V),
          Q: e.o(P),
          R: e.o(E),
          S: e.o(W),
          T: h.value,
          U: n.readonly
        }, (n.readonly, {}), {
          V: g.value || l.showPassword || l.suffixIcon || w.value || l.$slots.suffix
        }, g.value || l.showPassword || l.suffixIcon || w.value || l.$slots.suffix ? e.e({
          W: g.value
        }, g.value ? {
          X: e.o(q),
          Y: e.p({
            "custom-class": "wd-input__clear",
            name: "error-fill"
          })
        } : {}, {
          Z: l.showPassword
        }, l.showPassword ? {
          aa: e.o(C),
          ab: e.p({
            "custom-class": "wd-input__icon",
            name: p.value ? "view" : "eye-close"
          })
        } : {}, {
          ac: w.value
        }, w.value ? {
          ad: e.t$1(String(h.value).length),
          ae: e.n$1(h.value && String(h.value).length > 0 ? "wd-input__count-current" : ""),
          af: e.n$1(String(h.value).length > l.maxlength ? "is-error" : ""),
          ag: e.t$1(l.maxlength)
        } : {}, {
          ah: l.suffixIcon && !l.$slots.suffix
        }, l.suffixIcon && !l.$slots.suffix ? {
          ai: e.o(M),
          aj: e.p({
            "custom-class": "wd-input__icon",
            name: l.suffixIcon
          })
        } : {}) : {}, {
          ak: y.value
        }, y.value ? {
          al: e.t$1(y.value)
        } : {}, {
          am: e.n$1(I.value),
          an: e.s(l.customStyle),
          ao: e.o(O)
        });
      };
    }
  }),
  u = e._export_sfc(n, [
    ["__scopeId", "data-v-21702c63"]
  ]);
wx.createComponent(u);