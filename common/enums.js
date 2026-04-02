var t = require("./utils.js");
require("./vendor.js"), require("./chameleon-ultra.js/ChameleonUltra.js");
var e = require("./chameleon-ultra.js/enums.js"),
  n = {
    animationMode: e.AnimationMode.FULL,
    pressA: e.ButtonAction.CYCLE_SLOT_INC,
    pressB: e.ButtonAction.CYCLE_SLOT_DEC,
    longPressA: e.ButtonAction.CLONE_IC_UID,
    longPressB: e.ButtonAction.BATTERY
  },
  o = {
    bleAddress: "",
    chipId: "",
    enabledSlots: t.getEnabledSlots(),
    battery: {
      level: 0,
      voltage: 0
    },
    freqNames: t.getFreqNames(),
    showSetting: !1,
    gitVersion: null,
    animationMode: e.AnimationMode.FULL,
    pressA: e.ButtonAction.CYCLE_SLOT_INC,
    pressB: e.ButtonAction.CYCLE_SLOT_DEC,
    longPressA: e.ButtonAction.CLONE_IC_UID,
    longPressB: e.ButtonAction.BATTERY
  };
exports.antiList = ["uid", "atqa", "sak", "ats"], exports.defaultDeviceInfo = o, exports.defaultDeviceSetting = n;