var _objectSpread2 = require("../../../../@babel/runtime/helpers/objectSpread2");
var e = require("../common/props.js"),
  o = _objectSpread2(_objectSpread2({}, e.baseProps), {}, {
    name: e.numericProp,
    title: String,
    disabled: e.makeBooleanProp(!1),
    lazy: e.makeBooleanProp(!0),
    badgeProps: Object
  });
exports.tabProps = o;