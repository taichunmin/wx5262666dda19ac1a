var _objectSpread2 = require("../../../../@babel/runtime/helpers/objectSpread2");
var e = require("../common/props.js"),
  r = _objectSpread2(_objectSpread2({}, e.baseProps), {}, {
    modelValue: e.makeNumberProp(0),
    size: e.makeNumberProp(100),
    color: {
      type: [String, Object],
      default: "#4d80f0"
    },
    layerColor: e.makeStringProp("#EBEEF5"),
    fill: String,
    speed: e.makeNumberProp(50),
    text: String,
    strokeWidth: e.makeNumberProp(10),
    strokeLinecap: e.makeStringProp("round"),
    clockwise: e.makeBooleanProp(!0)
  });
exports.circleProps = r;