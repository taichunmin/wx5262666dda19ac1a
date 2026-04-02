var _defineProperty2 = require("../../../../@babel/runtime/helpers/defineProperty");
var _objectSpread2 = require("../../../../@babel/runtime/helpers/objectSpread2");
var r = require("../common/props.js"),
  e = require("../common/util.js"),
  o = _objectSpread2(_objectSpread2({}, r.baseProps), {}, {
    loading: r.makeBooleanProp(!1),
    loadingColor: r.makeStringProp("#4D80F0"),
    columnsHeight: r.makeNumberProp(217),
    itemHeight: r.makeNumberProp(35),
    valueKey: r.makeStringProp("value"),
    labelKey: r.makeStringProp("label"),
    immediateChange: r.makeBooleanProp(!1),
    modelValue: {
      type: [String, Number, Boolean, Array, Array, Array],
      default: "",
      required: !0
    },
    columns: r.makeArrayProp(),
    columnChange: Function
  });
exports.formatArray = function(r, o, a) {
  var n = e.isArray(r) ? r : [r];
  var t = new Set(r.map(e.getType));
  if (1 !== t.size && t.has("object")) throw Error("The columns are correct");
  return e.isArray(r[0]) || (n = [n]), n.map(function(r) {
    return r.map(function(r) {
      var _ref;
      if (!e.isObj(r)) return _ref = {}, _defineProperty2(_ref, o, r), _defineProperty2(_ref, a, r), _ref;
      if (!r.hasOwnProperty(o) && !r.hasOwnProperty(a)) throw Error("Can't find valueKey and labelKey in columns");
      return r.hasOwnProperty(a) || (r[a] = r[o]), r.hasOwnProperty(o) || (r[o] = r[a]), r;
    });
  });
}, exports.pickerViewProps = o;