import admin from 'firebase-admin';

const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY)
  : undefined;

let adminApp: admin.app.App;
try {
  adminApp = admin.app();
} catch (error) {
  if (!serviceAccount) {
    console.warn("Firebase service account not provided. Server-side features will be limited.");
    // Create a dummy app to avoid crashing
    adminApp = admin.initializeApp();
  } else {
     adminApp = admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  }
}

export const getAdminApp = () => admin.firestore(adminApp);
export const getAdminAuth = () => admin.auth(adminApp);
