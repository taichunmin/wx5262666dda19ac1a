var e = [Number, String],
  r = function r(e) {
    return {
      type: String,
      default: e
    };
  },
  t = {
    customStyle: r(""),
    customClass: r("")
  };
exports.baseProps = t, exports.makeArrayProp = function() {
  return {
    type: Array,
    default: function _default() {
      return [];
    }
  };
}, exports.makeBooleanProp = function(e) {
  return {
    type: Boolean,
    default: e
  };
}, exports.makeNumberProp = function(e) {
  return {
    type: Number,
    default: e
  };
}, exports.makeNumericProp = function(r) {
  return {
    type: e,
    default: r
  };
}, exports.makeRequiredProp = function(e) {
  return {
    type: e,
    required: !0
  };
}, exports.makeStringProp = r, exports.numericProp = e;