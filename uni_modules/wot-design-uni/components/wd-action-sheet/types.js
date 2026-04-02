var _objectSpread2 = require("../../../../@babel/runtime/helpers/objectSpread2");
var o = require("../common/props.js"),
  e = _objectSpread2(_objectSpread2({}, o.baseProps), {}, {
    customHeaderClass: o.makeStringProp(""),
    modelValue: _objectSpread2(_objectSpread2({}, o.makeBooleanProp(!1)), o.makeRequiredProp(Boolean)),
    actions: o.makeArrayProp(),
    panels: o.makeArrayProp(),
    title: String,
    cancelText: String,
    closeOnClickAction: o.makeBooleanProp(!0),
    closeOnClickModal: o.makeBooleanProp(!0),
    duration: o.makeNumberProp(200),
    zIndex: o.makeNumberProp(10),
    lazyRender: o.makeBooleanProp(!0),
    safeAreaInsetBottom: o.makeBooleanProp(!0),
    rootPortal: o.makeBooleanProp(!1)
  });
exports.actionSheetProps = e;