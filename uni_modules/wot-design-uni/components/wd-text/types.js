var _objectSpread2 = require("../../../../@babel/runtime/helpers/objectSpread2");
var e = require("../common/props.js"),
  o = _objectSpread2(_objectSpread2({}, e.baseProps), {}, {
    type: e.makeStringProp("default"),
    text: e.makeNumericProp(""),
    size: e.makeStringProp(""),
    mode: e.makeStringProp("text"),
    decoration: e.makeStringProp("none"),
    call: e.makeBooleanProp(!1),
    bold: e.makeBooleanProp(!1),
    format: e.makeBooleanProp(!1),
    color: e.makeStringProp(""),
    prefix: String,
    suffix: String,
    lines: Number,
    lineHeight: e.makeStringProp(""),
    customStyle: e.makeStringProp(""),
    customClass: e.makeStringProp("")
  });
exports.textProps = o;