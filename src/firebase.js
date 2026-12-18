// Web config for the axelkl-cv Firebase project, read from VITE_FIREBASE_*
// variables (.env.local; see .env.example). Vite inlines these at build time,
// so the key still ships in the bundle: restrict it in the Google Cloud console.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

// Firebase is loaded lazily, and only in production builds with a
// measurementId, so it never delays first paint. GA4 records page views
// itself, including client-side route changes (enhanced measurement).
export function initAnalytics() {
  if (!import.meta.env.PROD || !firebaseConfig.measurementId) return;
  Promise.all([import("firebase/app"), import("firebase/analytics")])
    .then(async ([{ initializeApp }, { getAnalytics, isSupported }]) => {
      if (await isSupported()) getAnalytics(initializeApp(firebaseConfig));
    })
    .catch(() => {});
}
