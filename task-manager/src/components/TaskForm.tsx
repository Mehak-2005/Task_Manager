import React, { useState } from 'react';
import { User } from 'firebase/auth';
import { db } from '../lib/firebase';
import { collection, addDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { Task, TaskStatus, TaskPriority } from '../types';
import { X, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface TaskFormProps {
  user: User;
  task?: Task | null;
  onClose: () => void;
}

export default function TaskForm({ user, task, onClose }: TaskFormProps) {
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [status, setStatus] = useState<TaskStatus>(task?.status || 'todo');
  const [priority, setPriority] = useState<TaskPriority>(task?.priority || 'medium');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || loading) return;

    setLoading(true);
    try {
      const taskData = {
        title,
        description,
        status,
        priority,
        userId: user.uid,
        updatedAt: serverTimestamp(),
      };

      if (task) {
        await updateDoc(doc(db, 'tasks', task.id), taskData);
      } else {
        await addDoc(collection(db, 'tasks'), {
          ...taskData,
          createdAt: serverTimestamp(),
        });
      }
      onClose();
    } catch (error) {
      console.error('Error saving task:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-bg/80 backdrop-blur-md"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-lg bg-card border border-border rounded-[40px] p-12 overflow-hidden shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute top-10 right-10 p-2 hover:bg-border rounded-full transition-colors"
        >
          <X className="w-6 h-6 text-text-dim" />
        </button>

        <h3 className="text-3xl font-bold mb-10 tracking-tight text-center">
          {task ? 'Edit Task' : 'New Task'}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="space-y-3">
            <label className="text-[10px] font-bold uppercase tracking-[2px] text-text-dim ml-2 italic">Task Title</label>
            <input
              autoFocus
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="E.g. Engineering task"
              className="w-full px-8 py-5 bg-bg border border-border rounded-[24px] text-lg font-bold outline-none focus:border-accent-purple placeholder:text-text-dim/30 transition-all font-sans"
            />
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-bold uppercase tracking-[2px] text-text-dim ml-2 italic">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="The goal is to..."
              rows={3}
              className="w-full px-8 py-5 bg-bg border border-border rounded-[24px] text-sm font-medium outline-none focus:border-accent-purple placeholder:text-text-dim/30 transition-all resize-none font-sans"
            />
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-bold uppercase tracking-[2px] text-text-dim ml-2 italic text-center block">Priority</label>
            <div className="flex gap-4">
              {(['low', 'medium', 'high'] as TaskPriority[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`flex-1 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-widest border transition-all ${
                    priority === p 
                      ? 'bg-text-main text-bg border-text-main' 
                      : 'bg-card border-border text-text-dim hover:text-text-main'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-accent-blue text-white rounded-[24px] text-sm font-bold uppercase tracking-[2px] flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-accent-blue/20 disabled:opacity-50"
            >
              {loading ? 'Processing...' : (
                <>
                  <Check className="w-5 h-5" />
                  {task ? 'Update Entry' : 'Register Task'}
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
