var _objectSpread2 = require("../../../../@babel/runtime/helpers/objectSpread2");
var o = require("../common/props.js"),
  e = _objectSpread2(_objectSpread2({}, o.baseProps), {}, {
    transition: String,
    closable: o.makeBooleanProp(!1),
    position: o.makeStringProp("center"),
    closeOnClickModal: o.makeBooleanProp(!0),
    duration: {
      type: [Number, Boolean],
      default: 300
    },
    modal: o.makeBooleanProp(!0),
    zIndex: o.makeNumberProp(10),
    hideWhenClose: o.makeBooleanProp(!0),
    modalStyle: o.makeStringProp(""),
    safeAreaInsetBottom: o.makeBooleanProp(!1),
    modelValue: o.makeBooleanProp(!1),
    lazyRender: o.makeBooleanProp(!0),
    lockScroll: o.makeBooleanProp(!0),
    rootPortal: o.makeBooleanProp(!1)
  });
exports.popupProps = e;