var _objectSpread2 = require("../../../../@babel/runtime/helpers/objectSpread2");
var e = require("../common/props.js"),
  o = _objectSpread2(_objectSpread2({}, e.baseProps), {}, {
    modelValue: {
      type: [Boolean, String, Number],
      required: !0,
      default: !1
    },
    disabled: e.makeBooleanProp(!1),
    activeValue: {
      type: [Boolean, String, Number],
      default: !0
    },
    inactiveValue: {
      type: [Boolean, String, Number],
      default: !1
    },
    activeColor: String,
    inactiveColor: String,
    size: {
      type: e.numericProp
    },
    beforeChange: Function
  });
exports.switchProps = o;