var e = require("../../../../common/vendor.js"),
  l = require("../composables/useCell.js"),
  s = require("../composables/useParent.js"),
  t = require("../wd-form/types.js"),
  r = require("./types.js"),
  i = require("../common/util.js");
Math || o();
var o = function o() {
    return "../wd-icon/wd-icon.js";
  },
  a = e.defineComponent({
    name: "wd-cell",
    options: {
      addGlobalClass: !0,
      virtualHost: !0,
      styleIsolation: "shared"
    },
    props: r.cellProps,
    emits: ["click"],
    setup: function setup(r, _ref) {
      var o = _ref.emit;
      var a = r,
        c = o,
        n = e.useSlots(),
        u = l.useCell(),
        d = e.computed(function() {
          return Boolean(i.isDef(a.border) ? a.border : u.border.value);
        }),
        _s$useParent = s.useParent(t.FORM_KEY),
        p = _s$useParent.parent,
        m = e.computed(function() {
          return p && a.prop && p.errorMessages && p.errorMessages[a.prop] ? p.errorMessages[a.prop] : "";
        }),
        v = e.computed(function() {
          var e = !1;
          if (p && p.props.rules) {
            var _l = p.props.rules;
            for (var _s in _l) Object.prototype.hasOwnProperty.call(_l, _s) && _s === a.prop && Array.isArray(_l[_s]) && (e = _l[_s].some(function(e) {
              return e.required;
            }));
          }
          return a.required || a.rules.some(function(e) {
            return e.required;
          }) || e;
        }),
        b = e.computed(function() {
          var e = n.icon || a.icon,
            l = n.title && a.useTitleSlot || a.title,
            s = n.label || a.label;
          return e || l || s;
        });

      function $() {
        var l = a.to;
        (a.clickable || a.isLink) && c("click"), l && a.isLink && (a.replace ? e.index.redirectTo({
          url: l
        }) : e.index.navigateTo({
          url: l
        }));
      }
      return function(l, s) {
        return e.e({
          a: b.value
        }, b.value ? e.e({
          b: v.value && "before" === l.markerSide
        }, (v.value && l.markerSide, {}), {
          c: l.icon
        }, l.icon ? {
          d: e.p({
            name: l.icon,
            size: l.iconSize,
            "custom-class": "wd-cell__icon  ".concat(l.customIconClass)
          })
        } : {}, {
          e: l.useTitleSlot && l.$slots.title
        }, l.useTitleSlot && l.$slots.title ? {} : l.title ? {
          g: e.t$1(l.title),
          h: e.n$1(l.customTitleClass)
        } : {}, {
          f: l.title,
          i: l.label
        }, l.label ? {
          j: e.t$1(l.label),
          k: e.n$1("wd-cell__label ".concat(l.customLabelClass))
        } : {}, {
          l: v.value && "after" === l.markerSide
        }, (v.value && l.markerSide, {}), {
          m: e.s(l.titleWidth ? "min-width:" + l.titleWidth + ";max-width:" + l.titleWidth + ";" : "")
        }) : {}, {
          n: e.t$1(l.value),
          o: e.n$1("wd-cell__value ".concat(l.customValueClass, " wd-cell__value--").concat(l.valueAlign, " ").concat(l.ellipsis ? "wd-cell__value--ellipsis" : "")),
          p: l.isLink
        }, l.isLink ? {
          q: e.p({
            "custom-class": "wd-cell__arrow-right",
            name: "arrow-right"
          })
        } : {}, {
          r: m.value
        }, m.value ? {
          s: e.t$1(m.value)
        } : {}, {
          t: e.n$1(l.vertical ? "is-vertical" : ""),
          v: e.n$1(d.value ? "is-border" : ""),
          w: e.n$1(l.size ? "is-" + l.size : ""),
          x: e.n$1(l.center ? "is-center" : ""),
          y: e.n$1(l.customClass),
          z: e.s(l.customStyle),
          A: l.isLink || l.clickable ? "is-hover" : "none",
          B: e.o($)
        });
      };
    }
  }),
  c = e._export_sfc(a, [
    ["__scopeId", "data-v-7aeca375"]
  ]);
wx.createComponent(c);