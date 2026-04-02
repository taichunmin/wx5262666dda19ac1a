var e = require("../../../../common/vendor.js");
var n = function n(e, _n) {
  var r = e.indexOf(_n);
  return -1 === r ? e.findIndex(function(e) {
    return void 0 !== _n.key && null !== _n.key && e.type === _n.type && e.key === _n.key;
  }) : r;
};

function r(e, r, i) {
  var o = e && e.subTree && e.subTree.children ? function(e) {
    var n = [],
      r = function r(e) {
        Array.isArray(e) && e.forEach(function(e) {
          var i, o;
          (o = e) && !0 === o.__v_isVNode && (n.push(e), (null == (i = e.component) ? void 0 : i.subTree) && (n.push(e.component.subTree), r(e.component.subTree.children)), e.children && r(e.children));
        });
      };
    return r(e), n;
  }(e.subTree.children) : [];
  i.sort(function(e, r) {
    return n(o, e.vnode) - n(o, r.vnode);
  });
  var s = i.map(function(e) {
    return e.proxy;
  });
  r.sort(function(e, n) {
    return s.indexOf(e) - s.indexOf(n);
  });
}
exports.useChildren = function(n) {
  var i = e.reactive([]),
    o = e.reactive([]),
    s = e.getCurrentInstance();
  return {
    children: i,
    linkChildren: function linkChildren(t) {
      e.provide(n, Object.assign({
        link: function link(e) {
          e.proxy && (o.push(e), i.push(e.proxy), r(s, i, o));
        },
        unlink: function unlink(e) {
          var n = o.indexOf(e);
          i.splice(n, 1), o.splice(n, 1);
        },
        children: i,
        internalChildren: o
      }, t));
    }
  };
};