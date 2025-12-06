"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _db = _interopRequireDefault(require("../utils/db"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function insere(obj, callback) {
  _db["default"].pessoaDB.insert(obj, callback);
}
function lista(params, callback) {
  var objFake = [{
    "id": 5,
    "nome": "maria",
    "email": "maria@gmail",
    "telefone": "21 -96499-3184",
    "tags": ["amigos", "trabalho"]
  }];
  var err = null;
  callback(err, objFake);
}
function altera() {}
function exclui() {}
var _default = exports["default"] = {
  insere: insere,
  lista: lista,
  altera: altera,
  exclui: exclui
};