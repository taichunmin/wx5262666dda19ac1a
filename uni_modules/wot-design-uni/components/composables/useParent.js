var n = require("../../../../common/vendor.js");
exports.useParent = function(e) {
  var t = n.inject(e, null);
  if (t) {
    var _e = n.getCurrentInstance(),
      r = t.link,
      i = t.unlink,
      u = t.internalChildren;
    r(_e), n.onUnmounted(function() {
      return i(_e);
    });
    return {
      parent: t,
      index: n.computed(function() {
        return u.indexOf(_e);
      })
    };
  }
  return {
    parent: null,
    index: n.ref(-1)
  };
};