// Decides which URLs leave the app window and open in the user's default browser.
const isExternal = (url) => /^https?:|^mailto:/i.test(String(url || ''));
module.exports = { isExternal };
