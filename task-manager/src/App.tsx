import { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './lib/firebase';
import Auth from './components/Auth';
import TaskBoard from './components/TaskBoard';
import { Layout } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center font-sans">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-gray-400"
        >
          <Layout className="w-12 h-12" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg text-text-main font-sans selection:bg-accent-purple selection:text-white flex">
      <AnimatePresence mode="wait">
        {!user ? (
          <motion.div
            key="auth"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex items-center justify-center w-full min-h-screen p-4"
          >
            <Auth />
          </motion.div>
        ) : (
          <div className="flex w-full">
            {/* Sidebar */}
            <aside className="hidden lg:flex flex-col w-[260px] h-screen sticky top-0 border-r border-border p-8 gap-10">
              <div className="flex items-center gap-3 font-bold text-xl tracking-tighter">
                <div className="w-8 h-8 bg-accent-purple rounded-lg flex items-center justify-center text-white">
                  <Layout className="w-5 h-5" />
                </div>
                TaskFlow
              </div>

              <nav className="flex-1">
                <ul className="space-y-6">
                  <li className="flex items-center gap-4 text-text-main font-semibold cursor-pointer py-1">Dashboard</li>
                  <li className="flex items-center gap-4 text-text-dim hover:text-text-main transition-colors cursor-pointer py-1">My Tasks</li>
                  <li className="flex items-center gap-4 text-text-dim hover:text-text-main transition-colors cursor-pointer py-1">Projects</li>
                  <li className="flex items-center gap-4 text-text-dim hover:text-text-main transition-colors cursor-pointer py-1">Analytics</li>
                </ul>
              </nav>

              <div className="pt-8 border-t border-border">
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-3">
                    {user.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt="User"
                        className="w-10 h-10 rounded-xl"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-xl bg-border" />
                    )}
                    <div className="overflow-hidden">
                      <p className="text-sm font-semibold truncate">{user.displayName}</p>
                      <p className="text-xs text-text-dim truncate">{user.email}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => auth.signOut()}
                    className="text-left text-sm font-medium text-text-dim hover:text-text-main transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <motion.div
              key="app"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 w-full max-w-7xl mx-auto px-6 py-10 overflow-y-auto"
            >
              <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div className="space-y-1">
                  <h1 className="text-3xl font-bold tracking-tight">Good morning, {user.displayName?.split(' ')[0]}</h1>
                  <p className="text-text-dim">Everything looks clear for today.</p>
                </div>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Search tasks, categories..." 
                    className="bg-card border border-border px-6 py-3 rounded-2xl w-full md:w-[320px] text-sm text-text-main focus:ring-1 focus:ring-accent-blue outline-none transition-all placeholder:text-text-dim/50"
                  />
                </div>
              </header>

              <main>
                <TaskBoard user={user} />
              </main>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
