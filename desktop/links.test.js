const test = require('node:test');
const assert = require('node:assert');
const { isExternal } = require('./links');

test('web and mail links open outside the app', () => {
  assert.ok(isExternal('https://dorar.net/hadith/sharh/1'));
  assert.ok(isExternal('HTTP://science.nasa.gov'));
  assert.ok(isExternal('mailto:someone@example.com'));
});

test('in-app navigation stays inside the window', () => {
  assert.ok(!isExternal('file:///C:/app/index.html#ayat'));
  assert.ok(!isExternal('#kids'));
  assert.ok(!isExternal('javascript:alert(1)'));
  assert.ok(!isExternal(undefined));
});
