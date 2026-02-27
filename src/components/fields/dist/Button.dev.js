'use strict';

Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.StyledButton = void 0;

var _react = _interopRequireDefault(require('react'));

var _styledComponents = _interopRequireDefault(require('styled-components'));

var _antd = require('antd');

function _interopRequireDefault (obj) { return obj && obj.__esModule ? obj : { default: obj }; }

function _templateObject () {
  var data = _taggedTemplateLiteral(['\n  background: #F0BD60; \n  border: none; \n  border-radius: 5;\n\n  &:hover {\n    background-color: #FAD602;\n    border: none;\n  }\n']);

  _templateObject = function _templateObject () {
    return data;
  };

  return data;
}

function _taggedTemplateLiteral (strings, raw) { if (!raw) { raw = strings.slice(0); } return Object.freeze(Object.defineProperties(strings, { raw: { value: Object.freeze(raw) } })); }

var StyledButton = (0, _styledComponents.default)(_antd.Button)(_templateObject());
exports.StyledButton = StyledButton;
