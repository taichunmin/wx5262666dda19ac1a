var _objectSpread2 = require("../../../../@babel/runtime/helpers/objectSpread2");
var o = require("../common/props.js"),
  r = _objectSpread2(_objectSpread2({}, o.baseProps), {}, {
    current: o.makeNumberProp(0),
    direction: o.makeStringProp("horizontal"),
    minShowNum: o.makeNumberProp(2),
    indicatorPosition: o.makeStringProp("bottom"),
    showControls: o.makeBooleanProp(!1),
    total: o.makeNumberProp(0),
    type: o.makeStringProp("dots")
  });
exports.swiperNavprops = r;