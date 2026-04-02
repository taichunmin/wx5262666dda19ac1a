require("../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../common/vendor.js"),
  t = require("../common/util.js"),
  o = require("./types.js"),
  r = require("../../dayjs/index.js"),
  s = e.defineComponent({
    name: "wd-text",
    options: {
      virtualHost: !0,
      addGlobalClass: !0,
      styleIsolation: "shared"
    },
    props: o.textProps,
    emits: ["click"],
    setup: function setup(o, _ref) {
      var s = _ref.emit;
      var n = o,
        i = s,
        c = e.ref("");
      e.watch(function() {
        return {
          type: n.type,
          text: n.text,
          mode: n.mode,
          color: n.color,
          bold: n.bold,
          lines: n.lines,
          format: n.format
        };
      }, function(_ref2) {
        var e = _ref2.type;
        var o = ["primary", "error", "warning", "success", "default"];
        e && !o.includes(e) && console.error("type must be one of ".concat(o.toString())),
          function() {
            var e = n.type,
              o = n.color,
              r = n.bold,
              s = n.lines,
              i = [];
            o || i.push("is-".concat(e));
            t.isDef(s) && i.push("is-lines-".concat(s));
            r && i.push("is-bold"), c.value = i.join(" ");
          }();
      }, {
        deep: !0,
        immediate: !0
      });
      var l = e.computed(function() {
          return "wd-text ".concat(n.customClass, " ").concat(c.value);
        }),
        u = e.computed(function() {
          var e = {};
          return n.color && (e.color = n.color), n.size && (e["font-size"] = "".concat(n.size)), n.lineHeight && (e["line-height"] = "".concat(n.lineHeight)), n.decoration && (e["text-decoration"] = "".concat(n.decoration)), "".concat(t.objToStyle(e)).concat(n.customStyle);
        });
      var f = e.computed(function() {
        var e = n.text,
          t = n.mode,
          o = n.format;
        return "date" === t ? r.dayjs(Number(e)).format("YYYY-MM-DD") : "price" === t ? function(e) {
          var t = (e = Number(e).toFixed(2)).split(".");
          var o = t[0];
          var r = t.length > 1 ? "." + t[1] : "",
            s = /(\d+)(\d{3})/;
          for (; s.test(o);) o = o.replace(s, "$1,$2");
          return o + r;
        }(e) : function(e, t, o) {
          if (t) {
            if ("phone" === o) return e.replace(/^(\d{3})\d{4}(\d{4})$/, "$1****$2");
            if ("name" === o) return e.replace(/^(.).*(.)$/, "$1**$2");
            throw new Error("mode must be one of phone or name for encryption");
          }
          return e;
        }("".concat(e), o, t);
      });

      function d(e) {
        i("click", e);
      }
      return function(t, o) {
        return e.e({
          a: t.$slots.prefix || t.prefix
        }, t.$slots.prefix || t.prefix ? {
          b: e.t$1(t.prefix)
        } : {}, {
          c: e.t$1(f.value),
          d: t.$slots.suffix || t.suffix
        }, t.$slots.suffix || t.suffix ? {
          e: e.t$1(t.suffix)
        } : {}, {
          f: e.o(d),
          g: e.n$1(l.value),
          h: e.s(u.value)
        });
      };
    }
  }),
  n = e._export_sfc(s, [
    ["__scopeId", "data-v-fb24b9bf"]
  ]);
wx.createComponent(n);