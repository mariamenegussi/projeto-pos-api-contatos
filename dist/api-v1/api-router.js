"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _express = _interopRequireDefault(require("express"));
var _pessoaRouter = _interopRequireDefault(require("./paths/pessoa-router"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
var apiRouter = _express["default"].Router();
apiRouter.use('/pessoas', _pessoaRouter["default"]);
apiRouter.use('/', function (req, res, next) {
  return res.send('API V1');
});
var _default = exports["default"] = apiRouter;