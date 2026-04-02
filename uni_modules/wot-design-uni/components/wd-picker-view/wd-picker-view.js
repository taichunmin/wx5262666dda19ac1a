var e = require("../../../../common/vendor.js"),
  n = require("../common/util.js"),
  t = require("./types.js");
Math || l();
var l = function l() {
    return "../wd-loading/wd-loading.js";
  },
  a = e.defineComponent({
    name: "wd-picker-view",
    options: {
      virtualHost: !0,
      addGlobalClass: !0,
      styleIsolation: "shared"
    },
    props: t.pickerViewProps,
    emits: ["change", "pickstart", "pickend", "update:modelValue"],
    setup: function setup(l, _ref) {
      var a = _ref.expose,
        o = _ref.emit;
      var u = l,
        i = o,
        r = e.ref([]),
        c = e.ref([]);
      e.watch([function() {
        return u.modelValue;
      }, function() {
        return u.columns;
      }], function(e, l) {
        n.isEqual(l[1], e[1]) || (n.isArray(e[1]) && e[1].length > 0 ? r.value = t.formatArray(e[1], u.valueKey, u.labelKey) : (r.value = [], c.value = [])), n.isDef(e[0]) && function(e) {
          if (0 === r.value.length) return void(c.value = []);
          ("" === e || !n.isDef(e) || n.isArray(e) && 0 === e.length) && (e = r.value.map(function(e) {
            return e[0][u.valueKey];
          }));
          var t = n.getType(e),
            l = ["string", "number", "boolean", "array"]; -
          1 === l.indexOf(t) && console.error("value must be one of ".concat(l.toString()));
          e = (e = n.isArray(e) ? e : [e]).slice(0, r.value.length);
          var a = n.deepClone(c.value);
          e.forEach(function(e, n) {
            var t = r.value[n].findIndex(function(n) {
              return n[u.valueKey].toString() === e.toString();
            });
            t = -1 === t ? 0 : t, a = d(n, t, a);
          }), c.value = a.slice(0, e.length);
        }(e[0]);
      }, {
        deep: !0,
        immediate: !0
      });
      var _e$getCurrentInstance = e.getCurrentInstance(),
        s = _e$getCurrentInstance.proxy;

      function d(e, t, l) {
        var a = r.value[e];
        if (!a || !a[t]) throw Error("The value to select with Col:".concat(e, " Row:").concat(t, " is incorrect"));
        var o = n.deepClone(l);
        if (o[e] = t, a[t].disabled) {
          var _n = a.slice(0, t).reverse().findIndex(function(e) {
              return !e.disabled;
            }),
            _l = a.slice(t + 1).findIndex(function(e) {
              return !e.disabled;
            }); -
          1 !== _n ? o[e] = t - 1 - _n : -1 !== _l ? o[e] = t + 1 + _l : void 0 === o[e] && (o[e] = 0);
        }
        return o;
      }

      function v(_ref2) {
        var t = _ref2.detail.value;
        var l = function(e) {
          e = e.slice(0, r.value.length);
          var t = n.deepClone(c.value);
          var l = n.deepClone(c.value);
          e.forEach(function(e, a) {
            (e = n.range(e, 0, r.value[a].length - 1)) !== t[a] && (l = d(a, e, l));
          });
          var a = function(e, n) {
            if (!e || !n) return -1;
            return e.findIndex(function(e, t) {
              return e !== n[t];
            });
          }(l, t);
          if (-1 === a) return;
          var o = l[a];
          return 1 === l.length ? o : a;
        }(t = t.map(function(e) {
          return Number(e || 0);
        }));
        c.value = n.deepClone(t), e.nextTick$1(function() {
          c.value = function(e) {
            var t = n.deepClone(e);
            return e.forEach(function(e, l) {
              e = n.range(e, 0, r.value[l].length - 1), t = d(l, e, t);
            }), t;
          }(t), u.columnChange ? u.columnChange.length < 4 ? (u.columnChange(s.$.exposed, g(), l || 0, function() {}), m(l || 0)) : u.columnChange(s.$.exposed, g(), l || 0, function() {
            m(l || 0);
          }) : m(l || 0);
        });
      }

      function m(e) {
        var t = p();
        n.isEqual(t, u.modelValue) || (i("update:modelValue", t), setTimeout(function() {
          i("change", {
            picker: s.$.exposed,
            value: t,
            index: e
          });
        }, 0));
      }

      function g() {
        var e = c.value.map(function(e, n) {
          return r.value[n][e];
        });
        return 1 === e.length ? e[0] : e;
      }

      function p() {
        var e = u.valueKey,
          n = c.value.map(function(n, t) {
            return r.value[t][n][e];
          });
        return 1 === n.length ? n[0] : n;
      }

      function f() {
        i("pickstart");
      }

      function h() {
        i("pickend");
      }
      return a({
          getSelects: g,
          getValues: p,
          setColumnData: function setColumnData(e, n) {
            var l = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
            r.value[e] = t.formatArray(n, u.valueKey, u.labelKey).reduce(function(e, n) {
              return e.concat(n);
            }, []), c.value = d(e, l, c.value);
          },
          getColumnsData: function getColumnsData() {
            return n.deepClone(r.value);
          },
          getColumnData: function getColumnData(e) {
            return r.value[e];
          },
          getColumnIndex: function getColumnIndex(e) {
            return c.value[e];
          },
          getLabels: function getLabels() {
            var e = u.labelKey;
            return c.value.map(function(n, t) {
              return r.value[t][n][e];
            });
          },
          getSelectedIndex: function getSelectedIndex() {
            return c.value;
          },
          resetColumns: function resetColumns(e) {
            n.isArray(e) && e.length && (r.value = t.formatArray(e, u.valueKey, u.labelKey));
          }
        }),
        function(n, t) {
          return e.e({
            a: n.loading
          }, n.loading ? {
            b: e.p({
              color: n.loadingColor
            })
          } : {}, {
            c: e.f(r.value, function(t, l, a) {
              return {
                a: e.f(t, function(t, a, o) {
                  return {
                    a: e.t$1(t[n.labelKey]),
                    b: a,
                    c: e.n$1("wd-picker-view-column__item ".concat(t.disabled ? "wd-picker-view-column__item--disabled" : "", "  ").concat(c.value[l] == a ? "wd-picker-view-column__item--active" : ""))
                  };
                }),
                b: l
              };
            }),
            d: e.s("line-height: ".concat(n.itemHeight, "px;")),
            e: "height: ".concat(n.itemHeight, "px;"),
            f: e.s("height: ".concat(n.columnsHeight - 20, "px;")),
            g: c.value,
            h: n.immediateChange,
            i: e.o(v),
            j: e.o(f),
            k: e.o(h),
            l: e.s("height: ".concat(n.columnsHeight - 20, "px;")),
            m: e.n$1("wd-picker-view ".concat(n.customClass)),
            n: e.s(n.customStyle)
          });
        };
    }
  }),
  o = e._export_sfc(a, [
    ["__scopeId", "data-v-fb198451"]
  ]);
wx.createComponent(o);