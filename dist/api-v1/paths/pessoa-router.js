"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _express = _interopRequireDefault(require("express"));
var _pessoaModel = _interopRequireDefault(require("../models/pessoa-model"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
var pessoaRouter = _express["default"].Router();

//pessoaRouter.use('/', (req, res, next)=> res.send('ENDPOINT PESSOA'));
pessoaRouter.get('/', listaPessoas);
pessoaRouter.post('/', inserePessoas);
function listaPessoas(req, res, next) {
  _pessoaModel["default"].lista({}, function (err, lista) {
    if (!err) {
      res.json(lista);
    } else {
      res.status(400).send(err.message);
    }
  });
}
function inserePessoas(req, res, next) {
  _pessoaModel["default"].insere(req.body, function (err, objNovo) {
    if (!err) {
      res.json(objNovo);
    } else {
      res.status(400).send(err.message);
    }
  });
}
var _default = exports["default"] = pessoaRouter;