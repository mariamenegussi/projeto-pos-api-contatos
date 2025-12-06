"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _nedb = _interopRequireDefault(require("nedb"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
var pessoaDB = new _nedb["default"]();
var _default = exports["default"] = {
  pessoaDB: pessoaDB
};