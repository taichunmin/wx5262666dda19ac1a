var e = require("../../common/vendor.js"),
  t = {
    name: "keys-list",
    props: ["keys", "tab"],
    emits: ["del", "edit"],
    data: function data() {
      return {};
    },
    methods: {
      edit: function edit(e) {
        this.$emit("edit", this.tab, e);
      },
      del: function del(e) {
        this.$emit("del", this.tab, e);
      }
    }
  };
if (!Array) {
  e.resolveComponent("uni-icons")();
}
Math;
var s = e._export_sfc(t, [
  ["render", function(t, s, o, i, r, a) {
    return {
      a: e.f(o.keys, function(t, s, o) {
        return {
          a: e.t$1(s),
          b: e.t$1(t.toUpperCase()),
          c: e.o(function(e) {
            return a.edit(s);
          }, t),
          d: "1df53a56-0-" + o,
          e: e.o(function(e) {
            return a.del(s);
          }, t),
          f: "1df53a56-1-" + o,
          g: t,
          h: s % 2 == 0 ? "rgba(255,255,255,0.024)" : "transparent"
        };
      }),
      b: e.p({
        type: "compose",
        size: "16",
        color: "white"
      }),
      c: e.p({
        type: "trash-filled",
        size: "16",
        color: "white"
      })
    };
  }]
]);
wx.createComponent(s);