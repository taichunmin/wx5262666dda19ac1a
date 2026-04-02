var _toConsumableArray2 = require("../../../../../@babel/runtime/helpers/toConsumableArray");
var _typeof2 = require("../../../../../@babel/runtime/helpers/typeof");
var _regeneratorRuntime2 = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("../../../../../@babel/runtime/helpers/asyncToGenerator");
var t = require("../../../../../common/vendor.js"),
  e = Array.isArray,
  _t$initVueI18n = t.initVueI18n(t.messages),
  i = _t$initVueI18n.t,
  n = "load",
  a = "error",
  o = "add",
  s = "replace",
  r = "auto",
  l = "manual",
  c = ["pageCurrent", "pageSize", "collection", "action", "field", "getcount", "orderby", "where", "groupby", "groupField", "distinct"],
  h = {
    name: "UniClouddb",
    setup: function setup(e) {
      var i = e.ssrKey ? e.getone ? t.shallowSsrRef(void 0, e.ssrKey) : t.ssrRef([], e.ssrKey) : e.getone ? t.shallowSsrRef(void 0, "aCyhutH/g6D+VWidIiFV/Q==") : t.ssrRef([], "ad9xH44ycGPjo4grmSMO8Q=="),
        n = t.getCurrentInstance();
      return t.onMounted(function() {
        i.value && 0 !== i.value.length || e.manual || e.loadtime !== r || n.proxy.loadData();
      }), {
        dataList: i
      };
    },
    serverPrefetch: function serverPrefetch() {
      var _this = this;
      return _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee() {
        return _regeneratorRuntime2().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              if (!(!_this.manual && _this.loadtime === r)) {
                _context.next = 2;
                break;
              }
              return _context.abrupt("return", _this.loadData());
            case 2:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }))();
    },
    props: {
      options: {
        type: [Object, Array],
        default: function _default() {
          return {};
        }
      },
      spaceInfo: {
        type: Object,
        default: function _default() {
          return {};
        }
      },
      collection: {
        type: [String, Array],
        default: ""
      },
      action: {
        type: String,
        default: ""
      },
      field: {
        type: String,
        default: ""
      },
      orderby: {
        type: String,
        default: ""
      },
      where: {
        type: [String, Object],
        default: ""
      },
      pageData: {
        type: String,
        default: "add"
      },
      pageCurrent: {
        type: Number,
        default: 1
      },
      pageSize: {
        type: Number,
        default: 20
      },
      getcount: {
        type: [Boolean, String],
        default: !1
      },
      getone: {
        type: [Boolean, String],
        default: !1
      },
      gettree: {
        type: [Boolean, String, Object],
        default: !1
      },
      gettreepath: {
        type: [Boolean, String],
        default: !1
      },
      startwith: {
        type: String,
        default: ""
      },
      limitlevel: {
        type: Number,
        default: 10
      },
      groupby: {
        type: String,
        default: ""
      },
      groupField: {
        type: String,
        default: ""
      },
      distinct: {
        type: [Boolean, String],
        default: !1
      },
      pageIndistinct: {
        type: [Boolean, String],
        default: !1
      },
      foreignKey: {
        type: String,
        default: ""
      },
      loadtime: {
        type: String,
        default: "auto"
      },
      manual: {
        type: Boolean,
        default: !1
      },
      ssrKey: {
        type: [String, Number],
        default: ""
      }
    },
    data: function data() {
      return {
        loading: !1,
        hasMore: !1,
        paginationInternal: {},
        errorMessage: ""
      };
    },
    computed: {
      collectionArgs: function collectionArgs() {
        return e(this.collection) ? this.collection : [this.collection];
      },
      isLookup: function isLookup() {
        return e(this.collection) && this.collection.length > 1 || "string" == typeof this.collection && this.collection.indexOf(",") > -1;
      },
      mainCollection: function mainCollection() {
        if ("string" == typeof this.collection) return this.collection.split(",")[0];
        return JSON.parse(JSON.stringify(this.collection[0])).$db[0].$param[0];
      }
    },
    created: function created() {
      var _this2 = this;
      this._isEnded = !1, this.paginationInternal = {
        current: this.pageCurrent,
        size: this.pageSize,
        count: 0
      }, this.$watch(function() {
        var t = [];
        return c.forEach(function(e) {
          t.push(_this2[e]);
        }), t;
      }, function(t, e) {
        if (_this2.paginationInternal.size = _this2.pageSize, t[0] !== e[0] && (_this2.paginationInternal.current = _this2.pageCurrent), _this2.loadtime === l) return;
        var i = !1;
        for (var _n = 2; _n < t.length; _n++)
          if (t[_n] !== e[_n]) {
            i = !0;
            break;
          }
        i && (_this2.clear(), _this2.reset()), _this2._execLoadData();
      });
    },
    methods: {
      loadData: function loadData(t, e) {
        var i = null,
          n = !1;
        return "object" == _typeof2(t) ? (t.clear && (this.pageData === s ? this.clear() : n = t.clear, this.reset()), void 0 !== t.current && (this.paginationInternal.current = t.current), "function" == typeof e && (i = e)) : "function" == typeof t && (i = t), this._execLoadData(i, n);
      },
      loadMore: function loadMore() {
        this._isEnded || this.loading || (this.pageData === o && this.paginationInternal.current++, this._execLoadData());
      },
      refresh: function refresh() {
        this.clear(), this._execLoadData();
      },
      clear: function clear() {
        this._isEnded = !1, this.dataList = [];
      },
      reset: function reset() {
        this.paginationInternal.current = 1;
      },
      add: function add(e) {
        var _ref = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {},
          n = _ref.action,
          _ref$showToast = _ref.showToast,
          a = _ref$showToast === void 0 ? !0 : _ref$showToast,
          o = _ref.toastTitle,
          s = _ref.success,
          r = _ref.fail,
          l = _ref.complete,
          _ref$needConfirm = _ref.needConfirm,
          c = _ref$needConfirm === void 0 ? !0 : _ref$needConfirm,
          _ref$needLoading = _ref.needLoading,
          h = _ref$needLoading === void 0 ? !0 : _ref$needLoading,
          _ref$loadingTitle = _ref.loadingTitle,
          d = _ref$loadingTitle === void 0 ? "" : _ref$loadingTitle;
        h && t.index.showLoading({
          title: d
        });
        var g = t.tr.database(this.spaceInfo);
        n && (g = g.action(n)), g.collection(this.mainCollection).add(e).then(function(e) {
          s && s(e), a && t.index.showToast({
            title: o || i("uniCloud.component.add.success")
          });
        }).catch(function(e) {
          r && r(e), c && t.index.showModal({
            content: e.message,
            showCancel: !1
          });
        }).finally(function() {
          h && t.index.hideLoading(), l && l();
        });
      },
      remove: function remove(e) {
        var _this3 = this;
        var _ref2 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {},
          n = _ref2.action,
          a = _ref2.success,
          o = _ref2.fail,
          s = _ref2.complete,
          r = _ref2.confirmTitle,
          l = _ref2.confirmContent,
          _ref2$needConfirm = _ref2.needConfirm,
          c = _ref2$needConfirm === void 0 ? !0 : _ref2$needConfirm,
          _ref2$needLoading = _ref2.needLoading,
          h = _ref2$needLoading === void 0 ? !0 : _ref2$needLoading,
          _ref2$loadingTitle = _ref2.loadingTitle,
          d = _ref2$loadingTitle === void 0 ? "" : _ref2$loadingTitle;
        e && e.length && (c ? t.index.showModal({
          title: r || i("uniCloud.component.remove.showModal.title"),
          content: l || i("uniCloud.component.remove.showModal.content"),
          showCancel: !0,
          success: function success(t) {
            t.confirm && _this3._execRemove(e, n, a, o, s, c, h, d);
          }
        }) : this._execRemove(e, n, a, o, s, c, h, d));
      },
      update: function update(e, n) {
        var _ref3 = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {},
          a = _ref3.action,
          _ref3$showToast = _ref3.showToast,
          o = _ref3$showToast === void 0 ? !0 : _ref3$showToast,
          s = _ref3.toastTitle,
          r = _ref3.success,
          l = _ref3.fail,
          c = _ref3.complete,
          _ref3$needConfirm = _ref3.needConfirm,
          h = _ref3$needConfirm === void 0 ? !0 : _ref3$needConfirm,
          _ref3$needLoading = _ref3.needLoading,
          d = _ref3$needLoading === void 0 ? !0 : _ref3$needLoading,
          _ref3$loadingTitle = _ref3.loadingTitle,
          g = _ref3$loadingTitle === void 0 ? "" : _ref3$loadingTitle;
        d && t.index.showLoading({
          title: g
        });
        var u = t.tr.database(this.spaceInfo);
        return a && (u = u.action(a)), u.collection(this.mainCollection).doc(e).update(n).then(function(e) {
          r && r(e), o && t.index.showToast({
            title: s || i("uniCloud.component.update.success")
          });
        }).catch(function(e) {
          l && l(e), h && t.index.showModal({
            content: e.message,
            showCancel: !1
          });
        }).finally(function() {
          d && t.index.hideLoading(), c && c();
        });
      },
      getTemp: function getTemp() {
        var _i;
        var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !0;
        var i = t.tr.database(this.spaceInfo);
        this.action && (i = i.action(this.action)), i = (_i = i).collection.apply(_i, _toConsumableArray2(this.collectionArgs)), this.foreignKey && (i = i.foreignKey(this.foreignKey)), this.where && Object.keys(this.where).length && (i = i.where(this.where)), this.field && (i = i.field(this.field)), this.groupby && (i = i.groupBy(this.groupby)), this.groupField && (i = i.groupField(this.groupField)), !0 === this.distinct && (i = i.distinct()), this.orderby && (i = i.orderBy(this.orderby));
        var _this$paginationInter = this.paginationInternal,
          n = _this$paginationInter.current,
          a = _this$paginationInter.size,
          o = {};
        this.getcount && (o.getCount = this.getcount);
        var s = {
          limitLevel: this.limitlevel,
          startWith: this.startwith
        };
        return this.gettree && (o.getTree = s), this.gettreepath && (o.getTreePath = s), i = i.skip(a * (n - 1)).limit(a), e ? (i = i.getTemp(o), i.udb = this) : i = i.get(o), i;
      },
      setResult: function setResult(t) {
        0 === t.code ? this._execLoadDataSuccess(t) : this._execLoadDataFail(new Error(t.message));
      },
      _execLoadData: function _execLoadData(t, e) {
        var _this4 = this;
        if (!this.loading) return this.loading = !0, this.errorMessage = "", this._getExec().then(function(i) {
          _this4.loading = !1, _this4._execLoadDataSuccess(i.result, t, e);
        }).catch(function(e) {
          _this4.loading = !1, _this4._execLoadDataFail(e, t);
        });
      },
      _execLoadDataSuccess: function _execLoadDataSuccess(t, e, i) {
        var _this$dataList;
        var a = t.data,
          o = t.count;
        this._isEnded = void 0 !== o ? this.paginationInternal.current * this.paginationInternal.size >= o : a.length < this.pageSize, this.hasMore = !this._isEnded;
        var r = this.getone ? a.length ? a[0] : void 0 : a;
        this.getcount && (this.paginationInternal.count = o), e && e(r, this._isEnded, this.paginationInternal), this._dispatchEvent(n, r), this.getone || this.pageData === s || i ? this.dataList = r : (_this$dataList = this.dataList).push.apply(_this$dataList, _toConsumableArray2(r));
      },
      _execLoadDataFail: function _execLoadDataFail(t, e) {
        this.errorMessage = t, e && e(), this.$emit(a, t);
      },
      _getExec: function _getExec() {
        return this.getTemp(!1);
      },
      _execRemove: function _execRemove(i, n, a, o, r, l, c, h) {
        var _this5 = this;
        if (!this.collection || !i) return;
        var d = e(i) ? i : [i];
        if (!d.length) return;
        c && t.index.showLoading({
          mask: !0,
          title: h
        });
        var g = t.tr.database(this.spaceInfo),
          u = g.command;
        var p = g;
        n && (p = p.action(n)), p.collection(this.mainCollection).where({
          _id: u.in(d)
        }).remove().then(function(t) {
          a && a(t.result), _this5.pageData === s ? _this5.refresh() : _this5.removeData(d);
        }).catch(function(e) {
          o && o(e), l && t.index.showModal({
            content: e.message,
            showCancel: !1
          });
        }).finally(function() {
          c && t.index.hideLoading(), r && r();
        });
      },
      removeData: function removeData(t) {
        var e = t.slice(0),
          i = this.dataList;
        for (var _n2 = i.length - 1; _n2 >= 0; _n2--) {
          var _t = e.indexOf(i[_n2]._id);
          _t >= 0 && (i.splice(_n2, 1), e.splice(_t, 1));
        }
      },
      _dispatchEvent: function _dispatchEvent(t, e) {
        this._changeDataFunction ? this._changeDataFunction(e, this._isEnded, this.paginationInternal) : this.$emit(t, e, this._isEnded, this.paginationInternal);
      }
    }
  };
var d = t._export_sfc(h, [
  ["render", function(e, i, n, a, o, s) {
    return {
      a: t.r("d", {
        options: n.options,
        data: a.dataList,
        pagination: o.paginationInternal,
        loading: o.loading,
        hasMore: o.hasMore,
        error: o.errorMessage
      })
    };
  }]
]);
wx.createComponent(d);