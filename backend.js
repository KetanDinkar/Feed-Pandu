// Backend: Firebase Auth (email + password) and Firestore (one document per parent: users/{uid}).
// With no Firebase config pasted in, it falls back to a browser-only demo mode so the game can still be tried.
import { firebaseConfig } from './firebase-config.js';

const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
export const demoMode = !firebaseConfig.apiKey || firebaseConfig.apiKey.startsWith('PASTE');

let fb = null;
async function load(){
  if(fb) return fb;
  const [app, A, F] = await Promise.all([
    import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js'), import(SDK + 'firebase-firestore.js')
  ]);
  const a = app.initializeApp(firebaseConfig);
  return fb = { A, F, auth: A.getAuth(a), db: F.getFirestore(a) };
}

const MESSAGES = {
  'auth/invalid-credential': 'Wrong email or password.',
  'auth/wrong-password': 'Wrong email or password.',
  'auth/user-not-found': 'Wrong email or password.',
  'auth/invalid-email': 'That email does not look right.',
  'auth/email-already-in-use': 'That email already has an account. Try logging in.',
  'auth/weak-password': 'Use a password of 6 or more characters.',
  'auth/too-many-requests': 'Too many tries. Wait a minute and try again.',
  'auth/network-request-failed': 'No internet. Check your connection.',
  'auth/operation-not-allowed': 'Email login is not turned on in Firebase yet.'
};

/* ---- demo mode (browser only) ---- */
const LS = { users: 'pandu.users', session: 'pandu.session', prog: e => 'pandu.progress.' + e };
const read = (k, d) => { try{ return JSON.parse(localStorage.getItem(k)) ?? d; }catch(e){ return d; } };
const demoErr = code => Object.assign(new Error(code), { code });

export const Backend = {
  user: null,

  async init(){                                   // resolves with the saved login, or null
    if(demoMode){ const e = read(LS.session, null); return this.user = e ? { uid: e, email: e } : null; }
    const { A, auth } = await load();
    return new Promise(res => {
      const off = A.onAuthStateChanged(auth, u => { off(); res(this.user = u && { uid: u.uid, email: u.email }); });
    });
  },

  async login(email, pass){
    if(demoMode){
      if(read(LS.users, {})[email] !== pass) throw demoErr('auth/invalid-credential');
      localStorage.setItem(LS.session, JSON.stringify(email)); return this.user = { uid: email, email };
    }
    const { A, auth } = await load(), c = await A.signInWithEmailAndPassword(auth, email, pass);
    return this.user = { uid: c.user.uid, email: c.user.email };
  },

  async signup(email, pass){
    if(demoMode){
      const u = read(LS.users, {}); if(u[email]) throw demoErr('auth/email-already-in-use');
      u[email] = pass; localStorage.setItem(LS.users, JSON.stringify(u));
      localStorage.setItem(LS.session, JSON.stringify(email)); return this.user = { uid: email, email };
    }
    const { A, auth } = await load(), c = await A.createUserWithEmailAndPassword(auth, email, pass);
    return this.user = { uid: c.user.uid, email: c.user.email };
  },

  async logout(){
    if(demoMode) localStorage.removeItem(LS.session);
    else { const { A, auth } = await load(); await A.signOut(auth); }
    this.user = null;
  },

  async loadProgress(){
    if(demoMode){ const p = read(LS.prog(this.user.email), {}); return { stars: p.stars | 0, games: p.games | 0 }; }
    const { F, db } = await load(), s = await F.getDoc(F.doc(db, 'users', this.user.uid)), d = s.exists() ? s.data() : {};
    return { stars: d.stars | 0, games: d.games | 0 };
  },

  // atomic increments, so two devices playing at once never overwrite each other
  addStar(){ return this._bump('stars'); },
  addGame(){ return this._bump('games'); },
  async _bump(field){
    if(demoMode){ const k = LS.prog(this.user.email), p = read(k, {}); p[field] = (p[field] | 0) + 1; return localStorage.setItem(k, JSON.stringify(p)); }
    const { F, db } = await load();
    return F.setDoc(F.doc(db, 'users', this.user.uid), { [field]: F.increment(1), updatedAt: F.serverTimestamp() }, { merge: true });
  },

  message(err){ return MESSAGES[err && err.code] || 'Something went wrong. Please try again.'; }
};
