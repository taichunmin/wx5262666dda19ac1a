var _classCallCheck2 = require("../../../../@babel/runtime/helpers/classCallCheck");
var _createClass2 = require("../../../../@babel/runtime/helpers/createClass");
exports.AbortablePromise = /*#__PURE__*/ function() {
  function _class(t) {
    var _this = this;
    _classCallCheck2(this, _class);
    this._reject = null, this.promise = new Promise(function(e, r) {
      t(e, r), _this._reject = r;
    });
  }
  _createClass2(_class, [{
    key: "abort",
    value: function abort(t) {
      this._reject && this._reject(t);
    }
  }, {
    key: "then",
    value: function then(t, e) {
      return this.promise.then(t, e);
    }
  }, {
    key: "catch",
    value: function _catch(t) {
      return this.promise.catch(t);
    }
  }]);
  return _class;
}();