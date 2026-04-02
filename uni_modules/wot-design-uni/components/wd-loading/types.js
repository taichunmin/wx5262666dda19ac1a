var _objectSpread2 = require("../../../../@babel/runtime/helpers/objectSpread2");
var r = require("../common/props.js"),
  o = _objectSpread2(_objectSpread2({}, r.baseProps), {}, {
    type: r.makeStringProp("ring"),
    color: r.makeStringProp("#4D80F0"),
    size: r.makeNumericProp("")
  });
exports.loadingProps = o;