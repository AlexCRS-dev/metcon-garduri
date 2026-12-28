// Autentificare simulată pentru teste (un singur utilizator „u1”)
const subs = [];
const cur = () => { const e = localStorage.getItem("mockuser"); return e ? { uid: "u1", email: e } : null; };
export const initializeAuth = () => ({});
export const browserLocalPersistence = {}, indexedDBLocalPersistence = {};
export const onAuthStateChanged = (a, cb) => { subs.push(cb); setTimeout(() => cb(cur()), 50); return () => {}; };
const login = async (a, e) => { localStorage.setItem("mockuser", e); const u = cur(); subs.forEach(f => f(u)); return { user: u }; };
export const signInWithEmailAndPassword = login, createUserWithEmailAndPassword = login;
export const signOut = async () => { localStorage.removeItem("mockuser"); subs.forEach(f => f(null)); };
export const sendPasswordResetEmail = async () => {};
export const browserPopupRedirectResolver = {};
export const deleteUser = async () => { localStorage.removeItem("mockuser"); subs.forEach(f => f(null)); };
export const GoogleAuthProvider = class { static credential(t) { return { t }; } };
export const signInWithCredential = (a, c) => login(a, "google@test.ro"), signInWithPopup = a => login(a, "google@test.ro");
