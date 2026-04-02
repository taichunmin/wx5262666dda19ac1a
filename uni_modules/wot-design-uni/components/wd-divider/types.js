var _objectSpread2 = require("../../../../@babel/runtime/helpers/objectSpread2");
var o = require("../common/props.js"),
  e = _objectSpread2(_objectSpread2({}, o.baseProps), {}, {
    color: String,
    contentPosition: o.makeStringProp("center"),
    dashed: Boolean,
    vertical: o.makeBooleanProp(!1),
    hairline: o.makeBooleanProp(!0)
  });
exports.dividerProps = e;