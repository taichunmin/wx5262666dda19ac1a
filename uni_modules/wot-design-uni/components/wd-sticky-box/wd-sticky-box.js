var _slicedToArray2 = require("../../../../@babel/runtime/helpers/slicedToArray");
var _createForOfIteratorHelper2 = require("../../../../@babel/runtime/helpers/createForOfIteratorHelper");
var e = require("../../../../common/vendor.js"),
  t = require("../common/util.js"),
  o = require("../common/props.js"),
  s = require("./types.js"),
  i = require("../composables/useChildren.js");
Math || n();
var n = function n() {
    return "../wd-resize/wd-resize.js";
  },
  r = e.defineComponent({
    name: "wd-sticky-box",
    options: {
      addGlobalClass: !0,
      styleIsolation: "shared"
    },
    props: o.baseProps,
    setup: function setup(o) {
      var n = o,
        r = e.ref("wd-sticky-box".concat(t.uuid())),
        c = e.ref(new Map()),
        a = e.reactive({
          height: 0,
          width: 0
        }),
        _e$getCurrentInstance = e.getCurrentInstance(),
        u = _e$getCurrentInstance.proxy,
        _i$useChildren = i.useChildren(s.STICKY_BOX_KEY),
        l = _i$useChildren.children,
        d = _i$useChildren.linkChildren;

      function h(e) {
        a.width = e.width, a.height = e.height;
        var t = c.value;
        c.value = new Map();
        var _iterator = _createForOfIteratorHelper2(t),
          _step;
        try {
          var _loop = function _loop() {
            var _step$value = _slicedToArray2(_step.value, 1),
              o = _step$value[0];
            p(l.find(function(e) {
              return e.$.uid === o;
            }));
          };
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            _loop();
          }
        } catch (err) {
          err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
        t.forEach(function(e) {
          e.disconnect();
        }), t.clear();
      }

      function p(o) {
        ! function(e) {
          var t = c.value.get(e.$.uid);
          t && (t.disconnect(), c.value.delete(e.$.uid));
        }(o);
        var s = function(t) {
            var o = e.index.createIntersectionObserver(u, {
              thresholds: [0, .5]
            });
            return c.value.set(t.$.uid, o), o;
          }(o),
          i = o.$.exposed;
        var n = i.stickyState.height + i.offsetTop;
        a.height <= i.stickyState.height && i.setPosition(!1, "absolute", 0), s.relativeToViewport({
          top: -n
        }).observe("#".concat(r.value), function(e) {
          f(i, e);
        }), t.getRect("#".concat(r.value), !1, u).then(function(e) {
          Number(e.bottom) <= n && f(i, {
            boundingClientRect: e
          });
        }).catch(function(e) {
          console.log(e);
        });
      }

      function f(e, _ref) {
        var t = _ref.boundingClientRect;
        var o = e.offsetTop;
        var s = e.stickyState.height + o;
        var i = t.bottom <= s;
        if (i) e.setPosition(!0, "absolute", t.height - e.stickyState.height);
        else if (t.top <= s && !i) {
          if ("normal" === e.stickyState.state) return;
          e.setPosition(!1, "fixed", o);
        }
      }
      return d({
          boxStyle: a,
          observerForChild: p
        }), e.onBeforeMount(function() {
          c.value = new Map();
        }),
        function(t, o) {
          return {
            a: e.o(h),
            b: e.n$1("wd-sticky-box ".concat(n.customClass)),
            c: e.s(t.customStyle),
            d: r.value
          };
        };
    }
  }),
  c = e._export_sfc(r, [
    ["__scopeId", "data-v-e2455409"]
  ]);
wx.createComponent(c);