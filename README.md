# 🐼 Feed Pandu

A counting game for children aged 3 to 6. Pandu the panda is hungry, and the child feeds him the right number of fruit, from 1 to 5. A parent logs in, so the child's stars and games played are saved.

- **Live link:** https://feed-the-pandu-78b65.web.app/
- **Test parents:** `parent1@gmail.com` / `1234567` and `parent2@gmail.com` / `12345678`
- **Built with:** HTML, CSS, JavaScript, Firebase (Auth, Firestore, Hosting). Setup steps in `SETUP.md`.
- **AI tools:** Claude for the game, login and saving code. Gemini for the Pandu pictures and Firebase setup. All chat screenshots are in `screenshots/`.

## How it works
- A parent logs in or signs up, then taps Play.
- The child plays 5 rounds. Each asks for a number from 1 to 5, and the child taps fruit to feed Pandu.
- Each round ends by itself at the right number. Stars and games played are saved per parent in Firestore.

## 3 decisions where I did not take the AI's first suggestion
1. **The interface**
   - AI suggested: a bamboo scene with plain buttons.
   - I did: a warm garden with trees, fence, flowers and a butterfly, big round buttons, and apples, oranges and bananas.
   - Why: a joyful place makes a small child want to play, and a garden fits feeding fruit.
   - Where: `index.html`, `style.css` · chats: [first UI](screenshots/chat-4-first-ui.png), [garden](screenshots/chat-5-garden.png)
2. **Pandu's reactions**
   - AI suggested: draw Pandu in code (SVG).
   - I did: designed his moods (hungry, sad, crying, happy) as pictures in Gemini, then animated them with CSS.
   - Why: his feelings give the child a reason to feed him.
   - Where: `images/`, `style.css`, `game.js` · chat: [Gemini pictures](screenshots/chat-6-gemini-panda.png)
3. **The game flow**
   - AI suggested: a "Done" button to end each round.
   - I did: Start → Login → Menu → rounds, and each round ends by itself at the right number.
   - Why: a small child should not need an extra button, and it removes the confusing "too many" case.
   - Where: `game.js`, `index.html` · chat: [Done button](screenshots/chat-2-done-button.png)

## Known issue
- **Pandu's pictures do not match perfectly.** They were made one by one, so size and pose differ a little between moods.
  - Steps: log in, play a round, wait without tapping, and watch Pandu change from hungry to sad to crying.

## With 2 more days (in priority order)
1. Redraw all Pandu frames as one matching set with smoother animation.
2. Voice and sounds ("Feed me 3!", munch, cry, cheer) so children who cannot read can learn.
3. Counting up to 10, colors, shapes, and simple adding.
4. Rewards: stickers, star streaks, and new things to unlock in the garden.
5. Adaptive learning: repeat hard numbers, then move to harder levels.
6. Parent tools: progress report, several child profiles, password reset.
7. Tighter Firestore rules, automated tests, and testing on iOS Safari and small Android phones.

## Time spent
- **About 4.5 hours in total.**
  - Front end (screens, garden, Pandu animations, game flow): 1.5 to 2 hours.
  - Learning Firebase integration (login, Firestore, hosting): about 2.5 to 3 hours.
