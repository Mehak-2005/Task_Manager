import React, { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  orderBy,
  doc,
  deleteDoc,
  updateDoc,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Task, TaskStatus } from '../types';
import TaskCard from './TaskCard';
import TaskForm from './TaskForm';
import { Plus, LayoutGrid, List } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TaskBoardProps {
  user: User;
}

const columns: { label: string; value: TaskStatus; color: string }[] = [
  { label: 'To Do', value: 'todo', color: 'bg-zinc-200' },
  { label: 'In Progress', value: 'in-progress', color: 'bg-blue-100' },
  { label: 'Completed', value: 'completed', color: 'bg-green-100' },
];

export default function TaskBoard({ user }: TaskBoardProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'column'>('column');

  useEffect(() => {
    const q = query(
      collection(db, 'tasks'),
      where('userId', '==', user.uid),
      orderBy('updatedAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const taskList: Task[] = [];
      snapshot.forEach((doc) => {
        taskList.push({ id: doc.id, ...doc.data() } as Task);
      });
      setTasks(taskList);
    });

    return unsubscribe;
  }, [user.uid]);

  const deleteTask = async (id: string) => {
    if (confirm('Are you sure you want to delete this task?')) {
      await deleteDoc(doc(db, 'tasks', id));
    }
  };

  const updateTaskStatus = async (id: string, status: TaskStatus) => {
    await updateDoc(doc(db, 'tasks', id), {
      status,
      updatedAt: serverTimestamp()
    });
  };

  return (
    <div className="space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <h2 className="text-xl font-bold tracking-tight text-text-dim uppercase tracking-[4px]">Focus</h2>

        <div className="flex items-center gap-4">
          <div className="flex bg-card border border-border rounded-xl p-1 shadow-sm">
            <button
              onClick={() => setViewMode('column')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'column' ? 'bg-border text-text-main' : 'text-text-dim hover:text-text-main'}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-border text-text-main' : 'text-text-dim hover:text-text-main'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
          <button
            onClick={() => {
              setEditingTask(null);
              setIsFormOpen(true);
            }}
            className="px-6 py-3 bg-accent-purple text-white rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-xl shadow-accent-purple/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <Plus className="w-5 h-5" />
            New Task
          </button>
        </div>
      </div>

      <div className={`grid gap-8 ${viewMode === 'column' ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
        {viewMode === 'column' ? (
          columns.map((col) => (
            <div key={col.value} className="space-y-6">
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-3">
                  <h3 className="font-bold text-[11px] uppercase tracking-[2px] text-text-dim">
                    {col.label}
                  </h3>
                  <div className="px-2 py-0.5 rounded-full bg-card border border-border text-[10px] font-mono text-text-dim">
                    {tasks.filter(t => t.status === col.value).length}
                  </div>
                </div>
              </div>
              <div className="space-y-6 min-h-[500px]">
                {tasks.filter(t => t.status === col.value).map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onDelete={() => deleteTask(task.id)}
                    onEdit={() => {
                      setEditingTask(task);
                      setIsFormOpen(true);
                    }}
                    onStatusChange={(s) => updateTaskStatus(task.id, s)}
                  />
                ))}
                {tasks.filter(t => t.status === col.value).length === 0 && (
                  <div className="h-40 border border-dashed border-border rounded-[24px] flex flex-col items-center justify-center text-text-dim/30 text-xs gap-3">
                    <div className="w-8 h-8 rounded-full border border-dashed border-border flex items-center justify-center text-lg">
                      +
                    </div>
                    Empty Stage
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={() => deleteTask(task.id)}
              onEdit={() => {
                setEditingTask(task);
                setIsFormOpen(true);
              }}
              onStatusChange={(s) => updateTaskStatus(task.id, s)}
            />
          ))
        )}
      </div>

      <AnimatePresence>
        {isFormOpen && (
          <TaskForm
            user={user}
            task={editingTask}
            onClose={() => setIsFormOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
