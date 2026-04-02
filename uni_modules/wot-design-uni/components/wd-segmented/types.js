var _objectSpread2 = require("../../../../@babel/runtime/helpers/objectSpread2");
var e = require("../common/props.js"),
  r = _objectSpread2(_objectSpread2({}, e.baseProps), {}, {
    value: e.makeRequiredProp([String, Number]),
    disabled: e.makeBooleanProp(!1),
    size: e.makeStringProp("middle"),
    options: {
      type: Array,
      required: !0,
      default: function _default() {
        return [];
      }
    },
    vibrateShort: e.makeBooleanProp(!1)
  });
exports.segmentedProps = r;