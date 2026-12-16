// Serves the fake "exposed" files for the Protego scanner test target. No real data.
const FILES = {
  '/.env': ['text/plain', '# Fake file for the Protego scanner test target. These are placeholders, not secrets.\nPROTEGO_SCANNER_TEST=placeholder-not-a-secret\nAPP_MODE=scanner-fixture\n'],
  '/backup.sql': ['text/plain', "-- Fake file for the Protego scanner test target. No real data.\nCREATE TABLE scanner_fixture (id INT PRIMARY KEY, note VARCHAR(64));\nINSERT INTO scanner_fixture VALUES (1, 'placeholder');\n"],
  '/app.js.map': ['application/json', '{"version":3,"file":"app.js","sources":["src/app.ts"],"names":[],"mappings":"AAAA;AACA"}'],
}
module.exports = (req, res) => {
  const file = FILES[req.query.f]
  if (!file) { res.statusCode = 404; return res.end('not found') }
  res.setHeader('Content-Type', file[0]); res.setHeader('X-Robots-Tag', 'noindex, nofollow'); res.end(file[1])
}
