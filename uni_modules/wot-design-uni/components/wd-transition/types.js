var _objectSpread2 = require("../../../../@babel/runtime/helpers/objectSpread2");
var e = require("../common/props.js"),
  o = _objectSpread2(_objectSpread2({}, e.baseProps), {}, {
    show: e.makeBooleanProp(!1),
    duration: {
      type: [Object, Number, Boolean],
      default: 300
    },
    lazyRender: e.makeBooleanProp(!1),
    name: [String, Array],
    destroy: e.makeBooleanProp(!0),
    enterClass: e.makeStringProp(""),
    enterActiveClass: e.makeStringProp(""),
    enterToClass: e.makeStringProp(""),
    leaveClass: e.makeStringProp(""),
    leaveActiveClass: e.makeStringProp(""),
    leaveToClass: e.makeStringProp(""),
    disableTouchMove: e.makeBooleanProp(!1)
  });
exports.transitionProps = o;