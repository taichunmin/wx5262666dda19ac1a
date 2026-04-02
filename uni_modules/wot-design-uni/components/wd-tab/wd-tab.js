var e = require("../../../../common/vendor.js"),
  t = require("../common/util.js"),
  s = require("../composables/useParent.js"),
  a = require("../wd-tabs/types.js"),
  o = require("./types.js"),
  r = e.defineComponent({
    name: "wd-tab",
    options: {
      addGlobalClass: !0,
      virtualHost: !0,
      styleIsolation: "shared"
    },
    props: o.tabProps,
    setup: function setup(o) {
      var r = o,
        _e$getCurrentInstance = e.getCurrentInstance(),
        n = _e$getCurrentInstance.proxy,
        _s$useParent = s.useParent(a.TABS_KEY),
        u = _s$useParent.parent,
        i = _s$useParent.index,
        l = e.computed(function() {
          return !!t.isDef(u) && u.state.activeIndex === i.value;
        }),
        d = e.ref(l.value),
        c = e.computed(function() {
          var e = {};
          return l.value || t.isDef(u) && u.props.animated || (e.display = "none"), t.objToStyle(e);
        }),
        m = e.computed(function() {
          return !r.lazy || d.value || l.value;
        });
      return e.watch(l, function(e) {
          e && (d.value = !0);
        }), e.watch(function() {
          return r.name;
        }, function(e) {
          !t.isDef(e) || t.isNumber(e) || t.isString(e) ? u && function(e) {
            var t = r.name;
            if (null == t || "" === t) return;
            u && u.children.forEach(function(s) {
              s.$.uid !== e.$.uid && s.name === t && console.error("The tab's bound value: ".concat(t, " has been used"));
            });
          }(n) : console.error("[wot ui] error(wd-tab): the type of name should be number or string");
        }, {
          deep: !0,
          immediate: !0
        }),
        function(t, s) {
          return e.e({
            a: m.value
          }, m.value ? {
            b: e.n$1({
              "wd-tab__body--inactive": !l.value
            }),
            c: e.s(c.value)
          } : {}, {
            d: e.n$1("wd-tab ".concat(t.customClass)),
            e: e.s(t.customStyle)
          });
        };
    }
  }),
  n = e._export_sfc(r, [
    ["__scopeId", "data-v-442c2819"]
  ]);
wx.createComponent(n);