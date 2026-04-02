var e = [];
exports.closeOther = function(u) {
  e.forEach(function(e) {
    e.$.uid !== u.$.uid && e.$.exposed.close();
  });
}, exports.pushToQueue = function(u) {
  e.push(u);
}, exports.removeFromQueue = function(u) {
  e = e.filter(function(e) {
    return e.$.uid !== u.$.uid;
  });
};