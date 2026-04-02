var e = require("../../common/vendor.js"),
  s = require("../../common/utils.js"),
  t = {
    data: function data() {
      return {
        items: ["公共资源库", "用户密钥库", "读卡历史库"],
        current: 0,
        default_keys: [],
        user_keys: [],
        history_keys: [],
        inputKey: "",
        editKey: "",
        editIndex: 0,
        delIndex: 0
      };
    },
    onLoad: function onLoad() {
      var t = e.index.getStorageSync("ic_keys") || {};
      this.history_keys = Object.keys(t), this.default_keys = s.WELL_KNOWN_KEYS, this.user_keys = e.index.getStorageSync("user_keys") || [];
    },
    onShow: function onShow() {},
    methods: {
      onClickItem: function onClickItem(e) {
        this.current != e.currentIndex && (this.current = e.currentIndex);
      },
      edit: function edit(s, t) {
        if (1 != s) {
          if (2 == s) {
            var _e = this.user_keys[t];
            this.editKey = _e, this.editIndex = t, this.$refs.editDialog.open();
          }
          3 == s && e.index.showToast({
            title: "不支持编辑操作",
            icon: "none"
          });
        } else e.index.showToast({
          title: "公共库不支持操作",
          icon: "none"
        });
      },
      confirmEdit: function confirmEdit() {
        var _this = this;
        var s = this.editKey;
        /^[\da-fA-F]{12}$/.test(s) ? (this.user_keys[this.editIndex] = s, e.index.setStorage({
          key: "user_keys",
          data: this.user_keys,
          success: function success() {
            e.index.showToast({
              title: "保存成功",
              icon: "none"
            }), _this.editKey = "";
          },
          fail: function fail(s) {
            e.index.showToast({
              title: "保存失败：" + s,
              icon: "none"
            });
          }
        })) : e.index.showToast({
          title: "请输入12位密钥",
          icon: "none"
        });
      },
      del: function del(s, t) {
        if (1 != s) {
          if (2 == s && (this.user_keys.splice(t, 1), e.index.setStorage({
              key: "user_keys",
              data: this.user_keys,
              success: function success() {
                e.index.showToast({
                  title: "删除成功",
                  icon: "none"
                });
              },
              fail: function fail(s) {
                e.index.showToast({
                  title: "保存失败：" + s,
                  icon: "none"
                });
              }
            })), 3 == s) {
            var _s = this.history_keys[t],
              _o = e.index.getStorageSync("ic_keys") || {};
            delete _o[_s];
            var i = Object.keys(_o);
            this.history_keys = i, e.index.setStorage({
              key: "user_keys",
              data: i,
              success: function success() {
                e.index.showToast({
                  title: "删除成功",
                  icon: "none"
                });
              },
              fail: function fail(s) {
                e.index.showToast({
                  title: "删除失败：" + s,
                  icon: "none"
                });
              }
            });
          }
        } else e.index.showToast({
          title: "公共库不支持操作",
          icon: "none"
        });
      },
      clearUserKeys: function clearUserKeys() {
        this.user_keys = [], e.index.removeStorage({
          key: "user_keys",
          success: function success() {
            e.index.showToast({
              title: "清楚用户密钥库成功",
              icon: "none"
            });
          }
        });
      },
      addUserKeys: function addUserKeys() {
        var _this2 = this;
        var s = this.inputKey;
        if (!/^[\da-fA-F]{12}$/.test(s)) return void e.index.showToast({
          title: "请输入12位密钥",
          icon: "none"
        });
        var t = e.index.getStorageSync("user_keys") || [];
        t.push(s), this.user_keys = t, e.index.setStorage({
          key: "user_keys",
          data: t,
          success: function success() {
            e.index.showToast({
              title: "保存成功",
              icon: "none"
            }), _this2.inputKey = "";
          },
          fail: function fail(s) {
            e.index.showToast({
              title: "保存失败：" + s,
              icon: "none"
            });
          }
        });
      },
      clearHistoryKeys: function clearHistoryKeys() {
        this.history_keys = [], e.index.removeStorage({
          key: "ic_keys",
          success: function success() {
            e.index.showToast({
              title: "清除成功",
              icon: "none"
            });
          },
          fail: function fail(s) {
            e.index.showToast({
              title: "清除失败",
              icon: "none"
            });
          }
        });
      }
    }
  };
if (!Array) {
  (e.resolveComponent("uni-segmented-control") + e.resolveComponent("keys-list") + e.resolveComponent("uni-popup-dialog") + e.resolveComponent("uni-popup"))();
}
Math || (function() {
  return "../../uni_modules/uni-segmented-control/components/uni-segmented-control/uni-segmented-control.js";
} + function() {
  return "../../components/keys-list/keys-list.js";
} + function() {
  return "../../uni_modules/uni-popup/components/uni-popup-dialog/uni-popup-dialog.js";
} + function() {
  return "../../uni_modules/uni-popup/components/uni-popup/uni-popup.js";
})();
var o = e._export_sfc(t, [
  ["render", function(s, t, o, i, n, r) {
    var _this3 = this;
    return {
      a: e.o(r.onClickItem),
      b: e.p({
        current: n.current,
        values: n.items,
        styleType: "text",
        activeColor: "#ffffff"
      }),
      c: e.o(r.edit),
      d: e.o(r.del),
      e: e.p({
        keys: n.default_keys,
        tab: "1"
      }),
      f: 0 === n.current,
      g: e.o(r.edit),
      h: e.o(r.del),
      i: e.p({
        keys: n.user_keys,
        tab: "2"
      }),
      j: e.o(function() {
        return r.clearUserKeys && r.clearUserKeys.apply(r, arguments);
      }),
      k: e.o(function(e) {
        return _this3.$refs.inputDialog.open();
      }),
      l: 1 === n.current,
      m: e.o(r.edit),
      n: e.o(r.del),
      o: e.p({
        keys: n.history_keys,
        tab: "3"
      }),
      p: e.o(function() {
        return r.clearHistoryKeys && r.clearHistoryKeys.apply(r, arguments);
      }),
      q: 2 === n.current,
      r: e.sr("inputClose", "e517a4b8-5,e517a4b8-4"),
      s: e.o(r.addUserKeys),
      t: e.o(function(e) {
        return n.inputKey = e;
      }),
      v: e.p({
        mode: "input",
        title: "输入密钥",
        placeholder: "请输入12位密钥",
        modelValue: n.inputKey
      }),
      w: e.sr("inputDialog", "e517a4b8-4"),
      x: e.p({
        type: "dialog"
      }),
      y: e.sr("inputClose", "e517a4b8-7,e517a4b8-6"),
      z: e.o(r.confirmEdit),
      A: e.o(function(e) {
        return n.editKey = e;
      }),
      B: e.p({
        mode: "input",
        title: "输入密钥",
        placeholder: "请输入12位密钥",
        modelValue: n.editKey
      }),
      C: e.sr("editDialog", "e517a4b8-6"),
      D: e.p({
        type: "dialog"
      })
    };
  }]
]);
wx.createPage(o);