var t = require("./utils.js");
exports.initialBlock = function(i, n, s, e) {
  var o;
  0 === i && 0 === n ? o = t.BLOCK_FACTORY : (n + 1) % 4 == 0 ? (o = t.BLOCK_ACL, e[i].keyA = t.DEFAULT_KEYA, e[i].keyB = t.DEFAULT_KEYB) : o = t.BLOCK_EMPTY;
  var A = s[i].split("\n");
  A[n] = o, s[i] = A.join("\n");
};