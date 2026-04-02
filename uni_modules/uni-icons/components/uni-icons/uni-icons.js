var t = require("./uniicons_file_vue.js"),
  e = require("../../../../common/vendor.js"),
  i = {
    name: "UniIcons",
    emits: ["click"],
    props: {
      type: {
        type: String,
        default: ""
      },
      color: {
        type: String,
        default: "#333333"
      },
      size: {
        type: [Number, String],
        default: 16
      },
      customPrefix: {
        type: String,
        default: ""
      },
      fontFamily: {
        type: String,
        default: ""
      }
    },
    data: function data() {
      return {
        icons: t.fontData
      };
    },
    computed: {
      unicode: function unicode() {
        var _this = this;
        var t = this.icons.find(function(t) {
          return t.font_class === _this.type;
        });
        return t ? t.unicode : "";
      },
      iconSize: function iconSize() {
        return "number" == typeof(t = this.size) || /^[0-9]*$/g.test(t) ? t + "px" : t;
        var t;
      },
      styleObj: function styleObj() {
        return "" !== this.fontFamily ? "color: ".concat(this.color, "; font-size: ").concat(this.iconSize, "; font-family: ").concat(this.fontFamily, ";") : "color: ".concat(this.color, "; font-size: ").concat(this.iconSize, ";");
      }
    },
    methods: {
      _onClick: function _onClick(t) {
        this.$emit("click", t);
      }
    }
  };
var n = e._export_sfc(i, [
  ["render", function(t, i, n, o, s, r) {
    return {
      a: e.s(r.styleObj),
      b: e.n$1("uniui-" + n.type),
      c: e.n$1(n.customPrefix),
      d: e.n$1(n.customPrefix ? n.type : ""),
      e: e.o(function() {
        return r._onClick && r._onClick.apply(r, arguments);
      })
    };
  }]
]);
wx.createComponent(n);