// Mock for @nextcloud/l10n
//
// l10n 4 is ESM-only (package.json exports only the `import` condition), so Jest
// cannot resolve it in CommonJS mode. The tests assert on the English source
// strings, which is exactly what translate() returns when no translation is
// loaded, so returning the input keeps them meaningful.
const translate = (app, text, vars) => {
  if (!vars) {
    return text
  }
  return Object.entries(vars).reduce(
    (result, [key, value]) => result.replace(`{${key}}`, String(value)),
    text,
  )
}

module.exports = {
  translate,
  translatePlural: (app, singular, plural, count, vars) =>
    translate(app, count === 1 ? singular : plural, vars),
  getLanguage: () => 'en',
  getLocale: () => 'en',
  isRTL: () => false,
}
