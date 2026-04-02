var e = require("../../../../common/vendor.js"),
  r = require("./useParent.js"),
  s = require("../wd-cell-group/types.js");
exports.useCell = function() {
  var _r$useParent = r.useParent(s.CELL_GROUP_KEY),
    o = _r$useParent.parent,
    t = _r$useParent.index;
  return {
    border: e.computed(function() {
      return o && o.props.border && t.value;
    })
  };
};