var e = require("../../common/vendor.js"),
  c = {
    name: "card",
    props: ["card"],
    data: function data() {
      return {};
    },
    mounted: function mounted() {},
    methods: {
      handleClick: function handleClick() {
        this.$emit("click");
      }
    }
  };
var t = e._export_sfc(c, [
  ["render", function(c, t, n, r, a, o) {
    var _n$card$name;
    return {
      a: e.t$1((_n$card$name = n.card.name) !== null && _n$card$name !== void 0 ? _n$card$name : "未命名"),
      b: e.t$1(n.card.type),
      c: e.o(function() {
        return o.handleClick && o.handleClick.apply(o, arguments);
      })
    };
  }]
]);
wx.createComponent(t);