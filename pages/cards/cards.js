var _objectSpread2 = require("../../@babel/runtime/helpers/objectSpread2");
var e = require("../../common/vendor.js"),
  o = {
    data: function data() {
      return {
        localCards: {},
        cloudCards: {},
        userId: "",
        logined: !0,
        hiddenClose: !0,
        searchValue: ""
      };
    },
    onLoad: function onLoad() {},
    onShow: function onShow() {
      getApp().globalData.currentTabbar = 2;
      var o = e.index.getStorageSync("cards");
      this.localCards = "" === o ? {} : o;
    },
    onPullDownRefresh: function onPullDownRefresh(e) {},
    computed: {
      cards: function cards() {
        return _objectSpread2(_objectSpread2({}, this.localCards), this.cloudCards);
      }
    },
    methods: {
      search: function search() {
        console.log("开始搜索卡片");
      },
      input: function input() {
        console.log("搜索栏改变");
      },
      handleLoad: function handleLoad(o, n, a) {
        e.index.stopPullDownRefresh();
      },
      handleError: function handleError(o) {
        e.index.stopPullDownRefresh();
      },
      toCardDetail: function toCardDetail(o) {
        e.index.navigateTo({
          url: "/pages/card-detail/card-detail?id=" + o
        });
      }
    }
  };
if (!Array) {
  (e.resolveComponent("uni-search-bar") + e.resolveComponent("card123") + e.resolveComponent("uni-icons") + e.resolveComponent("unicloud-db"))();
}
Math || (function() {
  return "../../uni_modules/uni-search-bar/components/uni-search-bar/uni-search-bar.js";
} + function() {
  return "../../components/card123/card123.js";
} + function() {
  return "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
} + function() {
  return "../../node-modules/@dcloudio/uni-components/lib/unicloud-db/unicloud-db.js";
})();
var n = e._export_sfc(o, [
  ["render", function(o, n, a, r, c, s) {
    return e.e({
      a: e.o(s.search),
      b: e.o(s.input),
      c: e.o(function(e) {
        return c.searchValue = e;
      }),
      d: e.p({
        placeholder: "请输入卡片名",
        cancelButton: "none",
        maxlength: 20,
        modelValue: c.searchValue
      }),
      e: e.f(s.cards, function(o, n, a) {
        return {
          a: n,
          b: e.o(function(e) {
            return s.toCardDetail(n);
          }, n),
          c: "6f7cf3ec-1-" + a,
          d: e.p({
            card: o
          })
        };
      }),
      f: 0 === Object.keys(s.cards).length
    }, 0 === Object.keys(s.cards).length ? {
      g: e.p({
        type: "wallet",
        size: "80",
        color: "#D1D5DB"
      })
    } : {}, {
      h: e.sr("udb", "6f7cf3ec-3"),
      i: e.o(s.handleLoad),
      j: e.o(s.handleError),
      k: e.p({
        manual: !0,
        collection: "cards",
        where: "user_id==$cloudEnv_uid"
      })
    });
  }]
]);
wx.createPage(n);