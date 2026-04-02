var _objectSpread2 = require("../../../../@babel/runtime/helpers/objectSpread2");
var e = require("../common/props.js"),
  r = _objectSpread2(_objectSpread2({}, e.baseProps), {}, {
    image: e.makeStringProp("network"),
    imageSize: {
      type: [String, Number, Object],
      default: ""
    },
    tip: e.makeStringProp(""),
    imageMode: e.makeStringProp("aspectFill"),
    urlPrefix: e.makeStringProp("https://registry.npmmirror.com/wot-design-uni-assets/*/files/")
  });
exports.statusTipProps = r;