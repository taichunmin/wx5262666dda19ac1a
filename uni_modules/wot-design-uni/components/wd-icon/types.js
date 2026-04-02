var _objectSpread2 = require("../../../../@babel/runtime/helpers/objectSpread2");
var r = require("../common/props.js"),
  o = _objectSpread2(_objectSpread2({}, r.baseProps), {}, {
    name: r.makeRequiredProp(String),
    color: String,
    size: r.numericProp,
    classPrefix: r.makeStringProp("wd-icon")
  });
exports.iconProps = o;