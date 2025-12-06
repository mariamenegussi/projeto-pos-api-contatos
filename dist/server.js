"use strict";

var _http = _interopRequireDefault(require("http"));
var _express = _interopRequireDefault(require("express"));
var _bodyParser = _interopRequireDefault(require("body-parser"));
var _apiRouter = _interopRequireDefault(require("./api-v1/api-router"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
var app = (0, _express["default"])();

//associar o json ao objeto req.body
app.use(_bodyParser["default"].json());

// associa os parametros de URL e Body com formato urlEncoded
// ao objeto req.params
app.use(_bodyParser["default"].urlencoded({
  extended: false
}));
app.use('/api/v1', _apiRouter["default"]);
app.use('/', function (req, res) {
  return res.send('-- API Contatos --');
});
var porta = 5550;
_http["default"].createServer(app).listen(porta, function () {
  return console.log('Servidor pronto na porta ${porta}');
});