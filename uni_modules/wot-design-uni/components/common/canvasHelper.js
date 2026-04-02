exports.canvas2dAdapter = function(e) {
  return Object.assign(e, {
    setFillStyle: function setFillStyle(t) {
      e.fillStyle = t;
    },
    setStrokeStyle: function setStrokeStyle(t) {
      e.strokeStyle = t;
    },
    setLineWidth: function setLineWidth(t) {
      e.lineWidth = t;
    },
    setLineCap: function setLineCap(t) {
      e.lineCap = t;
    },
    setFontSize: function setFontSize(t) {
      e.font = t;
    },
    setGlobalAlpha: function setGlobalAlpha(t) {
      e.globalAlpha = t;
    },
    setLineJoin: function setLineJoin(t) {
      e.lineJoin = t;
    },
    setTextAlign: function setTextAlign(t) {
      e.textAlign = t;
    },
    setMiterLimit: function setMiterLimit(t) {
      e.miterLimit = t;
    },
    setShadow: function setShadow(t, i, s, l) {
      e.shadowOffsetX = t, e.shadowOffsetY = i, e.shadowBlur = s, e.shadowColor = l;
    },
    setTextBaseline: function setTextBaseline(t) {
      e.textBaseline = t;
    },
    createCircularGradient: function createCircularGradient() {},
    draw: function draw() {},
    addColorStop: function addColorStop() {}
  });
};