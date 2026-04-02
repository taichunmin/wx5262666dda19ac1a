var _regeneratorRuntime2 = require("../../@babel/runtime/helpers/regeneratorRuntime");
var _typeof2 = require("../../@babel/runtime/helpers/typeof");
var _asyncToGenerator2 = require("../../@babel/runtime/helpers/asyncToGenerator");
var _toConsumableArray2 = require("../../@babel/runtime/helpers/toConsumableArray");
var _createForOfIteratorHelper2 = require("../../@babel/runtime/helpers/createForOfIteratorHelper");
var _objectSpread2 = require("../../@babel/runtime/helpers/objectSpread2");
var _slicedToArray2 = require("../../@babel/runtime/helpers/slicedToArray");
var _classCallCheck2 = require("../../@babel/runtime/helpers/classCallCheck");
var _createClass2 = require("../../@babel/runtime/helpers/createClass");
var t = require("../vendor.js"),
  e = require("./enums.js"),
  r = require("./iifeExportHelper.js"),
  s = [401729, 200864, 100432, 50216, 25108, 12554, 548400, 813485, 406742, 744670, 911578, 455789, 736387, 368193, 690581, 852607, 426303, 213151, 648954],
  n = [978680576, 1563082112, 781541056, 390770528, 195385264, 97692632, 71949928, 75785392, 1111634520, 662803112, 358630096, 179315048, 1140366128, 1643924888, 1985916232, 2106580256, 2127031952, 2137257800, 2031185952],
  o = [324477, 162238, 621162, 310581, 155290, 77645, 38822, 527718, 802822, 401411, 743092, 371546, 693016, 855865, 427932, 722299, 361149, 180574, 90287, 587490, 802244, 940119, 470059, 235029, 626111, 819306, 919168, 459584, 229792, 624229, 312114, 665388],
  i = [1015592976, 1581538312, 696427904, 348213952, 1247848800, 623924400, 1385704024, 804036264, 290899152, 145449576, 1123367600, 561683800, 371049768, 229533968, 1188508808, 634065344, 1390774496, 1769129072, 884564536, 1560033944, 685676232, 315605216, 1231544432, 1689514040, 1962505112, 2094805576, 953062048, 476531024, 238265512, 28924368, 1088204008, 651091440],
  a = [542389, 271194, 135597],
  d = [27796192, 564667104, 564667104],
  l = [0, 310355, 60593, 282850, 155177, 451194, 176792, 397003, 0, 121186, 310355, 353585, 60593, 79315, 282850, 362880],
  c = /*#__PURE__*/ function() {
    function r() {
      var _ref2;
      var _ref = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
        _ref$even = _ref.even,
        e = _ref$even === void 0 ? 0 : _ref$even,
        _ref$odd = _ref.odd,
        _r = _ref$odd === void 0 ? 0 : _ref$odd;
      _classCallCheck2(this, r);
      this.even = 0, this.odd = 0, t.isNil(e) || t.isNil(_r) || (_ref2 = [e, _r], this.even = _ref2[0], this.odd = _ref2[1], _ref2);
    }
    _createClass2(r, [{
      key: "reset",
      value: function reset() {
        var _ref3;
        return (_ref3 = [0, 0], this.odd = _ref3[0], this.even = _ref3[1]), this;
      }
    }, {
      key: "setLfsr",
      value: function setLfsr(t) {
        var e = r.lfsrBuf;
        this.reset(), e.writeUIntBE(t, 0, 6);
        for (var _r25 = 47; _r25 > 0; _r25 -= 2) {
          var _ref4 = [this.odd << 1 | e.readBitLSB(_r25 - 1 ^ 7), this.even << 1 | e.readBitLSB(7 ^ _r25)];
          this.odd = _ref4[0];
          this.even = _ref4[1];
        }
        return this;
      }
    }, {
      key: "getLfsr",
      value: function getLfsr() {
        var t = r.bit;
        var e = 0;
        for (var _r26 = 23, _s = 3 ^ _r26; _r26 >= 0; _r26--, _s = 3 ^ _r26) e = 4 * e + (t(this.odd, _s) > 0 ? 2 : 0) + t(this.even, _s);
        return e;
      }
    }, {
      key: "lfsrBit",
      value: function lfsrBit(t, e) {
        var _ref5;
        var s = r.evenParity32,
          n = r.filter,
          o = r.toBool,
          i = n(this.odd),
          a = i & o(e) ^ o(t) ^ 2739804 & this.odd ^ 8849412 & this.even;
        return (_ref5 = [this.even << 1 & 16777215 | s(a), this.odd], this.odd = _ref5[0], this.even = _ref5[1]), i;
      }
    }, {
      key: "lfsrByte",
      value: function lfsrByte(t, e) {
        var s = r.bit;
        var n = 0;
        for (var _r27 = 0; _r27 < 8; _r27++) n |= this.lfsrBit(s(t, _r27), e) << _r27;
        return n;
      }
    }, {
      key: "lfsrWord",
      value: function lfsrWord(t, e) {
        var s = r.beBit,
          n = new Uint32Array([0]);
        for (var _r28 = 0; _r28 < 32; _r28++) n[0] |= this.lfsrBit(s(t, _r28), e) << (24 ^ _r28);
        return n[0];
      }
    }, {
      key: "lfsrRollbackBit",
      value: function lfsrRollbackBit(t, e) {
        var s = r.evenParity32,
          n = r.filter,
          o = r.toBit,
          i = r.toBool,
          a = r.toUint24,
          d = r.toUint32;
        var _ref6 = [a(this.odd), this.even];
        this.even = _ref6[0];
        this.odd = _ref6[1];
        var l = n(this.odd);
        var c = o(this.even);
        return c ^= 8849412 & (this.even >>>= 1), c ^= 2739804 & this.odd, c ^= i(t) ^ l & i(e), this.even = d(this.even | s(c) << 23), l;
      }
    }, {
      key: "lfsrRollbackByte",
      value: function lfsrRollbackByte(t, e) {
        var s = r.bit;
        var n = 0;
        for (var _r29 = 7; _r29 >= 0; _r29--) n |= this.lfsrRollbackBit(s(t, _r29), e) << _r29;
        return n;
      }
    }, {
      key: "lfsrRollbackWord",
      value: function lfsrRollbackWord(t, e) {
        var s = r.beBit,
          n = new Uint32Array(1);
        for (var _r30 = 31; _r30 >= 0; _r30--) n[0] |= this.lfsrRollbackBit(s(t, _r30), e) << (24 ^ _r30);
        return n[0];
      }
    }], [{
      key: "beBit",
      value: function beBit(t, e) {
        return r.bit(t, 24 ^ e);
      }
    }, {
      key: "bit",
      value: function bit(t, e) {
        return r.toBit(t >>> e);
      }
    }, {
      key: "toBit",
      value: function toBit(t) {
        return 1 & t;
      }
    }, {
      key: "toBool",
      value: function toBool(t) {
        return 0 !== t ? 1 : 0;
      }
    }, {
      key: "toUint24",
      value: function toUint24(t) {
        return 16777215 & t;
      }
    }, {
      key: "toUint32",
      value: function toUint32(t) {
        return t >>> 0;
      }
    }, {
      key: "castToUint32",
      value: function castToUint32(e) {
        var s = r.toUint32;
        return t.isSafeInteger(e) ? s(e) : t.isString(e) ? t.b.from(e, "hex").readUInt32BE(0) : t.b.from(e).readUInt32BE(0);
      }
    }, {
      key: "toUint8",
      value: function toUint8(t) {
        return 255 & t;
      }
    }, {
      key: "filter",
      value: function filter(t) {
        var e = 0;
        return e |= 991936 >>> (15 & t) & 16, e |= 444864 >>> (t >>> 4 & 15) & 8, e |= 247984 >>> (t >>> 8 & 15) & 4, e |= 123992 >>> (t >>> 12 & 15) & 2, e |= 55608 >>> (t >>> 16 & 15) & 1, r.bit(3965184010, e);
      }
    }, {
      key: "evenParity8",
      value: function evenParity8(t) {
        var e = r.evenParityCache,
          s = r.toBit;
        if (256 !== e.length)
          for (var _n = 0; _n < 256; _n++) {
            var _t = _n;
            _t ^= _t >>> 4, _t ^= _t >>> 2, r.evenParityCache[_n] = s(_t ^ _t >>> 1);
          }
        return e[255 & t];
      }
    }, {
      key: "oddParity8",
      value: function oddParity8(t) {
        return 1 - r.evenParity8(t);
      }
    }, {
      key: "evenParity32",
      value: function evenParity32(t) {
        return t ^= t >>> 16, r.evenParity8(t ^ t >>> 8);
      }
    }, {
      key: "swapEndian",
      value: function swapEndian(t) {
        return r.lfsrBuf.writeUInt32BE(t, 0).readUInt32LE(0);
      }
    }, {
      key: "prngSuccessor",
      value: function prngSuccessor(t, e) {
        var s = r.swapEndian;
        for (t = s(t); 0 != e--;) t = t >>> 1 | (t >>> 16 ^ t >>> 18 ^ t >>> 19 ^ t >>> 21) << 31;
        return s(t);
      }
    }, {
      key: "updateContribution",
      value: function updateContribution(t, e, s) {
        var n = r.evenParity32,
          o = r.toUint32;
        var i = t >>> 25;
        return i = i << 2 | (n(t & e) > 0 ? 2 : 0) | n(t & s), o(i << 24 | 16777215 & t);
      }
    }, {
      key: "extendTable",
      value: function extendTable(t, e, s, n, o, i) {
        var a = r.filter,
          d = r.toUint32,
          l = r.updateContribution;
        i = d(i << 24);
        for (var _r31 = 0; _r31 < e; _r31++) {
          var _d = a(t[_r31] *= 2);
          0 != (_d ^ a(1 | t[_r31])) ? t[_r31] = l(t[_r31] + (_d ^ s), n, o) ^ i : _d === s ? (t[e++] = t[++_r31], t[_r31] = l(t[_r31 - 1] + 1, n, o) ^ i, t[_r31 - 1] = l(t[_r31 - 1], n, o) ^ i) : t[_r31--] = t[--e];
        }
        return e;
      }
    }, {
      key: "extendTableSimple",
      value: function extendTableSimple(t, e, s) {
        var n = r.filter;
        for (var _r32 = 0; _r32 < e; _r32++) {
          var _o = n(t[_r32] *= 2);
          0 != (_o ^ n(1 | t[_r32])) ? t[_r32] += _o ^ s : _o === s ? (t[e++] = t[++_r32], t[_r32] = t[_r32 - 1] + 1) : t[_r32--] = t[--e];
        }
        return e;
      }
    }, {
      key: "mfkeyRecoverState",
      value: function mfkeyRecoverState(e) {
        var s = r.evenParity32,
          n = r.extendTable,
          o = r.mfkeyRecoverState,
          i = r.toBit,
          a = r.toBool,
          d = r.toUint32,
          l = e.evens,
          c = e.odds,
          f = e.states;
        if (e.rem < 0)
          for (var _t2 = 0; _t2 < l.s; _t2++) {
            l.d[_t2] = l.d[_t2] << 1 ^ s(8849412 & l.d[_t2]) ^ a(4 & e.input);
            for (var _e = 0; _e < c.s; _e++) f.push(new r({
              even: c.d[_e],
              odd: d(l.d[_t2] ^ s(2739804 & c.d[_e]))
            }));
          } else {
            for (var _t3 = 0; _t3 < 4 && 0 != e.rem--; _t3++) {
              var _ref7;
              if ((_ref7 = [e.oks >>> 1, e.eks >>> 1, e.input >>> 2], e.oks = _ref7[0], e.eks = _ref7[1], e.input = _ref7[2]), c.s = n(c.d, c.s, i(e.oks), 17698825, 5479608, 0), 0 === c.s) return;
              if (l.s = n(l.d, l.s, i(e.eks), 2739804, 17698825, 3 & e.input), 0 === l.s) return;
            }
            for (l.d.subarray(0, l.s).sort(), c.d.subarray(0, c.s).sort(); c.s + l.s !== 0;) {
              var _ref9;
              var _t$map = t.map([c.d[c.s - 1], l.d[l.s - 1]], function(t) {
                  return d(4278190080 & t);
                }),
                _t$map2 = _slicedToArray2(_t$map, 2),
                _r10 = _t$map2[0],
                _s2 = _t$map2[1];
              if (_r10 !== _s2) {
                _r10 > _s2 ? c.s = t.sortedIndex(c.d.subarray(0, c.s), _r10) : l.s = t.sortedIndex(l.d.subarray(0, l.s), _s2);
                continue;
              }
              var _ref8 = [t.sortedIndex(l.d.subarray(0, l.s), _r10), t.sortedIndex(c.d.subarray(0, c.s), _s2)],
                _n2 = _ref8[0],
                _i = _ref8[1];
              o(_objectSpread2(_objectSpread2({}, e), {}, {
                evens: {
                  d: l.d.subarray(_n2),
                  s: l.s - _n2
                },
                odds: {
                  d: c.d.subarray(_i),
                  s: c.s - _i
                }
              })), (_ref9 = [_n2, _i], l.s = _ref9[0], c.s = _ref9[1]);
            }
          }
      }
    }, {
      key: "lfsrRecovery32",
      value: function lfsrRecovery32(t, e) {
        var s = r.beBit,
          n = r.extendTableSimple,
          o = r.filter,
          i = r.mfkeyRecoverState,
          a = r.toBit,
          d = r.toUint32,
          l = {
            s: 0,
            d: new Uint32Array(1 << 21)
          },
          c = {
            s: 0,
            d: new Uint32Array(1 << 21)
          },
          f = [];
        var u = 0,
          y = 0;
        for (var _r33 = 31; _r33 > 0; _r33 -= 2) u = d(u << 1 | s(t, _r33)), y = d(y << 1 | s(t, _r33 - 1));
        for (var _ref10 = [1 << 20, a(y), a(u)], _r34 = _ref10[0], h = _ref10[1], k = _ref10[2]; _r34 >= 0; _r34--) o(_r34) === k && (c.d[c.s++] = _r34), o(_r34) === h && (l.d[l.s++] = _r34);
        for (var _r35 = 0; _r35 < 4; _r35++) {
          var _ref11;
          (_ref11 = [y >>> 1, u >>> 1], y = _ref11[0], u = _ref11[1]), l.s = n(l.d, l.s, a(y)), c.s = n(c.d, c.s, a(u));
        }
        return i({
          eks: y,
          evens: l,
          odds: c,
          oks: u,
          states: f,
          rem: 11,
          input: (e = e << 16 | e >>> 16 & 255 | 65280 & e) << 1
        }), f;
      }
    }, {
      key: "lfsrRecovery64",
      value: function lfsrRecovery64(t, e) {
        var l = r.beBit,
          c = r.evenParity32,
          f = r.extendTableSimple,
          u = r.filter,
          y = new Uint8Array(32),
          h = new Uint8Array(32),
          k = new Uint8Array(32);
        var b = 0,
          p = 0;
        var w = {
          d: new Uint32Array(65536),
          s: 0
        };
        for (var _r36 = 30; _r36 >= 0; _r36 -= 2) y[_r36 >>> 1] = l(t, _r36), y[16 + (_r36 >>> 1)] = l(e, _r36);
        for (var _r37 = 31; _r37 >= 0; _r37 -= 2) h[_r37 >>> 1] = l(t, _r37), h[16 + (_r37 >>> 1)] = l(e, _r37);
        for (var B = 1048575; B >= 0; B--)
          if (u(B) === y[0]) {
            w.s = 0, w.d[w.s++] = B;
            for (var _t4 = 1; 0 !== w.s && _t4 < 29; _t4++) w.s = f(w.d, w.s, y[_t4]);
            if (0 !== w.s) {
              for (var _t5 = 0; _t5 < 19; _t5++) b = b << 1 | c(B & s[_t5]);
              for (var _t6 = 0; _t6 < 32; _t6++) k[_t6] = c(B & o[_t6]);
              for (var _t7 = w.s - 1; _t7 >= 0; _t7--) try {
                for (var _e2 = 0; _e2 < 3; _e2++)
                  if (w.d[_t7] <<= 1, w.d[_t7] |= c(B & a[_e2] ^ w.d[_t7] & d[_e2]), u(w.d[_t7]) !== y[29 + _e2]) throw new Error("cont2");
                for (var _e3 = 0; _e3 < 19; _e3++) p = p << 1 | c(w.d[_t7] & n[_e3]);
                p ^= b;
                for (var _e4 = 0; _e4 < 32; _e4++)
                  if (p = p << 1 ^ k[_e4] ^ c(w.d[_t7] & i[_e4]), u(p) !== h[_e4]) throw new Error("cont2");
                return w.d[_t7] = w.d[_t7] << 1 | c(8849412 & w.d[_t7]), new r({
                  even: p,
                  odd: w.d[_t7] ^ c(2739804 & p)
                });
              } catch (v) {
                if ("cont2" !== v.message) throw v;
              }
            }
          }
        throw new Error("failed to recover lfsr");
      }
    }, {
      key: "mfkey32v2",
      value: function mfkey32v2(e) {
        var s = r.castToUint32,
          n = r.lfsrRecovery32,
          o = r.prngSuccessor,
          i = r.toUint32,
          _t$map3 = t.map(["uid", "nt0", "nr0", "ar0", "nt1", "nr1", "ar1"], function(t) {
            return s(e[t]);
          }),
          _t$map4 = _slicedToArray2(_t$map3, 7),
          a = _t$map4[0],
          d = _t$map4[1],
          l = _t$map4[2],
          c = _t$map4[3],
          f = _t$map4[4],
          u = _t$map4[5],
          y = _t$map4[6],
          h = o(d, 64),
          k = o(f, 64),
          b = n(c ^ h, 0);
        var _iterator = _createForOfIteratorHelper2(b),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var _r16 = _step.value;
            _r16.lfsrRollbackWord(0, 0), _r16.lfsrRollbackWord(l, 1), _r16.lfsrRollbackWord(a ^ d, 0);
            var _e5 = _r16.getLfsr();
            if (_r16.lfsrWord(a ^ f, 0), _r16.lfsrWord(u, 1), i(_r16.lfsrWord(0, 0) ^ k) === y) return new t.b(6).writeUIntBE(_e5, 0, 6);
          }
        } catch (err) {
          err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
        throw new Error("failed to recover key");
      }
    }, {
      key: "mfkey32IsReaderHasKey",
      value: function mfkey32IsReaderHasKey(e) {
        var _t$map5, _t$map6;
        if (!t.b.isBuffer(e.key) || 6 !== e.key.length) throw new TypeError("invalid opts.key");
        var s = r.castToUint32,
          n = r.prngSuccessor,
          o = r.toUint32,
          i = {
            state: new r()
          };
        return (_t$map5 = t.map(["uid", "nt", "nr", "ar"], function(t) {
          return s(e[t]);
        }), _t$map6 = _slicedToArray2(_t$map5, 4), i.uid = _t$map6[0], i.nt = _t$map6[1], i.nrEnc = _t$map6[2], i.arEnc = _t$map6[3]), i.state.setLfsr(e.key.readUIntBE(0, 6)), i.ks0 = i.state.lfsrWord(i.uid ^ i.nt, 0), i.ks1 = i.state.lfsrWord(i.nrEnc, 1), i.ks2 = i.state.lfsrWord(0, 0), i.ar = o(i.ks2 ^ i.arEnc), i.ar === n(i.nt, 64);
      }
    }, {
      key: "mfkey64",
      value: function mfkey64(e) {
        var s = r.castToUint32,
          n = r.lfsrRecovery64,
          o = r.prngSuccessor,
          _t$map7 = t.map(["uid", "nt", "nr", "ar", "at"], function(t) {
            return s(e[t]);
          }),
          _t$map8 = _slicedToArray2(_t$map7, 5),
          i = _t$map8[0],
          a = _t$map8[1],
          d = _t$map8[2],
          l = _t$map8[3],
          c = _t$map8[4],
          f = o(a, 64),
          u = l ^ f,
          y = c ^ o(f, 32),
          h = n(u, y);
        return h.lfsrRollbackWord(0, 0), h.lfsrRollbackWord(0, 0), h.lfsrRollbackWord(d, 1), h.lfsrRollbackWord(i ^ a, 0), new t.b(6).writeUIntBE(h.getLfsr(), 0, 6);
      }
    }, {
      key: "decrypt",
      value: function decrypt(e) {
        var s = r.castToUint32;
        if (!t.b.isBuffer(e.key) || 6 !== e.key.length) throw new TypeError("invalid opts.key");
        if (!t.b.isBuffer(e.data)) throw new TypeError("invalid opts.data");
        var _t$map9 = t.map(["uid", "nt", "nr"], function(t) {
            return s(e[t]);
          }),
          _t$map10 = _slicedToArray2(_t$map9, 3),
          n = _t$map10[0],
          o = _t$map10[1],
          i = _t$map10[2],
          a = e.data.slice(),
          d = new r();
        d.setLfsr(e.key.readUIntBE(0, 6)), d.lfsrWord(n ^ o, 0), d.lfsrWord(i, 1);
        for (var _t8 = 0; _t8 < 2; _t8++) d.lfsrWord(0, 0);
        for (var _t9 = 0; _t9 < a.length; _t9++) a[_t9] ^= d.lfsrByte(0, 0);
        return a;
      }
    }, {
      key: "nestedRecoverState",
      value: function nestedRecoverState(e) {
        var s = r.lfsrRecovery32,
          n = r.toUint32,
          o = new Map();
        var _iterator2 = _createForOfIteratorHelper2(e.atks),
          _step2;
        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var _step2$value = _step2.value,
              _t10 = _step2$value.ntp,
              _r17 = _step2$value.ks1;
            var _i2 = n(_t10 ^ e.uid),
              _a = s(_r17, _i2);
            var _iterator3 = _createForOfIteratorHelper2(_a),
              _step3;
            try {
              for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
                var _o$get;
                var _t11 = _step3.value;
                _t11.lfsrRollbackWord(_i2, 0);
                var _e6 = _t11.getLfsr();
                o.set(_e6, ((_o$get = o.get(_e6)) !== null && _o$get !== void 0 ? _o$get : 0) + 1);
              }
            } catch (err) {
              err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
              _iterator3.e(err);
            } finally {
              _iterator3.f();
            }
          }
        } catch (err) {
          err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
        return t.map(t.take(t.orderBy(_toConsumableArray2(o.entries()), [1], ["desc"]), 50), function(e) {
          return new t.b(6).writeUIntBE(e[0], 0, 6);
        });
      }
    }, {
      key: "staticnested",
      value: function staticnested(s) {
        var n = r.castToUint32,
          o = r.nestedRecoverState,
          i = r.prngSuccessor,
          a = r.toUint32,
          d = n(s.atks[0].nt1);
        var l = 0;
        if (18874693 === d ? l = 160 : 9470114 === d && (l = s.keyType === e.Mf1KeyType.KEY_A ? 160 : 161), 0 === l) throw new Error("unknown static nonce");
        return o({
          uid: n(s.uid),
          atks: t.map(s.atks, function(e) {
            var _t$map11 = t.map([e.nt1, e.nt2], n),
              _t$map12 = _slicedToArray2(_t$map11, 2),
              _r18 = _t$map12[0],
              s = _t$map12[1],
              o = i(_r18, l),
              d = a(s ^ o);
            return l += 160, {
              ntp: o,
              ks1: d
            };
          })
        });
      }
    }, {
      key: "nested",
      value: function nested(e) {
        var s = r.castToUint32,
          n = r.nestedIsValidNonce,
          o = r.nestedRecoverState,
          i = r.prngSuccessor,
          a = r.toUint32,
          d = s(e.dist),
          l = [];
        for (var _r38 = 0; _r38 < e.atks.length; _r38++) {
          var _o2 = e.atks[_r38],
            _t$map13 = t.map([_o2.nt1, _o2.nt2, _o2.par], s),
            _t$map14 = _slicedToArray2(_t$map13, 3),
            _c = _t$map14[0],
            _f = _t$map14[1],
            u = _t$map14[2];
          var y = i(_c, d - 14);
          for (var _t12 = 0; _t12 < 29; _t12++, y = i(y, 1)) {
            var _t13 = a(_f ^ y);
            n(y, _f, _t13, u) && l.push({
              ntp: y,
              ks1: _t13
            });
          }
        }
        return o({
          uid: s(e.uid),
          atks: l
        });
      }
    }, {
      key: "nestedIsValidNonce",
      value: function nestedIsValidNonce(t, e, s, n) {
        var o = r.evenParity8,
          i = r.bit;
        return o(t >>> 24 & 255) === (i(n, 0) ^ o(e >>> 24 & 255) ^ i(s, 16)) && o(t >>> 16 & 255) === (i(n, 1) ^ o(e >>> 16 & 255) ^ i(s, 8)) && o(t >>> 8 & 255) === (i(n, 2) ^ o(e >>> 8 & 255) ^ i(s, 0));
      }
    }, {
      key: "lfsrPrefixKs",
      value: function lfsrPrefixKs(t, e) {
        var s = r.bit,
          n = r.filter,
          o = r.toUint32,
          i = [];
        for (var _r39 = 0; _r39 < 2097152; _r39++) {
          var _a2 = !0;
          for (var _i3 = 0; _a2 && _i3 < 8; _i3++) {
            var _d2 = o(_r39 ^ l[e ? 8 + _i3 : _i3]);
            _a2 = s(t[_i3], e ? 1 : 0) === n(_d2 >>> 1) && s(t[_i3], e ? 3 : 2) === n(_d2);
          }
          _a2 && i.push(_r39);
        }
        return i;
      }
    }, {
      key: "checkPfxParity",
      value: function checkPfxParity(t, e, s, n, o, i) {
        var a = r.evenParity32,
          d = r.bit,
          c = r.toUint32,
          f = new r();
        for (var _r40 = 0; _r40 < 8; _r40++) {
          var _ref12;
          (_ref12 = [c(n ^ l[8 + _r40]), c(o ^ l[_r40])], f.odd = _ref12[0], f.even = _ref12[1]), f.lfsrRollbackBit(0, 0), f.lfsrRollbackBit(0, 0);
          var u = f.lfsrRollbackBit(0, 0),
            y = f.lfsrRollbackWord(0, 0),
            h = f.lfsrRollbackWord(t | _r40 << 5, 1);
          if (i) return f;
          var k = c(h ^ (t | _r40 << 5)),
            b = c(y ^ e);
          if ((a(255 & k) ^ s[_r40][3] ^ d(y, 24)) < 1) return;
          if ((a(4278190080 & b) ^ s[_r40][4] ^ d(y, 16)) < 1) return;
          if ((a(16711680 & b) ^ s[_r40][5] ^ d(y, 8)) < 1) return;
          if ((a(65280 & b) ^ s[_r40][6] ^ d(y, 0)) < 1) return;
          if ((a(255 & b) ^ s[_r40][7] ^ u) < 1) return;
        }
        return f;
      }
    }, {
      key: "lfsrCommonPrefix",
      value: function lfsrCommonPrefix(e, s, n, o, i) {
        var a = r.lfsrPrefixKs,
          d = r.checkPfxParity,
          l = a(n, !0),
          c = a(n, !1),
          f = [];
        var _iterator4 = _createForOfIteratorHelper2(l),
          _step4;
        try {
          for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
            var _r22 = _step4.value;
            var _iterator5 = _createForOfIteratorHelper2(c),
              _step5;
            try {
              for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
                var _n3 = _step5.value;
                for (var _a3 = 0; _a3 < 64; _a3++) {
                  _r22 += 2097152, _n3 += (7 & _a3) > 0 ? 2097152 : 4194304;
                  var _l = d(e, s, o, _r22, _n3, i);
                  t.isNil(_l) || f.push(_l);
                }
              }
            } catch (err) {
              err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
              _iterator5.e(err);
            } finally {
              _iterator5.f();
            }
          }
        } catch (err) {
          err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
          _iterator4.e(err);
        } finally {
          _iterator4.f();
        }
        return f;
      }
    }, {
      key: "darkside",
      value: function() {
        var _darkside = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee(e, s) {
          var n,
            o,
            i,
            a,
            d,
            l,
            _loop,
            _r41,
            _ret,
            _args2 = arguments;
          return _regeneratorRuntime2().wrap(function _callee$(_context2) {
            while (1) switch (_context2.prev = _context2.next) {
              case 0:
                n = _args2.length > 2 && _args2[2] !== undefined ? _args2[2] : 256;
                o = r.bit, i = r.lfsrCommonPrefix, a = r.toUint32, d = new Set();
                l = new Set();
                _loop = /*#__PURE__*/ _regeneratorRuntime2().mark(function _loop() {
                  var _yield$e;
                  var n, _t$map15, _t$map16, c, f, u, y, h, k, b, p, w, v, _iterator6, _step6, _t14, _ref13, _i4, _arr, _e7, _r24;
                  return _regeneratorRuntime2().wrap(function _loop$(_context) {
                    while (1) switch (_context.prev = _context.next) {
                      case 0:
                        _context.next = 2;
                        return e(_r41);
                      case 2:
                        _context.t1 = _yield$e = _context.sent;
                        _context.t0 = _context.t1 !== null;
                        if (!_context.t0) {
                          _context.next = 6;
                          break;
                        }
                        _context.t0 = _yield$e !== void 0;
                      case 6:
                        if (!_context.t0) {
                          _context.next = 10;
                          break;
                        }
                        _context.t2 = _yield$e;
                        _context.next = 11;
                        break;
                      case 10:
                        _context.t2 = {};
                      case 11:
                        n = _context.t2;
                        _t$map15 = t.map(["uid", "nt", "ar"], function(e) {
                          if (!t.b.isBuffer(n[e]) || 4 !== n[e].length) throw new TypeError("Failed to acquire darkside result: invalid ".concat(e));
                          return n[e].readUInt32BE(0);
                        });
                        _t$map16 = _slicedToArray2(_t$map15, 3);
                        c = _t$map16[0];
                        f = _t$map16[1];
                        u = _t$map16[2];
                        if (!(!t.b.isBuffer(n.nr) || 4 !== n.nr.length)) {
                          _context.next = 19;
                          break;
                        }
                        throw new TypeError("Failed to acquire darkside result: invalid nr");
                      case 19:
                        y = 4294967071 & n.nr.readUInt32BE(0);
                        if (!(!t.b.isBuffer(n.ks) || 8 !== n.ks.length)) {
                          _context.next = 22;
                          break;
                        }
                        throw new TypeError("Failed to acquire darkside result: invalid ks");
                      case 22:
                        h = new t.b(t.map(n.ks, function(t) {
                          return 15 & t;
                        }));
                        if (!(!t.b.isBuffer(n.par) || 8 !== n.par.length)) {
                          _context.next = 25;
                          break;
                        }
                        throw new TypeError("Failed to acquire darkside result: invalid par");
                      case 25:
                        k = t.map(n.par, function(e) {
                          return t.times(8, function(t) {
                            return o(e, t);
                          });
                        }), b = 0n === n.par.readBigUInt64BE(0);
                        p = new Set();
                        w = a(c ^ f), v = i(y, u, h, k, b);
                        _iterator6 = _createForOfIteratorHelper2(v);
                        try {
                          for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
                            _t14 = _step6.value;
                            _t14.lfsrRollbackWord(w, 0), p.add(_t14.getLfsr());
                          }
                        } catch (err) {
                          err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
                          _iterator6.e(err);
                        } finally {
                          _iterator6.f();
                        }
                        if (!(0 !== p.size)) {
                          _context.next = 46;
                          break;
                        }
                        b && ((_ref13 = [p, l], l = _ref13[0], p = _ref13[1]), p.forEach(function(t) {
                          l.has(t) || p.delete(t);
                        }));
                        _i4 = 0, _arr = _toConsumableArray2(p);
                      case 33:
                        if (!(_i4 < _arr.length)) {
                          _context.next = 46;
                          break;
                        }
                        _e7 = _arr[_i4];
                        if (!d.has(_e7)) {
                          _context.next = 37;
                          break;
                        }
                        return _context.abrupt("continue", 43);
                      case 37:
                        d.add(_e7);
                        _r24 = new t.b(6).writeUIntBE(_e7, 0, 6);
                        _context.next = 41;
                        return s(_r24);
                      case 41:
                        if (!_context.sent) {
                          _context.next = 43;
                          break;
                        }
                        return _context.abrupt("return", {
                          v: _r24
                        });
                      case 43:
                        _i4++;
                        _context.next = 33;
                        break;
                      case 46:
                      case "end":
                        return _context.stop();
                    }
                  }, _loop);
                });
                _r41 = 0;
              case 5:
                if (!(_r41 < n)) {
                  _context2.next = 13;
                  break;
                }
                return _context2.delegateYield(_loop(), "t0", 7);
              case 7:
                _ret = _context2.t0;
                if (!(_typeof2(_ret) === "object")) {
                  _context2.next = 10;
                  break;
                }
                return _context2.abrupt("return", _ret.v);
              case 10:
                _r41++;
                _context2.next = 5;
                break;
              case 13:
                throw new Error("failed to find key, darkside attempts = ".concat(n, ", keys checked = ").concat(d.size));
              case 14:
              case "end":
                return _context2.stop();
            }
          }, _callee);
        }));

        function darkside(_x, _x2) {
          return _darkside.apply(this, arguments);
        }
        return darkside;
      }()
    }]);
    return r;
  }();
c.evenParityCache = [], c.lfsrBuf = new t.b(6);
var f = c;
r.setObject(globalThis, ["Crypto1"], f), exports.Crypto1 = f;