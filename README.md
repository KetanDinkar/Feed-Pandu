# Feed Pandu

A small counting game: Pandu the panda is hungry and the child feeds him 1 to 5 pieces of fruit, one number per round.
Firebase Auth (email + password), Firestore (progress), Firebase Hosting. Plain HTML, CSS and JavaScript, no build step.

- Live link: TODO
- Test parents: TODO email / password (x2)
- Repo: TODO

## 3 decisions where I did not take the AI's first suggestion
(Edit so each one points to your real file or commit, and the place in your chat.)
- **Happy animation.** AI: swap between two happy pictures. Me: one happy picture with a gentle CSS bob, plus floating hearts. Why: the flipping looked jerky. File: `style.css` (`cheer`).
- **Fruit flight.** AI: a straight line to Pandu. Me: pop in place, then one smooth curve to his mouth, with a gulp. Why: the line looked flat and gave no feedback. File: `game.js` (`feed`).
- **Saving stars.** AI: save the whole progress object each time. Me: atomic `increment(1)` writes. Why: two devices at once would overwrite each other. File: `backend.js` (`_bump`).

## Known issues
- TODO: add real ones with steps to reproduce after testing on a phone. Candidates to check: tapping fruits very fast; tapping Menu mid-round; very small screens.
- Without a Firebase config the game runs in demo mode (progress in this browser only).

## With 2 more days (in priority order)
1. Real-device testing and fixes (iOS Safari, small Android screens).
2. Spoken instructions ("Feed Pandu three bananas") for children who cannot read yet.
3. Password reset, and several child profiles per parent.
4. Sounds, and harder rounds (numbers above 5).
5. Automated tests for the game rules and the Firestore rules.

## Time spent
TODO: actual hours.
