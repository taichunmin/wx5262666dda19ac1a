var _objectSpread2 = require("../../../../@babel/runtime/helpers/objectSpread2");
var e = require("../common/props.js"),
  o = _objectSpread2(_objectSpread2({}, e.baseProps), {}, {
    customLabelClass: e.makeStringProp(""),
    customValueClass: e.makeStringProp(""),
    customViewClass: e.makeStringProp(""),
    label: String,
    placeholder: String,
    disabled: e.makeBooleanProp(!1),
    readonly: e.makeBooleanProp(!1),
    loading: e.makeBooleanProp(!1),
    loadingColor: e.makeStringProp("#4D80F0"),
    title: String,
    cancelButtonText: String,
    confirmButtonText: String,
    required: e.makeBooleanProp(!1),
    size: String,
    labelWidth: e.makeStringProp("33%"),
    useDefaultSlot: e.makeBooleanProp(!1),
    useLabelSlot: e.makeBooleanProp(!1),
    error: e.makeBooleanProp(!1),
    alignRight: e.makeBooleanProp(!1),
    beforeConfirm: Function,
    closeOnClickModal: e.makeBooleanProp(!0),
    safeAreaInsetBottom: e.makeBooleanProp(!0),
    ellipsis: e.makeBooleanProp(!1),
    columnsHeight: e.makeNumberProp(217),
    valueKey: e.makeStringProp("value"),
    labelKey: e.makeStringProp("label"),
    modelValue: {
      type: [String, Number, Array],
      default: ""
    },
    columns: {
      type: Array,
      default: function _default() {
        return [];
      }
    },
    columnChange: Function,
    displayFormat: Function,
    zIndex: e.makeNumberProp(15),
    prop: String,
    rules: e.makeArrayProp(),
    immediateChange: e.makeBooleanProp(!1),
    rootPortal: e.makeBooleanProp(!1),
    clearable: e.makeBooleanProp(!1),
    markerSide: e.makeStringProp("before")
  });
exports.pickerProps = o;