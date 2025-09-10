const jwt = require('jsonwebtoken');
const cookie = require('cookie');

const SECRET = process.env.JWT_SECRET || 'dev_secret';

function signEvaluator(evaluator) {
  return jwt.sign({ evaluator }, SECRET, { expiresIn: '8h' });
}

function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET);
  } catch (e) {
    return null;
  }
}

function setAuthCookie(res, token) {
  res.setHeader('Set-Cookie', cookie.serialize('hackathon_token', token, { httpOnly: true, path: '/', maxAge: 8*3600 }));
}

function clearAuthCookie(res) {
  res.setHeader('Set-Cookie', cookie.serialize('hackathon_token', '', { httpOnly: true, path: '/', maxAge: 0 }));
}

module.exports = { signEvaluator, verifyToken, setAuthCookie, clearAuthCookie };
