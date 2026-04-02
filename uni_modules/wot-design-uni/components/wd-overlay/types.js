var _objectSpread2 = require("../../../../@babel/runtime/helpers/objectSpread2");
var o = require("../common/props.js"),
  e = _objectSpread2(_objectSpread2({}, o.baseProps), {}, {
    show: o.makeBooleanProp(!1),
    duration: {
      type: [Object, Number, Boolean],
      default: 300
    },
    lockScroll: o.makeBooleanProp(!0),
    zIndex: o.makeNumberProp(10)
  });
exports.overlayProps = e;