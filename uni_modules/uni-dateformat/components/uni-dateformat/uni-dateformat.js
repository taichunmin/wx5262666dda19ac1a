var e = require("./date-format.js"),
  t = require("../../../../common/vendor.js"),
  r = {
    name: "uniDateformat",
    props: {
      date: {
        type: [Object, String, Number],
        default: function _default() {
          return "-";
        }
      },
      locale: {
        type: String,
        default: "zh"
      },
      threshold: {
        type: Array,
        default: function _default() {
          return [0, 0];
        }
      },
      format: {
        type: String,
        default: "yyyy/MM/dd hh:mm:ss"
      },
      refreshRate: {
        type: [Number, String],
        default: 0
      }
    },
    data: function data() {
      return {
        refreshMark: 0
      };
    },
    computed: {
      dateShow: function dateShow() {
        return this.refreshMark, e.friendlyDate(this.date, {
          locale: this.locale,
          threshold: this.threshold,
          format: this.format
        });
      }
    },
    watch: {
      refreshRate: {
        handler: function handler() {
          this.setAutoRefresh();
        },
        immediate: !0
      }
    },
    methods: {
      refresh: function refresh() {
        this.refreshMark++;
      },
      setAutoRefresh: function setAutoRefresh() {
        var _this = this;
        clearInterval(this.refreshInterval), this.refreshRate && (this.refreshInterval = setInterval(function() {
          _this.refresh();
        }, parseInt(this.refreshRate)));
      }
    }
  };
var s = t._export_sfc(r, [
  ["render", function(e, r, s, a, h, o) {
    return {
      a: t.t$1(o.dateShow)
    };
  }]
]);
wx.createComponent(s);