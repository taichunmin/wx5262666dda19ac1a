var _objectSpread2 = require("../../../../@babel/runtime/helpers/objectSpread2");
var o = require("../common/props.js"),
  r = _objectSpread2(_objectSpread2({}, o.baseProps), {}, {
    modelValue: o.numericProp,
    showZero: o.makeBooleanProp(!1),
    bgColor: String,
    max: Number,
    isDot: Boolean,
    hidden: Boolean,
    type: o.makeStringProp(void 0),
    top: o.numericProp,
    right: o.numericProp
  });
exports.badgeProps = r;