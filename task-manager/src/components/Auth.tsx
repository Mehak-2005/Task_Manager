import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth, db } from '../lib/firebase';
import { doc, setDoc, serverTimestamp, getDoc } from 'firebase/firestore';
import { LogIn } from 'lucide-react';
import { motion } from 'motion/react';

export default function Auth() {
  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Ensure user document exists
      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        await setDoc(userRef, {
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
          createdAt: serverTimestamp(),
        });
      }
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return (
    <div className="w-full max-w-sm bg-card border border-border rounded-[32px] p-10 shadow-2xl flex flex-col items-center text-center">
      <div className="w-20 h-20 bg-accent-purple rounded-[24px] flex items-center justify-center text-white mb-8 shadow-xl shadow-accent-purple/20">
        <LogIn className="w-10 h-10" />
      </div>
      <h2 className="text-3xl font-bold mb-3 tracking-tight">TaskFlow</h2>
      <p className="text-text-dim mb-10 text-sm leading-relaxed max-w-[200px]">
        Sign in to your bento dashboard to start your flow.
      </p>
      <button
        onClick={handleLogin}
        className="w-full py-4 bg-white text-black rounded-2xl font-bold text-sm flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-white/5"
      >
        <img src="https://www.gstatic.com/firebase/builtins/pix/google-logo.svg" className="w-5 h-5" alt="Google" />
        Continue with Google
      </button>
      <p className="mt-10 text-[9px] text-text-dim uppercase tracking-[3px] font-black">
        Encrypted Endpoint
      </p>
    </div>
  );
}
