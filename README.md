# Protego scanner test target

Served at https://scanner-test.protego.me. A deliberate test target for the Protego website scanner's deep checks: it exposes a fake `.env` file and a JavaScript source map. Every value is a placeholder; there is no backend and no real secret.

Used to test, among other things, that the scanner hides the location of sensitive findings from people who have not verified they own the site.
