require("../../@babel/runtime/helpers/Arrayincludes");
var _slicedToArray2 = require("../../@babel/runtime/helpers/slicedToArray");
var _classCallCheck2 = require("../../@babel/runtime/helpers/classCallCheck");
var _createClass2 = require("../../@babel/runtime/helpers/createClass");
var _construct2 = require("../../@babel/runtime/helpers/construct");
var _toConsumableArray2 = require("../../@babel/runtime/helpers/toConsumableArray");
var t = require("../vendor.js"),
  s = require("./enums.js");

function r(t, s, r) {
  return _construct2(r, _toConsumableArray2(t.unpack(s)));
}

function e(s, r, e) {
  if (!t.b.isBuffer(s) || s.length !== r) throw new TypeError("".concat(e, " must be a ").concat(r, " ").concat(["byte", "bytes"][+(r > 1)], " Buffer."));
}
var i = /*#__PURE__*/ function() {
  function i(t, s) {
    _classCallCheck2(this, i);
    this.hfTagType = t, this.lfTagType = s;
  }
  _createClass2(i, null, [{
    key: "fromCmd1019",
    value: function fromCmd1019(s) {
      return e(s, 32, "buf"), t.map(s.chunk(4), function(t) {
        return r(t, "!HH", i);
      });
    }
  }]);
  return i;
}();
var n = /*#__PURE__*/ function() {
  function n(s, r) {
    _classCallCheck2(this, n);
    var _t$map = t.map([s, r], Boolean);
    var _t$map2 = _slicedToArray2(_t$map, 2);
    this.hf = _t$map2[0];
    this.lf = _t$map2[1];
  }
  _createClass2(n, null, [{
    key: "fromCmd1023",
    value: function fromCmd1023(s) {
      return e(s, 16, "buf"), t.map(s.chunk(2), function(t) {
        return r(t, "!??", n);
      });
    }
  }]);
  return n;
}();
var o = /*#__PURE__*/ function() {
  function o(t, s) {
    _classCallCheck2(this, o);
    var _ref = [t, s];
    this.voltage = _ref[0];
    this.level = _ref[1];
  }
  _createClass2(o, null, [{
    key: "fromCmd1025",
    value: function fromCmd1025(t) {
      return e(t, 3, "buf"), r(t, "!HB", o);
    }
  }]);
  return o;
}();
var u = /*#__PURE__*/ function() {
  function u(t, s, r, e, i, n, o, _u) {
    _classCallCheck2(this, u);
    this.version = t, this.animation = s, this.buttonPressAction = [r, e], this.buttonLongPressAction = [i, n], this.blePairingMode = Boolean(o), this.blePairingKey = _u;
  }
  _createClass2(u, null, [{
    key: "fromCmd1034",
    value: function fromCmd1034(t) {
      return e(t, 13, "buf"), r(t, "!6B?6s", u);
    }
  }]);
  return u;
}();
var a = /*#__PURE__*/ function() {
  function a(t, s, r, e) {
    _classCallCheck2(this, a);
    var _ref2 = [t, s, r, e];
    this.uid = _ref2[0];
    this.atqa = _ref2[1];
    this.sak = _ref2[2];
    this.ats = _ref2[3];
  }
  _createClass2(a, null, [{
    key: "fromBuffer",
    value: function fromBuffer(t) {
      var s = t[0];
      if (t.length < s + 4) throw new Error("invalid length of uid");
      var e = t[s + 4];
      if (t.length < s + e + 5) throw new Error("invalid length of ats");
      return r(t, "!".concat(s + 1, "p2ss").concat(e + 1, "p"), a);
    }
  }, {
    key: "fromCmd2000",
    value: function fromCmd2000(s) {
      if (!t.b.isBuffer(s)) throw new TypeError("buf must be a Buffer");
      var r = [];
      for (; s.length > 0;) {
        var _t = a.fromBuffer(s);
        s = s.subarray(_t.uid.length + _t.ats.length + 5), r.push(_t);
      }
      return r;
    }
  }]);
  return a;
}();
var f = /*#__PURE__*/ function() {
  function f(t, s) {
    _classCallCheck2(this, f);
    var _ref3 = [t, s];
    this.uid = _ref3[0];
    this.atks = _ref3[1];
  }
  _createClass2(f, null, [{
    key: "fromCmd2003",
    value: function fromCmd2003(s) {
      if (!t.b.isBuffer(s)) throw new TypeError("buf must be a Buffer");
      return new f(s.subarray(0, 4), t.map(s.subarray(4).chunk(8), function(t) {
        return {
          nt1: t.subarray(0, 4),
          nt2: t.subarray(4, 8)
        };
      }));
    }
  }]);
  return f;
}();
var c = /*#__PURE__*/ function() {
  function c(t, s, r, e, i, n, o) {
    _classCallCheck2(this, c);
    this.status = t, this.uid = s, this.nt = r, this.par = e, this.ks = i, this.nr = n, this.ar = o;
  }
  _createClass2(c, null, [{
    key: "fromCmd2004",
    value: function fromCmd2004(s) {
      if (!t.b.isBuffer(s) || !t.includes([1, 33], s.length)) throw new TypeError("buf must be a 1 or 33 bytes Buffer.");
      return r(s, 1 === s.length ? "!B" : "!B4s4s8s8s4s4s", c);
    }
  }]);
  return c;
}();
var h = /*#__PURE__*/ function() {
  function h(t, s) {
    _classCallCheck2(this, h);
    var _ref4 = [t, s];
    this.uid = _ref4[0];
    this.dist = _ref4[1];
  }
  _createClass2(h, null, [{
    key: "fromCmd2005",
    value: function fromCmd2005(t) {
      return e(t, 8, "buf"), r(t, "!4s4s", h);
    }
  }]);
  return h;
}();
var m = /*#__PURE__*/ function() {
  function m(t, s, r) {
    _classCallCheck2(this, m);
    var _ref5 = [t, s, r];
    this.nt1 = _ref5[0];
    this.nt2 = _ref5[1];
    this.par = _ref5[2];
  }
  _createClass2(m, null, [{
    key: "fromCmd2006",
    value: function fromCmd2006(s) {
      if (!t.b.isBuffer(s)) throw new TypeError("buf must be a Buffer.");
      return t.map(s.chunk(9), function(t) {
        return r(t, "!IIB", m);
      });
    }
  }]);
  return m;
}();
var l = /*#__PURE__*/ function() {
  function l(s, r) {
    _classCallCheck2(this, l);
    this.found = s, this.sectorKeys = t.times(80, function(t) {
      return 1 === s.readBitMSB(t) ? r[t] : null;
    });
  }
  _createClass2(l, null, [{
    key: "fromCmd2012",
    value: function fromCmd2012(t) {
      return e(t, 490, "buf"), new l(t.subarray(0, 10), t.subarray(10).chunk(6));
    }
  }]);
  return l;
}();
var b = /*#__PURE__*/ function() {
  function b(t, s, r, e, i, n) {
    _classCallCheck2(this, b);
    this.block = t, this.isKeyB = 1 === s.readBitLSB(0), this.isNested = 1 === s.readBitLSB(1), this.uid = r, this.nt = e, this.nr = i, this.ar = n;
  }
  _createClass2(b, null, [{
    key: "fromBuffer",
    value: function fromBuffer(t) {
      return e(t, 18, "buf"), r(t, "!Bs4s4s4s4s", b);
    }
  }, {
    key: "fromCmd4006",
    value: function fromCmd4006(s) {
      if (!t.b.isBuffer(s)) throw new TypeError("buf must be a Buffer.");
      return t.map(s.chunk(18), b.fromBuffer);
    }
  }]);
  return b;
}();
var d = /*#__PURE__*/ function() {
  function d(t, s, r, e, i) {
    _classCallCheck2(this, d);
    this.detection = t, this.gen1a = s, this.gen2 = r, this.antiColl = e, this.write = i;
  }
  _createClass2(d, null, [{
    key: "fromCmd4009",
    value: function fromCmd4009(t) {
      return e(t, 5, "buf"), r(t, "!4?B", d);
    }
  }]);
  return d;
}();
var p = /*#__PURE__*/ function() {
  function p(t, s, r) {
    _classCallCheck2(this, p);
    var _ref6 = [t, s, r];
    this.nt = _ref6[0];
    this.ntEnc = _ref6[1];
    this.par = _ref6[2];
  }
  _createClass2(p, null, [{
    key: "fromCmd2013",
    value: function fromCmd2013(s) {
      if (!t.b.isBuffer(s)) throw new TypeError("buf must be a Buffer.");
      return t.map(s.chunk(9), function(t) {
        return r(t, "!IIB", p);
      });
    }
  }]);
  return p;
}();
var B = /*#__PURE__*/ function() {
  function B(t, s, r, e, i, n) {
    _classCallCheck2(this, B);
    var _ref7 = [t, s, 4294967296 * r + e, i, n];
    this.format = _ref7[0];
    this.fc = _ref7[1];
    this.cn = _ref7[2];
    this.il = _ref7[3];
    this.oem = _ref7[4];
  }
  _createClass2(B, null, [{
    key: "fromCmd3002",
    value: function fromCmd3002(t) {
      return r(t, "!BIBIBH", B);
    }
  }]);
  return B;
}();
var y = /*#__PURE__*/ function() {
  function y(t, s) {
    _classCallCheck2(this, y);
    var _ref8 = [t, s];
    this.uid = _ref8[0];
    this.atks = _ref8[1];
  }
  _createClass2(y, null, [{
    key: "fromCmd2014",
    value: function fromCmd2014(r, e) {
      if (!t.b.isBuffer(e)) throw new TypeError("buf must be a Buffer");
      return new y(e.readUint32BE(0), t.flatMap(e.subarray(4).chunk(18), function(t, e) {
        return [{
          sector: r + e,
          keyType: s.Mf1KeyType.KEY_A,
          nt: t.readUint32BE(0),
          ntEnc: t.readUint32BE(4),
          par: t[8]
        }, {
          sector: r + e,
          keyType: s.Mf1KeyType.KEY_B,
          nt: t.readUint32BE(9),
          ntEnc: t.readUint32BE(13),
          par: t[17]
        }];
      }));
    }
  }]);
  return y;
}();
exports.BatteryInfo = o, exports.DeviceSettings = u, exports.Hf14aAntiColl = a, exports.HidProxScanRes = B, exports.Mf1AcquireHardNestedRes = p, exports.Mf1AcquireStaticEncryptedNestedDecoder = y, exports.Mf1AcquireStaticNestedRes = f, exports.Mf1CheckKeysOfSectorsRes = l, exports.Mf1DarksideRes = c, exports.Mf1DetectionLog = b, exports.Mf1EmuSettings = d, exports.Mf1NestedRes = m, exports.Mf1NtDistanceRes = h, exports.SlotFreqIsEnable = n, exports.SlotInfo = i, exports.bufIsLenOrFail = e;