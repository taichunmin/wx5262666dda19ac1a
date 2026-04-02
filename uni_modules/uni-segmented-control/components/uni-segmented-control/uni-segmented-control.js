var t = require("../../../../common/vendor.js"),
  e = {
    name: "UniSegmentedControl",
    emits: ["clickItem"],
    props: {
      current: {
        type: Number,
        default: 0
      },
      values: {
        type: Array,
        default: function _default() {
          return [];
        }
      },
      activeColor: {
        type: String,
        default: "#2979FF"
      },
      inActiveColor: {
        type: String,
        default: "transparent"
      },
      styleType: {
        type: String,
        default: "button"
      }
    },
    data: function data() {
      return {
        currentIndex: 0
      };
    },
    watch: {
      current: function current(t) {
        t !== this.currentIndex && (this.currentIndex = t);
      }
    },
    computed: {},
    created: function created() {
      this.currentIndex = this.current;
    },
    methods: {
      _onClick: function _onClick(t) {
        this.currentIndex !== t && (this.currentIndex = t, this.$emit("clickItem", {
          currentIndex: t
        }));
      }
    }
  };
var n = t._export_sfc(e, [
  ["render", function(e, n, r, o, c, l) {
    return {
      a: t.f(r.values, function(e, n, o) {
        return {
          a: t.t$1(e),
          b: n === c.currentIndex ? "text" === r.styleType ? r.activeColor : "#fff" : "text" === r.styleType ? "#000" : r.activeColor,
          c: t.n$1("text" === r.styleType && n === c.currentIndex ? "segmented-control__item--text" : ""),
          d: t.n$1(0 === n && "button" === r.styleType ? "segmented-control__item--button--first" : ""),
          e: t.n$1(n === r.values.length - 1 && "button" === r.styleType ? "segmented-control__item--button--last" : ""),
          f: n,
          g: n === c.currentIndex && "button" === r.styleType ? r.activeColor : "button" === r.styleType ? r.inActiveColor : "transparent",
          h: n === c.currentIndex && "text" === r.styleType || "button" === r.styleType ? r.activeColor : r.inActiveColor,
          i: t.o(function(t) {
            return l._onClick(n);
          }, n)
        };
      }),
      b: t.n$1("text" === r.styleType ? "" : "segmented-control__item--button"),
      c: t.n$1("text" === r.styleType ? "segmented-control--text" : "segmented-control--button"),
      d: "text" === r.styleType ? "" : r.activeColor
    };
  }],
  ["__scopeId", "data-v-409bd450"]
]);
wx.createComponent(n);