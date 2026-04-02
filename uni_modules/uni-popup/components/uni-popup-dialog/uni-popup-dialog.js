var e = require("../uni-popup/popup.js"),
  t = require("../../../../common/vendor.js"),
  o = require("../uni-popup/i18n/index.js"),
  _t$initVueI18n = t.initVueI18n(o.messages),
  i = _t$initVueI18n.t,
  l = {
    name: "uniPopupDialog",
    mixins: [e.popup],
    emits: ["confirm", "close", "update:modelValue", "input"],
    props: {
      inputType: {
        type: String,
        default: "text"
      },
      showClose: {
        type: Boolean,
        default: !0
      },
      modelValue: {
        type: [Number, String],
        default: ""
      },
      placeholder: {
        type: [String, Number],
        default: ""
      },
      type: {
        type: String,
        default: "error"
      },
      mode: {
        type: String,
        default: "base"
      },
      title: {
        type: String,
        default: ""
      },
      content: {
        type: String,
        default: ""
      },
      beforeClose: {
        type: Boolean,
        default: !1
      },
      cancelText: {
        type: String,
        default: ""
      },
      confirmText: {
        type: String,
        default: ""
      },
      maxlength: {
        type: Number,
        default: -1
      },
      focus: {
        type: Boolean,
        default: !0
      },
      borderRadius: {
        type: String,
        default: "11px"
      }
    },
    data: function data() {
      return {
        dialogType: "error",
        val: ""
      };
    },
    computed: {
      okText: function okText() {
        return this.confirmText || i("uni-popup.ok");
      },
      closeText: function closeText() {
        return this.cancelText || i("uni-popup.cancel");
      },
      placeholderText: function placeholderText() {
        return this.placeholder || i("uni-popup.placeholder");
      },
      titleText: function titleText() {
        return this.title || i("uni-popup.title");
      }
    },
    watch: {
      type: function type(e) {
        this.dialogType = e;
      },
      mode: function mode(e) {
        "input" === e && (this.dialogType = "info");
      },
      value: function value(e) {
        this.setVal(e);
      },
      modelValue: function modelValue(e) {
        this.setVal(e);
      },
      val: function val(e) {
        this.$emit("update:modelValue", e);
      }
    },
    created: function created() {
      this.popup.disableMask(), "input" === this.mode ? (this.dialogType = "info", this.val = this.value, this.val = this.modelValue) : this.dialogType = this.type;
    },
    methods: {
      setVal: function setVal(e) {
        -1 != this.maxlength && "input" === this.mode ? this.val = e.slice(0, this.maxlength) : this.val = e;
      },
      onOk: function onOk() {
        "input" === this.mode ? this.$emit("confirm", this.val) : this.$emit("confirm"), this.beforeClose || this.popup.close();
      },
      closeDialog: function closeDialog() {
        this.$emit("close"), this.beforeClose || this.popup.close();
      },
      close: function close() {
        this.popup.close();
      }
    }
  };
var p = t._export_sfc(l, [
  ["render", function(e, o, i, l, p, s) {
    return t.e({
      a: t.t$1(s.titleText),
      b: t.n$1("uni-popup__" + p.dialogType),
      c: "base" === i.mode
    }, "base" === i.mode ? {
      d: t.t$1(i.content)
    } : {
      e: i.maxlength,
      f: i.inputType,
      g: s.placeholderText,
      h: i.focus,
      i: p.val,
      j: t.o(function(e) {
        return p.val = e.detail.value;
      })
    }, {
      k: i.showClose
    }, i.showClose ? {
      l: t.t$1(s.closeText),
      m: t.o(function() {
        return s.closeDialog && s.closeDialog.apply(s, arguments);
      })
    } : {}, {
      n: t.t$1(s.okText),
      o: t.n$1(i.showClose ? "uni-border-left" : ""),
      p: t.o(function() {
        return s.onOk && s.onOk.apply(s, arguments);
      }),
      q: i.borderRadius
    });
  }]
]);
wx.createComponent(p);