import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "firebase/app-check";
import { getAI, getGenerativeModel, GoogleAIBackend, InferenceMode } from "firebase/ai";

// Enable App Check debug mode (for localhost development only)
self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;

const firebaseConfig = {
  apiKey: "AIzaSyCvzgrCYMz4Rx9c_SwCm-6MWdriQdw34C4",
  authDomain: "smartstudy-ai-26e31.firebaseapp.com",
  projectId: "smartstudy-ai-26e31",
  storageBucket: "smartstudy-ai-26e31.firebasestorage.app",
  messagingSenderId: "161558766160",
  appId: "1:161558766160:web:5d697db6acf08f0ee62755",
  measurementId: "G-12HEB4V6QL"
};

const app = initializeApp(firebaseConfig);

// --- Authentication ---
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// --- App Check (required for local development, debug mode automatically uses token) ---
const appCheck = initializeAppCheck(app, {
  provider: new ReCaptchaEnterpriseProvider("YOUR_RECAPTCHA_SITE_KEY"), // Can be left as is, debug mode takes priority
  isTokenAutoRefreshEnabled: true
});

// --- AI Logic (hybrid inference) ---
const ai = getAI(app, { backend: new GoogleAIBackend() });

const model = getGenerativeModel(ai, {
  mode: InferenceMode.PREFER_ON_DEVICE,
  inCloudParams: { model: "gemini-3.5-flash-lite" }
});

export async function summarizeNotes(notesText) {
  try {
    // Must be called after user interaction and before generateContent
    await model.initializeDeviceModel();

    const result = await model.generateContent(
      `Summarize these notes in 3 bullet points:\n\n${notesText}`
    );

    return {
      summary: result.response.text(),
      source: result.response.inferenceSource // "ON_DEVICE" or "IN_CLOUD"
    };
  } catch (error) {
    console.error("AI Error:", error);
    return { summary: "Error: " + error.message, source: "ERROR" };
  }
}