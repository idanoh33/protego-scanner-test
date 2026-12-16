# Protego scanner test target

A deliberate test target for the Protego website scanner's deep checks: it exposes fake `backup.sql`, `package.json` and `.env` files and a JavaScript source map. Live at https://protego-scanner-test.vercel.app. Vercel will not serve `.env`, `.sql` or `.map` files statically, so `api/fixture.js` serves `/.env` and `/backup.sql` through rewrites in `vercel.json` (the source map stays blocked). Every value is a placeholder; there is no backend and no real secret.

Used to test, among other things, that the scanner hides the location of sensitive findings from people who have not verified they own the site.
