// Erzeugt src/icon-192.png und src/icon-512.png aus src/logo.svg: PW=<playwright-core> CHROME=<Browser> node tools/icons.js
const { chromium } = require(process.env.PW || 'playwright-core'), fs = require('fs'), path = require('path'), src = f => path.join(__dirname, '../src', f);
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME }), p = await b.newPage();
  for (const s of [192, 512]) { await p.setViewportSize({ width: s, height: s }); await p.setContent('<style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>' + fs.readFileSync(src('logo.svg'), 'utf8')); await p.screenshot({ path: src(`icon-${s}.png`) }); }
  await b.close();
})();
