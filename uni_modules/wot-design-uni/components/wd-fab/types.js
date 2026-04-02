var _objectSpread2 = require("../../../../@babel/runtime/helpers/objectSpread2");
var e = require("../common/props.js"),
  o = _objectSpread2(_objectSpread2({}, e.baseProps), {}, {
    active: e.makeBooleanProp(!1),
    type: e.makeStringProp("primary"),
    position: e.makeStringProp("right-bottom"),
    direction: e.makeStringProp("top"),
    disabled: e.makeBooleanProp(!1),
    inactiveIcon: e.makeStringProp("add"),
    activeIcon: e.makeStringProp("close"),
    zIndex: e.makeNumberProp(99),
    draggable: e.makeBooleanProp(!1),
    gap: {
      type: Object,
      default: function _default() {
        return {};
      }
    },
    expandable: e.makeBooleanProp(!0)
  });
exports.fabProps = o;