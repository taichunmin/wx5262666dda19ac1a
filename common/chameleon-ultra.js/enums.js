var _ = require("../vendor.js");
var E = function(_) {
    return _[_.FULL = 0] = "FULL", _[_.SHORT = 1] = "SHORT", _[_.NONE = 2] = "NONE", _;
  }(E || {}),
  T = function(_) {
    return _[_.DISABLE = 0] = "DISABLE", _[_.CYCLE_SLOT_INC = 1] = "CYCLE_SLOT_INC", _[_.CYCLE_SLOT_DEC = 2] = "CYCLE_SLOT_DEC", _[_.CLONE_IC_UID = 3] = "CLONE_IC_UID", _[_.BATTERY = 4] = "BATTERY", _;
  }(T || {}),
  A = function(_) {
    return _[_.BUTTON_A = 65] = "BUTTON_A", _[_.BUTTON_B = 66] = "BUTTON_B", _;
  }(A || {}),
  N = function(_) {
    return _[_.GET_APP_VERSION = 1e3] = "GET_APP_VERSION", _[_.CHANGE_DEVICE_MODE = 1001] = "CHANGE_DEVICE_MODE", _[_.GET_DEVICE_MODE = 1002] = "GET_DEVICE_MODE", _[_.SET_ACTIVE_SLOT = 1003] = "SET_ACTIVE_SLOT", _[_.SET_SLOT_TAG_TYPE = 1004] = "SET_SLOT_TAG_TYPE", _[_.SET_SLOT_DATA_DEFAULT = 1005] = "SET_SLOT_DATA_DEFAULT", _[_.SET_SLOT_ENABLE = 1006] = "SET_SLOT_ENABLE", _[_.SET_SLOT_TAG_NICK = 1007] = "SET_SLOT_TAG_NICK", _[_.GET_SLOT_TAG_NICK = 1008] = "GET_SLOT_TAG_NICK", _[_.SLOT_DATA_CONFIG_SAVE = 1009] = "SLOT_DATA_CONFIG_SAVE", _[_.ENTER_BOOTLOADER = 1010] = "ENTER_BOOTLOADER", _[_.GET_DEVICE_CHIP_ID = 1011] = "GET_DEVICE_CHIP_ID", _[_.GET_DEVICE_ADDRESS = 1012] = "GET_DEVICE_ADDRESS", _[_.SAVE_SETTINGS = 1013] = "SAVE_SETTINGS", _[_.RESET_SETTINGS = 1014] = "RESET_SETTINGS", _[_.SET_ANIMATION_MODE = 1015] = "SET_ANIMATION_MODE", _[_.GET_ANIMATION_MODE = 1016] = "GET_ANIMATION_MODE", _[_.GET_GIT_VERSION = 1017] = "GET_GIT_VERSION", _[_.GET_ACTIVE_SLOT = 1018] = "GET_ACTIVE_SLOT", _[_.GET_SLOT_INFO = 1019] = "GET_SLOT_INFO", _[_.WIPE_FDS = 1020] = "WIPE_FDS", _[_.DELETE_SLOT_TAG_NICK = 1021] = "DELETE_SLOT_TAG_NICK", _[_.GET_ENABLED_SLOTS = 1023] = "GET_ENABLED_SLOTS", _[_.DELETE_SLOT_SENSE_TYPE = 1024] = "DELETE_SLOT_SENSE_TYPE", _[_.GET_BATTERY_INFO = 1025] = "GET_BATTERY_INFO", _[_.GET_BUTTON_PRESS_CONFIG = 1026] = "GET_BUTTON_PRESS_CONFIG", _[_.SET_BUTTON_PRESS_CONFIG = 1027] = "SET_BUTTON_PRESS_CONFIG", _[_.GET_LONG_BUTTON_PRESS_CONFIG = 1028] = "GET_LONG_BUTTON_PRESS_CONFIG", _[_.SET_LONG_BUTTON_PRESS_CONFIG = 1029] = "SET_LONG_BUTTON_PRESS_CONFIG", _[_.SET_BLE_PAIRING_KEY = 1030] = "SET_BLE_PAIRING_KEY", _[_.GET_BLE_PAIRING_KEY = 1031] = "GET_BLE_PAIRING_KEY", _[_.DELETE_ALL_BLE_BONDS = 1032] = "DELETE_ALL_BLE_BONDS", _[_.GET_DEVICE_MODEL = 1033] = "GET_DEVICE_MODEL", _[_.GET_DEVICE_SETTINGS = 1034] = "GET_DEVICE_SETTINGS", _[_.GET_DEVICE_CAPABILITIES = 1035] = "GET_DEVICE_CAPABILITIES", _[_.GET_BLE_PAIRING_ENABLE = 1036] = "GET_BLE_PAIRING_ENABLE", _[_.SET_BLE_PAIRING_ENABLE = 1037] = "SET_BLE_PAIRING_ENABLE", _[_.GET_ALL_SLOT_NICKS = 1038] = "GET_ALL_SLOT_NICKS", _[_.HF14A_SCAN = 2e3] = "HF14A_SCAN", _[_.MF1_DETECT_SUPPORT = 2001] = "MF1_DETECT_SUPPORT", _[_.MF1_DETECT_NT_LEVEL = 2002] = "MF1_DETECT_NT_LEVEL", _[_.MF1_STATIC_NESTED_ACQUIRE = 2003] = "MF1_STATIC_NESTED_ACQUIRE", _[_.MF1_DARKSIDE_ACQUIRE = 2004] = "MF1_DARKSIDE_ACQUIRE", _[_.MF1_DETECT_NT_DIST = 2005] = "MF1_DETECT_NT_DIST", _[_.MF1_NESTED_ACQUIRE = 2006] = "MF1_NESTED_ACQUIRE", _[_.MF1_AUTH_ONE_KEY_BLOCK = 2007] = "MF1_AUTH_ONE_KEY_BLOCK", _[_.MF1_READ_ONE_BLOCK = 2008] = "MF1_READ_ONE_BLOCK", _[_.MF1_WRITE_ONE_BLOCK = 2009] = "MF1_WRITE_ONE_BLOCK", _[_.HF14A_RAW = 2010] = "HF14A_RAW", _[_.MF1_MANIPULATE_VALUE_BLOCK = 2011] = "MF1_MANIPULATE_VALUE_BLOCK", _[_.MF1_CHECK_KEYS_OF_SECTORS = 2012] = "MF1_CHECK_KEYS_OF_SECTORS", _[_.MF1_HARDNESTED_ACQUIRE = 2013] = "MF1_HARDNESTED_ACQUIRE", _[_.MF1_ENC_NESTED_ACQUIRE = 2014] = "MF1_ENC_NESTED_ACQUIRE", _[_.MF1_CHECK_KEYS_ON_BLOCK = 2015] = "MF1_CHECK_KEYS_ON_BLOCK", _[_.EM410X_SCAN = 3e3] = "EM410X_SCAN", _[_.EM410X_WRITE_TO_T55XX = 3001] = "EM410X_WRITE_TO_T55XX", _[_.HIDPROX_SCAN = 3002] = "HIDPROX_SCAN", _[_.HIDPROX_WRITE_TO_T55XX = 3003] = "HIDPROX_WRITE_TO_T55XX", _[_.MF1_WRITE_EMU_BLOCK_DATA = 4e3] = "MF1_WRITE_EMU_BLOCK_DATA", _[_.HF14A_SET_ANTI_COLL_DATA = 4001] = "HF14A_SET_ANTI_COLL_DATA", _[_.MF1_SET_ANTI_COLLISION_INFO = 4002] = "MF1_SET_ANTI_COLLISION_INFO", _[_.MF1_SET_ATS_RESOURCE = 4003] = "MF1_SET_ATS_RESOURCE", _[_.MF1_SET_DETECTION_ENABLE = 4004] = "MF1_SET_DETECTION_ENABLE", _[_.MF1_GET_DETECTION_COUNT = 4005] = "MF1_GET_DETECTION_COUNT", _[_.MF1_GET_DETECTION_LOG = 4006] = "MF1_GET_DETECTION_LOG", _[_.MF1_GET_DETECTION_ENABLE = 4007] = "MF1_GET_DETECTION_ENABLE", _[_.MF1_READ_EMU_BLOCK_DATA = 4008] = "MF1_READ_EMU_BLOCK_DATA", _[_.MF1_GET_EMULATOR_CONFIG = 4009] = "MF1_GET_EMULATOR_CONFIG", _[_.MF1_GET_GEN1A_MODE = 4010] = "MF1_GET_GEN1A_MODE", _[_.MF1_SET_GEN1A_MODE = 4011] = "MF1_SET_GEN1A_MODE", _[_.MF1_GET_GEN2_MODE = 4012] = "MF1_GET_GEN2_MODE", _[_.MF1_SET_GEN2_MODE = 4013] = "MF1_SET_GEN2_MODE", _[_.HF14A_GET_BLOCK_ANTI_COLL_MODE = 4014] = "HF14A_GET_BLOCK_ANTI_COLL_MODE", _[_.HF14A_SET_BLOCK_ANTI_COLL_MODE = 4015] = "HF14A_SET_BLOCK_ANTI_COLL_MODE", _[_.MF1_GET_WRITE_MODE = 4016] = "MF1_GET_WRITE_MODE", _[_.MF1_SET_WRITE_MODE = 4017] = "MF1_SET_WRITE_MODE", _[_.HF14A_GET_ANTI_COLL_DATA = 4018] = "HF14A_GET_ANTI_COLL_DATA", _[_.MF0_NTAG_GET_UID_MAGIC_MODE = 4019] = "MF0_NTAG_GET_UID_MAGIC_MODE", _[_.MF0_NTAG_SET_UID_MAGIC_MODE = 4020] = "MF0_NTAG_SET_UID_MAGIC_MODE", _[_.MF0_NTAG_READ_EMU_PAGE_DATA = 4021] = "MF0_NTAG_READ_EMU_PAGE_DATA", _[_.MF0_NTAG_WRITE_EMU_PAGE_DATA = 4022] = "MF0_NTAG_WRITE_EMU_PAGE_DATA", _[_.MF0_NTAG_GET_VERSION_DATA = 4023] = "MF0_NTAG_GET_VERSION_DATA", _[_.MF0_NTAG_SET_VERSION_DATA = 4024] = "MF0_NTAG_SET_VERSION_DATA", _[_.MF0_NTAG_GET_SIGNATURE_DATA = 4025] = "MF0_NTAG_GET_SIGNATURE_DATA", _[_.MF0_NTAG_SET_SIGNATURE_DATA = 4026] = "MF0_NTAG_SET_SIGNATURE_DATA", _[_.MF0_NTAG_GET_COUNTER_DATA = 4027] = "MF0_NTAG_GET_COUNTER_DATA", _[_.MF0_NTAG_SET_COUNTER_DATA = 4028] = "MF0_NTAG_SET_COUNTER_DATA", _[_.MF0_NTAG_RESET_AUTH_CNT = 4029] = "MF0_NTAG_RESET_AUTH_CNT", _[_.MF0_NTAG_GET_PAGE_COUNT = 4030] = "MF0_NTAG_GET_PAGE_COUNT", _[_.MF0_NTAG_GET_WRITE_MODE = 4031] = "MF0_NTAG_GET_WRITE_MODE", _[_.MF0_NTAG_SET_WRITE_MODE = 4032] = "MF0_NTAG_SET_WRITE_MODE", _[_.EM410X_SET_EMU_ID = 5e3] = "EM410X_SET_EMU_ID", _[_.EM410X_GET_EMU_ID = 5001] = "EM410X_GET_EMU_ID", _[_.HIDPROX_SET_EMU_ID = 5002] = "HIDPROX_SET_EMU_ID", _[_.HIDPROX_GET_EMU_ID = 5003] = "HIDPROX_GET_EMU_ID", _;
  }(N || {}),
  I = function(_) {
    return _[_.OK = 0] = "OK", _[_.CANT_FIX_NT = 1] = "CANT_FIX_NT", _[_.LUCKY_AUTH_OK = 2] = "LUCKY_AUTH_OK", _[_.NO_NAK_SENT = 3] = "NO_NAK_SENT", _[_.TAG_CHANGED = 4] = "TAG_CHANGED", _;
  }(I || {}),
  e = function(_) {
    return _[_.TAG = 0] = "TAG", _[_.READER = 1] = "READER", _;
  }(e || {}),
  O = function(_) {
    return _[_.ULTRA = 0] = "ULTRA", _[_.LITE = 1] = "LITE", _;
  }(O || {}),
  D = function(_) {
    return _[_.BOOTLOADER = 0] = "BOOTLOADER", _[_.APPLICATION = 1] = "APPLICATION", _[_.SOFTDEVICE = 2] = "SOFTDEVICE", _;
  }(D || {}),
  S = function(_) {
    return _[_.INVALID = 0] = "INVALID", _[_.COMMAND = 1] = "COMMAND", _[_.DATA = 2] = "DATA", _;
  }(S || {}),
  t = function(_) {
    return _[_.PROTOCOL_VERSION = 0] = "PROTOCOL_VERSION", _[_.OBJECT_CREATE = 1] = "OBJECT_CREATE", _[_.RECEIPT_NOTIF_SET = 2] = "RECEIPT_NOTIF_SET", _[_.CRC_GET = 3] = "CRC_GET", _[_.OBJECT_EXECUTE = 4] = "OBJECT_EXECUTE", _[_.OBJECT_SELECT = 6] = "OBJECT_SELECT", _[_.MTU_GET = 7] = "MTU_GET", _[_.OBJECT_WRITE = 8] = "OBJECT_WRITE", _[_.PING = 9] = "PING", _[_.HARDWARE_VERSION = 10] = "HARDWARE_VERSION", _[_.FIRMWARE_VERSION = 11] = "FIRMWARE_VERSION", _[_.ABORT = 12] = "ABORT", _[_.RESPONSE = 96] = "RESPONSE", _[_.INVALID = 255] = "INVALID", _;
  }(t || {}),
  R = function(_) {
    return _[_.INVALID = 0] = "INVALID", _[_.SUCCESS = 1] = "SUCCESS", _[_.OP_CODE_NOT_SUPPORTED = 2] = "OP_CODE_NOT_SUPPORTED", _[_.INVALID_PARAMETER = 3] = "INVALID_PARAMETER", _[_.INSUFFICIENT_RESOURCES = 4] = "INSUFFICIENT_RESOURCES", _[_.INVALID_OBJECT = 5] = "INVALID_OBJECT", _[_.UNSUPPORTED_TYPE = 7] = "UNSUPPORTED_TYPE", _[_.OPERATION_NOT_PERMITTED = 8] = "OPERATION_NOT_PERMITTED", _[_.OPERATION_FAILED = 10] = "OPERATION_FAILED", _[_.EXT_ERROR = 11] = "EXT_ERROR", _[_.NO_ERROR = 2816] = "NO_ERROR", _[_.INVALID_ERROR_CODE = 2817] = "INVALID_ERROR_CODE", _[_.WRONG_COMMAND_FORMAT = 2818] = "WRONG_COMMAND_FORMAT", _[_.UNKNOWN_COMMAND = 2819] = "UNKNOWN_COMMAND", _[_.INIT_COMMAND_INVALID = 2820] = "INIT_COMMAND_INVALID", _[_.FW_VERSION_FAILURE = 2821] = "FW_VERSION_FAILURE", _[_.HW_VERSION_FAILURE = 2822] = "HW_VERSION_FAILURE", _[_.SD_VERSION_FAILURE = 2823] = "SD_VERSION_FAILURE", _[_.SIGNATURE_MISSING = 2824] = "SIGNATURE_MISSING", _[_.WRONG_HASH_TYPE = 2825] = "WRONG_HASH_TYPE", _[_.HASH_FAILED = 2826] = "HASH_FAILED", _[_.WRONG_SIGNATURE_TYPE = 2827] = "WRONG_SIGNATURE_TYPE", _[_.VERIFICATION_FAILED = 2828] = "VERIFICATION_FAILED", _[_.INSUFFICIENT_SPACE = 2829] = "INSUFFICIENT_SPACE", _;
  }(R || {}),
  C = function(_) {
    return _[_.NONE = 0] = "NONE", _[_.LF = 1] = "LF", _[_.HF = 2] = "HF", _;
  }(C || {}),
  M = function(_) {
    return _[_.H10301 = 1] = "H10301", _[_.IND26 = 2] = "IND26", _[_.IND27 = 3] = "IND27", _[_.INDASC27 = 4] = "INDASC27", _[_.TECOM27 = 5] = "TECOM27", _[_.W2804 = 6] = "W2804", _[_.IND29 = 7] = "IND29", _[_.ATSW30 = 8] = "ATSW30", _[_.ADT31 = 9] = "ADT31", _[_.HCP32 = 10] = "HCP32", _[_.HPP32 = 11] = "HPP32", _[_.KASTLE = 12] = "KASTLE", _[_.KANTECH = 13] = "KANTECH", _[_.WIE32 = 14] = "WIE32", _[_.D10202 = 15] = "D10202", _[_.H10306 = 16] = "H10306", _[_.N10002 = 17] = "N10002", _[_.OPTUS34 = 18] = "OPTUS34", _[_.SMP34 = 19] = "SMP34", _[_.BQT34 = 20] = "BQT34", _[_.C1K35S = 21] = "C1K35S", _[_.C15001 = 22] = "C15001", _[_.S12906 = 23] = "S12906", _[_.SIE36 = 24] = "SIE36", _[_.H10320 = 25] = "H10320", _[_.H10302 = 26] = "H10302", _[_.H10304 = 27] = "H10304", _[_.P10004 = 28] = "P10004", _[_.HGEN37 = 29] = "HGEN37", _[_.MDI37 = 30] = "MDI37", _;
  }(M || {}),
  F = function(_) {
    return _[_.NORMAL = 0] = "NORMAL", _[_.DENIED = 1] = "DENIED", _[_.DECEIVE = 2] = "DECEIVE", _[_.SHADOW = 3] = "SHADOW", _[_.SHADOW_REQ = 4] = "SHADOW_REQ", _;
  }(F || {}),
  L = function(_) {
    return _[_.KEY_A = 96] = "KEY_A", _[_.KEY_B = 97] = "KEY_B", _;
  }(L || {}),
  G = function(_) {
    return _[_.STATIC = 0] = "STATIC", _[_.WEAK = 1] = "WEAK", _[_.HARD = 2] = "HARD", _;
  }(G || {}),
  o = function(_) {
    return _[_.DECREMENT = 192] = "DECREMENT", _[_.INCREMENT = 193] = "INCREMENT", _[_.RESTORE = 194] = "RESTORE", _;
  }(o || {}),
  r = function(_) {
    return _[_.CHECK_TEARING_EVENT = 62] = "CHECK_TEARING_EVENT", _[_.COMP_WRITE = 160] = "COMP_WRITE", _[_.FAST_READ = 58] = "FAST_READ", _[_.GET_VERSION = 96] = "GET_VERSION", _[_.INCR_CNT = 165] = "INCR_CNT", _[_.TDES_AUTH = 26] = "TDES_AUTH", _[_.PWD_AUTH = 27] = "PWD_AUTH", _[_.READ = 48] = "READ", _[_.READ_CNT = 57] = "READ_CNT", _[_.READ_SIG = 60] = "READ_SIG", _[_.VCSL = 75] = "VCSL", _[_.WRITE = 162] = "WRITE", _;
  }(r || {}),
  i = function(_) {
    return _[_.NORMAL = 0] = "NORMAL", _[_.DENIED = 1] = "DENIED", _[_.DECEIVE = 2] = "DECEIVE", _[_.SHADOW = 3] = "SHADOW", _[_.SHADOW_REQ = 4] = "SHADOW_REQ", _;
  }(i || {}),
  a = function(_) {
    return _[_.UNKNOWN = 0] = "UNKNOWN", _[_.UL = 1] = "UL", _[_.UL_C = 2] = "UL_C", _[_.UL_EV1_48 = 3] = "UL_EV1_48", _[_.UL_EV1_128 = 4] = "UL_EV1_128", _[_.NTAG = 5] = "NTAG", _[_.NTAG_203 = 6] = "NTAG_203", _[_.NTAG_210 = 7] = "NTAG_210", _[_.NTAG_212 = 8] = "NTAG_212", _[_.NTAG_213 = 9] = "NTAG_213", _[_.NTAG_215 = 10] = "NTAG_215", _[_.NTAG_216 = 11] = "NTAG_216", _[_.MY_D = 12] = "MY_D", _[_.MY_D_NFC = 13] = "MY_D_NFC", _[_.MY_D_MOVE = 14] = "MY_D_MOVE", _[_.MY_D_MOVE_LEAN = 15] = "MY_D_MOVE_LEAN", _[_.NTAG_I2C_1K = 16] = "NTAG_I2C_1K", _[_.NTAG_I2C_2K = 17] = "NTAG_I2C_2K", _[_.NTAG_I2C_1K_PLUS = 18] = "NTAG_I2C_1K_PLUS", _[_.NTAG_I2C_2K_PLUS = 19] = "NTAG_I2C_2K_PLUS", _[_.FUDAN_UL = 20] = "FUDAN_UL", _[_.NTAG_213_F = 21] = "NTAG_213_F", _[_.NTAG_216_F = 22] = "NTAG_216_F", _[_.UL_EV1 = 23] = "UL_EV1", _[_.UL_NANO_40 = 24] = "UL_NANO_40", _[_.NTAG_213_TT = 25] = "NTAG_213_TT", _[_.NTAG_213_C = 26] = "NTAG_213_C", _[_.NTAG_210u = 27] = "NTAG_210u", _[_.UL_AES = 28] = "UL_AES", _;
  }(a || {}),
  s = function(_) {
    return _[_.UNDEFINED = 0] = "UNDEFINED", _[_.EM410X = 100] = "EM410X", _[_.EM410X_16 = 101] = "EM410X_16", _[_.EM410X_32 = 102] = "EM410X_32", _[_.EM410X_64 = 103] = "EM410X_64", _[_.HIDProx = 200] = "HIDProx", _[_.LF_END = 999] = "LF_END", _[_.MIFARE_Mini = 1e3] = "MIFARE_Mini", _[_.MIFARE_1024 = 1001] = "MIFARE_1024", _[_.MIFARE_2048 = 1002] = "MIFARE_2048", _[_.MIFARE_4096 = 1003] = "MIFARE_4096", _[_.NTAG_213 = 1100] = "NTAG_213", _[_.NTAG_215 = 1101] = "NTAG_215", _[_.NTAG_216 = 1102] = "NTAG_216", _[_.MF0_ICU1 = 1103] = "MF0_ICU1", _[_.MF0_ICU2 = 1104] = "MF0_ICU2", _[_.MF0_UL11 = 1105] = "MF0_UL11", _[_.MF0_UL21 = 1106] = "MF0_UL21", _[_.NTAG_210 = 1107] = "NTAG_210", _[_.NTAG_212 = 1108] = "NTAG_212", _;
  }(s || {}),
  n = function(_) {
    return _[_.SLOT_1 = 0] = "SLOT_1", _[_.SLOT_2 = 1] = "SLOT_2", _[_.SLOT_3 = 2] = "SLOT_3", _[_.SLOT_4 = 3] = "SLOT_4", _[_.SLOT_5 = 4] = "SLOT_5", _[_.SLOT_6 = 5] = "SLOT_6", _[_.SLOT_7 = 6] = "SLOT_7", _[_.SLOT_8 = 7] = "SLOT_8", _;
  }(n || {}),
  U = function(_) {
    return _[_.HF_TAG_OK = 0] = "HF_TAG_OK", _[_.HF_TAG_NOT_FOUND = 1] = "HF_TAG_NOT_FOUND", _[_.HF_ERR_STAT = 2] = "HF_ERR_STAT", _[_.HF_ERR_CRC = 3] = "HF_ERR_CRC", _[_.HF_COLLISION = 4] = "HF_COLLISION", _[_.HF_ERR_BCC = 5] = "HF_ERR_BCC", _[_.MF_ERR_AUTH = 6] = "MF_ERR_AUTH", _[_.HF_ERR_PARITY = 7] = "HF_ERR_PARITY", _[_.HF_ERR_ATS = 8] = "HF_ERR_ATS", _[_.LF_TAG_OK = 64] = "LF_TAG_OK", _[_.EM410X_TAG_NOT_FOUND = 65] = "EM410X_TAG_NOT_FOUND", _[_.LF_TAG_NO_FOUND = 66] = "LF_TAG_NO_FOUND", _[_.HIDPROX_TAG_NO_FOUND = 67] = "HIDPROX_TAG_NO_FOUND", _[_.PAR_ERR = 96] = "PAR_ERR", _[_.DEVICE_MODE_ERROR = 102] = "DEVICE_MODE_ERROR", _[_.INVALID_CMD = 103] = "INVALID_CMD", _[_.DEVICE_SUCCESS = 104] = "DEVICE_SUCCESS", _[_.NOT_IMPLEMENTED = 105] = "NOT_IMPLEMENTED", _[_.FLASH_WRITE_FAIL = 112] = "FLASH_WRITE_FAIL", _[_.FLASH_READ_FAIL = 113] = "FLASH_READ_FAIL", _[_.INVALID_SLOT_TYPE = 114] = "INVALID_SLOT_TYPE", _;
  }(U || {});

function H(E) {
  var T = new Set(_.values(_.pickBy(E, function(T, A) {
    return !_.isNumber(E[T]);
  })));
  return function(_) {
    return T.has(_);
  };
}

function P(_) {
  var E = new Set(_);
  return function(_) {
    return E.has(_);
  };
}
var d = H(E),
  p = H(T),
  c = H(A);
H(N), H(I);
var u = H(e);
H(O);
var V = H(D);
H(C);
var K = H(F),
  B = H(L);
H(G);
var h = H(o),
  l = H(i),
  W = H(n),
  f = H(s);
H(U);
var m = P([1, 2, 3, 4, 5, 6, 7, 8, 65, 66, 67, 96, 102, 103, 105, 112, 113, 114]),
  b = P([1103, 1104, 1105, 1106, 1107, 1108, 1100, 1101, 1102]),
  x = P([1, 2]),
  Y = P([2, 1]),
  X = new Map([
    [100, 5],
    [101, 5],
    [102, 5],
    [103, 5]
  ]),
  g = new Map([
    [1, [255, 65535, 0, 0]],
    [2, [4095, 4095, 0, 0]],
    [3, [8191, 16383, 0, 0]],
    [4, [8191, 16383, 0, 0]],
    [5, [2047, 65535, 0, 0]],
    [6, [255, 32767, 0, 0]],
    [7, [8191, 65535, 0, 0]],
    [8, [4095, 65535, 0, 0]],
    [9, [15, 8388607, 0, 0]],
    [10, [0, 16383, 0, 0]],
    [11, [4095, 524287, 0, 0]],
    [12, [255, 65535, 31, 0]],
    [13, [255, 65535, 0, 0]],
    [14, [4095, 65535, 0, 0]],
    [15, [127, 16777215, 0, 0]],
    [16, [65535, 65535, 0, 0]],
    [17, [65535, 65535, 0, 0]],
    [18, [1023, 65535, 0, 0]],
    [19, [1023, 65535, 7, 0]],
    [20, [255, 16777215, 0, 0]],
    [21, [4095, 1048575, 0, 0]],
    [22, [255, 65535, 0, 1023]],
    [23, [255, 16777215, 3, 0]],
    [24, [262143, 65535, 0, 0]],
    [25, [0, 99999999, 0, 0]],
    [26, [0, 34359738367, 0, 0]],
    [27, [65535, 524287, 0, 0]],
    [28, [8191, 262143, 0, 0]],
    [29, [0, 4294967295, 0, 0]],
    [30, [15, 536870911, 0, 0]]
  ]),
  v = new Map([
    [1, "HID H10301 26-bit"],
    [2, "Indala 26-bit"],
    [3, "Indala 27-bit"],
    [4, "Indala ASC 27-bit"],
    [5, "Tecom 27-bit"],
    [6, "2804 Wiegand 28-bit"],
    [7, "Indala 29-bit"],
    [8, "ATS Wiegand 30-bit"],
    [9, "HID ADT 31-bit"],
    [10, "HID Check Point 32-bit"],
    [11, "HID Hewlett-Packard 32-bit"],
    [12, "Kastle 32-bit"],
    [13, "Indala/Kantech KFS 32-bit"],
    [14, "Wiegand 32-bit"],
    [15, "HID D10202 33-bit"],
    [16, "HID H10306 34-bit"],
    [17, "Honeywell/Northern N10002 34-bit"],
    [18, "Indala Optus 34-bit"],
    [19, "Cardkey Smartpass 34-bit"],
    [20, "BQT 34-bit"],
    [21, "HID Corporate 1000 35-bit Std"],
    [22, "HID KeyScan 36-bit"],
    [23, "HID Simplex 36-bit"],
    [24, "HID 36-bit Siemens"],
    [25, "HID H10320 37-bit BCD"],
    [26, "HID H10302 37-bit huge ID"],
    [27, "HID H10304 37-bit"],
    [28, "HID P10004 37-bit PCSC"],
    [29, "HID Generic 37-bit"],
    [30, "PointGuard MDI 37-bit"]
  ]),
  y = new Map([
    ["0004030101000B", 3],
    ["0004030101000E", 4],
    ["0004030102000B", 24],
    ["0004030104000F03", 28],
    ["0004030201000B", 3],
    ["0004030201000E", 4],
    ["0004040101000B", 7],
    ["0004040101000E", 8],
    ["0004040102000B", 27],
    ["0004040201000F", 9],
    ["00040402010011", 10],
    ["00040402010013", 11],
    ["0004040201010F", 26],
    ["0004040202000B", 27],
    ["0004040203000F", 25],
    ["0004040401000F", 21],
    ["00040404010013", 22],
    ["00040405020113", 16],
    ["00040405020115", 17],
    ["00040405020213", 18],
    ["00040405020215", 19],
    ["0034210101000E", 4],
    ["0053040201000F", 9]
  ]),
  w = new Map([
    [0, "MIFARE Ultralight Classic/C/EV1/Nano | NTAG 2xx"],
    [8, "MIFARE Classic 1K | Plus SE 1K | Plug S 2K | Plus X 2K"],
    [9, "MIFARE Mini 0.3k"],
    [16, "MIFARE Plus 2K"],
    [17, "MIFARE Plus 4K"],
    [24, "MIFARE Classic 4K | Plus S 4K | Plus X 4K"],
    [25, "MIFARE Classic 2K"],
    [32, "MIFARE Plus EV1/EV2 | DESFire EV1/EV2/EV3 | DESFire Light | NTAG 4xx | MIFARE Plus S 2/4K | MIFARE Plus X 2/4K | MIFARE Plus SE 1K"],
    [40, "SmartMX with MIFARE Classic 1K"],
    [56, "SmartMX with MIFARE Classic 4K"]
  ]),
  k = new Map([
    [0, "HF tag operation succeeded"],
    [1, "HF tag not found"],
    [2, "HF tag status error"],
    [3, "HF tag data crc error"],
    [4, "HF tag collision"],
    [5, "HF tag uid bcc error"],
    [6, "HF tag auth failed"],
    [7, "HF tag data parity error"],
    [8, "HF tag was supposed to send ATS but didn't"],
    [64, "LF tag operation succeeded"],
    [65, "EM410x tag not found"],
    [66, "LF tag not found"],
    [67, "HIDProx tag not found"],
    [96, "invalid param"],
    [102, "wrong device mode"],
    [103, "invalid cmd"],
    [104, "Device operation succeeded"],
    [105, "Not implemented"],
    [112, "Flash write failed"],
    [113, "Flash read failed"],
    [114, "Invalid slot tagType"]
  ]),
  Q = new Map([
    [0, "Invalid opcode"],
    [1, "Operation successful"],
    [2, "Opcode not supported"],
    [3, "Missing or invalid parameter value"],
    [4, "Not enough memory for the data object"],
    [5, "Data object does not match the firmware and hardware requirements, the signature is wrong, or parsing the command failed"],
    [7, "Not a valid object type for a Create request"],
    [8, "The state of the DFU process does not allow this operation"],
    [10, "Operation failed"],
    [11, "Extended error"],
    [2816, "No extended error code has been set. This error indicates an implementation problem"],
    [2817, "Invalid error code. This error code should never be used outside of development"],
    [2818, "The format of the command was incorrect. This error code is not used in the current implementation, because NRF_DFU_RES_CODE_OP_CODE_NOT_SUPPORTED and NRF_DFU_RES_CODE_INVALID_PARAMETER cover all possible format errors"],
    [2819, "The command was successfully parsed, but it is not supported or unknown"],
    [2820, "The init command is invalid. The init packet either has an invalid update type or it is missing required fields for the update type (for example, the init packet for a SoftDevice update is missing the SoftDevice size field)"],
    [2821, "The firmware version is too low. For an application or SoftDevice, the version must be greater than or equal to the current version. For a bootloader, it must be greater than the current version. to the current version. This requirement prevents downgrade attacks"],
    [2822, "The hardware version of the device does not match the required hardware version for the update"],
    [2823, 'The array of supported SoftDevices for the update does not contain the FWID of the current SoftDevice or the first FWID is "0" on a bootloader which requires the SoftDevice to be present'],
    [2824, "The init packet does not contain a signature. This error code is not used in the current implementation, because init packets without a signature are regarded as invalid"],
    [2825, "The hash type that is specified by the init packet is not supported by the DFU bootloader"],
    [2826, "The hash of the firmware image cannot be calculated"],
    [2827, "The type of the signature is unknown or not supported by the DFU bootloader"],
    [2828, "The hash of the received firmware image does not match the hash in the init packet"],
    [2829, "The available space on the device is insufficient to hold the firmware"]
  ]);
exports.AnimationMode = E, exports.BYTES_PER_MF1_KEY = 6, exports.ButtonAction = T, exports.ButtonType = A, exports.Cmd = N, exports.DarksideStatus = I, exports.DeviceMode = e, exports.DfuErrMsg = Q, exports.DfuObjType = S, exports.DfuOp = t, exports.DfuResCode = R, exports.FreqType = C, exports.HidProxFormat = M, exports.HidProxFormatLimit = g, exports.HidProxFormatName = v, exports.Mf1KeyType = L, exports.Mf1PrngType = G, exports.MfuCmd = r, exports.MfuVerToNxpMfuType = y, exports.NxpMfuType = a, exports.NxpTypeBySak = w, exports.TagType = s, exports.TagTypeLfIdLen = X, exports.UltraErrMsg = k, exports.UltraResCode = U, exports.isAnimationMode = d, exports.isButtonAction = p, exports.isButtonType = c, exports.isDeviceMode = u, exports.isDfuFwId = V, exports.isFailedUltraResCode = m, exports.isMf1EmuWriteMode = K, exports.isMf1KeyType = B, exports.isMf1VblockOperator = h, exports.isMfuEmuTagType = b, exports.isMfuEmuWriteMode = l, exports.isSlot = W, exports.isTagType = f, exports.isValidDfuObjType = x, exports.isValidFreqType = Y;