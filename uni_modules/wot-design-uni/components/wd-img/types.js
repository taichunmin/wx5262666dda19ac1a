var _objectSpread2 = require("../../../../@babel/runtime/helpers/objectSpread2");
var o = require("../common/props.js"),
  e = _objectSpread2(_objectSpread2({}, o.baseProps), {}, {
    customImage: o.makeStringProp(""),
    src: String,
    previewSrc: String,
    round: o.makeBooleanProp(!1),
    mode: o.makeStringProp("scaleToFill"),
    lazyLoad: o.makeBooleanProp(!1),
    width: o.numericProp,
    height: o.numericProp,
    radius: o.numericProp,
    enablePreview: o.makeBooleanProp(!1),
    showMenuByLongpress: o.makeBooleanProp(!1)
  });
exports.imgProps = e;