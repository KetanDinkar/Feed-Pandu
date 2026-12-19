# Setup: Firebase login, saved progress and hosting (free Spark plan)

1. Go to https://console.firebase.google.com, choose **Add project**, name it (for example `feed-pandu`). Google Analytics can be off.
2. **Build > Authentication > Get started > Email/Password > Enable > Save.**
3. **Build > Firestore Database > Create database.** Choose production mode and a nearby region.
4. **Project settings (gear) > Your apps > Web (`</>`).** Register an app (no hosting needed yet) and copy the `firebaseConfig` values into `firebase-config.js`.
5. Create the two test parents: **Authentication > Users > Add user** (email + password), twice. Or open the live game and use "Create account".
6. Deploy (needs Node.js):
   ```
   npm install -g firebase-tools
   firebase login
   firebase use --add        # pick your project
   firebase deploy --only hosting,firestore:rules
   ```
   The live link is printed at the end: `https://<project-id>.web.app`
7. Test locally before deploying (the game uses ES modules, so open it through a server, not by double-clicking):
   ```
   python3 -m http.server 8000     # then open http://localhost:8000
   ```
   While `firebase-config.js` still says `PASTE_...`, the game runs in **demo mode**: accounts and stars are saved only in that browser.

Data model: one document per parent, `users/{uid}` with `stars`, `games`, `updatedAt`. Rules in `firestore.rules` only let a parent read and write their own document.
