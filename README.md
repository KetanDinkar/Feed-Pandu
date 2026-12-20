# 🐼 Feed Pandu

> **A counting game for young children (ages 3 to 6)**, made for a small early learning app. The child learns to count from 1 to 5 by feeding Pandu the hungry panda, one fruit at a time. A parent logs in, so the child's progress is saved and the parent can see how their child is doing.

**Built with:** HTML, CSS, JavaScript · Firebase Auth, Firestore and Hosting · Setup steps in `SETUP.md`

| | |
|---|---|
| 🎮 **Live link** | https://feed-the-pandu-78b65.web.app/ |
| 👨‍👩‍👧 **Test parents** | **Parent 1:** `parent1@gmail.com` / `1234567` · **Parent 2:** `parent2@gmail.com` / `12345678` |
| 💻 **Repo** | https://github.com/KetanDinkar/Feed-Pandu |
| 💬 **AI tools and chats** | **Claude:** game code · **Gemini:** Pandu pictures and Firebase setup · Screenshots of the game and my chats are in `screenshots/` |

---

## How it works

- A parent logs in or creates an account, then taps Play.
- The child plays 5 rounds. Each round asks for a number from 1 to 5, and the child feeds Pandu by tapping fruit.
- Stars and games played are saved for each parent in Firestore. The parent can see how their child is doing, and it is still there next time.

| Hungry | Sad, still hungry | Crying | Pandu is full |
|:---:|:---:|:---:|:---:|
| ![Pandu hungry](screenshots/game-3-hungry.png) | ![Pandu sad](screenshots/game-4-sad.png) | ![Pandu crying](screenshots/game-5-cry.png) | ![Pandu is full](screenshots/game-6-full.png) |

More game screens: [login](screenshots/game-1-login.png), [menu](screenshots/game-2-menu.png).

---

## 3 decisions where I did not take the AI's first suggestion

| Decision | AI's first suggestion | What I decided | Why | AI chat |
|---|---|---|---|---|
| **1. The interface** | A bamboo scene with plain buttons | I chose the look: a warm, kid-friendly garden with trees, a fence, flowers, a butterfly, big round buttons, and apples, oranges and bananas. | A happy place makes a small child want to play. A garden fits feeding fruit. | [first UI](screenshots/chat-4-first-ui.png), [garden](screenshots/chat-5-garden.png) |
| **2. Pandu's reactions** | Draw Pandu in code (SVG) | I chose his feelings: hungry, sad, crying when the child waits, and happy when the count is right. I made the pictures in Gemini and animated them with CSS in the game code (Claude). | He is hungry, so his feelings give the child a reason to feed him. | [Gemini pictures](screenshots/chat-6-gemini-panda.png) |
| **3. The game flow** | A "Done" button to end each round | I chose the game flow: Start → Login → Play → Game → Complete. Each round completes by itself at the right number. | The child just plays from start to finish with nothing extra to learn, and a round can never go past the right number, so there is no confusing "too many" case. | [Done button](screenshots/chat-2-done-button.png) |

Files: `index.html`, `style.css`, `game.js`, `images/`.

---

## Challenges I faced (in the order I built the game)

| Step | Challenge | How I solved it |
|:---:|---|---|
| 1 | **Unity or HTML?** | I compared both and chose HTML + Firebase. It is faster to build, easier to maintain, and the Firebase SDK works in the browser. ([chat](screenshots/chat-3-unity-vs-html.png)) |
| 2 | **A warm, friendly look on every screen** | Sizes follow the screen, so Pandu, the garden, the plate and the buttons get smaller or bigger to fit. |
| 3 | **Making still pictures feel alive** | CSS scale and rotate for each feeling: hungry rocks and pulses, sad sways, crying shakes, happy bounces. |
| 4 | **The feeding animation** | A tapped fruit flies to Pandu, then the circle fills. It took several tries to feel like real feeding. |
| 5 | **A child who does not click** | After about 6 seconds without a tap, the fruit blinks, bounces and glows, and Pandu says "Feed me 4 more!". |
| 6 | **Firebase for the first time** | Login, rules and hosting were hard at first. Gemini guided me through the Firebase setup, Claude wrote the login and saving code, and I created the project, the 2 test accounts and the deploy myself. ([chat](screenshots/chat-7-backend.png)) |
| 7 | **Known issue (still open)** | The Pandu pictures were made one by one, so their size and pose are a little different between moods. Steps: play a round and wait without tapping, and watch Pandu change from hungry to sad to crying. |

---

## Future scope (with 2 more days, in priority order)

1. **Consistent Pandu:** redraw all his pictures as one matching set, with smoother animation.
2. **Voice and sounds:** Pandu says "Feed me 3!", with munch, cry and cheer sounds, so children who cannot read can learn numbers by hearing.
3. **More ways to learn and play:** counting up to 10, colors, shapes, matching fruit, and simple adding ("2 apples + 1 apple").
4. **Rewards for fun:** stickers, collecting fruit, star streaks, and unlocking new things in the garden or new looks for Pandu.
5. **Learning that adapts:** repeat the numbers a child finds hard, and move from easy to harder levels.
6. **Parent tools:** a progress report, several child profiles per parent, and password reset.
7. **Quality:** tighter Firestore rules, automated tests, and testing on iOS Safari and small Android phones.

---

## Time spent

**Total: about 4.5 hours**

| Part | Time |
|---|---|
| Front end (screens, garden, Pandu animations, game flow) | 1.5 to 2 hours |
| Learning how to integrate with Firebase (login integration, Firestore, hosting) | about 2.5 to 3 hours |

Firebase took longer than the front end because it was new to me.
