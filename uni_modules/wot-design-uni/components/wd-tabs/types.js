var _objectSpread2 = require("../../../../@babel/runtime/helpers/objectSpread2");
var e = require("../common/props.js"),
  o = Symbol("wd-tabs"),
  r = _objectSpread2(_objectSpread2({}, e.baseProps), {}, {
    modelValue: e.makeNumericProp(0),
    slidableNum: e.makeNumberProp(6),
    mapNum: e.makeNumberProp(10),
    mapTitle: String,
    sticky: e.makeBooleanProp(!1),
    offsetTop: e.makeNumberProp(0),
    swipeable: e.makeBooleanProp(!1),
    autoLineWidth: e.makeBooleanProp(!1),
    lineWidth: e.numericProp,
    lineHeight: e.numericProp,
    color: e.makeStringProp(""),
    inactiveColor: e.makeStringProp(""),
    animated: e.makeBooleanProp(!1),
    duration: e.makeNumberProp(300),
    slidable: e.makeStringProp("auto")
  });
exports.TABS_KEY = o, exports.tabsProps = r;