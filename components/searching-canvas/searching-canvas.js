var _slicedToArray2 = require("../../@babel/runtime/helpers/slicedToArray");
var t = require("../../common/vendor.js"),
  i = {
    data: function data() {
      return {
        canvasSize: 200,
        loadingText: "Searching",
        isAnimating: !1,
        ctx: null,
        animationId: null,
        startTime: 0,
        lastFrameTime: 0,
        frameInterval: 1e3 / 60,
        useRequestAnimationFrame: !0,
        startAngle: -170,
        isAndroid: !1,
        supportsDashLine: !0,
        config: {
          colors: {
            background: "#62abff",
            frontColor: "#4f29f0",
            backColor: "#c3c8de",
            textColor: "#414856"
          },
          rings: [{
            radius: 40,
            strokeWidth: 6,
            dashArray: [62.75, 188.25],
            animationDelay: .3,
            frontDelay: .15,
            animationName: "outer"
          }, {
            radius: 27,
            strokeWidth: 6,
            dashArray: [42.5, 127.5],
            animationDelay: .25,
            frontDelay: .1,
            animationName: "middle"
          }, {
            radius: 14,
            strokeWidth: 6,
            dashArray: [22, 66],
            animationDelay: .2,
            frontDelay: .05,
            animationName: "inner"
          }],
          duration: 1800,
          textAnimation: {
            duration: 3600,
            fontSize: 14,
            fontWeight: "500",
            letterSpacing: .2,
            yOffset: 80
          }
        }
      };
    },
    computed: {
      centerX: function centerX() {
        return this.canvasSize / 2;
      },
      centerY: function centerY() {
        return this.canvasSize / 2;
      }
    },
    beforeMount: function beforeMount() {
      var _this = this;
      this.detectPlatform(), this.$nextTick(function() {
        _this.initCanvas();
      });
    },
    mounted: function mounted() {
      this.ctx && this.startAnimation();
    },
    beforeDestroy: function beforeDestroy() {
      this.stopAnimation();
    },
    unmounted: function unmounted() {
      this.stopAnimation();
    },
    methods: {
      detectPlatform: function detectPlatform() {
        try {
          var _i = t.index.getSystemInfoSync();
          this.isAndroid = "android" === _i.platform, this.isAndroid && (this.supportsDashLine = !1), console.log("平台检测结果:", {
            platform: _i.platform,
            isAndroid: this.isAndroid,
            supportsDashLine: this.supportsDashLine
          });
        } catch (i) {
          console.warn("平台检测失败，使用默认配置:", i), this.isAndroid = !1, this.supportsDashLine = !0;
        }
      },
      initCanvas: function initCanvas() {
        this.ctx = t.index.createCanvasContext("wifiCanvas", this), this.testDashLineSupport(), this.startAnimation();
      },
      testDashLineSupport: function testDashLineSupport() {
        if (this.ctx) try {
          "function" == typeof this.ctx.setLineDash ? (this.ctx.setLineDash([5, 5]), void 0 !== this.ctx.lineDashOffset ? (this.ctx.lineDashOffset = 0, this.supportsDashLine = !0, console.log("虚线API支持检测: 支持")) : (this.supportsDashLine = !1, console.log("虚线API支持检测: lineDashOffset不支持"))) : (this.supportsDashLine = !1, console.log("虚线API支持检测: setLineDash不支持")), this.supportsDashLine && (this.ctx.setLineDash([]), this.ctx.lineDashOffset = 0);
        } catch (t) {
          console.warn("虚线API检测失败，使用手动绘制:", t), this.supportsDashLine = !1;
        }
      },
      startAnimation: function startAnimation() {
        this.ctx && (this.isAnimating = !0, this.startTime = Date.now(), this.animate());
      },
      stopAnimation: function stopAnimation() {
        this.isAnimating = !1, this.animationId && (clearTimeout(this.animationId), this.animationId = null);
      },
      animate: function animate() {
        var _this2 = this;
        if (!this.isAnimating) return;
        var t = Date.now(),
          i = t - this.startTime;
        t - this.lastFrameTime >= 16.67 && (this.lastFrameTime = t, this.clearCanvas(), this.drawWifiRings(i), this.drawLoadingText(i), this.ctx.draw()), this.animationId = setTimeout(function() {
          _this2.animate();
        }, 8);
      },
      clearCanvas: function clearCanvas() {
        this.ctx.clearRect(0, 0, this.canvasSize, this.canvasSize);
      },
      drawWifiRings: function drawWifiRings(t) {
        var _this3 = this;
        this.config.rings.forEach(function(i) {
          _this3.drawRing(i, t, !1), _this3.drawRing(i, t, !0);
        });
      },
      drawRing: function drawRing(t, i, s) {
        var e = t.radius,
          n = t.strokeWidth,
          a = t.dashArray,
          o = t.animationDelay,
          r = t.frontDelay,
          h = t.animationName,
          c = i - 1e3 * (s ? r : o);
        if (c < 0) return;
        var f = c % this.config.duration / this.config.duration;
        if (this.ctx.strokeStyle = s ? this.config.colors.frontColor : this.config.colors.backColor, this.ctx.lineWidth = n, this.ctx.lineCap = "round", this.ctx.lineJoin = "round", this.supportsDashLine) {
          var _t = this.calculateDashOffset(h, f);
          this.ctx.setLineDash(a), this.ctx.lineDashOffset = _t;
          var _i2 = this.startAngle * Math.PI / 180,
            _s = _i2 + 2 * Math.PI;
          this.ctx.beginPath(), this.ctx.arc(this.centerX, this.centerY, e, _i2, _s), this.ctx.stroke(), this.ctx.setLineDash([]), this.ctx.lineDashOffset = 0;
        } else "function" == typeof this.ctx.setLineDash && this.ctx.setLineDash([]), this.drawDashedRingManually(t, f);
      },
      drawDashedRingManually: function drawDashedRingManually(t, i) {
        var s = t.radius,
          e = t.dashArray,
          n = t.animationName,
          _e = _slicedToArray2(e, 2),
          a = _e[0],
          o = _e[1],
          r = 2 * Math.PI * s,
          h = a + o,
          c = Math.ceil(r / h),
          f = this.calculateDashOffset(n, i);
        for (var l = 0; l < c; l++) {
          var _t2 = (l * h + f) % r,
            _i3 = _t2 + a,
            _e2 = this.startAngle * Math.PI / 180 + _t2 / r * 2 * Math.PI,
            _n = this.startAngle * Math.PI / 180 + _i3 / r * 2 * Math.PI;
          this.ctx.beginPath(), this.ctx.arc(this.centerX, this.centerY, s, _e2, _n), this.ctx.stroke();
        }
      },
      calculateDashOffset: function calculateDashOffset(t, i) {
        var s = 1 - i;
        var e;
        switch (t) {
          case "outer":
            e = [{
              time: 0,
              offset: 25
            }, {
              time: .25,
              offset: 0
            }, {
              time: .65,
              offset: 301
            }, {
              time: .8,
              offset: 276
            }, {
              time: 1,
              offset: 276
            }];
            break;
          case "middle":
            e = [{
              time: 0,
              offset: 17
            }, {
              time: .25,
              offset: 0
            }, {
              time: .65,
              offset: 204
            }, {
              time: .8,
              offset: 187
            }, {
              time: 1,
              offset: 187
            }];
            break;
          case "inner":
            e = [{
              time: 0,
              offset: 9
            }, {
              time: .25,
              offset: 0
            }, {
              time: .65,
              offset: 106
            }, {
              time: .8,
              offset: 97
            }, {
              time: 1,
              offset: 97
            }];
            break;
          default:
            return 0;
        }
        return this.interpolateKeyframes(e, s);
      },
      interpolateKeyframes: function interpolateKeyframes(t, i) {
        if (i <= t[0].time) return t[0].offset;
        if (i >= t[t.length - 1].time) return t[t.length - 1].offset;
        for (var _s2 = 0; _s2 < t.length - 1; _s2++) {
          var e = t[_s2],
            n = t[_s2 + 1];
          if (i >= e.time && i <= n.time) {
            var _t3 = (i - e.time) / (n.time - e.time),
              _s3 = this.easeInOutCubic(_t3);
            return e.offset + (n.offset - e.offset) * _s3;
          }
        }
        return t[0].offset;
      },
      easeInOutCubic: function easeInOutCubic(t) {
        return t < .5 ? 2 * t * t : (4 - 2 * t) * t - 1;
      },
      drawLoadingText: function drawLoadingText(t) {
        var _this$config = this.config,
          i = _this$config.textAnimation,
          s = _this$config.colors,
          e = t % i.duration / i.duration;
        this.ctx.font = "".concat(i.fontWeight, " ").concat(i.fontSize, "px sans-serif"), this.ctx.textAlign = "center", this.ctx.textBaseline = "middle";
        var n = this.centerX,
          a = this.centerY + i.yOffset;
        this.ctx.fillStyle = s.textColor, this.ctx.fillText(this.loadingText, n, a);
        var o = this.ctx.measureText(this.loadingText).width;
        var r, h;
        if (this.ctx.save(), e <= .5) {
          r = n - o / 2, h = o * (2 * e);
        } else {
          var _t4 = 2 * (e - .5);
          r = n - o / 2 + o * _t4, h = o * (1 - _t4);
        }
        this.ctx.beginPath(), this.ctx.rect(r, a - i.fontSize / 2, h, i.fontSize), this.ctx.clip(), this.ctx.fillStyle = s.frontColor, this.ctx.fillText(this.loadingText, n, a), this.ctx.restore();
      }
    }
  };
var s = t._export_sfc(i, [
  ["render", function(t, i, s, e, n, a) {
    return {
      a: n.canvasSize + "px",
      b: n.canvasSize + "px"
    };
  }],
  ["__scopeId", "data-v-05229dde"]
]);
wx.createComponent(s);