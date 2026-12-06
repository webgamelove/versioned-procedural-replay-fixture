# Keep saved replays stable across generator updates

A seed can reproduce a generated layout when the mode and generator version are also known. This independent JavaScript fixture stores all three values in a replay record. The caller supplies the current default version when creating a record. Replaying an older record uses the generator registered under its saved version.

Keep each released generator stable under its version key and register changes under a new key. A missing saved version raises an error. The generators in the tests create simple number sequences so the effect of the version and mode is visible.

## Run the fixture

Use Node.js 18 or newer. From this directory, run:

```sh
node --test replay.test.mjs
```

The three tests cover a JSON round trip across a default update, distinct modes with the same seed, and an unavailable legacy generator.

## Source context

The Daily Holes Game about page explains that course generation uses the date, mode and course version, and that saved rounds keep their starting version. That rule motivates this separate example, which uses an invented numeric seed and generates synthetic markers. [About Daily Holes Game](https://dailyholesgame.org/about/)
