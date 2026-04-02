require("../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../common/vendor.js"),
  t = {
    name: "uni-data-select",
    mixins: [e.tr.mixinDatacom || {}],
    emits: ["open", "close", "update:modelValue", "input", "clear", "change"],
    model: {
      prop: "modelValue",
      event: "update:modelValue"
    },
    options: {
      virtualHost: !0
    },
    props: {
      localdata: {
        type: Array,
        default: function _default() {
          return [];
        }
      },
      value: {
        type: [String, Number, Array],
        default: ""
      },
      modelValue: {
        type: [String, Number, Array],
        default: ""
      },
      label: {
        type: String,
        default: ""
      },
      placeholder: {
        type: String,
        default: "请选择"
      },
      emptyTips: {
        type: String,
        default: "无选项"
      },
      clear: {
        type: Boolean,
        default: !0
      },
      defItem: {
        type: Number,
        default: 0
      },
      disabled: {
        type: Boolean,
        default: !1
      },
      format: {
        type: String,
        default: ""
      },
      placement: {
        type: String,
        default: "bottom"
      },
      multiple: {
        type: Boolean,
        default: !1
      },
      wrap: {
        type: Boolean,
        default: !1
      },
      align: {
        type: String,
        default: "left"
      },
      hideRight: {
        type: Boolean,
        default: !1
      },
      mode: {
        type: String,
        default: "default"
      }
    },
    data: function data() {
      return {
        showSelector: !1,
        current: "",
        mixinDatacomResData: [],
        apps: [],
        channels: [],
        cacheKey: "uni-data-select-lastSelectedValue"
      };
    },
    created: function created() {
      var _this = this;
      this.debounceGet = this.debounce(function() {
        _this.query();
      }, 300), this.collection && !this.localdata.length && this.debounceGet();
    },
    computed: {
      typePlaceholder: function typePlaceholder() {
        var e = this.placeholder,
          t = {
            "opendb-stat-app-versions": "版本",
            "opendb-app-channels": "渠道",
            "opendb-app-list": "应用"
          } [this.collection];
        return t ? e + t : e;
      },
      valueCom: function valueCom() {
        return "" === this.value ? this.modelValue : (this.modelValue, this.value);
      },
      textShow: function textShow() {
        var _this2 = this;
        if (this.multiple) {
          var _e = this.getCurrentValues();
          if (Array.isArray(_e) && _e.length > 0) {
            return this.mixinDatacomResData.filter(function(t) {
              return _e.includes(t.value);
            }).map(function(e) {
              return _this2.formatItemName(e);
            }).join(", ");
          }
          return "";
        }
        return this.current;
      },
      shouldShowClear: function shouldShowClear() {
        if (this.multiple) {
          var _e2 = this.getCurrentValues();
          return Array.isArray(_e2) && _e2.length > 0;
        }
        return !!this.current;
      },
      shouldWrap: function shouldWrap() {
        return this.multiple && this.wrap && !!this.textShow;
      },
      getOffsetByPlacement: function getOffsetByPlacement() {
        switch (this.placement) {
          case "top":
            return "bottom:calc(100% + 12px);";
          case "bottom":
            return "top:calc(100% + 12px);";
        }
      },
      slotSelected: function slotSelected() {
        return !!this.$slots && this.$slots.selected;
      },
      slotEmpty: function slotEmpty() {
        return !!this.$slots && this.$slots.empty;
      },
      slotOption: function slotOption() {
        return !!this.$slots && this.$slots.option;
      }
    },
    watch: {
      showSelector: {
        handler: function handler(e, t) {
          e ? this.$emit("open") : this.$emit("close");
        }
      },
      localdata: {
        immediate: !0,
        handler: function handler(e, t) {
          Array.isArray(e) && t !== e && (this.mixinDatacomResData = e);
        }
      },
      valueCom: function valueCom(e, t) {
        this.initDefVal();
      },
      mixinDatacomResData: {
        immediate: !0,
        handler: function handler(e) {
          e.length && this.initDefVal();
        }
      }
    },
    methods: {
      getSelectedItems: function getSelectedItems() {
        var e = this.getCurrentValues();
        var t = this.mixinDatacomResData;
        return t = JSON.parse(JSON.stringify(this.mixinDatacomResData)), this.multiple ? t.filter(function(t) {
          return e.includes(t.value);
        }) || [] : t.filter(function(t) {
          return t.value === e;
        }) || [];
      },
      debounce: function debounce(e) {
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 100;
        var a = null;
        return function() {
          var _this3 = this;
          for (var _len = arguments.length, i = new Array(_len), _key = 0; _key < _len; _key++) {
            i[_key] = arguments[_key];
          }
          a && clearTimeout(a), a = setTimeout(function() {
            e.apply(_this3, i);
          }, t);
        };
      },
      isSelected: function isSelected(e) {
        if (this.multiple) {
          var _t = this.getCurrentValues();
          return Array.isArray(_t) && _t.includes(e.value);
        }
        return this.getCurrentValues() === e.value;
      },
      getCurrentValues: function getCurrentValues() {
        return this.multiple ? Array.isArray(this.valueCom) ? this.valueCom : this.valueCom ? [this.valueCom] : [] : this.valueCom;
      },
      query: function query() {
        this.mixinDatacomEasyGet();
      },
      onMixinDatacomPropsChange: function onMixinDatacomPropsChange() {
        this.collection && this.debounceGet();
      },
      initDefVal: function initDefVal() {
        var _this4 = this;
        var e = this.multiple ? [] : "";
        if (!this.valueCom && 0 !== this.valueCom || this.isDisabled(this.valueCom)) {
          var _t2;
          if (this.collection && (_t2 = this.getCache()), _t2 || 0 === _t2) e = _t2;
          else {
            var _t3 = this.multiple ? [] : "";
            this.defItem > 0 && this.defItem <= this.mixinDatacomResData.length && (_t3 = this.multiple ? [this.mixinDatacomResData[this.defItem - 1].value] : this.mixinDatacomResData[this.defItem - 1].value), e = _t3;
          }
          (e || 0 === e || this.multiple && Array.isArray(e) && e.length > 0) && this.emit(e);
        } else e = this.valueCom;
        if (this.multiple) {
          var _t4 = Array.isArray(e) ? e : e ? [e] : [],
            _a = this.mixinDatacomResData.filter(function(e) {
              return _t4.includes(e.value);
            });
          this.current = _a.map(function(e) {
            return _this4.formatItemName(e);
          });
        } else {
          var _t5 = this.mixinDatacomResData.find(function(t) {
            return t.value === e;
          });
          this.current = _t5 ? this.formatItemName(_t5) : "";
        }
      },
      isDisabled: function isDisabled(e) {
        var _this5 = this;
        if (Array.isArray(e)) return e.some(function(e) {
          return _this5.mixinDatacomResData.some(function(t) {
            return t.value === e && t.disable;
          });
        });
        {
          var _t6 = !1;
          return this.mixinDatacomResData.forEach(function(a) {
            a.value === e && (_t6 = a.disable);
          }), _t6;
        }
      },
      clearVal: function clearVal() {
        var e = this.multiple ? [] : "";
        this.emit(e), this.current = this.multiple ? [] : "", this.collection && this.removeCache(), this.$emit("clear");
      },
      checkBoxChange: function checkBoxChange(e) {
        var _this6 = this;
        var t = e.detail.value,
          a = t && t.length > 0 ? t.map(function(e) {
            var t = parseInt(e, 10);
            return isNaN(t) && console.error("\u65E0\u6548\u7D22\u5F15: ".concat(e)), (t < 0 || t >= _this6.mixinDatacomResData.length) && console.error("\u7D22\u5F15\u8D8A\u754C: ".concat(t)), _this6.mixinDatacomResData[t].value;
          }) : [];
        var i = this.mixinDatacomResData.filter(function(e) {
          return a.includes(e.value);
        });
        this.current = i.map(function(e) {
          return _this6.formatItemName(e);
        }), this.emit(a);
      },
      change: function change(e) {
        var _this7 = this;
        if (!e.disable)
          if (this.multiple) {
            var _t7 = this.getCurrentValues();
            Array.isArray(_t7) || (_t7 = _t7 ? [_t7] : []);
            var _a2 = e.value,
              i = _t7.indexOf(_a2);
            i > -1 ? _t7.splice(i, 1) : _t7.push(_a2);
            var l = this.mixinDatacomResData.filter(function(e) {
              return _t7.includes(e.value);
            });
            this.current = l.map(function(e) {
              return _this7.formatItemName(e);
            }), this.emit(_t7);
          } else this.showSelector = !1, this.current = this.formatItemName(e), this.emit(e.value);
      },
      emit: function emit(e) {
        this.$emit("input", e), this.$emit("update:modelValue", e), this.$emit("change", e), this.collection && this.setCache(e);
      },
      toggleSelector: function toggleSelector() {
        this.disabled || (this.showSelector = !this.showSelector);
      },
      formatItemName: function formatItemName(e) {
        var t = e.text,
          a = e.value,
          i = e.channel_code;
        if (i = i ? "(".concat(i, ")") : "", this.format) {
          var _t8 = "";
          _t8 = this.format;
          for (var _a3 in e) _t8 = _t8.replace(new RegExp("{".concat(_a3, "}"), "g"), e[_a3]);
          return _t8;
        }
        return this.collection.indexOf("app-list") > 0 ? "".concat(t, "(").concat(a, ")") : t || "\u672A\u547D\u540D".concat(i);
      },
      getLoadData: function getLoadData() {
        return this.mixinDatacomResData;
      },
      getCurrentCacheKey: function getCurrentCacheKey() {
        return this.collection;
      },
      getCache: function getCache() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : this.getCurrentCacheKey();
        return (e.index.getStorageSync(this.cacheKey) || {})[t];
      },
      setCache: function setCache(t) {
        var a = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : this.getCurrentCacheKey();
        var i = e.index.getStorageSync(this.cacheKey) || {};
        i[a] = t, e.index.setStorageSync(this.cacheKey, i);
      },
      removeCache: function removeCache() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : this.getCurrentCacheKey();
        var a = e.index.getStorageSync(this.cacheKey) || {};
        delete a[t], e.index.setStorageSync(this.cacheKey, a);
      }
    }
  };
if (!Array) {
  e.resolveComponent("uni-icons")();
}
Math;
var a = e._export_sfc(t, [
  ["render", function(t, a, i, l, s, o) {
    return e.e({
      a: i.label
    }, i.label ? {
      b: e.t$1(i.label + "：")
    } : {}, {
      c: o.slotSelected
    }, o.slotSelected ? {
      d: e.r("selected", {
        selectedItems: o.getSelectedItems()
      }),
      e: o.shouldWrap ? 1 : ""
    } : e.e({
      f: o.textShow
    }, o.textShow ? {
      g: e.t$1(o.textShow),
      h: e.n$1("align-" + i.align),
      i: o.shouldWrap ? 1 : ""
    } : {
      j: e.t$1(o.typePlaceholder),
      k: e.n$1("align-" + i.align)
    }), {
      l: !i.hideRight && o.shouldShowClear && i.clear && !i.disabled
    }, !i.hideRight && o.shouldShowClear && i.clear && !i.disabled ? {
      m: e.p({
        type: "clear",
        color: "#c0c4cc",
        size: "24"
      }),
      n: e.o(function() {
        return o.clearVal && o.clearVal.apply(o, arguments);
      })
    } : i.hideRight ? {} : {
      p: e.p({
        type: s.showSelector ? "top" : "bottom",
        size: "14",
        color: "#999"
      })
    }, {
      o: !i.hideRight,
      q: e.o(function() {
        return o.toggleSelector && o.toggleSelector.apply(o, arguments);
      }),
      r: o.shouldWrap ? 1 : "",
      s: s.showSelector
    }, s.showSelector ? {
      t: e.o(function() {
        return o.toggleSelector && o.toggleSelector.apply(o, arguments);
      })
    } : {}, {
      v: s.showSelector
    }, s.showSelector ? e.e({
      w: e.n$1("bottom" == i.placement ? "uni-popper__arrow_bottom" : "uni-popper__arrow_top"),
      x: o.slotEmpty && 0 === s.mixinDatacomResData.length
    }, o.slotEmpty && 0 === s.mixinDatacomResData.length ? {
      y: e.r("empty", {
        empty: i.emptyTips
      })
    } : e.e({
      z: 0 === s.mixinDatacomResData.length
    }, 0 === s.mixinDatacomResData.length ? {
      A: e.t$1(i.emptyTips)
    } : {}), {
      B: o.slotOption
    }, o.slotOption ? {
      C: e.f(s.mixinDatacomResData, function(t, a, l) {
        return {
          a: "option-" + l,
          b: e.r("option", {
            item: t,
            itemSelected: i.multiple ? o.getCurrentValues().includes(t.value) : o.getCurrentValues() == t.value
          }, l),
          c: a,
          d: e.o(function(e) {
            return o.change(t);
          }, a)
        };
      })
    } : e.e({
      D: !i.multiple && s.mixinDatacomResData.length > 0
    }, !i.multiple && s.mixinDatacomResData.length > 0 ? {
      E: e.f(s.mixinDatacomResData, function(t, a, i) {
        return {
          a: e.t$1(o.formatItemName(t)),
          b: t.disable ? 1 : "",
          c: a,
          d: e.o(function(e) {
            return o.change(t);
          }, a)
        };
      })
    } : {}, {
      F: i.multiple && s.mixinDatacomResData.length > 0
    }, i.multiple && s.mixinDatacomResData.length > 0 ? {
      G: e.f(s.mixinDatacomResData, function(t, a, i) {
        return {
          a: a + "",
          b: o.getCurrentValues().includes(t.value),
          c: t.disable,
          d: e.t$1(o.formatItemName(t)),
          e: t.disable ? 1 : "",
          f: a
        };
      }),
      H: e.o(function() {
        return o.checkBoxChange && o.checkBoxChange.apply(o, arguments);
      })
    } : {}), {
      I: e.s(o.getOffsetByPlacement)
    }) : {}, {
      J: i.disabled ? 1 : "",
      K: o.shouldWrap ? 1 : "",
      L: "default" == i.mode ? 1 : "",
      M: "underline" == i.mode ? 1 : "",
      N: s.current ? 1 : ""
    });
  }]
]);
wx.createComponent(a);