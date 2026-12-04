import { initializeApp, getApps, getApp, deleteApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { initializeFirestore, getFirestore, doc, getDoc } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAnalytics, isSupported, Analytics } from 'firebase/analytics';

// Storage key for user-configured custom Firebase credentials
export const FIREBASE_CUSTOM_CONFIG_KEY = 'emerald_haya_custom_firebase_config';

// Default built-in Firebase configuration from environment or fallback
export const DEFAULT_FIREBASE_CONFIG = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyA45_UpvqR_ekbyzVb8ex5n9-C06Jqw9ww",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "emeraldhaya-e01cb.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "emeraldhaya-e01cb",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "emeraldhaya-e01cb.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "189466131120",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:189466131120:web:a2078adf6f07a77854d975",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-TEWVZJERCX"
};

/**
 * Retrieve active Firebase configuration.
 * Checks localStorage first for custom credentials entered by admin in Admin Panel.
 * Falls back to DEFAULT_FIREBASE_CONFIG.
 */
export function getActiveFirebaseConfig() {
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(FIREBASE_CUSTOM_CONFIG_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.apiKey && parsed.projectId) {
          return {
            ...DEFAULT_FIREBASE_CONFIG,
            ...parsed
          };
        }
      }
    } catch (e) {
      console.warn("Could not read custom Firebase config:", e);
    }
  }
  return DEFAULT_FIREBASE_CONFIG;
}

export const firebaseConfig = getActiveFirebaseConfig();
export const isLiveFirebaseConfigured = true;

// Initialize Firebase App safely
let app: any;
try {
  app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
} catch (e) {
  console.warn("Firebase initialization notice:", e);
}

export const auth = app ? getAuth(app) : null;

// Initialize Firestore with ignoreUndefinedProperties: true to prevent undefined field crashes
let firestoreInstance: any = null;
if (app) {
  try {
    firestoreInstance = initializeFirestore(app, {
      ignoreUndefinedProperties: true
    });
  } catch {
    firestoreInstance = getFirestore(app);
  }
}
export const db = firestoreInstance;

export const storage = app ? getStorage(app) : null;

// Initialize Analytics safely for browser environment
export let analytics: Analytics | null = null;
if (typeof window !== 'undefined' && app) {
  isSupported()
    .then((supported) => {
      if (supported && app) {
        analytics = getAnalytics(app);
      }
    })
    .catch((err) => {
      console.debug("Firebase Analytics unsupported in this context:", err);
    });
}

// Authorized Master Administrator UID
export const MASTER_ADMIN_UID = "pgTnAvap3CX2h9iAhz9b5z41wbd2";

/**
 * Test and apply new Firebase configuration keys entered by the user in Admin Panel.
 * Automatically verifies connectivity to Firestore before saving.
 */
export async function testAndApplyFirebaseConfig(newConfig: {
  apiKey: string;
  projectId: string;
  authDomain?: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId?: string;
  measurementId?: string;
}): Promise<{ success: boolean; message: string; projectId: string }> {
  if (!newConfig.apiKey?.trim()) {
    return { success: false, message: 'API Key is required', projectId: '' };
  }
  if (!newConfig.projectId?.trim()) {
    return { success: false, message: 'Project ID is required', projectId: '' };
  }

  const cleanConfig = {
    apiKey: newConfig.apiKey.trim(),
    authDomain: newConfig.authDomain?.trim() || `${newConfig.projectId.trim()}.firebaseapp.com`,
    projectId: newConfig.projectId.trim(),
    storageBucket: newConfig.storageBucket?.trim() || `${newConfig.projectId.trim()}.firebasestorage.app`,
    messagingSenderId: newConfig.messagingSenderId?.trim() || '',
    appId: newConfig.appId?.trim() || '',
    measurementId: newConfig.measurementId?.trim() || ''
  };

  try {
    // 1. Create a temporary test app to verify credentials
    const testAppName = `test-app-${Date.now()}`;
    const testApp = initializeApp(cleanConfig, testAppName);
    const testDb = getFirestore(testApp);

    // 2. Perform a lightweight ping to verify project connectivity
    try {
      await getDoc(doc(testDb, '_health_check', 'ping'));
    } catch (testError: any) {
      if (testError?.code === 'auth/invalid-api-key' || testError?.message?.includes('API key not valid')) {
        await deleteApp(testApp);
        return {
          success: false,
          message: 'The Firebase API Key is invalid. Please check and re-enter.',
          projectId: cleanConfig.projectId
        };
      }
    }

    // Clean up test app
    await deleteApp(testApp);

    // 3. Save to localStorage for persistent automatic connection
    localStorage.setItem(FIREBASE_CUSTOM_CONFIG_KEY, JSON.stringify(cleanConfig));

    return {
      success: true,
      message: `Successfully connected to Firebase Project: "${cleanConfig.projectId}". Configuration is saved permanently.`,
      projectId: cleanConfig.projectId
    };
  } catch (error: any) {
    return {
      success: false,
      message: `Connection test failed: ${error?.message || 'Check your keys and network connection'}`,
      projectId: cleanConfig.projectId
    };
  }
}

/**
 * Reset Firebase configuration back to built-in default project
 */
export function resetFirebaseConfig(): void {
  localStorage.removeItem(FIREBASE_CUSTOM_CONFIG_KEY);
}

/**
 * Get current connection information for display in the Admin Dashboard
 */
export function getFirebaseConnectionInfo(): {
  isCustom: boolean;
  projectId: string;
  storageBucket: string;
  authDomain: string;
  apiKeyMasked: string;
  hasStorage: boolean;
  hasFirestore: boolean;
} {
  const current = getActiveFirebaseConfig();
  const hasCustom = Boolean(localStorage.getItem(FIREBASE_CUSTOM_CONFIG_KEY));
  const key = current.apiKey || '';
  const masked = key.length > 8 ? `${key.substring(0, 6)}...${key.substring(key.length - 4)}` : '••••••••';

  return {
    isCustom: hasCustom,
    projectId: current.projectId || 'Not Configured',
    storageBucket: current.storageBucket || 'Not Configured',
    authDomain: current.authDomain || '',
    apiKeyMasked: masked,
    hasStorage: Boolean(storage),
    hasFirestore: Boolean(db)
  };
}

export default app;
