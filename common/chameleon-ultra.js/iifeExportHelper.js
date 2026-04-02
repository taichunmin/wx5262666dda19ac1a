var _createForOfIteratorHelper2 = require("../../@babel/runtime/helpers/createForOfIteratorHelper");
var _typeof2 = require("../../@babel/runtime/helpers/typeof");

function t(t) {
  var n = _typeof2(t);
  return null != t && ("object" === n || "function" === n);
}
exports.setObject = function(n, r, e) {
  if (!t(n) || !Array.isArray(r) || r.length < 1) return n;
  var o = n;
  var _iterator = _createForOfIteratorHelper2(r.slice(0, -1)),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var c = _step.value;
      t(o[c]) || (o[c] = {}), o = o[c];
    }
  } catch (err) {
    err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return o[r.at(-1)] = e, n;
};